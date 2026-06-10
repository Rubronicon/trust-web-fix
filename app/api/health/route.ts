import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { ensureDbSchema } from "@/lib/db-migrate";
import {
  ensureProductionAuthUrl,
  getEffectiveAuthUrl,
  isLocalAuthUrl,
} from "@/lib/runtime-env";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  ensureProductionAuthUrl(request.url);

  const checks = {
    tursoUrl: Boolean(process.env.TURSO_DATABASE_URL),
    tursoToken: Boolean(process.env.TURSO_AUTH_TOKEN),
    nextAuthSecret: Boolean(process.env.NEXTAUTH_SECRET),
    nextAuthUrl: process.env.NEXTAUTH_URL || null,
    effectiveAuthUrl: getEffectiveAuthUrl(),
    authUrlLooksLocal: isLocalAuthUrl(process.env.NEXTAUTH_URL),
    requestOrigin: new URL(request.url).origin,
    nodeEnv: process.env.NODE_ENV || null,
    libsqlAdapter: "web",
    database: "unknown" as string,
    userCount: null as number | null,
  };

  try {
    await ensureDbSchema();
    checks.userCount = await prisma.user.count();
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
            : !checks.nextAuthSecret
              ? "Set NEXTAUTH_SECRET as a Worker secret."
              : checks.authUrlLooksLocal
                ? "Set NEXTAUTH_URL to your live Worker URL (https://trustglobal.<subdomain>.workers.dev)."
                : "Turso credentials are set but the database query failed. Check token, URL, and /api/auth/diagnose.",
      },
      { status: 500 }
    );
  }
}
