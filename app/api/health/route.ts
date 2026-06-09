import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const checks = {
    tursoUrl: Boolean(process.env.TURSO_DATABASE_URL),
    tursoToken: Boolean(process.env.TURSO_AUTH_TOKEN),
    nextAuthSecret: Boolean(process.env.NEXTAUTH_SECRET),
    nextAuthUrl: process.env.NEXTAUTH_URL || null,
    database: "unknown" as string,
  };

  try {
    await prisma.category.count();
    checks.database = "ok";
    return NextResponse.json({ status: "healthy", checks });
  } catch (err) {
    checks.database = err instanceof Error ? err.message : "error";
    return NextResponse.json({ status: "unhealthy", checks }, { status: 500 });
  }
}
