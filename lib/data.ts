import { DEMO_CATEGORIES } from "@/lib/demo-catalog";
import { prisma } from "@/lib/db";
import { ensureDemoContent } from "@/lib/ensure-demo-content";
import { getFriendIds } from "@/lib/friends";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLocale } from "@/lib/i18n/server";
import { localizeProfessional } from "@/lib/i18n/professionals";
import { mapRecommendationRow } from "@/lib/map-recommendation";
import { mapProfessional } from "@/lib/map-professional";
import { toPublicProfessional } from "@/lib/public-professional";
import { safeGetServerSession } from "@/lib/session";
import type {
  Category,
  ConversationPreview,
  Friendship,
  Professional,
  ProfessionalDetail,
  Profile,
  Recommendation,
  UserRole,
  VisitReceipt,
} from "./types";

async function findVisibleProfessionalCategoryIds(): Promise<{ categoryId: string }[]> {
  try {
    return await prisma.professional.findMany({
      where: { isHidden: false, verificationStatus: "verified" },
      select: { categoryId: true },
    });
  } catch {
    return await prisma.professional.findMany({
      select: { categoryId: true },
    });
  }
}

function demoCategoriesFallback(counts: Record<string, number> = {}): Category[] {
  return DEMO_CATEGORIES.map((c) => ({
    id: c.id,
    name: c.name,
    icon: c.icon,
    description: c.description,
    count: counts[c.id] || 0,
  }));
}

export async function getCategories(): Promise<Category[]> {
  try {
    await ensureDemoContent();

    const cats = await prisma.category.findMany();
    const pros = await findVisibleProfessionalCategoryIds();

    const counts: Record<string, number> = {};
    pros.forEach((p) => {
      counts[p.categoryId] = (counts[p.categoryId] || 0) + 1;
    });

    if (cats.length === 0) {
      return demoCategoriesFallback(counts);
    }

    return cats.map((c) => ({
      id: c.id,
      name: c.name,
      icon: c.icon,
      description: c.description,
      count: counts[c.id] || 0,
    }));
  } catch (error) {
    console.error("getCategories failed:", error);
    return demoCategoriesFallback();
  }
}

export async function getProfessionals(): Promise<Professional[]> {
  await ensureDemoContent();

  const locale = await getLocale();
  let data;
  try {
    data = await prisma.professional.findMany({
      where: { isHidden: false, verificationStatus: "verified" },
      orderBy: { rating: "desc" },
    });
  } catch {
    data = await prisma.professional.findMany({
      orderBy: { rating: "desc" },
    });
  }

  return data.map((row) => {
    const mapped = mapProfessional(row);
    const localized = localizeProfessional(mapped, locale);
    return toPublicProfessional(localized);
  });
}

