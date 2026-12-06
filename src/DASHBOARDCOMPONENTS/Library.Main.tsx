"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus, Search, X } from "lucide-react";
import type {
  LibraryResource,
  ResourceType,
} from "./Dashboard_Types.ts/Profile_Types/Library";
import AddResourceModal, {
  type NewLibraryResource,
} from "./Library.AddResourceModal";
import ResourceList from "./Library.ResourceList";

type ViewFilter = "All" | "Saved";

const RESOURCE_TYPES: Array<"All" | ResourceType> = [
  "All",
  "Book",
  "Article",
  "PDF",
  "Course",
  "Notes",
];

const LIBRARY_RESOURCES: LibraryResource[] = [
  {
    id: "res-1",
    title: "Atomic Habits",
    author: "J. Clear",
    type: "Book",
    dateAdded: "05/2022",
    rating: "4.9",
    coverBg: "bg-stone-100 border-stone-200",
    coverTextColor: "text-amber-700",
    coverLabel: "Atomic Habits",
    initialSaved: true,
  },
  {
    id: "res-2",
    title: "Quantum Computing Basics",
    author: "A. Khan",
    type: "Article",
    dateAdded: "08/2023",
    rating: "4.8",
    coverBg: "bg-slate-900 border-slate-800",
    coverTextColor: "text-sky-200",
    coverLabel: "Quantum Basics",
    initialSaved: false,
  },
  {
    id: "res-3",
    title: "Global History Notes",
    author: "M. Dubois",
    type: "PDF",
    dateAdded: "11/2022",
    rating: "4.7",
    coverBg: "bg-emerald-600 border-emerald-700",
    coverTextColor: "text-white",
    coverLabel: "Global History",
    initialSaved: true,
  },
  {
    id: "res-4",
    title: "Graphic Design Masterclass",
    author: "C. Chen",
    type: "Course",
    dateAdded: "02/2023",
    rating: "4.9",
    coverBg: "bg-zinc-900 border-zinc-800",
    coverTextColor: "text-amber-400",
    coverLabel: "Design Class",
    initialSaved: false,
  },
  {
    id: "res-5",
    title: "Organic Chemistry II",
    author: "S. Patel",
    type: "Notes",
    dateAdded: "09/2023",
    rating: "4.6",
    coverBg: "bg-teal-700 border-teal-800",
    coverTextColor: "text-teal-50",
    coverLabel: "Organic Chem",
    initialSaved: false,
  },
  {
    id: "res-6",
    title: "Sapiens: A Brief History",
    author: "Y.N. Harari",
    type: "Book",
    dateAdded: "01/2022",
    rating: "4.8",
    coverBg: "bg-orange-50 border-orange-200",
    coverTextColor: "text-red-800",
    coverLabel: "Sapiens",
    initialSaved: false,
  },
];

