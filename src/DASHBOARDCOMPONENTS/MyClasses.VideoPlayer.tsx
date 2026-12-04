"use client";

import { useState } from "react";
import type { ModuleData } from "./Dashboard_Types.ts/MyClassesDetails";

export const courseModuleData: ModuleData = {
  id: "mod-11",
  missionTitle: "Mission 03 : BECOME A DATABASE ENGINEER",
  missionProgress: "1/11",
  missionDuration: "1 h 28 m",
  moduleNumber: 11,
  moduleTitle: "Module 11: Database Fundamentals, Keys & ER Diagrams",
  moduleDuration: "1 h 28 m",
  deadline: "1d : 3h",
  lessons: [
    {
      id: "text-11",
      number: "",
      title: "Text Instructions : Module 11",
      type: "text",
      completed: true,
    },
    {
      id: "11-1",
      number: "11-1",
      title: "Database: Data vs Information",
      duration: "5 min",
      type: "video",
      completed: true,
    },
    {
      id: "11-2",
      number: "11-2",
      title: "Why File Systems Fail",
      duration: "9 min",
      type: "video",
      completed: true,
    },
    {
      id: "11-3",
      number: "11-3",
      title: "Types of Database Models",
      duration: "7 min",
      type: "video",
      completed: true,
    },
    {
      id: "11-4",
      number: "11-4",
      title: "The Anatomy Of A Table (Relation)",
      duration: "6 min",
      type: "video",
      completed: false,
      isCurrent: true,
    },
    {
      id: "11-5",
      number: "11-5",
      title: "Primary Keys & Foreign Keys Explained",
      duration: "11 min",
      type: "video",
      completed: false,
    },
    {
      id: "11-6",
      number: "11-6",
      title: "Candidate, Composite & Super Keys",
      duration: "8 min",
      type: "video",
      completed: false,
    },
    {
      id: "11-7",
      number: "11-7",
      title: "Introduction to ER Diagrams",
      duration: "10 min",
      type: "video",
      completed: false,
    },
    {
      id: "11-8",
      number: "11-8",
      title: "Cardinality: One-to-One, One-to-Many, Many-to-Many",
      duration: "12 min",
      type: "video",
      completed: false,
    },
    {
      id: "11-9",
      number: "11-9",
      title: "Database Normalization (1NF, 2NF, 3NF)",
      duration: "14 min",
      type: "video",
      completed: false,
    },
    {
      id: "11-10",
      number: "11-10",
      title: "Module 11 Summary & Quiz Prep",
      duration: "6 min",
      type: "video",
      completed: false,
    },
  ],
};

import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  RotateCcw,
  RotateCw,
  Repeat,
  PictureInPicture2,
  RectangleHorizontal,
  Maximize,
  MoreVertical,
} from "lucide-react";

interface VideoPlayerProps {
  watermarkEmail?: string;
  totalDurationSeconds?: number;
}

