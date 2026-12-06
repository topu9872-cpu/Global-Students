"use client";

import { useState, type FormEvent } from "react";
import {
  Bell,
  Check,
  Eye,
  Heart,
  Palette,
  PersonStanding,
  Plus,
  X,
} from "lucide-react";
import {
  ACCENTS,
  isTextScaling,
} from "@/PROFILE_COMPONENTS/providers/appearancePreferences";
import type { SettingsPreferenceSectionsProps } from "@/DASHBOARDCOMPONENTS/Dashboard_Types.ts/Profile_Types/SettingsPage";
import {
  SettingsCard as Card,
  SettingsDropdown,
  SettingsLabel as Label,
  SettingsToggle as Toggle,
  ThemePreview,
  getSettingsFieldClass,
} from "@/PROFILE_COMPONENTS/settings.SettingsSections";

export const SettingsPreferenceSections = ({
  appearance,
  dark,
  accent,
  onAppearanceChange,
}: SettingsPreferenceSectionsProps) => {
  const [notifications, setNotifications] = useState({
    push: true,
    email: true,
    opportunity: true,
    community: true,
  });
  const [subjects, setSubjects] = useState([
    "Computer Science",
    "Study Abroad",
  ]);
  const [addingSubject, setAddingSubject] = useState(false);
  const [newSubject, setNewSubject] = useState("");
  const [accessibility, setAccessibility] = useState({
    highContrast: true,
    reducedMotion: true,
    screenReader: true,
  });
  const dividerClass = dark ? "border-slate-700" : "border-slate-200";
  const fieldClass = getSettingsFieldClass(dark);

  const addSubject = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = newSubject.trim();
    if (value && !subjects.includes(value)) {
      setSubjects((current) => [...current, value]);
    }
    setNewSubject("");
    setAddingSubject(false);
  };

  return (
    <>
      <Card
        icon={<Palette className="h-6 w-6 " style={{ color: accent }} />}
        title="Appearance"
        desc="Make your workspace feel like yours"
        dark={dark}
        compact
      >
        <div className="grid w-full grid-cols-1 gap-y-2 sm:grid-cols-2 sm:gap-x-2 sm:gap-y-0">
          <div className="flex flex-col gap-1">
            <section className="min-w-0">
            <div className="mb-1 flex flex-wrap items-center justify-between gap-1">
              <div>
                <h3 className="text-sm font-bold">Theme</h3>
                <p className="sr-only text-xs text-slate-400 lg:not-sr-only">
                  Choose your display preference
                </p>
              </div>
              <span className="hidden text-xs font-medium capitalize text-slate-400 lg:inline">
                {appearance.themeMode}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1">
              {(
                [
                  ["light", "Light"],
                  ["dark", "Dark"],
                  ["system", "System"],
                ] as const
              ).map(([id, label]) => {
                const active = appearance.themeMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onAppearanceChange({ themeMode: id })}
                    style={active ? { borderColor: accent } : undefined}
                    className={`w-full rounded-xl border p-1 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-color) sm:p-2 ${
                      active
                        ? dark
                          ? "bg-slate-800 shadow-sm"
                          : "bg-white shadow-sm"
                        : dark
                          ? "border-slate-700 bg-slate-800/40 hover:bg-slate-800"
                          : "border-slate-200 bg-slate-50 hover:bg-white"
                    }`}
                  >
                    <div className="hidden lg:block">
                      <ThemePreview id={id} accent={accent} />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold">{label}</span>
                      {active && (
                        <Check
                          className="hidden h-4 w-4 sm:block"
                          style={{ color: accent }}
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
            </section>

            <div className="grid min-w-0 grid-cols-2 gap-2">
              <section className={`min-w-0 pt-2 ${dividerClass}`}>
                <h3 className="mb-1 text-sm font-bold">Font Size</h3>
                <SettingsDropdown
                  label="Font Size"
                  value={appearance.fontSize}
                  onChange={(fontSize) => onAppearanceChange({ fontSize })}
                  options={["Small", "Normal", "Large"].map((size) => ({
                    value: size,
                    label: size,
                  }))}
                  className="w-full lg:w-32"
                />
              </section>

              <section className={`min-w-0 pt-2 ${dividerClass}`}>
                <h3 className="mb-1 text-sm font-bold">Text Scaling</h3>
                <SettingsDropdown
                  label="Text Scaling"
                  value={appearance.textScaling}
                  onChange={(value) => {
                    if (!isTextScaling(value)) {
                      console.error("Invalid text scaling option:", value);
                      return;
                    }
                    onAppearanceChange({ textScaling: value });
                  }}
                  options={["90%", "Normal", "110%", "125%"].map((size) => ({
                    value: size,
                    label: size,
                  }))}
                  className="w-full lg:w-32"
                />
              </section>
            </div>
          </div>

          <div className="flex flex-col">

          <section className="min-w-0 rounded-2xl p-2 pb-0">
            <div className="mb-1">
              <h3 className="text-sm font-bold">Accent Color</h3>
              <p className="sr-only text-xs text-slate-400 lg:not-sr-only">
                Personalize buttons, highlights and active elements
              </p>
            </div>
            <div className="grid grid-cols-6 gap-1">
              {ACCENTS.map((color) => {
                const selected = appearance.accentId === color.id;

                return (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => onAppearanceChange({ accentId: color.id })}
                    aria-label={`${color.id} accent color`}
                    aria-pressed={selected}
                    className={`flex w-full min-w-0 flex-col items-center gap-1 rounded-xl border p-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-color) ${
                      selected
                        ? dark
                          ? "bg-slate-800"
                          : "bg-white shadow-sm"
                        : dark
                          ? "border-slate-700 hover:bg-slate-800"
                          : "border-slate-200 hover:bg-slate-50"
                    }`}
                    style={{
                      borderColor: selected ? accent : undefined,
                    }}
                  >
                    <span
                      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                      style={{ backgroundColor: color.hex }}
                    >
                      {selected && <Check className="h-3 w-3 text-white" />}
                    </span>

                    <span className="min-w-0 truncate text-[length:var(--font-size-9)] font-medium capitalize leading-none">
                      {color.id}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <section
            className={`min-w-0 rounded-2xl border-4 mt-2 px-2 pb-2 pt-0 ${
              dark
                ? "border-slate-700 bg-slate-800/50"
                : "border-slate-200 bg-slate-50"
            }`}
          >
            <div className="flex items-center  justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <div className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 sm:flex">
                  <Eye className="h-4 w-4 text-amber-500" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xs font-bold sm:text-sm">Eye Protection</h3>
                  <p className="sr-only text-xs text-slate-400 lg:not-sr-only">
                    Reduce blue light and screen glare
                  </p>
                </div>
              </div>
              <Toggle
                checked={appearance.eyeProtection}
                onChange={(value) =>
                  onAppearanceChange({ eyeProtection: value })
                }
                accent={accent}
                dark={dark}
              />
            </div>
            {appearance.eyeProtection && (
              <div className="mt-5">
                <div className="mb-2 flex justify-between">
                  <span className="text-xs font-medium">Warmth Intensity</span>
                  <span className="text-xs font-semibold text-amber-500">
                    {appearance.eyeWarmth}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={appearance.eyeWarmth}
                  onChange={(event) =>
                    onAppearanceChange({
                      eyeWarmth: Number(event.target.value),
                    })
                  }
                  className="w-full accent-amber-500"
                />
              </div>
            )}
            <div className={`mt-2 border-t pt-2 ${dividerClass}`}>
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-semibold">Automatic Schedule</p>
                  <p className="sr-only text-xs text-slate-400 lg:not-sr-only">
                    Turn on Eye Protection at specific times
                  </p>
                </div>
                <Toggle
                  checked={appearance.eyeSchedule}
                  onChange={(value) =>
                    onAppearanceChange({ eyeSchedule: value })
                  }
                  accent={accent}
                  dark={dark}
                />
              </div>
              {appearance.eyeSchedule && (
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {(
                    [
                      ["Start Time", "eyeStart", appearance.eyeStart],
                      ["End Time", "eyeEnd", appearance.eyeEnd],
                    ] as const
                  ).map(([label, key, value]) => (
                    <div key={key}>
                      <Label text={label} dark={dark} />
                      <input
                        type="time"
                        value={value}
                        onChange={(event) =>
                          onAppearanceChange({ [key]: event.target.value })
                        }
                        className={`${fieldClass} px-3`}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
          </div>
        </div>
      </Card>

      <Card
        icon={
          <Bell className="h-6 w-6" style={{ color: accent, fill: accent }} />
        }
        title="Notifications"
        desc="Choose what notifications you want"
        dark={dark}
      >
        <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-4">
          {(
            [
              ["push", "Push", "Notifications"],
              ["email", "Email", "Notifications"],
              ["opportunity", "Opportunity", "Alerts"],
              ["community", "Community", "Notifications"],
            ] as const
          ).map(([key, top, bottom]) => (
            <label
              key={key}
              className="flex cursor-pointer select-none items-center gap-2.5"
            >
              <Toggle
                checked={notifications[key]}
                onChange={(value) =>
                  setNotifications((current) => ({ ...current, [key]: value }))
                }
                accent={accent}
                dark={dark}
              />
              <span
                className={`text-xs font-semibold leading-tight ${
                  dark ? "text-slate-200" : "text-[#1E2B4D]"
                }`}
              >
                {top}
                <br />
                {bottom}
              </span>
            </label>
          ))}
        </div>
      </Card>

      <Card
        icon={
          <Heart className="h-6 w-6" style={{ color: accent, fill: accent }} />
        }
        title="Content Preferences"
        desc="Select your interests and preferred content"
        dark={dark}
      >
        <div className="w-full">
          <Label text="Preferred Subjects" dark={dark} />
          <div className="flex flex-wrap items-center gap-2.5">
            {subjects.map((subject) => (
              <span
                key={subject}
                className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold text-(--accent-color)"
                style={{
                  borderColor:
                    "color-mix(in srgb, var(--accent-color) 30%, var(--border-color))",
                  backgroundColor: "var(--accent-soft)",
                }}
              >
                {subject}
                <button
                  type="button"
                  onClick={() =>
                    setSubjects((current) =>
                      current.filter((item) => item !== subject),
                    )
                  }
                  aria-label={`Remove ${subject}`}
                >
                  <X className="h-3.5 w-3.5 opacity-75 hover:opacity-100" />
                </button>
              </span>
            ))}
            {addingSubject ? (
              <form
                onSubmit={addSubject}
                className="inline-flex items-center gap-1.5"
              >
                <input
                  value={newSubject}
                  onChange={(event) => setNewSubject(event.target.value)}
                  placeholder="Subject..."
                  autoFocus
                  className="rounded-full border border-(--border-color) bg-(--card-bg) px-3 py-1 text-xs text-(--text-primary) outline-none transition focus:border-(--accent-color) focus:ring-2 focus:ring-(--accent-color)/20"
                />
                <button
                  type="submit"
                  style={{ backgroundColor: accent }}
                  className="rounded-full px-2.5 py-1 text-xs font-medium text-white"
                >
                  Add
                </button>
                <button
                  type="button"
                  onClick={() => setAddingSubject(false)}
                  aria-label="Cancel adding subject"
                >
                  <X className="h-4 w-4 text-slate-400" />
                </button>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setAddingSubject(true)}
                className={`group inline-flex items-center gap-1 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition hover:border-(--accent-color) hover:text-(--accent-color) ${
                  dark
                    ? "border-slate-700 bg-slate-800 text-slate-200"
                    : "border-slate-200 bg-white text-[#1E2B4D]"
                }`}
              >
                <Plus className="h-3.5 w-3.5 text-slate-400 transition-colors group-hover:text-(--accent-color)" />
                Add More
              </button>
            )}
          </div>
        </div>
      </Card>

      <Card
        icon={<PersonStanding className="h-7 w-7" style={{ color: accent }} />}
        title="Accessibility"
        desc="Make Global Students more accessible"
        dark={dark}
      >
        <div className="flex w-full flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6">
            {(
              [
                ["highContrast", "High Contrast"],
                ["reducedMotion", "Reduced Motion"],
                ["screenReader", "Screen Reader"],
              ] as const
            ).map(([key, label]) => (
              <label
                key={key}
                className="inline-flex cursor-pointer items-center gap-2.5"
              >
                <Toggle
                  checked={accessibility[key]}
                  onChange={(value) =>
                    setAccessibility((current) => ({
                      ...current,
                      [key]: value,
                    }))
                  }
                  accent={accent}
                  dark={dark}
                />
                <span
                  className={`text-xs font-semibold ${
                    dark ? "text-slate-200" : "text-[#1E2B4D]"
                  }`}
                >
                  {label}
                </span>
              </label>
            ))}
          </div>
        </div>
      </Card>
    </>
  );
};
