import type { AppearanceProviderPreferences } from "@/DASHBOARDCOMPONENTS/Dashboard_Types.ts/Profile_Types/AppearanceProvider";
import type {
  TextScaling,
  ThemeMode,
} from "@/DASHBOARDCOMPONENTS/Dashboard_Types.ts/Profile_Types/SettingsPage";

export const APPEARANCE_KEY = "global-students-appearance";

export const ACCENTS = [
  {
    id: "Ocean Blue",
    hex: "#0284C7",
    lightHex: "#2a6f97",
    darkHex: "#0077b6",
    lightSoft: "#E0F2FE",
    darkSoft: "#082F49",
  },
  {
    id: "blue",
    hex: "#1456F5",
    lightHex: "#1456F5",
    darkHex: "#7DA5FF",
    lightSoft: "#DBEAFE",
    darkSoft: "#1C293B",
  },
  {
    id: "pink",
    hex: "#EC4899",
    lightHex: "#EC4899",
    darkHex: "#F472B6",
    lightSoft: "#FCE7F3",
    darkSoft: "#30202A",
  },
  {
    id: "purple",
    hex: "#8B5CF6",
    lightHex: "#8B5CF6",
    darkHex: "#B69AFF",
    lightSoft: "#EDE9FE",
    darkSoft: "#292238",
  },
  {
    id: "green",
    hex: "#10B981",
    lightHex: "#10B981",
    darkHex: "#6EE7B7",
    lightSoft: "#D1FAE5",
    darkSoft: "#1D2B22",
  },
  {
    id: "orange",
    hex: "#FB923C",
    lightHex: "#FB923C",
    darkHex: "#FDBA74",
    lightSoft: "#FFEDD5",
    darkSoft: "#30251B",
  },
] as const;

export const LEARNING_PLAN_SESSION_COLORS = {
  blue: {
    light: {
      dot: "#2563EB",
      background: "#EFF6FF",
      border: "#BFDBFE",
      text: "#1D4ED8",
      muted: "#1E40AF",
    },
    dark: {
      dot: "#6F9FE0",
      background: "#1B2A45",
      border: "#3E5D86",
      text: "#BFDBFE",
      muted: "#9EB2CD",
    },
  },
  green: {
    light: {
      dot: "#059669",
      background: "#ECFDF5",
      border: "#A7F3D0",
      text: "#047857",
      muted: "#065F46",
    },
    dark: {
      dot: "#64B58D",
      background: "#1B3028",
      border: "#3D7056",
      text: "#C5E0D0",
      muted: "#A4C4B2",
    },
  },
  purple: {
    light: {
      dot: "#7C3AED",
      background: "#F5F3FF",
      border: "#DDD6FE",
      text: "#6D28D9",
      muted: "#5B21B6",
    },
    dark: {
      dot: "#9F85D0",
      background: "#2D2540",
      border: "#5D4A82",
      text: "#D8CCF2",
      muted: "#BBA9DC",
    },
  },
  orange: {
    light: {
      dot: "#EA580C",
      background: "#FFF7ED",
      border: "#FED7AA",
      text: "#C2410C",
      muted: "#9A3412",
    },
    dark: {
      dot: "#D9945C",
      background: "#39291E",
      border: "#79563B",
      text: "#F0D1B3",
      muted: "#D6B38F",
    },
  },
} as const;

export const DEFAULT_APPEARANCE = {
  themeMode: "light",
  accentId: "blue",
  fontSize: "Normal",
  textScaling: "Normal",
  eyeProtection: false,
  eyeWarmth: 40,
  eyeSchedule: false,
  eyeStart: "20:00",
  eyeEnd: "07:00",
} as const;

const isThemeMode = (value: unknown): value is ThemeMode =>
  value === "light" || value === "dark" || value === "system";

const isFontSize = (
  value: unknown,
): value is AppearanceProviderPreferences["fontSize"] =>
  value === "Small" || value === "Normal" || value === "Large";

export const isTextScaling = (value: unknown): value is TextScaling =>
  value === "90%" ||
  value === "Normal" ||
  value === "110%" ||
  value === "125%";

export const normalizeAppearancePreferences = (
  value: unknown,
): AppearanceProviderPreferences => {
  const data =
    typeof value === "object" && value !== null
      ? (value as Record<string, unknown>)
      : {};

  return {
    themeMode: isThemeMode(data.themeMode)
      ? data.themeMode
      : DEFAULT_APPEARANCE.themeMode,
    accentId:
      ACCENTS.find(({ id }) => id === data.accentId)?.id ??
      DEFAULT_APPEARANCE.accentId,
    fontSize: isFontSize(data.fontSize)
      ? data.fontSize
      : DEFAULT_APPEARANCE.fontSize,
    textScaling: isTextScaling(data.textScaling)
      ? data.textScaling
      : DEFAULT_APPEARANCE.textScaling,
    eyeProtection:
      typeof data.eyeProtection === "boolean"
        ? data.eyeProtection
        : DEFAULT_APPEARANCE.eyeProtection,
    eyeWarmth:
      typeof data.eyeWarmth === "number" && Number.isFinite(data.eyeWarmth)
        ? Math.min(100, Math.max(0, data.eyeWarmth))
        : DEFAULT_APPEARANCE.eyeWarmth,
    eyeSchedule:
      typeof data.eyeSchedule === "boolean"
        ? data.eyeSchedule
        : DEFAULT_APPEARANCE.eyeSchedule,
    eyeStart:
      typeof data.eyeStart === "string"
        ? data.eyeStart
        : DEFAULT_APPEARANCE.eyeStart,
    eyeEnd:
      typeof data.eyeEnd === "string" ? data.eyeEnd : DEFAULT_APPEARANCE.eyeEnd,
  };
};

export const readAppearancePreferences = (): AppearanceProviderPreferences => {
  if (typeof window === "undefined") {
    return normalizeAppearancePreferences(DEFAULT_APPEARANCE);
  }

  const saved = localStorage.getItem(APPEARANCE_KEY);
  return normalizeAppearancePreferences(
    saved ? JSON.parse(saved) : DEFAULT_APPEARANCE,
  );
};
