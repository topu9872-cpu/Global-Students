
import { Download, CalendarDays } from "lucide-react";
import { ReportPeriod } from "./types/Reports";

interface ReportFiltersProps {
  period: ReportPeriod;
  setPeriod: (period: ReportPeriod) => void;
  onExport: () => void;
}

export default function ReportFilters({
  period,
  setPeriod,
  onExport,
}: ReportFiltersProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2">
        <CalendarDays size={18} className="text-slate-500" />

        <span className="text-sm font-medium text-slate-700">
          Reporting Period
        </span>

        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value as ReportPeriod)}
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#0B514E]"
        >
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 90 days</option>
          <option value="12m">Last 12 months</option>
        </select>
      </div>

      <button
        onClick={onExport}
        className="flex items-center justify-center gap-2 rounded-lg bg-[#073B3A] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#0B514E]"
      >
        <Download size={16} />
        Export Report
      </button>
    </div>
  );
}
