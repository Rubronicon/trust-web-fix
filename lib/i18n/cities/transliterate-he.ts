/** Phonetic Latin → Hebrew for city names without a dedicated Hebrew label */
export function transliterateLatinToHebrew(text: string): string {
  const map: Record<string, string> = {
    a: "א", b: "ב", c: "ק", d: "ד", e: "ה", f: "ף", g: "ג", h: "ה",
    i: "י", j: "ג'", k: "ק", l: "ל", m: "מ", n: "נ", o: "ו", p: "פ",
    q: "ק", r: "ר", s: "ס", t: "ט", u: "ו", v: "ב", w: "ו", x: "קס",
    y: "י", z: "ז", "'": "", "-": "-", " ": " ", ".": ".",
  };

  return text
    .split(" ")
    .map((word) => {
      let out = "";
      const lower = word.toLowerCase();
      for (let i = 0; i < lower.length; i++) {
        const two = lower.slice(i, i + 2);
        if (two === "ch") {
          out += "צ'";
          i += 1;
          continue;
        }
        if (two === "sh") {
          out += "ש";
          i += 1;
          continue;
        }
        if (two === "th") {
          out += "ת";
          i += 1;
          continue;
        }
        if (two === "ph") {
          out += "פ";
          i += 1;
          continue;
        }
        if (two === "kh") {
          out += "ח";
          i += 1;
          continue;
        }
        out += map[lower[i]] ?? lower[i];
      }
      return out;
    })
    .join(" ");
}
