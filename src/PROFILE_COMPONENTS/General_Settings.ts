import type {
  DateFormat,
  GeneralSettings,
} from "@/DASHBOARDCOMPONENTS/Dashboard_Types.ts/Profile_Types/SettingsPage";

export const GENERAL_SETTINGS_KEY = "global-students-general-settings";
export const COUNTRY_CODES =
  `AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IO IQ IR IS IT JE JM JO JP KE KG KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW`.split(
    " ",
  );
export const COUNTRY_NAMES = new Intl.DisplayNames(["en"], { type: "region" });
export const COUNTRY_OPTIONS = COUNTRY_CODES.map((code) => ({
  value: code,
  label: COUNTRY_NAMES.of(code) ?? code,
})).sort((a, b) => a.label.localeCompare(b.label));
export const LANGUAGE_OPTIONS = [
  { value: "af", label: "Afrikaans" },
  { value: "sq", label: "Albanian" },
  { value: "am", label: "Amharic" },
  { value: "ar", label: "Arabic" },
  { value: "hy", label: "Armenian" },
  { value: "az", label: "Azerbaijani" },
  { value: "eu", label: "Basque" },
  { value: "bn", label: "Bengali" },
  { value: "bs", label: "Bosnian" },
  { value: "bg", label: "Bulgarian" },
  { value: "my", label: "Burmese" },
  { value: "ca", label: "Catalan" },
  { value: "zh", label: "Chinese" },
  { value: "hr", label: "Croatian" },
  { value: "cs", label: "Czech" },
  { value: "da", label: "Danish" },
  { value: "nl", label: "Dutch" },
  { value: "en", label: "English" },
  { value: "et", label: "Estonian" },
  { value: "fil", label: "Filipino" },
  { value: "fi", label: "Finnish" },
  { value: "fr", label: "French" },
  { value: "ka", label: "Georgian" },
  { value: "de", label: "German" },
  { value: "el", label: "Greek" },
  { value: "gu", label: "Gujarati" },
  { value: "ha", label: "Hausa" },
  { value: "he", label: "Hebrew" },
  { value: "hi", label: "Hindi" },
  { value: "hu", label: "Hungarian" },
  { value: "is", label: "Icelandic" },
  { value: "id", label: "Indonesian" },
  { value: "ga", label: "Irish" },
  { value: "it", label: "Italian" },
  { value: "ja", label: "Japanese" },
  { value: "kn", label: "Kannada" },
  { value: "kk", label: "Kazakh" },
  { value: "km", label: "Khmer" },
  { value: "ko", label: "Korean" },
  { value: "lo", label: "Lao" },
  { value: "lv", label: "Latvian" },
  { value: "lt", label: "Lithuanian" },
  { value: "ms", label: "Malay" },
  { value: "ml", label: "Malayalam" },
  { value: "mr", label: "Marathi" },
  { value: "ne", label: "Nepali" },
  { value: "no", label: "Norwegian" },
  { value: "ps", label: "Pashto" },
  { value: "fa", label: "Persian" },
  { value: "pl", label: "Polish" },
  { value: "pt", label: "Portuguese" },
  { value: "pa", label: "Punjabi" },
  { value: "ro", label: "Romanian" },
  { value: "ru", label: "Russian" },
  { value: "sr", label: "Serbian" },
  { value: "si", label: "Sinhala" },
  { value: "sk", label: "Slovak" },
  { value: "sl", label: "Slovenian" },
  { value: "so", label: "Somali" },
  { value: "es", label: "Spanish" },
  { value: "sw", label: "Swahili" },
  { value: "sv", label: "Swedish" },
  { value: "ta", label: "Tamil" },
  { value: "te", label: "Telugu" },
  { value: "th", label: "Thai" },
  { value: "tr", label: "Turkish" },
  { value: "uk", label: "Ukrainian" },
  { value: "ur", label: "Urdu" },
  { value: "uz", label: "Uzbek" },
  { value: "vi", label: "Vietnamese" },
  { value: "yo", label: "Yoruba" },
  { value: "zu", label: "Zulu" },
] as const;
export const LANGUAGE_CODES: string[] = LANGUAGE_OPTIONS.map(
  ({ value }) => value,
);
export const DATE_FORMATS = [
  "DD/MM/YYYY",
  "MM/DD/YYYY",
  "YYYY-MM-DD",
] as const satisfies readonly DateFormat[];
export const DEFAULT_GENERAL_SETTINGS: GeneralSettings = {
  language: "en",
  country: "BD",
  dateFormat: "DD/MM/YYYY",
};

const getBrowserLanguage = () => {
  if (typeof navigator === "undefined")
    return DEFAULT_GENERAL_SETTINGS.language;
  const language = navigator.language.split("-")[0].toLowerCase();
  return LANGUAGE_CODES.includes(language)
    ? language
    : DEFAULT_GENERAL_SETTINGS.language;
};

export const readGeneralSettings = (): GeneralSettings => {
  if (typeof window === "undefined") return DEFAULT_GENERAL_SETTINGS;

  try {
    const saved = localStorage.getItem(GENERAL_SETTINGS_KEY);
    if (!saved) {
      return {
        ...DEFAULT_GENERAL_SETTINGS,
        language: getBrowserLanguage(),
      };
    }

    const data = JSON.parse(saved);
    return {
      language: LANGUAGE_CODES.includes(data.language)
        ? data.language
        : getBrowserLanguage(),
      country: COUNTRY_OPTIONS.some((option) => option.value === data.country)
        ? data.country
        : DEFAULT_GENERAL_SETTINGS.country,
      dateFormat: DATE_FORMATS.includes(data.dateFormat)
        ? data.dateFormat
        : DEFAULT_GENERAL_SETTINGS.dateFormat,
    };
  } catch (error) {
    console.error("Failed to load general settings:", error);
    return DEFAULT_GENERAL_SETTINGS;
  }
};

export const formatDate = (date: Date, format: DateFormat): string => {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = String(date.getFullYear());

  if (format === "MM/DD/YYYY") return `${month}/${day}/${year}`;
  if (format === "YYYY-MM-DD") return `${year}-${month}-${day}`;
  return `${day}/${month}/${year}`;
};
