"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Target,
  Check,
  Award,
  BookOpen,
  Play,
  BookMarked,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  X,
} from "lucide-react";
import type { LearningHistoryItem } from "./Dashboard_Types.ts/LearningHours";
import Link from "next/link";

type BottomPanelsProps =
  | { panel: "goals" }
  | { panel: "history"; history: LearningHistoryItem[] };

const AnimatedPercentage = ({ value }: { value: number }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const displayValueRef = useRef(0);

  useEffect(() => {
    const startValue = displayValueRef.current;
    const duration = 1400;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let frameId = 0;

    if (prefersReducedMotion) {
      frameId = window.requestAnimationFrame(() => {
        displayValueRef.current = value;
        setDisplayValue(value);
      });
      return () => window.cancelAnimationFrame(frameId);
    }

    const startTime = window.performance.now();
    const animate = (currentTime: number) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easedProgress = 1 - (1 - progress) ** 3;
      const nextValue = Math.round(
        startValue + (value - startValue) * easedProgress,
      );
      displayValueRef.current = nextValue;
      setDisplayValue(nextValue);

      if (progress < 1) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    frameId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frameId);
  }, [value]);

  return (
    <span className="absolute text-lg font-extrabold text-(--text-primary) lg:text-sm">
      {displayValue}%
    </span>
  );
};

