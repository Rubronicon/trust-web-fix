import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { ensureDbSchema } from "@/lib/db-migrate";
import { ensureProductionAuthUrl, getEffectiveAuthUrl, isLocalAuthUrl } from "@/lib/runtime-env";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  ensureProductionAuthUrl(request.url);

  const env = {
    tursoUrl: Boolean(process.env.TURSO_DATABASE_URL),
    tursoToken: Boolean(process.env.TURSO_AUTH_TOKEN),
    nextAuthSecret: Boolean(process.env.NEXTAUTH_SECRET),
    nextAuthUrl: process.env.NEXTAUTH_URL ?? null,
    effectiveAuthUrl: getEffectiveAuthUrl(),
    authUrlLooksLocal: isLocalAuthUrl(process.env.NEXTAUTH_URL),
    nodeEnv: process.env.NODE_ENV ?? null,
    requestOrigin: new URL(request.url).origin,
  };

  const checks: Record<string, { ok: boolean; error?: string }> = {};

  try {
    await ensureDbSchema();
    checks.migrate = { ok: true };
  } catch (error) {
    checks.migrate = {
      ok: false,
      error: error instanceof Error ? error.message : String(error),
    };
  }

  try {
    const count = await prisma.user.count();
    checks.userTable = { ok: true, error: `count=${count}` };
  } catch (error) {
    checks.userTable = {
      ok: false,
      error: error instanceof Error ? error.message : String(error),
    };
  }

  try {
    const hash = await bcrypt.hash("test-auth-diagnose", 4);
    const ok = await bcrypt.compare("test-auth-diagnose", hash);
    checks.bcrypt = { ok };
    if (!ok) checks.bcrypt = { ok: false, error: "compare failed" };
  } catch (error) {
    checks.bcrypt = {
      ok: false,
      error: error instanceof Error ? error.message : String(error),
    };
  }

  const healthy =
    env.tursoUrl &&
    env.tursoToken &&
    env.nextAuthSecret &&
    checks.userTable?.ok &&
    checks.bcrypt?.ok;

  return NextResponse.json(
    {
      status: healthy ? "ok" : "error",
      env,
      checks,
      hints: [
        !env.tursoUrl || !env.tursoToken
          ? "Set TURSO_DATABASE_URL and TURSO_AUTH_TOKEN as Worker runtime variables."
          : null,
        !env.nextAuthSecret
          ? "Set NEXTAUTH_SECRET as a Worker secret."
          : null,
        env.authUrlLooksLocal
          ? "NEXTAUTH_URL was localhost — auto-fixed per request. Also set it in Cloudflare to your live URL."
          : null,
      ].filter(Boolean),
    },
    { status: healthy ? 200 : 500 }
  );
}
