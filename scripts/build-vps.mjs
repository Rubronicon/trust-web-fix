/**
 * Production build for self-hosted VPS (Oracle, etc.).
 * Uses Turso if TURSO_* env vars are set; otherwise local SQLite via DATABASE_URL.
 */
import { execSync } from "child_process";
import { readFileSync, mkdirSync, existsSync } from "fs";
import { dirname } from "path";
import { createClient } from "@libsql/client";

function getTursoClient() {
  const tursoUrl = process.env.TURSO_DATABASE_URL;
  const tursoToken = process.env.TURSO_AUTH_TOKEN;

  if (!tursoUrl || !tursoToken) return null;

  const httpUrl = tursoUrl.startsWith("libsql://")
    ? tursoUrl.replace("libsql://", "https://")
    : tursoUrl;

  return createClient({ url: httpUrl, authToken: tursoToken });
}

async function applySchema(client) {
  const sql = readFileSync("prisma/schema.sql", "utf-8");
  const statements = sql
    .split("\n")
    .filter((line) => !line.trim().startsWith("--"))
    .join("\n")
    .split(";")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  console.log(`Applying ${statements.length} SQL statements to Turso...`);

  for (const statement of statements) {
    try {
      await client.execute(statement);
      console.log("OK:", statement.slice(0, 50).replace(/\s+/g, " ") + "...");
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      if (message.includes("duplicate column")) {
        console.log("SKIP (exists):", statement.slice(0, 50).replace(/\s+/g, " ") + "...");
        continue;
      }
      throw error;
    }
  }
}

function ensureSqliteDir() {
  const dbUrl = process.env.DATABASE_URL;
  if (!dbUrl?.startsWith("file:")) return;

  const path = dbUrl.replace(/^file:/, "");
  const dir = dirname(path);
  if (dir && dir !== "." && !existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    console.log("Created database directory:", dir);
  }
}

async function main() {
  if (!process.env.NEXTAUTH_SECRET) {
    console.error("ERROR: NEXTAUTH_SECRET is required for VPS production.");
    process.exit(1);
  }

  if (!process.env.NEXTAUTH_URL) {
    console.warn("WARNING: NEXTAUTH_URL is not set. Auth callbacks may fail.");
  }

  console.log("Running prisma generate...");
  execSync("npx prisma generate", { stdio: "inherit" });

  const turso = getTursoClient();

  if (turso) {
    process.env.DATABASE_URL = "file:/tmp/prisma-build.db";
    await applySchema(turso);
    console.log("Running prisma db seed (Turso)...");
    execSync("npx prisma db seed", {
      stdio: "inherit",
      env: { ...process.env, NODE_ENV: "production" },
    });
  } else {
    ensureSqliteDir();
    console.log("Using local SQLite:", process.env.DATABASE_URL);
    execSync("npx prisma db push", { stdio: "inherit" });
    if (process.env.SEED_DEMO_DATA === "true") {
      console.log("Running prisma db seed (SQLite)...");
      execSync("npx prisma db seed", {
        stdio: "inherit",
        env: { ...process.env, NODE_ENV: "production" },
      });
    }
  }

  console.log("Running next build...");
  execSync("npx next build", { stdio: "inherit" });
  console.log("VPS build complete.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
