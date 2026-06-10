import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { ensureDbSchema } from "@/lib/db-migrate";
import { shouldSeedDemoData } from "@/lib/env";

export const DEMO_PASSWORD = "demo1234";

export const DEMO_USERS = [
  { email: "yuli@trust.app", fullName: "יולי", avatarChar: "י" },
  { email: "noa@trust.app", fullName: "נועה כהן", avatarChar: "נ" },
  { email: "dani@trust.app", fullName: "דני לוי", avatarChar: "ד" },
  { email: "michal@trust.app", fullName: "מיכל אברהם", avatarChar: "מ" },
  { email: "amit@trust.app", fullName: "עמית שמש", avatarChar: "ע" },
  { email: "lior@trust.app", fullName: "ליאור ברק", avatarChar: "ל" },
  { email: "shira@trust.app", fullName: "שירה גולן", avatarChar: "ש" },
] as const;

export const DEMO_USER_EMAILS = new Set<string>(
  DEMO_USERS.map((u) => u.email)
);

export function isDemoUserEmail(email: string): boolean {
  return DEMO_USER_EMAILS.has(email.trim().toLowerCase());
}

export function isDemoPassword(password: string): boolean {
  return password === DEMO_PASSWORD;
}

/** Ensures demo accounts exist with the expected password (production self-heal). */
export async function ensureDemoUsers(): Promise<void> {
  if (!shouldSeedDemoData()) return;

  await ensureDbSchema();
  const hash = await bcrypt.hash(DEMO_PASSWORD, 10);

  for (const user of DEMO_USERS) {
    const coreData = {
      passwordHash: hash,
      fullName: user.fullName,
      avatarChar: user.avatarChar,
      country: "IL",
      role: "user",
      status: "active",
    };

    try {
      await prisma.user.upsert({
        where: { email: user.email },
        update: {
          ...coreData,
          emailVerified: new Date(),
          emailVerifyToken: null,
          emailVerifyExpires: null,
        },
        create: {
          email: user.email,
          ...coreData,
          emailVerified: new Date(),
        },
      });
    } catch (error) {
      console.error(`ensureDemoUsers ${user.email} full upsert failed:`, error);
      try {
        await prisma.user.upsert({
          where: { email: user.email },
          update: coreData,
          create: {
            email: user.email,
            ...coreData,
          },
        });
      } catch (minimalError) {
        console.error(`ensureDemoUsers ${user.email} minimal upsert failed:`, minimalError);
      }
    }
  }
}
