import { NextResponse } from "next/server";
import { adminForbidden, requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/db";
import { buildTranslationsFromPrimary } from "@/lib/i18n/professional-catalog";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return adminForbidden();

  const requests = await prisma.professionalRequest.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      user: { select: { fullName: true, email: true } },
    },
  });

  return NextResponse.json(requests);
}

export async function PATCH(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return adminForbidden();

  const body = await req.json();
  const { id, status, action, categoryId } = body;
  if (!id) {
    return NextResponse.json({ errorKey: "missingFields" }, { status: 400 });
  }

  const request = await prisma.professionalRequest.findUnique({ where: { id } });
  if (!request) {
    return NextResponse.json({ errorKey: "notFound" }, { status: 404 });
  }

  if (action === "approve") {
    const resolvedCategory = categoryId || request.categoryId || "health";
    const tags: string[] = [];
    const translations = buildTranslationsFromPrimary(
      request.name,
      request.field,
      request.description,
      tags
    );

    const professional = await prisma.professional.create({
      data: {
        name: request.name,
        field: request.field,
        categoryId: resolvedCategory,
        location: request.location,
        country: request.country,
        description: request.description,
        tags: JSON.stringify(tags),
        translations: JSON.stringify(translations),
      },
    });

    const updated = await prisma.professionalRequest.update({
      where: { id },
      data: { status: "approved" },
    });

    return NextResponse.json({ request: updated, professionalId: professional.id });
  }

  if (!status) {
    return NextResponse.json({ errorKey: "missingFields" }, { status: 400 });
  }

  const updated = await prisma.professionalRequest.update({
    where: { id },
    data: { status },
  });

  return NextResponse.json(updated);
}
