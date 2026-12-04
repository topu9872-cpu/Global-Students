import type {
  FocusTimerMode,
  FocusTimerPreferences,
  FocusTimerSnapshot,
} from "./Dashboard_Types.ts/FocusTimer";

const localDateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;

export const modeDurationSeconds = (
  mode: FocusTimerMode,
  preferences: FocusTimerPreferences,
) => {
  if (mode === "short-break") return preferences.shortBreakMinutes * 60;
  if (mode === "long-break") return preferences.longBreakMinutes * 60;
  return preferences.focusDurationMinutes * 60;
};

const addSecondsByDay = (
  dailySeconds: Record<string, number>,
  startedAt: number,
  endedAt: number,
) => {
  const next = { ...dailySeconds };
  let cursor = startedAt;

  while (cursor < endedAt) {
    const nextMidnight = new Date(cursor);
    nextMidnight.setHours(24, 0, 0, 0);
    const pieceEnd = Math.min(endedAt, nextMidnight.getTime());
    const seconds = Math.floor((pieceEnd - cursor) / 1000);
    if (seconds > 0) {
      const key = localDateKey(new Date(cursor));
      next[key] = (next[key] ?? 0) + seconds;
    }
    cursor = pieceEnd;
  }

  return next;
};

export const recordElapsedSegment = (
  snapshot: FocusTimerSnapshot,
  endedAt: number,
): FocusTimerSnapshot => {
  if (snapshot.segmentStartedAt === null) return snapshot;

  const actualEnd = Math.min(endedAt, snapshot.endTime ?? endedAt);
  const elapsedSeconds = Math.max(
    0,
    Math.floor((actualEnd - snapshot.segmentStartedAt) / 1000),
  );
  if (elapsedSeconds === 0) return snapshot;

  if (snapshot.mode !== "focus") {
    return {
      ...snapshot,
      totals: {
        ...snapshot.totals,
        breakSeconds: snapshot.totals.breakSeconds + elapsedSeconds,
        dailyBreakSeconds: addSecondsByDay(
          snapshot.totals.dailyBreakSeconds,
          snapshot.segmentStartedAt,
          actualEnd,
        ),
      },
    };
  }

  const subject = snapshot.task?.subject.trim() || "Independent study";
  const taskId = snapshot.task?.taskId || "independent-study";
  const topic = snapshot.task?.topic?.trim() || "";
  const taskLabel = topic ? `${subject}: ${topic}` : subject;
  const previousSubject = snapshot.totals.focusBySubject[subject];
  const previousTask = snapshot.totals.focusByTask[taskId];

  return {
    ...snapshot,
    totals: {
      ...snapshot.totals,
      focusSeconds: snapshot.totals.focusSeconds + elapsedSeconds,
      dailyFocusSeconds: addSecondsByDay(
        snapshot.totals.dailyFocusSeconds,
        snapshot.segmentStartedAt,
        actualEnd,
      ),
      focusBySubject: {
        ...snapshot.totals.focusBySubject,
        [subject]: {
          label: subject,
          seconds: (previousSubject?.seconds ?? 0) + elapsedSeconds,
        },
      },
      focusByTask: {
        ...snapshot.totals.focusByTask,
        [taskId]: {
          taskId,
          label: taskLabel,
          subject,
          ...(topic ? { topic } : {}),
          seconds: (previousTask?.seconds ?? 0) + elapsedSeconds,
        },
      },
    },
  };
};

export const getStatsWithCurrentSegment = (
  snapshot: FocusTimerSnapshot,
  now: number,
) => {
  if (
    snapshot.status !== "running" ||
    snapshot.segmentStartedAt === null ||
    snapshot.endTime === null
  ) {
    return snapshot.totals;
  }

  return recordElapsedSegment(snapshot, Math.min(now, snapshot.endTime)).totals;
};
