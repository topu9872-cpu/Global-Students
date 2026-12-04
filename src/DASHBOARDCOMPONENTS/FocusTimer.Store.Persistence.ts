import type {
  FocusDurationChoice,
  FocusTimerPreferences,
  FocusTimerSnapshot,
  FocusTimerTask,
  FocusTimerTotals,
} from "./Dashboard_Types.ts/FocusTimer";

export const STORAGE_KEY = "global-students-focus-timer-v1";
const LEGACY_STORAGE_KEY = "dashboard-study-timer";
export const RUNTIME_LOCK_KEY = `${STORAGE_KEY}-runtime`;
const FOCUS_PRESETS = [25, 30, 45, 60, 90] as const;
const DEFAULT_FOCUS_MINUTES = 25;

export const makeEmptyTotals = (): FocusTimerTotals => ({
  focusSeconds: 0,
  breakSeconds: 0,
  completedFocusSessions: 0,
  dailyFocusSeconds: {},
  dailyBreakSeconds: {},
  focusBySubject: {},
  focusByTask: {},
});

export const DEFAULT_SNAPSHOT: FocusTimerSnapshot = {
  hydrated: false,
  mode: "focus",
  status: "idle",
  durationSeconds: DEFAULT_FOCUS_MINUTES * 60,
  remainingSeconds: DEFAULT_FOCUS_MINUTES * 60,
  endTime: null,
  segmentStartedAt: null,
  focusSessionsInCycle: 0,
  task: null,
  preferences: {
    focusDurationChoice: DEFAULT_FOCUS_MINUTES,
    focusDurationMinutes: DEFAULT_FOCUS_MINUTES,
    shortBreakMinutes: 5,
    longBreakMinutes: 15,
    notificationsEnabled: false,
  },
  totals: makeEmptyTotals(),
  message: "",
};

export const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

export const isFiniteNumber = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value);

const clampInteger = (
  value: unknown,
  minimum: number,
  maximum: number,
  fallback: number,
) =>
  isFiniteNumber(value)
    ? Math.max(minimum, Math.min(maximum, Math.floor(value)))
    : fallback;

const isFocusPreset = (
  value: unknown,
): value is Exclude<FocusDurationChoice, "custom"> =>
  FOCUS_PRESETS.some((preset) => preset === value);

export const makeDefaultSnapshot = (): FocusTimerSnapshot => ({
  ...DEFAULT_SNAPSHOT,
  preferences: { ...DEFAULT_SNAPSHOT.preferences },
  totals: makeEmptyTotals(),
});

const normalizeNumberMap = (value: unknown): Record<string, number> => {
  if (!isRecord(value)) return {};

  return Object.fromEntries(
    Object.entries(value).filter(
      ([, seconds]) => isFiniteNumber(seconds) && seconds >= 0,
    ),
  ) as Record<string, number>;
};

const normalizeSubjectTotals = (
  value: unknown,
): FocusTimerTotals["focusBySubject"] => {
  if (!isRecord(value)) return {};

  return Object.fromEntries(
    Object.entries(value).flatMap(([key, item]) =>
      isRecord(item) &&
      typeof item.label === "string" &&
      isFiniteNumber(item.seconds) &&
      item.seconds >= 0
        ? [[key, { label: item.label, seconds: item.seconds }]]
        : [],
    ),
  );
};

const normalizeTaskTotals = (
  value: unknown,
): FocusTimerTotals["focusByTask"] => {
  if (!isRecord(value)) return {};

  return Object.fromEntries(
    Object.entries(value).flatMap(([key, item]) =>
      isRecord(item) &&
      typeof item.taskId === "string" &&
      typeof item.label === "string" &&
      typeof item.subject === "string" &&
      isFiniteNumber(item.seconds) &&
      item.seconds >= 0
        ? [
            [
              key,
              {
                taskId: item.taskId,
                label: item.label,
                subject: item.subject,
                ...(typeof item.topic === "string"
                  ? { topic: item.topic }
                  : {}),
                seconds: item.seconds,
              },
            ],
          ]
        : [],
    ),
  );
};

const normalizeTotals = (value: unknown): FocusTimerTotals => {
  if (!isRecord(value)) return makeEmptyTotals();

  return {
    focusSeconds: clampInteger(
      value.focusSeconds,
      0,
      Number.MAX_SAFE_INTEGER,
      0,
    ),
    breakSeconds: clampInteger(
      value.breakSeconds,
      0,
      Number.MAX_SAFE_INTEGER,
      0,
    ),
    completedFocusSessions: clampInteger(
      value.completedFocusSessions,
      0,
      Number.MAX_SAFE_INTEGER,
      0,
    ),
    dailyFocusSeconds: normalizeNumberMap(value.dailyFocusSeconds),
    dailyBreakSeconds: normalizeNumberMap(value.dailyBreakSeconds),
    focusBySubject: normalizeSubjectTotals(value.focusBySubject),
    focusByTask: normalizeTaskTotals(value.focusByTask),
  };
};

