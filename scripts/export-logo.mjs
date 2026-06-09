/**
 * Logo source of truth: public/logo.png (brand wordmark).
 * Favicon / app icon: app/icon.png, public/favicon.ico
 *
 * After replacing public/logo.png, regenerate icons with:
 *   python scripts/generate-icons.py
 */
import { existsSync } from "fs";

if (!existsSync("public/logo.png")) {
  console.error("Missing public/logo.png");
  process.exit(1);
}

console.log("Logo: public/logo.png");
console.log("To regenerate favicon/app icon, run: python scripts/generate-icons.py");