export default function VideoPlayer({
  watermarkEmail = "topu9872@gmail.com",
  totalDurationSeconds = 371, // 6:11
}: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(1);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [isLooping, setIsLooping] = useState(false);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const progressPercentage = (currentTime / totalDurationSeconds) * 100;

  return (
    <div className="relative w-full aspect-video bg-black rounded-md overflow-hidden border border-(--border-color) select-none flex flex-col justify-between group">
      {/* Main Video Canvas */}
      <div
        onClick={() => setIsPlaying(!isPlaying)}
        className="relative flex-1 w-full h-full flex items-center justify-center cursor-pointer"
      >
        {/* Dynamic Watermark */}
        <span className="absolute top-[22%] right-6 text-[#d62828] text-xs sm:text-sm font-medium tracking-wide opacity-90 pointer-events-none">
          {watermarkEmail}
        </span>

        {/* Subtle Center Play Indicator when paused */}
        {!isPlaying && (
          <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <Play className="w-7 h-7 text-white fill-white ml-1" />
          </div>
        )}
      </div>

      {/* Bottom Controls Container */}
      <div className="w-full px-4 pb-3 pt-6 bg-linear-to-t from-black/95 via-black/70 to-transparent">
        {/* Progress Scrubber Bar */}
        <div className="relative w-full h-1.5 bg-white/30 rounded-full mb-3 flex items-center cursor-pointer">
          <div
            className="h-full bg-(--accent-color) rounded-full"
            style={{ width: `${progressPercentage}%` }}
          />
          <input
            type="range"
            min={0}
            max={totalDurationSeconds}
            value={currentTime}
            onChange={(e) => setCurrentTime(Number(e.target.value))}
            aria-label="Seek video"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          {/* Scrubber Thumb */}
          <div
            className="w-3.5 h-3.5 bg-white rounded-full shadow-md pointer-events-none absolute -ml-1.5"
            style={{ left: `${progressPercentage}%` }}
          />
        </div>

        {/* Control Icons Row */}
        <div className="flex items-center justify-between text-white">
          {/* Left Controls */}
          <div className="flex items-center gap-3.5">
            <button
              onClick={() => setCurrentTime(0)}
              className="hover:text-(--accent-color) transition-colors"
              title="Previous"
            >
              <SkipBack className="w-4 h-4 fill-current" />
            </button>

            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="hover:text-(--accent-color) transition-colors"
              title={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current" />
              )}
            </button>

            <button
              onClick={() => setCurrentTime(totalDurationSeconds)}
              className="hover:text-(--accent-color) transition-colors"
              title="Next"
            >
              <SkipForward className="w-4 h-4 fill-current" />
            </button>

            {/* Volume Control */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="hover:text-(--accent-color) transition-colors"
                title={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>

              <div className="relative w-16 sm:w-20 h-1 bg-white/30 rounded-full hidden sm:flex items-center">
                <div
                  className="h-full bg-white rounded-full"
                  style={{ width: `${isMuted ? 0 : volume}%` }}
                />
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={isMuted ? 0 : volume}
                  onChange={(e) => {
                    setVolume(Number(e.target.value));
                    setIsMuted(false);
                  }}
                  aria-label="Volume"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div
                  className="w-3 h-3 bg-white rounded-full absolute -ml-1.5 pointer-events-none"
                  style={{ left: `${isMuted ? 0 : volume}%` }}
                />
              </div>
            </div>

            {/* Timestamp */}
            <span className="text-xs font-medium text-gray-200 tracking-wide ml-1">
              {formatTime(currentTime)} / {formatTime(totalDurationSeconds)}
            </span>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-3.5 text-gray-200">
            <button
              onClick={() => setCurrentTime((prev) => Math.max(0, prev - 10))}
              className="hover:text-white transition-colors relative flex items-center justify-center"
              title="Rewind 10s"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="text-[8px] font-bold absolute mt-0.5">10</span>
            </button>

            <button
              onClick={() =>
                setCurrentTime((prev) =>
                  Math.min(totalDurationSeconds, prev + 10),
                )
              }
              className="hover:text-white transition-colors relative flex items-center justify-center"
              title="Forward 10s"
            >
              <RotateCw className="w-4 h-4" />
              <span className="text-[8px] font-bold absolute mt-0.5">10</span>
            </button>

            <button
              onClick={() => setIsLooping(!isLooping)}
              className={`transition-colors ${
                isLooping ? "text-(--accent-color)" : "hover:text-white"
              }`}
              title="Loop"
            >
              <Repeat className="w-4 h-4" />
            </button>

            <button
              className="hover:text-white transition-colors hidden sm:block"
              title="Picture in Picture"
            >
              <PictureInPicture2 className="w-4 h-4" />
            </button>

            <button
              className="hover:text-white transition-colors hidden sm:block"
              title="Theater Mode"
            >
              <RectangleHorizontal className="w-4 h-4" />
            </button>

            <button
              className="hover:text-white transition-colors"
              title="Fullscreen"
            >
              <Maximize className="w-4 h-4" />
            </button>

            <button
              className="hover:text-white transition-colors"
              title="More options"
            >
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
