"use client";

import {
  ArrowRight,
  Clock,
  Briefcase,
  Globe,
} from "lucide-react";
import DashboardCalendar from "./dashboard.Calendar";
import Link from "next/link";

const BottomWidgets = () => {
  const scrollBars = [15, 25, 40, 55, 72, 88, 100];
  const progressBars = [25, 42, 60, 78, 95];

  return (
    <div className="space-y-5">
      {/* 4-Card Analytics & Opportunity Row */}

{/* Analytics & Opportunity Cards */}
<div className="grid grid-cols-1 items-stretch gap-x-2 gap-y-4 sm:grid-cols-2 xl:grid-cols-4">
  {/* 1. Learning Progress */}
  <div className="flex min-h-52 min-w-0 flex-col justify-between rounded-2xl border border-(--border-color) bg-(--card-bg) p-4 shadow-2xs">
    <div className="mb-4 flex items-center justify-between gap-2">
      <h3 className="text-sm font-bold text-(--text-primary)">
        Learning Progress
      </h3>
      <button className="flex shrink-0 items-center gap-1 text-xs font-semibold text-(--accent-color) hover:underline">
        Details <ArrowRight className="h-3 w-3" />
      </button>
    </div>

    <div className="flex flex-1 items-center justify-between gap-3">
      <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 36 36">
          <path
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            fill="none"
            stroke="var(--border-color)"
            strokeWidth="3.5"
          />
          <path
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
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
        {[
          { label: 'Completed', value: '72%', color: 'bg-(--accent-color)' },
          { label: 'In Progress', value: '18%', color: 'bg-(--accent-soft)' },
          { label: 'Not Started', value: '10%', color: 'bg-(--accent-color)/70' },
        ].map((item) => (
          <div key={item.label} className="flex items-center justify-between gap-1">
            <span className="flex min-w-0 items-center gap-1.5 text-(--text-secondary)">
              <span className={`h-2 w-2 shrink-0 rounded-full ${item.color}`} />
              <span className="truncate">{item.label}</span>
            </span>
            <span className="font-bold text-(--text-primary)">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>

    <p className="mt-4 text-(length:--font-size-11) font-medium text-(--text-secondary)">
      Overall Progress
    </p>
  </div>

  {/* 2. Today's Scrolling Time */}
  <div className="flex min-h-52 min-w-0 flex-col justify-between rounded-2xl border border-(--border-color) bg-(--card-bg) p-4 shadow-2xs">
    <div className="flex items-center gap-2">
      <Clock className="h-4 w-4 shrink-0 text-(--accent-color)" />
      <h3 className="text-sm font-bold text-(--text-primary)">
        Today&apos;s Scrolling Time
      </h3>
    </div>

    <div className="mt-5 flex items-end justify-between gap-2">
      <div className="min-w-0">
        <p className="text-2xl font-extrabold text-(--text-primary)">
          1h 24m
        </p>
        <p className="mt-1 text-xs font-semibold text-(--accent-color)">
          ↑ +18 min
        </p>
        <p className="text-(length:--font-size-11) text-(--text-secondary)">
          than yesterday
        </p>
      </div>

      <div className="flex h-20 shrink-0 items-end gap-1">
        {scrollBars.map((h, i) => (
          <div
            key={i}
            style={{ height: `${h}%` }}
            className="w-2 rounded-t-sm bg-(--accent-color)"
          />
        ))}
      </div>
    </div>
  </div>

  {/* 3. Calendar */}
  <div className="min-w-0 overflow-hidden">
    <DashboardCalendar />
  </div>


{/* 4. Opportunity */}
<div className="relative flex h-full min-h-52 min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-(--border-color) bg-(--accent-soft) p-4">

  <div className="flex items-center justify-between">
    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-(--card-bg) text-(--accent-color)">
      <Briefcase className="h-5 w-5" />
    </div>

    <Globe className="h-9 w-9 text-(--accent-color)/20" />
  </div>

  <div>
    <h3 className="text-sm font-bold text-(--text-primary)">
      Global Opportunities
    </h3>
    <p className="mt-1 text-xs text-(--text-secondary)">
      Scholarships, internships & more.
    </p>
  </div>

  <Link href={'/opportunities'}
    className="flex mb-8 w-fit items-center gap-2 rounded-lg bg-(--accent-color) px-3 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
  >
    Explore Now
    <ArrowRight className="h-3.5 w-3.5" />
  </Link>
</div>


</div>
    </div>
  );
};

export default BottomWidgets;
