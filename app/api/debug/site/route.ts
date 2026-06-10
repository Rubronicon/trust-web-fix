import { NextResponse } from "next/server";
import {
  getCategories,
  getCurrentUser,
  getFriendRequests,
  getFriends,
  getProfessionalDetail,
  getProfessionals,
  getRecommendations,
  getUserStats,
} from "@/lib/data";
import { ensureAdminUser, findAdminUser } from "@/lib/ensure-admin";
import { prisma } from "@/lib/db";
import { ensureDbSchema } from "@/lib/db-migrate";
import { getCountry } from "@/lib/i18n/country-server";
import { safeGetServerSession } from "@/lib/session";

export const dynamic = "force-dynamic";

type CheckResult = { ok: boolean; error?: string; count?: number };

async function runCheck(
  name: string,
  fn: () => Promise<unknown>
): Promise<[string, CheckResult]> {
  try {
    const result = await fn();
    const count = Array.isArray(result) ? result.length : undefined;
    return [name, { ok: true, count }];
  } catch (error) {
    return [
      name,
      {
        ok: false,
        error: error instanceof Error ? error.message : String(error),
      },
    ];
  }
}

export async function GET() {
  try {
    await ensureDbSchema();
  } catch (error) {
    console.error("ensureDbSchema in debug failed:", error);
  }

  const env = {
    tursoUrl: Boolean(process.env.TURSO_DATABASE_URL),
    tursoToken: Boolean(process.env.TURSO_AUTH_TOKEN),
    nextAuthSecret: Boolean(process.env.NEXTAUTH_SECRET),
    nextAuthUrl: process.env.NEXTAUTH_URL || null,
    nodeEnv: process.env.NODE_ENV || null,
  };

  const checks: Record<string, CheckResult> = Object.fromEntries(
    await Promise.all([
      runCheck("session", async () => safeGetServerSession()),
      runCheck("categoryCount", () => prisma.category.count()),
      runCheck("professionalCount", () => prisma.professional.count()),
      runCheck("professionalFindMany", () =>
        prisma.professional.findMany({ take: 1 })
      ),
      runCheck("recommendationInclude", () =>
        prisma.recommendation.findMany({
          include: { user: true, professional: true },
          take: 1,
        })
      ),
      runCheck("friendshipInclude", () =>
        prisma.friendship.findMany({
          include: { requester: true, addressee: true },
          take: 1,
        })
      ),
      runCheck("professionalRequestCount", () =>
        prisma.professionalRequest.count()
      ),
      runCheck("getCategories", getCategories),
      runCheck("getProfessionals", getProfessionals),
      runCheck("getRecommendations", getRecommendations),
      runCheck("getCurrentUser", getCurrentUser),
      runCheck("getFriends", () => getFriends()),
      runCheck("getFriendRequests", getFriendRequests),
      runCheck("getCountry", getCountry),
      runCheck("getProfessionalDetail", async () => {
        const pro = await prisma.professional.findFirst({ select: { id: true } });
        if (!pro) return null;
        return getProfessionalDetail(pro.id);
      }),
      runCheck("getUserStats", async () => {
        const user = await prisma.user.findFirst({ select: { id: true } });
        if (!user) return null;
        return getUserStats(user.id);
      }),
      runCheck("adminUser", async () => {
        const admin = await findAdminUser();
        return admin
          ? { email: admin.email, role: admin.role, status: admin.status }
          : null;
      }),
      runCheck("ensureAdminUser", async () => {
        await ensureAdminUser();
        const admin = await findAdminUser();
        return admin?.email ?? null;
      }),
    ])
  );

  const healthy = Object.values(checks).every((c) => c.ok);

  return NextResponse.json(
    {
      status: healthy ? "ok" : "error",
      env,
      checks,
      hint: !env.tursoUrl || !env.tursoToken
        ? "Set TURSO_DATABASE_URL and TURSO_AUTH_TOKEN under Workers runtime variables."
        : undefined,
    },
    { status: healthy ? 200 : 500 }
  );
}
