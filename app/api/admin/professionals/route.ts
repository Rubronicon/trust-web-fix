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

export async function GET() {
  if (!(await requireAdmin())) return adminForbidden();

  const data = await prisma.professional.findMany({
    orderBy: { name: "asc" },
    include: { category: true },
  });

  return NextResponse.json(data.map(serializeProfessional));
}

export async function POST(request: Request) {
  if (!(await requireAdmin())) return adminForbidden();

  const body = await request.json();
  const {
    name,
    field,
    categoryId,
    rating = 0,
    reviewCount = 0,
    location,
    country = "IL",
    description,
    address = "",
    phone = "",
    email = "",
    website = "",
    tags = [],
    translations,
    lgbtqFriendly = false,
    wheelchairAccessible = false,
    womenOwned = false,
    imageUrl = "",
  } = body;

  if (!name || !field || !categoryId || !location || !description) {
    return NextResponse.json({ errorKey: "missingFields" }, { status: 400 });
  }

  const i18n =
    translations && Object.keys(translations).length > 0
      ? translations
      : buildTranslationsFromPrimary(name, field, description, tags);

  const created = await prisma.professional.create({
    data: {
      name,
      field,
      categoryId,
      rating: Number(rating),
      reviewCount: Number(reviewCount),
      location,
      country,
      description,
      address,
      phone,
      email,
      website,
      tags: JSON.stringify(tags),
      translations: JSON.stringify(i18n),
      lgbtqFriendly: Boolean(lgbtqFriendly),
      wheelchairAccessible: Boolean(wheelchairAccessible),
      womenOwned: Boolean(womenOwned),
      imageUrl: String(imageUrl ?? ""),
    },
  });

  return NextResponse.json(serializeProfessional(created), { status: 201 });
}
