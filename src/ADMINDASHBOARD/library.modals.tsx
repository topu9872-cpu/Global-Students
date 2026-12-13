"use client";

import { useEffect, useState } from "react";
import {
  X,
  FileText,
  Download,
  Eye,
  AlertTriangle,
  Globe,
  Lock,
  Tag,
} from "lucide-react";

import type {
  LibraryCategory,
  LibraryResource,
  ResourceForm,
  ResourceStatus,
  ResourceType,
} from "@/ADMINDASHBOARD/types/Library";
import {
  RESOURCE_STATUS_BADGES,
  RESOURCE_TYPES,
  UI_INPUT_CLASS,
} from "./library.constants";

interface ResourceFormModalProps {
  open: boolean;
  editingId: string | null;
  form: ResourceForm;
  categories: LibraryCategory[];
  selectedFile: File | null;
  onChangeForm: React.Dispatch<React.SetStateAction<ResourceForm>>;
  onChangeFile: (file: File | null) => void;
  onClose: () => void;
  onSave: (status: ResourceStatus) => void;
}

export function ResourceFormModal({
  open,
  editingId,
  form,
  categories,
  selectedFile,
  onChangeForm,
  onChangeFile,
  onClose,
  onSave,
}: ResourceFormModalProps) {
  if (!open) return null;

  const activeCategories = categories.filter((c) => c.isActive);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 backdrop-blur-[1px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border border-slate-200 bg-white shadow-xl sm:rounded-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
          <div>
            <h2 className="text-base font-semibold text-slate-900 sm:text-lg">
              {editingId ? "Edit Library Resource" : "Add New Resource"}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Configure metadata, access permissions, and attachment file
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="grid gap-4 overflow-y-auto px-5 py-5 sm:grid-cols-2 sm:px-6">
          <label className="space-y-1.5 text-sm font-medium text-slate-700">
            <span>
              Title <span className="text-rose-600">*</span>
            </span>
            <input
              value={form.title}
              onChange={(e) =>
                onChangeForm((prev) => ({ ...prev, title: e.target.value }))
              }
              placeholder="e.g., Linear Algebra Lecture Notes"
              className={UI_INPUT_CLASS}
            />
          </label>

          <label className="space-y-1.5 text-sm font-medium text-slate-700">
            <span>
              Author <span className="text-rose-600">*</span>
            </span>
            <input
              value={form.author}
              onChange={(e) =>
                onChangeForm((prev) => ({ ...prev, author: e.target.value }))
              }
              placeholder="e.g., Dr. Sarah Rahman"
              className={UI_INPUT_CLASS}
            />
          </label>

          <label className="space-y-1.5 text-sm font-medium text-slate-700 sm:col-span-2">
            <span>
              Description <span className="text-rose-600">*</span>
            </span>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) =>
                onChangeForm((prev) => ({
                  ...prev,
                  description: e.target.value,
                }))
              }
              placeholder="Provide a concise summary of this resource..."
              className={UI_INPUT_CLASS}
            />
          </label>

          <label className="space-y-1.5 text-sm font-medium text-slate-700">
            <span>
              Category <span className="text-rose-600">*</span>
            </span>
            <select
              value={form.category}
              onChange={(e) =>
                onChangeForm((prev) => ({ ...prev, category: e.target.value }))
              }
              className={UI_INPUT_CLASS}
            >
              <option value="">Select active category</option>
              {activeCategories.map((cat) => (
                <option key={cat.id} value={cat.name}>
                  {cat.name}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1.5 text-sm font-medium text-slate-700">
            <span>Resource Type</span>
            <select
              value={form.type}
              onChange={(e) =>
                onChangeForm((prev) => ({
                  ...prev,
                  type: e.target.value as ResourceType,
                }))
              }
              className={UI_INPUT_CLASS}
            >
              {RESOURCE_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1.5 text-sm font-medium text-slate-700">
            <span>Language</span>
            <input
              value={form.language}
              onChange={(e) =>
                onChangeForm((prev) => ({ ...prev, language: e.target.value }))
              }
              placeholder="English"
              className={UI_INPUT_CLASS}
            />
          </label>

          <label className="space-y-1.5 text-sm font-medium text-slate-700">
            <span>Access Tier</span>
            <select
              value={form.access}
              onChange={(e) =>
                onChangeForm((prev) => ({
                  ...prev,
                  access: e.target.value as ResourceForm["access"],
                }))
              }
              className={UI_INPUT_CLASS}
            >
              <option value="Free">Free</option>
              <option value="Member">Member</option>
              <option value="Premium">Premium</option>
            </select>
          </label>

          <label className="space-y-1.5 text-sm font-medium text-slate-700 sm:col-span-2">
            <span>Tags (comma-separated)</span>
            <input
              value={form.tags}
              onChange={(e) =>
                onChangeForm((prev) => ({ ...prev, tags: e.target.value }))
              }
              placeholder="mathematics, syllabus, semester-1"
              className={UI_INPUT_CLASS}
            />
          </label>

          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 sm:col-span-2">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-slate-800">
                  Resource File
                </p>
                <p className="truncate text-xs text-slate-500">
                  {selectedFile
                    ? `Selected: ${selectedFile.name}`
                    : "Upload PDF, EPUB, DOC/DOCX, or PPT/PPTX"}
                </p>
              </div>
              <input
                type="file"
                onChange={(e) => onChangeFile(e.target.files?.[0] ?? null)}
                className="block w-full text-xs text-slate-600 file:mr-3 file:cursor-pointer file:rounded-lg file:border file:border-slate-200 file:bg-white file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-slate-700 hover:file:bg-slate-50 sm:w-auto"
              />
            </div>

            <label className="mt-3 flex cursor-pointer items-center gap-2.5 border-t border-slate-200/80 pt-3 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={form.allowDownloads}
                onChange={(e) =>
                  onChangeForm((prev) => ({
                    ...prev,
                    allowDownloads: e.target.checked,
                  }))
                }
                className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
              />
              <span>Allow learners/readers to download this file</span>
            </label>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col-reverse gap-2 border-t border-slate-100 bg-slate-50 px-5 py-3.5 sm:flex-row sm:justify-end sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onSave("Draft")}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition hover:bg-slate-100"
          >
            Save as Draft
          </button>
          <button
            type="button"
            onClick={() => onSave("Published")}
            className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white shadow-2xs transition hover:bg-sky-700"
          >
            {editingId ? "Update & Publish" : "Publish Resource"}
          </button>
        </div>
      </div>
    </div>
  );
}

interface ResourceDetailsModalProps {
  resource: LibraryResource | null;
  onClose: () => void;
}

export function ResourceDetailsModal({
  resource,
  onClose,
}: ResourceDetailsModalProps) {
  if (!resource) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 backdrop-blur-[1px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-t-2xl border border-slate-200 bg-white shadow-xl sm:rounded-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-slate-400">
                {resource.id}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  RESOURCE_STATUS_BADGES[resource.status]
                }`}
              >
                {resource.status}
              </span>
            </div>
            <h3 className="mt-1.5 text-lg font-semibold text-slate-900">
              {resource.title}
            </h3>
            <p className="text-xs text-slate-500">
              By {resource.author} · Uploaded {resource.uploadDate} by{" "}
              {resource.uploadedBy}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4 overflow-y-auto px-5 py-5 text-sm sm:px-6">
          <p className="whitespace-pre-line leading-relaxed text-slate-700">
            {resource.description}
          </p>

          <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 sm:grid-cols-3">
            <div>
              <span className="text-xs text-slate-500">Category</span>
              <p className="mt-0.5 font-medium text-slate-900">
                {resource.category}
              </p>
            </div>
            <div>
              <span className="text-xs text-slate-500">Format & Size</span>
              <p className="mt-0.5 font-medium text-slate-900">
                {resource.type} · {resource.fileSize} MB
              </p>
            </div>
            <div>
              <span className="text-xs text-slate-500">Language</span>
              <p className="mt-0.5 flex items-center gap-1 font-medium text-slate-900">
                <Globe size={13} className="text-slate-400" />
                {resource.language}
              </p>
            </div>
            <div>
              <span className="text-xs text-slate-500">Access</span>
              <p className="mt-0.5 flex items-center gap-1 font-medium text-slate-900">
                <Lock size={13} className="text-slate-400" />
                {resource.access}
              </p>
            </div>
            <div>
              <span className="text-xs text-slate-500">Views</span>
              <p className="mt-0.5 flex items-center gap-1 font-medium text-slate-900">
                <Eye size={13} className="text-slate-400" />
                {resource.views.toLocaleString()}
              </p>
            </div>
            <div>
              <span className="text-xs text-slate-500">Downloads</span>
              <p className="mt-0.5 flex items-center gap-1 font-medium text-slate-900">
                <Download size={13} className="text-slate-400" />
                {resource.downloads.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-xs text-slate-600">
            <FileText size={15} className="shrink-0 text-sky-600" />
            <span className="truncate font-medium">
              {resource.fileName || "No file attached"}
            </span>
            <span className="ml-auto shrink-0 rounded bg-slate-100 px-2 py-0.5 text-slate-600">
              {resource.allowDownloads ? "Downloads Enabled" : "View Only"}
            </span>
          </div>

          {resource.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <Tag size={13} className="mr-1 text-slate-400" />
              {resource.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-sky-50 px-2.5 py-1 text-xs font-medium text-sky-700"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-end border-t border-slate-100 bg-slate-50 px-5 py-3 sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

interface CategoryFormModalProps {
  open: boolean;
  editingCategory: LibraryCategory | null;
  onClose: () => void;
  onSubmit: (name: string, description: string) => void;
}

export function CategoryFormModal({
  open,
  editingCategory,
  onClose,
  onSubmit,
}: CategoryFormModalProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (open) {
      setName(editingCategory?.name ?? "");
      setDescription(editingCategory?.description ?? "");
    }
  }, [open, editingCategory]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 backdrop-blur-[1px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md overflow-hidden rounded-t-2xl border border-slate-200 bg-white shadow-xl sm:rounded-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <h3 className="text-base font-semibold text-slate-900">
            {editingCategory ? "Edit Category" : "Create Category"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close category modal"
            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4 px-5 py-4">
          <label className="block space-y-1.5 text-sm font-medium text-slate-700">
            <span>
              Category Name <span className="text-rose-600">*</span>
            </span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Computer Science"
              className={UI_INPUT_CLASS}
            />
          </label>

          <label className="block space-y-1.5 text-sm font-medium text-slate-700">
            <span>Description</span>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional description for this category..."
              className={UI_INPUT_CLASS}
            />
          </label>
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-slate-100 bg-slate-50 px-5 py-3.5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onSubmit(name, description)}
            className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-sky-700"
          >
            {editingCategory ? "Save Changes" : "Create Category"}
          </button>
        </div>
      </div>
    </div>
  );
}

interface RejectModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
}

export function RejectResourceModal({
  open,
  onClose,
  onConfirm,
}: RejectModalProps) {
  const [reason, setReason] = useState("");

  useEffect(() => {
    if (open) setReason("");
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 backdrop-blur-[1px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md overflow-hidden rounded-t-2xl border border-slate-200 bg-white shadow-xl sm:rounded-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <h3 className="text-base font-semibold text-slate-900">
            Reject Resource Submission
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reject modal"
            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-3 px-5 py-4">
          <p className="text-xs text-slate-500">
            This reason will be appended to the resource notes so the submitter
            knows what to revise.
          </p>
          <textarea
            rows={3}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Enter reason for rejection..."
            className={UI_INPUT_CLASS}
          />
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-slate-100 bg-slate-50 px-5 py-3.5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirm(reason)}
            className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-rose-700"
          >
            Reject Resource
          </button>
        </div>
      </div>
    </div>
  );
}

interface ConfirmDeleteModalProps {
  open: boolean;
  title: string;
  description: string;
  onClose: () => void;
  onConfirm: () => void;
}

export function ConfirmDeleteModal({
  open,
  title,
  description,
  onClose,
  onConfirm,
}: ConfirmDeleteModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 backdrop-blur-[1px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md overflow-hidden rounded-t-2xl border border-slate-200 bg-white shadow-xl sm:rounded-2xl">
        <div className="flex items-start gap-3.5 px-5 pt-5 pb-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-50 text-rose-600">
            <AlertTriangle size={20} />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900">{title}</h3>
            <p className="mt-1 text-sm text-slate-600">{description}</p>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-slate-100 bg-slate-50 px-5 py-3.5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-rose-700"
          >
            Delete Permanently
          </button>
        </div>
      </div>
    </div>
  );
}