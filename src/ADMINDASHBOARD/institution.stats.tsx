
import {
  Building2,
  CheckCircle2,
  Clock3,
  Ban,
} from "lucide-react";
import { Institution } from "./types/Institution";

interface InstitutionStatsProps {
  institutions: Institution[];
}

export function InstitutionStats({
  institutions,
}: InstitutionStatsProps) {
  const stats = [
    {
      label: "Total Institutions",
      value: institutions.length,
      icon: Building2,
    },
    {
      label: "Active",
      value: institutions.filter((item) => item.status === "Active").length,
      icon: CheckCircle2,
    },
    {
      label: "Pending",
      value: institutions.filter((item) => item.status === "Pending").length,
      icon: Clock3,
    },
    {
      label: "Suspended",
      value: institutions.filter((item) => item.status === "Suspended").length,
      icon: Ban,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map(({ label, value, icon: Icon }) => (
        <div
          key={label}
          className="rounded-xl border border-slate-200 bg-white p-5"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">{label}</p>
            <div className="rounded-lg bg-[#E8F3F0] p-2 text-[#073B3A]">
              <Icon size={19} />
            </div>
          </div>

          <p className="mt-4 text-2xl font-bold text-slate-800">
            {value.toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
}
