import { parseProfessionalI18n } from "@/lib/i18n/professionals";
import type { Professional } from "@/lib/types";

export function parseTags(tags: string): string[] {
  try {
    return JSON.parse(tags);
  } catch {
    return [];
  }
}

export function mapProfessional(row: {
  id: string;
  name: string;
  field: string;
  categoryId: string;
  rating: number;
  reviewCount: number;
  location: string;
  country: string;
  description: string;
  address?: string;
  phone?: string;
  email?: string;
  website?: string;
  tags: string;
  translations: string;
  lgbtqFriendly?: boolean;
  wheelchairAccessible?: boolean;
  womenOwned?: boolean;
  imageUrl?: string;
}): Professional {
  return {
    id: row.id,
    name: row.name,
    field: row.field,
    categoryId: row.categoryId,
    rating: row.rating,
    reviewCount: row.reviewCount,
    location: row.location,
    country: row.country,
    description: row.description,
    address: row.address ?? "",
    phone: row.phone ?? "",
    email: row.email ?? "",
    website: row.website ?? "",
    tags: parseTags(row.tags),
    lgbtqFriendly: row.lgbtqFriendly ?? false,
    wheelchairAccessible: row.wheelchairAccessible ?? false,
    womenOwned: row.womenOwned ?? false,
    imageUrl: row.imageUrl ?? "",
    translations: parseProfessionalI18n(row.translations),
  };
}
