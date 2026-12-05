
export const kpiStatsByRange: Record<TimeRange, StatMetric[]> = {
  '7 Days': [
    {
      id: 'total',
      label: 'Total Learning Time',
      value: '128h 45m',
      trend: '+12.5%',
      subtext: 'All time learning hours',
      theme: 'blue',
    },
    {
      id: 'week',
      label: 'This Week',
      value: '12h 30m',
      trend: '+8.3%',
      theme: 'green',
    },
    {
      id: 'today',
      label: 'Today',
      value: '2h 15m',
      trend: '+5.2%',
      theme: 'purple',
    },
    {
      id: 'month',
      label: 'This Month',
      value: '42h 20m',
      trend: '+10.1%',
      theme: 'orange',
    },
  ],
  '30 Days': [
    {
      id: 'total',
      label: 'Total Learning Time',
      value: '128h 45m',
      trend: '+12.5%',
      subtext: 'All time learning hours',
      theme: 'blue',
    },
    {
      id: 'week',
      label: 'Avg Weekly',
      value: '10h 35m',
      trend: '+6.4%',
      theme: 'green',
    },
    {
      id: 'today',
      label: 'Daily Avg',
      value: '1h 25m',
      trend: '+4.8%',
      theme: 'purple',
    },
    {
      id: 'month',
      label: 'Last 30 Days',
      value: '42h 20m',
      trend: '+10.1%',
      theme: 'orange',
    },
  ],
  '3 Months': [
    {
      id: 'total',
      label: 'Total Learning Time',
      value: '128h 45m',
      trend: '+12.5%',
      subtext: 'All time learning hours',
      theme: 'blue',
    },
    {
      id: 'week',
      label: 'Best Week',
      value: '18h 10m',
      trend: '+14.2%',
      theme: 'green',
    },
    {
      id: 'today',
      label: 'Daily Avg',
      value: '1h 15m',
      trend: '+7.9%',
      theme: 'purple',
    },
    {
      id: 'month',
      label: 'Quarter Total',
      value: '96h 15m',
      trend: '+15.6%',
      theme: 'orange',
    },
  ],
  '1 Year': [
    {
      id: 'total',
      label: 'Total Learning Time',
      value: '128h 45m',
      trend: '+12.5%',
      subtext: 'All time learning hours',
      theme: 'blue',
    },
    {
      id: 'week',
      label: 'Best Week',
      value: '18h 10m',
      trend: '+14.2%',
      theme: 'green',
    },
    {
      id: 'today',
      label: 'Active Streak',
      value: '19 Days',
      trend: '+9.0%',
      theme: 'purple',
    },
    {
      id: 'month',
      label: 'Yearly Total',
      value: '128h 45m',
      trend: '+22.4%',
      theme: 'orange',
    },
  ],
};

export const barChartData: Record<ChartGranularity, { max: number; points: BarChartPoint[] }> = {
  Weekly: {
    max: 6,
    points: [
      { label: 'Mon', hours: 1.5 },
      { label: 'Tue', hours: 2.5 },
      { label: 'Wed', hours: 1 },
      { label: 'Thu', hours: 3 },
      { label: 'Fri', hours: 2 },
      { label: 'Sat', hours: 1.5 },
      { label: 'Sun', hours: 2 },
    ],
  },
  Monthly: {
    max: 20,
    points: [
      { label: 'Wk 1', hours: 11 },
      { label: 'Wk 2', hours: 14.5 },
      { label: 'Wk 3', hours: 9.5 },
      { label: 'Wk 4', hours: 12.5 },
    ],
  },
  Yearly: {
    max: 60,
    points: [
      { label: 'Jul', hours: 18 },
      { label: 'Aug', hours: 24 },
      { label: 'Sep', hours: 19 },
      { label: 'Oct', hours: 32 },
      { label: 'Nov', hours: 42.3 },
      { label: 'Dec', hours: 15 },
    ],
  },
};

export const courseBreakdownData: CourseBreakdownItem[] = [
  { name: 'Web Development', percentage: 40, color: 'var(--accent-color)' },
  { name: 'Data Science', percentage: 30, color: '#0ea965' },
  { name: 'AI & Machine Learning', percentage: 20, color: '#7c3aed' },
  { name: 'Others', percentage: 10, color: '#f59e0b' },
];

export const learningHistoryData: LearningHistoryItem[] = [
  {
    id: '1',
    date: 'Nov 17, 2026',
    course: 'React.js Basics',
    duration: '1h 30m',
    type: 'Class',
  },
  {
    id: '2',
    date: 'Nov 16, 2026',
    course: 'Python for DS',
    duration: '2h 00m',
    type: 'Study',
  },
  {
    id: '3',
    date: 'Nov 15, 2026',
    course: 'Next.js Advanced',
    duration: '1h 45m',
    type: 'Practice',
  },
  {
    id: '4',
    date: 'Nov 14, 2026',
    course: 'Data Visualization',
    duration: '1h 20m',
    type: 'Study',
  },
];











import { Clock, Calendar, Play, BarChart2, TrendingUp } from 'lucide-react';
import type { BarChartPoint, ChartGranularity, CourseBreakdownItem, LearningHistoryItem, StatMetric, TimeRange } from './Dashboard_Types.ts/LearningHours';

interface StatCardsProps {
  metrics: StatMetric[];
}

const themeStyles = {
  blue: {
    card: 'bg-(--card-bg) border-(--border-color)',
    iconBg: 'bg-(--accent-soft) text-(--accent-color)',
    Icon: Clock,
  },
  green: {
    card: 'bg-(--card-bg) border-(--border-color)',
    iconBg: 'bg-(--accent-soft) text-(--accent-color)',
    Icon: Calendar,
  },
  purple: {
    card: 'bg-(--card-bg) border-(--border-color)',
    iconBg: 'bg-(--accent-soft) text-(--accent-color)',
    Icon: Play,
  },
  orange: {
    card: 'bg-(--card-bg) border-(--border-color)',
    iconBg: 'bg-(--accent-soft) text-(--accent-color)',
    Icon: BarChart2,
  },
};

const StatCards = ({ metrics }: StatCardsProps) => {
  return (
    <div className="grid shrink-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => {
        const style = themeStyles[metric.theme];
        const IconComponent = style.Icon;

        return (
          <div
            key={metric.id}
            className={`${style.card} flex items-center gap-3 rounded-2xl border p-3 transition-transform hover:-translate-y-0.5`}
          >
            {/* Square Soft Icon Box */}
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${style.iconBg}`}
            >
              <IconComponent className="h-5 w-5" strokeWidth={2.2} />
            </div>

            {/* Metric Details */}
            <div className="min-w-0">
              <p className="text-xs font-medium text-(--text-secondary)">
                {metric.label}
              </p>

              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <span className="text-lg font-bold tracking-tight text-(--text-primary) sm:text-xl">
                  {metric.value}
                </span>

                <span className="inline-flex items-center gap-0.5 rounded-full bg-(--accent-soft) px-2 py-0.5 text-[length:var(--font-size-11)] font-semibold text-(--accent-color)">
                  <TrendingUp className="w-3 h-3" />
                  {metric.trend}
                </span>
              </div>

              {metric.subtext && (
                <p className="text-[length:var(--font-size-10)] text-(--text-secondary)">
                  {metric.subtext}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatCards;