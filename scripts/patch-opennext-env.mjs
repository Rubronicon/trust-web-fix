/**
 * Remove baked auth/db env from the OpenNext worker bundle.
 * Cloudflare runtime Variables and secrets must supply these — build-time
 * values are not available when the Worker handles requests.
 */
import { existsSync, writeFileSync } from "fs";

const path = ".open-next/cloudflare/next-env.mjs";

if (!existsSync(path)) {
  console.warn("patch-opennext-env: next-env.mjs not found, skipping");
  process.exit(0);
}

const clean = `export const production = {};
export const development = {};
export const test = {};
`;

writeFileSync(path, clean);
console.log(
  "patch-opennext-env: cleared baked DATABASE_URL / NEXTAUTH_* from worker bundle"
);
