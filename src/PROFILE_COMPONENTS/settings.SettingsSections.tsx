"use client";

import {
  Calendar,
  Check,
  ChevronDown,
  Globe,
  Languages,
  Search,
} from "lucide-react";
import { useState } from "react";
import type {
  GeneralSettingsField,
  GeneralSettingsSectionProps,
  SettingsCardProps,
  SettingsDropdownProps,
  SettingsFieldProps,
  SettingsLabelProps,
  SettingsToggleProps,
  ThemePreviewProps,
} from "@/DASHBOARDCOMPONENTS/Dashboard_Types.ts/Profile_Types/SettingsPage";
import {
  COUNTRY_OPTIONS,
  DATE_FORMATS,
  formatDate,
  LANGUAGE_OPTIONS,
} from "@/PROFILE_COMPONENTS/General_Settings";

export const getSettingsFieldClass = (dark: boolean) =>
  `h-11 w-full rounded-xl border px-3 text-sm font-medium text-(--text-primary) shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-color) focus-visible:ring-offset-2 ${
    dark
      ? "border-slate-700 bg-slate-800 shadow-none hover:border-slate-500 focus-visible:ring-offset-slate-900"
      : "border-slate-200 bg-white hover:border-slate-300 focus-visible:ring-offset-white"
  }`;

const getSettingsDropdownButtonClass =
  "flex h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-(--border-color) bg-(--card-bg) px-3 text-left text-sm font-medium text-(--text-primary) shadow-sm transition-colors hover:border-(--accent-color) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-color) focus-visible:ring-offset-2";

export const SettingsDropdown = ({
  label,
  value,
  options,
  onChange,
  icon,
  className = "",
}: SettingsDropdownProps) => {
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
        className={getSettingsDropdownButtonClass}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          {icon}
          <span className="truncate">{selected?.label ?? value}</span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-(--text-secondary) transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {open && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-(--border-color) bg-(--card-bg) text-(--text-primary) shadow-xl">
          {searchable && (
            <label className="flex items-center gap-2 border-b border-(--border-color) bg-(--page-bg) p-2 text-(--text-secondary)">
              <Search aria-hidden="true" className="h-4 w-4 shrink-0" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={`Search ${label.toLowerCase()}...`}
                aria-label={`Search ${label}`}
                className="min-w-0 flex-1 bg-transparent text-sm text-(--text-primary) outline-none placeholder:text-(--text-secondary)"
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
                    ? "font-semibold text-(--accent-color)"
                    : "text-(--text-primary) hover:bg-(--page-bg)"
                }`}
                style={
                  option.value === value
                    ? {
                        backgroundColor:
                          "color-mix(in srgb, var(--accent-color) 12%, var(--card-bg))",
                      }
                    : undefined
                }
              >
                <span className="truncate">{option.label}</span>
                {option.value === value && (
                  <Check className="h-4 w-4 shrink-0 text-(--accent-color)" />
                )}
              </button>
            ))}
            {!filteredOptions.length && (
              <p className="p-4 text-center text-sm text-(--text-secondary)">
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
  compact = false,
}: SettingsCardProps) => (
  <section
    className={`rounded-2xl border transition-colors ${
      compact ? "px-4 py-4 sm:px-5" : "px-5 py-5 sm:px-7"
    } ${
      dark
        ? "border-slate-800 bg-slate-900/80"
        : "border-white/80 bg-[#F7FAFF]/90 shadow-[0_4px_20px_-4px_rgba(20,56,130,0.06)]"
    }`}
  >
    <div
      className={`flex flex-col lg:flex-row lg:items-center ${
        compact ? "gap-4 lg:gap-6" : "gap-5 lg:gap-8"
      }`}
    >
      <div className="flex shrink-0 items-center gap-4 lg:w-67.5">
        <div
          className={`flex ${
            compact ? "h-12 w-12" : "h-14 w-14"
          } shrink-0 items-center justify-center rounded-full border ${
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

export const SettingsLabel = ({ text, dark }: SettingsLabelProps) => (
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
}: SettingsFieldProps) => (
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
}: SettingsToggleProps) => (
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

export const ThemePreview = ({ id, accent }: ThemePreviewProps) => (
  <div
    className={`mb-3 flex h-12 gap-1.5 rounded-lg p-2 ${
      id === "dark" ? "bg-slate-950" : "bg-slate-200"
    }`}
  >
    <div
      className={`w-1/4 rounded ${id === "dark" ? "bg-slate-700" : "bg-white"}`}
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

export const GeneralSettingsSection = ({
  settings,
  dark,
  accent,
  onUpdate,
}: GeneralSettingsSectionProps) => {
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
};
