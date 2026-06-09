import { cookies } from "next/headers";
import { getDictionary } from "./get-dictionary";
import { getLocaleDir, isValidLocale } from "./locales";
import { DEFAULT_LOCALE, LOCALE_COOKIE, type Locale } from "./types";

export async function getLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const value = cookieStore.get(LOCALE_COOKIE)?.value;
  if (value && isValidLocale(value)) return value;
  return DEFAULT_LOCALE;
}

export async function getServerI18n() {
  const locale = await getLocale();
  return {
    locale,
    dir: getLocaleDir(locale),
    t: getDictionary(locale),
  };
}
