// components/ClassCard.tsx
import React from 'react';
import {
  Calendar,
  Clock,
  Play,
  ArrowRight,
} from 'lucide-react';
import Image from 'next/image';
import type { ClassItem, UpcomingScheduleItem } from './Dashboard_Types.ts/MyClasses';



export const ENROLLED_CLASSES: ClassItem[] = [
  {
    id: 'ai-intro',
    title: 'Introduction to Artificial Intelligence',
    status: 'live',
    instructor: {
      name: 'Dr. Ayesha Rahman',
      department: 'Computer Science',
      initials: 'AR',
      avatarBg: 'bg-(--accent-color)',
    },
    nextClass: 'Today, 4:00 PM (BST)',
    ctaLabel: 'Join Live Class',
    ctaVariant: 'primary',
    thumbnailImage: '/1796110695054.jpg',
    thumbnailGradient: 'from-(--accent-color) via-(--accent-soft) to-(--page-bg)',
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics Fundamentals',
    status: 'upcoming',
    instructor: {
      name: 'Mr. Rahim Uddin',
      department: 'Data Science',
      initials: 'RU',
      avatarBg: 'bg-(--accent-color)',
    },
    nextClass: 'Nov 18, 2026 • 2:00 PM (BST)',
    ctaLabel: 'View Details',
    ctaVariant: 'outline',
    thumbnailImage: '/Gemini_Generated_Image_gdl72qgdl72qgdl7.jpg',
    thumbnailGradient: 'from-(--accent-color) via-(--accent-soft) to-(--page-bg)',
  },
  {
    id: 'web-bootcamp',
    title: 'Web Development Bootcamp',
    status: 'ongoing',
    instructor: {
      name: 'Ms. Nusrat Jahan',
      department: 'Web Development',
      initials: 'NJ',
      avatarBg: 'bg-(--accent-color)',
    },
    nextClass: 'Nov 19, 2026 • 11:00 AM (BST)',
    ctaLabel: 'Continue Learning',
    ctaVariant: 'primary',
    thumbnailImage: '/Gemini_Generated_Image_d0vdp4d0vdp4d0vd.jpg',
    thumbnailGradient: 'from-(--accent-color) via-(--accent-soft) to-(--page-bg)',
  },
  {
    id: 'cloud-computing',
    title: 'Cloud Computing Essentials',
    status: 'upcoming',
    instructor: {
      name: 'Mr. Tanvir Hasan',
      department: 'Cloud Engineering',
      initials: 'TH',
      avatarBg: 'bg-(--accent-color)',
    },
    nextClass: 'Dec 8, 2026 • 3:00 PM (BST)',
    ctaLabel: 'View Details',
    ctaVariant: 'outline',
    thumbnailImage: '/1796110695054.jpg',
    thumbnailGradient: 'from-(--accent-color) via-(--accent-soft) to-(--page-bg)',
  },
];

export const ENROLLED_COURSES: ClassItem[] = [
  {
    id: 'academic-writing',
    title: 'Academic Writing for Global Students',
    status: 'ongoing',
    instructor: {
      name: 'Dr. Ayesha Rahman',
      department: 'Academic Skills',
      initials: 'AR',
      avatarBg: 'bg-(--accent-color)',
    },
    nextClass: 'Today, 5:30 PM (BST)',
    ctaLabel: 'Continue Course',
    ctaVariant: 'primary',
    thumbnailImage: '/1796110695054.jpg',
    thumbnailGradient: 'from-(--accent-color) via-(--accent-soft) to-(--page-bg)',
  },
  {
    id: 'ielts-preparation',
    title: 'IELTS Preparation',
    status: 'upcoming',
    instructor: {
      name: 'Mr. Rahim Uddin',
      department: 'English Language',
      initials: 'RU',
      avatarBg: 'bg-(--accent-color)',
    },
    nextClass: 'Tomorrow, 10:00 AM (BST)',
    ctaLabel: 'View Course',
    ctaVariant: 'outline',
    thumbnailImage: '/Gemini_Generated_Image_gdl72qgdl72qgdl7.jpg',
    thumbnailGradient: 'from-(--accent-color) via-(--accent-soft) to-(--page-bg)',
  },
  {
    id: 'study-abroad-planning',
    title: 'Study Abroad Planning',
    status: 'ongoing',
    instructor: {
      name: 'Ms. Nusrat Jahan',
      department: 'Student Guidance',
      initials: 'NJ',
      avatarBg: 'bg-(--accent-color)',
    },
    nextClass: 'Friday, 1:00 PM (BST)',
    ctaLabel: 'Continue Course',
    ctaVariant: 'primary',
    thumbnailImage: '/Gemini_Generated_Image_d0vdp4d0vdp4d0vd.jpg',
    thumbnailGradient: 'from-(--accent-color) via-(--accent-soft) to-(--page-bg)',
  },
];

