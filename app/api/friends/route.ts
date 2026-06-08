import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "לא מחובר" }, { status: 401 });
  }

  const { addresseeId } = await request.json();
  if (!addresseeId) {
    return NextResponse.json({ error: "חסר מזהה משתמש" }, { status: 400 });
  }

  if (addresseeId === session.user.id) {
    return NextResponse.json({ error: "לא ניתן להוסיף את עצמך" }, { status: 400 });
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
    return NextResponse.json(
      { error: "בקשת חברות כבר קיימת" },
      { status: 409 }
    );
  }
}
