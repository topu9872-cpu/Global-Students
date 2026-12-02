"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Clock,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Briefcase,
  Crown,
  Check,
  Globe,
} from "lucide-react";

export default function BottomWidgets() {
  const [selectedDay, setSelectedDay] = useState(20);

  const days = [
    { day: "Sun", date: 16, dot: "bg-(--accent-soft)" },
    { day: "Mon", date: 17, dot: "bg-(--accent-soft)" },
    { day: "Tue", date: 18, dot: "bg-(--accent-color)" },
    { day: "Wed", date: 19, dot: "bg-(--accent-color)" },
    { day: "Thu", date: 20, dot: "bg-(--accent-color)" },
    { day: "Fri", date: 21, dot: "bg-(--accent-soft)" },
    { day: "Sat", date: 22, dot: null },
  ];

  const scrollBars = [15, 25, 40, 55, 72, 88, 100];
  const progressBars = [25, 42, 60, 78, 95];

  return (
    <div className="space-y-5">
      {/* 4-Card Analytics & Opportunity Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* 1. Learning Progress */}
        <div className="bg-(--card-bg) rounded-2xl p-4 border border-(--border-color) shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-(--text-primary) text-sm">
              Learning Progress
            </h3>
            <button className="text-xs font-semibold text-(--accent-color) hover:underline flex items-center gap-1">
              View Details <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="flex items-center justify-between gap-2 my-1">
            {/* Circular Progress Ring */}
            <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
              <svg className="w-20 h-20 -rotate-90" viewBox="0 0 36 36">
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

            {/* Legend */}
            <div className="space-y-1.5 text-[11px] flex-1">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-(--text-secondary)">
                  <span className="w-2 h-2 rounded-full bg-(--accent-color)" />
                  Completed
                </span>
                <span className="font-bold text-(--text-primary)">72%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-(--text-secondary)">
                  <span className="w-2 h-2 rounded-full bg-(--accent-soft)" />
                  In Progress
                </span>
                <span className="font-bold text-(--text-primary)">18%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-(--text-secondary)">
                  <span className="w-2 h-2 rounded-full bg-(--accent-color)/70" />
                  Not Started
                </span>
                <span className="font-bold text-(--text-primary)">10%</span>
              </div>
            </div>

            {/* Mini Bar Chart */}
            <div className="flex items-end gap-1 h-16 pl-1">
              {progressBars.map((height, idx) => (
                <div
                  key={idx}
                  style={{ height: `${height}%` }}
                  className="w-1.5 rounded-t-sm bg-(--accent-color)"
                />
              ))}
            </div>
          </div>

          <p className="text-[11px] text-(--text-secondary) font-medium mt-2">
            Overall Progress
          </p>
        </div>

        {/* 2. Today's Scrolling Time */}
        <div className="bg-(--card-bg) rounded-2xl p-4 border border-(--border-color) shadow-2xs flex flex-col justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-(--accent-color)" />
            <h3 className="font-bold text-(--text-primary) text-sm">
              Today&apos;s Scrolling Time
            </h3>
          </div>

          <div className="flex items-end justify-between mt-3">
            <div>
              <p className="text-2xl font-extrabold text-(--text-primary)">
                1h 24m
              </p>
              <p className="text-xs font-semibold text-(--accent-color) mt-1">
                ↑ +18 min
              </p>
              <p className="text-[11px] text-(--text-secondary)">
                than yesterday
              </p>
            </div>

            <div className="flex items-end gap-1.5 h-20">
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

        {/* 3. Calendar Widget */}
        <div className="bg-(--card-bg) rounded-2xl p-4 border border-(--border-color) shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CalendarIcon className="w-4 h-4 text-(--accent-color)" />
              <h3 className="font-bold text-(--text-primary) text-sm">
                Calendar
              </h3>
            </div>
            <div className="flex items-center gap-1">
              <button className="p-1 rounded-full border border-(--border-color) text-(--text-secondary) hover:bg-(--accent-soft)">
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button className="p-1 rounded-full border border-(--border-color) text-(--text-secondary) hover:bg-(--accent-soft)">
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <p className="text-xs font-bold text-center text-(--text-primary) my-2">
            December 2026
          </p>

          <div className="grid grid-cols-7 gap-1 text-center">
            {days.map((item) => {
              const isSelected = selectedDay === item.date;
              return (
                <button
                  key={item.date}
                  onClick={() => setSelectedDay(item.date)}
                  className="flex flex-col items-center py-1 rounded-xl hover:bg-(--accent-soft) transition-colors"
                >
                  <span className="text-[10px] text-(--text-secondary) font-medium mb-1">
                    {item.day}
                  </span>
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                      isSelected
                        ? "bg-(--accent-color) text-white"
                        : "text-(--text-primary)"
                    }`}
                  >
                    {item.date}
                  </span>
                  <span
                    className={`w-1.5 h-1.5 rounded-full mt-1 ${
                      item.dot ? item.dot : "bg-transparent"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. Opportunity Card */}
        <div className="relative overflow-hidden rounded-2xl bg-(--accent-soft) border border-(--border-color) p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-(--text-primary) mb-2">
              <Briefcase className="w-5 h-5" />
              <h3 className="font-bold text-base">Opportunity</h3>
            </div>
            <p className="text-xs text-(--text-secondary) leading-relaxed max-w-[85%]">
              Explore global opportunities — scholarships, internships, and
              more.
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <button className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-(--accent-color) hover:opacity-90 text-white text-xs font-semibold transition-colors cursor-pointer">
              Explore Now <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <Globe className="w-10 h-10 text-(--accent-color)/20" />
          </div>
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

        <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-yellow-500 hover:opacity-90 text-white font-bold text-xs sm:text-sm transition-colors shrink-0 cursor-pointer">
          Go Premium <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
