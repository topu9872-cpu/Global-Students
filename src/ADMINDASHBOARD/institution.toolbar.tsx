
import {
  Plus,
  Search,
  Download,
  RotateCcw,
} from "lucide-react";
import { InstitutionStatus, InstitutionType } from "./types/Institution";


interface InstitutionToolbarProps {
  search: string;
  setSearch: (value: string) => void;
  type: string;
  setType: (value: string) => void;
  status: string;
  setStatus: (value: string) => void;
  onAdd: () => void;
  onExport: () => void;
  onReset: () => void;
}

export function InstitutionToolbar({
  search,
  setSearch,
  type,
  setType,
  status,
  setStatus,
  onAdd,
  onExport,
  onReset,
}: InstitutionToolbarProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div className="relative w-full xl:max-w-sm">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search institutions..."
            className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#073B3A]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <select
            value={type}
            onChange={(event) => setType(event.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#073B3A]"
          >
            <option value="All">All Types</option>
            {(
              [
                "School",
                "College",
                "University",
                "Training Center",
              ] as InstitutionType[]
            ).map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#073B3A]"
          >
            <option value="All">All Status</option>
            {(["Active", "Pending", "Suspended"] as InstitutionStatus[]).map(
              (item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ),
            )}
          </select>

          <button
            onClick={onReset}
            title="Reset filters"
            className="rounded-lg border border-slate-200 p-2.5 text-slate-600 transition hover:bg-slate-50"
          >
            <RotateCcw size={17} />
          </button>

          <button
            onClick={onExport}
            className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <Download size={17} />
            Export
          </button>

          <button
            onClick={onAdd}
            className="flex items-center gap-2 rounded-lg bg-[#073B3A] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#0B514E]"
          >
            <Plus size={17} />
            Add Institution
          </button>
        </div>
      </div>
    </div>
  );
}
