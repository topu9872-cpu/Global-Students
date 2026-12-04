"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import {
  Bookmark,
  Info,
  NotebookPen,
  Share2,
  ThumbsDown,
  ThumbsUp,
  Settings2,
  CheckCircle2,
} from "lucide-react";
import type { Lesson } from "./Dashboard_Types.ts/MyClassesDetails";
import VideoPlayer, {
  courseModuleData,
  TEMPORARY_VIDEO_OPTIONS,
} from "./MyClasses.VideoPlayer";
import CourseSidebar from "./MyClasses.CourseSidebar";
import OneByOneBack from "@/COMPONENTS/Shere/One_by_one_back";
import FocusTimer from "./FocusTimer.Component";
import { useFocusTimer } from "./FocusTimer.Store";
import {
  getDateKey,
  useCurrentDate,
  useLearningSchedule,
} from "./Learning-Plan.ScheduleStore";

const CoursePlayerPage = () => {
  const { id } = useParams<{ id: string }>();
  const currentDate = useCurrentDate();
  const { calendarSessions, updateOccurrence } = useLearningSchedule();
  const { stopForTask } = useFocusTimer();
  const scheduledSession = calendarSessions.find((session) => session.id === id);
  const [lessons, setLessons] = useState<Lesson[]>(courseModuleData.lessons);
  const [activeLessonId, setActiveLessonId] = useState<string>("11-4");
  const [activeVideoId, setActiveVideoId] = useState(
    TEMPORARY_VIDEO_OPTIONS[0].id,
  );
  const [autoplayVideo, setAutoplayVideo] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isSpeedMenuOpen, setIsSpeedMenuOpen] = useState(false);
  const [quality, setQuality] = useState("hd1080");
  const [isQualityMenuOpen, setIsQualityMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "notes" | "bookmarks" | "copyright"
  >("notes");
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [reaction, setReaction] = useState<"like" | "dislike" | null>(null);
  const [shareMessage, setShareMessage] = useState("");
  const [noteContent, setNoteContent] = useState("");

  const currentIndex = lessons.findIndex((l) => l.id === activeLessonId);
  const currentLesson = lessons[currentIndex] || lessons[0];
  const currentVideo =
    TEMPORARY_VIDEO_OPTIONS.find((video) => video.id === activeVideoId) ??
    TEMPORARY_VIDEO_OPTIONS[0];
  const focusTask = {
    taskId: scheduledSession?.id ?? id,
    subject: scheduledSession?.title ?? courseModuleData.moduleTitle,
    topic: scheduledSession?.topic ?? currentLesson?.title,
  };

  const selectLessonAt = (index: number) => {
    const lesson = lessons[index];
    if (!lesson) return;

    setActiveLessonId(lesson.id);
    setActiveVideoId(
      TEMPORARY_VIDEO_OPTIONS[index % TEMPORARY_VIDEO_OPTIONS.length].id,
    );
    setPlaybackRate(1);
    setQuality("hd1080");
    setAutoplayVideo(true);
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      selectLessonAt(currentIndex - 1);
    }
  };

  const handleNext = () => {
    // Mark current lesson as completed when moving next
    setLessons((prev) =>
      prev.map((item, idx) =>
        idx === currentIndex ? { ...item, completed: true } : item,
      ),
    );

    if (
      scheduledSession &&
      currentDate &&
      currentIndex === lessons.length - 1
    ) {
      updateOccurrence(scheduledSession.id, getDateKey(currentDate), {
        status: "completed",
      });
      stopForTask(scheduledSession.id);
    }

    if (currentIndex < lessons.length - 1) {
      selectLessonAt(currentIndex + 1);
    }
  };

  const completeScheduledTask = () => {
    if (!scheduledSession || !currentDate) return;
    updateOccurrence(scheduledSession.id, getDateKey(currentDate), {
      status: "completed",
    });
    stopForTask(scheduledSession.id);
  };

  const handleShare = async () => {
    const url = `https://www.youtube.com/watch?v=${encodeURIComponent(currentVideo.youtubeId)}`;

    try {
      if (navigator.share) {
        await navigator.share({ title: currentVideo.title, url });
        setShareMessage("Video shared.");
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        setShareMessage("Video link copied.");
      } else {
        setShareMessage("Sharing is not available in this browser.");
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setShareMessage("Unable to share the video. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-(--page-bg) text-(--text-primary) font-sans selection:bg-(--accent-soft)">
      {/* Top Navigation Header */}
      <header className="w-full px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        {/* Back Button + Lesson Title */}
        <div className="flex items-center gap-3">
          <OneByOneBack />

          <h1 className="text-base sm:text-lg font-bold text-(--accent-color)">
            {scheduledSession
              ? scheduledSession.title
              : currentLesson.number
                ? `${currentLesson.number}: ${currentLesson.title}`
                : currentLesson.title}
          </h1>
          {scheduledSession?.topic && (
            <p className="text-xs text-(--text-secondary)">
              {scheduledSession.topic}
            </p>
          )}
        </div>

        {/* Right Header Status Pills */}
        <div className="flex items-center gap-2.5 ml-auto">
          <div className="flex items-center gap-2 bg-(--card-bg) border border-(--border-color) px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium">
            <span className="text-(--text-primary)">
              Module {courseModuleData.moduleNumber}
            </span>
            <span className="text-(--text-secondary)">•</span>
            <span className="text-(--text-primary)">Deadline</span>
            <span className="text-amber-400">⏳</span>
            <span className="text-emerald-500 font-semibold">
              {courseModuleData.deadline}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="w-full px-4 sm:px-6 pb-10 flex flex-col lg:flex-row gap-6">
        {/* Left Column: Video + Navigation + Tabs */}
        <div className="flex-1 flex flex-col">
          <VideoPlayer
            key={activeVideoId}
            watermarkEmail="topu9872@gmail.com"
            videoId={currentVideo.youtubeId}
            videoTitle={currentVideo.title}
            autoplay={autoplayVideo}
            playbackRate={playbackRate}
            quality={quality}
          />

          {/* Previous / Next Buttons */}
          <div className="flex flex-wrap items-center justify-end gap-3 mt-4">
            <div className="mr-2 flex items-center gap-1 text-(--text-secondary)">
              <button
                type="button"
                onClick={() => setIsBookmarked((bookmarked) => !bookmarked)}
                aria-label={isBookmarked ? "Remove bookmark" : "Bookmark video"}
                aria-pressed={isBookmarked}
                title={isBookmarked ? "Remove bookmark" : "Bookmark video"}
                className={`rounded-md border border-(--border-color) p-2 transition-colors hover:bg-(--accent-soft) ${
                  isBookmarked ? "text-(--accent-color)" : ""
                }`}
              >
                <Bookmark
                  className={`h-4 w-4 ${isBookmarked ? "fill-current" : ""}`}
                />
              </button>
              <button
                type="button"
                onClick={() =>
                  setReaction((current) => (current === "like" ? null : "like"))
                }
                aria-label="Like video"
                aria-pressed={reaction === "like"}
                title="Like video"
                className={`rounded-md border border-(--border-color) p-2 transition-colors hover:bg-(--accent-soft) ${
                  reaction === "like" ? "text-emerald-500" : ""
                }`}
              >
                <ThumbsUp
                  className={`h-4 w-4 ${reaction === "like" ? "fill-current" : ""}`}
                />
              </button>
              <button
                type="button"
                onClick={() =>
                  setReaction((current) =>
                    current === "dislike" ? null : "dislike",
                  )
                }
                aria-label="Dislike video"
                aria-pressed={reaction === "dislike"}
                title="Dislike video"
                className={`rounded-md border border-(--border-color) p-2 transition-colors hover:bg-(--accent-soft) ${
                  reaction === "dislike" ? "text-red-400" : ""
                }`}
              >
                <ThumbsDown
                  className={`h-4 w-4 ${reaction === "dislike" ? "fill-current" : ""}`}
                />
              </button>
              <button
                type="button"
                onClick={handleShare}
                aria-label="Share video"
                title="Share video"
                className="flex items-center gap-1.5 rounded-md border border-(--border-color) px-2.5 py-2 text-sm transition-colors hover:bg-(--accent-soft) hover:text-(--text-primary)"
              >
                <Share2 className="h-4 w-4" />
                <span>Share</span>
              </button>
            </div>
            {shareMessage && (
              <span role="status" className="text-xs text-(--text-secondary)">
                {shareMessage}
              </span>
            )}
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsSpeedMenuOpen((isOpen) => !isOpen)}
                aria-label={`Playback speed ${playbackRate}x`}
                aria-expanded={isSpeedMenuOpen}
                aria-haspopup="listbox"
                title="Playback speed"
                className="flex items-center gap-1.5 rounded-md border border-(--border-color) px-3 py-2 text-sm text-(--text-primary) transition-colors hover:bg-(--accent-soft)"
              >
                <span>Speed</span>
                <span className="font-semibold">{playbackRate}x</span>
              </button>
              {isSpeedMenuOpen && (
                <div
                  role="listbox"
                  aria-label="Playback speed"
                  className="absolute bottom-full right-0 z-30 mb-2 min-w-24 rounded-md border border-(--border-color) bg-(--card-bg) p-1 shadow-lg"
                >
                  {[0.5, 0.75, 1, 1.25, 1.5, 1.75, 2].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      role="option"
                      aria-selected={playbackRate === rate}
                      onClick={() => {
                        setPlaybackRate(rate);
                        setIsSpeedMenuOpen(false);
                      }}
                      className={`block w-full rounded px-3 py-1.5 text-left text-sm transition-colors hover:bg-(--accent-soft) ${
                        playbackRate === rate
                          ? "font-semibold text-(--accent-color)"
                          : "text-(--text-primary)"
                      }`}
                    >
                      {rate}x{rate === 1 ? " (Normal)" : ""}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsQualityMenuOpen((isOpen) => !isOpen)}
                aria-label="Video quality"
                aria-expanded={isQualityMenuOpen}
                aria-haspopup="listbox"
                title="Video quality"
                className="flex items-center gap-1.5 rounded-md border border-(--border-color) px-3 py-2 text-sm text-(--text-primary) transition-colors hover:bg-(--accent-soft)"
              >
                <Settings2 className="h-4 w-4" />
                <span>
                  {{
                    default: "Auto",
                    highres: "2160p",
                    hd1080: "1080p",
                    hd720: "720p",
                    large: "480p",
                  }[quality] ?? quality}
                </span>
              </button>
              {isQualityMenuOpen && (
                <div
                  role="listbox"
                  aria-label="Video quality"
                  className="absolute bottom-full right-0 z-30 mb-2 min-w-28 rounded-md border border-(--border-color) bg-(--card-bg) p-1 shadow-lg"
                >
                  {[
                    { value: "default", label: "Auto" },
                    { value: "highres", label: "2160p" },
                    { value: "hd1440", label: "1440p" },
                    { value: "hd1080", label: "1080p" },
                    { value: "hd720", label: "720p" },
                    { value: "large", label: "480p" },
                  ].map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      role="option"
                      aria-selected={quality === option.value}
                      onClick={() => {
                        setQuality(option.value);
                        setIsQualityMenuOpen(false);
                      }}
                      className={`block w-full rounded px-3 py-1.5 text-left text-sm transition-colors hover:bg-(--accent-soft) ${
                        quality === option.value
                          ? "font-semibold text-(--accent-color)"
                          : "text-(--text-primary)"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button
              onClick={handlePrevious}
              disabled={currentIndex === 0}
              className="px-5 py-2 rounded-md text-sm font-semibold border border-(--accent-color) text-(--text-primary) hover:bg-(--accent-soft) disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>

            <button
              onClick={handleNext}
              disabled={currentIndex === lessons.length - 1}
              className="px-6 py-2 rounded-md text-sm font-semibold bg-(--accent-color) text-white hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
            >
              Next
            </button>
            {scheduledSession && (
              <button
                type="button"
                onClick={completeScheduledTask}
                className="inline-flex items-center gap-2 rounded-md border border-(--border-color) px-4 py-2 text-sm font-semibold text-(--text-primary) transition-colors hover:bg-(--accent-soft)"
              >
                <CheckCircle2 className="h-4 w-4" />
                Complete task
              </button>
            )}
          </div>

          {/* Bottom Tabs & Feedback Bar */}
          <div className="mt-5 pt-3 flex flex-wrap items-center justify-between gap-4 border-b border-(--border-color) pb-3">
            {/* Tabs */}
            <div className="flex items-center gap-6">
              <button
                onClick={() => setActiveTab("notes")}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                  activeTab === "notes"
                    ? "text-(--text-primary)"
                    : "text-(--text-secondary) hover:text-(--text-primary)"
                }`}
              >
                <NotebookPen className="w-4 h-4 text-(--accent-color)" />
                <span>Notes</span>
              </button>

              <button
                onClick={() => setActiveTab("bookmarks")}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                  activeTab === "bookmarks"
                    ? "text-(--text-primary)"
                    : "text-(--text-secondary) hover:text-(--text-primary)"
                }`}
              >
                <Bookmark className="w-4 h-4" />
                <span>Bookmarks</span>
              </button>

              <button
                onClick={() => setActiveTab("copyright")}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                  activeTab === "copyright"
                    ? "text-(--text-primary)"
                    : "text-(--text-secondary) hover:text-(--text-primary)"
                }`}
              >
                <Info className="w-4 h-4" />
                <span>Copyright Warning</span>
              </button>
            </div>
          </div>

          {/* Tab Panel Content */}
          <div className="mt-4">
            {activeTab === "notes" && (
              <div className="bg-(--card-bg) border border-(--border-color) rounded-xl p-4">
                <textarea
                  rows={3}
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  placeholder="Write a timestamped note for this lesson..."
                  className="w-full bg-transparent text-sm text-(--text-primary) placeholder:text-(--text-secondary) focus:outline-none resize-none"
                />
              </div>
            )}

            {activeTab === "bookmarks" && (
              <div className="bg-(--card-bg) border border-(--border-color) rounded-xl p-4 text-sm text-(--text-secondary)">
                {isBookmarked
                  ? `Bookmarked: ${currentLesson.number} - ${currentLesson.title}`
                  : "No bookmarks saved for this module yet."}
              </div>
            )}

            {activeTab === "copyright" && (
              <div className="bg-(--card-bg) border border-red-500/30 rounded-xl p-4 text-xs sm:text-sm text-(--text-secondary) leading-relaxed">
                This video content is strictly protected by copyright laws.
                Unauthorized recording, distribution, or sharing of this
                material (watermarked to your registered account) is prohibited
                and subject to account suspension and legal action.
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Module & Lesson Sidebar */}
        <div className="w-full shrink-0 space-y-4 lg:w-98 xl:w-105">
          <FocusTimer variant="full" taskContext={focusTask} />
          <CourseSidebar
            moduleData={{ ...courseModuleData, lessons }}
            activeLessonId={activeLessonId}
            onSelectLesson={(lesson) => {
              const lessonIndex = lessons.findIndex(
                (item) => item.id === lesson.id,
              );
              selectLessonAt(lessonIndex);
            }}
            videos={TEMPORARY_VIDEO_OPTIONS}
            activeVideoId={activeVideoId}
            onSelectVideo={(video) => {
              setActiveVideoId(video.id);
              setPlaybackRate(1);
              setAutoplayVideo(true);
            }}
          />
        </div>
      </main>
    </div>
  );
};

export default CoursePlayerPage;
