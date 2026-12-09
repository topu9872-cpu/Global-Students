
import {
  Pencil,
  Trash2,
  Check,
  Archive,
  ChevronLeft,
  ChevronRight,
  FileText,
  BookOpen,
  Video,
  GraduationCap,
  File,
} from "lucide-react";
import { Resource, ResourceStatus } from "./types/Resource";

interface ResourcesTableProps {
  resources: Resource[];
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onEdit: (resource: Resource) => void;
  onStatusChange: (id: string, status: ResourceStatus) => void;
  onDelete: (id: string) => void;
}

const statusStyles: Record<ResourceStatus, string> = {
  Published: "bg-emerald-50 text-emerald-700",
  Draft: "bg-slate-100 text-slate-600",
  Pending: "bg-yellow-50 text-yellow-700",
  Archived: "bg-orange-50 text-orange-700",
};

const typeIcons = {
  Book: BookOpen,
  PDF: FileText,
  Course: GraduationCap,
  Article: File,
  Video,
};

export function ResourcesTable({
  resources,
  page,
  pageSize,
  onPageChange,
  onEdit,
  onStatusChange,
  onDelete,
}: ResourcesTableProps) {
  const totalPages = Math.ceil(resources.length / pageSize);
  const start = (page - 1) * pageSize;
  const visibleResources = resources.slice(start, start + pageSize);

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
        <div>
          <h2 className="font-semibold text-slate-800">All Resources</h2>
          <p className="mt-1 text-xs text-slate-500">
            Manage educational content
          </p>
        </div>
        <span className="text-sm text-slate-500">
          {resources.length} results
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-212 text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-3 font-semibold">Resource</th>
              <th className="px-5 py-3 font-semibold">Category</th>
              <th className="px-5 py-3 font-semibold">Type</th>
              <th className="px-5 py-3 font-semibold">Downloads</th>
              <th className="px-5 py-3 font-semibold">Created</th>
              <th className="px-5 py-3 font-semibold">Status</th>
              <th className="px-5 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {visibleResources.map((resource) => {
              const Icon = typeIcons[resource.type];

              return (
                <tr key={resource.id} className="transition hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E8F3F0] text-[#073B3A]">
                        <Icon size={19} />
                      </div>
                      <div>
                        <p className="font-medium text-slate-800">
                          {resource.title}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          By {resource.author}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {resource.category}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {resource.type}
                  </td>

                  <td className="px-5 py-4 font-medium text-slate-700">
                    {resource.downloads.toLocaleString()}
                  </td>

                  <td className="px-5 py-4 text-slate-500">
                    {new Date(resource.createdAt).toLocaleDateString()}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[resource.status]}`}
                    >
                      {resource.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => onEdit(resource)}
                        title="Edit resource"
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-[#073B3A]"
                      >
                        <Pencil size={16} />
                      </button>

                      {resource.status !== "Published" && (
                        <button
                          onClick={() =>
                            onStatusChange(resource.id, "Published")
                          }
                          title="Publish"
                          className="rounded-lg p-2 text-emerald-600 hover:bg-emerald-50"
                        >
                          <Check size={17} />
                        </button>
                      )}

                      {resource.status !== "Archived" && (
                        <button
                          onClick={() =>
                            onStatusChange(resource.id, "Archived")
                          }
                          title="Archive"
                          className="rounded-lg p-2 text-amber-600 hover:bg-amber-50"
                        >
                          <Archive size={16} />
                        </button>
                      )}

                      <button
                        onClick={() => onDelete(resource.id)}
                        title="Delete resource"
                        className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}

            {visibleResources.length === 0 && (
              <tr>
                <td colSpan={7} className="px-5 py-12 text-center text-slate-500">
                  No resources found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          Showing {resources.length === 0 ? 0 : start + 1}–
          {Math.min(start + pageSize, resources.length)} of {resources.length}{" "}
          resources
        </p>

        <div className="flex items-center gap-2">
          <button
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            aria-label="Previous page"
            className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={17} />
          </button>

          <span className="text-sm text-slate-600">
            Page {totalPages === 0 ? 0 : page} of {totalPages}
          </span>

          <button
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            aria-label="Next page"
            className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}
