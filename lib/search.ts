import { canonicalLocation, isAllLocationsLabel } from "@/lib/i18n/locations";
import type { Locale } from "@/lib/i18n/types";
import type { Professional, SearchFilters } from "./types";

export function filterAndSortProfessionals(
  professionals: Professional[],
  filters: SearchFilters,
  locale: Locale = "he",
  allLocationLabels: string[] = []
): Professional[] {
  let results = [...professionals];

  if (filters.query.trim()) {
    const q = filters.query.trim().toLowerCase();
    results = results.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.field.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  if (filters.categoryId && filters.categoryId !== "all") {
    results = results.filter((p) => p.categoryId === filters.categoryId);
  }

  if (filters.country && filters.country !== "all") {
    results = results.filter((p) => p.country === filters.country);
  }

  if (filters.location && !isAllLocationsLabel(filters.location, allLocationLabels)) {
    const canonical = canonicalLocation(filters.location);
    results = results.filter((p) => canonicalLocation(p.location) === canonical);
  }

  if (filters.minRating > 0) {
    results = results.filter((p) => p.rating >= filters.minRating);
  }

  if (filters.lgbtqFriendly) {
    results = results.filter((p) => p.lgbtqFriendly);
  }

  if (filters.wheelchairAccessible) {
    results = results.filter((p) => p.wheelchairAccessible);
  }

  if (filters.womenOwned) {
    results = results.filter((p) => p.womenOwned);
  }

  const sortLocale = locale === "he" ? "he" : "en";

  switch (filters.sort) {
    case "rating-desc":
      results.sort((a, b) => b.rating - a.rating);
      break;
    case "rating-asc":
      results.sort((a, b) => a.rating - b.rating);
      break;
    case "reviews-desc":
      results.sort((a, b) => b.reviewCount - a.reviewCount);
      break;
    case "name-asc":
      results.sort((a, b) => a.name.localeCompare(b.name, sortLocale));
      break;
  }

  return results;
}
