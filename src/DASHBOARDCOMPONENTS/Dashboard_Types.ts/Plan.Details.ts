export type LearningGoalDetailsPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{
    title?: string;
    targetDate?: string;
    progress?: string;
  }>;
};

export type GoalContent = {
  description: string;
  focusAreas: string[];
  startDate: string;
  weeklyHours: string;
  streak: string;
  milestones: string[];
  weeklyPlan: { day: string; time: string; topic: string }[];
  recentActivity: { title: string; date: string; detail: string }[];
};