import { readFileSync, writeFileSync } from "fs";
import { Resvg } from "@resvg/resvg-js";

const svg = readFileSync("public/logo.svg", "utf-8");
const resvg = new Resvg(svg, {
  fitTo: { mode: "width", value: 512 },
});
const pngData = resvg.render();
const pngBuffer = pngData.asPng();
writeFileSync("public/logo.png", pngBuffer);
console.log("Created public/logo.png (512x512)");
