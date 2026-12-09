
import { Download, Plus, Search } from "lucide-react";
import { OpportunityStatus, OpportunityType } from "./types/opportunities";


interface OpportunityToolbarProps {
  search: string;
  setSearch: (value: string) => void;
  typeFilter: OpportunityType | "All";
  setTypeFilter: (value: OpportunityType | "All") => void;
  statusFilter: OpportunityStatus | "All";
  setStatusFilter: (value: OpportunityStatus | "All") => void;
  onAdd: () => void;
  onExport: () => void;
}

export default function OpportunityToolbar({
  search,
  setSearch,
  typeFilter,
  setTypeFilter,
  statusFilter,
  setStatusFilter,
  onAdd,
  onExport,
}: OpportunityToolbarProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-1 flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search opportunities..."
            className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#0B514E]"
          />
        </div>

        <select
          value={typeFilter}
          onChange={(e) =>
            setTypeFilter(e.target.value as OpportunityType | "All")
          }
          className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#0B514E]"
        >
          <option value="All">All Types</option>
          <option value="Scholarship">Scholarship</option>
          <option value="Internship">Internship</option>
          <option value="Job">Job</option>
          <option value="Competition">Competition</option>
          <option value="Event">Event</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value as OpportunityStatus | "All")
          }
          className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#0B514E]"
        >
          <option value="All">All Statuses</option>
          <option value="Published">Published</option>
          <option value="Pending">Pending</option>
          <option value="Draft">Draft</option>
          <option value="Expired">Expired</option>
        </select>
      </div>

      <div className="flex gap-2">
        <button
          onClick={onExport}
          className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          <Download size={16} />
          Export
        </button>

        <button
          onClick={onAdd}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#073B3A] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#0B514E]"
        >
          <Plus size={17} />
          Add Opportunity
        </button>
      </div>
    </div>
  );
}
