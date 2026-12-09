
import {
  Server,
  Activity,
  Database,
  AlertTriangle,
} from "lucide-react";

interface Props {
  stats: {
    uptime: string;
    requests: number;
    responseTime: number;
    activeAlerts: number;
  };
}

const cards = [
  {
    key: "uptime",
    title: "System Uptime",
    icon: Server,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    suffix: "",
  },
  {
    key: "requests",
    title: "Requests / Hour",
    icon: Activity,
    color: "text-sky-600",
    bg: "bg-sky-50",
    suffix: "",
  },
  {
    key: "responseTime",
    title: "Avg. Response Time",
    icon: Database,
    color: "text-amber-600",
    bg: "bg-amber-50",
    suffix: " ms",
  },
  {
    key: "activeAlerts",
    title: "Active Alerts",
    icon: AlertTriangle,
    color: "text-red-600",
    bg: "bg-red-50",
    suffix: "",
  },
] as const;

export default function MonitoringStats({ stats }: Props) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        const value = stats[card.key];

        return (
          <div
            key={card.key}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">{card.title}</p>
              <div className={`rounded-lg p-2 ${card.bg} ${card.color}`}>
                <Icon size={19} />
              </div>
            </div>

            <p className="mt-4 text-2xl font-bold text-[#073B3A]">
              {value}{card.suffix}
            </p>
          </div>
        );
      })}
    </div>
  );
}
