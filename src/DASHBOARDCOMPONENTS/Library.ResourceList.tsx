"use client";

import {
  Bookmark,
  BookmarkCheck,
  Calendar,
  FileText,
  MoreHorizontal,
  Star,
} from "lucide-react";
import type { LibraryResource } from "./Dashboard_Types.ts/Profile_Types/Library";
import Link from "next/link";

interface ResourceListProps {
  resources: LibraryResource[];
  savedIds: ReadonlySet<string>;
  onOpenResource: (resource: LibraryResource) => void;
  onToggleBookmark: (id: string) => void;
  onResetFilters: () => void;
}

export const ResourceList = ({
  resources,
  savedIds,
  onOpenResource,
  onToggleBookmark,
  onResetFilters,
}: ResourceListProps) => {
  if (resources.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="text-sm font-medium text-(--text-primary)">
          No matching resources found.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-2 text-xs font-medium text-(--accent-color) hover:underline"
        >
          Reset filters
        </button>
      </div>
    );
  }

  return (
    <div className="divide-y divide-(--border-color) border-t border-(--border-color)">
      {resources.map((resource) => {
        const isSaved = savedIds.has(resource.id);
        const tooltipLabel = isSaved
          ? "Remove from Saved"
          : "Save to Library";

        return (
          <div
            key={resource.id}
            role="button"
            tabIndex={0}
            onClick={() => onOpenResource(resource)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onOpenResource(resource);
              }
            }}
            className="group flex flex-col justify-between gap-4 border-b border-(--border-color) px-3 py-4 transition-colors hover:bg-(--accent-soft) focus:outline-none focus-visible:bg-(--accent-soft) sm:flex-row sm:items-center"
          >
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
                {resource.attachment && (
                  <p className="mt-1 inline-flex items-center gap-1 text-xs text-(--text-secondary)">
                    <FileText className="h-3 w-3" aria-hidden="true" />
                    Attachment added
                  </p>
                )}
              </div>
            </div>

            <div className="sm:w-28">
              <span className="inline-flex items-center rounded-full bg-(--accent-soft) px-2.5 py-0.5 text-xs font-medium text-(--accent-color)">
                {resource.type}
              </span>
            </div>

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

            <div className="flex items-center justify-end gap-2 sm:w-36">
              <Link
                href={`/library/read/${resource.id}`}
                onClick={(event) => {
                  event.stopPropagation();
                  onOpenResource(resource);
                }}
                className="rounded-md border border-(--border-color) bg-(--card-bg) px-3 py-1.5 text-xs font-medium text-(--text-primary) transition-colors hover:border-(--accent-color) hover:text-(--accent-color)"
              >
                {resource.attachment ? "Open file" : "Read"}
              </Link>

              <div className="group/bookmark relative inline-flex items-center">
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onToggleBookmark(resource.id);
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
                onClick={(event) => event.stopPropagation()}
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
  );
};

export default ResourceList;
