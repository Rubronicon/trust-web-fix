import { NextResponse } from "next/server";
import { adminForbidden, requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/db";
import { apiError } from "@/lib/i18n/api-errors";

export async function GET() {
  if (!(await requireAdmin())) return adminForbidden();

  const rows = await prisma.contactRequest.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      user: { select: { fullName: true, email: true } },
    },
  });

  return NextResponse.json(rows);
}

export async function PATCH(request: Request) {
  if (!(await requireAdmin())) return adminForbidden();

  const { id, status } = await request.json();
  if (!id || !status) {
    return NextResponse.json(apiError("missingFields"), { status: 400 });
  }

  const updated = await prisma.contactRequest.update({
    where: { id },
    data: { status: String(status) },
  });

  return NextResponse.json(updated);
}
