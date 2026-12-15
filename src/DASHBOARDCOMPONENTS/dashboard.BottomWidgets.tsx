"use client";

import {
  ArrowRight,
  Clock,
  Briefcase,
  Globe,
  Users,
  ArrowUpRight,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import DashboardCalendar from "./dashboard.Calendar";

const scrollBars = [15, 25, 40, 55, 72, 88, 100];

const progress = [
  { label: "Completed", value: "72%", color: "bg-(--accent-color)" },
  { label: "In Progress", value: "18%", color: "bg-(--accent-soft)" },
  { label: "Not Started", value: "10%", color: "bg-(--accent-color)/70" },
];

const card =
  "min-h-52 min-w-0 rounded-2xl border border-(--border-color) bg-(--card-bg) p-4 shadow-2xs";
const user = {
  role: "teacher",
};
const BottomWidgets = () => (
  <div className="grid grid-cols-1 items-stretch gap-x-2 gap-y-4 sm:grid-cols-2 xl:grid-cols-4">
    <div className={`${card} flex flex-col justify-between`}>
      <div className="mb-4 flex justify-between gap-2">
        <h3 className="text-sm font-bold text-(--text-primary)">
          Learning Progress
        </h3>
        <button className="flex shrink-0 items-center gap-1 text-xs font-semibold text-(--accent-color) hover:underline">
          Details <ArrowRight size={12} />
        </button>
      </div>

      <div className="flex flex-1 items-center justify-between gap-3">
        <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 36 36">
            <circle
              cx="18"
              cy="18"
              r="15.9155"
              fill="none"
              stroke="var(--border-color)"
              strokeWidth="3.5"
            />
            <circle
              cx="18"
              cy="18"
              r="15.9155"
              fill="none"
              stroke="var(--accent-color)"
              strokeWidth="3.5"
              strokeDasharray="72, 100"
              strokeLinecap="round"
            />
          </svg>
          <span className="absolute text-base font-bold text-(--text-primary)">
            72%
          </span>
        </div>

        <div className="min-w-0 flex-1 space-y-2 text-(length:--font-size-11)">
          {progress.map(({ label, value, color }) => (
            <div
              key={label}
              className="flex items-center justify-between gap-1"
            >
              <span className="flex min-w-0 items-center gap-1.5 text-(--text-secondary)">
                <span className={`h-2 w-2 shrink-0 rounded-full ${color}`} />
                <span className="truncate">{label}</span>
              </span>
              <span className="font-bold text-(--text-primary)">{value}</span>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-4 text-(length:--font-size-11) font-medium text-(--text-secondary)">
        Overall Progress
      </p>
    </div>
    {/* Calendar */}
    <div className="min-w-0 overflow-hidden">
      <DashboardCalendar />
    </div>
    <Link
      href="/community"
      className={`${card} group relative overflow-hidden transition-all duration-300 hover:border-(--accent-color)/40`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-(--accent-color)/10 text-(--accent-color)">
            <Users size={23} strokeWidth={1.8} />
          </div>

          <div>
            <h3 className="text-sm font-bold text-(--text-primary)">
              Community
            </h3>
            <p className="text-xs text-(--text-secondary)">Growing together</p>
          </div>
        </div>

        <ArrowUpRight
          size={18}
          className="text-(--text-secondary) transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-(--accent-color)"
        />
      </div>

      <div className="mt-8">
        <div className="flex items-center gap-3">
          <span className="text-4xl font-bold tracking-tight text-(--text-primary)">
            2.4K
          </span>
          <span className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-1 text-xs font-semibold text-emerald-500">
            <TrendingUp size={13} />
            8%
          </span>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-(--border-color) pt-4">
          <span className="text-xs font-medium text-(--text-secondary)">
            Active members
          </span>

          <div className="flex -space-x-2.5">
            {[
              "https://i.pravatar.cc/100?img=12",
              "https://i.pravatar.cc/100?img=33",
              "https://i.pravatar.cc/100?img=47",
              "https://i.pravatar.cc/100?img=5",
            ].map((src, index) => (
              <img
                key={index}
                src={src}
                alt="Community member"
                className="size-8 rounded-full border-2 border-(--card-background) object-cover"
              />
            ))}

            <span className="flex size-8 items-center justify-center rounded-full border-2 border-(--card-background) bg-(--accent-color)/10 text-[10px] font-bold text-(--accent-color)">
              +2K
            </span>
          </div>
        </div>
      </div>
    </Link>

    {/* Opportunities */}
    <div className="flex min-h-52 min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-(--border-color) bg-(--accent-soft) p-4">
      <div className="flex items-center justify-between">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-(--card-bg) text-(--accent-color)">
          <Briefcase size={20} />
        </div>
        <Globe size={36} className="text-(--accent-color)/20" />
      </div>

      <div>
        <h3 className="text-sm font-bold text-(--text-primary)">
          Global Opportunities
        </h3>
        <p className="mt-1 text-xs text-(--text-secondary)">
          Scholarships, internships & more.
        </p>
      </div>

      <Link
        href="/opportunities"
        className="mb-8 flex w-fit items-center gap-2 rounded-lg bg-(--accent-color) px-3 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
      >
        Explore Now <ArrowRight size={14} />
      </Link>
    </div>
  </div>
);

export default BottomWidgets;
