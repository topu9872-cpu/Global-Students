export type TimeRange = '7 Days' | '30 Days' | '3 Months' | '1 Year';
export type ChartGranularity = 'Weekly' | 'Monthly' | 'Yearly';

export interface StatMetric {
  id: string;
  label: string;
  value: string;
  trend: string;
  subtext?: string;
  theme: 'blue' | 'green' | 'purple' | 'orange';
}

export interface BarChartPoint {
  label: string;
  hours: number;
}

export interface CourseBreakdownItem {
  name: string;
  percentage: number;
  color: string;
}

export interface LearningHistoryItem {
  id: string;
  date: string;
  course: string;
  duration: string;
  type: 'Class' | 'Study' | 'Practice';
}