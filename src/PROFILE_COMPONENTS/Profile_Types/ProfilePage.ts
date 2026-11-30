import type { ReactNode } from "react";

export type ProfileNavigationTabId =
  | "overview"
  | "academic"
  | "account"
  | "security"
  | "settings";

export type ProfileHeaderProps = {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
};

export type ProfileSocialLink = {
  id: string;
  platform: string;
  url: string;
};

export interface Profile {
  bio: string;
  email: string;
  location: string;
  studyLevel: string;
  interests: string;
}

export interface Stats {
  totalCourses: number;
  learningHours: string;
  certificates: number;
  dayStreak: number;
}

export interface ChartPoint {
  month: string;
  hours: number;
  label: string;
}

export interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    value?: number;
    payload?: ChartPoint;
  }>;
}

export interface AboutMeCardProps {
  profile: Profile;
}

export interface LearningStatsCardProps {
  stats: Stats;
  chartData: ChartPoint[];
  onSelectMonth: (month: string) => void;
  onViewDetails: () => void;
}

export interface BadgeItem {
  id: number;
  title: string;
  icon: ReactNode;
}

export interface SocialLinkItem {
  name: string;
  url: string;
  bgClass: string;
  icon: ReactNode;
}

export interface AchievementsCardProps {
  badges: BadgeItem[];
  onViewAll: () => void;
}

export interface SocialLinksCardProps {
  links: SocialLinkItem[];
}

export interface QuickActionsCardProps {
  onAction: (actionName: string) => void;
}
