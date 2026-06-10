import { readFileSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import translate from "google-translate-api-x";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const exonymsFile = join(root, "lib", "i18n", "cities", "exonyms.ts");
const content = readFileSync(exonymsFile, "utf8");

// Extract all english names
const names = [];
for (const match of content.matchAll(/  "([^"]+)": \{/g)) {
  names.push(match[1]);
}

console.log(`Found ${names.length} cities to translate.`);

async function delay(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function run() {
  const overrides = {};
  
  // We'll process in chunks to avoid rate limits
  const chunkSize = 20;
  for (let i = 0; i < names.length; i += chunkSize) {
    const chunk = names.slice(i, i + chunkSize);
    console.log(`Translating ${i} to ${i + chunk.length}...`);
    try {
      const res = await translate(chunk, { to: "ru" });
      const translations = Array.isArray(res) ? res.map(r => r.text) : [res.text];
      
      for (let j = 0; j < chunk.length; j++) {
        overrides[chunk[j]] = translations[j];
      }
      
      await delay(500); // 0.5s between requests
    } catch (e) {
      console.error(`Error on chunk ${i}:`, e.message);
      // Wait longer on error and try again
      await delay(2000);
      try {
        const res = await translate(chunk, { to: "ru" });
        const translations = Array.isArray(res) ? res.map(r => r.text) : [res.text];
        for (let j = 0; j < chunk.length; j++) {
          overrides[chunk[j]] = translations[j];
        }
      } catch (err) {
        console.error(`Retry failed chunk ${i}:`, err.message);
        // Fallback to English if totally failed
        for (let j = 0; j < chunk.length; j++) {
          overrides[chunk[j]] = chunk[j];
        }
      }
    }
  }

  writeFileSync(join(root, "scripts", "ru-cities.json"), JSON.stringify(overrides, null, 2));
  console.log("Saved to scripts/ru-cities.json");
}

run();
