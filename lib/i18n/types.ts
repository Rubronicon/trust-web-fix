export const LOCALES = ["he", "en", "ru", "fr", "ar", "am", "es"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE = "trust_locale";

export type LocaleConfig = {
  code: Locale;
  name: string;
  nativeName: string;
  flag: string;
  dir: "rtl" | "ltr";
};
