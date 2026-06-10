import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { apiError } from "@/lib/i18n/api-errors";
import { safeGetServerSession } from "@/lib/session";

export async function GET() {
  const session = await safeGetServerSession();
  if (!session?.user?.id) {
    return NextResponse.json(apiError("notLoggedIn"), { status: 401 });
  }

  const rows = await prisma.savedProfessional.findMany({
    where: { userId: session.user.id },
    select: { professionalId: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(rows.map((r) => r.professionalId));
}

export async function POST(request: Request) {
  const session = await safeGetServerSession();
  if (!session?.user?.id) {
    return NextResponse.json(apiError("notLoggedIn"), { status: 401 });
  }

  const { professionalId } = await request.json();
  if (!professionalId) {
    return NextResponse.json(apiError("missingFields"), { status: 400 });
  }

  const existing = await prisma.savedProfessional.findUnique({
    where: {
      userId_professionalId: {
        userId: session.user.id,
        professionalId,
      },
    },
  });

  if (existing) {
    await prisma.savedProfessional.delete({ where: { id: existing.id } });
    return NextResponse.json({ saved: false });
  }

  await prisma.savedProfessional.create({
    data: { userId: session.user.id, professionalId },
  });

  return NextResponse.json({ saved: true });
}
