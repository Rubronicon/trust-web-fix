import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { apiError } from "@/lib/i18n/api-errors";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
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
