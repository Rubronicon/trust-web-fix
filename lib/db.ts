import { PrismaClient } from "@prisma/client";
import { PrismaLibSQL as PrismaLibSQLNode } from "@prisma/adapter-libsql";
import { PrismaLibSQL as PrismaLibSQLWeb } from "@prisma/adapter-libsql/web";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

/** Use HTTPS for Turso in serverless/edge (avoids WebSocket issues on Workers) */
function normalizeTursoUrl(url: string): string {
  if (url.startsWith("libsql://")) {
    return url.replace("libsql://", "https://");
  }
  return url;
}

function useWebLibsqlAdapter(): boolean {
  return (
    process.env.CF_PAGES === "1" ||
    process.env.CLOUDFLARE_WORKER === "1" ||
    process.env.NODE_ENV === "production"
  );
}

function createPrismaClient(): PrismaClient {
  const tursoUrl = process.env.TURSO_DATABASE_URL;
  const tursoToken = process.env.TURSO_AUTH_TOKEN;
  const isProduction = process.env.NODE_ENV === "production";
  const sqliteUrl = process.env.DATABASE_URL?.startsWith("file:");

  if (isProduction && !tursoUrl && !sqliteUrl) {
    throw new Error(
      "Production database not configured. Set TURSO_DATABASE_URL + TURSO_AUTH_TOKEN in Worker Variables and secrets (runtime), not only Build variables."
    );
  }

  if (tursoUrl && tursoToken) {
    const config = {
      url: normalizeTursoUrl(tursoUrl),
      authToken: tursoToken,
    };
    const LibsqlAdapter = useWebLibsqlAdapter() ? PrismaLibSQLWeb : PrismaLibSQLNode;
    const adapter = new LibsqlAdapter(config);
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
