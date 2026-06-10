import { readFileSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

// 1. Read translated dictionary
const dict = JSON.parse(readFileSync(join(root, "scripts", "ru-cities.json"), "utf8"));

// 2. Update world.ts
let world = readFileSync(join(root, "lib", "i18n", "cities", "world.ts"), "utf8");
// Regex match city("...", "...", "English Name", { ..., ru: "Old Name", ... })
// We can't just regex replace easily without capturing. Let's do it carefully.
world = world.replace(/city\("([^"]+)", "([^"]+)", "([^"]+)", \{([^}]+)\}\)/g, (match, id, cc, en, opts) => {
  if (dict[en]) {
    // Replace the ru value
    const newOpts = opts.replace(/ru: "([^"]+)"/, `ru: "${dict[en].replace(/"/g, '\\"')}"`);
    return `city("${id}", "${cc}", "${en}", {${newOpts}})`;
  }
  return match;
});
writeFileSync(join(root, "lib", "i18n", "cities", "world.ts"), world);
console.log("Updated world.ts");

// 3. Update exonyms.ts
let exonyms = readFileSync(join(root, "lib", "i18n", "cities", "exonyms.ts"), "utf8");
exonyms = exonyms.replace(/  "([^"]+)": \{([^}]+)\}/g, (match, en, opts) => {
  if (dict[en]) {
    const newOpts = opts.replace(/ru: "([^"]+)"/, `ru: "${dict[en].replace(/"/g, '\\"')}"`);
    return `  "${en}": {${newOpts}}`;
  }
  return match;
});
writeFileSync(join(root, "lib", "i18n", "cities", "exonyms.ts"), exonyms);
console.log("Updated exonyms.ts");
