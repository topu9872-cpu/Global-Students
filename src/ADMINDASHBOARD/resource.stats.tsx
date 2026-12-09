
import {
  BookOpen,
  CheckCircle2,
  Clock3,
  Download,
} from "lucide-react";
import { Resource } from "./types/Resource";

interface ResourceStatsProps {
  resources: Resource[];
}

export function ResourceStats({ resources }: ResourceStatsProps) {
  const stats = [
    {
      label: "Total Resources",
      value: resources.length,
      icon: BookOpen,
    },
    {
      label: "Published",
      value: resources.filter((item) => item.status === "Published").length,
      icon: CheckCircle2,
    },
    {
      label: "Pending Review",
      value: resources.filter((item) => item.status === "Pending").length,
      icon: Clock3,
    },
    {
      label: "Total Downloads",
      value: resources.reduce((total, item) => total + item.downloads, 0),
      icon: Download,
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
