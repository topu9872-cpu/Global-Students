export const APPEARANCE_KEY = "global-students-appearance";

export const ACCENTS = [
  { id: "teal", hex: "#0F766E" },
  { id: "blue", hex: "#1456F5" },
  { id: "pink", hex: "#EC4899" },
  { id: "purple", hex: "#8B5CF6" },
  { id: "green", hex: "#10B981" },
  { id: "orange", hex: "#FB923C" },
] as const;

export const DEFAULT_APPEARANCE = {
  themeMode: "light",
  accentId: "blue",
  fontSize: "Normal",
  eyeProtection: false,
  eyeWarmth: 40,
  eyeSchedule: false,
  eyeStart: "21:00",
  eyeEnd: "07:00",
} as const;
