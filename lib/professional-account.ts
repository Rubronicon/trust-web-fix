import { prisma } from "@/lib/db";
import { safeGetServerSession } from "@/lib/session";
import type { Profile, UserRole } from "@/lib/types";

export async function getProfessionalForUser(userId: string) {
  return prisma.professional.findFirst({
    where: { userId, verificationStatus: "verified" },
  });
}

export async function getLatestApplication(userId: string) {
  return prisma.professionalApplication.findFirst({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}

export async function requireProfessionalUser(): Promise<Profile | null> {
  const session = await safeGetServerSession();
  if (!session?.user?.id) return null;

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
  });
  if (!user || user.status === "disabled") return null;

  const role = user.role as UserRole;
  if (role !== "professional" && role !== "admin") return null;

  return {
    id: user.id,
    fullName: user.fullName,
    avatarChar: user.avatarChar,
    email: user.email,
    country: user.country,
    role,
  };
}

export function isPublicProfessional(row: {
  isHidden: boolean;
  verificationStatus: string;
}): boolean {
  return !row.isHidden && row.verificationStatus === "verified";
}
