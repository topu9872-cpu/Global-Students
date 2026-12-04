"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import {
  CalendarSession,
  TodaySession,
  LearningGoal,
  TaskItem,
} from "@/DASHBOARDCOMPONENTS/Dashboard_Types.ts/Plan";

export const TIME_SLOTS = [
  "8:00 AM",
  "10:00 AM",
  "12:00 PM",
  "2:00 PM",
  "4:00 PM",
  "6:00 PM",
];

export const INITIAL_CALENDAR_SESSIONS: CalendarSession[] = [
  {
    id: "cal-1",
    title: "Mathematics",
    timeRange: "8:00 - 10:00 AM",
    dayIndex: 0,
    startSlotIndex: 0,
    spanSlots: 1,
    color: "blue",
  },
  {
    id: "cal-2",
    title: "Research & Study",
    timeRange: "4:00 - 5:30 PM",
    dayIndex: 0,
    startSlotIndex: 4,
    spanSlots: 1,
    color: "purple",
  },
  {
    id: "cal-3",
    title: "Physics",
    timeRange: "10:00 - 12:00 PM",
    dayIndex: 1,
    startSlotIndex: 1,
    spanSlots: 1,
    color: "green",
  },
  {
    id: "cal-4",
    title: "English Communication",
    timeRange: "10:00 - 11:00 AM",
    dayIndex: 2,
    startSlotIndex: 1,
    spanSlots: 1,
    color: "purple",
  },
  {
    id: "cal-5",
    title: "Web Development",
    timeRange: "4:00 - 6:00 PM",
    dayIndex: 3,
    startSlotIndex: 4,
    spanSlots: 1,
    color: "green",
  },
  {
    id: "cal-6",
    title: "Programming Fundamentals",
    timeRange: "8:00 - 11:00 AM",
    dayIndex: 4,
    startSlotIndex: 0,
    spanSlots: 1,
    color: "green",
  },
  {
    id: "cal-7",
    title: "Data Structures",
    timeRange: "10:00 AM - 12:00 PM",
    dayIndex: 5,
    startSlotIndex: 1,
    spanSlots: 1,
    color: "orange",
  },
];

export const INITIAL_TODAY_SCHEDULE: TodaySession[] = [
  {
    id: "tod-1",
    time: "8:00 - 10:00 AM",
    subject: "Mathematics",
    topic: "Calculus Basics",
    status: "completed",
    dotColor: "#4B8B6F",
  },
  {
    id: "tod-2",
    time: "11:00 AM - 1:00 PM",
    subject: "English Communication",
    topic: "Speaking Practice",
    status: "in-progress",
    dotColor: "#4A77B5",
  },
  {
    id: "tod-3",
    time: "4:00 - 5:30 PM",
    subject: "Research & Study",
    topic: "Project Research",
    status: "upcoming",
    dotColor: "#8B6BC7",
  },
];

export const INITIAL_GOALS: LearningGoal[] = [
  {
    id: "goal-1",
    title: "Complete JavaScript Advanced Course",
    targetDate: "Dec 31, 2025",
    progress: 75,
    color: "#4B8B6F",
    trackColor: "#E4EFEA",
  },
  {
    id: "goal-2",
    title: "Improve English Communication",
    targetDate: "Dec 31, 2025",
    progress: 55,
    color: "#8B6BC7",
    trackColor: "#EFEAF8",
  },
  {
    id: "goal-3",
    title: "Finish Mathematics Module",
    targetDate: "Dec 31, 2025",
    progress: 40,
    color: "#E09256",
    trackColor: "#FBF0E6",
  },
];

export const INITIAL_TASKS: TaskItem[] = [
  {
    id: "task-1",
    title: "Complete Mathematics Assignment",
    subject: "Mathematics",
    dueDate: "Nov 18, 2025",
    priority: "High",
    completed: false,
  },
  {
    id: "task-2",
    title: "Review Physics Chapter 04",
    subject: "Physics",
    dueDate: "Nov 19, 2025",
    priority: "Medium",
    completed: false,
  },
  {
    id: "task-3",
    title: "Submit English Writing Task",
    subject: "English Communication",
    dueDate: "Nov 20, 2025",
    priority: "Low",
    completed: false,
  },
];

interface CircularProgressProps {
  percentage: number;
  color: string;
  trackColor: string;
  size?: number;
  strokeWidth?: number;
}

export default function CircularProgress({
  percentage,
  color,
  trackColor,
  size = 52,
  strokeWidth = 5,
}: CircularProgressProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  const [displayPercentage, setDisplayPercentage] = useState(0);
  const displayPercentageRef = useRef(0);
  const goalRingStyle: CSSProperties & {
    "--goal-ring-circumference": number;
    "--goal-ring-offset": number;
  } = {
    "--goal-ring-circumference": circumference,
    "--goal-ring-offset": strokeDashoffset,
  };

  useEffect(() => {
    const startPercentage = displayPercentageRef.current;
    const duration = 1400;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let frameId = 0;

    if (prefersReducedMotion) {
      frameId = window.requestAnimationFrame(() => {
        displayPercentageRef.current = percentage;
        setDisplayPercentage(percentage);
      });
      return () => window.cancelAnimationFrame(frameId);
    }

    const startTime = window.performance.now();
    const animate = (currentTime: number) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easedProgress = 1 - (1 - progress) ** 3;
      const currentPercentage = Math.round(
        startPercentage + (percentage - startPercentage) * easedProgress,
      );
      displayPercentageRef.current = currentPercentage;
      setDisplayPercentage(currentPercentage);

      if (progress < 1) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    frameId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frameId);
  }, [percentage]);

  return (
    <div
      className="relative flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={goalRingStyle}
          className="learning-goal-ring"
        />
      </svg>
      <span className="absolute text-xs font-bold text-(--text-primary)">
        {displayPercentage}%
      </span>
    </div>
  );
}
