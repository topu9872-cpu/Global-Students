import type { ReactNode } from "react";

export type DateFormat = "DD/MM/YYYY" | "MM/DD/YYYY" | "YYYY-MM-DD";

export type GeneralSettings = {
  language: string;
  country: string;
  dateFormat: DateFormat;
};

export type ThemeMode = "light" | "dark" | "system";
export type TextScaling = "90%" | "Normal" | "110%" | "125%";

export type AppearancePreferences = {
  themeMode: ThemeMode;
  accentId: string;
  fontSize: string;
  textScaling: TextScaling;
  eyeProtection: boolean;
  eyeWarmth: number;
  eyeSchedule: boolean;
  eyeStart: string;
  eyeEnd: string;
};

export type SettingsDropdownOption = {
  value: string;
  label: string;
};

export type GeneralSettingsField = {
  key: keyof GeneralSettings;
  label: string;
  icon: ReactNode;
  options: readonly SettingsDropdownOption[];
  hint?: string;
};

export type SettingsDropdownProps = {
  label: string;
  value: string;
  options: readonly SettingsDropdownOption[];
  onChange: (value: string) => void;
  icon?: ReactNode;
  className?: string;
};

export type SettingsCardProps = {
  icon: ReactNode;
  title: string;
  desc: string;
  dark: boolean;
  children: ReactNode;
  compact?: boolean;
};

export type SettingsLabelProps = {
  text: string;
  dark: boolean;
};

export type SettingsFieldProps = {
  label: string;
  dark: boolean;
  className?: string;
  children: ReactNode;
};

export type SettingsToggleProps = {
  checked: boolean;
  onChange: (value: boolean) => void;
  accent: string;
  dark: boolean;
};

export type ThemePreviewProps = {
  id: ThemeMode;
  accent: string;
};

export type GeneralSettingsSectionProps = {
  settings: GeneralSettings;
  dark: boolean;
  accent: string;
  onUpdate: (key: keyof GeneralSettings, value: string) => void;
};

export type SettingsPreferenceSectionsProps = {
  appearance: AppearancePreferences;
  dark: boolean;
  accent: string;
  onAppearanceChange: (patch: Partial<AppearancePreferences>) => void;
};
