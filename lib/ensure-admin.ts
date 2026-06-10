import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";

const ADMIN_EMAIL = "trustadmin@trust.app";
const LEGACY_ADMIN_EMAIL = "trsutadmin@trust.app";

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || "admin";
}

/** Ensures the demo admin account exists with the expected password (production self-heal). */
export async function ensureAdminUser(): Promise<void> {
  const hash = await bcrypt.hash(getAdminPassword(), 10);
  const adminData = {
    passwordHash: hash,
    fullName: "Trust Admin",
    avatarChar: "A",
    role: "admin",
    status: "active",
    emailVerified: new Date(),
  };

  await prisma.user.upsert({
    where: { email: ADMIN_EMAIL },
    update: adminData,
    create: {
      email: ADMIN_EMAIL,
      ...adminData,
      country: "IL",
    },
  });

  const legacy = await prisma.user.findUnique({
    where: { email: LEGACY_ADMIN_EMAIL },
  });
  if (legacy) {
    await prisma.user.update({
      where: { id: legacy.id },
      data: adminData,
    });
  }
}
