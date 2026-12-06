"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";

import type {
  AppearanceContextValue,
  AppearanceProviderProps,
} from "@/DASHBOARDCOMPONENTS/Dashboard_Types.ts/Profile_Types/AppearanceProvider";

import {
  ACCENTS,
  APPEARANCE_KEY,
  DEFAULT_APPEARANCE,
  LEARNING_PLAN_SESSION_COLORS,
  normalizeAppearancePreferences,
  readAppearancePreferences,
} from "@/PROFILE_COMPONENTS/providers/appearancePreferences";

const subscribeToHydration = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

const AppearanceContext =
  createContext<AppearanceContextValue | null>(null);

export const useAppearance = () => {
  const context = useContext(AppearanceContext);

  if (!context) {
    throw new Error(
      "useAppearance must be used within AppearanceProvider",
    );
  }

  return context;
};

export const useHydrated = () =>
  useSyncExternalStore(
    subscribeToHydration,
    getClientSnapshot,
    getServerSnapshot,
  );

const isWithinEyeSchedule = (
  time: string,
  start: string,
  end: string,
) => {
  if (start === end) return true;

  return start < end
    ? time >= start && time < end
    : time >= start || time < end;
};

const getInitialPreferences = () => {
  try {
    return readAppearancePreferences();
  } catch (error) {
    console.error(
      "Failed to load appearance preferences:",
      error,
    );

    return normalizeAppearancePreferences(DEFAULT_APPEARANCE);
  }
};

