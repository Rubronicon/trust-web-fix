import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { ensureDbSchema } from "@/lib/db-migrate";

export const ADMIN_EMAIL = "trustadmin@trust.app";
export const LEGACY_ADMIN_EMAIL = "trsutadmin@trust.app";

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || "admin";
}

export function isAdminPassword(password: string): boolean {
  return password === getAdminPassword();
}

export async function findAdminUser() {
  const canonical = await prisma.user.findUnique({ where: { email: ADMIN_EMAIL } });
  if (canonical) return canonical;

  return prisma.user.findUnique({ where: { email: LEGACY_ADMIN_EMAIL } });
}

/** Ensures the demo admin account exists with the expected password (production self-heal). */
export async function ensureAdminUser(): Promise<void> {
  await ensureDbSchema();

  const hash = await bcrypt.hash(getAdminPassword(), 10);
  const coreData = {
    passwordHash: hash,
    fullName: "Trust Admin",
    avatarChar: "A",
    role: "admin",
    status: "active",
  };

  try {
    await prisma.user.upsert({
      where: { email: ADMIN_EMAIL },
      update: { ...coreData, emailVerified: new Date() },
      create: {
        email: ADMIN_EMAIL,
        ...coreData,
        country: "IL",
        emailVerified: new Date(),
      },
    });
  } catch (error) {
    console.error("ensureAdminUser full upsert failed, retrying without emailVerified:", error);
    try {
      await prisma.user.upsert({
        where: { email: ADMIN_EMAIL },
        update: coreData,
        create: {
          email: ADMIN_EMAIL,
          ...coreData,
          country: "IL",
        },
      });
    } catch (minimalError) {
      console.error("ensureAdminUser minimal upsert failed:", minimalError);
      await prisma.user.upsert({
        where: { email: ADMIN_EMAIL },
        update: {
          passwordHash: hash,
          fullName: "Trust Admin",
          avatarChar: "A",
        },
        create: {
          email: ADMIN_EMAIL,
          passwordHash: hash,
          fullName: "Trust Admin",
          avatarChar: "A",
          country: "IL",
        },
      });
    }
  }

  const legacy = await prisma.user.findUnique({
    where: { email: LEGACY_ADMIN_EMAIL },
  });
  if (legacy) {
    try {
      await prisma.user.update({
        where: { id: legacy.id },
        data: { ...coreData, emailVerified: new Date() },
      });
    } catch {
      await prisma.user.update({
        where: { id: legacy.id },
        data: coreData,
      });
    }
  }
}
