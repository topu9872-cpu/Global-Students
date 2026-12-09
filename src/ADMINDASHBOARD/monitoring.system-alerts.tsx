
import { AlertTriangle, Info, ShieldAlert, Check } from "lucide-react";
import { AlertSeverity, SystemAlert } from "./types/monitoring";

interface Props {
  alerts: SystemAlert[];
  onResolve: (id: string) => void;
}

const severityConfig: Record<
  AlertSeverity,
  { icon: typeof Info; style: string }
> = {
  Critical: {
    icon: ShieldAlert,
    style: "bg-red-50 text-red-700",
  },
  Warning: {
    icon: AlertTriangle,
    style: "bg-amber-50 text-amber-700",
  },
  Info: {
    icon: Info,
    style: "bg-sky-50 text-sky-700",
  },
};

export default function SystemAlerts({ alerts, onResolve }: Props) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="font-bold text-[#073B3A]">System Alerts</h2>
          <p className="mt-1 text-sm text-slate-500">
            Recent system events and warnings
          </p>
        </div>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          {alerts.filter((alert) => !alert.resolved).length} Active
        </span>
      </div>

      <div className="divide-y divide-slate-100">
        {alerts.map((alert) => {
          const config = severityConfig[alert.severity];
          const Icon = config.icon;

          return (
            <div
              key={alert.id}
              className="flex flex-col gap-3 py-4 sm:flex-row sm:items-start sm:justify-between"
            >
              <div className="flex gap-3">
                <div className={`rounded-lg p-2 ${config.style}`}>
                  <Icon size={18} />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold text-slate-700">
                      {alert.title}
                    </h3>

                    {alert.resolved && (
                      <span className="text-xs text-emerald-600">
                        Resolved
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-sm text-slate-500">
                    {alert.description}
                  </p>

                  <p className="mt-2 text-xs text-slate-400">
                    {alert.source} · {alert.timestamp}
                  </p>
                </div>
              </div>

              {!alert.resolved && (
                <button
                  onClick={() => onResolve(alert.id)}
                  className="flex w-fit items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
                >
                  <Check size={14} />
                  Resolve
                </button>
              )}
            </div>
          );
        })}

        {alerts.length === 0 && (
          <p className="py-8 text-center text-sm text-slate-400">
            No system alerts.
          </p>
        )}
      </div>
    </section>
  );
}
