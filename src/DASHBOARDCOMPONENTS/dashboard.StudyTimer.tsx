"use client";

import { useEffect, useState } from "react";
import { Clock, Pause, Play, RotateCcw } from "lucide-react";
import type { StoredStudyTimer } from "./Dashboard_Types.ts/MainDashbord";

const durationOptions = [25, 45, 60, 90];
const storageKey = "dashboard-study-timer";

const isStoredStudyTimer = (value: unknown): value is StoredStudyTimer => {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const timer = value as Record<string, unknown>;
  return (
    typeof timer.durationMinutes === "number" &&
    durationOptions.includes(timer.durationMinutes) &&
    typeof timer.remainingSeconds === "number" &&
    Number.isInteger(timer.remainingSeconds) &&
    timer.remainingSeconds >= 0 &&
    (timer.endTime === null ||
      (typeof timer.endTime === "number" && Number.isFinite(timer.endTime)))
  );
};

const saveStudyTimer = (timer: StoredStudyTimer) => {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(timer));
  } catch (error) {
    console.error("Unable to save study timer state.", error);
  }
};

const formatTime = (totalSeconds: number) => {
  const minutes = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");

  return `${minutes}:${seconds}`;
};

const StudyTimer = () => {
  const [durationMinutes, setDurationMinutes] = useState(25);
  const [remainingSeconds, setRemainingSeconds] = useState(25 * 60);
  const [endTime, setEndTime] = useState<number | null>(null);
  const isRunning = endTime !== null;
  const isComplete = remainingSeconds === 0;

  useEffect(() => {
    try {
      const savedTimer = window.localStorage.getItem(storageKey);
      if (savedTimer) {
        const parsedTimer: unknown = JSON.parse(savedTimer);
        if (!isStoredStudyTimer(parsedTimer)) {
          throw new Error("Saved study timer data is invalid.");
        }

        const restoredRemaining =
          parsedTimer.endTime === null
            ? parsedTimer.remainingSeconds
            : Math.max(
                0,
                Math.ceil((parsedTimer.endTime - Date.now()) / 1000),
              );
        const restoredEndTime =
          restoredRemaining > 0 ? parsedTimer.endTime : null;

        setDurationMinutes(parsedTimer.durationMinutes);
        setRemainingSeconds(restoredRemaining);
        setEndTime(restoredEndTime);
        if (restoredEndTime === null && parsedTimer.endTime !== null) {
          saveStudyTimer({
            durationMinutes: parsedTimer.durationMinutes,
            remainingSeconds: restoredRemaining,
            endTime: null,
          });
        }
      }
    } catch (error) {
      console.error("Unable to restore study timer state.", error);
    }
  }, []);

  useEffect(() => {
    if (endTime === null) {
      return;
    }

    const updateRemainingTime = () => {
      const nextRemaining = Math.max(
        0,
        Math.ceil((endTime - Date.now()) / 1000),
      );

      setRemainingSeconds(nextRemaining);
      if (nextRemaining === 0) {
        setEndTime(null);
        saveStudyTimer({
          durationMinutes,
          remainingSeconds: 0,
          endTime: null,
        });
      }
    };

    updateRemainingTime();
    const intervalId = window.setInterval(updateRemainingTime, 1000);
    return () => window.clearInterval(intervalId);
  }, [durationMinutes, endTime]);

  const selectDuration = (minutes: number) => {
    setDurationMinutes(minutes);
    setRemainingSeconds(minutes * 60);
    setEndTime(null);
    saveStudyTimer({
      durationMinutes: minutes,
      remainingSeconds: minutes * 60,
      endTime: null,
    });
  };

  const startTimer = () => {
    if (remainingSeconds > 0) {
      const nextEndTime = Date.now() + remainingSeconds * 1000;
      setEndTime(nextEndTime);
      saveStudyTimer({
        durationMinutes,
        remainingSeconds,
        endTime: nextEndTime,
      });
    }
  };

  const pauseTimer = () => {
    if (endTime === null) {
      return;
    }

    const pausedRemaining = Math.max(
      0,
      Math.ceil((endTime - Date.now()) / 1000),
    );
    setRemainingSeconds(pausedRemaining);
    setEndTime(null);
    saveStudyTimer({
      durationMinutes,
      remainingSeconds: pausedRemaining,
      endTime: null,
    });
  };

  const resetTimer = () => {
    setEndTime(null);
    setRemainingSeconds(durationMinutes * 60);
    saveStudyTimer({
      durationMinutes,
      remainingSeconds: durationMinutes * 60,
      endTime: null,
    });
  };

  return (
    <section className="flex min-w-0 flex-col gap-3 rounded-2xl border border-(--border-color) bg-(--card-bg) p-4 shadow-2xs">
      <div className="flex items-center gap-2">
        <Clock className="h-4 w-4 shrink-0 text-(--accent-color)" />
        <h3 className="text-sm font-bold text-(--text-primary)">Study Timer</h3>
      </div>

      <div className="flex items-center justify-between gap-2">
        <span
          role="timer"
          aria-label={`${Math.floor(remainingSeconds / 60)} minutes and ${
            remainingSeconds % 60
          } seconds remaining`}
          className="min-w-0 font-mono text-2xl font-bold tabular-nums text-(--text-primary)"
        >
          {formatTime(remainingSeconds)}
        </span>
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={isRunning ? pauseTimer : startTimer}
            disabled={!isRunning && isComplete}
            aria-label={isRunning ? "Pause timer" : "Start timer"}
            className="rounded-full bg-(--accent-color) p-2 text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isRunning ? (
              <Pause className="h-4 w-4" />
            ) : (
              <Play className="h-4 w-4" />
            )}
          </button>
          <button
            type="button"
            onClick={resetTimer}
            aria-label="Reset timer"
            className="rounded-full border border-(--border-color) p-2 text-(--text-secondary) transition-colors hover:bg-(--accent-soft)"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div>
        <p className="mb-1.5 text-[11px] font-medium text-(--text-secondary)">
          Duration
        </p>
        <div className="grid grid-cols-4 gap-1.5">
          {durationOptions.map((minutes) => (
            <button
              key={minutes}
              type="button"
              aria-pressed={durationMinutes === minutes}
              disabled={isRunning}
              onClick={() => selectDuration(minutes)}
              className={`rounded-full border px-1.5 py-1.5 text-[11px] font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                durationMinutes === minutes
                  ? "border-(--accent-color) bg-(--accent-soft) text-(--accent-color)"
                  : "border-(--border-color) text-(--text-secondary) hover:bg-(--accent-soft)"
              }`}
            >
              {minutes}m
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {isComplete ? "Study timer complete." : ""}
      </p>
    </section>
  );
};

export default StudyTimer;
