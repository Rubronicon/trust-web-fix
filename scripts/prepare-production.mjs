/**
 * Ensures DATABASE_URL is set for Prisma CLI during Netlify/Vercel builds.
 * Run before prisma db push when using Turso.
 */
import { execSync } from "child_process";

const tursoUrl = process.env.TURSO_DATABASE_URL;
const tursoToken = process.env.TURSO_AUTH_TOKEN;

if (tursoUrl && tursoToken && !process.env.DATABASE_URL?.startsWith("libsql:")) {
  const separator = tursoUrl.includes("?") ? "&" : "?";
  process.env.DATABASE_URL = `${tursoUrl}${separator}authToken=${tursoToken}`;
  console.log("DATABASE_URL configured from Turso credentials.");
}

if (!process.env.DATABASE_URL) {
  console.error("ERROR: DATABASE_URL is not set.");
  process.exit(1);
}

if (!process.env.NEXTAUTH_SECRET && process.env.NODE_ENV === "production") {
  console.warn("WARNING: NEXTAUTH_SECRET is not set. Auth will not work.");
}

console.log("Running prisma generate...");
execSync("npx prisma generate", { stdio: "inherit" });

console.log("Running prisma db push...");
execSync("npx prisma db push", { stdio: "inherit" });

console.log("Running prisma db seed...");
execSync("npx prisma db seed", { stdio: "inherit", env: process.env });

console.log("Running next build...");
execSync("npx next build", { stdio: "inherit" });
