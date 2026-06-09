import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatRelativeDate } from "@/lib/i18n/dates";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { localizeRecommendation } from "@/lib/i18n/recommendation-content";
import { getLocale } from "@/lib/i18n/server";
import { parseProfessionalI18n } from "@/lib/i18n/professionals";
import type {
  Category,
  Friendship,
  Professional,
  Profile,
  Recommendation,
  UserRole,
} from "./types";

function parseTags(tags: string): string[] {
  try {
    return JSON.parse(tags);
  } catch {
    return [];
  }
}

export async function getCategories(): Promise<Category[]> {
  const cats = await prisma.category.findMany();
  const pros = await prisma.professional.findMany({
    select: { categoryId: true },
  });

  const counts: Record<string, number> = {};
  pros.forEach((p) => {
    counts[p.categoryId] = (counts[p.categoryId] || 0) + 1;
  });

  return cats.map((c) => ({
    id: c.id,
    name: c.name,
    icon: c.icon,
    description: c.description,
    count: counts[c.id] || 0,
  }));
}

export async function getProfessionals(): Promise<Professional[]> {
  const data = await prisma.professional.findMany({
    orderBy: { rating: "desc" },
  });

  return data.map((p) => ({
    id: p.id,
    name: p.name,
    field: p.field,
    categoryId: p.categoryId,
    rating: p.rating,
    reviewCount: p.reviewCount,
    location: p.location,
    country: p.country,
    description: p.description,
    tags: parseTags(p.tags),
    translations: parseProfessionalI18n(p.translations),
  }));
}

export async function getRecommendations(): Promise<Recommendation[]> {
  const locale = await getLocale();
  const t = getDictionary(locale);

  const data = await prisma.recommendation.findMany({
    include: { user: true, professional: true },
    orderBy: { createdAt: "desc" },
  });

  return data.map((r) => {
    const hebrewProName = r.professional.name;
    const recommendation: Recommendation = {
      id: r.id,
      friendName: r.user.fullName,
      friendAvatar: r.user.avatarChar,
      professional: {
        id: r.professional.id,
        name: hebrewProName,
        field: r.professional.field,
        categoryId: r.professional.categoryId,
        rating: r.professional.rating,
        reviewCount: r.professional.reviewCount,
        location: r.professional.location,
        country: r.professional.country,
        description: r.professional.description,
        tags: parseTags(r.professional.tags),
        translations: parseProfessionalI18n(r.professional.translations),
      },
      comment: r.comment,
      date: formatRelativeDate(r.createdAt, t),
      likes: r.likes,
    };
    return localizeRecommendation(recommendation, locale, hebrewProName);
  });
}

export async function getCurrentUser(): Promise<Profile | null> {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return null;

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
  });
  if (!user) return null;

  return {
    id: user.id,
    fullName: user.fullName,
    avatarChar: user.avatarChar,
    email: user.email,
    country: user.country,
    role: user.role as UserRole,
  };
}

export async function getFriends(userId?: string): Promise<Friendship[]> {
  const session = await getServerSession(authOptions);
  const uid = userId || session?.user?.id;
  if (!uid) return [];

  const data = await prisma.friendship.findMany({
    where: {
      status: "accepted",
      OR: [{ requesterId: uid }, { addresseeId: uid }],
    },
    include: { requester: true, addressee: true },
  });

  return data.map((f) => {
    const isRequester = f.requesterId === uid;
    const friend = isRequester ? f.addressee : f.requester;
    return {
      id: f.id,
      requesterId: f.requesterId,
      addresseeId: f.addresseeId,
      status: f.status as Friendship["status"],
      friend: {
        id: friend.id,
        fullName: friend.fullName,
        avatarChar: friend.avatarChar,
      },
    };
  });
}

export async function getFriendRequests(): Promise<Friendship[]> {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return [];

  const data = await prisma.friendship.findMany({
    where: {
      addresseeId: session.user.id,
      status: "pending",
    },
    include: { requester: true },
  });

  return data.map((f) => ({
    id: f.id,
    requesterId: f.requesterId,
    addresseeId: f.addresseeId,
    status: "pending" as const,
    isIncoming: true,
    friend: {
      id: f.requester.id,
      fullName: f.requester.fullName,
      avatarChar: f.requester.avatarChar,
    },
  }));
}

export async function searchUsers(query: string): Promise<Profile[]> {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id || query.length < 2) return [];

  const users = await prisma.user.findMany({
    where: {
      fullName: { contains: query },
      NOT: { id: session.user.id },
    },
    take: 10,
  });

  return users.map((u) => ({
    id: u.id,
    fullName: u.fullName,
    avatarChar: u.avatarChar,
  }));
}

export async function getAllUsersForFriendsPage(): Promise<Profile[]> {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return [];

  const users = await prisma.user.findMany({
    where: { NOT: { id: session.user.id } },
    take: 20,
  });

  return users.map((u) => ({
    id: u.id,
    fullName: u.fullName,
    avatarChar: u.avatarChar,
  }));
}

export async function getUserStats(userId: string) {
  const [friendsCount, recommendationsGiven] = await Promise.all([
    prisma.friendship.count({
      where: {
        status: "accepted",
        OR: [{ requesterId: userId }, { addresseeId: userId }],
      },
    }),
    prisma.recommendation.count({ where: { userId } }),
  ]);

  return {
    friendsCount,
    recommendationsGiven,
    recommendationsReceived: 0,
  };
}
