
import { CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import { Service } from "./types/monitoring";

interface Props {
  services: Service[];
}

const statusConfig = {
  Operational: {
    icon: CheckCircle2,
    style: "bg-emerald-50 text-emerald-700",
  },
  Degraded: {
    icon: AlertTriangle,
    style: "bg-amber-50 text-amber-700",
  },
  Down: {
    icon: XCircle,
    style: "bg-red-50 text-red-700",
  },
};

export default function ServicesStatus({ services }: Props) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <h2 className="font-bold text-[#073B3A]">Services Status</h2>
      <p className="mt-1 text-sm text-slate-500">
        Health overview of platform services
      </p>

      <div className="mt-4 divide-y divide-slate-100">
        {services.map((service) => {
          const config = statusConfig[service.status];
          const Icon = config.icon;

          return (
            <div
              key={service.id}
              className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-semibold text-slate-700">
                  {service.name}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {service.description}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Uptime: {service.uptime} · Response: {service.responseTime} ms
                </p>
              </div>

              <span
                className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${config.style}`}
              >
                <Icon size={14} />
                {service.status}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
