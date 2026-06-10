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

export const PROFESSIONAL_ATTRIBUTES = [
  "lgbtqFriendly",
  "wheelchairAccessible",
  "womenOwned",
] as const;

export type ProfessionalAttribute = (typeof PROFESSIONAL_ATTRIBUTES)[number];
