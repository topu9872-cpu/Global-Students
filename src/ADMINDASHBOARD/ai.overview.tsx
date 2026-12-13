import {
  Activity,
  CheckCircle2,
  Coins,
  Cpu,
  XCircle,
} from "lucide-react";

const stats = [
  {
    label: "Total Requests",
    value: "24,850",
    change: "+12.5%",
    icon: Activity,
  },
  {
    label: "Successful Requests",
    value: "24,120",
    change: "97.1%",
    icon: CheckCircle2,
  },
  {
    label: "Failed Requests",
    value: "730",
    change: "2.9%",
    icon: XCircle,
  },
  {
    label: "Total Tokens",
    value: "8.4M",
    change: "This month",
    icon: Cpu,
  },
];

const AIOverview = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-xl border border-gray-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">{stat.label}</p>
                <Icon size={20} className="text-sky-600" />
              </div>

              <h3 className="mt-3 text-2xl font-semibold text-gray-900">
                {stat.value}
              </h3>

              <p className="mt-1 text-xs text-gray-500">{stat.change}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center gap-2">
            <Coins size={20} className="text-sky-600" />
            <h3 className="font-semibold text-gray-900">
              Estimated AI Cost
            </h3>
          </div>

          <p className="mt-4 text-3xl font-semibold text-gray-900">
            $124.80
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Mock monthly usage estimate
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h3 className="font-semibold text-gray-900">Request Success Rate</h3>

          <div className="mt-5 h-3 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-emerald-500"
              style={{ width: "97.1%" }}
            />
          </div>

          <div className="mt-3 flex justify-between text-sm">
            <span className="text-gray-500">Successful</span>
            <span className="font-medium text-gray-900">97.1%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIOverview;