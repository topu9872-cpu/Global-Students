'use client';

import React, { useState } from 'react';
import {
  FileText,
  Bookmark,
  Info,
  ThumbsUp,
  ThumbsDown,
  NotebookPen,
} from 'lucide-react';
import type { Lesson } from './Dashboard_Types.ts/MyClassesDetails';
import VideoPlayer, { courseModuleData } from './MyClasses.VideoPlayer';
import CourseSidebar from './MyClasses.CourseSidebar';
import OneByOneBack from '@/COMPONENTS/Shere/One_by_one_back';

export default function CoursePlayerPage() {
  const [lessons, setLessons] = useState<Lesson[]>(courseModuleData.lessons);
  const [activeLessonId, setActiveLessonId] = useState<string>('11-4');
  const [activeTab, setActiveTab] = useState<'notes' | 'bookmarks' | 'copyright'>('notes');
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [reaction, setReaction] = useState<'like' | 'dislike' | null>(null);
  const [noteContent, setNoteContent] = useState('');

  const currentIndex = lessons.findIndex((l) => l.id === activeLessonId);
  const currentLesson = lessons[currentIndex] || lessons[0];

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setActiveLessonId(lessons[currentIndex - 1].id);
    }
  };

  const handleNext = () => {
    // Mark current lesson as completed when moving next
    setLessons((prev) =>
      prev.map((item, idx) =>
        idx === currentIndex ? { ...item, completed: true } : item
      )
    );

    if (currentIndex < lessons.length - 1) {
      setActiveLessonId(lessons[currentIndex + 1].id);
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
            {currentLesson.number
              ? `${currentLesson.number}: ${currentLesson.title}`
              : currentLesson.title}
          </h1>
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

          <button
            className="p-2 rounded-lg hover:bg-(--accent-soft) text-(--text-secondary) hover:text-(--text-primary) transition-colors"
            title="Module Summary"
          >
            <FileText className="w-4 h-4" />
          </button>

          <button
            onClick={() => setIsBookmarked(!isBookmarked)}
            className={`p-2 rounded-lg hover:bg-(--accent-soft) transition-colors ${
              isBookmarked ? 'text-(--accent-color)' : 'text-(--text-secondary) hover:text-(--text-primary)'
            }`}
            title="Bookmark Lesson"
          >
            <Bookmark
              className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`}
            />
          </button>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="w-full px-4 sm:px-6 pb-10 flex flex-col lg:flex-row gap-6">
        {/* Left Column: Video + Navigation + Tabs */}
        <div className="flex-1 flex flex-col">
          <VideoPlayer watermarkEmail="topu9872@gmail.com" />

          {/* Previous / Next Buttons */}
          <div className="flex items-center justify-end gap-3 mt-4">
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
          </div>

          {/* Bottom Tabs & Feedback Bar */}
          <div className="mt-5 pt-3 flex flex-wrap items-center justify-between gap-4 border-b border-(--border-color) pb-3">
            {/* Tabs */}
            <div className="flex items-center gap-6">
              <button
                onClick={() => setActiveTab('notes')}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                  activeTab === 'notes'
                  ? 'text-(--text-primary)'
                  : 'text-(--text-secondary) hover:text-(--text-primary)'
                }`}
              >
                <NotebookPen className="w-4 h-4 text-(--accent-color)" />
                <span>Notes</span>
              </button>

              <button
                onClick={() => setActiveTab('bookmarks')}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                  activeTab === 'bookmarks'
                    ? 'text-(--text-primary)'
                    : 'text-(--text-secondary) hover:text-(--text-primary)'
                }`}
              >
                <Bookmark className="w-4 h-4" />
                <span>Bookmarks</span>
              </button>

              <button
                onClick={() => setActiveTab('copyright')}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                  activeTab === 'copyright'
                    ? 'text-(--text-primary)'
                    : 'text-(--text-secondary) hover:text-(--text-primary)'
                }`}
              >
                <Info className="w-4 h-4" />
                <span>Copyright Warning</span>
              </button>
            </div>

            {/* Right Action Icons */}
            <div className="flex items-center gap-3 text-(--text-secondary)">
              <button
                onClick={() => setIsBookmarked(!isBookmarked)}
                className={`hover:text-(--text-primary) transition-colors ${
                  isBookmarked ? 'text-(--accent-color)' : ''
                }`}
                title="Save Bookmark"
              >
                <Bookmark
                  className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`}
                />
              </button>

              <span className="h-4 w-px bg-(--border-color)" />

              <button
                onClick={() =>
                  setReaction(reaction === 'like' ? null : 'like')
                }
                className={`hover:text-(--text-primary) transition-colors ${
                  reaction === 'like' ? 'text-emerald-500' : ''
                }`}
                title="Helpful"
              >
                <ThumbsUp className="w-4 h-4" />
              </button>

              <button
                onClick={() =>
                  setReaction(reaction === 'dislike' ? null : 'dislike')
                }
                className={`hover:text-(--text-primary) transition-colors ${
                  reaction === 'dislike' ? 'text-red-400' : ''
                }`}
                title="Not Helpful"
              >
                <ThumbsDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Tab Panel Content */}
          <div className="mt-4">
            {activeTab === 'notes' && (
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

            {activeTab === 'bookmarks' && (
              <div className="bg-(--card-bg) border border-(--border-color) rounded-xl p-4 text-sm text-(--text-secondary)">
                {isBookmarked
                  ? `Bookmarked: ${currentLesson.number} - ${currentLesson.title}`
                  : 'No bookmarks saved for this module yet.'}
              </div>
            )}

            {activeTab === 'copyright' && (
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
        <CourseSidebar
          moduleData={{ ...courseModuleData, lessons }}
          activeLessonId={activeLessonId}
          onSelectLesson={(lesson) => setActiveLessonId(lesson.id)}
        />
      </main>
    </div>
  );
}