import type { CountryCode } from "@/lib/countries";
import type { SearchCountry } from "@/lib/types";
import { CITIES, type CityEntry } from "./city-data";
import type { Locale } from "./types";

const labelToCity = new Map<string, CityEntry>();
for (const city of CITIES) {
  labelToCity.set(city.canonical, city);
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

  return [allLabel, ...cities.map((c) => c[locale] ?? c.en)];
}

export function localizeLocation(location: string, locale: Locale): string {
  const city = labelToCity.get(location);
  if (!city) return location;
  return city[locale] ?? city.en;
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
