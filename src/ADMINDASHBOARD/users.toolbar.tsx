
import {
  Search,
  Plus,
  Download,
  Filter,
  X,
} from "lucide-react";

interface UserToolbarProps {
  search: string;
  setSearch: (value: string) => void;
  role: string;
  setRole: (value: string) => void;
  status: string;
  setStatus: (value: string) => void;
  onAdd: () => void;
  onExport: () => void;
  onReset: () => void;
}

export default function UserToolbar({
  search,
  setSearch,
  role,
  setRole,
  status,
  setStatus,
  onAdd,
  onExport,
  onReset,
}: UserToolbarProps) {
  const hasFilters = search || role !== "All" || status !== "All";

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">

        <div>
          <h3 className="font-semibold text-[#073B3A]">
            All Users
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Manage and monitor platform accounts.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={onExport}
            className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-medium hover:bg-slate-50"
          >
            <Download size={16} />
            Export
          </button>

          <button
            onClick={onAdd}
            className="flex items-center gap-2 rounded-lg bg-[#073B3A] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#0B5350]"
          >
            <Plus size={17} />
            Add User
          </button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">

        <div className="relative md:col-span-1">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name or email..."
            className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-teal-600"
          />
        </div>

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-teal-600"
        >
          <option value="All">All Roles</option>
          <option value="Student">Student</option>
          <option value="Teacher">Teacher</option>
          <option value="Mentor">Mentor</option>
          <option value="Institution Admin">Institution Admin</option>
          <option value="Platform Admin">Platform Admin</option>
        </select>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-teal-600"
        >
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Pending">Pending</option>
          <option value="Suspended">Suspended</option>
        </select>
      </div>

      {hasFilters && (
        <div className="mt-3 flex justify-end">
          <button
            onClick={onReset}
            className="flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-red-600"
          >
            <X size={14} />
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}
