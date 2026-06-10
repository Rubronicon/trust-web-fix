import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { ensureAdminUser } from "@/lib/ensure-admin";
import { isAdminLoginEmail, resolveLoginEmail } from "@/lib/login-aliases";
import type { UserRole } from "@/lib/types";

function getAuthSecret(): string {
  const secret = process.env.NEXTAUTH_SECRET;
  if (secret) return secret;

  if (process.env.NODE_ENV === "production") {
    console.error(
      "NEXTAUTH_SECRET is missing. Add it under Workers → Settings → Variables and secrets, then redeploy."
    );
    return "missing-nextauth-secret-redeploy-required";
  }

  return "local-dev-secret";
}


export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        if (isAdminLoginEmail(credentials.email)) {
          await ensureAdminUser();
        }

        const email = resolveLoginEmail(credentials.email);
        let user = await prisma.user.findUnique({ where: { email } });
        if (!user && email === "trustadmin@trust.app") {
          user = await prisma.user.findUnique({
            where: { email: "trsutadmin@trust.app" },
          });
        }
        if (!user) return null;

        if (user.status === "disabled") {
          throw new Error("accountDisabled");
        }

        const valid = await bcrypt.compare(
          credentials.password,
          user.passwordHash
        );
        if (!valid) return null;

        if (
          user.role !== "admin" &&
          !user.emailVerified &&
          user.emailVerifyToken
        ) {
          throw new Error("emailNotVerified");
        }

        return {
          id: user.id,
          email: user.email,
          name: user.fullName,
          image: user.avatarChar,
          role: user.role as UserRole,
        };
      },
    }),
  ],
  session: { strategy: "jwt" },
  callbacks: {
    async jwt({ token, user, trigger }) {
      if (user) {
        token.id = user.id;
        token.avatarChar = user.image ?? undefined;
        token.name = user.name ?? undefined;
        token.role = (user as { role?: UserRole }).role ?? "user";
      }

      if (trigger === "update" && token.id) {
        const dbUser = await prisma.user.findUnique({
          where: { id: token.id as string },
          select: { role: true, fullName: true, avatarChar: true },
        });
        if (dbUser) {
          token.role = dbUser.role as UserRole;
          token.name = dbUser.fullName;
          token.avatarChar = dbUser.avatarChar;
        }
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.avatarChar = token.avatarChar as string;
        session.user.name = token.name as string;
        session.user.role = (token.role as UserRole) ?? "user";
      }
      return session;
    },
  },
  pages: {
    signIn: "/auth/login",
  },
  secret: getAuthSecret(),
};
