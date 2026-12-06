"use client";

import { useMemo, useSyncExternalStore } from "react";
import type {
  FontFamily,
  ReaderTheme,
  ReadingWidth,
} from "@/DASHBOARDCOMPONENTS/Dashboard_Types.ts/Profile_Types/Library";

export const READER_APPEARANCE_KEY = "global-students-reader-appearance";
const READER_APPEARANCE_CHANGE_EVENT =
  "global-students:reader-appearance-change";

export interface ReaderAppearancePreferences {
  useGlobalAppearance: boolean;
  pageBackground: ReaderTheme;
  fontSize: number;
  fontFamily: FontFamily;
  lineHeight: number;
  readingWidth: ReadingWidth;
}

export const DEFAULT_READER_APPEARANCE: ReaderAppearancePreferences = {
  useGlobalAppearance: false,
  pageBackground: "white",
  fontSize: 17,
  fontFamily: "sans",
  lineHeight: 1.75,
  readingWidth: "medium",
};

const isReaderTheme = (value: unknown): value is ReaderTheme =>
  value === "white" || value === "sepia" || value === "dark";

const isFontFamily = (value: unknown): value is FontFamily =>
  value === "sans" || value === "serif" || value === "verdana";

const isReadingWidth = (value: unknown): value is ReadingWidth =>
  value === "narrow" || value === "medium" || value === "wide";

const isLineHeight = (value: unknown): value is number =>
  value === 1.5 || value === 1.75 || value === 2;

export const normalizeReaderAppearance = (
  value: unknown,
): ReaderAppearancePreferences => {
  const data =
    typeof value === "object" && value !== null
      ? (value as Record<string, unknown>)
      : {};

  return {
    useGlobalAppearance:
      typeof data.useGlobalAppearance === "boolean"
        ? data.useGlobalAppearance
        : DEFAULT_READER_APPEARANCE.useGlobalAppearance,
    pageBackground: isReaderTheme(data.pageBackground)
      ? data.pageBackground
      : DEFAULT_READER_APPEARANCE.pageBackground,
    fontSize:
      typeof data.fontSize === "number" && Number.isFinite(data.fontSize)
        ? Math.min(22, Math.max(14, Math.round(data.fontSize)))
        : DEFAULT_READER_APPEARANCE.fontSize,
    fontFamily: isFontFamily(data.fontFamily)
      ? data.fontFamily
      : DEFAULT_READER_APPEARANCE.fontFamily,
    lineHeight: isLineHeight(data.lineHeight)
      ? data.lineHeight
      : DEFAULT_READER_APPEARANCE.lineHeight,
    readingWidth: isReadingWidth(data.readingWidth)
      ? data.readingWidth
      : DEFAULT_READER_APPEARANCE.readingWidth,
  };
};

const subscribeToReaderAppearance = (onStoreChange: () => void) => {
  const syncStorage = (event: StorageEvent) => {
    if (event.key === READER_APPEARANCE_KEY) onStoreChange();
  };

  window.addEventListener("storage", syncStorage);
  window.addEventListener(
    READER_APPEARANCE_CHANGE_EVENT,
    onStoreChange,
  );

  return () => {
    window.removeEventListener("storage", syncStorage);
    window.removeEventListener(
      READER_APPEARANCE_CHANGE_EVENT,
      onStoreChange,
    );
  };
};

const getReaderAppearanceSnapshot = () =>
  localStorage.getItem(READER_APPEARANCE_KEY);

const getServerSnapshot = () => null;

const parseReaderAppearance = (snapshot: string | null) => {
  if (!snapshot) return DEFAULT_READER_APPEARANCE;

  try {
    return normalizeReaderAppearance(JSON.parse(snapshot));
  } catch (error) {
    console.error("Failed to load Reader appearance preferences:", error);
    return DEFAULT_READER_APPEARANCE;
  }
};

export const useReaderAppearancePreferences = () => {
  const snapshot = useSyncExternalStore(
    subscribeToReaderAppearance,
    getReaderAppearanceSnapshot,
    getServerSnapshot,
  );
  const preferences = useMemo(
    () => parseReaderAppearance(snapshot),
    [snapshot],
  );

  const updatePreferences = (
    updates: Partial<ReaderAppearancePreferences>,
  ) => {
    const current = parseReaderAppearance(getReaderAppearanceSnapshot());
    const next = normalizeReaderAppearance({ ...current, ...updates });
    localStorage.setItem(READER_APPEARANCE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(READER_APPEARANCE_CHANGE_EVENT));
  };

  return { preferences, updatePreferences };
};
