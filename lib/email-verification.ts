import { randomBytes } from "crypto";
import { prisma } from "@/lib/db";
import { sendEmail } from "@/lib/email";

const VERIFY_EXPIRY_HOURS = 24;

export function isEmailVerificationRequired(): boolean {
  if (process.env.EMAIL_VERIFICATION === "false") return false;
  if (process.env.EMAIL_VERIFICATION === "true") {
    return Boolean(process.env.RESEND_API_KEY);
  }
  // Only require verification when email can actually be sent from a configured sender.
  return Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM);
}

function verificationBaseUrl(): string {
  return (
    process.env.NEXTAUTH_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    "http://localhost:3000"
  );
}

export function generateVerifyToken(): string {
  return randomBytes(32).toString("hex");
}

export async function sendVerificationEmail(
  email: string,
  fullName: string,
  token: string
): Promise<boolean> {
  const url = `${verificationBaseUrl()}/auth/verify-email?token=${encodeURIComponent(token)}`;
  return sendEmail({
    to: email,
    subject: "Verify your Trust account",
    html: `
      <p>Hi ${fullName},</p>
      <p>Thanks for signing up for Trust. Please verify your email address:</p>
      <p><a href="${url}">Verify my email</a></p>
      <p>This link expires in ${VERIFY_EXPIRY_HOURS} hours. If you did not sign up, you can ignore this email.</p>
    `,
  });
}

export async function createEmailVerification(userId: string): Promise<string> {
  const token = generateVerifyToken();
  const expires = new Date(Date.now() + VERIFY_EXPIRY_HOURS * 60 * 60 * 1000);

  await prisma.user.update({
    where: { id: userId },
    data: {
      emailVerifyToken: token,
      emailVerifyExpires: expires,
      emailVerified: null,
    },
  });

  return token;
}

export async function verifyEmailToken(token: string): Promise<boolean> {
  const user = await prisma.user.findFirst({
    where: {
      emailVerifyToken: token,
      emailVerifyExpires: { gt: new Date() },
    },
  });

  if (!user) return false;

  await prisma.user.update({
    where: { id: user.id },
    data: {
      emailVerified: new Date(),
      emailVerifyToken: null,
      emailVerifyExpires: null,
    },
  });

  return true;
}

export async function resendVerificationEmail(email: string): Promise<"sent" | "notFound" | "alreadyVerified" | "failed"> {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return "notFound";
  if (user.emailVerified) return "alreadyVerified";
  if (user.role === "admin") return "alreadyVerified";

  const token = await createEmailVerification(user.id);
  const sent = await sendVerificationEmail(user.email, user.fullName, token);
  return sent ? "sent" : "failed";
}