export async function getProfessionalDetail(
  id: string
): Promise<ProfessionalDetail | null> {
  const locale = await getLocale();
  const t = getDictionary(locale);
  const session = await safeGetServerSession();
  const userId = session?.user?.id;

  const row = await prisma.professional.findFirst({
    where: { id, isHidden: false },
    include: {
      category: true,
      recommendations: {
        include: { user: true },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!row) return null;

  const friendIds = new Set<string>();
  if (userId) {
    const friendships = await prisma.friendship.findMany({
      where: {
        status: "accepted",
        OR: [{ requesterId: userId }, { addresseeId: userId }],
      },
    });
    for (const f of friendships) {
      friendIds.add(f.requesterId === userId ? f.addresseeId : f.requesterId);
    }
  }

  const basePro = mapProfessional(row);
  const publicPro = toPublicProfessional(localizeProfessional(basePro, locale));

  const recommendations: Recommendation[] = row.recommendations.map((r) =>
    mapRecommendationRow(
      { ...r, professional: row },
      locale,
      t,
      {
        isFriend: userId ? friendIds.has(r.userId) || r.userId === userId : false,
        sharedProfessional: basePro,
      }
    )
  );

  const friendRecommendations = recommendations.filter((r) => r.isFriend);
  const userHasRecommended = userId
    ? recommendations.some((r) => r.userId === userId)
    : false;

  return {
    professional: publicPro,
    categoryIcon: row.category.icon,
    recommendations,
    friendRecommendations,
    userHasRecommended,
  };
}

export async function getRecommendations(): Promise<Recommendation[]> {
  const locale = await getLocale();
  const t = getDictionary(locale);
  const session = await safeGetServerSession();
  const userId = session?.user?.id;
  const friendIds = userId ? await getFriendIds(userId) : new Set<string>();

  await ensureDemoContent();

  const data = await prisma.recommendation.findMany({
    where: { professional: { isHidden: false } },
    include: { user: true, professional: true },
    orderBy: { createdAt: "desc" },
  });

  const friendCountByPro = new Map<string, number>();
  if (userId) {
    for (const r of data) {
      if (friendIds.has(r.userId) || r.userId === userId) {
        friendCountByPro.set(
          r.professionalId,
          (friendCountByPro.get(r.professionalId) ?? 0) + 1
        );
      }
    }
  }

  return data.map((r) =>
    mapRecommendationRow(r, locale, t, {
      isFriend: userId ? friendIds.has(r.userId) || r.userId === userId : false,
      friendRecommendationCount: friendCountByPro.get(r.professionalId),
    })
  );
}

export async function getSavedProfessionalIds(userId?: string): Promise<string[]> {
  const session = await safeGetServerSession();
  const uid = userId || session?.user?.id;
  if (!uid) return [];

  const rows = await prisma.savedProfessional.findMany({
    where: { userId: uid },
    select: { professionalId: true },
    orderBy: { createdAt: "desc" },
  });
  return rows.map((r) => r.professionalId);
}

export async function getSavedProfessionals(): Promise<Professional[]> {
  const session = await safeGetServerSession();
  if (!session?.user?.id) return [];

  const locale = await getLocale();
  const rows = await prisma.savedProfessional.findMany({
    where: { userId: session.user.id },
    include: { professional: true },
    orderBy: { createdAt: "desc" },
  });

  return rows.map((row) => {
    const mapped = mapProfessional(row.professional);
    const localized = localizeProfessional(mapped, locale);
    return toPublicProfessional(localized);
  });
}

export async function getCurrentUser(): Promise<Profile | null> {
  const session = await safeGetServerSession();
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
  const session = await safeGetServerSession();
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
  const session = await safeGetServerSession();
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
  const session = await safeGetServerSession();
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
  const session = await safeGetServerSession();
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
  const friendIds = await getFriendIds(userId);
  const friendIdList = [...friendIds];
  const [friendsCount, recommendationsGiven, recommendationsReceived] =
    await Promise.all([
      prisma.friendship.count({
        where: {
          status: "accepted",
          OR: [{ requesterId: userId }, { addresseeId: userId }],
        },
      }),
      prisma.recommendation.count({ where: { userId } }),
      friendIdList.length > 0
        ? prisma.recommendation.count({
            where: { userId: { in: friendIdList } },
          })
        : Promise.resolve(0),
    ]);

  return {
    friendsCount,
    recommendationsGiven,
    recommendationsReceived,
  };
}

export async function getUserRecommendations(
  userId: string
): Promise<Recommendation[]> {
  const locale = await getLocale();
  const t = getDictionary(locale);
  const rows = await prisma.recommendation.findMany({
    where: { userId },
    include: { user: true, professional: true },
    orderBy: { createdAt: "desc" },
  });

  return rows.map((row) => mapRecommendationRow(row, locale, t));
}

export async function getUserVisitReceipts(
  userId: string
): Promise<VisitReceipt[]> {
  const rows = await prisma.visitReceipt.findMany({
    where: { userId },
    include: { professional: true },
    orderBy: { visitDate: "desc" },
  });

  return rows.map((row) => ({
    id: row.id,
    professionalId: row.professionalId,
    professionalName: row.professional.name,
    professionalField: row.professional.field,
    title: row.title,
    amount: row.amount,
    currency: row.currency,
    visitDate: row.visitDate?.toISOString() ?? null,
    notes: row.notes,
    createdAt: row.createdAt.toISOString(),
  }));
}

export async function getUserConversations(
  userId: string
): Promise<ConversationPreview[]> {
  const rows = await prisma.conversation.findMany({
    where: { userId },
    include: {
      professional: true,
      messages: { orderBy: { createdAt: "desc" }, take: 1 },
    },
    orderBy: { updatedAt: "desc" },
  });

  const previews: ConversationPreview[] = [];

  for (const row of rows) {
    const unreadCount = await prisma.conversationMessage.count({
      where: {
        conversationId: row.id,
        senderRole: "professional",
        read: false,
      },
    });
    const last = row.messages[0];
    previews.push({
      id: row.id,
      professionalId: row.professionalId,
      professionalName: row.professional.name,
      professionalField: row.professional.field,
      lastMessage: last?.body ?? "",
      lastMessageAt: (last?.createdAt ?? row.updatedAt).toISOString(),
      unreadCount,
      fromProfessional: last?.senderRole === "professional",
    });
  }

  return previews;
}
