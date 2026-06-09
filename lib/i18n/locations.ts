import type { Locale } from "./types";

export const CITY_LOCATIONS: Record<
  string,
  { he: string; en: string; ar: string; ru: string; fr: string; am: string }
> = {
  "tel-aviv": {
    he: "תל אביב",
    en: "Tel Aviv",
    ar: "تل أبيب",
    ru: "Тель-Авив",
    fr: "Tel Aviv",
    am: "ቴል አቪቭ",
  },
  "ramat-gan": {
    he: "רמת גן",
    en: "Ramat Gan",
    ar: "رمات غان",
    ru: "Рамат-Ган",
    fr: "Ramat Gan",
    am: "ራማት ጋን",
  },
  herzliya: {
    he: "הרצליה",
    en: "Herzliya",
    ar: "هرتسليا",
    ru: "Герцлия",
    fr: "Herzliya",
    am: "ሄርትስሊያ",
  },
  holon: {
    he: "חולון",
    en: "Holon",
    ar: "حولون",
    ru: "Холон",
    fr: "Holon",
    am: "ሆሎን",
  },
  jerusalem: {
    he: "ירושלים",
    en: "Jerusalem",
    ar: "القدس",
    ru: "Иерусалим",
    fr: "Jérusalem",
    am: "ኢየሩሳሌም",
  },
  "petah-tikva": {
    he: "פתח תקווה",
    en: "Petah Tikva",
    ar: "بتاح تكفا",
    ru: "Петах-Тиква",
    fr: "Petah Tikva",
    am: "ፔታህ ቲክቫ",
  },
  raanana: {
    he: "רעננה",
    en: "Ra'anana",
    ar: "رعنانا",
    ru: "Раанана",
    fr: "Ra'anana",
    am: "ራዓናና",
  },
  haifa: {
    he: "חיפה",
    en: "Haifa",
    ar: "حيفا",
    ru: "Хайфа",
    fr: "Haïfa",
    am: "ሐይፋ",
  },
  "new-york": {
    he: "ניו יורק",
    en: "New York",
    ar: "نيويورك",
    ru: "Нью-Йорк",
    fr: "New York",
    am: "ኒው ዮርክ",
  },
  "los-angeles": {
    he: "לוס אנג'לס",
    en: "Los Angeles",
    ar: "لوس أنجلوس",
    ru: "Лос-Анджелес",
    fr: "Los Angeles",
    am: "ሎስ አንጀለስ",
  },
};

const labelToKey: Record<string, string> = {};
for (const [key, labels] of Object.entries(CITY_LOCATIONS)) {
  for (const label of Object.values(labels)) {
    labelToKey[label] = key;
  }
}

export function getLocationOptions(locale: Locale, allLabel: string): string[] {
  return [
    allLabel,
    ...Object.values(CITY_LOCATIONS).map((c) => c[locale] ?? c.en),
  ];
}

export function localizeLocation(location: string, locale: Locale): string {
  const key = labelToKey[location];
  if (!key) return location;
  if (locale === "he") return CITY_LOCATIONS[key].he;
  return CITY_LOCATIONS[key][locale] ?? CITY_LOCATIONS[key].en;
}

export function canonicalLocation(displayLocation: string): string {
  const key = labelToKey[displayLocation];
  if (!key) return displayLocation;
  return CITY_LOCATIONS[key].he;
}

export function isAllLocationsLabel(label: string, allLabels: string[]): boolean {
  return allLabels.includes(label);
}
