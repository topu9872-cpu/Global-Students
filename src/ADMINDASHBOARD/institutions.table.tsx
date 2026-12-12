import {
  Pencil,
  Trash2,
  MoreHorizontal,
  Check,
  Ban,
  ChevronLeft,
  ChevronRight,
  Eye,
} from "lucide-react";
import { Institution, InstitutionStatus } from "./types/Institution";

interface InstitutionsTableProps {
  institutions: Institution[];
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onViewDetails: (institution: Institution) => void;
  onStatusChange: (id: string, status: InstitutionStatus) => void;
  handleDeleteClick: (institution: Institution) => void;
}

const statusStyles: Record<InstitutionStatus, string> = {
  Active: "bg-emerald-50 text-emerald-700",
  Pending: "bg-yellow-50 text-yellow-700",
  Suspended: "bg-red-50 text-red-700",
};

export function InstitutionsTable({
  institutions,
  page,
  pageSize,
  onPageChange,
  onViewDetails,
  onStatusChange,
  handleDeleteClick,
}: InstitutionsTableProps) {
  const totalPages = Math.ceil(institutions.length / pageSize);
  const start = (page - 1) * pageSize;
  const visibleInstitutions = institutions.slice(start, start + pageSize);

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
        <div>
          <h2 className="font-semibold text-slate-800">All Institutions</h2>
          <p className="mt-1 text-xs text-slate-500">
            Manage registered institutions
          </p>
        </div>

        <span className="text-sm text-slate-500">
          {institutions.length} results
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-225 text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-3 font-semibold">Institution</th>
              <th className="px-5 py-3 font-semibold">Type</th>
              <th className="px-5 py-3 font-semibold">Location</th>
              <th className="px-5 py-3 font-semibold">Students</th>
              <th className="px-5 py-3 font-semibold">Joined</th>
              <th className="px-5 py-3 font-semibold">Status</th>
              <th className="px-5 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {visibleInstitutions.map((institution) => (
              <tr
                key={institution.id}
                className="transition hover:bg-slate-50/70"
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E8F3F0] font-bold text-[#073B3A]">
                      {institution.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-medium text-slate-800">
                        {institution.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {institution.email}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-5 py-4 text-slate-600">{institution.type}</td>

                <td className="px-5 py-4 text-slate-600">
                  {institution.city}, {institution.country}
                </td>

                <td className="px-5 py-4 font-medium text-slate-700">
                  {institution.students.toLocaleString()}
                </td>

                <td className="px-5 py-4 text-slate-500">
                  {new Date(institution.joinedAt).toLocaleDateString()}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[institution.status]}`}
                  >
                    {institution.status}
                  </span>
                </td>

                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-1">
                    {institution.status !== "Active" && (
                      <button
                        onClick={() => onStatusChange(institution.id, "Active")}
                        title="Activate"
                        className="rounded-lg p-2 text-emerald-600 hover:bg-emerald-50"
                      >
                        <Check size={17} />
                      </button>
                    )}

                    {institution.status !== "Suspended" && (
                      <button
                        onClick={() =>
                          onStatusChange(institution.id, "Suspended")
                        }
                        title="Suspend"
                        className="rounded-lg p-2 text-amber-600 hover:bg-amber-50"
                      >
                        <Ban size={16} />
                      </button>
                    )}
                    {/* View Details */}
                    <button
                      title="View user details"
                      aria-label={`View details of ${institution.name}`}
                      onClick={() => onViewDetails(institution)}
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-[#087B72]"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      onClick={() => handleDeleteClick(institution)}
                      title="Delete institution"
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {visibleInstitutions.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-5 py-12 text-center text-slate-500"
                >
                  <MoreHorizontal className="mx-auto mb-2" size={24} />
                  No institutions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          Showing {institutions.length === 0 ? 0 : start + 1}–
          {Math.min(start + pageSize, institutions.length)} of{" "}
          {institutions.length} institutions
        </p>

        <div className="flex items-center gap-2">
          <button
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Previous page"
          >
            <ChevronLeft size={17} />
          </button>

          <span className="text-sm text-slate-600">
            Page {totalPages === 0 ? 0 : page} of {totalPages}
          </span>

          <button
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Next page"
          >
            <ChevronRight size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}
