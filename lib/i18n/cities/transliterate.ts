/** Simple Latin → Cyrillic transliteration for city names without a dedicated Russian label */
export function transliterateLatinToRussian(text: string): string {
  const map: Record<string, string> = {
    a: "а", b: "б", c: "к", d: "д", e: "е", f: "ф", g: "г", h: "х",
    i: "и", j: "дж", k: "к", l: "л", m: "м", n: "н", o: "о", p: "п",
    q: "к", r: "р", s: "с", t: "т", u: "у", v: "в", w: "в", x: "кс",
    y: "й", z: "з",
    "'": "", "-": "-", " ": " ", ".": ".",
  };

  let out = "";
  const lower = text.toLowerCase();
  let i = 0;
  while (i < lower.length) {
    const two = lower.slice(i, i + 2);
    if (two === "ch") { out += "ч"; i += 2; continue; }
    if (two === "sh") { out += "ш"; i += 2; continue; }
    if (two === "th") { out += "т"; i += 2; continue; }
    if (two === "ph") { out += "ф"; i += 2; continue; }
    if (two === "kh") { out += "х"; i += 2; continue; }
    if (two === "zh") { out += "ж"; i += 2; continue; }
    const ch = lower[i];
    const isUpper = text[i] === text[i]?.toUpperCase() && text[i] !== text[i]?.toLowerCase();
    const tr = map[ch] ?? ch;
    out += isUpper ? capitalizeRu(tr) : tr;
    i += 1;
  }
  return out;
}

function capitalizeRu(s: string): string {
  if (!s) return s;
  return s[0].toUpperCase() + s.slice(1);
}
