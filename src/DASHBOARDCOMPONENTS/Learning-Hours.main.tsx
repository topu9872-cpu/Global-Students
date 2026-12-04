"use client";

import React, { useState } from "react";
import { Clock, CalendarDays } from "lucide-react";
import OneByOneBack from "@/COMPONENTS/Shere/One_by_one_back";
import type { TimeRange } from "./Dashboard_Types.ts/LearningHours";
import StatCards, {
  kpiStatsByRange,
  learningHistoryData,
} from "./Learning-Hours.StatCards";
import LearningOverviewChart from "./Learning-Hours.LearningOverviewChart";
import CourseBreakdownChart from "./Learning-Hours.CourseBreakdownChart";
import BottomPanels from "./Learning-Hours.BottomPanels";

const timeRanges: TimeRange[] = ["7 Days", "30 Days", "3 Months", "1 Year"];

const LearningHoursDashboard = () => {
  const [selectedRange, setSelectedRange] = useState<TimeRange>("7 Days");
  return (
    <div className="min-h-screen  bg-(--page-bg) px-2 py-4 text-(--text-primary) sm:px-4  lg:py-0">
      <div className="mx-auto flex w-full max-w-7xl  flex-col gap-3 lg:min-h-dvh lg:py-3 xl:w-6xl">
        {/* Top Header & Time Range Controls */}
        <header className="flex shrink-0 flex-col justify-between gap-3 md:flex-row md:items-center">
          {/* Title + Subtitle */}
          <div className="flex items-center gap-3.5">
            <OneByOneBack />
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-(--accent-soft) text-(--accent-color)">
              <Clock className="w-6 h-6" strokeWidth={2.3} />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-(--text-primary) sm:text-2xl">
                Learning Hours
              </h1>
              <p className="mt-0.5 text-xs text-(--text-secondary) sm:text-sm">
                Track your learning time, analyze your progress, and achieve
                your goals.
              </p>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 self-start rounded-full border border-(--border-color) bg-(--card-bg) p-1.5 shadow-2xs md:self-auto">
            <button
              className="rounded-full p-2 text-(--text-secondary) transition-colors hover:text-(--accent-color)"
              title="Select custom date range"
            >
              <CalendarDays className="w-4 h-4" />
            </button>

            {timeRanges.map((range) => (
              <button
                key={range}
                onClick={() => setSelectedRange(range)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedRange === range
                    ? "bg-(--accent-color) text-white shadow-xs"
                    : "text-(--text-secondary) hover:bg-(--accent-soft) hover:text-(--text-primary)"
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </header>

        {/* Row 1: 4 Pastel KPI Cards */}
        <StatCards metrics={kpiStatsByRange[selectedRange]} />

        <div className="grid min-h-0 flex-1 grid-cols-1 items-stretch gap-3 lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="min-h-0 lg:col-span-7 lg:row-span-2 lg:row-start-1">
            <LearningOverviewChart />
          </div>
          <div className="min-h-0 lg:col-span-5 lg:col-start-8 lg:row-start-1">
            <CourseBreakdownChart />
          </div>
          <div className="min-h-0 lg:col-span-5 lg:col-start-8 lg:row-start-2">
            <BottomPanels panel="goals" />
          </div>
        </div>

        <BottomPanels panel="history" history={learningHistoryData} />
      </div>
    </div>
  );
};

export default LearningHoursDashboard;
