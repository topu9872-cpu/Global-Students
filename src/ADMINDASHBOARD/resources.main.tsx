"use client";

import { useMemo, useState } from "react";
import { X, BookOpen } from "lucide-react";

import type {
  Resource,
  ResourceFormData,
  ResourceStatus,
  ResourceType,
} from "./types/Resource";
import { ResourceStats } from "./resource.stats";
import { ResourceToolbar } from "./resource.toolbar";
import { ResourcesTable } from "./resources.table";

const initialResources: Resource[] = [
  {
    id: "RES-001",
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Programming",
    type: "Book",
    status: "Published",
    downloads: 2450,
    createdAt: "2026-01-12",
  },
  {
    id: "RES-002",
    title: "Database Management Fundamentals",
    author: "Admin Team",
    category: "Database",
    type: "PDF",
    status: "Published",
    downloads: 1820,
    createdAt: "2026-02-05",
  },
  {
    id: "RES-003",
    title: "Introduction to Python",
    author: "Learning Team",
    category: "Programming",
    type: "Course",
    status: "Pending",
    downloads: 0,
    createdAt: "2026-03-18",
  },
  {
    id: "RES-004",
    title: "How to Build Better Study Habits",
    author: "Education Team",
    category: "Study Skills",
    type: "Article",
    status: "Published",
    downloads: 950,
    createdAt: "2026-04-10",
  },
  {
    id: "RES-005",
    title: "Understanding Data Structures",
    author: "Tech Academy",
    category: "Computer Science",
    type: "Video",
    status: "Draft",
    downloads: 0,
    createdAt: "2026-05-22",
  },
  {
    id: "RES-006",
    title: "JavaScript Complete Guide",
    author: "Learning Team",
    category: "Programming",
    type: "PDF",
    status: "Published",
    downloads: 3200,
    createdAt: "2026-06-14",
  },
  {
    id: "RES-007",
    title: "Academic Writing Essentials",
    author: "Education Team",
    category: "Writing",
    type: "Book",
    status: "Archived",
    downloads: 430,
    createdAt: "2026-07-02",
  },
];

const emptyForm: ResourceFormData = {
  title: "",
  author: "",
  category: "",
  type: "Book",
};

