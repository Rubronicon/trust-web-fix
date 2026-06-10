/**
 * Generates lib/i18n/cities/exonyms.ts from all city English names.
 * Run: node scripts/generate-city-exonyms.mjs
 */
import { readFileSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { resolveExonyms } from "./city-exonyms.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function collectEnglishNames() {
  const names = new Set();

  const israel = readFileSync(join(root, "lib", "i18n", "cities", "israel.ts"), "utf8");
  for (const m of israel.matchAll(/en: "([^"]+)"/g)) names.add(m[1]);

  const cityData = readFileSync(join(root, "scripts", "generate-locations.mjs"), "utf8");
  for (const m of cityData.matchAll(/\["[A-Z]{2}", "[^"]+", "([^"]+)"/g)) names.add(m[1]);

  const core = readFileSync(join(root, "lib", "i18n", "city-data.ts"), "utf8");
  for (const m of core.matchAll(/en: "([^"]+)"/g)) names.add(m[1]);

  return [...names].sort();
}

function esc(s) {
  return s.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

const names = collectEnglishNames();
let out = `import type { Locale } from "../types";

/** Auto-generated city exonyms — run scripts/generate-city-exonyms.mjs to update */
export const CITY_EXONYMS: Record<string, Partial<Record<Locale, string>>> = {\n`;

for (const en of names) {
  const { he, ru, fr, es, ar, am } = resolveExonyms(en);
  out += `  "${esc(en)}": { he: "${esc(he)}", ru: "${esc(ru)}", fr: "${esc(fr)}", es: "${esc(es)}", ar: "${esc(ar)}", am: "${esc(am)}" },\n`;
}

out += `};\n`;
writeFileSync(join(root, "lib", "i18n", "cities", "exonyms.ts"), out);
console.log(`Generated exonyms for ${names.length} cities.`);
