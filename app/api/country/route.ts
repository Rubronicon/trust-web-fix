import { NextResponse } from "next/server";
import {
  COUNTRY_COOKIE,
  SEARCH_COUNTRY_ALL,
  isValidCountry,
} from "@/lib/countries";

export async function POST(request: Request) {
  const { country } = await request.json();

  if (country !== SEARCH_COUNTRY_ALL && (!country || !isValidCountry(country))) {
    return NextResponse.json({ error: "invalid_country" }, { status: 400 });
  }

  const response = NextResponse.json({ success: true, country });
  response.cookies.set(COUNTRY_COOKIE, country, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });

  return response;
}
