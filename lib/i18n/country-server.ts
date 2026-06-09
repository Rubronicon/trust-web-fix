import { cookies } from "next/headers";
import {
  COUNTRY_COOKIE,
  SEARCH_COUNTRY_ALL,
  isValidCountry,
  type CountryCode,
} from "@/lib/countries";
import type { SearchCountry } from "@/lib/types";

/** Search/browse country from cookie only — never tied to UI language. */
export async function getSearchCountry(): Promise<SearchCountry> {
  const cookieStore = await cookies();
  const value = cookieStore.get(COUNTRY_COOKIE)?.value;

  if (value === SEARCH_COUNTRY_ALL) return "all";
  if (value && isValidCountry(value)) return value;

  return "all";
}

export async function getCountry(): Promise<SearchCountry> {
  return getSearchCountry();
}

export type { CountryCode };
