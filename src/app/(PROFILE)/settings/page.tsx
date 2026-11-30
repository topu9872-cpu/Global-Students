"use client";

import React, { useEffect, useState } from "react";
import {
  ACCENTS,
  APPEARANCE_KEY,
  DEFAULT_APPEARANCE,
} from "@/PROFILECOMPONENTS/providers/appearancePreferences";
import {
  Bell,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Eye,
  Globe,
  Heart,
  Info,
  Palette,
  PersonStanding,
  Plus,
  X,
  Sun,
  Moon,
  Monitor,
} from "lucide-react";
import { IoSettingsSharp } from "react-icons/io5";

type ThemeMode = "light" | "dark" | "system";
type AppearancePreferences = {
  themeMode: ThemeMode;
  accentId: string;
  fontSize: string;
  eyeProtection: boolean;
  eyeWarmth: number;
  eyeSchedule: boolean;
  eyeStart: string;
  eyeEnd: string;
};

const THEME_OPTIONS = [
  { id: "light", label: "Light", Icon: Sun },
  { id: "dark", label: "Dark", Icon: Moon },
  { id: "system", label: "System", Icon: Monitor },
] as const;

const NOTIFICATION_OPTIONS = [
  ["push", "Push", "Notifications"],
  ["email", "Email", "Notifications"],
  ["opportunity", "Opportunity", "Alerts"],
  ["community", "Community", "Notifications"],
] as const;

const ACCESSIBILITY_OPTIONS = [
  ["highContrast", "High Contrast"],
  ["reducedMotion", "Reduced Motion"],
  ["screenReader", "Screen Reader"],
] as const;

const saveAppearance = (patch: Partial<AppearancePreferences>) => {
  try {
    const saved = localStorage.getItem(APPEARANCE_KEY);
    const current = saved ? JSON.parse(saved) : {};
    const updated = { ...current, ...patch };

    localStorage.setItem(APPEARANCE_KEY, JSON.stringify(updated));
    window.dispatchEvent(
      new CustomEvent("global-students:appearance-change", {
        detail: updated,
      }),
    );
  } catch (error) {
    console.error("Failed to save appearance preferences:", error);
  }
};

