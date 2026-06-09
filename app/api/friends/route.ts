import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { apiError } from "@/lib/i18n/api-errors";
import { safeGetServerSession } from "@/lib/session";

export async function POST(request: Request) {
  const session = await safeGetServerSession();
  if (!session?.user?.id) {
    return NextResponse.json(apiError("notLoggedIn"), { status: 401 });
  }

  const { addresseeId } = await request.json();
  if (!addresseeId) {
    return NextResponse.json(apiError("missingUserId"), { status: 400 });
  }

  if (addresseeId === session.user.id) {
    return NextResponse.json(apiError("cannotAddSelf"), { status: 400 });
  }

  try {
    await prisma.friendship.create({
      data: {
        requesterId: session.user.id,
        addresseeId,
        status: "pending",
      },
    });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(apiError("requestExists"), { status: 409 });
  }
}
