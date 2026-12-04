"use client";

import { useMemo, useSyncExternalStore } from "react";
import type {
  FocusDurationChoice,
  FocusTimerMode,
  FocusTimerPreferences,
  FocusTimerSnapshot,
  FocusTimerTask,
} from "./Dashboard_Types.ts/FocusTimer";
import {
  DEFAULT_SNAPSHOT,
  RUNTIME_LOCK_KEY,
  STORAGE_KEY,
  isFiniteNumber,
  isRecord,
  makeDefaultSnapshot,
  normalizeSnapshot,
  persistSnapshot,
  restoreFocusTimerSnapshot,
} from "./FocusTimer.Store.Persistence";
import {
  getStatsWithCurrentSegment,
  modeDurationSeconds,
  recordElapsedSegment,
} from "./FocusTimer.Store.Tracking";

const RUNTIME_LEASE_MS = 5000;
const MAX_TRANSITIONS_PER_TICK = 1000;

const listeners = new Set<() => void>();
let timerSnapshot = makeDefaultSnapshot();
let initialized = false;
let runtimeUsers = 0;
let runtimeInterval: number | null = null;
let runtimeOwnerId = "";
let storageListener: ((event: StorageEvent) => void) | null = null;
let visibilityListener: (() => void) | null = null;

const notifyListeners = () => {
  listeners.forEach((listener) => listener());
};

const publishSnapshot = (snapshot: FocusTimerSnapshot, persist = true) => {
  timerSnapshot = { ...snapshot, hydrated: true };
  if (persist) persistSnapshot(timerSnapshot);
  notifyListeners();
};

const initializeStore = () => {
  if (initialized || typeof window === "undefined") return;
  initialized = true;

  try {
    timerSnapshot = restoreFocusTimerSnapshot();
  } catch (error) {
    console.error("Unable to restore focus timer state.", error);
    timerSnapshot = { ...makeDefaultSnapshot(), hydrated: true };
  }

  notifyListeners();
};

const acquireRuntimeLease = (now: number) => {
  if (typeof window === "undefined") return false;

  try {
    const raw = window.localStorage.getItem(RUNTIME_LOCK_KEY);
    if (raw) {
      const current: unknown = JSON.parse(raw);
      if (
        isRecord(current) &&
        typeof current.owner === "string" &&
        current.owner !== runtimeOwnerId &&
        isFiniteNumber(current.expiresAt) &&
        current.expiresAt > now
      ) {
        return false;
      }
    }

    window.localStorage.setItem(
      RUNTIME_LOCK_KEY,
      JSON.stringify({
        owner: runtimeOwnerId,
        expiresAt: now + RUNTIME_LEASE_MS,
      }),
    );
    const verified: unknown = JSON.parse(
      window.localStorage.getItem(RUNTIME_LOCK_KEY) ?? "null",
    );
    return isRecord(verified) && verified.owner === runtimeOwnerId;
  } catch (error) {
    console.error("Unable to coordinate the focus timer across tabs.", error);
    return true;
  }
};

const notifySessionComplete = (
  completedMode: FocusTimerMode,
  nextMode: FocusTimerMode,
  preferences: FocusTimerPreferences,
) => {
  if (
    !preferences.notificationsEnabled ||
    typeof window === "undefined" ||
    !("Notification" in window) ||
    Notification.permission !== "granted"
  ) {
    return;
  }

  const title =
    completedMode === "focus" ? "Focus session complete" : "Break complete";
  const body =
    completedMode === "focus"
      ? nextMode === "long-break"
        ? "You completed four focus sessions. Your long break is ready."
        : "Great work. Your short break is ready."
      : "Your break is over. Start your next focus session when you’re ready.";

  try {
    new Notification(title, { body, tag: "global-students-focus-timer" });
  } catch (error) {
    console.error("Unable to show focus timer notification.", error);
  }
};

const createModeSnapshot = (
  snapshot: FocusTimerSnapshot,
  mode: FocusTimerMode,
  startedAt: number | null,
  message: string,
  focusSessionsInCycle = snapshot.focusSessionsInCycle,
): FocusTimerSnapshot => {
  const durationSeconds = modeDurationSeconds(mode, snapshot.preferences);
  return {
    ...snapshot,
    mode,
    status: startedAt === null ? "idle" : "running",
    durationSeconds,
    remainingSeconds: durationSeconds,
    endTime: startedAt === null ? null : startedAt + durationSeconds * 1000,
    segmentStartedAt: startedAt,
    focusSessionsInCycle,
    message,
  };
};

