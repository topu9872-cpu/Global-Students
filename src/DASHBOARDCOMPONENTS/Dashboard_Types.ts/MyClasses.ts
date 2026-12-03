// types/classes.ts
export type ClassStatus = 'live' | 'upcoming' | 'ongoing';

export interface ClassItem {
  id: string;
  title: string;
  status: ClassStatus;
  instructor: {
    name: string;
    department: string;
    initials: string;
    avatarBg: string;
  };
  nextClass: string;
  ctaLabel: string;
  ctaVariant: 'primary' | 'outline';
  thumbnailImage: string;
  thumbnailGradient: string;
}

export interface UpcomingScheduleItem {
  id: string;
  time: string;
  title: string;
  isLive?: boolean;
}