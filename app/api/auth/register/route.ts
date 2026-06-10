import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { COUNTRY_COOKIE, isValidCountry } from "@/lib/countries";
import {
  createEmailVerification,
  isEmailVerificationRequired,
  sendVerificationEmail,
} from "@/lib/email-verification";
import { apiError } from "@/lib/i18n/api-errors";

export async function POST(request: Request) {
  try {
    const { email, password, fullName, country } = await request.json();

    const normalizedEmail = String(email ?? "").trim().toLowerCase();
    const trimmedName = String(fullName ?? "").trim();

    if (!normalizedEmail || !password || !trimmedName) {
      return NextResponse.json(apiError("missingFields"), { status: 400 });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return NextResponse.json(apiError("missingFields"), { status: 400 });
    }

    if (password.length < 6) {
      return NextResponse.json(apiError("passwordTooShort"), { status: 400 });
    }

    if (!country || !isValidCountry(country)) {
      return NextResponse.json(apiError("missingFields"), { status: 400 });
    }
    const userCountry = country;

    const existing = await prisma.user.findUnique({ where: { email: normalizedEmail } });
    if (existing) {
      return NextResponse.json(apiError("emailExists"), { status: 409 });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const avatarChar = trimmedName.charAt(0) || "?";
    const needsVerification = isEmailVerificationRequired();

    const user = await prisma.user.create({
      data: {
        email: normalizedEmail,
        passwordHash,
        fullName: trimmedName,
        avatarChar,
        country: userCountry,
        emailVerified: needsVerification ? null : new Date(),
      },
    });

    if (needsVerification) {
      const token = await createEmailVerification(user.id);
      const sent = await sendVerificationEmail(user.email, user.fullName, token);
      if (!sent) {
        await prisma.user.delete({ where: { id: user.id } });
        return NextResponse.json(apiError("verifyEmailFailed"), { status: 500 });
      }
    }

    const response = NextResponse.json({
      success: true,
      country: userCountry,
      requiresVerification: needsVerification,
    });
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
