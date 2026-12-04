"use client";

import {
  ArrowRight,
  Clock,
  Briefcase,
  Crown,
  Check,
  Globe,
} from "lucide-react";
import DashboardCalendar from "./dashboard.Calendar";

const BottomWidgets = () => {
  const scrollBars = [15, 25, 40, 55, 72, 88, 100];
  const progressBars = [25, 42, 60, 78, 95];

  return (
    <div className="space-y-5">
      {/* 4-Card Analytics & Opportunity Row */}

{/* Analytics & Opportunity Cards */}
<div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-4">
  {/* 1. Learning Progress */}
  <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-(--border-color) bg-(--card-bg) p-4 shadow-2xs">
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

      <div className="min-w-0 flex-1 space-y-2 text-[11px]">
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

    <p className="mt-4 text-[11px] font-medium text-(--text-secondary)">
      Overall Progress
    </p>
  </div>

  {/* 2. Today's Scrolling Time */}
  <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-(--border-color) bg-(--card-bg) p-4 shadow-2xs">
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
        <p className="text-[11px] text-(--text-secondary)">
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
<div className="relative flex h-full min-h-48 min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-(--border-color) bg-(--accent-soft) p-4">

  <div className="flex items-center justify-between">
    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-(--card-bg) text-(--accent-color)">
      <Briefcase className="h-5 w-5" />
    </div>

    <Globe className="h-9 w-9 text-(--accent-color)/20" />
  </div>

  <div className="mt-4">
    <h3 className="text-sm font-bold text-(--text-primary)">
      Global Opportunities
    </h3>
    <p className="mt-1 text-xs text-(--text-secondary)">
      Scholarships, internships & more.
    </p>
  </div>

  <button
    type="button"
    className="mt-4 flex w-fit items-center gap-2 rounded-lg bg-(--accent-color) px-3 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
  >
    Explore Now
    <ArrowRight className="h-3.5 w-3.5" />
  </button>
</div>


</div>


      {/* Bottom Premium Access Banner */}
      <div className="rounded-2xl border border-(--border-color) bg-(--accent-soft) px-5 py-4 text-(--text-primary) flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <div className="flex items-center gap-2.5 pr-4 lg:border-r border-(--accent-color)/30">
            <Crown className="w-6 h-6 text-yellow-500 fill-yellow-500" />
            <span className="font-bold text-yellow-500 text-base">
              Premium Access
            </span>
          </div>

          <span className="text-xs sm:text-sm text-(--text-secondary)">
            Unlock more features &amp; opportunities.
          </span>

          <div className="flex flex-wrap items-center gap-4 text-xs text-(--text-primary)">
            <span className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-(--accent-color)" /> Advanced AI
              Tools
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-(--accent-color)" /> Exclusive
              Resources
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-(--accent-color)" /> Priority
              Support
            </span>
          </div>
        </div>

        <button className="inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-yellow-500 px-5 py-2.5 text-xs font-bold text-white transition-colors hover:opacity-90 sm:w-auto sm:text-sm">
          Go Premium <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};

export default BottomWidgets;
