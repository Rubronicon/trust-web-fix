import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const checks = {
    tursoUrl: Boolean(process.env.TURSO_DATABASE_URL),
    tursoToken: Boolean(process.env.TURSO_AUTH_TOKEN),
    nextAuthSecret: Boolean(process.env.NEXTAUTH_SECRET),
    nextAuthUrl: process.env.NEXTAUTH_URL || null,
    nodeEnv: process.env.NODE_ENV || null,
    libsqlAdapter: "web",
    database: "unknown" as string,
  };

  try {
    await prisma.category.count();
    await prisma.professional.findMany({ take: 1 });
    await prisma.recommendation.findMany({
      include: { user: true, professional: true },
      take: 1,
    });
    await prisma.friendship.findMany({
      include: { requester: true, addressee: true },
      take: 1,
    });
    await prisma.professionalRequest.count();
    checks.database = "ok";
    return NextResponse.json({ status: "healthy", checks });
  } catch (err) {
    checks.database = err instanceof Error ? err.message : "error";
    return NextResponse.json(
      {
        status: "unhealthy",
        checks,
        hint:
          !checks.tursoUrl || !checks.tursoToken
            ? "Add TURSO_DATABASE_URL and TURSO_AUTH_TOKEN under Workers → Settings → Variables and secrets (runtime), then redeploy."
            : "Turso credentials are set but the database query failed. Check token, URL, and that seed ran during build.",
      },
      { status: 500 }
    );
  }
}
