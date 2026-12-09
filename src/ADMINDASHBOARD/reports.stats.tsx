
import {
  Users,
  UserPlus,
  BriefcaseBusiness,
  Wallet,
} from "lucide-react";
import { ReportStats } from "./types/Reports";

interface ReportStatsProps {
  stats: ReportStats;
}

export default function ReportStatsCards({ stats }: ReportStatsProps) {
  const cards = [
    {
      label: "Total Users",
      value: stats.totalUsers.toLocaleString(),
      detail: `+${stats.newUsers.toLocaleString()} new users`,
      icon: Users,
    },
    {
      label: "New Users",
      value: stats.newUsers.toLocaleString(),
      detail: "During selected period",
      icon: UserPlus,
    },
    {
      label: "Opportunities",
      value: stats.totalOpportunities.toLocaleString(),
      detail: `${stats.totalApplications.toLocaleString()} applications`,
      icon: BriefcaseBusiness,
    },
    {
      label: "Estimated Revenue",
      value: `৳${stats.totalRevenue.toLocaleString()}`,
      detail: `${stats.revenueGrowth >= 0 ? "+" : ""}${stats.revenueGrowth}% vs previous period`,
      icon: Wallet,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.label}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">{card.label}</p>
              <div className="rounded-lg bg-[#E8F3F0] p-2">
                <Icon size={19} className="text-[#073B3A]" />
              </div>
            </div>

            <h3 className="mt-4 text-2xl font-semibold text-slate-900">
              {card.value}
            </h3>

            <p className="mt-1 text-xs text-slate-500">{card.detail}</p>
          </div>
        );
      })}
    </div>
  );
}
