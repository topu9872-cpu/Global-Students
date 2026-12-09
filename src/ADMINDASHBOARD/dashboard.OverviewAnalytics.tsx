"use client";

import { useState } from "react";
import {
  Users, GraduationCap, Building2, BriefcaseBusiness,
  TrendingUp, TrendingDown,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from "recharts";

const CHART_DATA = {
  "7 days": [
    { date: "Mon", users: 120, students: 95 },
    { date: "Tue", users: 180, students: 140 },
    { date: "Wed", users: 150, students: 120 },
    { date: "Thu", users: 260, students: 210 },
    { date: "Fri", users: 220, students: 180 },
    { date: "Sat", users: 310, students: 250 },
    { date: "Sun", users: 380, students: 300 },
  ],
  "30 days": [
    { date: "Week 1", users: 850, students: 700 },
    { date: "Week 2", users: 1100, students: 900 },
    { date: "Week 3", users: 1350, students: 1080 },
    { date: "Week 4", users: 1750, students: 1450 },
  ],
  "12 months": [
    { date: "Jan", users: 1200, students: 900 },
    { date: "Feb", users: 1500, students: 1100 },
    { date: "Mar", users: 1800, students: 1400 },
    { date: "Apr", users: 2100, students: 1700 },
    { date: "May", users: 2500, students: 2000 },
    { date: "Jun", users: 2900, students: 2300 },
    { date: "Jul", users: 3300, students: 2700 },
    { date: "Aug", users: 3700, students: 3000 },
    { date: "Sep", users: 4100, students: 3400 },
    { date: "Oct", users: 4600, students: 3800 },
    { date: "Nov", users: 5100, students: 4200 },
    { date: "Dec", users: 5800, students: 4800 },
  ],
};

const USER_DISTRIBUTION = [
  { name: "Students", value: 24580, color: "#087B72" },
  { name: "Teachers", value: 2450, color: "#8CBDB4" },
  { name: "Institutions", value: 186, color: "#E9B95B" },
  { name: "Others", value: 1234, color: "#CBD5E1" },
];

const STATS = [
  { title: "Total Users", value: "28,450", change: "+12.8%", icon: Users, positive: true, targetPage: "Users" },
  { title: "Students", value: "24,580", change: "+9.4%", icon: GraduationCap, positive: true, targetPage: "Users" },
  { title: "Institutions", value: "186", change: "+4.5%", icon: Building2, positive: true, targetPage: "Institutions" },
  { title: "Opportunities", value: "1,240", change: "-2.1%", icon: BriefcaseBusiness, positive: false, targetPage: "Opportunities" },
];

export function OverviewAnalytics({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [range, setRange] = useState<keyof typeof CHART_DATA>("30 days");

  return (
    <div className="space-y-6">
      {/* KPI Stat Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {STATS.map(({ title, value, change, icon: Icon, positive, targetPage }) => (
          <button
            key={title}
            onClick={() => onNavigate(targetPage)}
            className="rounded-xl border border-slate-200 bg-white p-5 text-left transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">{title}</span>
              <div className="rounded-lg bg-[#E8F2EF] p-2.5 text-[#087B72]">
                <Icon size={20} />
              </div>
            </div>
            <div className="mt-4 flex items-end justify-between">
              <span className="text-2xl font-bold text-slate-800">{value}</span>
              <span className={`flex items-center gap-1 text-xs font-semibold ${positive ? "text-emerald-600" : "text-red-500"}`}>
                {positive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                {change}
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-400">Compared to last month</p>
          </button>
        ))}
      </section>

      {/* Charts */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-[#073B3A]">User Growth</h3>
              <p className="mt-1 text-xs text-slate-400">Platform registration trends</p>
            </div>
            <select
              value={range}
              onChange={(e) => setRange(e.target.value as keyof typeof CHART_DATA)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-teal-600"
            >
              {Object.keys(CHART_DATA).map((key) => (
                <option key={key} value={key}>{key}</option>
              ))}
            </select>
          </div>

          <div className="mt-6 h-70 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={CHART_DATA[range]}>
                <defs>
                  <linearGradient id="usersGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#087B72" stopOpacity={0.22} />
                    <stop offset="100%" stopColor="#087B72" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#EDF1F0" vertical={false} />
                <XAxis dataKey="date" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#94A3B8" }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#94A3B8" }} />
                <Tooltip />
                <Area type="monotone" dataKey="users" name="Total Users" stroke="#087B72" strokeWidth={2.5} fill="url(#usersGradient)" />
                <Area type="monotone" dataKey="students" name="Students" stroke="#E9B95B" strokeWidth={2} fill="transparent" />
                <Legend />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="font-bold text-[#073B3A]">User Distribution</h3>
          <p className="mt-1 text-xs text-slate-400">Members by account type</p>

          <div className="mt-3 h-55">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={USER_DISTRIBUTION}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={88}
                  paddingAngle={3}
                >
                  {USER_DISTRIBUTION.map((item) => (
                    <Cell key={item.name} fill={item.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-3">
            {USER_DISTRIBUTION.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-slate-500">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  {item.name}
                </div>
                <span className="font-semibold text-slate-700">{item.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}