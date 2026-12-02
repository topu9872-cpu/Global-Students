
"use client";

import { useEffect, useState } from "react";
import type {
  AppearanceProviderPreferences,
  AppearanceProviderProps,
} from "@/PROFILE_COMPONENTS/Profile_Types/AppearanceProvider";
import {
  ACCENTS,
  APPEARANCE_KEY,
  DEFAULT_APPEARANCE,
} from "@/PROFILE_COMPONENTS/providers/appearancePreferences";

const DEFAULTS: AppearanceProviderPreferences = {
  ...DEFAULT_APPEARANCE,
};

export const AppearanceProvider = ({
  children,
}: AppearanceProviderProps) => {
  const [preferences, setPreferences] =
    useState<AppearanceProviderPreferences>(DEFAULTS);

  const [loaded, setLoaded] = useState(false);
  const [systemDark, setSystemDark] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  // Load saved preferences
  useEffect(() => {
    try {
      const saved = localStorage.getItem(APPEARANCE_KEY);

      if (saved) {
        const data = JSON.parse(saved);

        setPreferences({
          ...DEFAULTS,
          ...data,
          accentId: ACCENTS.some((a) => a.id === data.accentId)
            ? data.accentId
            : DEFAULTS.accentId,
        });
      }
    } catch {
      localStorage.removeItem(APPEARANCE_KEY);
    }

    setLoaded(true);
  }, []);

  // Save preferences
  useEffect(() => {
    if (!loaded) return;

    localStorage.setItem(
      APPEARANCE_KEY,
      JSON.stringify(preferences)
    );
  }, [preferences, loaded]);

  // Sync preferences across components and browser tabs
  useEffect(() => {
    const syncPreferences = (event: Event) => {
      const customEvent =
        event as CustomEvent<Partial<AppearanceProviderPreferences>>;

      setPreferences((current) => ({
        ...current,
        ...customEvent.detail,
      }));
    };

    const syncStorage = (event: StorageEvent) => {
      if (event.key !== APPEARANCE_KEY || !event.newValue) {
        return;
      }

      try {
        const data = JSON.parse(event.newValue);

        setPreferences((current) => ({
          ...current,
          ...data,
        }));
      } catch {
        // Ignore invalid saved preferences
      }
    };

    window.addEventListener(
      "global-students:appearance-change",
      syncPreferences
    );

    window.addEventListener("storage", syncStorage);

    return () => {
      window.removeEventListener(
        "global-students:appearance-change",
        syncPreferences
      );

      window.removeEventListener("storage", syncStorage);
    };
  }, []);

  // Detect system theme
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const update = () => setSystemDark(media.matches);

    update();
    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, []);

  // Update local time for Eye Protection schedule
  useEffect(() => {
    const update = () => {
      const now = new Date();

      setCurrentTime(
        `${String(now.getHours()).padStart(2, "0")}:${String(
          now.getMinutes()
        ).padStart(2, "0")}`
      );
    };

    update();

    const timer = window.setInterval(update, 30_000);

    return () => window.clearInterval(timer);
  }, []);

  // Determine active theme
  const dark =
    preferences.themeMode === "dark" ||
    (preferences.themeMode === "system" && systemDark);

  // Get selected accent
  const accent =
    ACCENTS.find((item) => item.id === preferences.accentId) ??
    ACCENTS[0];

  // Theme-aware accent colors
  const accentColor = dark
    ? accent.darkHex
    : accent.lightHex;

  const accentSoft = dark
    ? accent.darkSoft
    : accent.lightSoft;

  // Eye Protection schedule
  const scheduled =
    preferences.eyeSchedule &&
    currentTime &&
    (preferences.eyeStart === preferences.eyeEnd
      ? true
      : preferences.eyeStart < preferences.eyeEnd
        ? currentTime >= preferences.eyeStart &&
          currentTime < preferences.eyeEnd
        : currentTime >= preferences.eyeStart ||
          currentTime < preferences.eyeEnd);

  const eyeActive =
    preferences.eyeProtection || Boolean(scheduled);

  // Apply settings globally
  useEffect(() => {
    if (!loaded) return;

    const root = document.documentElement;

    // Background and text colors
    root.style.setProperty(
      "--page-bg",
      dark ? "#020617" : "#EEF3FC"
    );

    root.style.setProperty(
      "--card-bg",
      dark ? "#0f172a" : "#F7FAFF"
    );

    root.style.setProperty(
      "--text-primary",
      dark ? "#ffffff" : "#0B1536"
    );

    root.style.setProperty(
      "--text-secondary",
      dark ? "#cbd5e1" : "#546488"
    );

    root.style.setProperty(
      "--border-color",
      dark ? "#334155" : "#e2e8f0"
    );

    // Dynamic accent colors
    root.style.setProperty("--accent-color", accentColor);
    root.style.setProperty("--accent-soft", accentSoft);

    // Theme class
    root.classList.toggle("dark", dark);

    root.dataset.theme = dark ? "dark" : "light";

    // Font size
    root.style.fontSize =
      preferences.fontSize === "Small"
        ? "14px"
        : preferences.fontSize === "Large"
          ? "18px"
          : "16px";

    // Eye Protection
    root.style.setProperty(
      "--eye-warmth",
      eyeActive
        ? String(preferences.eyeWarmth / 100)
        : "0"
    );
  }, [
    loaded,
    dark,
    accentColor,
    accentSoft,
    preferences.fontSize,
    preferences.eyeWarmth,
    eyeActive,
  ]);

  return (
    <>
      {children}

      {/* Eye Protection Overlay */}
      {loaded && eyeActive && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50"
          style={{
            backgroundColor: `rgba(255, 165, 60, ${
              (preferences.eyeWarmth / 100) * 0.22
            })`,
            mixBlendMode: dark ? "screen" : "multiply",
          }}
        />
      )}

      {/* Global Settings Controller */}
      <div
        id="appearance-controller"
        hidden
        data-preferences={JSON.stringify(preferences)}
      />
    </>
  );
};
