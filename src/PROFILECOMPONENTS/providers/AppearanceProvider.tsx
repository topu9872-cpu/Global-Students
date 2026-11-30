
"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  ACCENTS,
  APPEARANCE_KEY,
  DEFAULT_APPEARANCE,
} from "@/PROFILECOMPONENTS/providers/appearancePreferences";

const DEFAULTS = {
  ...DEFAULT_APPEARANCE,
} as {
  themeMode: "light" | "dark" | "system";
  accentId: string;
  fontSize: "Small" | "Normal" | "Large";
  eyeProtection: boolean;
  eyeWarmth: number;
  eyeSchedule: boolean;
  eyeStart: string;
  eyeEnd: string;
};

type Preferences = typeof DEFAULTS;

export function AppearanceProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<Preferences>(DEFAULTS);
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
    const customEvent = event as CustomEvent<Partial<Preferences>>;

    setPreferences((current) => ({
      ...current,
      ...customEvent.detail,
    }));
  };

  const syncStorage = (event: StorageEvent) => {
    if (
      event.key !== APPEARANCE_KEY ||
      !event.newValue
    ) {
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
        `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`
      );
    };

    update();
    const timer = window.setInterval(update, 30_000);

    return () => window.clearInterval(timer);
  }, []);

  const dark =
    preferences.themeMode === "dark" ||
    (preferences.themeMode === "system" && systemDark);

  const accent =
    ACCENTS.find((item) => item.id === preferences.accentId) ?? ACCENTS[0];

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

  const eyeActive = preferences.eyeProtection || Boolean(scheduled);

  // Apply settings globally
  useEffect(() => {
    if (!loaded) return;

    const root = document.documentElement;

root.style.setProperty("--page-bg", dark ? "#020617" : "#EEF3FC");
root.style.setProperty("--card-bg", dark ? "#0f172a" : "#F7FAFF");
root.style.setProperty("--text-primary", dark ? "#ffffff" : "#0B1536");
root.style.setProperty("--text-secondary", dark ? "#cbd5e1" : "#546488");
root.style.setProperty("--border-color", dark ? "#334155" : "#e2e8f0");
root.style.setProperty("--accent-color", accent.hex);

    root.classList.toggle("dark", dark);
    root.dataset.theme = dark ? "dark" : "light";

    root.style.setProperty(
      "--app-font-size",
      preferences.fontSize === "Small"
        ? "14px"
        : preferences.fontSize === "Large"
          ? "18px"
          : "16px"
    );

    root.style.setProperty(
      "--eye-warmth",
      eyeActive ? String(preferences.eyeWarmth / 100) : "0"
    );
  }, [loaded, dark, accent, preferences.fontSize, preferences.eyeWarmth, eyeActive]);

  return (
    <>
      {children}

      {loaded && eyeActive && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50"
          style={{
            backgroundColor: `rgba(255, 165, 60, ${preferences.eyeWarmth / 100 * 0.22})`,
            mixBlendMode: "multiply",
          }}
        />
      )}

   {/* Global settings controller for the Settings page */}
      <div
        id="appearance-controller"
        hidden
        data-preferences={JSON.stringify(preferences)}
      /> 
    </>
  );
}