export const UPCOMING_SCHEDULE: UpcomingScheduleItem[] = [
  {
    id: 'sched-1',
    time: 'Today, 4:00 PM',
    title: 'Introduction to Artificial Intelligence',
    isLive: true,
  },
  {
    id: 'sched-2',
    time: 'Tomorrow, 2:00 PM',
    title: 'Data Analytics Fundamentals',
  },
  {
    id: 'sched-3',
    time: 'Nov 19, 11:00 AM',
    title: 'Web Development Bootcamp',
  },
];

interface ClassCardProps {
  item: ClassItem;
  onActionClick?: (item: ClassItem) => void;
}

export function ClassCard({ item, onActionClick }: ClassCardProps) {
  const renderStatusBadge = () => {
    switch (item.status) {
      case 'live':
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-(--card-bg) px-2.5 py-1 text-xs font-semibold text-rose-600 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-rose-600 animate-pulse" />
            Live Now
          </span>
        );
      case 'upcoming':
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-(--card-bg) px-2.5 py-1 text-xs font-semibold text-(--accent-color) shadow-sm">
            <Clock className="h-3.5 w-3.5" />
            Upcoming
          </span>
        );
      case 'ongoing':
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-(--card-bg) px-2.5 py-1 text-xs font-semibold text-emerald-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-600" />
            Ongoing
          </span>
        );
    }
  };

  return (
    <article className="flex flex-col justify-between overflow-hidden rounded-xl border border-(--border-color) bg-(--card-bg) transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Thumbnail Header */}
      <div
        className={`relative h-24 overflow-hidden bg-linear-to-br ${item.thumbnailGradient} p-2.5`}
      >
        <Image
          src={item.thumbnailImage}
          alt={`${item.title} course`}
          fill
          loading={item.id === 'ai-intro' ? 'eager' : 'lazy'}
          sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, color-mix(in srgb, var(--accent-color) 22%, transparent), transparent 65%)",
          }}
        />
        <div className="relative z-10 flex h-full items-start justify-between">
          {renderStatusBadge()}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col gap-2.5 p-3">
        <h3 className="min-h-10 text-base font-bold leading-snug text-(--text-primary)">
          {item.title}
        </h3>

        {/* Instructor */}
        <div className="flex items-center gap-2.5">
          <div
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${item.instructor.avatarBg}`}
          >
            {item.instructor.initials}
          </div>
          <div>
            <p className="text-sm font-semibold text-(--text-primary)">
              {item.instructor.name}
            </p>
            <p className="text-xs text-(--text-secondary)">
              {item.instructor.department}
            </p>
          </div>
        </div>

        {/* Next Class Time */}
        <div className="border-t border-(--border-color) pt-2 text-xs text-(--text-secondary)">
          <span className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-(--accent-color)" />
            Next Class
          </span>
          <p className="mt-1 text-xs font-semibold text-(--text-primary)">
            {item.nextClass}
          </p>
        </div>

        {/* Action Button */}
        <button
          type="button"
          onClick={() => onActionClick?.(item)}
          className={`mt-auto inline-flex w-full items-center justify-center gap-2 rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
            item.ctaVariant === 'primary'
              ? 'bg-(--accent-color) text-white hover:opacity-90'
              : 'border border-(--border-color) bg-(--card-bg) text-(--accent-color) hover:bg-(--accent-soft)'
          }`}
        >
          {item.status === 'live' && <Play className="h-3.5 w-3.5 fill-current" />}
          {item.ctaLabel}
          {item.status !== 'live' && (
            <ArrowRight className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
    </article>
  );
}