const setNextMode = (
  snapshot: FocusTimerSnapshot,
  completedAt: number,
) => {
  const completedFocus = snapshot.mode === "focus";
  const focusSessionsInCycle = completedFocus
    ? Math.min(4, snapshot.focusSessionsInCycle + 1)
    : snapshot.mode === "long-break"
      ? 0
      : snapshot.focusSessionsInCycle;
  const totals = completedFocus
    ? {
        ...snapshot.totals,
        completedFocusSessions: snapshot.totals.completedFocusSessions + 1,
      }
    : snapshot.totals;
  const nextMode = completedFocus
    ? focusSessionsInCycle === 4
      ? "long-break"
      : "short-break"
    : "focus";
  const message = completedFocus
    ? nextMode === "long-break"
      ? "Four focus sessions complete. Take a long break."
      : "Focus session complete. Take a short break."
    : "Break complete. Start your next focus session when you’re ready.";

  return createModeSnapshot(
    { ...snapshot, totals },
    nextMode,
    completedAt,
    message,
    focusSessionsInCycle,
  );
};

const updateRemainingOnly = (now: number) => {
  if (timerSnapshot.status !== "running" || timerSnapshot.endTime === null) {
    return;
  }

  const remainingSeconds = Math.max(
    0,
    Math.ceil((timerSnapshot.endTime - now) / 1000),
  );
  if (remainingSeconds !== timerSnapshot.remainingSeconds) {
    publishSnapshot({ ...timerSnapshot, remainingSeconds }, false);
  }
};

const tickTimer = (now = Date.now()) => {
  initializeStore();
  if (timerSnapshot.status !== "running" || timerSnapshot.endTime === null) {
    return;
  }

  if (!acquireRuntimeLease(now)) {
    updateRemainingOnly(now);
    return;
  }

  if (timerSnapshot.endTime > now) {
    updateRemainingOnly(now);
    return;
  }

  let next = timerSnapshot;
  let lastCompletedMode: FocusTimerMode | null = null;
  let transitions = 0;

  while (
    next.status === "running" &&
    next.endTime !== null &&
    next.endTime <= now &&
    transitions < MAX_TRANSITIONS_PER_TICK
  ) {
    const completedAt = next.endTime;
    lastCompletedMode = next.mode;
    next = recordElapsedSegment(next, completedAt);
    next = setNextMode(next, completedAt);
    transitions += 1;
  }

  if (
    transitions === MAX_TRANSITIONS_PER_TICK &&
    next.endTime !== null &&
    next.endTime <= now
  ) {
    next = {
      ...next,
      status: "paused",
      endTime: null,
      segmentStartedAt: null,
      remainingSeconds: Math.max(0, Math.ceil((next.endTime - now) / 1000)),
      message:
        "Timer paused after a long inactive period. Resume when you’re ready.",
    };
  } else if (next.endTime !== null) {
    next = {
      ...next,
      remainingSeconds: Math.max(0, Math.ceil((next.endTime - now) / 1000)),
    };
  }

  publishSnapshot(next);
  if (lastCompletedMode) {
    notifySessionComplete(lastCompletedMode, next.mode, next.preferences);
  }
};

const recordCurrentSegment = (now: number) => {
  if (timerSnapshot.status !== "running" || timerSnapshot.endTime === null) {
    return { snapshot: timerSnapshot, completed: false };
  }
  if (timerSnapshot.endTime <= now) {
    tickTimer(now);
    return { snapshot: timerSnapshot, completed: true };
  }
  return {
    snapshot: recordElapsedSegment(timerSnapshot, now),
    completed: false,
  };
};

