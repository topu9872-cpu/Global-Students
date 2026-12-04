"use client";

import React, { useState } from "react";
import {
  Search,
  Check,
  PlayCircle,
  ChevronUp,
  ChevronDown,
  MinusSquare,
  PlusSquare,
} from "lucide-react";
import type { Lesson, ModuleData } from "./Dashboard_Types.ts/MyClassesDetails";
import type { SidebarVideoOption } from "./MyClasses.VideoPlayer";

interface CourseSidebarProps {
  moduleData: ModuleData;
  activeLessonId: string;
  onSelectLesson: (lesson: Lesson) => void;
  videos: SidebarVideoOption[];
  activeVideoId: string;
  onSelectVideo: (video: SidebarVideoOption) => void;
}

const CourseSidebar = ({
  moduleData,
  activeLessonId,
  onSelectLesson,
  videos,
  activeVideoId,
  onSelectVideo,
}: CourseSidebarProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isMissionOpen, setIsMissionOpen] = useState(true);
  const [isModuleOpen, setIsModuleOpen] = useState(true);

  const completedCount = moduleData.lessons.filter((l) => l.completed).length;
  const totalCount = moduleData.lessons.length;
  const progressPercent = (completedCount / totalCount) * 100;

  const filteredLessons = moduleData.lessons.filter((lesson) =>
    `${lesson.number} ${lesson.title}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase()),
  );

  return (
    <aside className="w-full lg:w-98 xl:w-105 flex flex-col gap-4 shrink-0">
      {/* Running Module Progress Bar */}
      <div className="flex items-center justify-between gap-3 px-1">
        <span className="text-sm font-semibold text-(--text-primary) whitespace-nowrap">
          Running Module : {moduleData.moduleNumber}
        </span>

        <div className="flex-1 h-2 bg-(--border-color) rounded-full overflow-hidden max-w-40">
          <div
            className="h-full bg-(--accent-color) rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <span className="text-xs font-semibold text-(--text-secondary)">
          {completedCount}/{totalCount}
        </span>
      </div>

      {/* Main Sidebar Card */}
      <div className="bg-(--card-bg) border border-(--border-color) rounded-xl p-4 flex flex-col gap-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-(--text-secondary) absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Lesson"
            className="w-full bg-(--page-bg) text-sm text-(--text-primary) placeholder:text-(--text-secondary) pl-10 pr-4 py-2.5 rounded-lg border border-(--border-color) focus:border-(--accent-color) focus:outline-none transition-colors"
          />
        </div>

        {/* Mission Accordion */}
        <div className="border border-(--border-color) rounded-xl bg-(--page-bg) overflow-hidden">
          <button
            onClick={() => setIsMissionOpen(!isMissionOpen)}
            className="w-full p-4 flex items-start justify-between text-left hover:bg-(--accent-soft) transition-colors"
          >
            <div>
              <h2 className="text-sm font-bold text-(--accent-color) tracking-wide uppercase">
                {moduleData.missionTitle}
              </h2>
              <p className="text-xs text-(--text-secondary) mt-1">
                {moduleData.missionDuration} • {moduleData.missionProgress}
              </p>
            </div>
            {isMissionOpen ? (
              <MinusSquare className="w-4 h-4 text-(--accent-color) shrink-0 mt-0.5" />
            ) : (
              <PlusSquare className="w-4 h-4 text-(--accent-color) shrink-0 mt-0.5" />
            )}
          </button>

          {/* Module Accordion */}
          {isMissionOpen && (
            <div className="px-3 pb-3">
              <div className="bg-(--card-bg) border border-(--border-color) rounded-xl overflow-hidden">
                <button
                  onClick={() => setIsModuleOpen(!isModuleOpen)}
                  className="w-full p-3.5 flex items-start justify-between text-left hover:bg-(--accent-soft) transition-colors"
                >
                  <div className="pr-2">
                    <h3 className="text-sm font-semibold text-(--text-primary) leading-snug">
                      {moduleData.moduleTitle}
                    </h3>
                    <p className="text-xs text-(--text-secondary) mt-1">
                      {moduleData.moduleDuration} • {completedCount}/
                      {totalCount}
                    </p>
                  </div>
                  {isModuleOpen ? (
                    <ChevronUp className="w-4 h-4 text-(--text-secondary) shrink-0 mt-1" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-(--text-secondary) shrink-0 mt-1" />
                  )}
                </button>

                {/* Scrollable Lesson List */}
                {isModuleOpen && (
                  <div className="max-h-85 overflow-y-auto px-2 pb-2 space-y-1.5 custom-purple-scrollbar">
                    {filteredLessons.map((lesson) => {
                      const isActive = lesson.id === activeLessonId;
                      return (
                        <button
                          key={lesson.id}
                          onClick={() => onSelectLesson(lesson)}
                          className={`w-full text-left p-3 rounded-lg transition-all flex items-start gap-3 ${
                            isActive
                              ? "bg-(--accent-soft) border border-(--accent-color)"
                              : "hover:bg-(--accent-soft) border border-transparent"
                          }`}
                        >
                          {/* Completion Status Icon */}
                          <div className="mt-0.5 shrink-0">
                            {lesson.completed ? (
                              <span className="w-5 h-5 rounded-full bg-[#22c55e] flex items-center justify-center">
                                <Check
                                  className="w-3.5 h-3.5 text-white"
                                  strokeWidth={3}
                                />
                              </span>
                            ) : (
                              <span
                                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                                  isActive
                                    ? "border-(--accent-color)"
                                    : "border-(--text-secondary)"
                                }`}
                              >
                                {isActive && (
                                  <span className="w-2 h-2 rounded-full bg-(--accent-color)" />
                                )}
                              </span>
                            )}
                          </div>

                          {/* Lesson Title & Duration */}
                          <div className="flex-1 min-w-0">
                            <p
                              className={`text-sm font-medium leading-snug ${
                                isActive
                                  ? "text-(--accent-color)"
                                  : "text-(--text-primary)"
                              }`}
                            >
                              {lesson.number
                                ? `${lesson.number}: ${lesson.title}`
                                : lesson.title}
                            </p>

                            {lesson.duration && (
                              <div className="flex items-center gap-1.5 mt-1.5 text-xs text-(--text-secondary)">
                                <PlayCircle className="w-3.5 h-3.5" />
                                <span>{lesson.duration}</span>
                              </div>
                            )}
                          </div>
                        </button>
                      );
                    })}

                    {filteredLessons.length === 0 && (
                      <p className="text-xs text-(--text-secondary) text-center py-6">
                        No matching lessons found.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <section className="rounded-xl border border-(--border-color) bg-(--card-bg) p-4">
        <h2 className="mb-3 text-sm font-bold text-(--text-primary)">
          Choose a video
        </h2>
        <div className="flex flex-col gap-2">
          {videos.map((video) => {
            const isActive = video.id === activeVideoId;

            return (
              <button
                key={video.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelectVideo(video)}
                className={`flex w-full items-center gap-2 rounded-lg border px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                  isActive
                    ? "border-(--accent-color) bg-(--accent-soft) text-(--accent-color)"
                    : "border-(--border-color) text-(--text-primary) hover:bg-(--accent-soft)"
                }`}
              >
                <PlayCircle className="h-4 w-4 shrink-0" />
                <span className="min-w-0 truncate">{video.title}</span>
              </button>
            );
          })}
        </div>
      </section>
    </aside>
  );
};

export default CourseSidebar;
