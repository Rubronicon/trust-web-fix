import { NextResponse } from "next/server";
import { adminForbidden, requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/db";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) return adminForbidden();

  const { id } = await params;
  const { role } = await request.json();

  if (role !== "admin" && role !== "user") {
    return NextResponse.json({ errorKey: "missingFields" }, { status: 400 });
  }

  if (id === admin.id && role !== "admin") {
    return NextResponse.json({ errorKey: "cannotDemoteSelf" }, { status: 400 });
  }

  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) {
    return NextResponse.json({ errorKey: "notFound" }, { status: 404 });
  }

  const updated = await prisma.user.update({
    where: { id },
    data: { role },
    select: {
      id: true,
      email: true,
      fullName: true,
      role: true,
    },
  });

  return NextResponse.json(updated);
}
