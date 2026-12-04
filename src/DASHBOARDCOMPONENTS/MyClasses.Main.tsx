// app/page.tsx
"use client";

import React, { useState } from "react";
import {
  Users,
  BookOpen,
  Compass,
  Lightbulb,
  ArrowRight,
  GraduationCap,
  Globe,
} from "lucide-react";
import type { ClassItem } from "./Dashboard_Types.ts/MyClasses";
import {
  ClassCard,
  ENROLLED_CLASSES,
  ENROLLED_COURSES,
} from "./MyClasses.Card";
import Link from "next/link";

type TabKey = "classes" | "courses" | "discover";

export default function MyClassesPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("classes");
  const [selectedClass, setSelectedClass] = useState<ClassItem | null>(null);
  const tabRefs = React.useRef<(HTMLButtonElement | null)[]>([]);

  const tabs: { key: TabKey; label: string; icon: React.ReactNode }[] = [
    {
      key: "classes",
      label: "My Classes",
      icon: <Users className="h-3.5 w-3.5 sm:h-4 sm:w-4" />,
    },
    {
      key: "courses",
      label: "My Courses",
      icon: <BookOpen className="h-3.5 w-3.5 sm:h-4 sm:w-4" />,
    },
    {
      key: "discover",
      label: "Discover",
      icon: <Compass className="h-3.5 w-3.5 sm:h-4 sm:w-4" />,
    },
  ];
  const visibleCards =
    activeTab === "courses" ? ENROLLED_COURSES : ENROLLED_CLASSES;

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex = index;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    setActiveTab(tabs[nextIndex].key);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <div className="min-h-screen bg-(--page-bg) px-4 py-6 text-(--text-primary) sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Navigation Tabs */}
        <nav
          aria-label="Dashboard sections"
          role="tablist"
          className="flex w-fit max-w-full flex-nowrap items-center gap-0.5 rounded-lg border border-(--border-color) bg-(--card-bg) p-1 shadow-sm"
        >
          {tabs.map((tab, index) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                type="button"
                role="tab"
                id={`my-classes-tab-${tab.key}`}
                aria-selected={isActive}
                aria-controls="my-classes-tab-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveTab(tab.key)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`flex shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-md px-2 py-1.5 text-xs font-semibold transition sm:gap-1.5 sm:px-3 sm:py-2 ${
                  isActive
                    ? "bg-(--accent-color) text-white"
                    : "text-(--text-secondary) hover:bg-(--accent-soft) hover:text-(--text-primary)"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Main Content Grid */}
        <main
          id="my-classes-tab-panel"
          role="tabpanel"
          aria-labelledby={`my-classes-tab-${activeTab}`}
          tabIndex={0}
          className="grid grid-cols-1 items-start gap-5"
        >
          {/* Left Column: My Classes */}
          <section className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-5 shadow-sm">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-(--text-primary)">
                  {activeTab === "classes" && "My Classes"}
                  {activeTab === "courses" && "My Courses"}
                  {activeTab === "discover" && "Discover New Classes"}
                </h2>
                <p className="mt-0.5 text-sm text-(--text-secondary)">
                  {activeTab === "classes" &&
                    "Your enrolled classes and upcoming sessions."}
                  {activeTab === "courses" &&
                    "Courses linked to your enrolled classes."}
                  {activeTab === "discover" &&
                    "Explore new classes to continue learning."}
                </p>
              </div>
            </div>

            {activeTab === "discover" ? (
              <p className="rounded-xl border border-dashed border-(--border-color) px-4 py-10 text-center text-sm text-(--text-secondary)">
                There are no new classes to discover right now. Check back soon.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {visibleCards.map((classItem) => (
                  <ClassCard
                    key={classItem.id}
                    item={classItem}
                    onActionClick={(item) => setSelectedClass(item)}
                  />
                ))}
              </div>
            )}
          </section>
        </main>

        {/* Bottom Help Banner */}
        <footer className="flex flex-col justify-between gap-4 rounded-2xl border border-(--border-color) bg-(--card-bg) px-6 py-4 shadow-sm sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-(--accent-soft) text-(--accent-color)">
              <Lightbulb className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-(--text-primary)">
                Need Help?
              </h4>
              <p className="text-xs text-(--text-secondary) sm:text-sm">
                Check out our Help Center for common questions and support.
              </p>
            </div>
          </div>

          <Link
            href={"/help"}
            className="inline-flex items-center justify-center gap-1.5 self-start rounded-lg border border-(--border-color) bg-(--card-bg) px-4 py-2 text-xs font-semibold text-(--accent-color) transition hover:bg-(--accent-soft) sm:self-auto"
          >
            Visit Help Center
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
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
              Instructor: {selectedClass.instructor.name} •{" "}
              {selectedClass.nextClass}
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
