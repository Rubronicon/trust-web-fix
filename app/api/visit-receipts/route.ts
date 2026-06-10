import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { apiError } from "@/lib/i18n/api-errors";
import { safeGetServerSession } from "@/lib/session";

export async function GET() {
  const session = await safeGetServerSession();
  if (!session?.user?.id) {
    return NextResponse.json(apiError("notLoggedIn"), { status: 401 });
  }

  const rows = await prisma.visitReceipt.findMany({
    where: { userId: session.user.id },
    include: { professional: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(
    rows.map((row) => ({
      id: row.id,
      professionalId: row.professionalId,
      professionalName: row.professional.name,
      title: row.title,
      amount: row.amount,
      currency: row.currency,
      visitDate: row.visitDate?.toISOString() ?? null,
      notes: row.notes,
      createdAt: row.createdAt.toISOString(),
    }))
  );
}

export async function POST(request: Request) {
  const session = await safeGetServerSession();
  if (!session?.user?.id) {
    return NextResponse.json(apiError("notLoggedIn"), { status: 401 });
  }

  const body = await request.json();
  const professionalId = String(body.professionalId ?? "");
  if (!professionalId) {
    return NextResponse.json(apiError("missingFields"), { status: 400 });
  }

  const professional = await prisma.professional.findFirst({
    where: { id: professionalId, verificationStatus: "verified" },
  });
  if (!professional) {
    return NextResponse.json(apiError("notFound"), { status: 404 });
  }

  const visitDate = body.visitDate ? new Date(body.visitDate) : null;
  const amount =
    body.amount !== undefined && body.amount !== ""
      ? Number(body.amount)
      : null;

  const receipt = await prisma.visitReceipt.create({
    data: {
      userId: session.user.id,
      professionalId,
      title: String(body.title ?? "").trim(),
      amount: Number.isFinite(amount) ? amount : null,
      currency: String(body.currency ?? "ILS"),
      visitDate: visitDate && !Number.isNaN(visitDate.getTime()) ? visitDate : null,
      notes: String(body.notes ?? "").trim(),
    },
  });

  return NextResponse.json({ id: receipt.id });
}
