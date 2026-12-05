"use client";

import { useEffect, useState } from "react";
import {
  Bell,
  CheckCircle2,
  Clock3,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
} from "lucide-react";
import type { FocusTimerProps } from "./Dashboard_Types.ts/FocusTimer";
import { useFocusTimer } from "./FocusTimer.Store";
import FocusTimerSettings, { MODE_LABELS } from "./FocusTimer.Settings";
import {
  FocusTimerBreakdown,
  FocusTimerSummary,
  formatStudyTime,
} from "./FocusTimer.Stats";

const formatClock = (totalSeconds: number) => {
  const minutes = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
};

const getLocalDateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;

const useLocalTodayKey = () => {
  const [todayKey, setTodayKey] = useState(() =>
    getLocalDateKey(new Date()),
  );

  useEffect(() => {
    let timeout: number;
    const updateAtMidnight = () => {
      const now = new Date();
      const midnight = new Date(now);
      midnight.setHours(24, 0, 0, 0);
      timeout = window.setTimeout(() => {
        setTodayKey(getLocalDateKey(new Date()));
        updateAtMidnight();
      }, midnight.getTime() - now.getTime() + 50);
    };

    updateAtMidnight();
    return () => window.clearTimeout(timeout);
  }, []);

  return todayKey;
};

