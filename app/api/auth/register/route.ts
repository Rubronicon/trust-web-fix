import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { ensureDbSchema } from "@/lib/db-migrate";
import { COUNTRY_COOKIE, isValidCountry } from "@/lib/countries";
import {
  createEmailVerification,
  isEmailVerificationRequired,
  sendVerificationEmail,
} from "@/lib/email-verification";
import { apiError } from "@/lib/i18n/api-errors";
import {
  ensureProductionAuthUrl,
  getRuntimeConfigStatus,
} from "@/lib/runtime-env";

async function createRegisteredUser(data: {
  email: string;
  passwordHash: string;
  fullName: string;
  avatarChar: string;
  country: string;
  emailVerified: Date | null;
}) {
  const attempts = [
    data,
    {
      email: data.email,
      passwordHash: data.passwordHash,
      fullName: data.fullName,
      avatarChar: data.avatarChar,
      country: data.country,
    },
    {
      email: data.email,
      passwordHash: data.passwordHash,
      fullName: data.fullName,
      avatarChar: data.avatarChar,
    },
  ];

  let lastError: unknown;
  for (const payload of attempts) {
    try {
      return await prisma.user.create({ data: payload });
    } catch (error) {
      lastError = error;
      console.error("user.create attempt failed:", error);
    }
  }

  throw lastError;
}

export async function POST(request: Request) {
  try {
    ensureProductionAuthUrl(request.url);

    const config = getRuntimeConfigStatus();
    if (!config.databaseReady) {
      console.error("register blocked: Turso runtime vars missing", config);
      return NextResponse.json(apiError("signupFailed"), { status: 503 });
    }

    await ensureDbSchema();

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
    let needsVerification = isEmailVerificationRequired();

    const user = await createRegisteredUser({
      email: normalizedEmail,
      passwordHash,
      fullName: trimmedName,
      avatarChar,
      country: userCountry,
      emailVerified: needsVerification ? null : new Date(),
    });

    if (needsVerification) {
      try {
        const token = await createEmailVerification(user.id);
        const sent = await sendVerificationEmail(user.email, user.fullName, token);
        if (!sent) {
          console.error("Verification email failed for", normalizedEmail, "— auto-verifying");
          await prisma.user
            .update({
              where: { id: user.id },
              data: {
                emailVerified: new Date(),
                emailVerifyToken: null,
                emailVerifyExpires: null,
              },
            })
            .catch(() => {});
          needsVerification = false;
        }
      } catch (verifyError) {
        console.error("Email verification setup failed, auto-verifying:", verifyError);
        await prisma.user
          .update({
            where: { id: user.id },
            data: { emailVerified: new Date() },
          })
          .catch(() => {});
        needsVerification = false;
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
  } catch (error) {
    console.error("register failed:", error);
    return NextResponse.json(apiError("signupFailed"), { status: 500 });
  }
}
