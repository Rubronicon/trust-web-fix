/**
 * Production build for Netlify/Vercel with Turso.
 * Prisma CLI only accepts file: URLs for SQLite, so we generate SQL
 * from the schema and apply it to Turso via libsql.
 */
import { execSync } from "child_process";
import { createClient } from "@libsql/client";

async function main() {
  const tursoUrl = process.env.TURSO_DATABASE_URL;
  const tursoToken = process.env.TURSO_AUTH_TOKEN;

  if (!tursoUrl || !tursoToken) {
    console.error("ERROR: TURSO_DATABASE_URL and TURSO_AUTH_TOKEN are required.");
    process.exit(1);
  }

  if (!process.env.NEXTAUTH_SECRET) {
    console.warn("WARNING: NEXTAUTH_SECRET is not set. Auth will not work.");
  }

  // Prisma CLI requires a file: URL — never use libsql:// here
  process.env.DATABASE_URL = "file:/tmp/prisma-build.db";

  console.log("Running prisma generate...");
  execSync("npx prisma generate", { stdio: "inherit" });

  console.log("Generating schema SQL...");
  const sql = execSync(
    "npx prisma migrate diff --from-empty --to-schema-datamodel prisma/schema.prisma --script",
    { encoding: "utf-8", env: process.env }
  );

  console.log("Applying schema to Turso...");
  const httpUrl = tursoUrl.startsWith("libsql://")
    ? tursoUrl.replace("libsql://", "https://")
    : tursoUrl;
  const client = createClient({ url: httpUrl, authToken: tursoToken });

  const statements = sql
    .split(";")
    .map((s) => s.trim())
    .filter((s) => s.length > 0 && !s.startsWith("--"));

  for (const statement of statements) {
    try {
      await client.execute(statement);
    } catch (err) {
      const msg = err?.message || String(err);
      if (msg.includes("already exists")) {
        console.log("Skipping (already exists):", statement.slice(0, 60) + "...");
        continue;
      }
      throw err;
    }
  }

  console.log("Running prisma db seed...");
  execSync("npx prisma db seed", {
    stdio: "inherit",
    env: { ...process.env, DATABASE_URL: "file:/tmp/prisma-build.db" },
  });

  console.log("Running next build...");
  execSync("npx next build", { stdio: "inherit" });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
