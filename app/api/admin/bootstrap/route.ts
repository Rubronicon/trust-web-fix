import { NextResponse } from "next/server";
import { ensureAdminUser, findAdminUser } from "@/lib/ensure-admin";
import { ensureDbSchema } from "@/lib/db-migrate";
import { ensureDemoContent } from "@/lib/ensure-demo-content";
import { ensureDemoUsers } from "@/lib/ensure-demo-users";

export const dynamic = "force-dynamic";

/**
 * One-time admin recovery when login fails.
 * POST with header: Authorization: Bearer <ADMIN_BOOTSTRAP_SECRET>
 * Or set ADMIN_BOOTSTRAP_SECRET=admin-bootstrap in env and pass that value.
 */
export async function POST(request: Request) {
  const secret = process.env.ADMIN_BOOTSTRAP_SECRET;
  if (!secret) {
    return NextResponse.json(
      { error: "ADMIN_BOOTSTRAP_SECRET is not configured" },
      { status: 503 }
    );
  }

  const auth = request.headers.get("authorization");
  const bearer = auth?.startsWith("Bearer ") ? auth.slice(7) : null;
  const body = await request.json().catch(() => ({}));
  const provided = bearer || body.secret;

  if (provided !== secret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await ensureDbSchema();
    await ensureDemoContent();
    await ensureDemoUsers();
    await ensureAdminUser();
    const admin = await findAdminUser();
    return NextResponse.json({
      success: true,
      email: admin?.email ?? "trustadmin@trust.app",
      role: admin?.role ?? "admin",
      loginHint: "Use username trustadmin with your ADMIN_PASSWORD (default: admin)",
      hasAdminPasswordEnv: Boolean(process.env.ADMIN_PASSWORD),
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    hint: "POST with Authorization: Bearer <ADMIN_BOOTSTRAP_SECRET> to recreate the admin account",
    defaultPassword: process.env.ADMIN_PASSWORD ? "(set via ADMIN_PASSWORD)" : "admin",
  });
}