const SettingsPage = () => {
  const [country, setCountry] = useState("Bangladesh");
  const [timeZone, setTimeZone] = useState("Asia/Dhaka");
  const [dateFormat, setDateFormat] = useState("DD/MM/YYYY");
  const [appearance, setAppearance] = useState<AppearancePreferences>({
    ...DEFAULT_APPEARANCE,
  });
  const [systemDark, setSystemDark] = useState(false);
  const [preferencesLoaded, setPreferencesLoaded] = useState(false);
  const [notifs, setNotifs] = useState({
    push: true,
    email: true,
    opportunity: true,
    community: true,
  });
  const [subjects, setSubjects] = useState(["Computer Science", "Study Abroad"]);
  const [addingSubject, setAddingSubject] = useState(false);
  const [newSubject, setNewSubject] = useState("");
  const [a11y, setA11y] = useState({
    highContrast: true,
    reducedMotion: true,
    screenReader: true,
  });
  const [textScaling, setTextScaling] = useState("Normal");
  const updateAppearance = (patch: Partial<AppearancePreferences>) =>
    setAppearance((current) => ({ ...current, ...patch }));

  useEffect(() => {
    try {
      const saved = localStorage.getItem(APPEARANCE_KEY);

      if (saved) {
        const data = JSON.parse(saved);
        setAppearance({
          themeMode: ["light", "dark", "system"].includes(data.themeMode)
            ? data.themeMode
            : DEFAULT_APPEARANCE.themeMode,
          accentId: ACCENTS.some((accent) => accent.id === data.accentId)
            ? data.accentId
            : DEFAULT_APPEARANCE.accentId,
          fontSize: ["Small", "Normal", "Large"].includes(data.fontSize)
            ? data.fontSize
            : DEFAULT_APPEARANCE.fontSize,
          eyeProtection:
            data.eyeProtection ?? DEFAULT_APPEARANCE.eyeProtection,
          eyeWarmth:
            typeof data.eyeWarmth === "number"
              ? Math.min(100, Math.max(0, data.eyeWarmth))
              : DEFAULT_APPEARANCE.eyeWarmth,
          eyeSchedule: data.eyeSchedule ?? DEFAULT_APPEARANCE.eyeSchedule,
          eyeStart: data.eyeStart ?? DEFAULT_APPEARANCE.eyeStart,
          eyeEnd: data.eyeEnd ?? DEFAULT_APPEARANCE.eyeEnd,
        });
      }
    } catch (error) {
      console.error("Failed to load appearance preferences:", error);
    } finally {
      setPreferencesLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (preferencesLoaded) saveAppearance(appearance);
  }, [preferencesLoaded, appearance]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (event: MediaQueryListEvent) =>
      setSystemDark(event.matches);

    setSystemDark(mediaQuery.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const {
    themeMode,
    accentId,
    fontSize,
    eyeProtection,
    eyeWarmth,
    eyeSchedule,
    eyeStart,
    eyeEnd,
  } = appearance;
  const dark =
    themeMode === "dark" || (themeMode === "system" && systemDark);
  const accent = ACCENTS.find((item) => item.id === accentId) ?? ACCENTS[1];
  const textScale =
    fontSize === "Small" || textScaling === "90%"
      ? "text-[92%]"
      : fontSize === "Large" || textScaling === "110%"
        ? "text-[106%]"
        : textScaling === "125%"
          ? "text-[114%]"
          : "text-base";
  const fieldClass = `w-full appearance-none rounded-xl border py-1.5 pr-8 text-xs sm:text-sm font-medium transition-colors focus:outline-none ${
    dark
      ? "border-slate-700 bg-slate-800/90 text-slate-100"
      : "border-slate-200 bg-white/90 text-[#1E2B4D] shadow-2xs"
  }`;

  const addSubject = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = newSubject.trim();

    if (value && !subjects.includes(value)) {
      setSubjects((current) => [...current, value]);
    }

    setNewSubject("");
    setAddingSubject(false);
  };

  const generalFields = [
    {
      label: "Country & Region",
      value: country,
      setValue: setCountry,
      icon: <span className="text-sm">🇧🇩</span>,
      options: ["Bangladesh", "United States", "United Kingdom", "Canada"],
    },
    {
      label: "Time Zone",
      value: timeZone,
      setValue: setTimeZone,
      icon: <Clock className="h-4 w-4 text-slate-400" />,
      options: ["Asia/Dhaka", "UTC", "America/New_York", "Europe/London"],
    },
    {
      label: "Date Format",
      value: dateFormat,
      setValue: setDateFormat,
      icon: <Calendar className="h-4 w-4 text-slate-400" />,
      options: ["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"],
    },
  ];

  return (
    <div
      className={`min-h-screen px-4 py-8 font-sans transition-colors sm:px-6 lg:px-8 ${textScale} ${
        dark ? "bg-[#090F1E] text-slate-100" : "bg-[#EEF3FC] text-[#0F1B3D]"
      }`}
    >
      <div className="mx-auto max-w-5xl">
        <div className="relative mb-8 overflow-hidden rounded-4xl">
          <div
            className="pointer-events-none absolute inset-0 transition-all duration-500"
            style={{
              backgroundColor: accent.hex,
              opacity: 0.35,
              mixBlendMode: "color",
            }}
          />
          <div
            className="pointer-events-none absolute inset-0 transition-all duration-500"
            style={{
              background: `linear-gradient(135deg, ${accent.hex}35, transparent 70%)`,
            }}
          />
        </div>

        <header className="mb-7 flex items-center gap-4">
          <div
            style={{ backgroundColor: accent.hex }}
            className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md transition-colors"
          >
            <IoSettingsSharp className="h-7 w-7" strokeWidth={2.2} />
          </div>
          <div>
            <h1
              className={`text-2xl font-bold tracking-tight sm:text-[26px] ${
                dark ? "text-white" : "text-[#0B1536]"
              }`}
            >
              Settings
            </h1>
            <p
              className={`text-sm font-medium ${
                dark ? "text-slate-400" : "text-[#4A597D]"
              }`}
            >
              Customize your Global Students experience
            </p>
          </div>
        </header>

        <div className="space-y-4">
          <Card
            icon={<Globe className="h-6 w-6" style={{ color: accent.hex }} />}
            title="General Settings"
            desc="Language, region, and time preferences"
            dark={dark}
          >
            <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
              {generalFields.map(({ label, value, setValue, icon, options }) => (
                <Field key={label} label={label} dark={dark}>
                  <select
                    value={value}
                    onChange={(event) => setValue(event.target.value)}
                    className={`${fieldClass} pl-9`}
                  >
                    {options.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2">
                    {icon}
                  </span>
                </Field>
              ))}
            </div>
          </Card>

          <Card
            icon={<Palette className="h-6 w-6" style={{ color: accent.hex }} />}
            title="Appearance"
            desc="Make your workspace feel like yours"
            dark={dark}
          >
            <div className="w-full space-y-7">
              <section>
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold">Theme</h3>
                    <p className="mt-1 text-xs text-slate-400">
                      Choose your display preference
                    </p>
                  </div>
                  <span className="text-xs font-medium capitalize text-slate-400">
                    {themeMode}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {THEME_OPTIONS.map(({ id, label }) => {
                    const active = themeMode === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() =>
                          updateAppearance({ themeMode: id as ThemeMode })
                        }
                        style={active ? { borderColor: accent.hex } : undefined}
                        className={`rounded-xl border p-3 text-left transition-all ${
                          active
                            ? dark
                              ? "bg-slate-800 shadow-sm"
                              : "bg-white shadow-sm"
                            : dark
                              ? "border-slate-700 bg-slate-800/40 hover:bg-slate-800"
                              : "border-slate-200 bg-slate-50 hover:bg-white"
                        }`}
                      >
                        <ThemePreview id={id} accent={accent.hex} />
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold">{label}</span>
                          {active && (
                            <Check
                              className="h-4 w-4"
                              style={{ color: accent.hex }}
                            />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              <section className={`border-t pt-6 ${dark ? "border-slate-700" : "border-slate-200"}`}>
                <div className="mb-4">
                  <h3 className="text-sm font-bold">Accent Color</h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Personalize buttons, highlights and active elements
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {ACCENTS.map((color) => {
                    const selected = accentId === color.id;
                    return (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() => updateAppearance({ accentId: color.id })}
                        aria-label={`${color.id} accent color`}
                        aria-pressed={selected}
                        className={`flex items-center gap-2.5 rounded-xl border p-2.5 transition-all ${
                          selected
                            ? dark
                              ? "bg-slate-800"
                              : "bg-white shadow-sm"
                            : dark
                              ? "border-slate-700 hover:bg-slate-800"
                              : "border-slate-200 hover:bg-slate-50"
                        }`}
                        style={selected ? { borderColor: accent.hex } : undefined}
                      >
                        <span
                          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                          style={{ backgroundColor: color.hex }}
                        >
                          {selected && <Check className="h-3 w-3 text-white" />}
                        </span>
                        <span className="text-xs font-medium capitalize">
                          {color.id}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              <section className={`border-t pt-6 ${dark ? "border-slate-700" : "border-slate-200"}`}>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-bold">Font Size</h3>
                    <p className="mt-1 text-xs text-slate-400">
                      Adjust text for comfortable reading
                    </p>
                  </div>
                  <select
                    value={fontSize}
                    onChange={(event) =>
                      updateAppearance({ fontSize: event.target.value })
                    }
                    className={`${fieldClass} w-32 px-3`}
                  >
                    {["Small", "Normal", "Large"].map((size) => (
                      <option key={size}>{size}</option>
                    ))}
                  </select>
                </div>
              </section>

              <section
                className={`rounded-2xl border p-4 ${
                  dark
                    ? "border-slate-700 bg-slate-800/50"
                    : "border-slate-200 bg-slate-50"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10">
                      <Eye className="h-5 w-5 text-amber-500" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold">Eye Protection</h3>
                      <p className="mt-1 text-xs text-slate-400">
                        Reduce blue light and screen glare
                      </p>
                    </div>
                  </div>
                  <Toggle
                    checked={eyeProtection}
                    onChange={(value) =>
                      updateAppearance({ eyeProtection: value })
                    }
                    accent={accent.hex}
                    dark={dark}
                  />
                </div>

                {eyeProtection && (
                  <div className="mt-5">
                    <div className="mb-2 flex justify-between">
                      <span className="text-xs font-medium">
                        Warmth Intensity
                      </span>
                      <span className="text-xs font-semibold text-amber-500">
                        {eyeWarmth}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="5"
                      value={eyeWarmth}
                      onChange={(event) =>
                        updateAppearance({
                          eyeWarmth: Number(event.target.value),
                        })
                      }
                      className="w-full accent-amber-500"
                    />
                  </div>
                )}

                <div className={`mt-4 border-t pt-4 ${dark ? "border-slate-700" : "border-slate-200"}`}>
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold">Automatic Schedule</p>
                      <p className="mt-1 text-xs text-slate-400">
                        Turn on Eye Protection at specific times
                      </p>
                    </div>
                    <Toggle
                      checked={eyeSchedule}
                      onChange={(value) =>
                        updateAppearance({ eyeSchedule: value })
                      }
                      accent={accent.hex}
                      dark={dark}
                    />
                  </div>
                  {eyeSchedule && (
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      {(
                        [
                          ["Start Time", "eyeStart", eyeStart],
                          ["End Time", "eyeEnd", eyeEnd],
                        ] as const
                      ).map(([label, key, value]) => (
                        <div key={key}>
                          <Label text={label} dark={dark} />
                          <input
                            type="time"
                            value={value}
                            onChange={(event) =>
                              updateAppearance({ [key]: event.target.value })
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
          </Card>

          <Card
            icon={<Bell className="h-6 w-6" style={{ color: accent.hex, fill: accent.hex }} />}
            title="Notifications"
            desc="Choose what notifications you want"
            dark={dark}
          >
            <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-4">
              {NOTIFICATION_OPTIONS.map(([key, top, bottom]) => (
                <label key={key} className="flex cursor-pointer select-none items-center gap-2.5">
                  <Toggle
                    checked={notifs[key]}
                    onChange={(value) =>
                      setNotifs((current) => ({ ...current, [key]: value }))
                    }
                    accent={accent.hex}
                    dark={dark}
                  />
                  <span
                    className={`text-xs font-semibold leading-tight ${
                      dark ? "text-slate-200" : "text-[#1E2B4D]"
                    }`}
                  >
                    {top}<br />{bottom}
                  </span>
                </label>
              ))}
            </div>
          </Card>

          <Card
            icon={<Heart className="h-6 w-6" style={{ color: accent.hex, fill: accent.hex }} />}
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
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                      dark
                        ? "border-slate-700 bg-slate-800 text-slate-200"
                        : "border-[#C9DAFB] bg-[#E3ECFD] text-[#1447B8]"
                    }`}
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
                      className={`rounded-full border px-3 py-1 text-xs focus:outline-none ${
                        dark
                          ? "border-slate-600 bg-slate-800 text-white"
                          : "border-blue-300 bg-white"
                      }`}
                    />
                    <button
                      type="submit"
                      style={{ backgroundColor: accent.hex }}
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
                    className={`inline-flex items-center gap-1 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                      dark
                        ? "border-slate-700 bg-slate-800 text-slate-200"
                        : "border-slate-200 bg-white text-[#1E2B4D]"
                    }`}
                  >
                    <Plus className="h-3.5 w-3.5 text-slate-400" />
                    Add More
                  </button>
                )}
              </div>
            </div>
          </Card>

          <Card
            icon={<PersonStanding className="h-7 w-7" style={{ color: accent.hex }} />}
            title="Accessibility"
            desc="Make Global Students more accessible"
            dark={dark}
          >
            <div className="flex w-full flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-6">
                {ACCESSIBILITY_OPTIONS.map(([key, label]) => (
                  <label key={key} className="inline-flex cursor-pointer items-center gap-2.5">
                    <Toggle
                      checked={a11y[key]}
                      onChange={(value) =>
                        setA11y((current) => ({ ...current, [key]: value }))
                      }
                      accent={accent.hex}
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
              <Field label="Text Scaling" dark={dark} className="min-w-32.5">
                <select
                  value={textScaling}
                  onChange={(event) => setTextScaling(event.target.value)}
                  className={`${fieldClass} px-3.5`}
                >
                  {["90%", "Normal", "110%", "125%"].map((size) => (
                    <option key={size}>{size}</option>
                  ))}
                </select>
              </Field>
            </div>
          </Card>
        </div>

        <footer
          className={`mt-8 flex items-center justify-center gap-2 text-xs font-semibold sm:text-sm ${
            dark ? "text-slate-300" : "text-[#1E2B4D]"
          }`}
        >
          <span
            style={{ backgroundColor: accent.hex }}
            className="inline-flex h-5 w-5 items-center justify-center rounded-full text-white"
          >
            <Info className="h-3.5 w-3.5" />
          </span>
          <span>Your preferences are saved automatically</span>
        </footer>
      </div>
    </div>
  );
};

export default SettingsPage;

const Card = ({
  icon,
  title,
  desc,
  dark,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  dark: boolean;
  children: React.ReactNode;
}) => (
  <section
    className={`rounded-2xl border px-5 py-5 transition-colors sm:px-7 ${
      dark
        ? "border-slate-800 bg-slate-900/80"
        : "border-white/80 bg-[#F7FAFF]/90 shadow-[0_4px_20px_-4px_rgba(20,56,130,0.06)]"
    }`}
  >
    <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-8">
      <div className="flex shrink-0 items-center gap-4 lg:w-67.5">
        <div
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full border ${
            dark
              ? "border-slate-700 bg-slate-800"
              : "border-white bg-linear-to-b from-white to-[#EBF1FD] shadow-sm"
          }`}
        >
          {icon}
        </div>
        <div>
          <h2
            className={`text-base font-bold ${
              dark ? "text-white" : "text-[#0B1536]"
            }`}
          >
            {title}
          </h2>
          <p
            className={`mt-0.5 text-xs ${
              dark ? "text-slate-400" : "text-[#546488]"
            }`}
          >
            {desc}
          </p>
        </div>
      </div>
      <div className="flex flex-1 items-center">{children}</div>
    </div>
  </section>
);

const Label = ({ text, dark }: { text: string; dark: boolean }) => (
  <span
    className={`mb-1.5 block text-xs font-semibold ${
      dark ? "text-slate-300" : "text-[#1E2B4D]"
    }`}
  >
    {text}
  </span>
);

const Field = ({
  label,
  dark,
  className = "",
  children,
}: {
  label: string;
  dark: boolean;
  className?: string;
  children: React.ReactNode;
}) => (
  <div className={className}>
    <Label text={label} dark={dark} />
    <div className="relative">
      {children}
      <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
    </div>
  </div>
);

const Toggle = ({
  checked,
  onChange,
  accent,
  dark,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  accent: string;
  dark: boolean;
}) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    onClick={() => onChange(!checked)}
    style={{
      backgroundColor: checked ? accent : dark ? "#334155" : "#CBD5E1",
    }}
    className="relative inline-flex h-5.5 w-10 items-center rounded-full p-0.5 transition-colors"
  >
    <span
      className={`inline-block h-4 w-4 rounded-full bg-white shadow-2xs transition-transform ${
        checked ? "translate-x-4.5" : "translate-x-0.5"
      }`}
    />
  </button>
);

const ThemePreview = ({
  id,
  accent,
}: {
  id: ThemeMode;
  accent: string;
}) => (
  <div
    className={`mb-3 flex h-12 gap-1.5 rounded-lg p-2 ${
      id === "dark" ? "bg-slate-950" : "bg-slate-200"
    }`}
  >
    <div
      className={`w-1/4 rounded ${
        id === "dark" ? "bg-slate-700" : "bg-white"
      }`}
    />
    <div
      className={`flex-1 rounded ${
        id === "dark" ? "bg-slate-800" : "bg-white"
      }`}
    >
      <div
        className="ml-2 mt-2 h-2 w-1/2 rounded-full"
        style={{ backgroundColor: accent }}
      />
      <div
        className={`ml-2 mt-1 h-1.5 w-2/3 rounded-full ${
          id === "dark" ? "bg-slate-600" : "bg-slate-200"
        }`}
      />
    </div>
  </div>
);