export const AppearanceProvider = ({
  children,
}: AppearanceProviderProps) => {
  const [preferences, setPreferences] = useState(
    getInitialPreferences,
  );

  const loaded = useHydrated();

  const [systemDark, setSystemDark] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  // Save preferences
  useEffect(() => {
    if (!loaded) return;

    localStorage.setItem(
      APPEARANCE_KEY,
      JSON.stringify(preferences),
    );
  }, [preferences, loaded]);

  // Sync preferences across components and browser tabs
  useEffect(() => {
    const syncPreferences = (event: Event) => {
      const customEvent =
        event as CustomEvent<Record<string, unknown>>;

      setPreferences((current) =>
        normalizeAppearancePreferences({
          ...current,
          ...customEvent.detail,
        }),
      );
    };

    const syncStorage = (event: StorageEvent) => {
      if (
        event.key !== APPEARANCE_KEY ||
        !event.newValue
      ) {
        return;
      }

      try {
        const data: unknown = JSON.parse(event.newValue);

        setPreferences((current) =>
          normalizeAppearancePreferences({
            ...current,
            ...(typeof data === "object" && data !== null
              ? data
              : {}),
          }),
        );
      } catch {
        // Ignore invalid saved preferences
      }
    };

    window.addEventListener(
      "global-students:appearance-change",
      syncPreferences,
    );

    window.addEventListener("storage", syncStorage);

    return () => {
      window.removeEventListener(
        "global-students:appearance-change",
        syncPreferences,
      );

      window.removeEventListener(
        "storage",
        syncStorage,
      );
    };
  }, []);

  // Detect system theme
  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-color-scheme: dark)",
    );

    const update = () => setSystemDark(media.matches);

    update();

    media.addEventListener("change", update);

    return () =>
      media.removeEventListener("change", update);
  }, []);

  // Update local time for Eye Protection schedule
  useEffect(() => {
    const update = () => {
      const now = new Date();

      setCurrentTime(
        `${String(now.getHours()).padStart(2, "0")}:${String(
          now.getMinutes(),
        ).padStart(2, "0")}`,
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

  const accent =
    ACCENTS.find((item) => item.id === preferences.accentId) ??
    ACCENTS[0];

  const hasCustomAccent = accent.id !== "none";

  const accentColor = hasCustomAccent
    ? dark
      ? accent.darkHex
      : accent.lightHex
    : "";

  const accentSoft = hasCustomAccent
    ? dark
      ? accent.darkSoft
      : accent.lightSoft
    : "";

 const iconColor = hasCustomAccent
  ? accentColor
  : dark
    ? "#FFFFFF"
    : "#0B1536";

  const appearanceValue = useMemo(
    () => ({
      preferences,
      dark,
      accentColor,
      accentSoft,
      iconColor,
    }),
    [
      preferences,
      dark,
      accentColor,
      accentSoft,
      iconColor,
    ],
  );

  // Eye Protection schedule
  const scheduled =
    preferences.eyeSchedule &&
    currentTime &&
    isWithinEyeSchedule(
      currentTime,
      preferences.eyeStart,
      preferences.eyeEnd,
    );

  const eyeActive =
    preferences.eyeProtection || Boolean(scheduled);

  // Apply settings globally
  useEffect(() => {
    if (!loaded) return;

    const root = document.documentElement;

    // Background and text colors
    root.style.setProperty(
      "--page-bg",
      dark ? "#020617" : "#EEF3FC",
    );

    root.style.setProperty(
      "--card-bg",
      dark ? "#0F172A" : "#F7FAFF",
    );

    root.style.setProperty(
      "--text-primary",
      dark ? "#FFFFFF" : "#0B1536",
    );

    root.style.setProperty(
      "--text-secondary",
      dark ? "#CBD5E1" : "#546488",
    );

    root.style.setProperty(
      "--border-color",
      dark ? "#334155" : "#E2E8F0",
    );

    root.style.setProperty("--icon-color", iconColor);

    // Dynamic accent colors
    if (hasCustomAccent) {
      root.style.setProperty("--accent-color", accentColor);
      root.style.setProperty("--accent-soft", accentSoft);
      root.style.setProperty("--stat-learning", accentColor);
    } else {
      root.style.removeProperty("--accent-color");
      root.style.removeProperty("--accent-soft");
      root.style.removeProperty("--stat-learning");
    }

    // Learning plan session colors
    Object.entries(
      LEARNING_PLAN_SESSION_COLORS,
    ).forEach(([colorName, palettes]) => {
      const palette = dark
        ? palettes.dark
        : palettes.light;

      Object.entries(palette).forEach(
        ([property, color]) => {
          root.style.setProperty(
            `--learning-plan-session-${colorName}-${property}`,
            color,
          );
        },
      );
    });

    // Theme class
    root.classList.toggle("dark", dark);

    root.dataset.theme = dark ? "dark" : "light";

    // Font size
    root.style.removeProperty("font-size");

    root.style.setProperty(
      "--font-size-scale",
      preferences.fontSize === "Small"
        ? "0.875"
        : preferences.fontSize === "Large"
          ? "1.125"
          : "1",
    );

    // Text scaling
    root.style.setProperty(
      "--text-scaling-factor",
      preferences.textScaling === "90%"
        ? "0.9"
        : preferences.textScaling === "110%"
          ? "1.1"
          : preferences.textScaling === "125%"
            ? "1.25"
            : "1",
    );

    // Eye Protection
    root.style.setProperty(
      "--eye-warmth",
      eyeActive
        ? String(preferences.eyeWarmth / 100)
        : "0",
    );
  }, [
    loaded,
    dark,
    iconColor,
    hasCustomAccent,
    accentColor,
    accentSoft,
    preferences.fontSize,
    preferences.textScaling,
    preferences.eyeWarmth,
    eyeActive,
  ]);

  return (
    <>
      <AppearanceContext.Provider
        value={appearanceValue}
      >
        {children}
      </AppearanceContext.Provider>

      {/* Eye Protection Overlay */}
      {loaded && eyeActive && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50"
          style={{
            backgroundColor: `rgba(255, 165, 60, ${
              (preferences.eyeWarmth / 100) * 0.22
            })`,
            mixBlendMode: dark
              ? "screen"
              : "multiply",
          }}
        />
      )}

      {/* Global Settings Controller */}
      <div
        id="appearance-controller"
        hidden
        data-preferences={
          loaded
            ? JSON.stringify(preferences)
            : undefined
        }
      />
    </>
  );
};