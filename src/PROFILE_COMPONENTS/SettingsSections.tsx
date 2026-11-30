"use client";

import {
  Calendar,
  Check,
  ChevronDown,
  Globe,
  Languages,
  Search,
} from "lucide-react";
import {
  useState,
  type ReactNode,
} from "react";
import {
  COUNTRY_OPTIONS,
  DATE_FORMATS,
  formatDate,
  LANGUAGE_OPTIONS,
  type GeneralSettings,
} from "@/PROFILE_COMPONENTS/General_Settings";

export type ThemeMode = "light" | "dark" | "system";

export type AppearancePreferences = {
  themeMode: ThemeMode;
  accentId: string;
  fontSize: string;
  eyeProtection: boolean;
  eyeWarmth: number;
  eyeSchedule: boolean;
  eyeStart: string;
  eyeEnd: string;
};

export const getSettingsFieldClass = (dark: boolean) =>
  `h-11 w-full rounded-xl border px-3 text-sm font-medium shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-color) focus-visible:ring-offset-2 ${
    dark
      ? "border-slate-700 bg-slate-800 text-slate-100 shadow-none hover:border-slate-500 focus-visible:ring-offset-slate-900"
      : "border-slate-200 bg-white text-[#1E2B4D] hover:border-slate-300 focus-visible:ring-offset-white"
  }`;

const getSettingsDropdownButtonClass = (dark: boolean) =>
  `${getSettingsFieldClass(dark)} flex cursor-pointer items-center justify-between gap-3 text-left`;

type SettingsDropdownOption = { value: string; label: string };
type GeneralSettingsField = {
  key: keyof GeneralSettings;
  label: string;
  icon: ReactNode;
  options: readonly SettingsDropdownOption[];
  hint?: string;
};

export const SettingsDropdown = ({
  label,
  value,
  options,
  onChange,
  dark,
  icon,
  className = "",
}: {
  label: string;
  value: string;
  options: readonly SettingsDropdownOption[];
  onChange: (value: string) => void;
  dark: boolean;
  icon?: ReactNode;
  className?: string;
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchable = options.length > 10;
  const selected = options.find((option) => option.value === value);
  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const close = () => {
    setOpen(false);
    setQuery("");
  };

  return (
    <div
      className={`relative min-w-0 ${className}`}
      onBlur={(event) => {
        if (
          !(event.relatedTarget instanceof Node) ||
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          close();
        }
      }}
      onKeyDown={(event) => event.key === "Escape" && close()}
    >
      <button
        type="button"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={getSettingsDropdownButtonClass(dark)}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          {icon}
          <span className="truncate">{selected?.label ?? value}</span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {open && (
        <div
          className={`absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border shadow-xl ${dark ? "border-slate-700 bg-slate-900" : "border-slate-200 bg-white"}`}
        >
          {searchable && (
            <label
              className={`flex items-center gap-2 border-b p-2 ${dark ? "border-slate-700 bg-slate-800 text-slate-300" : "border-slate-100 bg-slate-50 text-slate-500"}`}
            >
              <Search aria-hidden="true" className="h-4 w-4 shrink-0" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={`Search ${label.toLowerCase()}...`}
                aria-label={`Search ${label}`}
                className="min-w-0 flex-1 bg-transparent text-sm outline-none"
              />
            </label>
          )}
          <div
            role="listbox"
            aria-label={label}
            className="max-h-60 overflow-y-auto p-1.5"
          >
            {filteredOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={option.value === value}
                onClick={() => {
                  onChange(option.value);
                  close();
                }}
                className={`flex min-h-9 w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left text-sm ${
                  option.value === value
                    ? dark
                      ? "bg-slate-800 font-semibold text-white"
                      : "bg-blue-50 font-semibold text-[#1456F5]"
                    : dark
                      ? "text-slate-200 hover:bg-slate-800"
                      : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <span className="truncate">{option.label}</span>
                {option.value === value && (
                  <Check className="h-4 w-4 shrink-0 text-(--accent-color)" />
                )}
              </button>
            ))}
            {!filteredOptions.length && (
              <p className="p-4 text-center text-sm text-slate-500">
                No matching options
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export const SettingsCard = ({
  icon,
  title,
  desc,
  dark,
  children,
}: {
  icon: ReactNode;
  title: string;
  desc: string;
  dark: boolean;
  children: ReactNode;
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

export const SettingsLabel = ({
  text,
  dark,
}: {
  text: string;
  dark: boolean;
}) => (
  <span
    className={`mb-1.5 block text-xs font-semibold ${
      dark ? "text-slate-300" : "text-[#1E2B4D]"
    }`}
  >
    {text}
  </span>
);

export const SettingsField = ({
  label,
  dark,
  className = "",
  children,
}: {
  label: string;
  dark: boolean;
  className?: string;
  children: ReactNode;
}) => (
  <div className={className}>
    <SettingsLabel text={label} dark={dark} />
    {children}
  </div>
);

export const SettingsToggle = ({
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

export const ThemePreview = ({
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

export function GeneralSettingsSection({
  settings,
  dark,
  accent,
  onUpdate,
}: {
  settings: GeneralSettings;
  dark: boolean;
  accent: string;
  onUpdate: (key: keyof GeneralSettings, value: string) => void;
}) {
  const fields: GeneralSettingsField[] = [
    {
      key: "language",
      label: "Language",
      icon: <Languages className="h-4 w-4 text-slate-400" />,
      options: LANGUAGE_OPTIONS,
    },
    {
      key: "country",
      label: "Country & Region",
      icon: <Globe className="h-4 w-4 text-slate-400" />,
      options: COUNTRY_OPTIONS,
    },
    {
      key: "dateFormat",
      label: "Date Format",
      icon: <Calendar className="h-4 w-4 text-slate-400" />,
      options: DATE_FORMATS.map((value) => ({ value, label: value })),
      hint: `Example: ${formatDate(new Date(), settings.dateFormat)}`,
    },
  ];

  return (
    <SettingsCard
      icon={<Globe className="h-6 w-6" style={{ color: accent }} />}
      title="General Settings"
      desc="Language, country, and date preferences"
      dark={dark}
    >
      <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
        {fields.map(({ key, label, icon, options, hint }) => (
          <div key={label}>
            <SettingsField label={label} dark={dark}>
              <SettingsDropdown
                label={label}
                value={settings[key]}
                options={options}
                onChange={(value) => onUpdate(key, value)}
                dark={dark}
                icon={icon}
              />
            </SettingsField>
            {hint && (
              <p
                className={`mt-2 text-xs ${
                  dark ? "text-slate-400" : "text-slate-500"
                }`}
              >
                {hint}
              </p>
            )}
          </div>
        ))}
      </div>
    </SettingsCard>
  );
}
