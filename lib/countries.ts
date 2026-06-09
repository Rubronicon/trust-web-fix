import type { Locale } from "@/lib/i18n/types";

export const COUNTRIES = [
  "IL",
  "US",
  "GB",
  "FR",
  "DE",
  "RU",
  "ET",
  "SA",
  "AE",
  "CA",
] as const;

export type CountryCode = (typeof COUNTRIES)[number];

export const DEFAULT_COUNTRY: CountryCode = "IL";
export const COUNTRY_COOKIE = "trust_country";

export const countryConfig: Record<
  CountryCode,
  { flag: string; names: Record<Locale, string> }
> = {
  IL: {
    flag: "🇮🇱",
    names: {
      he: "ישראל",
      en: "Israel",
      ru: "Израиль",
      fr: "Israël",
      ar: "إسرائيل",
      am: "እስራኤል",
    },
  },
  US: {
    flag: "🇺🇸",
    names: {
      he: "ארצות הברית",
      en: "United States",
      ru: "США",
      fr: "États-Unis",
      ar: "الولايات المتحدة",
      am: "አሜሪካ",
    },
  },
  GB: {
    flag: "🇬🇧",
    names: {
      he: "בריטניה",
      en: "United Kingdom",
      ru: "Великобритания",
      fr: "Royaume-Uni",
      ar: "المملكة المتحدة",
      am: "እንግሊዝ",
    },
  },
  FR: {
    flag: "🇫🇷",
    names: {
      he: "צרפת",
      en: "France",
      ru: "Франция",
      fr: "France",
      ar: "فرنسا",
      am: "ፈረንሳይ",
    },
  },
  DE: {
    flag: "🇩🇪",
    names: {
      he: "גרמניה",
      en: "Germany",
      ru: "Германия",
      fr: "Allemagne",
      ar: "ألمانيا",
      am: "ጀርመን",
    },
  },
  RU: {
    flag: "🇷🇺",
    names: {
      he: "רוסיה",
      en: "Russia",
      ru: "Россия",
      fr: "Russie",
      ar: "روسيا",
      am: "ሩሲያ",
    },
  },
  ET: {
    flag: "🇪🇹",
    names: {
      he: "אתיופיה",
      en: "Ethiopia",
      ru: "Эфиопия",
      fr: "Éthiopie",
      ar: "إثيوبيا",
      am: "ኢትዮጵያ",
    },
  },
  SA: {
    flag: "🇸🇦",
    names: {
      he: "ערב הסעודית",
      en: "Saudi Arabia",
      ru: "Саудовская Аравия",
      fr: "Arabie saoudite",
      ar: "المملكة العربية السعودية",
      am: "ሳዑዲ አረቢያ",
    },
  },
  AE: {
    flag: "🇦🇪",
    names: {
      he: "איחוד האמירויות",
      en: "United Arab Emirates",
      ru: "ОАЭ",
      fr: "Émirats arabes unis",
      ar: "الإمارات العربية المتحدة",
      am: "የተባበሩት አረብ ኤምሬትስ",
    },
  },
  CA: {
    flag: "🇨🇦",
    names: {
      he: "קנדה",
      en: "Canada",
      ru: "Канада",
      fr: "Canada",
      ar: "كندا",
      am: "ካናዳ",
    },
  },
};

export function isValidCountry(value: string): value is CountryCode {
  return value in countryConfig;
}

export function getCountryName(code: CountryCode, locale: Locale): string {
  return countryConfig[code].names[locale] ?? countryConfig[code].names.en;
}
