"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Eye,
  Pencil,
  Trash2,
  Archive,
  RotateCcw,
  Check,
  X,
  Download,
  HardDrive,
  FolderOpen,
  BookOpen,
} from "lucide-react";

import type {
  LibraryCategory,
  LibraryResource,
  ResourceForm,
  ResourceStatus,
} from "@/ADMINDASHBOARD/types/Library";
import {
  EMPTY_RESOURCE_FORM,
  formatFileSizeMb,
  getResourceSummaryStats,
  inferResourceType,
  type LibrarySection,
  RESOURCE_FILTER_STATUSES,
  RESOURCE_STATUS_BADGES,
  UI_INPUT_CLASS,
} from "./library.constants";
import {
  CategoryFormModal,
  ConfirmDeleteModal,
  RejectResourceModal,
  ResourceDetailsModal,
  ResourceFormModal,
} from "./library.modals";

interface Props {
  section: LibrarySection;
  resources: LibraryResource[];
  setResources: React.Dispatch<React.SetStateAction<LibraryResource[]>>;
  categories: LibraryCategory[];
  setCategories: React.Dispatch<React.SetStateAction<LibraryCategory[]>>;
}

export default function LibraryManagement({
  section,
  resources,
  setResources,
  categories,
  setCategories,
}: Props) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [selected, setSelected] = useState<string[]>([]);

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ResourceForm>(EMPTY_RESOURCE_FORM);
  const [file, setFile] = useState<File | null>(null);

  const [viewing, setViewing] = useState<LibraryResource | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [deleteCategoryTarget, setDeleteCategoryTarget] = useState<string | null>(
    null
  );
  const [rejectTarget, setRejectTarget] = useState<string | null>(null);

  const [categoryFormOpen, setCategoryFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] =
    useState<LibraryCategory | null>(null);

  const [feedback, setFeedback] = useState<string | null>(null);

  const notify = (message: string) => {
    setFeedback(message);
    window.setTimeout(() => {
      setFeedback((prev) => (prev === message ? null : prev));
    }, 3500);
  };

  const summary = useMemo(() => getResourceSummaryStats(resources), [resources]);

  const filteredResources = useMemo(() => {
    const query = search.trim().toLowerCase();

    return resources.filter((resource) => {
      const matchesSearch =
        !query ||
        resource.title.toLowerCase().includes(query) ||
        resource.author.toLowerCase().includes(query) ||
        resource.id.toLowerCase().includes(query) ||
        resource.tags.some((tag) => tag.toLowerCase().includes(query));

      const matchesCategory =
        categoryFilter === "All" || resource.category === categoryFilter;

      const matchesStatus =
        section !== "Resources" ||
        statusFilter === "All" ||
        resource.status === statusFilter;

      const matchesSection =
        section === "Approvals"
          ? resource.status === "Pending Review"
          : section === "Archived"
            ? resource.status === "Archived"
            : section === "Resources"
              ? resource.status !== "Archived"
              : true;

      return matchesSearch && matchesCategory && matchesStatus && matchesSection;
    });
  }, [resources, search, categoryFilter, statusFilter, section]);

  const updateStatus = (id: string, status: ResourceStatus) => {
    setResources((current) =>
      current.map((resource) =>
        resource.id === id ? { ...resource, status } : resource
      )
    );
    setSelected((current) => current.filter((item) => item !== id));
    notify(`Resource marked as ${status}.`);
  };

  const openCreate = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_RESOURCE_FORM,
      category: categories.find((category) => category.isActive)?.name ?? "",
    });
    setFile(null);
    setFormOpen(true);
  };

  const openEdit = (resource: LibraryResource) => {
    setEditingId(resource.id);
    setForm({
      title: resource.title,
      description: resource.description,
      author: resource.author,
      category: resource.category,
      type: resource.type,
      language: resource.language,
      access: resource.access,
      allowDownloads: resource.allowDownloads,
      tags: resource.tags.join(", "),
    });
    setFile(null);
    setFormOpen(true);
  };

  const saveResource = (status: ResourceStatus) => {
    if (
      !form.title.trim() ||
      !form.description.trim() ||
      !form.author.trim() ||
      !form.category
    ) {
      notify("Please fill in Title, Author, Description, and Category.");
      return;
    }

    const existing = resources.find((resource) => resource.id === editingId);

    const updatedResource: LibraryResource = {
      id: existing?.id ?? `LIB-${Date.now()}`,
      title: form.title.trim(),
      description: form.description.trim(),
      author: form.author.trim(),
      category: form.category,
      type: inferResourceType(file, form.type),
      language: form.language.trim() || "English",
      fileName: file?.name ?? existing?.fileName ?? "",
      fileSize: file
        ? formatFileSizeMb(file.size)
        : existing?.fileSize ?? 0,
      uploadedBy: existing?.uploadedBy ?? "Admin",
      uploadDate: existing?.uploadDate ?? new Date().toISOString().slice(0, 10),
      status,
      access: form.access,
      allowDownloads: form.allowDownloads,
      downloads: existing?.downloads ?? 0,
      views: existing?.views ?? 0,
      tags: form.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    };

    setResources((current) =>
      existing
        ? current.map((resource) =>
            resource.id === existing.id ? updatedResource : resource
          )
        : [updatedResource, ...current]
    );

    setFormOpen(false);
    setEditingId(null);
    setFile(null);
    setForm(EMPTY_RESOURCE_FORM);
    notify(
      existing
        ? `Updated "${updatedResource.title}" (${status}).`
        : `Added "${updatedResource.title}" (${status}).`
    );
  };

  const confirmDeleteResource = () => {
    if (!deleteTarget) return;

    setResources((current) =>
      current.filter((resource) => resource.id !== deleteTarget)
    );
    setSelected((current) => current.filter((id) => id !== deleteTarget));
    if (viewing?.id === deleteTarget) setViewing(null);
    setDeleteTarget(null);
    notify("Resource deleted permanently.");
  };

  const bulkAction = (action: "publish" | "archive" | "delete") => {
    if (!selected.length) return;

    const count = selected.length;

    setResources((current) =>
      action === "delete"
        ? current.filter((resource) => !selected.includes(resource.id))
        : current.map((resource) =>
            selected.includes(resource.id)
              ? {
                  ...resource,
                  status: action === "publish" ? "Published" : "Archived",
                }
              : resource
          )
    );

    setSelected([]);
    notify(
      action === "delete"
        ? `Deleted ${count} selected resource(s).`
        : action === "publish"
          ? `Published ${count} selected resource(s).`
          : `Archived ${count} selected resource(s).`
    );
  };

  const toggleSelected = (id: string) => {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const allVisibleSelected =
    filteredResources.length > 0 &&
    filteredResources.every((r) => selected.includes(r.id));

  const toggleAll = () => {
    const visibleIds = filteredResources.map((resource) => resource.id);
    setSelected((current) =>
      allVisibleSelected
        ? current.filter((id) => !visibleIds.includes(id))
        : Array.from(new Set([...current, ...visibleIds]))
    );
  };

  const handleSaveCategory = (name: string, description: string) => {
    const trimmedName = name.trim();
    if (!trimmedName) {
      notify("Category name is required.");
      return;
    }

    const duplicate = categories.some(
      (category) =>
        category.name.toLowerCase() === trimmedName.toLowerCase() &&
        category.id !== editingCategory?.id
    );

    if (duplicate) {
      notify("A category with this name already exists.");
      return;
    }

    if (editingCategory) {
      if (editingCategory.name !== trimmedName) {
        setResources((current) =>
          current.map((resource) =>
            resource.category === editingCategory.name
              ? { ...resource, category: trimmedName }
              : resource
          )
        );
      }

      setCategories((current) =>
        current.map((category) =>
          category.id === editingCategory.id
            ? {
                ...category,
                name: trimmedName,
                description: description.trim(),
              }
            : category
        )
      );
      notify(`Updated category "${trimmedName}".`);
    } else {
      setCategories((current) => [
        ...current,
        {
          id: `CAT-${Date.now()}`,
          name: trimmedName,
          description: description.trim(),
          isActive: true,
        },
      ]);
      notify(`Created category "${trimmedName}".`);
    }

    setCategoryFormOpen(false);
    setEditingCategory(null);
  };

  const confirmDeleteCategory = () => {
    if (!deleteCategoryTarget) return;

    const category = categories.find((item) => item.id === deleteCategoryTarget);
    if (!category) return;

    const inUse = resources.some(
      (resource) => resource.category === category.name
    );

    if (inUse) {
      setDeleteCategoryTarget(null);
      notify(
        `Cannot delete "${category.name}" while resources are assigned to it.`
      );
      return;
    }

    setCategories((current) =>
      current.filter((item) => item.id !== deleteCategoryTarget)
    );
    setDeleteCategoryTarget(null);
    notify(`Deleted category "${category.name}".`);
  };

  const confirmReject = (reason: string) => {
    if (!rejectTarget || !reason.trim()) {
      notify("Please enter a rejection reason before submitting.");
      return;
    }

    setResources((current) =>
      current.map((resource) =>
        resource.id === rejectTarget
          ? {
              ...resource,
              status: "Rejected",
              description: `${resource.description}\n\nAdmin rejection reason: ${reason.trim()}`,
            }
          : resource
      )
    );

    setRejectTarget(null);
    notify("Resource rejected and reason recorded.");
  };

  const renderResourceActions = (resource: LibraryResource) => (
    <div className="flex items-center justify-end gap-1">
      <button
        type="button"
        title="View details"
        onClick={() => setViewing(resource)}
        className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
      >
        <Eye size={16} />
      </button>

      {section === "Approvals" ? (
        <>
          <button
            type="button"
            title="Approve & publish"
            onClick={() => updateStatus(resource.id, "Published")}
            className="rounded-lg p-2 text-emerald-700 transition hover:bg-emerald-50"
          >
            <Check size={16} />
          </button>
          <button
            type="button"
            title="Reject submission"
            onClick={() => setRejectTarget(resource.id)}
            className="rounded-lg p-2 text-rose-600 transition hover:bg-rose-50"
          >
            <X size={16} />
          </button>
        </>
      ) : section === "Archived" ? (
        <button
          type="button"
          title="Restore to Draft"
          onClick={() => updateStatus(resource.id, "Draft")}
          className="rounded-lg p-2 text-emerald-700 transition hover:bg-emerald-50"
        >
          <RotateCcw size={16} />
        </button>
      ) : (
        <>
          <button
            type="button"
            title="Edit resource"
            onClick={() => openEdit(resource)}
            className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <Pencil size={16} />
          </button>

          <button
            type="button"
            title={
              resource.status === "Published"
                ? "Move to Draft"
                : "Publish resource"
            }
            onClick={() =>
              updateStatus(
                resource.id,
                resource.status === "Published" ? "Draft" : "Published"
              )
            }
            className="rounded-lg p-2 text-sky-700 transition hover:bg-sky-50"
          >
            {resource.status === "Published" ? (
              <X size={16} />
            ) : (
              <Check size={16} />
            )}
          </button>

          <button
            type="button"
            title="Archive resource"
            onClick={() => updateStatus(resource.id, "Archived")}
            className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <Archive size={16} />
          </button>
        </>
      )}

      <button
        type="button"
        title="Delete permanently"
        onClick={() => setDeleteTarget(resource.id)}
        className="rounded-lg p-2 text-rose-600 transition hover:bg-rose-50"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );

  const sectionHeading =
    section === "Approvals"
      ? "Resource Approval Queue"
      : section === "Archived"
        ? "Archived Resources"
        : section === "Categories"
          ? "Library Categories"
          : section === "Storage"
            ? "Resource Storage Records"
            : "All Library Resources";

  const sectionSubtitle =
    section === "Approvals"
      ? "Review pending submissions and approve or reject with feedback."
      : section === "Archived"
        ? "Restore archived items back to draft or remove them permanently."
        : section === "Categories"
          ? "Create, edit, enable/disable, and organize library categories."
          : section === "Storage"
            ? "Monitor file attachments and total storage footprint."
            : "Manage learning materials, publication states, and performance.";

  return (
    <div className="space-y-5 bg-white text-slate-900">
      {/* Inline light feedback banner */}
      {feedback && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm font-medium text-sky-900">
          <span>{feedback}</span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            aria-label="Dismiss notification"
            className="rounded-md p-1 text-sky-700 hover:bg-sky-100"
          >
            <X size={15} />
          </button>
        </div>
      )}

      {/* Top Section Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
            {sectionHeading}
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
            {sectionSubtitle}
            {(section === "Resources" ||
              section === "Approvals" ||
              section === "Archived") && (
              <span className="ml-1.5 font-medium text-slate-700">
                · {filteredResources.length}{" "}
                {filteredResources.length === 1 ? "record" : "records"}
              </span>
            )}
          </p>
        </div>

        {section === "Resources" && (
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-medium text-white shadow-2xs transition hover:bg-sky-700 sm:w-auto"
          >
            <Plus size={17} />
            <span>Add Resource</span>
          </button>
        )}

        {section === "Categories" && (
          <button
            type="button"
            onClick={() => {
              setEditingCategory(null);
              setCategoryFormOpen(true);
            }}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-medium text-white shadow-2xs transition hover:bg-sky-700 sm:w-auto"
          >
            <Plus size={17} />
            <span>Create Category</span>
          </button>
        )}
      </div>

      {/* RESOURCES / APPROVALS / ARCHIVED */}
      {(section === "Resources" ||
        section === "Approvals" ||
        section === "Archived") && (
        <>
          {/* Responsive Filter Toolbar */}
          <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 sm:grid-cols-2 lg:grid-cols-12">
            <div className="relative sm:col-span-2 lg:col-span-6">
              <Search
                size={17}
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by title, author, tag, or ID..."
                className={`${UI_INPUT_CLASS} pl-10`}
              />
            </div>

            <div className="lg:col-span-3">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                aria-label="Filter by category"
                className={UI_INPUT_CLASS}
              >
                <option value="All">All Categories</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {section === "Resources" && (
              <div className="lg:col-span-3">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  aria-label="Filter by status"
                  className={UI_INPUT_CLASS}
                >
                  {RESOURCE_FILTER_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status === "All" ? "All Statuses" : status}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Bulk Action Bar */}
          {section !== "Approvals" && selected.length > 0 && (
            <div className="flex flex-col gap-3 rounded-xl border border-sky-200 bg-sky-50/90 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-sm font-medium text-sky-950">
                {selected.length} resource(s) selected
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => bulkAction("publish")}
                  className="rounded-lg border border-emerald-200 bg-white px-3 py-1.5 text-xs font-medium text-emerald-700 transition hover:bg-emerald-50"
                >
                  Publish
                </button>
                <button
                  type="button"
                  onClick={() => bulkAction("archive")}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100"
                >
                  Archive
                </button>
                <button
                  type="button"
                  onClick={() => bulkAction("delete")}
                  className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-rose-700"
                >
                  Delete Selected
                </button>
              </div>
            </div>
          )}

          {filteredResources.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 px-6 py-12 text-center">
              <BookOpen className="mx-auto h-8 w-8 text-slate-400" />
              <p className="mt-2.5 text-sm font-medium text-slate-700">
                No matching resources found
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Try adjusting your search query or category/status filters.
              </p>
            </div>
          ) : (
            <>
              {/* Mobile / Small Tablet Card List (< md) */}
              <div className="grid grid-cols-1 gap-3.5 md:hidden">
                {filteredResources.map((resource) => (
                  <div
                    key={resource.id}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex min-w-0 items-start gap-2.5">
                        {section !== "Approvals" && (
                          <input
                            type="checkbox"
                            checked={selected.includes(resource.id)}
                            onChange={() => toggleSelected(resource.id)}
                            aria-label={`Select ${resource.title}`}
                            className="mt-1 h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                          />
                        )}
                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-semibold text-slate-900">
                            {resource.title}
                          </h3>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {resource.id} · {resource.author}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          RESOURCE_STATUS_BADGES[resource.status]
                        }`}
                      >
                        {resource.status}
                      </span>
                    </div>

                    <dl className="mt-3.5 grid grid-cols-2 gap-2.5 rounded-xl bg-slate-50 p-3 text-xs">
                      <div>
                        <dt className="text-slate-400">Category</dt>
                        <dd className="mt-0.5 font-medium text-slate-700">
                          {resource.category}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-400">File</dt>
                        <dd className="mt-0.5 font-medium text-slate-700">
                          {resource.type} · {resource.fileSize} MB
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-400">Uploaded By</dt>
                        <dd className="mt-0.5 font-medium text-slate-700">
                          {resource.uploadedBy}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-400">Engagement</dt>
                        <dd className="mt-0.5 flex items-center gap-3 font-medium text-slate-700">
                          <span className="inline-flex items-center gap-1">
                            <Eye size={12} className="text-slate-400" />
                            {resource.views.toLocaleString()}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Download size={12} className="text-slate-400" />
                            {resource.downloads.toLocaleString()}
                          </span>
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5">
                      <span className="text-xs text-slate-400">
                        {resource.uploadDate}
                      </span>
                      {renderResourceActions(resource)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Table (>= md) */}
              <div className="hidden overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-2xs md:block">
                <table className="w-full min-w-195 text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50/90 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                    <tr>
                      <th className="w-11 px-4 py-3.5">
                        {section !== "Approvals" && (
                          <input
                            type="checkbox"
                            checked={allVisibleSelected}
                            onChange={toggleAll}
                            aria-label="Select all visible resources"
                            className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                          />
                        )}
                      </th>
                      <th className="px-4 py-3.5">Resource</th>
                      <th className="px-4 py-3.5">Category</th>
                      <th className="px-4 py-3.5">File</th>
                      <th className="px-4 py-3.5">Uploaded By</th>
                      <th className="px-4 py-3.5">Status</th>
                      <th className="px-4 py-3.5">Performance</th>
                      <th className="px-4 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {filteredResources.map((resource) => (
                      <tr
                        key={resource.id}
                        className="transition hover:bg-slate-50/80"
                      >
                        <td className="px-4 py-3.5">
                          {section !== "Approvals" && (
                            <input
                              type="checkbox"
                              checked={selected.includes(resource.id)}
                              onChange={() => toggleSelected(resource.id)}
                              aria-label={`Select ${resource.title}`}
                              className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                            />
                          )}
                        </td>

                        <td className="px-4 py-3.5">
                          <p className="max-w-xs truncate font-medium text-slate-900">
                            {resource.title}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {resource.id} · {resource.author}
                          </p>
                        </td>

                        <td className="px-4 py-3.5 text-slate-700">
                          {resource.category}
                        </td>

                        <td className="px-4 py-3.5">
                          <p className="font-medium text-slate-800">
                            {resource.type}
                          </p>
                          <p className="text-xs text-slate-500">
                            {resource.fileSize} MB
                          </p>
                        </td>

                        <td className="px-4 py-3.5 text-slate-700">
                          {resource.uploadedBy}
                        </td>

                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              RESOURCE_STATUS_BADGES[resource.status]
                            }`}
                          >
                            {resource.status}
                          </span>
                        </td>

                        <td className="px-4 py-3.5">
                          <p className="flex items-center gap-1.5 text-slate-800">
                            <Eye size={13} className="text-slate-400" />
                            {resource.views.toLocaleString()}
                          </p>
                          <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                            <Download size={13} className="text-slate-400" />
                            {resource.downloads.toLocaleString()}
                          </p>
                        </td>

                        <td className="px-4 py-3.5">
                          {renderResourceActions(resource)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </>
      )}

      {/* CATEGORY MANAGEMENT */}
      {section === "Categories" && (
        <>
          {categories.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 px-6 py-12 text-center">
              <FolderOpen className="mx-auto h-8 w-8 text-slate-400" />
              <p className="mt-2.5 text-sm font-medium text-slate-700">
                No categories created yet
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Create a category to start organizing your library resources.
              </p>
            </div>
          ) : (
            <>
              {/* Mobile Cards */}
              <div className="grid grid-cols-1 gap-3.5 md:hidden">
                {categories.map((category) => {
                  const count = resources.filter(
                    (resource) => resource.category === category.name
                  ).length;

                  return (
                    <div
                      key={category.id}
                      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-semibold text-slate-900">
                            {category.name}
                          </h3>
                          {category.description && (
                            <p className="mt-1 text-xs text-slate-500">
                              {category.description}
                            </p>
                          )}
                        </div>
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            category.isActive
                              ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20"
                              : "bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-600/15"
                          }`}
                        >
                          {category.isActive ? "Active" : "Disabled"}
                        </span>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs">
                        <span className="font-medium text-slate-600">
                          {count} {count === 1 ? "resource" : "resources"}
                        </span>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            title="Edit category"
                            onClick={() => {
                              setEditingCategory(category);
                              setCategoryFormOpen(true);
                            }}
                            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
                          >
                            <Pencil size={15} />
                          </button>
                          <button
                            type="button"
                            title={
                              category.isActive
                                ? "Disable category"
                                : "Enable category"
                            }
                            onClick={() =>
                              setCategories((current) =>
                                current.map((item) =>
                                  item.id === category.id
                                    ? { ...item, isActive: !item.isActive }
                                    : item
                                )
                              )
                            }
                            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
                          >
                            {category.isActive ? (
                              <X size={15} />
                            ) : (
                              <Check size={15} />
                            )}
                          </button>
                          <button
                            type="button"
                            title="Delete category"
                            onClick={() => setDeleteCategoryTarget(category.id)}
                            className="rounded-lg p-2 text-rose-600 hover:bg-rose-50"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Desktop Table */}
              <div className="hidden overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-2xs md:block">
                <table className="w-full min-w-160 text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50/90 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                    <tr>
                      <th className="px-4 py-3.5">Category</th>
                      <th className="px-4 py-3.5">Resources</th>
                      <th className="px-4 py-3.5">Status</th>
                      <th className="px-4 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {categories.map((category) => {
                      const count = resources.filter(
                        (resource) => resource.category === category.name
                      ).length;

                      return (
                        <tr
                          key={category.id}
                          className="transition hover:bg-slate-50/80"
                        >
                          <td className="px-4 py-3.5">
                            <p className="font-medium text-slate-900">
                              {category.name}
                            </p>
                            {category.description && (
                              <p className="mt-0.5 text-xs text-slate-500">
                                {category.description}
                              </p>
                            )}
                          </td>
                          <td className="px-4 py-3.5 text-slate-700">
                            {count}
                          </td>
                          <td className="px-4 py-3.5">
                            <span
                              className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                category.isActive
                                  ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20"
                                  : "bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-600/15"
                              }`}
                            >
                              {category.isActive ? "Active" : "Disabled"}
                            </span>
                          </td>
                          <td className="px-4 py-3.5">
                            <div className="flex items-center justify-end gap-1">
                              <button
                                type="button"
                                title="Edit category"
                                onClick={() => {
                                  setEditingCategory(category);
                                  setCategoryFormOpen(true);
                                }}
                                className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                              >
                                <Pencil size={16} />
                              </button>
                              <button
                                type="button"
                                title={
                                  category.isActive
                                    ? "Disable category"
                                    : "Enable category"
                                }
                                onClick={() =>
                                  setCategories((current) =>
                                    current.map((item) =>
                                      item.id === category.id
                                        ? { ...item, isActive: !item.isActive }
                                        : item
                                    )
                                  )
                                }
                                className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                              >
                                {category.isActive ? (
                                  <X size={16} />
                                ) : (
                                  <Check size={16} />
                                )}
                              </button>
                              <button
                                type="button"
                                title="Delete category"
                                onClick={() =>
                                  setDeleteCategoryTarget(category.id)
                                }
                                className="rounded-lg p-2 text-rose-600 transition hover:bg-rose-50"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </>
      )}

      {/* STORAGE MANAGEMENT */}
      {section === "Storage" && (
        <div className="space-y-4">
          {/* Summary KPI strip */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Total Storage Used</span>
                <HardDrive size={15} className="text-sky-600" />
              </div>
              <p className="mt-1.5 text-xl font-semibold text-slate-900">
                {summary.totalStorageMb} MB
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
              <span className="text-xs font-medium text-slate-500">
                Total Views
              </span>
              <p className="mt-1.5 text-xl font-semibold text-slate-900">
                {summary.totalViews.toLocaleString()}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
              <span className="text-xs font-medium text-slate-500">
                Total Downloads
              </span>
              <p className="mt-1.5 text-xl font-semibold text-slate-900">
                {summary.totalDownloads.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Mobile Storage Cards */}
          <div className="grid grid-cols-1 gap-3 md:hidden">
            {resources.map((resource) => (
              <div
                key={resource.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {resource.title}
                  </p>
                  <span className="shrink-0 text-xs font-semibold text-sky-700">
                    {resource.fileSize} MB
                  </span>
                </div>
                <p className="mt-1 truncate text-xs text-slate-500">
                  {resource.fileName || "No file attached"}
                </p>
                <div className="mt-2.5 flex items-center justify-between border-t border-slate-100 pt-2 text-xs">
                  <span className="text-slate-400">{resource.type}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-medium ${
                      RESOURCE_STATUS_BADGES[resource.status]
                    }`}
                  >
                    {resource.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Storage Table */}
          <div className="hidden overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-2xs md:block">
            <table className="w-full min-w-150 text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50/90 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                <tr>
                  <th className="px-4 py-3.5">File</th>
                  <th className="px-4 py-3.5">Resource</th>
                  <th className="px-4 py-3.5">Size</th>
                  <th className="px-4 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {resources.map((resource) => (
                  <tr
                    key={resource.id}
                    className="transition hover:bg-slate-50/80"
                  >
                    <td className="px-4 py-3.5 font-mono text-xs text-slate-600">
                      {resource.fileName || "No file"}
                    </td>
                    <td className="px-4 py-3.5 font-medium text-slate-900">
                      {resource.title}
                    </td>
                    <td className="px-4 py-3.5 text-slate-700">
                      {resource.fileSize} MB
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          RESOURCE_STATUS_BADGES[resource.status]
                        }`}
                      >
                        {resource.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODALS */}
      <ResourceFormModal
        open={formOpen}
        editingId={editingId}
        form={form}
        categories={categories}
        selectedFile={file}
        onChangeForm={setForm}
        onChangeFile={setFile}
        onClose={() => {
          setFormOpen(false);
          setEditingId(null);
          setFile(null);
        }}
        onSave={saveResource}
      />

      <ResourceDetailsModal
        resource={viewing}
        onClose={() => setViewing(null)}
      />

      <CategoryFormModal
        open={categoryFormOpen}
        editingCategory={editingCategory}
        onClose={() => {
          setCategoryFormOpen(false);
          setEditingCategory(null);
        }}
        onSubmit={handleSaveCategory}
      />

      <RejectResourceModal
        open={Boolean(rejectTarget)}
        onClose={() => setRejectTarget(null)}
        onConfirm={confirmReject}
      />

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        title="Delete Resource Permanently?"
        description="This action cannot be undone. The resource and its metadata will be permanently removed."
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDeleteResource}
      />

      <ConfirmDeleteModal
        open={Boolean(deleteCategoryTarget)}
        title="Delete Category?"
        description="Are you sure you want to delete this category? Categories currently assigned to resources cannot be removed."
        onClose={() => setDeleteCategoryTarget(null)}
        onConfirm={confirmDeleteCategory}
      />
    </div>
  );
}