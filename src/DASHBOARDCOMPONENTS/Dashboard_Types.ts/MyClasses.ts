// types/classes.ts
export type ClassStatus = 'live' | 'upcoming' | 'ongoing';

export interface ClassItem {
  id: string;
  title: string;
  status: ClassStatus;
  progressPercent?: number;
  instructor: {
    name: string;
    department: string;
    initials: string;
    avatarBg: string;
  };
  nextClass: string;
  ctaLabel: string;
  ctaVariant: 'primary' | 'outline';
}
