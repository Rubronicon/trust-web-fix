import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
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
  const env = {
    tursoUrl: config.tursoUrl,
    tursoToken: config.tursoToken,
    nextAuthSecret: config.nextAuthSecret,
    nextAuthUrl: config.nextAuthUrl,
    effectiveAuthUrl: getEffectiveAuthUrl(),
    authUrlLooksLocal: config.authUrlLooksLocal,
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
    config.authReady && checks.userTable?.ok && checks.bcrypt?.ok;

  return NextResponse.json(
    {
      status: healthy ? "ok" : "error",
      env,
      checks,
      hints: getRuntimeConfigHints(config),
    },
    { status: healthy ? 200 : 503 }
  );
}
