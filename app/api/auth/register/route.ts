import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { COUNTRY_COOKIE, isValidCountry } from "@/lib/countries";
import { apiError } from "@/lib/i18n/api-errors";

export async function POST(request: Request) {
  try {
    const { email, password, fullName, country } = await request.json();

    if (!email || !password || !fullName) {
      return NextResponse.json(apiError("missingFields"), { status: 400 });
    }

    if (password.length < 6) {
      return NextResponse.json(apiError("passwordTooShort"), { status: 400 });
    }

    if (!country || !isValidCountry(country)) {
      return NextResponse.json(apiError("missingFields"), { status: 400 });
    }
    const userCountry = country;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(apiError("emailExists"), { status: 409 });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const avatarChar = fullName.trim().charAt(0) || "?";

    await prisma.user.create({
      data: {
        email,
        passwordHash,
        fullName,
        avatarChar,
        country: userCountry,
      },
    });

    const response = NextResponse.json({ success: true, country: userCountry });
    response.cookies.set(COUNTRY_COOKIE, userCountry, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });

    return response;
  } catch {
    return NextResponse.json(apiError("signupFailed"), { status: 500 });
  }
}
