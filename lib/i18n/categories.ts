import type { TranslationDict } from "./get-dictionary";

type CategoryKey = "health" | "home" | "legal" | "education" | "beauty" | "tech";

export function getLocalizedCategory(
  t: TranslationDict,
  id: string,
  fallback?: { name: string; description: string }
) {
  const key = id as CategoryKey;
  const localized = t.categories[key];
  if (localized && typeof localized === "object" && "name" in localized) {
    return localized;
  }
  return fallback
    ? { name: fallback.name, description: fallback.description }
    : { name: id, description: "" };
}
