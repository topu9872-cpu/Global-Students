
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {   OpportunityData,
  ResourceData,
  RevenueData,
  UserGrowthData, } from "./types/Reports";



interface ReportChartsProps {
  userGrowth: UserGrowthData[];
  revenue: RevenueData[];
  opportunities: OpportunityData[];
  resources: ResourceData[];
}

const chartColors = ["#073B3A", "#4F8F83", "#A9C9BE", "#D8E8E2", "#E8C77A"];

export default function ReportCharts({
  userGrowth,
  revenue,
  opportunities,
  resources,
}: ReportChartsProps) {
  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      {/* User Growth */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-5">
          <h2 className="font-semibold text-slate-900">User Growth</h2>
          <p className="mt-1 text-xs text-slate-500">
            Student and teacher registration trends
          </p>
        </div>

        <div className="h-70">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={userGrowth}>
              <defs>
                <linearGradient id="studentGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#073B3A" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#073B3A" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="teacherGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#A9C9BE" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#A9C9BE" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />

              <Area
                type="monotone"
                dataKey="students"
                name="Students"
                stroke="#073B3A"
                fill="url(#studentGradient)"
                strokeWidth={2}
              />

              <Area
                type="monotone"
                dataKey="teachers"
                name="Teachers"
                stroke="#A9C9BE"
                fill="url(#teacherGradient)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Revenue */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-5">
          <h2 className="font-semibold text-slate-900">Revenue Overview</h2>
          <p className="mt-1 text-xs text-slate-500">
            Estimated subscription revenue in BDT
          </p>
        </div>

        <div className="h-70">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenue}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                formatter={(value) => [
                  `৳${Number(value).toLocaleString()}`,
                  "Revenue",
                ]}
              />
              <Bar
                dataKey="revenue"
                name="Revenue"
                fill="#073B3A"
                radius={[5, 5, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Opportunity Distribution */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-5">
          <h2 className="font-semibold text-slate-900">
            Opportunity Distribution
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Opportunities by category
          </p>
        </div>

        <div className="h-70">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={opportunities}
                dataKey="count"
                nameKey="type"
                cx="50%"
                cy="50%"
                outerRadius={95}
                innerRadius={55}
                paddingAngle={3}
              >
                {opportunities.map((item, index) => (
                  <Cell
                    key={item.type}
                    fill={chartColors[index % chartColors.length]}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Resource Downloads */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-5">
          <h2 className="font-semibold text-slate-900">
            Popular Learning Resources
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Most downloaded resources
          </p>
        </div>

        <div className="h-70">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={resources} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 12 }} />
              <YAxis
                type="category"
                dataKey="name"
                width={105}
                tick={{ fontSize: 11 }}
              />
              <Tooltip />
              <Bar
                dataKey="downloads"
                name="Downloads"
                fill="#4F8F83"
                radius={[0, 5, 5, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
