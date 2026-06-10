import type { Locale } from "../types";
import type { CityEntry } from "./helpers";
import { CITY_EXONYMS } from "./exonyms";
import { transliterateLatinToAmharic } from "./transliterate-am";
import { transliterateLatinToArabic } from "./transliterate-ar";
import { transliterateLatinToRussian } from "./transliterate";

function hasDistinctLabel(entry: CityEntry, locale: Locale): boolean {
  const label = entry[locale];
  if (!label) return false;
  if (locale === "he" && entry.country === "IL") return label !== entry.en;
  return label !== entry.en;
}

function exonymFor(entry: CityEntry, locale: Locale): string | undefined {
  const fromEntry = CITY_EXONYMS[entry.en]?.[locale];
  if (fromEntry && fromEntry !== entry.en) return fromEntry;
  const fromEn = CITY_EXONYMS[entry.en];
  return fromEn?.[locale];
}

/**
 * Resolve the display label for a city in the given UI locale.
 */
export function getCityLabel(entry: CityEntry, locale: Locale): string {
  if (locale === "he") {
    if (entry.country === "IL") return entry.he || entry.canonical;
    return entry.he || entry.en;
  }

  if (hasDistinctLabel(entry, locale)) {
    return entry[locale];
  }

  const ex = exonymFor(entry, locale);
  if (ex && ex !== entry.en) return ex;

  if (locale === "ru") {
    return transliterateLatinToRussian(entry.en);
  }

  if (locale === "ar") {
    return transliterateLatinToArabic(entry.en);
  }

  if (locale === "am") {
    return transliterateLatinToAmharic(entry.en);
  }

  return entry.en;
}
