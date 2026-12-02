'use client';
import {
  GraduationCap,
  Play,
  Trophy,
  Users,
  ChevronRight,
} from 'lucide-react';
import type { StatMetric } from './Dashboard_Types.ts/MainDashbord';
import { IoLibrarySharp } from 'react-icons/io5';

const stats: StatMetric[] = [
  {
    id: 'courses',
    label: 'My Courses',
    value: '12',
    trend: '↑ +2 this month',
    trendPositive: true,
    iconName: 'courses',
    accentColor: 'bg-(--accent-soft) text-(--accent-color)',
  },
  {
    id: 'hours',
    label: 'Learning Hours',
    value: '48.5h',
    trend: '↑ +12%',
    trendPositive: true,
    iconName: 'hours',
    accentColor: 'bg-(--accent-soft) text-(--accent-color)',
  },
  {
    id: 'certificates',
    label: 'Certificates',
    value: '3',
    trend: '↑ +1',
    trendPositive: true,
    iconName: 'certificates',
    accentColor: 'bg-(--accent-soft) text-(--accent-color)',
  },
  {
    id: 'community',
    label: 'Community',
    value: '2.4K',
    trend: '↑ +8%',
    trendPositive: true,
    iconName: 'community',
    accentColor: 'bg-(--accent-soft) text-(--accent-color)',
  },
{
  id: "library",
  label: "Library",
  value: "1.8K",
  trend: "↑ +12%",
  trendPositive: true,
  iconName: "library",
  accentColor: "bg-(--accent-soft) text-(--accent-color)",
},
];

export default function StatsColumn() {
  const renderIcon = (name: StatMetric['iconName']) => {
    switch (name) {
      case 'courses':
        return <GraduationCap className="w-6 h-6" />;
      case 'hours':
        return <Play className="w-5 h-5 fill-current" />;
      case 'certificates':
        return <Trophy className="w-6 h-6" />;
      case 'community':
        return <Users className="w-6 h-6" />;
        case 'library':
          return <IoLibrarySharp className='w-6 h-6'/>
    }
  };

  return (
    <div className="flex flex-col justify-between gap-3">
      {stats.map((stat) => (
        <div
          key={stat.id}
          className="group flex min-w-0 cursor-pointer items-center justify-between gap-2 rounded-2xl border border-(--border-color) bg-(--card-bg) p-3.5 shadow-2xs transition-all hover:bg-(--accent-soft)"
        >
          <div className="flex min-w-0 items-center gap-3.5">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${stat.accentColor}`}
            >
              {renderIcon(stat.iconName)}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-(--text-secondary)">
                {stat.label}
              </p>
              <p className="text-xl font-bold text-(--text-primary) leading-tight mt-0.5">
                {stat.value}
              </p>
              <p className="text-[11px] font-semibold text-(--accent-color) mt-0.5">
                {stat.trend}
              </p>
            </div>
          </div>

          <div className="w-7 h-7 rounded-full border border-(--border-color) flex items-center justify-center text-(--text-secondary) group-hover:text-(--accent-color) group-hover:border-(--accent-color) transition-colors">
            <ChevronRight className="w-4 h-4" />
          </div>
        </div>
      ))}
    </div>
  );
}