export default function ResourcesPage() {
  const [resources, setResources] = useState<Resource[]>(initialResources);

  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingResource, setEditingResource] = useState<Resource | null>(null);
  const [form, setForm] = useState<ResourceFormData>(emptyForm);
  const [error, setError] = useState("");

  const pageSize = 5;

  const filteredResources = useMemo(() => {
    const query = search.toLowerCase().trim();

    return resources.filter((resource) => {
      const matchesSearch =
        resource.title.toLowerCase().includes(query) ||
        resource.author.toLowerCase().includes(query) ||
        resource.category.toLowerCase().includes(query);

      const matchesType = type === "All" || resource.type === type;
      const matchesStatus = status === "All" || resource.status === status;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [resources, search, type, status]);

  const openAddModal = () => {
    setEditingResource(null);
    setForm(emptyForm);
    setError("");
    setModalOpen(true);
  };

  const openEditModal = (resource: Resource) => {
    setEditingResource(resource);
    setForm({
      title: resource.title,
      author: resource.author,
      category: resource.category,
      type: resource.type,
    });
    setError("");
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingResource(null);
    setForm(emptyForm);
    setError("");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.title.trim() || !form.author.trim() || !form.category.trim()) {
      setError("Please fill out all required fields.");
      return;
    }

    if (editingResource) {
      setResources((current) =>
        current.map((resource) =>
          resource.id === editingResource.id
            ? {
                ...resource,
                title: form.title.trim(),
                author: form.author.trim(),
                category: form.category.trim(),
                type: form.type,
              }
            : resource,
        ),
      );
    } else {
      const newResource: Resource = {
        id: `RES-${Date.now()}`,
        title: form.title.trim(),
        author: form.author.trim(),
        category: form.category.trim(),
        type: form.type,
        downloads: 0,
        status: "Draft",
        createdAt: new Date().toISOString().split("T")[0],
      };

      setResources((current) => [newResource, ...current]);
      setPage(1);
    }

    closeModal();
  };

  const handleStatusChange = (id: string, newStatus: ResourceStatus) => {
    setResources((current) =>
      current.map((resource) =>
        resource.id === id ? { ...resource, status: newStatus } : resource,
      ),
    );
  };

  const handleDelete = (id: string) => {
    const resource = resources.find((item) => item.id === id);
    if (!resource) return;

    if (!window.confirm(`Delete "${resource.title}"?`)) return;

    setResources((current) =>
      current.filter((resource) => resource.id !== id),
    );
  };

  const handleExport = () => {
    const headers = [
      "ID",
      "Title",
      "Author",
      "Category",
      "Type",
      "Downloads",
      "Status",
      "Created At",
    ];

    const rows = filteredResources.map((resource) => [
      resource.id,
      resource.title,
      resource.author,
      resource.category,
      resource.type,
      resource.downloads,
      resource.status,
      resource.createdAt,
    ]);

    const escapeCsv = (value: string | number) =>
      `"${String(value).replace(/"/g, '""')}"`;

    const csv = [
      headers.map(escapeCsv).join(","),
      ...rows.map((row) => row.map(escapeCsv).join(",")),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "global-students-resources.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setSearch("");
    setType("All");
    setStatus("All");
    setPage(1);
  };

  const updateForm = <K extends keyof ResourceFormData>(
    key: K,
    value: ResourceFormData[K],
  ) => {
    setForm((current) => ({ ...current, [key]: value }));
    if (error) setError("");
  };

  return (
    <div className="min-h-screen bg-[#F5F8F7] text-slate-800">
      <main className="min-h-screen space-y-6 p-4 sm:p-6 lg:ml-64 lg:p-8">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-1 text-xs text-slate-400">
              Administration / Learning Resources
            </div>
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-[#E8F2EF] p-2 text-[#087B72]">
                <BookOpen size={20} />
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-[#073B3A]">
                Learning Resources
              </h1>
            </div>
            <p className="mt-1 text-sm text-slate-500">
              Manage books, courses, PDFs, videos and educational materials.
            </p>
          </div>
        </div>

        <ResourceStats resources={resources} />

        <ResourceToolbar
          search={search}
          setSearch={(value) => {
            setSearch(value);
            setPage(1);
          }}
          type={type}
          setType={(value) => {
            setType(value);
            setPage(1);
          }}
          status={status}
          setStatus={(value) => {
            setStatus(value);
            setPage(1);
          }}
          onAdd={openAddModal}
          onExport={handleExport}
          onReset={handleReset}
        />

        <ResourcesTable
          resources={filteredResources}
          page={page}
          pageSize={pageSize}
          onPageChange={setPage}
          onEdit={openEditModal}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
        />
      </main>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-[1px]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resource-modal-title"
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2
                  id="resource-modal-title"
                  className="text-lg font-bold text-[#073B3A]"
                >
                  {editingResource ? "Edit Resource" : "Add Resource"}
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  {editingResource
                    ? "Update the selected learning resource details."
                    : "Enter the educational resource details."}
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-6">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Resource Title
                </label>
                <input
                  required
                  value={form.title}
                  onChange={(event) => updateForm("title", event.target.value)}
                  placeholder="Enter resource title"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-600"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Author / Provider
                </label>
                <input
                  required
                  value={form.author}
                  onChange={(event) => updateForm("author", event.target.value)}
                  placeholder="Enter author or provider"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-600"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Category
                  </label>
                  <input
                    required
                    value={form.category}
                    onChange={(event) =>
                      updateForm("category", event.target.value)
                    }
                    placeholder="e.g. Programming"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-600"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Resource Type
                  </label>
                  <select
                    value={form.type}
                    onChange={(event) =>
                      updateForm("type", event.target.value as ResourceType)
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-teal-600"
                  >
                    <option value="Book">Book</option>
                    <option value="PDF">PDF</option>
                    <option value="Course">Course</option>
                    <option value="Article">Article</option>
                    <option value="Video">Video</option>
                  </select>
                </div>
              </div>

              {error && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                  {error}
                </p>
              )}

              <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-[#073B3A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0B5350]"
                >
                  {editingResource ? "Save Changes" : "Create Resource"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}