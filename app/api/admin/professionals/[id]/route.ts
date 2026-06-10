import { NextResponse } from "next/server";
import { adminForbidden, requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/db";
import { buildTranslationsFromPrimary } from "@/lib/i18n/professional-catalog";

function serializeProfessional(p: {
  id: string;
  name: string;
  field: string;
  categoryId: string;
  rating: number;
  reviewCount: number;
  location: string;
  country: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  imageUrl: string;
  tags: string;
  translations: string;
  lgbtqFriendly: boolean;
  wheelchairAccessible: boolean;
  womenOwned: boolean;
}) {
  return {
    ...p,
    tags: JSON.parse(p.tags || "[]"),
    translations: JSON.parse(p.translations || "{}"),
  };
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await requireAdmin())) return adminForbidden();

  const { id } = await params;
  const body = await request.json();

  const existing = await prisma.professional.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ errorKey: "notFound" }, { status: 404 });
  }

  const name = body.name ?? existing.name;
  const field = body.field ?? existing.field;
  const description = body.description ?? existing.description;
  const tags = body.tags ?? JSON.parse(existing.tags || "[]");

  const translations =
    body.translations ??
    (body.name || body.field || body.description || body.tags
      ? buildTranslationsFromPrimary(name, field, description, tags)
      : JSON.parse(existing.translations || "{}"));

  const updated = await prisma.professional.update({
    where: { id },
    data: {
      name,
      field,
      categoryId: body.categoryId ?? existing.categoryId,
      rating: body.rating !== undefined ? Number(body.rating) : existing.rating,
      reviewCount:
        body.reviewCount !== undefined
          ? Number(body.reviewCount)
          : existing.reviewCount,
      location: body.location ?? existing.location,
      country: body.country ?? existing.country,
      description,
      address: body.address ?? existing.address,
      phone: body.phone ?? existing.phone,
      email: body.email ?? existing.email,
      website: body.website ?? existing.website,
      tags: JSON.stringify(tags),
      translations: JSON.stringify(translations),
      lgbtqFriendly:
        body.lgbtqFriendly !== undefined
          ? Boolean(body.lgbtqFriendly)
          : existing.lgbtqFriendly,
      wheelchairAccessible:
        body.wheelchairAccessible !== undefined
          ? Boolean(body.wheelchairAccessible)
          : existing.wheelchairAccessible,
      womenOwned:
        body.womenOwned !== undefined
          ? Boolean(body.womenOwned)
          : existing.womenOwned,
      imageUrl:
        body.imageUrl !== undefined ? String(body.imageUrl) : existing.imageUrl,
    },
  });

  return NextResponse.json(serializeProfessional(updated));
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await requireAdmin())) return adminForbidden();

  const { id } = await params;
  await prisma.professional.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
