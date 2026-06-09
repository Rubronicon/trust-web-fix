import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { apiError } from "@/lib/i18n/api-errors";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json(apiError("notLoggedIn"), { status: 401 });
  }

  const { id } = await params;
  const { action } = await request.json();

  const friendship = await prisma.friendship.findUnique({ where: { id } });
  if (!friendship || friendship.addresseeId !== session.user.id) {
    return NextResponse.json(apiError("notFound"), { status: 404 });
  }

  await prisma.friendship.update({
    where: { id },
    data: { status: action === "accept" ? "accepted" : "declined" },
  });

  return NextResponse.json({ success: true });
}
