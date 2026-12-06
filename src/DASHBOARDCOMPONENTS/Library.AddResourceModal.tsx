"use client";

import React, { useEffect, useRef, useState } from "react";
import { FileText, Upload, X } from "lucide-react";
import type {
  LibraryResource,
  ResourceType,
} from "./Dashboard_Types.ts/Profile_Types/Library";

const RESOURCE_TYPES: ResourceType[] = [
  "Book",
  "Article",
  "PDF",
  "Course",
  "Notes",
];

export type NewLibraryResource = Pick<
  LibraryResource,
  "title" | "author" | "description" | "type" | "attachment"
>;

interface AddResourceModalProps {
  onClose: () => void;
  onAddResource: (resource: NewLibraryResource) => void;
}

const isImageFile = (file: File) =>
  file.type.startsWith("image/") ||
  /\.(avif|bmp|gif|jpe?g|png|webp)$/i.test(file.name);

export const AddResourceModal = ({
  onClose,
  onAddResource,
}: AddResourceModalProps) => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<ResourceType>("Book");
  const [attachment, setAttachment] = useState<File | null>(null);
  const [attachmentPreviewUrl, setAttachmentPreviewUrl] = useState<
    string | null
  >(null);
  const attachmentPreviewUrlRef = useRef<string | null>(null);
  const [attachmentError, setAttachmentError] = useState("");

  useEffect(
    () => () => {
      if (attachmentPreviewUrlRef.current) {
        URL.revokeObjectURL(attachmentPreviewUrlRef.current);
      }
    },
    [],
  );

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [onClose]);

  const updateAttachment = (file: File | null) => {
    if (attachmentPreviewUrlRef.current) {
      URL.revokeObjectURL(attachmentPreviewUrlRef.current);
    }

    const previewUrl =
      file && isImageFile(file) ? URL.createObjectURL(file) : null;
    attachmentPreviewUrlRef.current = previewUrl;
    setAttachmentPreviewUrl(previewUrl);
    setAttachment(file);
  };

  const addResource = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const cleanTitle = title.trim();
    const cleanAuthor = author.trim();
    if (!cleanTitle || !cleanAuthor) return;

    if (type === "PDF" && !attachment) {
      setAttachmentError("Choose a PDF file for this resource.");
      return;
    }

    if (
      type === "PDF" &&
      attachment &&
      !attachment.name.toLowerCase().endsWith(".pdf")
    ) {
      setAttachmentError("The PDF resource type requires a .pdf file.");
      return;
    }

    onAddResource({
      title: cleanTitle,
      author: cleanAuthor,
      description: description.trim() || undefined,
      type,
      attachment: attachment ?? undefined,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-2 backdrop-blur-sm sm:p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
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
            onClick={onClose}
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
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Resource title"
                className="h-10 rounded-md border border-(--border-color) bg-(--page-bg) px-3 text-sm text-(--text-primary) placeholder:text-(--text-secondary) focus:border-(--accent-color) focus:outline-none focus:ring-1 focus:ring-(--accent-color)"
              />
            </label>

            <label className="grid gap-1.5 text-sm font-medium text-(--text-secondary)">
              Author or creator
              <input
                required
                maxLength={100}
                value={author}
                onChange={(event) => setAuthor(event.target.value)}
                placeholder="Author name"
                className="h-10 rounded-md border border-(--border-color) bg-(--page-bg) px-3 text-sm text-(--text-primary) placeholder:text-(--text-secondary) focus:border-(--accent-color) focus:outline-none focus:ring-1 focus:ring-(--accent-color)"
              />
            </label>

            <label className="grid gap-1.5 text-sm font-medium text-(--text-secondary)">
              Type
              <select
                value={type}
                onChange={(event) => {
                  const selectedType = RESOURCE_TYPES.find(
                    (resourceType) => resourceType === event.target.value,
                  );
                  if (selectedType) setType(selectedType);
                  setAttachmentError("");
                }}
                className="h-10 rounded-md border border-(--border-color) bg-(--page-bg) px-3 text-sm text-(--text-primary) focus:border-(--accent-color) focus:outline-none focus:ring-1 focus:ring-(--accent-color)"
              >
                {RESOURCE_TYPES.map((resourceType) => (
                  <option key={resourceType} value={resourceType}>
                    {resourceType}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-1.5 text-sm font-medium text-(--text-secondary) sm:col-span-2">
              <span>
                Description <span className="font-normal">(optional)</span>
              </span>
              <textarea
                maxLength={500}
                rows={3}
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Add a short description"
                className="resize-y rounded-md border border-(--border-color) bg-(--page-bg) px-3 py-2 text-sm text-(--text-primary) placeholder:text-(--text-secondary) focus:border-(--accent-color) focus:outline-none focus:ring-1 focus:ring-(--accent-color)"
              />
            </label>

            <label className="grid gap-1.5 text-sm font-medium text-(--text-secondary) sm:col-span-2">
              Upload file {type === "PDF" && "(required)"}
              <span className="relative flex min-h-28 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-(--border-color) bg-(--page-bg) px-4 py-5 text-center transition-colors hover:border-(--accent-color) hover:bg-(--accent-soft) has-focus-visible:border-(--accent-color) has-focus-visible:ring-2 has-focus-visible:ring-(--accent-color)">
                <input
                  required={type === "PDF"}
                  type="file"
                  aria-label="Choose a resource file"
                  onChange={(event) => {
                    const file = event.target.files?.[0] ?? null;
                    updateAttachment(file);
                    setAttachmentError(
                      file &&
                        type === "PDF" &&
                        !file.name.toLowerCase().endsWith(".pdf")
                        ? "The PDF resource type requires a .pdf file."
                        : "",
                    );
                  }}
                  className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                />
                {attachmentPreviewUrl && attachment ? (
                  <div
                    role="img"
                    aria-label="Selected image preview"
                    className="h-40 w-full rounded-md border border-(--border-color) bg-(--card-bg) bg-contain bg-center bg-no-repeat"
                    style={{
                      backgroundImage: `url("${attachmentPreviewUrl}")`,
                    }}
                  />
                ) : (
                  <>
                    {attachment ? (
                      <FileText
                        className="h-6 w-6 text-(--accent-color)"
                        aria-hidden="true"
                      />
                    ) : (
                      <Upload
                        className="h-6 w-6 text-(--accent-color)"
                        aria-hidden="true"
                      />
                    )}
                    <span className="text-sm font-medium text-(--text-primary)">
                      {attachment ? "File selected" : "Choose a file to upload"}
                    </span>
                  </>
                )}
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
            onClick={onClose}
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
  );
};

export default AddResourceModal;