const subscribe = (listener: () => void) => {
  initializeStore();
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const getSnapshot = () => timerSnapshot;
const getServerSnapshot = () => DEFAULT_SNAPSHOT;

const applyDurationPreference = (
  mode: FocusTimerMode,
  minutes: number,
  preferences: FocusTimerPreferences,
  idleMessage: string,
  nextSessionMessage: string,
) => {
  const updatesCountdown =
    timerSnapshot.mode === mode && timerSnapshot.status === "idle";
  const durationSeconds = minutes * 60;
  publishSnapshot({
    ...timerSnapshot,
    preferences,
    message: updatesCountdown ? idleMessage : nextSessionMessage,
    ...(updatesCountdown
      ? { durationSeconds, remainingSeconds: durationSeconds }
      : {}),
  });
};

export const startFocusTimerRuntime = () => {
  initializeStore();
  runtimeUsers += 1;
  if (runtimeUsers > 1 || typeof window === "undefined") {
    return () => {
      runtimeUsers = Math.max(0, runtimeUsers - 1);
    };
  }

  runtimeOwnerId = `focus-timer-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  runtimeInterval = window.setInterval(() => tickTimer(), 1000);
  visibilityListener = () => tickTimer();
  document.addEventListener("visibilitychange", visibilityListener);
  storageListener = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY || !event.newValue) return;
    try {
      timerSnapshot = normalizeSnapshot(JSON.parse(event.newValue));
      notifyListeners();
    } catch (error) {
      console.error("Unable to sync focus timer state across tabs.", error);
    }
  };
  window.addEventListener("storage", storageListener);

  return () => {
    runtimeUsers = Math.max(0, runtimeUsers - 1);
    if (runtimeUsers > 0) return;

    if (runtimeInterval !== null) {
      window.clearInterval(runtimeInterval);
      runtimeInterval = null;
    }
    if (visibilityListener) {
      document.removeEventListener("visibilitychange", visibilityListener);
      visibilityListener = null;
    }
    if (storageListener) {
      window.removeEventListener("storage", storageListener);
      storageListener = null;
    }
    try {
      const raw = window.localStorage.getItem(RUNTIME_LOCK_KEY);
      if (raw) {
        const lease: unknown = JSON.parse(raw);
        if (isRecord(lease) && lease.owner === runtimeOwnerId) {
          window.localStorage.removeItem(RUNTIME_LOCK_KEY);
        }
      }
    } catch (error) {
      console.error("Unable to release focus timer runtime lock.", error);
    }
  };
};

export const startFocusTimer = () => {
  initializeStore();
  const now = Date.now();
  if (timerSnapshot.status === "running") return;

  const remainingSeconds =
    timerSnapshot.status === "paused"
      ? timerSnapshot.remainingSeconds
      : timerSnapshot.durationSeconds;
  const next = {
    ...timerSnapshot,
    status: "running" as const,
    remainingSeconds,
    segmentStartedAt: now,
    endTime: now + remainingSeconds * 1000,
    message: "",
  };
  publishSnapshot(next);
};

export const pauseFocusTimer = () => {
  initializeStore();
  const now = Date.now();
  if (timerSnapshot.status !== "running" || timerSnapshot.endTime === null)
    return;
  const { snapshot: recorded, completed } = recordCurrentSegment(now);
  if (completed) return;

  publishSnapshot({
    ...recorded,
    status: "paused",
    remainingSeconds: Math.max(
      0,
      Math.ceil(((recorded.endTime ?? now) - now) / 1000),
    ),
    endTime: null,
    segmentStartedAt: null,
  });
};

export const resetFocusTimer = () => {
  initializeStore();
  const now = Date.now();
  const { snapshot: next, completed } = recordCurrentSegment(now);
  if (completed) return;

  publishSnapshot(createModeSnapshot(next, next.mode, null, "Timer reset."));
};

export const skipFocusTimerMode = () => {
  initializeStore();
  const now = Date.now();
  const { snapshot: next, completed } = recordCurrentSegment(now);
  if (completed) return;

  const nextMode: FocusTimerMode =
    next.mode === "focus" ? "short-break" : "focus";
  const focusSessionsInCycle =
    next.mode === "long-break" ? 0 : next.focusSessionsInCycle;
  publishSnapshot(
    createModeSnapshot(
      next,
      nextMode,
      now,
      "Timer skipped. The next session has started.",
      focusSessionsInCycle,
    ),
  );
};

export const selectFocusTimerMode = (mode: FocusTimerMode) => {
  initializeStore();
  const now = Date.now();
  const startImmediately = timerSnapshot.status === "running";
  const { snapshot: next } = recordCurrentSegment(now);

  publishSnapshot(
    createModeSnapshot(
      next,
      mode,
      startImmediately ? now : null,
      startImmediately
        ? "Timer mode changed. The selected session has started."
        : "Timer mode selected. Start when ready.",
    ),
  );
};

export const setFocusDuration = (
  choice: FocusDurationChoice,
  minutes: number,
) => {
  initializeStore();
  if (!Number.isInteger(minutes) || minutes < 1 || minutes > 180) return;

  const preferences = {
    ...timerSnapshot.preferences,
    focusDurationChoice: choice,
    focusDurationMinutes: minutes,
  };
  applyDurationPreference(
    "focus",
    minutes,
    preferences,
    "Focus duration updated.",
    "Focus duration saved for the next focus session. The current countdown is unchanged.",
  );
};

export const setBreakDuration = (
  mode: "short-break" | "long-break",
  minutes: number,
) => {
  initializeStore();
  const maximum = mode === "short-break" ? 30 : 60;
  if (!Number.isSafeInteger(minutes) || minutes < 1 || minutes > maximum) {
    publishSnapshot({
      ...timerSnapshot,
      message: `${mode === "short-break" ? "Short" : "Long"} break must be between 1 and ${maximum} minutes.`,
    });
    return;
  }

  const preferences = {
    ...timerSnapshot.preferences,
    ...(mode === "short-break"
      ? { shortBreakMinutes: minutes }
      : { longBreakMinutes: minutes }),
  };
  applyDurationPreference(
    mode,
    minutes,
    preferences,
    "Break duration updated.",
    "Break duration saved for the next break.",
  );
};

export const bindFocusTimerTask = (task: FocusTimerTask) => {
  initializeStore();
  if (
    timerSnapshot.task?.taskId !== task.taskId &&
    timerSnapshot.status === "running"
  ) {
    pauseFocusTimer();
  }
  if (
    timerSnapshot.task?.taskId === task.taskId &&
    timerSnapshot.task.subject === task.subject &&
    timerSnapshot.task.topic === task.topic
  ) {
    return;
  }
  publishSnapshot({ ...timerSnapshot, task });
};

export const stopFocusTimerForTask = (taskId: string) => {
  initializeStore();
  if (timerSnapshot.task?.taskId !== taskId) return;
  const now = Date.now();
  const { snapshot: next } = recordCurrentSegment(now);

  publishSnapshot({
    ...next,
    status: "idle",
    remainingSeconds: next.durationSeconds,
    endTime: null,
    segmentStartedAt: null,
    message: "Task completed. Timer stopped.",
  });
};

export const requestFocusTimerNotifications = async () => {
  initializeStore();
  if (typeof window === "undefined" || !("Notification" in window)) {
    publishSnapshot({
      ...timerSnapshot,
      message: "Notifications are not available in this browser.",
    });
    return false;
  }

  try {
    const permission = await Notification.requestPermission();
    const enabled = permission === "granted";
    publishSnapshot({
      ...timerSnapshot,
      preferences: {
        ...timerSnapshot.preferences,
        notificationsEnabled: enabled,
      },
      message: enabled
        ? "Focus notifications enabled."
        : "Notification permission was not granted.",
    });
    return enabled;
  } catch (error) {
    console.error("Unable to request focus timer notifications.", error);
    publishSnapshot({
      ...timerSnapshot,
      message: "Unable to enable notifications.",
    });
    return false;
  }
};

export const useFocusTimer = () => {
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const stats = useMemo(() => {
    const estimatedNow =
      snapshot.endTime === null
        ? 0
        : snapshot.endTime - snapshot.remainingSeconds * 1000;
    return getStatsWithCurrentSegment(snapshot, estimatedNow);
  }, [snapshot]);

  return {
    snapshot,
    stats,
    start: startFocusTimer,
    pause: pauseFocusTimer,
    reset: resetFocusTimer,
    skip: skipFocusTimerMode,
    selectMode: selectFocusTimerMode,
    setFocusDuration,
    setBreakDuration,
    bindTask: bindFocusTimerTask,
    stopForTask: stopFocusTimerForTask,
    enableNotifications: requestFocusTimerNotifications,
  };
};
