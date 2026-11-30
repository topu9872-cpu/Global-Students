import type { ReactNode } from "react";
import type { ThemeMode } from "./SettingsPage";

export type AppearanceProviderPreferences = {
  themeMode: ThemeMode;
  accentId: string;
  fontSize: "Small" | "Normal" | "Large";
  eyeProtection: boolean;
  eyeWarmth: number;
  eyeSchedule: boolean;
  eyeStart: string;
  eyeEnd: string;
};

export type AppearanceProviderProps = {
  children: ReactNode;
};
