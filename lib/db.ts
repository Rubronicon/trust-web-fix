import { PrismaClient } from "@prisma/client";
import { PrismaLibSQL } from "@prisma/adapter-libsql";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

/** Netlify/Vercel serverless works more reliably with HTTPS than libsql:// WebSockets */
function normalizeTursoUrl(url: string): string {
  if (url.startsWith("libsql://")) {
    return url.replace("libsql://", "https://");
  }
  return url;
}

function createPrismaClient(): PrismaClient {
  const tursoUrl = process.env.TURSO_DATABASE_URL;
  const tursoToken = process.env.TURSO_AUTH_TOKEN;
  const isProduction = process.env.NODE_ENV === "production";
  const sqliteUrl = process.env.DATABASE_URL?.startsWith("file:");

  if (isProduction && !tursoUrl && !sqliteUrl) {
    throw new Error(
      "Production database not configured. Set DATABASE_URL (SQLite on VPS) or TURSO_DATABASE_URL + TURSO_AUTH_TOKEN."
    );
  }

  if (tursoUrl && tursoToken) {
    const adapter = new PrismaLibSQL({
      url: normalizeTursoUrl(tursoUrl),
      authToken: tursoToken,
    });
    return new PrismaClient({ adapter });
  }

  return new PrismaClient({
    log: isProduction ? [] : ["error"],
  });
}

function getPrismaClient(): PrismaClient {
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = createPrismaClient();
  }
  return globalForPrisma.prisma;
}

export const prisma = new Proxy({} as PrismaClient, {
  get(_target, prop) {
    const client = getPrismaClient();
    const value = Reflect.get(client, prop, client);
    if (typeof value === "function") {
      return value.bind(client);
    }
    return value;
  },
});
