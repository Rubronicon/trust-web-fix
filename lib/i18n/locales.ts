import type { Locale, LocaleConfig } from "./types";

export const localeConfigs: Record<Locale, LocaleConfig> = {
  he: { code: "he", name: "Hebrew", nativeName: "עברית", flag: "🇮🇱", dir: "rtl" },
  en: { code: "en", name: "English", nativeName: "English", flag: "🇬🇧", dir: "ltr" },
  ru: { code: "ru", name: "Russian", nativeName: "Русский", flag: "🇷🇺", dir: "ltr" },
  fr: { code: "fr", name: "French", nativeName: "Français", flag: "🇫🇷", dir: "ltr" },
  ar: {
    code: "ar",
    name: "Palestinian Arabic",
    nativeName: "العربية الفلسطينية",
    flag: "🇵🇸",
    dir: "rtl",
  },
  am: { code: "am", name: "Amharic", nativeName: "አማርኛ", flag: "🇪🇹", dir: "ltr" },
  es: { code: "es", name: "Spanish", nativeName: "Español", flag: "🇪🇸", dir: "ltr" },
};

export function isValidLocale(value: string): value is Locale {
  return value in localeConfigs;
}

export function getLocaleDir(locale: Locale): "rtl" | "ltr" {
  return localeConfigs[locale].dir;
}
