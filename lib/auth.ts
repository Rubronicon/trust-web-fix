import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { ensureDbSchema } from "@/lib/db-migrate";
import {
  ensureDemoUsers,
  isDemoPassword,
  isDemoUserEmail,
} from "@/lib/ensure-demo-users";
import {
  ADMIN_EMAIL,
  ensureAdminUser,
  findAdminUser,
  isAdminPassword,
} from "@/lib/ensure-admin";
import { shouldSeedDemoData } from "@/lib/env";
import { isAdminLoginEmail, resolveLoginEmail } from "@/lib/login-aliases";
import type { UserRole } from "@/lib/types";

function getAuthSecret(): string | undefined {
  const secret = process.env.NEXTAUTH_SECRET;
  if (secret) return secret;

  if (process.env.NODE_ENV === "production") {
    console.error(
      "NEXTAUTH_SECRET is missing at runtime. Add it under Workers → Settings → Variables and secrets, then redeploy."
    );
    return undefined;
  }

  return "local-dev-secret";
}

function toAuthUser(user: {
  id: string;
  email: string;
  fullName: string;
  avatarChar: string;
  role?: string | null;
}) {
  return {
    id: user.id,
    email: user.email,
    name: user.fullName,
    image: user.avatarChar,
    role: (
      user.role === "admin"
        ? "admin"
        : user.role === "professional"
          ? "professional"
          : "user"
    ) as UserRole,
  };
}

/** Built per request so Cloudflare runtime secrets are read after process.env is populated. */
export function getAuthOptions(): NextAuthOptions {
  return {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        try {
          await ensureDbSchema();
        } catch (error) {
          console.error("ensureDbSchema failed during login:", error);
          return null;
        }

        const isAdminAttempt = isAdminLoginEmail(credentials.email);

        if (shouldSeedDemoData()) {
          try {
            await ensureDemoUsers();
          } catch (error) {
            console.error("ensureDemoUsers failed during login:", error);
          }
        }

        if (isAdminAttempt) {
          try {
            await ensureAdminUser();
          } catch (error) {
            console.error("ensureAdminUser failed during login:", error);
          }

          if (isAdminPassword(credentials.password)) {
            let adminUser = await findAdminUser().catch(() => null);
            if (!adminUser) {
              try {
                await ensureAdminUser();
                adminUser = await findAdminUser().catch(() => null);
              } catch (error) {
                console.error("admin retry failed:", error);
              }
            }
            if (adminUser && adminUser.status !== "disabled") {
              return {
                ...toAuthUser(adminUser),
                role: "admin",
              };
            }
          }
        }

        const email = resolveLoginEmail(credentials.email);
        let user = await prisma.user.findUnique({ where: { email } });
        if (!user && email === ADMIN_EMAIL) {
          user = await findAdminUser();
        }
        if (
          !user &&
          shouldSeedDemoData() &&
          isDemoUserEmail(email) &&
          isDemoPassword(credentials.password)
        ) {
          try {
            await ensureDemoUsers();
            user = await prisma.user.findUnique({ where: { email } });
          } catch (error) {
            console.error("demo user retry failed:", error);
          }
        }
        if (!user) return null;

        if (user.status && user.status === "disabled") {
          throw new Error("accountDisabled");
        }

        let passwordOk = false;
        try {
          passwordOk = await bcrypt.compare(
            credentials.password,
            user.passwordHash
          );
        } catch (error) {
          console.error("bcrypt.compare failed:", error);
        }

        if (
          !passwordOk &&
          isAdminAttempt &&
          isAdminPassword(credentials.password)
        ) {
          passwordOk = true;
        }

        if (
          !passwordOk &&
          isDemoUserEmail(email) &&
          isDemoPassword(credentials.password)
        ) {
          passwordOk = true;
        }

        if (!passwordOk) return null;

        if (
          user.role !== "admin" &&
          !isDemoUserEmail(email) &&
          !user.emailVerified &&
          user.emailVerifyToken
        ) {
          throw new Error("emailNotVerified");
        }

        return toAuthUser(user);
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
}
