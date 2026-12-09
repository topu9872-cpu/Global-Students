
import { Cpu, MemoryStick, HardDrive } from "lucide-react";

interface Props {
  metrics: {
    cpu: number;
    memory: number;
    disk: number;
  };
}

const resources = [
  {
    key: "cpu",
    label: "CPU Usage",
    icon: Cpu,
    color: "bg-[#087B72]",
  },
  {
    key: "memory",
    label: "Memory Usage",
    icon: MemoryStick,
    color: "bg-sky-600",
  },
  {
    key: "disk",
    label: "Disk Usage",
    icon: HardDrive,
    color: "bg-amber-500",
  },
] as const;

export default function ResourceUsage({ metrics }: Props) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <h2 className="font-bold text-[#073B3A]">Resource Usage</h2>
      <p className="mt-1 text-sm text-slate-500">
        Current server resource utilization
      </p>

      <div className="mt-6 space-y-6">
        {resources.map((resource) => {
          const Icon = resource.icon;
          const value = metrics[resource.key];

          return (
            <div key={resource.key}>
              <div className="mb-2 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                  <Icon size={17} className="text-slate-400" />
                  {resource.label}
                </div>

                <span className="text-sm font-semibold text-[#073B3A]">
                  {value}%
                </span>
              </div>

              <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full ${resource.color}`}
                  style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
