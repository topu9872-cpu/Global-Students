"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import type {
  FocusDurationChoice,
  FocusTimerMode,
  FocusTimerSnapshot,
} from "./Dashboard_Types.ts/FocusTimer";

export const MODE_LABELS: Record<FocusTimerMode, string> = {
  focus: "Focus Session",
  "short-break": "Short Break",
  "long-break": "Long Break",
};

const FOCUS_PRESETS: Exclude<FocusDurationChoice, "custom">[] = [
  25, 30, 45, 60, 90,
];
type BreakMode = "short-break" | "long-break";
const BREAK_FIELDS = [
  { mode: "short-break", label: "Short break", max: 30 },
  { mode: "long-break", label: "Long break", max: 60 },
] as const;

interface FocusTimerSettingsProps {
  snapshot: FocusTimerSnapshot;
  selectMode: (mode: FocusTimerMode) => void;
  setFocusDuration: (choice: FocusDurationChoice, minutes: number) => void;
  setBreakDuration: (mode: BreakMode, minutes: number) => void;
}

const FocusTimerSettings = ({
  snapshot,
  selectMode,
  setFocusDuration,
  setBreakDuration,
}: FocusTimerSettingsProps) => {
  const [customMinutes, setCustomMinutes] = useState(
    String(snapshot.preferences.focusDurationMinutes),
  );
  const [customDurationError, setCustomDurationError] = useState("");
  const [breakDrafts, setBreakDrafts] = useState<
    Record<BreakMode, string | null>
  >({ "short-break": null, "long-break": null });
  const [breakErrors, setBreakErrors] = useState<Record<BreakMode, string>>({
    "short-break": "",
    "long-break": "",
  });

  const saveCustomDuration = () => {
    const minutes = Number(customMinutes);
    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 180) {
      setCustomDurationError("Choose a duration from 1 to 180 minutes.");
      return;
    }

    setCustomDurationError("");
    setFocusDuration("custom", minutes);
  };

  const updateBreakDurationDraft = (
    mode: BreakMode,
    rawValue: string,
  ) => {
    const maximum = mode === "short-break" ? 30 : 60;
    const label = mode === "short-break" ? "Short" : "Long";
    const minutes = Number(rawValue);

    setBreakDrafts((drafts) => ({ ...drafts, [mode]: rawValue }));
    if (
      rawValue.trim() === "" ||
      !Number.isSafeInteger(minutes) ||
      minutes < 1 ||
      minutes > maximum
    ) {
      setBreakErrors((errors) => ({
        ...errors,
        [mode]: `${label} break must be a whole number between 1 and ${maximum} minutes.`,
      }));
      return;
    }

    setBreakErrors((errors) => ({ ...errors, [mode]: "" }));
    setBreakDuration(mode, minutes);
  };

  const finishBreakDurationEdit = (mode: BreakMode) => {
    if (!breakErrors[mode]) {
      setBreakDrafts((drafts) => ({ ...drafts, [mode]: null }));
    }
  };

  const focusChoices: {
    choice: FocusDurationChoice;
    minutes: number;
    label: string;
  }[] = [
    ...FOCUS_PRESETS.map((minutes) => ({
      choice: minutes,
      minutes,
      label: `${minutes} min`,
    })),
    {
      choice: "custom",
      minutes: snapshot.preferences.focusDurationMinutes,
      label: "Custom",
    },
  ];

  const modeButton = (mode: FocusTimerMode) => (
    <button
      key={mode}
      type="button"
      aria-pressed={snapshot.mode === mode}
      disabled={
        !snapshot.hydrated ||
        (snapshot.status === "running" && snapshot.mode === mode)
      }
      onClick={() => selectMode(mode)}
      className={`min-h-9 rounded-lg border px-3 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-55 ${
        snapshot.mode === mode
          ? "border-(--accent-color) bg-(--accent-soft) text-(--accent-color)"
          : "border-(--border-color) text-(--text-secondary) hover:bg-(--page-bg)"
      }`}
    >
      {MODE_LABELS[mode]}
    </button>
  );

  return (
    <div className="space-y-3 border-t border-(--border-color) pt-4">
      <div className="flex flex-wrap gap-2">
        {(["focus", "short-break", "long-break"] as const).map(modeButton)}
      </div>
      <div>
        <p className="mb-2 text-xs font-semibold text-(--text-secondary)">
          Focus duration · changes apply to the next focus session
        </p>
        <p
          className="mb-2 text-xs font-semibold text-(--accent-color)"
          aria-live="polite"
        >
          Selected:{" "}
          {snapshot.preferences.focusDurationChoice === "custom"
            ? `Custom · ${snapshot.preferences.focusDurationMinutes} min`
            : `${snapshot.preferences.focusDurationMinutes} min`}
        </p>
        <div className="flex flex-wrap gap-2">
          {focusChoices.map(({ choice, minutes, label }) => {
            const selected =
              snapshot.preferences.focusDurationChoice === choice;
            return (
              <button
                key={choice}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setCustomMinutes(String(minutes));
                  setFocusDuration(choice, minutes);
                }}
                className={`inline-flex min-h-8 items-center gap-1 rounded-full border px-3 text-xs font-semibold transition-colors ${
                  selected
                    ? "border-(--accent-color) bg-(--accent-soft) text-(--accent-color) ring-1 ring-(--accent-color)"
                    : "border-(--border-color) text-(--text-secondary) hover:bg-(--page-bg)"
                }`}
              >
                {selected && <Check className="h-3.5 w-3.5" />}
                {label}
              </button>
            );
          })}
        </div>
        {snapshot.preferences.focusDurationChoice === "custom" && (
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <label
              htmlFor="custom-focus-duration"
              className="text-xs text-(--text-secondary)"
            >
              Custom focus minutes
            </label>
            <input
              id="custom-focus-duration"
              type="number"
              min={1}
              max={180}
              value={customMinutes}
              onChange={(event) => {
                setCustomMinutes(event.target.value);
                setCustomDurationError("");
              }}
              onBlur={saveCustomDuration}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  saveCustomDuration();
                }
              }}
              className="min-h-9 w-24 rounded-lg border border-(--border-color) bg-(--card-bg) px-2 text-sm text-(--text-primary)"
            />
            <span className="text-xs text-(--text-secondary)">
              1–180 minutes
            </span>
            {customDurationError && (
              <span role="alert" className="text-xs text-rose-600">
                {customDurationError}
              </span>
            )}
          </div>
        )}
      </div>
      <details className="rounded-xl border border-(--border-color) p-3">
        <summary className="flex cursor-pointer items-center justify-between gap-3 text-xs font-semibold text-(--text-primary)">
          <span>Break durations</span>
          <span className="text-(--text-secondary)">
            {snapshot.preferences.shortBreakMinutes}m short ·{" "}
            {snapshot.preferences.longBreakMinutes}m long
          </span>
        </summary>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {BREAK_FIELDS.map(({ mode, label, max }) => {
            const error = breakErrors[mode];
            const inputId = `${mode}-duration`;
            const value =
              mode === "short-break"
                ? snapshot.preferences.shortBreakMinutes
                : snapshot.preferences.longBreakMinutes;

            return (
              <div key={mode} className="space-y-1">
                <label
                  htmlFor={inputId}
                  className="text-xs text-(--text-secondary)"
                >
                  {label} (minutes)
                </label>
                <input
                  id={inputId}
                  type="number"
                  min={1}
                  step={1}
                  max={max}
                  value={breakDrafts[mode] ?? String(value)}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? `${inputId}-error` : undefined}
                  onChange={(event) =>
                    updateBreakDurationDraft(mode, event.target.value)
                  }
                  onBlur={() => finishBreakDurationEdit(mode)}
                  className="focus-timer-no-spinner min-h-9 w-20 rounded-lg border border-(--border-color) bg-(--card-bg) px-2 text-sm text-(--text-primary)"
                />
                {error && (
                  <p
                    id={`${inputId}-error`}
                    role="alert"
                    className="text-xs text-rose-600"
                  >
                    {error}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </details>
    </div>
  );
};

export default FocusTimerSettings;
