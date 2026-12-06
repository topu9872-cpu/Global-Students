"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Bookmark,
  BookmarkCheck,
  Calendar,
  FileText,
  MoreHorizontal,
  Plus,
  Search,
  Star,
  Upload,
  X,
} from "lucide-react";
import type {
  LibraryResource,
  ResourceType,
} from "./Dashboard_Types.ts/Profile_Types/Library";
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

const isImageFile = (file: File) =>
  file.type.startsWith("image/") ||
  /\.(avif|bmp|gif|jpe?g|png|webp)$/i.test(file.name);

export default function LibraryPage() {
  const [resources, setResources] = useState(LIBRARY_RESOURCES);
  const [viewFilter, setViewFilter] = useState<ViewFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<"All" | ResourceType>("All");
  const [isAddFormOpen, setIsAddFormOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newAuthor, setNewAuthor] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newType, setNewType] = useState<ResourceType>("Book");
  const [newAttachment, setNewAttachment] = useState<File | null>(null);
  const [attachmentPreviewUrl, setAttachmentPreviewUrl] = useState<
    string | null
  >(null);
  const attachmentPreviewUrlRef = useRef<string | null>(null);
  const [attachmentError, setAttachmentError] = useState("");
  const [savedIds, setSavedIds] = useState<Set<string>>(
    () =>
      new Set(LIBRARY_RESOURCES.filter((r) => r.initialSaved).map((r) => r.id)),
  );
  const [activeReaderItem, setActiveReaderItem] =
    useState<LibraryResource | null>(null);
  const [pdfPreview, setPdfPreview] = useState<{
    title: string;
    url: string;
  } | null>(null);

  useEffect(
    () => () => {
      if (attachmentPreviewUrlRef.current) {
        URL.revokeObjectURL(attachmentPreviewUrlRef.current);
      }
    },
    [],
  );

  useEffect(() => {
    if (!pdfPreview) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPdfPreview(null);
      }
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

  const toggleBookmark = (id: string) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const setAttachment = (file: File | null) => {
    if (attachmentPreviewUrlRef.current) {
      URL.revokeObjectURL(attachmentPreviewUrlRef.current);
    }

    const previewUrl =
      file && isImageFile(file) ? URL.createObjectURL(file) : null;
    attachmentPreviewUrlRef.current = previewUrl;
    setAttachmentPreviewUrl(previewUrl);
    setNewAttachment(file);
  };

  const addResource = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const title = newTitle.trim();
    const author = newAuthor.trim();
    if (!title || !author) return;
    if (newType === "PDF" && !newAttachment) {
      setAttachmentError("Choose a PDF file for this resource.");
      return;
    }

    if (
      newType === "PDF" &&
      newAttachment &&
      !newAttachment.name.toLowerCase().endsWith(".pdf")
    ) {
      setAttachmentError("The PDF resource type requires a .pdf file.");
      return;
    }

    const addedResource: LibraryResource = {
      id: `res-${Date.now()}`,
      title,
      author,
      description: newDescription.trim() || undefined,
      type: newType,
      dateAdded: new Intl.DateTimeFormat("en", {
        month: "2-digit",
        year: "numeric",
      }).format(new Date()),
      rating: "—",
      coverBg: "bg-(--accent-soft) border-(--accent-color)",
      coverTextColor: "text-(--accent-color)",
      coverLabel: title,
      attachment: newAttachment ?? undefined,
    };

    setResources((current) => [addedResource, ...current]);
    setViewFilter("All");
    setSelectedType("All");
    setSearchQuery("");
    setNewTitle("");
    setNewAuthor("");
    setNewDescription("");
    setNewType("Book");
    setAttachment(null);
    setAttachmentError("");
    setIsAddFormOpen(false);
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

  const filteredResources = useMemo(() => {
    return resources.filter((item) => {
      if (viewFilter === "Saved" && !savedIds.has(item.id)) {
        return false;
      }
      if (selectedType !== "All" && item.type !== selectedType) {
        return false;
      }
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(q);
        const matchesAuthor = item.author.toLowerCase().includes(q);
        const matchesDescription =
          item.description?.toLowerCase().includes(q) ?? false;
        if (!matchesTitle && !matchesAuthor && !matchesDescription)
          return false;
      }
      return true;
    });
  }, [resources, viewFilter, savedIds, selectedType, searchQuery]);

  return (
    <div className="min-h-screen bg-(--page-bg) text-(--text-primary)">
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {/* Header + Search */}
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
                onChange={(e) => setSearchQuery(e.target.value)}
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
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-2 backdrop-blur-sm sm:p-4"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setIsAddFormOpen(false);
            }}
          >
            <form
              role="dialog"
              aria-modal="true"
              aria-labelledby="add-resource-title"
              onSubmit={addResource}
              className="flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-(--border-color) bg-(--card-bg) shadow-2xl"
            >
              <div className="flex shrink-0 items-start justify-between gap-4 border-b border-(--border-color) px-5 py-4 sm:px-6">
                <div>
                  <h2
                    id="add-resource-title"
                    className="text-lg font-semibold text-(--text-primary)"
                  >
                    Add to your library
                  </h2>
                  <p className="mt-1 text-sm text-(--text-secondary)">
                    Add a book, article, note, course, or PDF.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsAddFormOpen(false)}
                  aria-label="Close add resource form"
                  className="rounded-md p-2 text-(--text-secondary) hover:bg-(--accent-soft) hover:text-(--text-primary)"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-1.5 text-sm font-medium text-(--text-secondary)">
                    Title
                    <input
                      required
                      maxLength={120}
                      value={newTitle}
                      onChange={(event) => setNewTitle(event.target.value)}
                      placeholder="Resource title"
                      className="h-10 rounded-md border border-(--border-color) bg-(--page-bg) px-3 text-sm text-(--text-primary) placeholder:text-(--text-secondary) focus:border-(--accent-color) focus:outline-none focus:ring-1 focus:ring-(--accent-color)"
                    />
                  </label>
                  <label className="grid gap-1.5 text-sm font-medium text-(--text-secondary)">
                    Author or creator
                    <input
                      required
                      maxLength={100}
                      value={newAuthor}
                      onChange={(event) => setNewAuthor(event.target.value)}
                      placeholder="Author name"
                      className="h-10 rounded-md border border-(--border-color) bg-(--page-bg) px-3 text-sm text-(--text-primary) placeholder:text-(--text-secondary) focus:border-(--accent-color) focus:outline-none focus:ring-1 focus:ring-(--accent-color)"
                    />
                  </label>
                  <label className="grid gap-1.5 text-sm font-medium text-(--text-secondary)">
                    Type
                    <select
                      value={newType}
                      onChange={(event) => {
                        const selectedType = RESOURCE_TYPES.find(
                          (type) =>
                            type === event.target.value && type !== "All",
                        );
                        if (selectedType && selectedType !== "All") {
                          setNewType(selectedType);
                        }
                        setAttachmentError("");
                      }}
                      className="h-10 rounded-md border border-(--border-color) bg-(--page-bg) px-3 text-sm text-(--text-primary) focus:border-(--accent-color) focus:outline-none focus:ring-1 focus:ring-(--accent-color)"
                    >
                      {RESOURCE_TYPES.filter((type) => type !== "All").map(
                        (type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ),
                      )}
                    </select>
                  </label>
                  <label className="grid gap-1.5 text-sm font-medium text-(--text-secondary) sm:col-span-2">
                    <span>
                      Description{" "}
                      <span className="font-normal">(optional)</span>
                    </span>
                    <textarea
                      maxLength={500}
                      rows={3}
                      value={newDescription}
                      onChange={(event) =>
                        setNewDescription(event.target.value)
                      }
                      placeholder="Add a short description"
                      className="resize-y rounded-md border border-(--border-color) bg-(--page-bg) px-3 py-2 text-sm text-(--text-primary) placeholder:text-(--text-secondary) focus:border-(--accent-color) focus:outline-none focus:ring-1 focus:ring-(--accent-color)"
                    />
                  </label>
                  <label className="grid gap-1.5 text-sm font-medium text-(--text-secondary) sm:col-span-2">
                    Upload file{" "}
                    {newType === "PDF" ? "(required)" : "(optional)"}
                    <span className="relative flex min-h-28 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-(--border-color) bg-(--page-bg) px-4 py-5 text-center transition-colors hover:border-(--accent-color) hover:bg-(--accent-soft) has-focus-visible:border-(--accent-color) has-focus-visible:ring-2 has-focus-visible:ring-(--accent-color)">
                      <input
                        required={newType === "PDF"}
                        type="file"
                        aria-label="Choose a resource file"
                        onChange={(event) => {
                          const file = event.target.files?.[0] ?? null;
                          setAttachment(file);
                          setAttachmentError(
                            file &&
                              newType === "PDF" &&
                              !file.name.toLowerCase().endsWith(".pdf")
                              ? "The PDF resource type requires a .pdf file."
                              : "",
                          );
                        }}
                        className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                      />
                      {attachmentPreviewUrl && newAttachment && (
                        <div
                          role="img"
                          aria-label={`Preview of ${newAttachment.name}`}
                          className="h-40 w-full rounded-md border border-(--border-color) bg-(--card-bg) bg-contain bg-center bg-no-repeat"
                          style={{
                            backgroundImage: `url("${attachmentPreviewUrl}")`,
                          }}
                        />
                      )}
                      {!attachmentPreviewUrl &&
                        (newAttachment ? (
                          <FileText
                            className="h-6 w-6 text-(--accent-color)"
                            aria-hidden="true"
                          />
                        ) : (
                          <Upload
                            className="h-6 w-6 text-(--accent-color)"
                            aria-hidden="true"
                          />
                        ))}
                      <span className="text-sm font-medium text-(--text-primary)">
                        {newAttachment
                          ? attachmentPreviewUrl
                            ? "Image selected"
                            : "File selected"
                          : "Choose a file to upload"}
                      </span>
                      <span className="text-xs font-normal">
                        PDF, EPUB, Word, text, or RTF
                      </span>
                    </span>
                    {attachmentError && (
                      <span role="alert" className="text-xs text-rose-600">
                        {attachmentError}
                      </span>
                    )}
                    <span className="text-xs font-normal">
                      Any file type is allowed. PDF resources need a .pdf file.
                    </span>
                  </label>
                </div>
              </div>
              <div className="flex shrink-0 justify-end gap-2 border-t border-(--border-color) bg-(--card-bg) px-5 py-4 sm:px-6">
                <button
                  type="button"
                  onClick={() => setIsAddFormOpen(false)}
                  className="rounded-md border border-(--border-color) px-4 py-2 text-sm font-medium text-(--text-secondary) hover:bg-(--accent-soft)"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-(--accent-color) px-4 py-2 text-sm font-medium text-white hover:opacity-90"
                >
                  Add resource
                </button>
              </div>
            </form>
          </div>
        )}

        {/* View & Type Filters */}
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

        {/* List Rows */}
        {filteredResources.length > 0 ? (
          <div className="divide-y divide-(--border-color) border-t border-(--border-color)">
            {filteredResources.map((resource) => {
              const isSaved = savedIds.has(resource.id);
              const tooltipLabel = isSaved
                ? "Remove from Saved"
                : "Save to Library";

              return (
                <div
                  key={resource.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => openResource(resource)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openResource(resource);
                    }
                  }}
                  className="group flex flex-col justify-between gap-4 border-b border-(--border-color) px-3 py-4 transition-colors hover:bg-(--accent-soft) focus:outline-none focus-visible:bg-(--accent-soft) sm:flex-row sm:items-center"
                >
                  {/* Thumbnail + Title & Author */}
                  <div className="flex min-w-0 flex-1 items-center gap-4">
                    <div
                      className={`flex h-14 w-11 shrink-0 items-center justify-center rounded border px-1 text-center text-[9px] font-semibold leading-tight ${resource.coverBg} ${resource.coverTextColor}`}
                    >
                      {resource.coverLabel}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-base font-medium text-(--text-primary) group-hover:text-(--accent-color)">
                        {resource.title}
                      </h3>
                      <p className="mt-0.5 truncate text-sm text-(--text-secondary)">
                        {resource.author}
                      </p>
                      {resource.description && (
                        <p className="mt-1 line-clamp-2 text-xs text-(--text-secondary)">
                          {resource.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Type Badge */}
                  <div className="sm:w-28">
                    <span className="inline-flex items-center rounded-full bg-(--accent-soft) px-2.5 py-0.5 text-xs font-medium text-(--accent-color)">
                      {resource.type}
                    </span>
                  </div>

                  {/* Metadata */}
                  <div className="hidden items-center gap-5 text-xs text-(--text-secondary) lg:flex">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-(--text-secondary)" />
                      {resource.dateAdded}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-(--text-secondary)">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {resource.rating}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-end gap-2 sm:w-36">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openResource(resource);
                      }}
                      className="rounded-md border border-(--border-color) bg-(--card-bg) px-3 py-1.5 text-xs font-medium text-(--text-primary) transition-colors hover:border-(--accent-color) hover:text-(--accent-color)"
                    >
                      Read
                    </button>

                    <div className="group/bookmark relative inline-flex items-center">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleBookmark(resource.id);
                        }}
                        aria-label={`${tooltipLabel}: ${resource.title}`}
                        aria-pressed={isSaved}
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-md border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-color) ${
                          isSaved
                            ? "border-(--accent-color) bg-(--accent-soft) text-(--accent-color)"
                            : "border-transparent bg-transparent text-(--text-secondary) hover:border-(--border-color) hover:bg-(--card-bg) hover:text-(--text-primary)"
                        }`}
                      >
                        {isSaved ? (
                          <BookmarkCheck className="h-4 w-4 fill-(--accent-color) text-(--accent-color)" />
                        ) : (
                          <Bookmark className="h-4 w-4" />
                        )}
                      </button>

                      <span
                        role="tooltip"
                        className="pointer-events-none absolute -top-9 right-0 z-20 whitespace-nowrap rounded bg-(--text-primary) px-2 py-1 text-xs font-medium text-(--page-bg) opacity-0 transition-opacity duration-150 group-hover/bookmark:opacity-100 group-focus-within/bookmark:opacity-100"
                      >
                        {tooltipLabel}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`More options for ${resource.title}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md text-(--text-secondary) transition-colors hover:bg-(--card-bg) hover:text-(--text-primary)"
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-16 text-center">
            <p className="text-sm font-medium text-(--text-primary)">
              No matching resources found.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedType("All");
                setViewFilter("All");
              }}
              className="mt-2 text-xs font-medium text-(--accent-color) hover:underline"
            >
              Reset filters
            </button>
          </div>
        )}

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
}
