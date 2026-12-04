export type FocusTimerMode = "focus" | "short-break" | "long-break";
export type FocusTimerStatus = "idle" | "running" | "paused";
export type FocusDurationChoice = 25 | 30 | 45 | 60 | 90 | "custom";

export interface FocusTimerTask {
  taskId: string;
  subject: string;
  topic?: string;
}

export interface FocusTimerPreferences {
  focusDurationChoice: FocusDurationChoice;
  focusDurationMinutes: number;
  shortBreakMinutes: number;
  longBreakMinutes: number;
  notificationsEnabled: boolean;
}

export interface FocusTimerTotals {
  focusSeconds: number;
  breakSeconds: number;
  completedFocusSessions: number;
  dailyFocusSeconds: Record<string, number>;
  dailyBreakSeconds: Record<string, number>;
  focusBySubject: Record<string, { label: string; seconds: number }>;
  focusByTask: Record<
    string,
    {
      taskId: string;
      label: string;
      subject: string;
      topic?: string;
      seconds: number;
    }
  >;
}

export interface FocusTimerSnapshot {
  hydrated: boolean;
  mode: FocusTimerMode;
  status: FocusTimerStatus;
  durationSeconds: number;
  remainingSeconds: number;
  endTime: number | null;
  segmentStartedAt: number | null;
  focusSessionsInCycle: number;
  task: FocusTimerTask | null;
  preferences: FocusTimerPreferences;
  totals: FocusTimerTotals;
  message: string;
}

export interface FocusTimerProps {
  variant?: "compact" | "full";
  embedded?: boolean;
  taskContext?: FocusTimerTask;
}
