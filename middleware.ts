import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { COUNTRY_COOKIE, DEFAULT_COUNTRY, isValidCountry } from "@/lib/countries";
import { DEFAULT_LOCALE, LOCALE_COOKIE } from "@/lib/i18n/types";
import { isValidLocale } from "@/lib/i18n/locales";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const locale = request.cookies.get(LOCALE_COOKIE)?.value;

  if (!locale || !isValidLocale(locale)) {
    response.cookies.set(LOCALE_COOKIE, DEFAULT_LOCALE, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
  }

  const country = request.cookies.get(COUNTRY_COOKIE)?.value;
  if (!country || !isValidCountry(country)) {
    response.cookies.set(COUNTRY_COOKIE, DEFAULT_COUNTRY, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
