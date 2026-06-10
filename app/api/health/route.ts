import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { ensureDbSchema } from "@/lib/db-migrate";
import {
  ensureProductionAuthUrl,
  getEffectiveAuthUrl,
  getRuntimeConfigHints,
  getRuntimeConfigStatus,
} from "@/lib/runtime-env";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  ensureProductionAuthUrl(request.url);

  const config = getRuntimeConfigStatus();
  const checks = {
    tursoUrl: config.tursoUrl,
    tursoToken: config.tursoToken,
    nextAuthSecret: config.nextAuthSecret,
    nextAuthUrl: config.nextAuthUrl,
    effectiveAuthUrl: getEffectiveAuthUrl(),
    authUrlLooksLocal: config.authUrlLooksLocal,
    requestOrigin: new URL(request.url).origin,
    nodeEnv: process.env.NODE_ENV || null,
    libsqlAdapter: "web",
    database: "unknown" as string,
    userCount: null as number | null,
  };

  const hints = getRuntimeConfigHints(config);

  if (!config.databaseReady) {
    return NextResponse.json({
      status: "misconfigured",
      checks,
      hints,
      diagnoseUrl: "/api/auth/diagnose",
    });
  }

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

    const healthy = config.authReady;
    return NextResponse.json({
      status: healthy ? "healthy" : "misconfigured",
      checks,
      hints: healthy ? [] : hints,
      diagnoseUrl: "/api/auth/diagnose",
    });
  } catch (err) {
    checks.database = err instanceof Error ? err.message : "error";
    return NextResponse.json({
      status: "unhealthy",
      checks,
      hints: [
        ...hints,
        "Turso credentials are set but the database query failed. Check token, URL, and /api/auth/diagnose.",
      ],
      diagnoseUrl: "/api/auth/diagnose",
    });
  }
}
