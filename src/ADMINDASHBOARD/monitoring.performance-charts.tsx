
"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { PerformanceData } from "./types/monitoring";


interface Props {
  data: PerformanceData[];
}

export default function PerformanceCharts({ data }: Props) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-5">
        <h2 className="font-bold text-[#073B3A]">
          API Performance
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Request volume, errors, and response time
        </p>
      </div>

      <div className="h-75 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="time" tickLine={false} />
            <YAxis tickLine={false} />
            <Tooltip />
            <Legend />

            <Area
              type="monotone"
              dataKey="requests"
              name="Requests"
              stroke="#087B72"
              fill="#087B72"
              fillOpacity={0.12}
            />

            <Area
              type="monotone"
              dataKey="errors"
              name="Errors"
              stroke="#DC6B62"
              fill="#DC6B62"
              fillOpacity={0.08}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
