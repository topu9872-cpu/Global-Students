"use client";

import { useEffect, useState } from "react";
import {
  ACCENTS,
  APPEARANCE_KEY,
  DEFAULT_APPEARANCE,
} from "@/PROFILE_COMPONENTS/providers/appearancePreferences";
import { Info } from "lucide-react";
import { IoSettingsSharp } from "react-icons/io5";
import {
  GENERAL_SETTINGS_KEY,
  readGeneralSettings,
} from "@/PROFILE_COMPONENTS/General_Settings";
import type {
  AppearancePreferences,
  GeneralSettings,
} from "@/PROFILE_COMPONENTS/Profile_Types/SettingsPage";
import {
  GeneralSettingsSection,
} from "@/PROFILE_COMPONENTS/settings.SettingsSections";
import { SettingsPreferenceSections } from "@/PROFILE_COMPONENTS/settings.SettingsPreferenceSections";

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
  const [generalSettings, setGeneralSettings] = useState(readGeneralSettings);
  const [appearance, setAppearance] = useState<AppearancePreferences>({
    ...DEFAULT_APPEARANCE,
  });
  const [systemDark, setSystemDark] = useState(false);
  const [preferencesLoaded, setPreferencesLoaded] = useState(false);
  const [textScaling, setTextScaling] = useState("Normal");

  const updateAppearance = (patch: Partial<AppearancePreferences>) =>
    setAppearance((current) => ({ ...current, ...patch }));
  const updateGeneralSetting = (key: keyof GeneralSettings, value: string) =>
    setGeneralSettings((current) => ({ ...current, [key]: value }));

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

    setSystemDark(mediaQuery.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const dark =
    appearance.themeMode === "dark" ||
    (appearance.themeMode === "system" && systemDark);
  const selectedAccent =
    ACCENTS.find((item) => item.id === appearance.accentId) ?? ACCENTS[1];
  const accent = dark ? selectedAccent.darkHex : selectedAccent.lightHex;
  const textScale =
    textScaling === "90%"
      ? "text-[92%]"
      : textScaling === "110%"
        ? "text-[106%]"
        : textScaling === "125%"
          ? "text-[114%]"
          : "text-base";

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
      className={`min-h-screen px-4 py-8 font-sans transition-colors sm:px-6 lg:px-8 ${textScale} ${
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
            textScaling={textScaling}
            onTextScalingChange={setTextScaling}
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