const BottomPanels = (props: BottomPanelsProps) => {
  const { panel } = props;
  const history = panel === "history" ? props.history : [];
  const [currentHours, setCurrentHours] = useState(14);
  const [goalHours, setGoalHours] = useState(20);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newGoalInput, setNewGoalInput] = useState("20");
  const [showAllHistory, setShowAllHistory] = useState(false);

  const percentage = Math.min(
    100,
    Math.round((currentHours / goalHours) * 100),
  );
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  const goalRingStyle: React.CSSProperties & {
    "--goal-ring-circumference": number;
    "--goal-ring-offset": number;
  } = {
    "--goal-ring-circumference": circumference,
    "--goal-ring-offset": strokeDashoffset,
  };
  const visibleHistory = showAllHistory ? history : history.slice(0, 2);

  const handleSaveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Number(newGoalInput);
    if (parsed > 0) {
      setGoalHours(parsed);
      setIsModalOpen(false);
    }
  };

  const renderTypeBadge = (type: LearningHistoryItem["type"]) => {
    switch (type) {
      case "Class":
        return (
          <span className="inline-flex items-center gap-1.5 rounded-md bg-(--accent-soft) px-2.5 py-1 text-xs font-semibold text-(--accent-color)">
            <Play className="w-3 h-3 fill-current" />
            Class
          </span>
        );
      case "Study":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-[#e6f7ef] text-[#0ea965]">
            <BookMarked className="w-3 h-3" />
            Study
          </span>
        );
      case "Practice":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-[#f1edfe] text-[#7c3aed]">
            <Play className="w-3 h-3" />
            Practice
          </span>
        );
    }
  };

  return (
    <>
      <div className="h-full">
        {panel === "goals" && (
          <div className="flex h-full flex-col justify-between rounded-2xl border border-(--border-color) bg-(--card-bg) p-4 shadow-xs sm:p-5 lg:p-3">
            <div className="mb-4 flex items-center justify-between lg:mb-1">
              <div className="flex items-center gap-2">
                <Target className="h-5 w-5 text-(--accent-color)" />
                <h2 className="text-base font-bold text-(--text-primary)">
                  Learning Goals
                </h2>
              </div>
              <Link
                href={"/learning-plan"}
                className="inline-flex items-center gap-1 text-xs font-semibold text-(--accent-color) hover:underline"
              >
                View All <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Progress Ring + Weekly Goal Info */}
            <div className="my-2 flex items-center gap-4 lg:my-1">
              <div className="relative flex h-24 w-24 shrink-0 items-center justify-center lg:h-16 lg:w-16">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 104 104">
                  <circle
                    key={goalHours}
                    cx="52"
                    cy="52"
                    r={radius}
                    fill="transparent"
                    stroke="var(--accent-soft)"
                    strokeWidth="9"
                  />
                  <circle
                    key={percentage}
                    cx="52"
                    cy="52"
                    r={radius}
                    fill="transparent"
                    stroke="var(--accent-color)"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    style={goalRingStyle}
                    className="learning-goal-ring"
                  />
                </svg>
                <AnimatedPercentage value={percentage} />
              </div>

              <div>
                <p className="text-xs font-medium text-(--text-secondary)">
                  Weekly Goal
                </p>
                <div className="flex items-center gap-2.5 mt-1 flex-wrap">
                  <span className="text-xl font-extrabold text-(--text-primary) lg:text-base">
                    {currentHours}h / {goalHours}h
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#d1fae5] text-[#059669]">
                    On Track <Check className="w-3 h-3" strokeWidth={3} />
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-(--text-secondary)">
                  You&apos;re doing great! Keep going.
                </p>
              </div>
            </div>

            {/* Set New Goal Button */}
            <button
              onClick={() => {
                setNewGoalInput(String(goalHours));
                setIsModalOpen(true);
              }}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-(--border-color) bg-(--accent-soft) px-4 py-2 text-xs font-semibold text-(--accent-color) transition-colors hover:border-(--accent-color) sm:text-sm lg:mt-2 lg:py-1.5"
            >
              <Award className="w-4 h-4" />
              Set New Goal
            </button>
          </div>
        )}

        {panel === "history" && (
          <div className="flex h-full flex-col rounded-2xl border border-(--border-color) bg-(--card-bg) p-4 shadow-xs sm:p-5 lg:p-3">
            <div className="mb-4 flex items-center justify-between lg:mb-2">
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-(--accent-color)" />
                <h2 className="text-base font-bold text-(--text-primary)">
                  Learning History
                </h2>
              </div>
              {history.length > 2 && (
                <button
                  type="button"
                  aria-expanded={showAllHistory}
                  aria-controls="learning-history-rows"
                  onClick={() => setShowAllHistory((isExpanded) => !isExpanded)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-(--accent-color) hover:underline"
                >
                  {showAllHistory
                    ? "Show Less"
                    : `View All (${history.length})`}
                  {showAllHistory ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-(--border-color) text-xs font-semibold text-(--text-secondary)">
                    <th className="pb-3 pr-4 lg:pb-1">Date</th>
                    <th className="pb-3 pr-4 lg:pb-1">Course</th>
                    <th className="pb-3 pr-4 lg:pb-1">Duration</th>
                    <th className="pb-3 lg:pb-1">Type</th>
                  </tr>
                </thead>
                <tbody
                  id="learning-history-rows"
                  className="divide-y divide-(--border-color) text-xs sm:text-sm lg:text-xs"
                >
                  {visibleHistory.map((item) => (
                    <tr
                      key={item.id}
                      className="transition-colors hover:bg-(--accent-soft)"
                    >
                      <td className="whitespace-nowrap py-2 pr-3 font-medium text-(--text-secondary) lg:py-1">
                        {item.date}
                      </td>
                      <td className="whitespace-nowrap py-2 pr-3 font-semibold text-(--text-primary) lg:py-1">
                        {item.course}
                      </td>
                      <td className="whitespace-nowrap py-2 pr-3 font-medium text-(--text-secondary) lg:py-1">
                        {item.duration}
                      </td>
                      <td className="whitespace-nowrap py-2 lg:py-1">
                        {renderTypeBadge(item.type)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Interactive Modal for Setting a New Weekly Goal */}
      {panel === "goals" && isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-2xl border border-(--border-color) bg-(--card-bg) p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-(--text-primary)">
                Set Weekly Learning Goal
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-(--text-secondary) hover:text-(--text-primary)"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveGoal} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-(--text-secondary)">
                  Target Hours per Week
                </label>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={newGoalInput}
                  onChange={(e) => setNewGoalInput(e.target.value)}
                  className="w-full rounded-xl border border-(--border-color) bg-(--page-bg) px-3.5 py-2 text-sm text-(--text-primary) focus:border-(--accent-color) focus:outline-none"
                  required
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-xl px-4 py-2 text-xs font-semibold text-(--text-secondary) hover:bg-(--accent-soft)"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-(--accent-color) px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                >
                  Save Goal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default BottomPanels;
