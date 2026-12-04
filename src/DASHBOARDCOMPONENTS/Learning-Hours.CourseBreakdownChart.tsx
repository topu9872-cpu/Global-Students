import type { CSSProperties } from 'react';
import { PieChart } from 'lucide-react';
import { courseBreakdownData } from './Learning-Hours.StatCards';

type ChartSegmentStyle = CSSProperties & {
  '--chart-segment-length': number;
  '--chart-circumference': number;
  '--chart-segment-offset': number;
};

const CourseBreakdownChart = () => {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  let cumulativePercent = 0;

  return (
    <div className="flex h-full min-h-0 flex-col justify-between rounded-2xl border border-(--border-color) bg-(--card-bg) p-4 shadow-xs sm:p-5 lg:p-3">
      {/* Header */}
      <div className="mb-3 flex shrink-0 items-center gap-2.5 lg:mb-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-(--accent-color) text-white">
          <PieChart className="w-4 h-4" />
        </div>
        <h2 className="text-base font-bold text-(--text-primary)">
          Course-wise Learning Time
        </h2>
      </div>

      {/* Donut & Legend Container */}
      <div className="my-auto flex min-h-0 flex-col items-center justify-between gap-3 sm:flex-row">
        {/* SVG Donut Chart */}
        <div className="relative flex h-32 w-32 shrink-0 items-center justify-center sm:h-36 sm:w-36 lg:h-32 lg:w-32">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 130 130">
            {courseBreakdownData.map((item, index) => {
              const strokeDasharray = `${
                (item.percentage / 100) * circumference
              } ${circumference}`;
              const strokeDashoffset = -(
                (cumulativePercent / 100) *
                circumference
              );
              const animationStyle: ChartSegmentStyle = {
                '--chart-segment-length':
                  (item.percentage / 100) * circumference,
                '--chart-circumference': circumference,
                '--chart-segment-offset': strokeDashoffset,
                animationDelay: `${index * 100}ms`,
              };
              cumulativePercent += item.percentage;

              return (
                <circle
                  key={item.name}
                  cx="65"
                  cy="65"
                  r={radius}
                  fill="transparent"
                  stroke={item.color}
                  strokeWidth="22"
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                  className="motion-safe:animate-[chart-segment-draw_1100ms_cubic-bezier(0.22,1,0.36,1)_both]"
                  style={animationStyle}
                />
              );
            })}
          </svg>

          {/* Center Total Time */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
            <span className="text-sm font-bold leading-tight text-(--text-primary)">
              128h
            </span>
            <span className="text-sm font-bold leading-tight text-(--text-primary)">
              45m
            </span>
          </div>
        </div>

        {/* Category Legend */}
        <div className="w-full space-y-2 lg:space-y-1">
          {courseBreakdownData.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between text-xs sm:text-sm"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span className="font-medium text-(--text-secondary)">{item.name}</span>
              </div>
              <span className="font-bold text-(--text-primary)">
                {item.percentage}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CourseBreakdownChart;