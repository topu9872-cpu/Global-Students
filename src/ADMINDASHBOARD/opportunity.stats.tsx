
import {
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  Users,
} from "lucide-react";

interface OpportunityStatsProps {
  total: number;
  published: number;
  pending: number;
  applicants: number;
}

export default function OpportunityStats({
  total,
  published,
  pending,
  applicants,
}: OpportunityStatsProps) {
  const stats = [
    {
      label: "Total Opportunities",
      value: total,
      icon: BriefcaseBusiness,
    },
    {
      label: "Published",
      value: published,
      icon: CheckCircle2,
    },
    {
      label: "Pending Review",
      value: pending,
      icon: Clock3,
    },
    {
      label: "Total Applicants",
      value: applicants.toLocaleString(),
      icon: Users,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.label}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">{stat.label}</p>
              <div className="rounded-lg bg-[#E8F3F0] p-2">
                <Icon size={19} className="text-[#073B3A]" />
              </div>
            </div>

            <h3 className="mt-4 text-2xl font-semibold text-slate-900">
              {stat.value}
            </h3>
          </div>
        );
      })}
    </div>
  );
}