export const LibraryPage = () => {
  const [resources, setResources] = useState(LIBRARY_RESOURCES);
  const [viewFilter, setViewFilter] = useState<ViewFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<"All" | ResourceType>("All");
  const [isAddFormOpen, setIsAddFormOpen] = useState(false);
  const [savedIds, setSavedIds] = useState<Set<string>>(
    () =>
      new Set(LIBRARY_RESOURCES.filter((resource) => resource.initialSaved).map((resource) => resource.id)),
  );
  const [activeReaderItem, setActiveReaderItem] =
    useState<LibraryResource | null>(null);
  const [pdfPreview, setPdfPreview] = useState<{
    title: string;
    url: string;
  } | null>(null);

  useEffect(() => {
    if (!pdfPreview) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPdfPreview(null);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [pdfPreview]);

  useEffect(() => {
    if (!pdfPreview) return;
    return () => URL.revokeObjectURL(pdfPreview.url);
  }, [pdfPreview]);

  const addResource = (resource: NewLibraryResource) => {
    const addedResource: LibraryResource = {
      id: `res-${Date.now()}`,
      ...resource,
      dateAdded: new Intl.DateTimeFormat("en", {
        month: "2-digit",
        year: "numeric",
      }).format(new Date()),
      rating: "—",
      coverBg: "bg-(--accent-soft) border-(--accent-color)",
      coverTextColor: "text-(--accent-color)",
      coverLabel: resource.title,
    };

    setResources((current) => [addedResource, ...current]);
    setViewFilter("All");
    setSelectedType("All");
    setSearchQuery("");
    setIsAddFormOpen(false);
  };

  const toggleBookmark = (id: string) => {
    setSavedIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const openResource = (resource: LibraryResource) => {
    if (
      resource.attachment &&
      (resource.attachment.type === "application/pdf" ||
        resource.attachment.name.toLowerCase().endsWith(".pdf"))
    ) {
      setPdfPreview({
        title: resource.title,
        url: URL.createObjectURL(resource.attachment),
      });
      return;
    }

    if (resource.attachment) {
      const fileUrl = URL.createObjectURL(resource.attachment);
      const downloadLink = document.createElement("a");
      downloadLink.href = fileUrl;
      downloadLink.download = resource.attachment.name;
      downloadLink.click();
      window.setTimeout(() => URL.revokeObjectURL(fileUrl), 1000);
      return;
    }

    setActiveReaderItem(resource);
  };

  const filteredResources = useMemo(
    () =>
      resources.filter((item) => {
        if (viewFilter === "Saved" && !savedIds.has(item.id)) return false;
        if (selectedType !== "All" && item.type !== selectedType) return false;
        if (searchQuery.trim() !== "") {
          const query = searchQuery.toLowerCase();
          const matchesTitle = item.title.toLowerCase().includes(query);
          const matchesAuthor = item.author.toLowerCase().includes(query);
          const matchesDescription =
            item.description?.toLowerCase().includes(query) ?? false;
          if (!matchesTitle && !matchesAuthor && !matchesDescription) {
            return false;
          }
        }
        return true;
      }),
    [resources, viewFilter, savedIds, selectedType, searchQuery],
  );

  return (
    <div className="min-h-screen bg-(--page-bg) text-(--text-primary)">
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-(--border-color) pb-5 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-(--text-primary)">
              {viewFilter === "Saved"
                ? "Saved Resources"
                : "Recommended for You"}
            </h1>
            <p className="mt-0.5 text-sm text-(--text-secondary)">
              {filteredResources.length}{" "}
              {filteredResources.length === 1 ? "resource" : "resources"} found
            </p>
          </div>

          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <div className="relative w-full sm:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-(--text-secondary)"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search title or author..."
                aria-label="Search library resources"
                className="h-9 w-full rounded-md border border-(--border-color) bg-(--card-bg) pl-9 pr-8 text-sm text-(--text-primary) placeholder:text-(--text-secondary) focus:border-(--accent-color) focus:outline-none focus:ring-1 focus:ring-(--accent-color)"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-(--text-secondary) hover:text-(--text-primary)"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => setIsAddFormOpen(true)}
              aria-expanded={isAddFormOpen}
              className="inline-flex h-9 items-center justify-center gap-2 rounded-md bg-(--accent-color) px-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add resource
            </button>
          </div>
        </div>

        {isAddFormOpen && (
          <AddResourceModal
            onClose={() => setIsAddFormOpen(false)}
            onAddResource={addResource}
          />
        )}

        <div className="my-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            {(["All", "Saved"] as ViewFilter[]).map((mode) => {
              const active = viewFilter === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setViewFilter(mode)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-(--accent-color) text-white"
                      : "bg-(--card-bg) text-(--text-secondary) hover:bg-(--accent-soft) hover:text-(--text-primary)"
                  }`}
                >
                  {mode === "Saved"
                    ? `Saved (${savedIds.size})`
                    : "All Resources"}
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Filter by resource type"
            className="flex flex-wrap items-center gap-1.5"
          >
            {RESOURCE_TYPES.map((type) => {
              const active = selectedType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSelectedType(type)}
                  className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                    active
                      ? "border-(--accent-color) bg-(--accent-soft) text-(--accent-color)"
                      : "border-(--border-color) bg-(--card-bg) text-(--text-secondary) hover:border-(--accent-color) hover:text-(--text-primary)"
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>

        <ResourceList
          resources={filteredResources}
          savedIds={savedIds}
          onOpenResource={openResource}
          onToggleBookmark={toggleBookmark}
          onResetFilters={() => {
            setSearchQuery("");
            setSelectedType("All");
            setViewFilter("All");
          }}
        />

        {pdfPreview && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-3 sm:p-6"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setPdfPreview(null);
            }}
          >
            <section
              role="dialog"
              aria-modal="true"
              aria-labelledby="pdf-preview-title"
              className="flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-(--border-color) bg-(--card-bg) shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-(--border-color) px-4 py-3">
                <h2
                  id="pdf-preview-title"
                  className="truncate text-sm font-semibold text-(--text-primary)"
                >
                  {pdfPreview.title}
                </h2>
                <button
                  type="button"
                  onClick={() => setPdfPreview(null)}
                  aria-label="Close PDF viewer"
                  className="rounded-md p-2 text-(--text-secondary) hover:bg-(--accent-soft) hover:text-(--text-primary)"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <iframe
                title={`PDF viewer for ${pdfPreview.title}`}
                src={pdfPreview.url}
                className="min-h-0 flex-1 bg-white"
              />
            </section>
          </div>
        )}

        {activeReaderItem && (
          <div className="fixed bottom-4 right-4 z-40 flex items-center gap-4 rounded-lg border border-(--border-color) bg-(--card-bg) px-4 py-3 text-sm text-(--text-primary) shadow-lg">
            <span>
              Opening <strong>{activeReaderItem.title}</strong> in Reader...
            </span>
            <button
              type="button"
              onClick={() => setActiveReaderItem(null)}
              className="text-xs text-(--accent-color) hover:underline"
            >
              Dismiss
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default LibraryPage;
