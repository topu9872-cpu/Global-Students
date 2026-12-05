import { ArrowRight, CalendarDays, Play } from "lucide-react";
import type { ClassItem } from "./Dashboard_Types.ts/MyClasses";
import Link from "next/link";

interface ClassCardProps {
  item: ClassItem;
}

export const ENROLLED_CLASSES: ClassItem[] = [
  {
    id: "ai-intro",
    title: "Introduction to Artificial Intelligence",
    status: "live",
    instructor: {
      name: "Dr. Ayesha Rahman",
      department: "Computer Science",
      initials: "AR",
      avatarBg: "bg-(--accent-color)",
    },
    nextClass: "Today, 4:00 PM (BST)",
    ctaLabel: "Join Live Class",
    ctaVariant: "primary",
  },
  {
    id: "data-analytics",
    title: "Data Analytics Fundamentals",
    status: "upcoming",
    instructor: {
      name: "Mr. Rahim Uddin",
      department: "Data Science",
      initials: "RU",
      avatarBg: "bg-(--accent-color)",
    },
    nextClass: "Nov 18, 2026 • 2:00 PM (BST)",
    ctaLabel: "View Details",
    ctaVariant: "outline",
  },
  {
    id: "web-bootcamp",
    title: "Web Development Bootcamp",
    status: "ongoing",
    progressPercent: 39,
    instructor: {
      name: "Ms. Nusrat Jahan",
      department: "Web Development",
      initials: "NJ",
      avatarBg: "bg-(--accent-color)",
    },
    nextClass: "Nov 19, 2026 • 11:00 AM (BST)",
    ctaLabel: "Continue Learning",
    ctaVariant: "primary",
  },
  {
    id: "cloud-computing",
    title: "Cloud Computing Essentials",
    status: "upcoming",
    instructor: {
      name: "Mr. Tanvir Hasan",
      department: "Cloud Engineering",
      initials: "TH",
      avatarBg: "bg-(--accent-color)",
    },
    nextClass: "Dec 8, 2026 • 3:00 PM (BST)",
    ctaLabel: "View Details",
    ctaVariant: "outline",
  },
];

export const ENROLLED_COURSES: ClassItem[] = [
  {
    id: "academic-writing",
    title: "Academic Writing for Global Students",
    status: "ongoing",
    progressPercent: 69,
    instructor: {
      name: "Dr. Ayesha Rahman",
      department: "Academic Skills",
      initials: "AR",
      avatarBg: "bg-(--accent-color)",
    },
    nextClass: "Today, 5:30 PM (BST)",
    ctaLabel: "Continue Course",
    ctaVariant: "primary",
  },
  {
    id: "ielts-preparation",
    title: "IELTS Preparation",
    status: "upcoming",
    instructor: {
      name: "Mr. Rahim Uddin",
      department: "English Language",
      initials: "RU",
      avatarBg: "bg-(--accent-color)",
    },
    nextClass: "Tomorrow, 10:00 AM (BST)",
    ctaLabel: "View Course",
    ctaVariant: "outline",
  },
  {
    id: "study-abroad-planning",
    title: "Study Abroad Planning",
    status: "ongoing",
    instructor: {
      name: "Ms. Nusrat Jahan",
      department: "Student Guidance",
      initials: "NJ",
      avatarBg: "bg-(--accent-color)",
    },
    nextClass: "Friday, 1:00 PM (BST)",
    ctaLabel: "Continue Course",
    ctaVariant: "primary",
  },
];

export const ClassCard = ({ item }: ClassCardProps) => {
  const progressPercent = Math.min(100, Math.max(0, item.progressPercent ?? 0));
  const statusStyles = {
    live: {
      label: "Live now",
      badge: "bg-rose-500/10 text-rose-700",
      dot: "bg-rose-500",
    },
    upcoming: {
      label: "Upcoming",
      badge: "bg-(--accent-soft) text-(--accent-color)",
      dot: "bg-(--accent-color)",
    },
    ongoing: {
      label: "In progress",
      badge: "bg-emerald-500/10 text-emerald-700",
      dot: "bg-emerald-500",
    },
  }[item.status];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-(--border-color) bg-(--card-bg) shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex flex-1 flex-col gap-3 p-3.5">
        <div className="flex min-h-12 min-w-0 flex-wrap items-start justify-between gap-2">
          <h3 className="min-w-0 flex-1 wrap-break-word text-base font-bold leading-snug text-(--text-primary)">
            {item.title}
          </h3>
          <span
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-1 text-(length:--font-size-11) font-semibold ${statusStyles.badge}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${statusStyles.dot}`} />
            {statusStyles.label}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${item.instructor.avatarBg}`}
          >
            {item.instructor.initials}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-(--text-primary)">
              {item.instructor.name}
            </p>
            <p className="truncate text-xs text-(--text-secondary)">
              {item.instructor.department}
            </p>
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="font-medium text-(--text-secondary)">
              Progress
            </span>
            <span className="font-semibold text-(--text-primary)">
              {progressPercent}%
            </span>
          </div>
          <div
            role="progressbar"
            aria-label={`${item.title} progress`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progressPercent}
            className="h-2 overflow-hidden rounded-full bg-(--accent-soft)"
          >
            <div
              className="h-full rounded-full bg-(--accent-color) transition-[width]"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-2 border-t border-(--border-color) pt-2.5">
          <CalendarDays className="h-4 w-4 shrink-0 text-(--accent-color)" />
          <div className="min-w-0">
            <p className="text-(length:--font-size-11) font-medium text-(--text-secondary)">
              Next session
            </p>
            <p className="truncate text-xs font-semibold text-(--text-primary)">
              {item.nextClass}
            </p>
          </div>
        </div>

        <Link
          href={`/my-classes/${encodeURIComponent(item.id)}`}
          className={`mt-auto inline-flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent-color) ${
            item.ctaVariant === "primary"
              ? "bg-(--accent-color) text-white hover:opacity-90"
              : "border border-(--border-color) bg-(--card-bg) text-(--accent-color) hover:border-(--accent-color) hover:bg-(--accent-soft)"
          }`}
        >
          {item.status === "live" && (
            <Play className="h-3.5 w-3.5 fill-current" />
          )}
          {item.ctaLabel}
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
};
