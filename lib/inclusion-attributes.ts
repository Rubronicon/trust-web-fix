/** Inclusion & accessibility flags on professionals — keep in sync with Prisma schema. */
export const INCLUSION_ATTRIBUTES = [
  { key: "lgbtqFriendly", urlParam: "lgbtq" },
  { key: "wheelchairAccessible", urlParam: "wheelchair" },
  { key: "womenOwned", urlParam: "women" },
  { key: "seniorFriendly", urlParam: "senior" },
  { key: "childFriendly", urlParam: "child" },
  { key: "speaksEnglish", urlParam: "english" },
  { key: "ecoFriendly", urlParam: "eco" },
  { key: "homeVisits", urlParam: "homevisits" },
  { key: "freeConsultation", urlParam: "freeconsult" },
] as const;

export type InclusionAttributeKey = (typeof INCLUSION_ATTRIBUTES)[number]["key"];

export const INCLUSION_ATTRIBUTE_KEYS = INCLUSION_ATTRIBUTES.map(
  (a) => a.key
) as InclusionAttributeKey[];

export const INCLUSION_URL_PARAMS: Record<InclusionAttributeKey, string> =
  Object.fromEntries(
    INCLUSION_ATTRIBUTES.map((a) => [a.key, a.urlParam])
  ) as Record<InclusionAttributeKey, string>;

export function emptyInclusionFilters(): Record<InclusionAttributeKey, boolean> {
  return Object.fromEntries(
    INCLUSION_ATTRIBUTE_KEYS.map((k) => [k, false])
  ) as Record<InclusionAttributeKey, boolean>;
}

export function inclusionFiltersFromParams(
  params: URLSearchParams
): Record<InclusionAttributeKey, boolean> {
  return Object.fromEntries(
    INCLUSION_ATTRIBUTES.map((a) => [a.key, params.get(a.urlParam) === "1"])
  ) as Record<InclusionAttributeKey, boolean>;
}

export function mapInclusionFromRow(
  row: Record<string, unknown>
): Record<InclusionAttributeKey, boolean> {
  return Object.fromEntries(
    INCLUSION_ATTRIBUTE_KEYS.map((k) => [k, Boolean(row[k])])
  ) as Record<InclusionAttributeKey, boolean>;
}

export function inclusionDataFromBody(
  body: Record<string, unknown>,
  existing?: Partial<Record<InclusionAttributeKey, boolean>>
): Record<InclusionAttributeKey, boolean> {
  return Object.fromEntries(
    INCLUSION_ATTRIBUTE_KEYS.map((k) => [
      k,
      body[k] !== undefined ? Boolean(body[k]) : Boolean(existing?.[k]),
    ])
  ) as Record<InclusionAttributeKey, boolean>;
}
