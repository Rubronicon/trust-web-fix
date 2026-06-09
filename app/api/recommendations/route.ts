import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ errorKey: "notLoggedIn" }, { status: 401 });
  }

  const { professionalId, comment } = await request.json();

  if (!professionalId || !comment?.trim()) {
    return NextResponse.json({ errorKey: "missingFields" }, { status: 400 });
  }

  const professional = await prisma.professional.findUnique({
    where: { id: professionalId },
  });
  if (!professional) {
    return NextResponse.json({ errorKey: "notFound" }, { status: 404 });
  }

  const existing = await prisma.recommendation.findFirst({
    where: {
      userId: session.user.id,
      professionalId,
    },
  });
  if (existing) {
    return NextResponse.json({ errorKey: "alreadyRecommended" }, { status: 409 });
  }

  const created = await prisma.recommendation.create({
    data: {
      userId: session.user.id,
      professionalId,
      comment: comment.trim(),
    },
  });

  await prisma.professional.update({
    where: { id: professionalId },
    data: { reviewCount: { increment: 1 } },
  });

  return NextResponse.json({ id: created.id }, { status: 201 });
}
