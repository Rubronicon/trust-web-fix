import { NextResponse } from "next/server";
import { isValidLocale } from "@/lib/i18n/locales";
import { LOCALE_COOKIE } from "@/lib/i18n/types";

export async function POST(request: Request) {
  const { locale } = await request.json();

  if (!locale || !isValidLocale(locale)) {
    return NextResponse.json({ error: "Invalid locale" }, { status: 400 });
  }

  const response = NextResponse.json({ success: true, locale });
  response.cookies.set(LOCALE_COOKIE, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });

  return response;
}
