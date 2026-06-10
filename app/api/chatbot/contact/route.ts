import { NextResponse } from "next/server";
import { notifyContactRequest } from "@/lib/email";
import { prisma } from "@/lib/db";
import { apiError } from "@/lib/i18n/api-errors";
import { safeGetServerSession } from "@/lib/session";
import type { Locale } from "@/lib/i18n/types";
import { LOCALES } from "@/lib/i18n/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim().toLowerCase();
    const message = String(body.message ?? "").trim();
    const locale = LOCALES.includes(body.locale) ? (body.locale as Locale) : "en";

    if (!name || !email || !message) {
      return NextResponse.json(apiError("missingFields"), { status: 400 });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(apiError("missingFields"), { status: 400 });
    }

    const session = await safeGetServerSession();
    const userId = session?.user?.id;

    const row = await prisma.contactRequest.create({
      data: {
        name,
        email,
        message,
        locale,
        userId: userId ?? null,
        status: "pending",
      },
    });

    await notifyContactRequest({ name, email, message, locale });

    return NextResponse.json({ success: true, id: row.id });
  } catch {
    return NextResponse.json(apiError("contactFailed"), { status: 500 });
  }
}
