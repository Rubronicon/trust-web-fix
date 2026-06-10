import { NextResponse } from "next/server";
import { adminForbidden, requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/db";
import { buildTranslationsFromPrimary } from "@/lib/i18n/professional-catalog";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return adminForbidden();

  const applications = await prisma.professionalApplication.findMany({
    where: { status: "pending" },
    orderBy: { createdAt: "desc" },
    include: {
      user: { select: { id: true, fullName: true, email: true } },
    },
  });

  return NextResponse.json(
    applications.map((app) => ({
      ...app,
      createdAt: app.createdAt.toISOString(),
    }))
  );
}

export async function PATCH(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return adminForbidden();

  const body = await req.json();
  const { id, action, reviewNote, categoryId } = body;
  if (!id || !action) {
    return NextResponse.json({ errorKey: "missingFields" }, { status: 400 });
  }

  const application = await prisma.professionalApplication.findUnique({
    where: { id },
    include: { user: true },
  });
  if (!application) {
    return NextResponse.json({ errorKey: "notFound" }, { status: 404 });
  }

  if (action === "reject") {
    const updated = await prisma.professionalApplication.update({
      where: { id },
      data: {
        status: "rejected",
        reviewNote: String(reviewNote ?? "").trim(),
      },
    });
    return NextResponse.json(updated);
  }

  if (action === "approve") {
    const resolvedCategory = categoryId || application.categoryId || "health";
    const tags: string[] = [];
    const translations = buildTranslationsFromPrimary(
      application.name,
      application.field,
      application.description,
      tags
    );

    const professional = await prisma.professional.create({
      data: {
        name: application.name,
        field: application.field,
        categoryId: resolvedCategory,
        location: application.location,
        country: application.country,
        description: application.description,
        phone: application.phone,
        email: application.email,
        website: application.website,
        tags: JSON.stringify(tags),
        translations: JSON.stringify(translations),
        userId: application.userId,
        verificationStatus: "verified",
        isHidden: false,
      },
    });

    await prisma.user.update({
      where: { id: application.userId },
      data: { role: "professional" },
    });

    const updated = await prisma.professionalApplication.update({
      where: { id },
      data: {
        status: "approved",
        professionalId: professional.id,
        reviewNote: String(reviewNote ?? "").trim(),
      },
    });

    return NextResponse.json({
      application: updated,
      professionalId: professional.id,
    });
  }

  return NextResponse.json({ errorKey: "missingFields" }, { status: 400 });
}
