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
  const body = await request.json();
  const { role, status } = body;

  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) {
    return NextResponse.json({ errorKey: "notFound" }, { status: 404 });
  }

  const data: { role?: string; status?: string } = {};

  if (role !== undefined) {
    if (role !== "admin" && role !== "user") {
      return NextResponse.json({ errorKey: "missingFields" }, { status: 400 });
    }
    if (id === admin.id && role !== "admin") {
      return NextResponse.json({ errorKey: "cannotDemoteSelf" }, { status: 400 });
    }
    data.role = role;
  }

  if (status !== undefined) {
    if (status !== "active" && status !== "disabled") {
      return NextResponse.json({ errorKey: "missingFields" }, { status: 400 });
    }
    if (id === admin.id && status === "disabled") {
      return NextResponse.json({ errorKey: "cannotDisableSelf" }, { status: 400 });
    }
    data.status = status;
  }

  if (Object.keys(data).length === 0) {
    return NextResponse.json({ errorKey: "missingFields" }, { status: 400 });
  }

  const updated = await prisma.user.update({
    where: { id },
    data,
    select: {
      id: true,
      email: true,
      fullName: true,
      role: true,
      status: true,
    },
  });

  return NextResponse.json(updated);
}
