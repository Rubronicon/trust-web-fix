import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { apiError } from "@/lib/i18n/api-errors";
import { safeGetServerSession } from "@/lib/session";

export async function GET() {
  const session = await safeGetServerSession();
  if (!session?.user?.id) {
    return NextResponse.json(apiError("notLoggedIn"), { status: 401 });
  }

  const conversations = await prisma.conversation.findMany({
    where: { userId: session.user.id },
    include: {
      professional: true,
      messages: { orderBy: { createdAt: "asc" } },
    },
    orderBy: { updatedAt: "desc" },
  });

  return NextResponse.json(
    conversations.map((c) => ({
      id: c.id,
      professionalId: c.professionalId,
      professionalName: c.professional.name,
      messages: c.messages.map((m) => ({
        id: m.id,
        senderRole: m.senderRole,
        body: m.body,
        read: m.read,
        createdAt: m.createdAt.toISOString(),
      })),
    }))
  );
}

export async function POST(request: Request) {
  const session = await safeGetServerSession();
  if (!session?.user?.id) {
    return NextResponse.json(apiError("notLoggedIn"), { status: 401 });
  }

  const { professionalId, message } = await request.json();
  const body = String(message ?? "").trim();
  if (!professionalId || !body) {
    return NextResponse.json(apiError("missingFields"), { status: 400 });
  }

  const professional = await prisma.professional.findFirst({
    where: {
      id: professionalId,
      isHidden: false,
      verificationStatus: "verified",
    },
  });
  if (!professional) {
    return NextResponse.json(apiError("notFound"), { status: 404 });
  }

  let conversation = await prisma.conversation.findUnique({
    where: {
      userId_professionalId: {
        userId: session.user.id,
        professionalId,
      },
    },
  });

  if (!conversation) {
    conversation = await prisma.conversation.create({
      data: {
        userId: session.user.id,
        professionalId,
      },
    });
  }

  const created = await prisma.conversationMessage.create({
    data: {
      conversationId: conversation.id,
      senderRole: "user",
      body,
    },
  });

  await prisma.conversation.update({
    where: { id: conversation.id },
    data: { updatedAt: new Date() },
  });

  return NextResponse.json({
    conversationId: conversation.id,
    messageId: created.id,
  });
}
