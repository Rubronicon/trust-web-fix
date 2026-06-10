/** Canonical category IDs — keep in sync with seed and translations. */
export const CATEGORY_IDS = [
  "health",
  "home",
  "legal",
  "education",
  "beauty",
  "tech",
  "pets",
  "fitness",
  "food",
  "events",
  "automotive",
] as const;

export type CategoryId = (typeof CATEGORY_IDS)[number];

export {
  INCLUSION_ATTRIBUTES,
  INCLUSION_ATTRIBUTE_KEYS,
  type InclusionAttributeKey,
} from "@/lib/inclusion-attributes";
