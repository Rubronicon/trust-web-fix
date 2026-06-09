import { readFileSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { resolveExonyms } from "./city-exonyms.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const path = join(root, "lib", "i18n", "cities", "israel.ts");
let src = readFileSync(path, "utf8");

src = src.replace(
  /en: "([^"]+)"([^}]*?)am: "([^"]+)"/g,
  (match, en, middle, am) => {
    const es = resolveExonyms(en).es;
    if (middle.includes("es:")) return match;
    return `en: "${en}"${middle}am: "${am}", es: "${es.replace(/"/g, '\\"')}"`;
  }
);

writeFileSync(path, src);
console.log("Patched israel.ts with Spanish labels.");
