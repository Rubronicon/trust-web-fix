/** Phonetic Latin → Arabic for city names without a dedicated label */
export function transliterateLatinToArabic(text: string): string {
  const map: Record<string, string> = {
    a: "ا",
    b: "ب",
    c: "ك",
    d: "د",
    e: "ي",
    f: "ف",
    g: "غ",
    h: "ه",
    i: "ي",
    j: "ج",
    k: "ك",
    l: "ل",
    m: "م",
    n: "ن",
    o: "و",
    p: "ب",
    q: "ق",
    r: "ر",
    s: "س",
    t: "ت",
    u: "و",
    v: "ف",
    w: "و",
    x: "كس",
    y: "ي",
    z: "ز",
    "'": "",
    "-": " ",
    " ": " ",
    ".": ".",
  };

  return text
    .split(" ")
    .map((word) => {
      let out = "";
      const lower = word.toLowerCase();
      for (let i = 0; i < lower.length; i++) {
        const two = lower.slice(i, i + 2);
        if (two === "ch") {
          out += "تش";
          i += 1;
          continue;
        }
        if (two === "sh") {
          out += "ش";
          i += 1;
          continue;
        }
        if (two === "th") {
          out += "ث";
          i += 1;
          continue;
        }
        if (two === "ph") {
          out += "ف";
          i += 1;
          continue;
        }
        out += map[lower[i]] ?? lower[i];
      }
      return out;
    })
    .join(" ");
}
