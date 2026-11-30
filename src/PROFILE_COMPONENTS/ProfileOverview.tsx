"use client";

import React, { useState } from "react";
import {
  FiUser,
  FiMail,
  FiMapPin,
  FiBookOpen,
  FiBarChart2,
  FiClock,
  FiAward,
} from "react-icons/fi";
import { FaGraduationCap, FaFire } from "react-icons/fa";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import type {
  AboutMeCardProps,
  ChartPoint,
  CustomTooltipProps,
  LearningStatsCardProps,
  Profile,
  Stats,
} from "@/PROFILE_COMPONENTS/Profile_Types/ProfilePage";

const CustomChartTooltip: React.FC<CustomTooltipProps> = ({ active, payload }) => {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const point = payload[0]?.payload;
  const hours = payload[0]?.value ?? point?.hours ?? 0;

  return (
    <div className="whitespace-nowrap rounded-lg border border-(--border-color) bg-(--card-bg) px-2.5 py-1.5 text-xs text-(--text-primary) shadow-md">
      <div className="text-center font-bold">{hours}h</div>
      <div className="text-[10px] text-(--text-secondary)">
        {point?.label ?? point?.month ?? ""}
      </div>
    </div>
  );
};

const AboutMeCard: React.FC<AboutMeCardProps> = ({ profile }) => (
  <div className="flex flex-col justify-between rounded-2xl border border-white/80 bg-[#F7FAFF]/90 p-6 shadow-[0_4px_20px_-4px_rgba(20,56,130,0.06)] transition-colors dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-none">
    <div>
      <div className="mb-4 flex items-center gap-2.5">
        <FiUser className="h-5 w-5 text-(--accent-color)" />
        <h2 className="text-lg font-semibold text-(--text-primary)">About Me</h2>
      </div>

      <p className="mb-5 text-sm leading-relaxed text-(--text-secondary)">
        {profile.bio}
      </p>

      <div className="space-y-3.5 text-sm">
        <div className="flex items-start gap-3">
          <FiMail className="mt-1 h-4 w-4 shrink-0 text-(--accent-color)" />
          <div>
            <div className="text-xs text-(--text-secondary)">Email</div>
            <div className="font-medium text-(--text-primary)">{profile.email}</div>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <FiMapPin className="mt-1 h-4 w-4 shrink-0 text-(--accent-color)" />
          <div>
            <div className="text-xs text-(--text-secondary)">Location</div>
            <div className="font-medium text-(--text-primary)">{profile.location}</div>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <FaGraduationCap className="mt-1 h-4 w-4 shrink-0 text-(--accent-color)" />
          <div>
            <div className="text-xs text-(--text-secondary)">Study Level</div>
            <div className="font-medium text-(--text-primary)">{profile.studyLevel}</div>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <FiBookOpen className="mt-1 h-4 w-4 shrink-0 text-(--accent-color)" />
          <div>
            <div className="text-xs text-(--text-secondary)">Interests</div>
            <div className="font-medium text-(--text-primary)">{profile.interests}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const LearningStatsCard: React.FC<LearningStatsCardProps> = ({
  stats,
  chartData,
  onSelectMonth,
  onViewDetails,
}) => (
  <div className="flex flex-col justify-between rounded-2xl border border-white/80 bg-[#F7FAFF]/90 p-6 shadow-[0_4px_20px_-4px_rgba(20,56,130,0.06)] transition-colors dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-none">
    <div>
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <FiBarChart2 className="h-5 w-5 text-(--accent-color)" />
          <h2 className="text-lg font-semibold text-(--text-primary)">
            Learning Statistics
          </h2>
        </div>
        <button
          type="button"
          onClick={onViewDetails}
          className="cursor-pointer text-xs font-medium text-(--text-secondary) transition hover:text-(--accent-color)"
        >
          View Details →
        </button>
      </div>

      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div
          className="rounded-xl border p-3.5 text-center"
          style={{
            backgroundColor:
              "color-mix(in srgb, var(--accent-color) 8%, var(--card-bg))",
            borderColor:
              "color-mix(in srgb, var(--accent-color) 18%, var(--border-color))",
          }}
        >
          <FiBookOpen className="mx-auto mb-1.5 h-4 w-4 text-(--accent-color)" />
          <div className="text-xl font-bold text-(--text-primary)">
            {stats.totalCourses}
          </div>
          <div className="text-xs text-(--text-secondary)">Total Courses</div>
        </div>

        <div
          className="rounded-xl border p-3.5 text-center"
          style={{
            backgroundColor:
              "color-mix(in srgb, var(--accent-color) 8%, var(--card-bg))",
            borderColor:
              "color-mix(in srgb, var(--accent-color) 18%, var(--border-color))",
          }}
        >
          <FiClock className="mx-auto mb-1.5 h-4 w-4 text-(--accent-color)" />
          <div className="text-xl font-bold text-(--text-primary)">
            {stats.learningHours}
          </div>
          <div className="text-xs text-(--text-secondary)">Learning Hours</div>
        </div>

        <div
          className="rounded-xl border p-3.5 text-center"
          style={{
            backgroundColor:
              "color-mix(in srgb, var(--accent-color) 8%, var(--card-bg))",
            borderColor:
              "color-mix(in srgb, var(--accent-color) 18%, var(--border-color))",
          }}
        >
          <FiAward className="mx-auto mb-1.5 h-4 w-4 text-amber-500" />
          <div className="text-xl font-bold text-(--text-primary)">
            {stats.certificates}
          </div>
          <div className="text-xs text-(--text-secondary)">Certificates</div>
        </div>

        <div
          className="rounded-xl border p-3.5 text-center"
          style={{
            backgroundColor:
              "color-mix(in srgb, var(--accent-color) 8%, var(--card-bg))",
            borderColor:
              "color-mix(in srgb, var(--accent-color) 18%, var(--border-color))",
          }}
        >
          <FaFire className="mx-auto mb-1.5 h-4 w-4 text-orange-500" />
          <div className="text-xl font-bold text-(--text-primary)">
            {stats.dayStreak}
          </div>
          <div className="text-xs text-(--text-secondary)">Day Streak</div>
        </div>
      </div>
    </div>

    <div className="h-40 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={chartData}
          margin={{ top: 16, right: 12, left: -18, bottom: 0 }}
          onClick={(state) => {
            if (state && state.activeLabel) {
              onSelectMonth(String(state.activeLabel));
            }
          }}
        >
          <defs>
            <linearGradient id="learningHoursGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--accent-color)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="var(--accent-color)" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid
            stroke="var(--border-color)"
            strokeDasharray="3 3"
            vertical={false}
          />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--text-secondary)", fontSize: 11 }}
          />
          <YAxis
            domain={[0, 60]}
            ticks={[0, 20, 40, 60]}
            tickFormatter={(value: number) => `${value}h`}
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--text-secondary)", fontSize: 11 }}
          />
          <Tooltip content={<CustomChartTooltip />} />
          <Area
            type="monotone"
            dataKey="hours"
            stroke="var(--accent-color)"
            strokeWidth={2.5}
            fill="url(#learningHoursGradient)"
            dot={{
              r: 4,
              fill: "var(--accent-color)",
              stroke: "var(--card-bg)",
              strokeWidth: 2,
            }}
            activeDot={{
              r: 6,
              fill: "var(--accent-color)",
              stroke: "var(--card-bg)",
              strokeWidth: 2,
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export default function ProfileOverview() {
  const [selectedMonth, setSelectedMonth] = useState("Aug");

  const profile: Profile = {
    bio: "I'm Mehedi Hasan Topu, a passionate student who loves to learn new technologies, explore global opportunities, and build a better future.",
    email: "mehedi.topu@gmaii.com",
    location: "Dhaka, Bangladesh",
    studyLevel: "Bachelor's Degree",
    interests: "AI, Programming, Scholarships",
  };

  const stats: Stats = {
    totalCourses: 12,
    learningHours: "48.5h",
    certificates: 3,
    dayStreak: 7,
  };

  const chartData: ChartPoint[] = [
    { month: "Jun", hours: 16, label: "June" },
    { month: "Jul", hours: 29, label: "July" },
    { month: "Aug", hours: 48.5, label: "This Month" },
    { month: "Sep", hours: 50, label: "September" },
    { month: "Oct", hours: 38, label: "October" },
    { month: "Nov", hours: 50, label: "November" },
  ];

  const handleAction = (actionName: string) => {
    console.log("Triggered action:", actionName, "| Selected month:", selectedMonth);
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <AboutMeCard profile={profile} />
      </div>
      <div className="lg:col-span-7">
        <LearningStatsCard
          stats={stats}
          chartData={chartData}
          onSelectMonth={setSelectedMonth}
          onViewDetails={() => handleAction("view-details")}
        />
      </div>
    </div>
  );
}