const normalizePreferences = (value: unknown): FocusTimerPreferences => {
  const preferences = isRecord(value) ? value : {};
  const focusDurationMinutes = clampInteger(
    preferences.focusDurationMinutes,
    1,
    180,
    DEFAULT_FOCUS_MINUTES,
  );
  const focusDurationChoice =
    preferences.focusDurationChoice === "custom"
      ? "custom"
      : isFocusPreset(preferences.focusDurationChoice)
        ? preferences.focusDurationChoice
        : isFocusPreset(focusDurationMinutes)
          ? focusDurationMinutes
          : "custom";

  return {
    focusDurationChoice,
    focusDurationMinutes,
    shortBreakMinutes: clampInteger(preferences.shortBreakMinutes, 1, 30, 5),
    longBreakMinutes: clampInteger(preferences.longBreakMinutes, 1, 60, 15),
    notificationsEnabled: preferences.notificationsEnabled === true,
  };
};

const normalizeTask = (value: unknown): FocusTimerTask | null => {
  if (!isRecord(value) || typeof value.taskId !== "string") return null;
  if (typeof value.subject !== "string") return null;

  return {
    taskId: value.taskId,
    subject: value.subject,
    ...(typeof value.topic === "string" ? { topic: value.topic } : {}),
  };
};

export const normalizeSnapshot = (value: unknown): FocusTimerSnapshot => {
  if (!isRecord(value) || value.version !== 1) {
    throw new Error("Saved focus timer data is invalid.");
  }

  const mode = value.mode;
  const status = value.status;
  if (
    (mode !== "focus" && mode !== "short-break" && mode !== "long-break") ||
    (status !== "idle" && status !== "running" && status !== "paused")
  ) {
    throw new Error("Saved focus timer mode or status is invalid.");
  }

  const preferences = normalizePreferences(value.preferences);
  const durationSeconds = clampInteger(
    value.durationSeconds,
    60,
    180 * 60,
    preferences.focusDurationMinutes * 60,
  );
  const remainingSeconds = clampInteger(
    value.remainingSeconds,
    0,
    durationSeconds,
    durationSeconds,
  );
  const validEndTime = isFiniteNumber(value.endTime) ? value.endTime : null;
  const validSegmentStart = isFiniteNumber(value.segmentStartedAt)
    ? value.segmentStartedAt
    : null;
  const canRun =
    status === "running" && validEndTime !== null && validSegmentStart !== null;

  return {
    hydrated: true,
    mode,
    status: canRun ? "running" : status === "running" ? "paused" : status,
    durationSeconds,
    remainingSeconds,
    endTime: canRun ? validEndTime : null,
    segmentStartedAt: canRun ? validSegmentStart : null,
    focusSessionsInCycle: clampInteger(value.focusSessionsInCycle, 0, 4, 0),
    task: normalizeTask(value.task),
    preferences,
    totals: normalizeTotals(value.totals),
    message: typeof value.message === "string" ? value.message : "",
  };
};

export const persistSnapshot = (snapshot: FocusTimerSnapshot) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...snapshot, hydrated: undefined, version: 1 }),
    );
  } catch (error) {
    console.error("Unable to save focus timer state.", error);
  }
};

const readLegacyTimer = (): FocusTimerSnapshot | null => {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(LEGACY_STORAGE_KEY);
  if (!raw) return null;

  const value: unknown = JSON.parse(raw);
  if (
    !isRecord(value) ||
    !isFiniteNumber(value.durationMinutes) ||
    !isFiniteNumber(value.remainingSeconds)
  ) {
    throw new Error("Saved dashboard timer data is invalid.");
  }

  const durationMinutes = clampInteger(value.durationMinutes, 1, 180, 25);
  const endTime = isFiniteNumber(value.endTime) ? value.endTime : null;
  const isRunning = endTime !== null && endTime > Date.now();
  const remainingSeconds = isRunning
    ? Math.max(0, Math.ceil((endTime - Date.now()) / 1000))
    : clampInteger(
        value.remainingSeconds,
        0,
        durationMinutes * 60,
        durationMinutes * 60,
      );
  const isPreset = isFocusPreset(durationMinutes);

  return {
    ...makeDefaultSnapshot(),
    hydrated: true,
    status: isRunning
      ? "running"
      : remainingSeconds < durationMinutes * 60
        ? "paused"
        : "idle",
    durationSeconds: durationMinutes * 60,
    remainingSeconds,
    endTime: isRunning ? endTime : null,
    segmentStartedAt: isRunning
      ? endTime! - (durationMinutes * 60 - remainingSeconds) * 1000
      : null,
    preferences: {
      ...makeDefaultSnapshot().preferences,
      focusDurationChoice: isPreset ? durationMinutes : "custom",
      focusDurationMinutes: durationMinutes,
    },
  };
};

export const restoreFocusTimerSnapshot = (): FocusTimerSnapshot => {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw) return normalizeSnapshot(JSON.parse(raw));

  const legacy = readLegacyTimer();
  if (legacy) {
    persistSnapshot(legacy);
    return legacy;
  }

  return { ...makeDefaultSnapshot(), hydrated: true };
};
