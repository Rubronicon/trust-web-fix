import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { isValidCountry } from "@/lib/countries";
import { canonicalLocation } from "@/lib/i18n/locations";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, field, categoryId, country, location, description, submitterName, submitterEmail } = body;

    if (!name?.trim() || !field?.trim() || !location?.trim() || !description?.trim()) {
      return NextResponse.json({ errorKey: "missingFields" }, { status: 400 });
    }

    if (!country || !isValidCountry(country)) {
      return NextResponse.json({ errorKey: "missingFields" }, { status: 400 });
    }

    const session = await getServerSession(authOptions);
    const userId = session?.user?.id;

    if (!userId) {
      if (!submitterName?.trim() || !submitterEmail?.trim()) {
        return NextResponse.json({ errorKey: "missingFields" }, { status: 400 });
      }
    }

    const canonical = canonicalLocation(location.trim());

    await prisma.professionalRequest.create({
      data: {
        name: name.trim(),
        field: field.trim(),
        categoryId: categoryId || null,
        country,
        location: canonical,
        description: description.trim(),
        submitterName: userId ? null : submitterName.trim(),
        submitterEmail: userId ? null : submitterEmail.trim().toLowerCase(),
        userId: userId ?? null,
      },
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ errorKey: "requestFailed" }, { status: 500 });
  }
}
