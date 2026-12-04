'use client';
import {
  Award,
  BookOpen,
  ChevronRight,
  Clock,
  Library,
  School,
  Users,
} from 'lucide-react';
import type { StatMetric } from './Dashboard_Types.ts/MainDashbord';
import Link from 'next/link';

const stats: StatMetric[] = [
 {
  id: "classes",
  label: "My Classes",
  value: "12",
  trend: "↑ +2 this month",
  trendPositive: true,
  icon: School,
  href: "/my-classes",
  accentColor: "bg-(--accent-soft) text-(--accent-color)",
},
  {
    id: 'hours',
    label: 'Learning Hours',
    value: '48.5h',
    trend: '↑ +12%',
    trendPositive: true,
    icon: Clock,
    href: '/learning-hours',
    accentColor: 'bg-(--accent-soft) text-(--accent-color)',
  },
  {
  id: "plan",
  label: "Learning Plan",
  value: "12",
  trend: "↑ +3 this week",
  trendPositive: true,
  icon: BookOpen,
  href: "/learning-plan",
  accentColor: "bg-(--accent-soft) text-(--accent-color)",
},
  {
    id: 'certificates',
    label: 'Certificates',
    value: '3',
    trend: '↑ +1',
    trendPositive: true,
    icon: Award,
    href: '/certificates',
    accentColor: 'bg-(--accent-soft) text-(--accent-color)',
  },
  {
    id: 'community',
    label: 'Community',
    value: '2.4K',
    trend: '↑ +8%',
    trendPositive: true,
    icon: Users,
    href: '/community',
    accentColor: 'bg-(--accent-soft) text-(--accent-color)',
  },
  {
    id: 'library',
    label: 'Library',
    value: '1.8K',
    trend: '↑ +12%',
    trendPositive: true,
    icon: Library,
    href: '/library',
    accentColor: 'bg-(--accent-soft) text-(--accent-color)',
  },
];

const StatsColumn = () => {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-1">
      {stats.map((stat) => (
        <Link
          href={stat.href}
          key={stat.id}
          className="group flex h-16 min-w-0 cursor-pointer items-center justify-between gap-1.5 rounded-xl border border-(--border-color) bg-(--card-bg) p-2 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-(--accent-color)/40 hover:bg-(--accent-soft) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-color)"
        >
          <div className="flex min-w-0 items-center gap-2">
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${stat.accentColor}`}
            >
              <stat.icon className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-[10px] font-semibold text-(--text-secondary)">
                {stat.label}
              </p>
              <p className="mt-0.5 text-base font-bold leading-tight text-(--text-primary)">
                {stat.value}
              </p>
              <p className="mt-0.5 truncate text-[9px] font-semibold text-(--accent-color)">
                {stat.trend}
              </p>
            </div>
          </div>
          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-(--border-color) text-(--text-secondary) transition-colors group-hover:border-(--accent-color) group-hover:text-(--accent-color)">
            <ChevronRight className="h-3.5 w-3.5" />
          </div>
        </Link>
      ))}
    </div>
  );
};

export default StatsColumn;