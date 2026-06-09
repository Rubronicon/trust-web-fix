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

function isHostedPlatform() {
  return Boolean(process.env.NETLIFY || process.env.VERCEL);
}

function createPrismaClient(): PrismaClient {
  const tursoUrl = process.env.TURSO_DATABASE_URL;
  const tursoToken = process.env.TURSO_AUTH_TOKEN;
  const isProduction = process.env.NODE_ENV === "production";

  if (isProduction && isHostedPlatform() && (!tursoUrl || !tursoToken)) {
    throw new Error(
      "Missing TURSO_DATABASE_URL or TURSO_AUTH_TOKEN. Add them in Netlify environment variables."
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