const NotificationButton = ({
  compact,
  enabled,
  onClick,
}: {
  compact: boolean;
  enabled: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    aria-label={compact ? "Enable focus timer notifications" : undefined}
    aria-pressed={enabled}
    onClick={onClick}
    className={
      compact
        ? "rounded-lg border border-(--border-color) p-2 text-(--text-secondary) transition hover:bg-(--page-bg)"
        : "inline-flex min-h-9 items-center gap-2 rounded-lg border border-(--border-color) px-3 text-xs font-semibold text-(--text-secondary) transition hover:bg-(--page-bg)"
    }
  >
    {enabled ? (
      <CheckCircle2 className="h-4 w-4 text-(--accent-color)" />
    ) : (
      <Bell className="h-4 w-4" />
    )}
    {!compact && (enabled ? "Notifications on" : "Enable notifications")}
  </button>
);

const FocusTimer = ({
  variant = "full",
  embedded = false,
  taskContext,
}: FocusTimerProps) => {
  const {
    snapshot,
    stats,
    start,
    pause,
    reset,
    skip,
    selectMode,
    setFocusDuration,
    setBreakDuration,
    bindTask,
    enableNotifications,
  } = useFocusTimer();
  const isCompact = variant === "compact";
  const activeTask = taskContext ?? snapshot.task;
  const taskId = taskContext?.taskId;
  const taskSubject = taskContext?.subject;
  const taskTopic = taskContext?.topic;
  const isRunning = snapshot.status === "running";
  const isPaused = snapshot.status === "paused";
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const progress =
    snapshot.durationSeconds > 0
      ? 1 - snapshot.remainingSeconds / snapshot.durationSeconds
      : 0;
  const progressOffset = circumference * (1 - progress);
  const sessionNumber =
    snapshot.mode === "focus"
      ? Math.min(snapshot.focusSessionsInCycle + 1, 4)
      : Math.max(snapshot.focusSessionsInCycle, 1);
  const todayKey = useLocalTodayKey();
  useEffect(() => {
    if (taskId && taskSubject) {
      bindTask({ taskId, subject: taskSubject, topic: taskTopic });
    }
  }, [bindTask, taskId, taskSubject, taskTopic]);

  return (
    <section
      aria-label="Smart focus timer"
      className={`min-w-0 text-(--text-primary) ${
        embedded
          ? "space-y-5"
          : `rounded-2xl border border-(--border-color) bg-(--card-bg) ${
              isCompact ? "p-4" : "space-y-5 p-5 sm:p-6"
            }`
      }`}
    >
      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Clock3 className="h-5 w-5 shrink-0 text-(--accent-color)" />
            <h2 className="text-base font-bold">Smart Focus Timer</h2>
          </div>
          <p className="mt-1 truncate text-sm text-(--text-secondary)">
            {activeTask
              ? `${activeTask.subject}${activeTask.topic ? ` · ${activeTask.topic}` : ""}`
              : "Independent study"}
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-(--accent-soft) px-2.5 py-1 text-[length:var(--font-size-11)] font-semibold text-(--accent-color)">
          {snapshot.hydrated ? MODE_LABELS[snapshot.mode] : "Loading"}
        </span>
      </header>

      <div
        className={`grid items-center gap-5 ${
          isCompact ? "grid-cols-1" : "sm:grid-cols-[auto_1fr]"
        }`}
      >
        <div
          className={`relative shrink-0 ${
            isCompact
              ? "mx-auto h-40 w-40"
              : "mx-auto h-36 w-36 sm:mx-0 sm:h-40 sm:w-40"
          }`}
        >
          <svg
            viewBox="0 0 120 120"
            className="h-full w-full -rotate-90"
            role="img"
            aria-label={`${Math.round(progress * 100)} percent of this timer session completed`}
          >
            <circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke="var(--border-color)"
              strokeWidth="7"
            />
            <circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke="var(--accent-color)"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={progressOffset}
              className="transition-[stroke-dashoffset] duration-500"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span
              role="timer"
              aria-label={`${Math.floor(snapshot.remainingSeconds / 60)} minutes and ${
                snapshot.remainingSeconds % 60
              } seconds remaining`}
              className={`font-mono font-bold tabular-nums ${
                isCompact ? "text-3xl" : "text-2xl sm:text-3xl"
              }`}
            >
              {snapshot.hydrated
                ? formatClock(snapshot.remainingSeconds)
                : "--:--"}
            </span>
            <span
              className={`mt-1 font-medium text-(--text-secondary) ${
                isCompact ? "text-xs" : "text-[length:var(--font-size-10)]"
              }`}
            >
              Session {sessionNumber} of 4
            </span>
          </div>
        </div>

        <FocusTimerSummary stats={stats} todayKey={todayKey} />
      </div>

      <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={!snapshot.hydrated}
            onClick={isRunning ? pause : start}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-(--accent-color) px-4 text-sm font-semibold text-white transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isRunning ? (
              <>
                <Pause className="h-4 w-4" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                {isPaused
                  ? "Resume"
                  : snapshot.mode === "focus"
                    ? "Start"
                    : `Start ${MODE_LABELS[snapshot.mode]}`}
              </>
            )}
          </button>
          <button
            type="button"
            title="Reset to the selected duration"
            disabled={!snapshot.hydrated}
            onClick={reset}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-(--border-color) px-3 text-sm font-semibold text-(--text-primary) transition hover:bg-(--page-bg) disabled:opacity-50"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </button>
          <button
            type="button"
            disabled={!snapshot.hydrated || snapshot.status === "idle"}
            onClick={skip}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-(--border-color) px-3 text-sm font-semibold text-(--text-primary) transition hover:bg-(--page-bg) disabled:cursor-not-allowed disabled:opacity-50"
          >
            <SkipForward className="h-4 w-4" />
            Skip
          </button>
      </div>

      <FocusTimerSettings
        snapshot={snapshot}
        selectMode={selectMode}
        setFocusDuration={setFocusDuration}
        setBreakDuration={setBreakDuration}
      />

      <div
        className={`flex flex-wrap items-center justify-between ${
          isCompact
            ? "gap-2"
            : "gap-3 border-t border-(--border-color) pt-4"
        }`}
      >
        {isCompact ? (
          <span className="text-xs text-(--text-secondary)">
            {snapshot.message ||
              `Focus today: ${formatStudyTime(stats.dailyFocusSeconds[todayKey] ?? 0)}`}
          </span>
        ) : (
          <p
            className="text-xs text-(--text-secondary)"
            role="status"
            aria-live="polite"
          >
            {snapshot.message ||
              (isRunning
                ? "Stay focused. Your time is tracked only while the timer is running."
                : "Use the timer when it helps; your learning task stays active either way.")}
          </p>
        )}
        <NotificationButton
          compact={isCompact}
          enabled={snapshot.preferences.notificationsEnabled}
          onClick={enableNotifications}
        />
      </div>

      {!isCompact && <FocusTimerBreakdown stats={stats} />}
    </section>
  );
};

export default FocusTimer;
