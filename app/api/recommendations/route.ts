import { NextResponse } from "next/server";
import { notifySavedProfessionalActivity } from "@/lib/email";
import { prisma } from "@/lib/db";
import { safeGetServerSession } from "@/lib/session";

function clampScore(value: unknown): number | undefined {
  if (value === undefined || value === null || value === "") return undefined;
  const n = Number(value);
  if (!Number.isFinite(n)) return undefined;
  return Math.min(5, Math.max(1, Math.round(n)));
}

export async function POST(request: Request) {
  const session = await safeGetServerSession();
  if (!session?.user?.id) {
    return NextResponse.json({ errorKey: "notLoggedIn" }, { status: 401 });
  }

  const body = await request.json();
  const { professionalId, comment, scoreQuality, scorePunctuality, scoreValue } =
    body;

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
      scoreQuality: clampScore(scoreQuality),
      scorePunctuality: clampScore(scorePunctuality),
      scoreValue: clampScore(scoreValue),
    },
  });

  await prisma.professional.update({
    where: { id: professionalId },
    data: { reviewCount: { increment: 1 } },
  });

  const savers = await prisma.savedProfessional.findMany({
    where: { professionalId, NOT: { userId: session.user.id } },
    include: { user: { select: { email: true } } },
  });
  const author = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { fullName: true },
  });

  for (const save of savers) {
    if (save.user.email) {
      void notifySavedProfessionalActivity(
        save.user.email,
        professional.name,
        author?.fullName ?? "A friend"
      );
    }
  }

  return NextResponse.json({ id: created.id }, { status: 201 });
}
