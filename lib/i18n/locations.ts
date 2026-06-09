import type { CountryCode } from "@/lib/countries";
import type { SearchCountry } from "@/lib/types";
import { getCityLabel } from "./cities/labels";
import { CITIES, type CityEntry } from "./city-data";
import type { Locale } from "./types";

const ALL_LOCALES: Locale[] = ["he", "en", "ru", "fr", "ar", "am"];

const labelToCity = new Map<string, CityEntry>();
for (const city of CITIES) {
  labelToCity.set(city.canonical, city);
  for (const locale of ALL_LOCALES) {
    labelToCity.set(getCityLabel(city, locale), city);
  }
  for (const label of [city.he, city.en, city.ar, city.ru, city.fr, city.am]) {
    labelToCity.set(label, city);
  }
}

export function getLocationOptions(
  locale: Locale,
  country: SearchCountry,
  allLabel: string
): string[] {
  const cities =
    country === "all"
      ? CITIES
      : CITIES.filter((c) => c.country === country);

  return [allLabel, ...cities.map((c) => getCityLabel(c, locale))];
}

export function localizeLocation(location: string, locale: Locale): string {
  const city = labelToCity.get(location);
  if (!city) return location;
  return getCityLabel(city, locale);
}

export function canonicalLocation(displayLocation: string): string {
  return labelToCity.get(displayLocation)?.canonical ?? displayLocation;
}

export function isAllLocationsLabel(label: string, allLabels: string[]): boolean {
  return allLabels.includes(label);
}

export function getCitiesForCountry(country: CountryCode): CityEntry[] {
  return CITIES.filter((c) => c.country === country);
}
