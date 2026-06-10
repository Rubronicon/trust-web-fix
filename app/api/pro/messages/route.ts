import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { apiError } from "@/lib/i18n/api-errors";
import { getProfessionalForUser, requireProfessionalUser } from "@/lib/professional-account";

export async function POST(request: Request) {
  const user = await requireProfessionalUser();
  if (!user) {
    return NextResponse.json(apiError("forbidden"), { status: 403 });
  }

  const professional = await getProfessionalForUser(user.id);
  if (!professional) {
    return NextResponse.json(apiError("notFound"), { status: 404 });
  }

  const { conversationId, body } = await request.json();
  if (!conversationId || !String(body ?? "").trim()) {
    return NextResponse.json(apiError("missingFields"), { status: 400 });
  }

  const conversation = await prisma.conversation.findFirst({
    where: { id: conversationId, professionalId: professional.id },
  });
  if (!conversation) {
    return NextResponse.json(apiError("notFound"), { status: 404 });
  }

  const message = await prisma.conversationMessage.create({
    data: {
      conversationId,
      senderRole: "professional",
      body: String(body).trim(),
    },
  });

  await prisma.conversation.update({
    where: { id: conversationId },
    data: { updatedAt: new Date() },
  });

  await prisma.conversationMessage.updateMany({
    where: {
      conversationId,
      senderRole: "user",
      read: false,
    },
    data: { read: true },
  });

  return NextResponse.json({
    id: message.id,
    createdAt: message.createdAt.toISOString(),
  });
}
