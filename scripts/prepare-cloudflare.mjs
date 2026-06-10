/**
 * Cloudflare Workers production build.
 * 1. Sync Turso schema (and optional seed)
 * 2. Run @opennextjs/cloudflare build (which runs `next build` internally)
 */
import { execSync } from "child_process";
import { readFileSync } from "fs";
import { createClient } from "@libsql/client";

function getTursoClient() {
  const tursoUrl = process.env.TURSO_DATABASE_URL;
  const tursoToken = process.env.TURSO_AUTH_TOKEN;

  if (!tursoUrl || !tursoToken) {
    console.error("ERROR: TURSO_DATABASE_URL and TURSO_AUTH_TOKEN are required.");
    process.exit(1);
  }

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

async function main() {
  if (!process.env.NEXTAUTH_SECRET) {
    console.warn("WARNING: NEXTAUTH_SECRET is not set. Auth will not work.");
  }

  // Do not bake auth/db secrets into the Worker bundle — runtime vars must win.
  delete process.env.NEXTAUTH_URL;
  delete process.env.NEXTAUTH_SECRET;
  delete process.env.DATABASE_URL;

  process.env.DATABASE_URL = "file:/tmp/prisma-build.db";

  console.log("Running prisma generate...");
  execSync("npx prisma generate", { stdio: "inherit" });

  const client = getTursoClient();
  await applySchema(client);

  console.log("Running prisma db seed (Turso)...");
  execSync("npx prisma db seed", {
    stdio: "inherit",
    env: { ...process.env, NODE_ENV: "production" },
  });

  console.log("Patching OpenNext workerd bundling for @libsql/isomorphic-ws...");
  execSync("node scripts/patch-opennext-workerd.mjs", { stdio: "inherit" });

  console.log("Running OpenNext Cloudflare build...");
  execSync("npx opennextjs-cloudflare build", { stdio: "inherit" });

  console.log("Stripping baked auth/db env from worker bundle...");
  execSync("node scripts/patch-opennext-env.mjs", { stdio: "inherit" });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
