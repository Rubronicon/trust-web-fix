import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { apiError } from "@/lib/i18n/api-errors";
import {
  getLatestApplication,
  getProfessionalForUser,
} from "@/lib/professional-account";
import { safeGetServerSession } from "@/lib/session";
import type { UserRole } from "@/lib/types";

export async function GET() {
  const session = await safeGetServerSession();
  if (!session?.user?.id) {
    return NextResponse.json(apiError("notLoggedIn"), { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
  });
  if (!user) {
    return NextResponse.json(apiError("notFound"), { status: 404 });
  }

  const role = user.role as UserRole;
  const application = await getLatestApplication(user.id);
  const professional = await getProfessionalForUser(user.id);

  if (role !== "admin" && role !== "professional" && !application) {
    return NextResponse.json(apiError("forbidden"), { status: 403 });
  }

  const [conversationCount, unreadMessages] = await Promise.all([
    professional
      ? prisma.conversation.count({ where: { professionalId: professional.id } })
      : Promise.resolve(0),
    professional
      ? prisma.conversationMessage.count({
          where: {
            conversation: { professionalId: professional.id },
            senderRole: "user",
            read: false,
          },
        })
      : Promise.resolve(0),
  ]);

  const conversations = professional
    ? await prisma.conversation.findMany({
        where: { professionalId: professional.id },
        include: {
          user: { select: { fullName: true, email: true } },
          messages: { orderBy: { createdAt: "desc" }, take: 1 },
        },
        orderBy: { updatedAt: "desc" },
        take: 10,
      })
    : [];

  return NextResponse.json({
    user: {
      id: user.id,
      fullName: user.fullName,
      avatarChar: user.avatarChar,
      email: user.email,
      role,
    },
    professional,
    application: application
      ? { ...application, createdAt: application.createdAt.toISOString() }
      : null,
    stats: {
      conversationCount,
      unreadMessages,
      reviewCount: professional?.reviewCount ?? 0,
      rating: professional?.rating ?? 0,
    },
    conversations: conversations.map((c) => ({
      id: c.id,
      userName: c.user.fullName,
      userEmail: c.user.email,
      lastMessage: c.messages[0]?.body ?? "",
      lastMessageAt: (c.messages[0]?.createdAt ?? c.updatedAt).toISOString(),
      unread: c.messages[0]?.senderRole === "user" && !c.messages[0]?.read,
    })),
  });
}
