/**
 * Manually sync schema + seed to Turso (run if tables are missing).
 * Usage: TURSO_DATABASE_URL=... TURSO_AUTH_TOKEN=... node scripts/sync-turso.mjs
 */
import { readFileSync } from "fs";
import { execSync } from "child_process";
import { createClient } from "@libsql/client";

const tursoUrl = process.env.TURSO_DATABASE_URL;
const tursoToken = process.env.TURSO_AUTH_TOKEN;

if (!tursoUrl || !tursoToken) {
  console.error("Set TURSO_DATABASE_URL and TURSO_AUTH_TOKEN");
  process.exit(1);
}

const httpUrl = tursoUrl.startsWith("libsql://")
  ? tursoUrl.replace("libsql://", "https://")
  : tursoUrl;

const client = createClient({ url: httpUrl, authToken: tursoToken });

const sql = readFileSync("prisma/schema.sql", "utf-8");
const statements = sql
  .split("\n")
  .filter((line) => !line.trim().startsWith("--"))
  .join("\n")
  .split(";")
  .map((s) => s.trim())
  .filter((s) => s.length > 0);

console.log("Applying schema...");
for (const statement of statements) {
  try {
    await client.execute(statement);
    console.log("OK");
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (message.includes("duplicate column")) {
      console.log("SKIP (exists)");
      continue;
    }
    throw error;
  }
}

process.env.DATABASE_URL = "file:/tmp/prisma-build.db";
execSync("npx prisma generate", { stdio: "inherit" });

console.log("Seeding...");
execSync("npx prisma db seed", {
  stdio: "inherit",
  env: { ...process.env, NODE_ENV: "production" },
});

console.log("Done! Turso is ready.");
