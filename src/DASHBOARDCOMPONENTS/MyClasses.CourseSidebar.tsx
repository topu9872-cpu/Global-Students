"use client";

import React, { useState } from "react";
import { ChevronDown, PlayCircle } from "lucide-react";
import type { ModuleData } from "./Dashboard_Types.ts/MyClasses.Details";
import type { SidebarVideoOption } from "./MyClasses.VideoPlayer";

interface CourseSidebarProps {
  moduleData: ModuleData;
  videos: SidebarVideoOption[];
  activeVideoId: string;
  onSelectVideo: (video: SidebarVideoOption) => void;
}

const CourseSidebar = ({
  moduleData,
  videos,
  activeVideoId,
  onSelectVideo,
}: CourseSidebarProps) => {
  const [isMissionOpen, setIsMissionOpen] = useState(true);

  return (
    <aside className="w-full flex flex-col gap-4 shrink-0">
      <div className="overflow-hidden rounded-xl border border-(--border-color) bg-(--card-bg)">
        <button
          type="button"
          onClick={() => setIsMissionOpen((isOpen) => !isOpen)}
          aria-expanded={isMissionOpen}
          className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-(--accent-soft)"
        >
          <h2 className="text-sm font-bold uppercase tracking-wide text-(--accent-color)">
            {moduleData.missionTitle}
          </h2>
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-(--text-secondary) transition-transform ${
              isMissionOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isMissionOpen && (
          <div className="flex flex-col gap-2 border-t border-(--border-color) p-3">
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
                      : "border-(--border-color) bg-(--page-bg) text-(--text-primary) hover:bg-(--accent-soft)"
                  }`}
                >
                  <PlayCircle className="h-4 w-4 shrink-0" />
                  <span className="min-w-0 truncate">{video.title}</span>
                </button>
              );
            })}
            {videos.length === 0 && (
              <p className="py-2 text-center text-sm text-(--text-secondary)">
                No matching videos.
              </p>
            )}
          </div>
        )}
      </div>
    </aside>
  );
};

export default CourseSidebar;