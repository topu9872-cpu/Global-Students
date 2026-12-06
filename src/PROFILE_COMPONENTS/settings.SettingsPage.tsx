"use client";

import { useEffect, useState } from "react";
import {
  ACCENTS,
  APPEARANCE_KEY,
  DEFAULT_APPEARANCE,
  normalizeAppearancePreferences,
  readAppearancePreferences,
} from "@/PROFILE_COMPONENTS/providers/appearancePreferences";
import { useHydrated } from "@/PROFILE_COMPONENTS/providers/settings.AppearanceProvider";
import { Info } from "lucide-react";
import { IoSettingsSharp } from "react-icons/io5";
import {
  GENERAL_SETTINGS_KEY,
  readGeneralSettings,
} from "@/PROFILE_COMPONENTS/General_Settings";
import type {
  AppearancePreferences,
  GeneralSettings,
} from "@/DASHBOARDCOMPONENTS/Dashboard_Types.ts/Profile_Types/SettingsPage";
import { GeneralSettingsSection } from "@/PROFILE_COMPONENTS/settings.SettingsSections";
import { SettingsPreferenceSections } from "@/PROFILE_COMPONENTS/settings.SettingsPreferenceSections";

const getInitialAppearance = (): AppearancePreferences => {
  try {
    return readAppearancePreferences();
  } catch (error) {
    console.error("Failed to load appearance preferences:", error);
    return normalizeAppearancePreferences(DEFAULT_APPEARANCE);
  }
};

const saveAppearance = (preferences: AppearancePreferences) => {
  try {
    localStorage.setItem(APPEARANCE_KEY, JSON.stringify(preferences));
    window.dispatchEvent(
      new CustomEvent("global-students:appearance-change", {
        detail: preferences,
      }),
    );
  } catch (error) {
    console.error("Failed to save appearance preferences:", error);
  }
};

const SettingsPage = () => {
  const [generalSettings, setGeneralSettings] = useState(readGeneralSettings);
  const [appearance, setAppearance] = useState(getInitialAppearance);
  const [systemDark, setSystemDark] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches,
  );
  const preferencesLoaded = useHydrated();

  const updateAppearance = (patch: Partial<AppearancePreferences>) =>
    setAppearance((current) => ({ ...current, ...patch }));
  const updateGeneralSetting = (key: keyof GeneralSettings, value: string) =>
    setGeneralSettings((current) => ({ ...current, [key]: value }));

  useEffect(() => {
    if (preferencesLoaded) saveAppearance(appearance);
  }, [appearance, preferencesLoaded]);

  useEffect(() => {
    if (!preferencesLoaded) return;
    try {
      localStorage.setItem(
        GENERAL_SETTINGS_KEY,
        JSON.stringify(generalSettings),
      );
    } catch (error) {
      console.error("Failed to save general settings:", error);
    }
  }, [generalSettings, preferencesLoaded]);

  useEffect(() => {
    document.documentElement.lang = generalSettings.language;
  }, [generalSettings.language]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (event: MediaQueryListEvent) =>
      setSystemDark(event.matches);

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const dark =
    appearance.themeMode === "dark" ||
    (appearance.themeMode === "system" && systemDark);
  const selectedAccent =
    ACCENTS.find((item) => item.id === appearance.accentId) ?? ACCENTS[1];
  const accent = dark ? selectedAccent.darkHex : selectedAccent.lightHex;

  if (!preferencesLoaded) {
    return (
      <div
        className="min-h-screen"
        style={{ backgroundColor: "var(--page-bg)" }}
      />
    );
  }

  return (
    <main
      className={`min-h-screen px-4 font-sans transition-colors sm:px-6 lg:px-8 ${
        dark ? "bg-[#090F1E] text-slate-100" : "bg-[#EEF3FC] text-[#0F1B3D]"
      }`}
    >
      <div className="mx-auto max-w-5xl">
        <div className="relative mb-8 overflow-hidden rounded-4xl">
          <div
            className="pointer-events-none absolute inset-0 transition-all duration-500"
            style={{
              backgroundColor: accent,
              opacity: 0.35,
              mixBlendMode: "color",
            }}
          />
          <div
            className="pointer-events-none absolute inset-0 transition-all duration-500"
            style={{
              background: `linear-gradient(135deg, ${accent}35, transparent 70%)`,
            }}
          />
        </div>
        <header className="mb-7 flex items-center gap-4">
          <div
            style={{ backgroundColor: accent }}
            className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md transition-colors"
          >
            <IoSettingsSharp className="h-7 w-7" strokeWidth={2.2} />
          </div>
          <div>
            <h1
              className={`text-2xl font-bold tracking-tight sm:text-(length:--font-size-26) ${
                dark ? "text-white" : "text-[#0B1536]"
              }`}
            >
              Settings
            </h1>
            {}
            <p
              className={`hidden text-sm font-medium md:block ${
                dark ? "text-slate-400" : "text-[#4A597D]"
              }`}
            >
              Customize your Global Students experience
            </p>
          </div>
        </header>
        <div className="space-y-4">
          <GeneralSettingsSection
            settings={generalSettings}
            dark={dark}
            accent={accent}
            onUpdate={updateGeneralSetting}
          />
          <SettingsPreferenceSections
            appearance={appearance}
            dark={dark}
            accent={accent}
            onAppearanceChange={updateAppearance}
          />
        </div>
        <footer
          className={`mt-8 flex items-center justify-center gap-2 text-xs font-semibold sm:text-sm ${
            dark ? "text-slate-300" : "text-[#1E2B4D]"
          }`}
        >
          <span
            style={{ backgroundColor: accent }}
            className="inline-flex h-5 w-5 items-center justify-center rounded-full text-white"
          >
            <Info className="h-3.5 w-3.5" />
          </span>
          <span>Your preferences are saved automatically</span>
        </footer>
      </div>
    </main>
  );
};

export default SettingsPage;
