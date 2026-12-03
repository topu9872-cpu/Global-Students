// app/page.tsx
'use client';

import React, { useState } from 'react';
import {
  Users,
  BookOpen,
  Compass,
  Calendar,
  Trophy,
  Lightbulb,
  ArrowRight,
  GraduationCap,
  Globe,
} from 'lucide-react';
import type { ClassItem } from './Dashboard_Types.ts/MyClasses';
import { ClassCard, ENROLLED_CLASSES, UPCOMING_SCHEDULE } from './MyClasses.Card';


type TabKey = 'classes' | 'courses' | 'discover';

export default function MyClassesPage() {
  const [activeTab, setActiveTab] = useState<TabKey>('classes');
  const [selectedClass, setSelectedClass] = useState<ClassItem | null>(null);

  const tabs: { key: TabKey; label: string; icon: React.ReactNode }[] = [
    { key: 'classes', label: 'My Classes', icon: <Users className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> },
    { key: 'courses', label: 'My Courses', icon: <BookOpen className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> },
    { key: 'discover', label: 'Discover', icon: <Compass className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> },
  ];

  return (
    <div className="min-h-screen bg-(--page-bg) px-4 py-6 text-(--text-primary) sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-5">

        {/* Navigation Tabs */}
        <nav
          aria-label="Dashboard sections"
          className="flex flex-nowrap items-center gap-0.5 rounded-xl border border-(--border-color) bg-(--card-bg) p-1.5 shadow-sm sm:gap-1.5"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`flex min-w-0 flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-lg px-1 py-2 text-xs font-semibold transition sm:min-w-35 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm ${
                  isActive
                    ? 'bg-(--accent-color) text-white shadow-sm'
                    : 'text-(--text-secondary) hover:bg-(--accent-soft) hover:text-(--text-primary)'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Main Content Grid */}
        <main className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[1fr_310px]">
          {/* Left Column: My Classes */}
          <section className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-5 shadow-sm">
            <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-(--text-primary)">
                  {activeTab === 'classes' && 'My Classes'}
                  {activeTab === 'courses' && 'My Courses'}
                  {activeTab === 'discover' && 'Discover New Classes'}
                </h2>
                <p className="mt-0.5 text-sm text-(--text-secondary)">
                  Your enrolled classes and upcoming sessions.
                </p>
              </div>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-lg border border-(--border-color) bg-(--card-bg) px-3.5 py-1.5 text-xs font-semibold text-(--accent-color) transition hover:bg-(--accent-soft)"
              >
                View All Classes
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {ENROLLED_CLASSES.map((classItem) => (
                <ClassCard
                  key={classItem.id}
                  item={classItem}
                  onActionClick={(item) => setSelectedClass(item)}
                />
              ))}
            </div>
          </section>

          {/* Right Sidebar */}
          <aside className="space-y-4">
            {/* Upcoming Classes Card */}
            <div className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-sm font-bold text-(--text-primary)">
                  <Calendar className="h-4 w-4 text-(--accent-color)" />
                  Upcoming Classes
                </h3>
                <button
                  type="button"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-(--accent-color) hover:underline"
                >
                  See All
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>

              <ul className="space-y-3.5">
                {UPCOMING_SCHEDULE.map((sched) => (
                  <li key={sched.id} className="flex items-start gap-2.5 text-xs">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-(--accent-color)" />
                    <div className="flex-1">
                      <p className="font-bold text-(--text-primary)">{sched.time}</p>
                      <p className="mt-0.5 text-(--text-secondary)">{sched.title}</p>
                    </div>
                    {sched.isLive && (
                      <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[11px] font-bold text-rose-600">
                        Live
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Keep Learning Progress Card */}
            <div className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-5 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--accent-soft) text-(--accent-color)">
                  <Trophy className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-(--text-primary)">
                    Keep Learning!
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-(--text-secondary)">
                    Complete your classes and unlock new opportunities.
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2.5">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-(--border-color)">
                  <div
                    className="h-full rounded-full bg-(--accent-color)"
                    style={{ width: '75%' }}
                  />
                </div>
                <span className="text-xs font-bold text-(--text-primary)">75%</span>
              </div>
            </div>
          </aside>
        </main>

        {/* Bottom Help Banner */}
        <footer className="flex flex-col justify-between gap-4 rounded-2xl border border-(--border-color) bg-(--card-bg) px-6 py-4 shadow-sm sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-(--accent-soft) text-(--accent-color)">
              <Lightbulb className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-(--text-primary)">Need Help?</h4>
              <p className="text-xs text-(--text-secondary) sm:text-sm">
                Check out our Help Center for common questions and support.
              </p>
            </div>
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center gap-1.5 self-start rounded-lg border border-(--border-color) bg-(--card-bg) px-4 py-2 text-xs font-semibold text-(--accent-color) transition hover:bg-(--accent-soft) sm:self-auto"
          >
            Visit Help Center
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </footer>
      </div>

      {/* Simple Action Feedback Modal */}
      {selectedClass && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-(--text-primary)/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-(--card-bg) p-6 shadow-xl">
            <h3 className="text-lg font-bold text-(--text-primary)">
              {selectedClass.title}
            </h3>
            <p className="mt-1 text-sm text-(--text-secondary)">
              Instructor: {selectedClass.instructor.name} • {selectedClass.nextClass}
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedClass(null)}
                className="rounded-lg border border-(--border-color) px-4 py-2 text-sm font-semibold text-(--text-primary) hover:bg-(--accent-soft)"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}