export interface Lesson {
  id: string;
  number: string;
  title: string;
  duration?: string;
  type: 'text' | 'video';
  completed: boolean;
  isCurrent?: boolean;
}

export interface ModuleData {
  id: string;
  missionTitle: string;
  missionProgress: string;
  missionDuration: string;
  moduleNumber: number;
  moduleTitle: string;
  moduleDuration: string;
  deadline: string;
  lessons: Lesson[];
}