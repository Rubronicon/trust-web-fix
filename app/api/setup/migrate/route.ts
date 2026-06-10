import { NextResponse } from "next/server";
import { ensureDbSchema } from "@/lib/db-migrate";
import { ensureAdminUser, findAdminUser } from "@/lib/ensure-admin";
import { ensureDemoContent } from "@/lib/ensure-demo-content";
import { ensureDemoUsers } from "@/lib/ensure-demo-users";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

/**
 * Production recovery: apply schema migrations and seed demo catalog.
 * POST with Authorization: Bearer <ADMIN_BOOTSTRAP_SECRET>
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
  const provided = bearer || (body as { secret?: string }).secret;

  if (provided !== secret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await ensureDbSchema();
    await ensureDemoContent();
    await ensureDemoUsers();
    await ensureAdminUser();

    const [categoryCount, professionalCount, admin] = await Promise.all([
      prisma.category.count(),
      prisma.professional.count(),
      findAdminUser(),
    ]);

    return NextResponse.json({
      success: true,
      categoryCount,
      professionalCount,
      adminEmail: admin?.email ?? null,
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
