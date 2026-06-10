import { NextResponse } from "next/server";
import { adminForbidden, requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/db";
import { apiError } from "@/lib/i18n/api-errors";

export async function POST(request: Request) {
  if (!(await requireAdmin())) return adminForbidden();

  const { action } = await request.json();
  if (action !== "hide" && action !== "show" && action !== "delete") {
    return NextResponse.json(apiError("missingFields"), { status: 400 });
  }

  if (action === "delete") {
    const result = await prisma.professional.deleteMany({
      where: { isPlaceholder: true },
    });
    return NextResponse.json({ success: true, count: result.count });
  }

  const result = await prisma.professional.updateMany({
    where: { isPlaceholder: true },
    data: { isHidden: action === "hide" },
  });

  return NextResponse.json({ success: true, count: result.count });
}
