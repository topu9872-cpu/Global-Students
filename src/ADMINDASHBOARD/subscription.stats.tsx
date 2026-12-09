
import {
  CreditCard,
  Users,
  CircleCheck,
  Wallet,
} from "lucide-react";

interface SubscriptionStatsProps {
  totalPlans: number;
  activePlans: number;
  subscribers: number;
  monthlyRevenue: number;
}

export default function SubscriptionStats({
  totalPlans,
  activePlans,
  subscribers,
  monthlyRevenue,
}: SubscriptionStatsProps) {
  const stats = [
    {
      label: "Total Plans",
      value: totalPlans,
      icon: CreditCard,
    },
    {
      label: "Active Plans",
      value: activePlans,
      icon: CircleCheck,
    },
    {
      label: "Total Subscribers",
      value: subscribers.toLocaleString(),
      icon: Users,
    },
    {
      label: "Estimated Monthly Revenue",
      value: `৳${monthlyRevenue.toLocaleString()}`,
      icon: Wallet,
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
