import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { apiError } from "@/lib/i18n/api-errors";

export async function GET(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json(apiError("notLoggedIn"), { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") || "";

  if (q.length < 2) {
    return NextResponse.json([]);
  }

  const users = await prisma.user.findMany({
    where: {
      fullName: { contains: q },
      NOT: { id: session.user.id },
    },
    select: { id: true, fullName: true, avatarChar: true },
    take: 10,
  });

  return NextResponse.json(
    users.map((u) => ({
      id: u.id,
      fullName: u.fullName,
      avatarChar: u.avatarChar,
    }))
  );
}
