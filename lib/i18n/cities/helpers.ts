import type { CountryCode } from "@/lib/countries";
import type { Locale } from "../types";

export type CityEntry = {
  id: string;
  country: CountryCode;
  /** Value stored in the database for this city */
  canonical: string;
  he: string;
  en: string;
  ar: string;
  ru: string;
  fr: string;
  am: string;
  es: string;
};

export function city(
  id: string,
  country: CountryCode,
  canonical: string,
  labels: { en: string } & Partial<Record<Locale, string>>
): CityEntry {
  return {
    id,
    country,
    canonical,
    he: labels.he ?? (country === "IL" ? canonical : labels.en),
    en: labels.en,
    ar: labels.ar ?? labels.en,
    ru: labels.ru ?? labels.en,
    fr: labels.fr ?? labels.en,
    am: labels.am ?? labels.en,
    es: labels.es ?? labels.en,
  };
}
