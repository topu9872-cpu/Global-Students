export type PlanType = 'Academic' | 'Career';

export type SubjectId =
  | 'mathematics'
  | 'physics'
  | 'english'
  | 'programming'
  | 'chemistry'
  | 'biology'
  | string;

export interface SubjectOption {
  id: SubjectId;
  name: string;
  iconKey: 'math' | 'physics' | 'english' | 'code' | 'chemistry' | 'biology' | 'custom';
  defaultGoal: string;
}

export interface SelectedSubjectGoal {
  subjectId: SubjectId;
  name: string;
  iconKey: SubjectOption['iconKey'];
  goal: string;
  targetDate: string;
}

export interface StudyDayOption {
  id: string;
  day: string;
}

export interface PlanFormData {
  planName: string;
  planType: PlanType;
  studyGoal: string;
  targetCompletionDate: string;
  description: string;
  selectedSubjects: SelectedSubjectGoal[];
  studyDays: string[]; // Array of day IDs e.g. ['mon', 'tue', ...]
  dailyStudyHours: string;
  preferredStudyTime: string;
  breakDuration: string;
  reminders: {
    browserNotifications: boolean;
    emailReminders: boolean;
    studySessionAlerts: boolean;
  };
}

export interface PlanEditGoal {
  id: string;
  title: string;
  targetDate: string;
  progress: number;
}