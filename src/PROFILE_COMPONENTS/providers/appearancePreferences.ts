export const APPEARANCE_KEY = "global-students-appearance";



export const ACCENTS = [
  {
    id: "teal",
    hex: "#0F766E",
    lightHex: "#0F766E",
    darkHex: "#57958C",
    lightSoft: "#CCFBF1",
    darkSoft: "#172B29",
  },
  {
    id: "blue",
    hex: "#1456F5",
    lightHex: "#1456F5",
    darkHex: "#6688B8",
    lightSoft: "#DBEAFE",
    darkSoft: "#1C293B",
  },
  {
    id: "pink",
    hex: "#EC4899",
    lightHex: "#EC4899",
    darkHex: "#B47796",
    lightSoft: "#FCE7F3",
    darkSoft: "#30202A",
  },
  {
    id: "purple",
    hex: "#8B5CF6",
    lightHex: "#8B5CF6",
    darkHex: "#8A76B2",
    lightSoft: "#EDE9FE",
    darkSoft: "#292238",
  },
 {
  id: "green",
  hex: "#10B981",
  lightHex: "#10B981",
  darkHex: "#4FAD83",
  lightSoft: "#D1FAE5",
  darkSoft: "#1D2B22",
},
  {
    id: "orange",
    hex: "#FB923C",
    lightHex: "#FB923C",
    darkHex: "#B58A60",
    lightSoft: "#FFEDD5",
    darkSoft: "#30251B",
  },
] as const;



export const DEFAULT_APPEARANCE = {
  themeMode: "light",
  accentId: "blue",
  fontSize: "Normal",
  eyeProtection: false,
  eyeWarmth: 40,
  eyeSchedule: false,
  eyeStart: "20:00",
  eyeEnd: "07:00",
} as const;
