import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { safeGetServerSession } from "@/lib/session";
import type { UserRole } from "@/lib/types";

export async function getSessionUser() {
  const session = await safeGetServerSession();
  if (!session?.user?.id) return null;

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      email: true,
      fullName: true,
      avatarChar: true,
      country: true,
      role: true,
    },
  });

  return user;
}

export async function requireAdmin() {
  const user = await getSessionUser();
  if (!user || user.role !== "admin") return null;
  return user;
}

export function adminForbidden() {
  return NextResponse.json({ errorKey: "forbidden" }, { status: 403 });
}

export function isAdminRole(role: string | undefined | null): role is "admin" {
  return role === "admin";
}

export type { UserRole };
