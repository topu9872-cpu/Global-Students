'use client';

import React, { useState } from 'react';
import { BarChart3 } from 'lucide-react';
import type { ChartGranularity } from './Dashboard_Types.ts/LearningHours';
import { barChartData } from './Learning-Hours.StatCards';

const LearningOverviewChart = () => {
  const [granularity, setGranularity] = useState<ChartGranularity>('Weekly');
  const currentData = barChartData[granularity];

  const yTicks =
    granularity === 'Weekly'
      ? [6, 4, 2, 0]
      : granularity === 'Monthly'
      ? [20, 15, 10, 5, 0]
      : [60, 40, 20, 0];

  return (
    <div className="flex h-full min-h-0 flex-col rounded-2xl border border-(--border-color) bg-(--card-bg) p-4 shadow-xs sm:p-5">
      {/* Header & Tabs */}
      <div className="mb-4 flex shrink-0 flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-(--accent-soft) text-(--accent-color)">
            <BarChart3 className="w-4 h-4" />
          </div>
          <h2 className="text-base font-bold text-(--text-primary)">
            Learning Hours Overview
          </h2>
        </div>

        <div className="flex items-center rounded-full bg-(--accent-soft) p-1">
          {(['Weekly', 'Monthly', 'Yearly'] as ChartGranularity[]).map(
            (tab) => (
              <button
                key={tab}
                onClick={() => setGranularity(tab)}
                className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all ${
                  granularity === tab
                    ? 'bg-(--accent-color) text-white shadow-xs'
                    : 'text-(--text-secondary) hover:text-(--text-primary)'
                }`}
              >
                {tab}
              </button>
            )
          )}
        </div>
      </div>

      {/* Bar Chart Area */}
      <div className="relative flex min-h-40 flex-1 items-end py-6 pl-9 pr-2">
        {/* Horizontal Y-Axis Gridlines */}
        <div className="pointer-events-none absolute inset-x-0 bottom-6 top-6 flex flex-col justify-between">
          {yTicks.map((tick) => (
            <div key={tick} className="flex items-center w-full">
              <span className="w-8 pr-2 text-right text-xs font-medium text-(--text-secondary)">
                {tick}h
              </span>
              <div className="flex-1 border-b border-(--border-color)" />
            </div>
          ))}
        </div>

        {/* Bars */}
        <div className="relative z-10 w-full h-full flex items-end justify-around gap-2 sm:gap-4 pl-2">
          {currentData.points.map((point, index) => {
            const heightPercent = Math.min(
              100,
              (point.hours / currentData.max) * 100
            );

            return (
              <div
                key={`${granularity}-${point.label}`}
                className="flex-1 max-w-11 h-full flex flex-col items-center justify-end group"
              >
                {/* Value Label */}
                <span className="mb-1.5 text-xs font-semibold text-(--text-primary)">
                  {point.hours}h
                </span>

                {/* Gradient Bar */}
                <div
                  className="origin-bottom w-full rounded-t-md transition-all duration-500 group-hover:brightness-105 motion-safe:animate-[chart-bar-grow_700ms_cubic-bezier(0.16,1,0.3,1)_both]"
                  style={{
                    height: `${heightPercent}%`,
                    background: "linear-gradient(to bottom, var(--accent-color), var(--accent-soft))",
                    animationDelay: `${index * 70}ms`,
                  }}
                />

                {/* X-Axis Day/Period Label */}
                <span className="absolute -bottom-6 text-xs font-medium text-(--text-secondary)">
                  {point.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default LearningOverviewChart;