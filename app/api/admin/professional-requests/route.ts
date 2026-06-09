import { NextResponse } from "next/server";
import { adminForbidden, requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/db";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return adminForbidden();

  const requests = await prisma.professionalRequest.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      user: { select: { fullName: true, email: true } },
    },
  });

  return NextResponse.json(requests);
}

export async function PATCH(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return adminForbidden();

  const { id, status } = await req.json();
  if (!id || !status) {
    return NextResponse.json({ errorKey: "missingFields" }, { status: 400 });
  }

  const updated = await prisma.professionalRequest.update({
    where: { id },
    data: { status },
  });

  return NextResponse.json(updated);
}
