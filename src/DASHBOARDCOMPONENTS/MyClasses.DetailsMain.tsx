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
  ChevronDown,
  Search,
} from "lucide-react";
import VideoPlayer, {
  courseModuleData,
  TEMPORARY_VIDEO_OPTIONS,
} from "./MyClasses.VideoPlayer";
import CourseSidebar from "./MyClasses.CourseSidebar";
import OneByOneBack from "@/COMPONENTS/Shere/One_by_one_back";
import {
  getDateKey,
  useCurrentDate,
  useLearningSchedule,
} from "./Learning-Plan.ScheduleStore";

const formatNoteTime = (time: number) => {
  const totalSeconds = Math.max(0, Math.floor(time));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
};

const CoursePlayerPage = () => {
  const { id } = useParams<{ id: string }>();
  const currentDate = useCurrentDate();
  const { calendarSessions, updateOccurrence } = useLearningSchedule();
  const scheduledSession = calendarSessions.find(
    (session) => session.id === id,
  );
  const [activeVideoId, setActiveVideoId] = useState(
    TEMPORARY_VIDEO_OPTIONS[0].id,
  );
  const [videoSearchQuery, setVideoSearchQuery] = useState("");
  const [playerInstanceKey, setPlayerInstanceKey] = useState(0);
  const [autoplayVideo, setAutoplayVideo] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isSpeedMenuOpen, setIsSpeedMenuOpen] = useState(false);
  const [quality, setQuality] = useState("hd1080");
  const [isQualityMenuOpen, setIsQualityMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "notes" | "bookmarks" | "copyright"
  >("notes");
  const [bookmarkedVideoIds, setBookmarkedVideoIds] = useState<string[]>([]);
  const [reaction, setReaction] = useState<"like" | "dislike" | null>(null);
  const [shareMessage, setShareMessage] = useState("");
  const [noteContent, setNoteContent] = useState("");
  const [currentVideoTime, setCurrentVideoTime] = useState(0);
  const [notes, setNotes] = useState<
    {
      id: string;
      videoId: string;
      videoTitle: string;
      timestamp: number;
      content: string;
    }[]
  >([]);
  const [expandedNoteIds, setExpandedNoteIds] = useState<string[]>([]);
  const [notePendingRemovalId, setNotePendingRemovalId] = useState<
    string | null
  >(null);

  const currentVideoIndex = TEMPORARY_VIDEO_OPTIONS.findIndex(
    (video) => video.id === activeVideoId,
  );
  const currentVideo =
    TEMPORARY_VIDEO_OPTIONS.find((video) => video.id === activeVideoId) ??
    TEMPORARY_VIDEO_OPTIONS[0];
  const filteredVideos = TEMPORARY_VIDEO_OPTIONS.filter((video) =>
    video.title.toLowerCase().includes(videoSearchQuery.trim().toLowerCase()),
  );
  const isBookmarked = bookmarkedVideoIds.includes(activeVideoId);

  const toggleBookmark = () => {
    setBookmarkedVideoIds((bookmarkedIds) =>
      bookmarkedIds.includes(activeVideoId)
        ? bookmarkedIds.filter((videoId) => videoId !== activeVideoId)
        : [...bookmarkedIds, activeVideoId],
    );
  };

  const selectVideoAt = (index: number) => {
    const video = TEMPORARY_VIDEO_OPTIONS[index];
    if (!video) return;

    setActiveVideoId(video.id);
    setPlayerInstanceKey((key) => key + 1);
    setCurrentVideoTime(0);
    setPlaybackRate(1);
    setQuality("hd1080");
    setAutoplayVideo(true);
  };

  const addNote = () => {
    const content = noteContent.trim();
    if (!content) return;

    setNotes((savedNotes) => [
      {
        id: crypto.randomUUID(),
        videoId: activeVideoId,
        videoTitle: currentVideo.title,
        timestamp: currentVideoTime,
        content,
      },
      ...savedNotes,
    ]);
    setNoteContent("");
  };

  const removePendingNote = () => {
    if (!notePendingRemovalId) return;

    setNotes((savedNotes) =>
      savedNotes.filter((note) => note.id !== notePendingRemovalId),
    );
    setExpandedNoteIds((expandedIds) =>
      expandedIds.filter((noteId) => noteId !== notePendingRemovalId),
    );
    setNotePendingRemovalId(null);
  };

  const handlePrevious = () => {
    if (currentVideoIndex > 0) {
      selectVideoAt(currentVideoIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentVideoIndex < TEMPORARY_VIDEO_OPTIONS.length - 1) {
      selectVideoAt(currentVideoIndex + 1);
    } else if (scheduledSession && currentDate) {
      updateOccurrence(scheduledSession.id, getDateKey(currentDate), {
        status: "completed",
      });
    }
  };

  const completeScheduledTask = () => {
    if (!scheduledSession || !currentDate) return;
    updateOccurrence(scheduledSession.id, getDateKey(currentDate), {
      status: "completed",
    });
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
            {scheduledSession ? scheduledSession.title : "Class Video"}
          </h1>
          {scheduledSession?.topic && (
            <p className="text-xs text-(--text-secondary)">
              {scheduledSession.topic}
            </p>
          )}
        </div>

        {/* Right Header Status Pills */}
        <div className="ml-auto flex w-full flex-col items-end gap-2.5 sm:w-auto">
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
          <label className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-(--text-secondary)" />
            <input
              type="search"
              value={videoSearchQuery}
              onChange={(event) => setVideoSearchQuery(event.target.value)}
              placeholder="Search videos..."
              aria-label="Search mission videos"
              className="h-10 w-full rounded-lg border border-(--border-color) bg-(--card-bg) pl-9 pr-3 text-sm text-(--text-primary) outline-none placeholder:text-(--text-secondary) focus:border-(--accent-color)"
            />
          </label>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="w-full px-4 sm:px-6 pb-10 flex flex-col lg:flex-row gap-6">
        {/* Left Column: Video + Navigation + Tabs */}
        <div className="flex min-w-0 w-full flex-1 flex-col">
          <VideoPlayer
            key={`${activeVideoId}-${playerInstanceKey}`}
            watermarkEmail="topu9872@gmail.com"
            videoId={currentVideo.youtubeId}
            videoTitle={currentVideo.title}
            autoplay={autoplayVideo}
            playbackRate={playbackRate}
            quality={quality}
            onEnded={handleNext}
            onTimeUpdate={setCurrentVideoTime}
          />

          {/* Previous / Next Buttons */}
          <div className="flex flex-wrap items-center justify-end gap-3 mt-4">
            <div className="mr-2 flex items-center gap-1 text-(--text-secondary)">
              <button
                type="button"
                onClick={toggleBookmark}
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
              disabled={currentVideoIndex <= 0}
              className="px-5 py-2 rounded-md text-sm font-semibold border border-(--accent-color) text-(--text-primary) hover:bg-(--accent-soft) disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>

            <button
              onClick={handleNext}
              disabled={
                currentVideoIndex === TEMPORARY_VIDEO_OPTIONS.length - 1
              }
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
                type="button"
                onClick={() => setActiveTab("notes")}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                  activeTab === "notes"
                    ? "text-(--accent-color)"
                    : "text-(--text-secondary) hover:text-(--accent-color)"
                }`}
              >
                <NotebookPen className="w-4 h-4 text-(--accent-color)" />
                <span>Notes</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("bookmarks")}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                  activeTab === "bookmarks"
                    ? "text-(--accent-color)"
                    : "text-(--text-secondary) hover:text-(--accent-color)"
                }`}
              >
                <Bookmark className="w-4 h-4" />
                <span>Bookmarks</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("copyright")}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                  activeTab === "copyright"
                    ? "text-(--accent-color)"
                    : "text-(--text-secondary) hover:text-(--accent-color)"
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
              <>
                <div className="rounded-xl border border-(--border-color) bg-(--card-bg) p-4">
                  <textarea
                    rows={3}
                    value={noteContent}
                    onChange={(e) => setNoteContent(e.target.value)}
                    placeholder="Write a note for this video..."
                    className="w-full resize-none bg-transparent text-sm text-(--text-primary) placeholder:text-(--text-secondary) focus:outline-none"
                  />
                  <div className="mt-3 flex justify-end">
                    <button
                      type="button"
                      onClick={addNote}
                      disabled={!noteContent.trim()}
                      className="rounded-md bg-(--accent-color) px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Add Note
                    </button>
                  </div>
                  {notes.length > 0 && (
                    <ul className="mt-4 flex flex-col gap-3 border-t border-(--border-color) pt-4">
                      {notes.map((note) => (
                        <li
                          key={note.id}
                          className="min-w-0 overflow-hidden rounded-lg border border-(--border-color) p-3"
                        >
                          <div className="mb-1 flex items-center justify-between gap-3">
                            <p className="text-xs font-medium text-(--accent-color)">
                              {note.videoTitle} ·{" "}
                              {formatNoteTime(note.timestamp)}
                            </p>
                            <button
                              type="button"
                              onClick={() => setNotePendingRemovalId(note.id)}
                              className="shrink-0 text-xs font-medium text-red-600 hover:text-red-700"
                            >
                              Remove
                            </button>
                          </div>
                          <p
                            className="min-w-0 wrap-break-word whitespace-pre-wrap text-sm text-(--text-primary)"
                            style={{
                              lineHeight: "1.25rem",
                              maxHeight: expandedNoteIds.includes(note.id)
                                ? undefined
                                : "3.75rem",
                              overflow: "hidden",
                              overflowWrap: "anywhere",
                            }}
                          >
                            {note.content}
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedNoteIds((expandedIds) =>
                                expandedIds.includes(note.id)
                                  ? expandedIds.filter((id) => id !== note.id)
                                  : [...expandedIds, note.id],
                              )
                            }
                            aria-expanded={expandedNoteIds.includes(note.id)}
                            className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-(--accent-color) hover:opacity-80"
                          >
                            {expandedNoteIds.includes(note.id)
                              ? "Show less"
                              : "Show more"}
                            <ChevronDown
                              className={`h-3.5 w-3.5 transition-transform ${
                                expandedNoteIds.includes(note.id)
                                  ? "rotate-180"
                                  : ""
                              }`}
                            />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                {notePendingRemovalId && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
                    <section
                      role="dialog"
                      aria-modal="true"
                      aria-labelledby="remove-note-title"
                      className="w-full max-w-sm rounded-2xl border border-(--border-color) bg-(--card-bg) p-5 shadow-xl"
                    >
                      <h2
                        id="remove-note-title"
                        className="text-lg font-bold text-(--text-primary)"
                      >
                        Remove this note?
                      </h2>
                      <p className="mt-2 text-sm text-(--text-secondary)">
                        This note will be permanently removed.
                      </p>
                      <div className="mt-5 flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setNotePendingRemovalId(null)}
                          className="rounded-xl border border-(--border-color) px-4 py-2 text-sm font-semibold text-(--text-secondary) hover:bg-(--accent-soft)"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={removePendingNote}
                          className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
                        >
                          Remove note
                        </button>
                      </div>
                    </section>
                  </div>
                )}
              </>
            )}

            {activeTab === "bookmarks" && (
              <div className="rounded-xl border border-(--border-color) bg-(--card-bg) p-4">
                {bookmarkedVideoIds.length > 0 ? (
                  <ul className="flex flex-col gap-2">
                    {TEMPORARY_VIDEO_OPTIONS.filter((video) =>
                      bookmarkedVideoIds.includes(video.id),
                    ).map((video) => (
                      <li
                        key={video.id}
                        className="flex items-center justify-between gap-3 rounded-lg border border-(--border-color) p-3"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            selectVideoAt(
                              TEMPORARY_VIDEO_OPTIONS.findIndex(
                                (option) => option.id === video.id,
                              ),
                            )
                          }
                          className="flex min-w-0 flex-1 items-center gap-2 text-left text-sm font-medium text-(--text-primary) hover:text-(--accent-color)"
                        >
                          <Bookmark className="h-4 w-4 shrink-0 fill-current text-(--accent-color)" />
                          <span className="truncate">{video.title}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setBookmarkedVideoIds((bookmarkedIds) =>
                              bookmarkedIds.filter(
                                (videoId) => videoId !== video.id,
                              ),
                            )
                          }
                          className="shrink-0 text-xs font-medium text-(--text-secondary) hover:text-red-500"
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-(--text-secondary)">
                    No bookmarks saved for this module yet.
                  </p>
                )}
              </div>
            )}

            {activeTab === "copyright" && (
              <div className="bg-(--card-bg) border border-red-500/30 rounded-xl p-4 text-xs sm:text-sm text-(--text-secondary) leading-relaxed">
                <strong className="text-(--text-primary) block mb-1">
                  Protected Educational Content
                </strong>
                This video is protected by copyright and intellectual property
                laws. Each playback is associated with your registered account
                through a personalized watermark. Recording, downloading,
                reproducing, or redistributing this content without
                authorization is strictly prohibited. Violations may result in
                account suspension and further legal action.
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Module & Lesson Sidebar */}
        <div className="w-full shrink-0 space-y-4 lg:w-80 xl:w-96">
          <CourseSidebar
            moduleData={courseModuleData}
            videos={filteredVideos}
            activeVideoId={activeVideoId}
            onSelectVideo={(video) => {
              selectVideoAt(
                TEMPORARY_VIDEO_OPTIONS.findIndex(
                  (option) => option.id === video.id,
                ),
              );
            }}
          />
        </div>
      </main>
    </div>
  );
};

export default CoursePlayerPage;
