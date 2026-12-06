import type { ReactNode } from "react";
import type { TextScaling, ThemeMode } from "./SettingsPage";

export type AppearanceProviderPreferences = {
  themeMode: ThemeMode;
  accentId: string;
  fontSize: "Small" | "Normal" | "Large";
  textScaling: TextScaling;
  eyeProtection: boolean;
  eyeWarmth: number;
  eyeSchedule: boolean;
  eyeStart: string;
  eyeEnd: string;
};

export type AppearanceProviderProps = {
  children: ReactNode;
};

export type AppearanceContextValue = {
  preferences: AppearanceProviderPreferences;
  dark: boolean;
  accentColor: string;
  accentSoft: string;
};
