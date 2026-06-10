import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { ensureDbSchema } from "@/lib/db-migrate";
import { COUNTRY_COOKIE, isValidCountry } from "@/lib/countries";
import { apiError } from "@/lib/i18n/api-errors";
import { getLatestApplication } from "@/lib/professional-account";
import { ensureProductionAuthUrl } from "@/lib/runtime-env";
import { safeGetServerSession } from "@/lib/session";

export async function GET() {
  const session = await safeGetServerSession();
  if (!session?.user?.id) {
    return NextResponse.json(apiError("notLoggedIn"), { status: 401 });
  }

  const application = await getLatestApplication(session.user.id);
  if (!application) {
    return NextResponse.json({ application: null });
  }

  return NextResponse.json({
    application: {
      ...application,
      createdAt: application.createdAt.toISOString(),
    },
  });
}

export async function POST(request: Request) {
  try {
    ensureProductionAuthUrl(request.url);
    await ensureDbSchema();

    const body = await request.json();
    const session = await safeGetServerSession();

    let userId = session?.user?.id;

    if (!userId) {
      const email = String(body.email ?? "")
        .trim()
        .toLowerCase();
      const password = String(body.password ?? "");
      const fullName = String(body.fullName ?? "").trim();
      const country = body.country;

      if (!email || !password || !fullName || !country || !isValidCountry(country)) {
        return NextResponse.json(apiError("missingFields"), { status: 400 });
      }
      if (password.length < 6) {
        return NextResponse.json(apiError("passwordTooShort"), { status: 400 });
      }

      const existing = await prisma.user.findUnique({ where: { email } });
      if (existing) {
        return NextResponse.json(apiError("emailExists"), { status: 409 });
      }

      const passwordHash = await bcrypt.hash(password, 10);
      const user = await prisma.user.create({
        data: {
          email,
          passwordHash,
          fullName,
          avatarChar: fullName.charAt(0) || "?",
          country,
          emailVerified: new Date(),
        },
      });
      userId = user.id;
    }

    const pending = await prisma.professionalApplication.findFirst({
      where: { userId, status: "pending" },
    });
    if (pending) {
      return NextResponse.json(apiError("applicationPending"), { status: 409 });
    }

    const name = String(body.name ?? body.businessName ?? "").trim();
    const field = String(body.field ?? "").trim();
    const location = String(body.location ?? "").trim();
    const description = String(body.description ?? "").trim();
    const country = String(body.country ?? "IL");
    const categoryId = body.categoryId ? String(body.categoryId) : null;

    if (!name || !field || !location || !description || !isValidCountry(country)) {
      return NextResponse.json(apiError("missingFields"), { status: 400 });
    }

    const application = await prisma.professionalApplication.create({
      data: {
        userId,
        name,
        businessName: String(body.businessName ?? "").trim(),
        field,
        categoryId,
        country,
        location,
        description,
        phone: String(body.phone ?? "").trim(),
        email: String(body.businessEmail ?? body.email ?? "").trim(),
        website: String(body.website ?? "").trim(),
      },
    });

    const response = NextResponse.json({
      success: true,
      applicationId: application.id,
      requiresLogin: !session?.user?.id,
    });

    if (!session?.user?.id && isValidCountry(country)) {
      response.cookies.set(COUNTRY_COOKIE, country, {
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
        sameSite: "lax",
      });
    }

    return response;
  } catch (error) {
    console.error("pro application failed:", error);
    return NextResponse.json(apiError("applicationFailed"), { status: 500 });
  }
}
