import type { Professional, SearchFilters } from "./types";

export const LOCATIONS = [
  "הכל",
  "תל אביב",
  "רמת גן",
  "הרצליה",
  "חולון",
  "ירושלים",
  "פתח תקווה",
  "רעננה",
  "חיפה",
];

export const SORT_OPTIONS: { value: SearchFilters["sort"]; label: string }[] = [
  { value: "rating-desc", label: "דירוג (גבוה לנמוך)" },
  { value: "rating-asc", label: "דירוג (נמוך לגבוה)" },
  { value: "reviews-desc", label: "מספר המלצות" },
  { value: "name-asc", label: "שם (א-ת)" },
];

export function filterAndSortProfessionals(
  professionals: Professional[],
  filters: SearchFilters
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

  if (filters.location && filters.location !== "הכל") {
    results = results.filter((p) => p.location === filters.location);
  }

  if (filters.minRating > 0) {
    results = results.filter((p) => p.rating >= filters.minRating);
  }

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
      results.sort((a, b) => a.name.localeCompare(b.name, "he"));
      break;
  }

  return results;
}
