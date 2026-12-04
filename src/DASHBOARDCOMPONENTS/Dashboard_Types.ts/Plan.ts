export type Priority = 'High' | 'Medium' | 'Low';
export type SessionStatus = 'completed' | 'in-progress' | 'upcoming';
export type CardColor = 'blue' | 'green' | 'purple' | 'orange';

export interface CalendarSession {
  id: string;
  title: string;
  timeRange: string;
  dayIndex: number; // 0 = Mon, 6 = Sun
  startSlotIndex: number; // 0 = 8:00 AM, 1 = 10:00 AM, etc.
  spanSlots: number; // Number of 2-hour slots
  color: CardColor;
}

export interface TodaySession {
  id: string;
  time: string;
  subject: string;
  topic: string;
  status: SessionStatus;
  dotColor: string;
}

export interface LearningGoal {
  id: string;
  title: string;
  targetDate: string;
  progress: number;
  color: string;
  trackColor: string;
}

export interface TaskItem {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  priority: Priority;
  completed: boolean;
}