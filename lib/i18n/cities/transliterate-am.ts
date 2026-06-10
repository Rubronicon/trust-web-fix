/** Phonetic Latin → Amharic (Ethiopic) for city names without a dedicated label */
export function transliterateLatinToAmharic(text: string): string {
  const map: Record<string, string> = {
    a: "አ",
    b: "ብ",
    c: "ክ",
    d: "ድ",
    e: "እ",
    f: "ፍ",
    g: "ግ",
    h: "ህ",
    i: "ኢ",
    j: "ጀ",
    k: "ክ",
    l: "ል",
    m: "ም",
    n: "ን",
    o: "ኦ",
    p: "ፕ",
    q: "ቅ",
    r: "ር",
    s: "ስ",
    t: "ት",
    u: "ኡ",
    v: "ቭ",
    w: "ው",
    x: "ክስ",
    y: "ይ",
    z: "ዝ",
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
          out += "ች";
          i += 1;
          continue;
        }
        if (two === "sh") {
          out += "ሽ";
          i += 1;
          continue;
        }
        if (two === "th") {
          out += "ት";
          i += 1;
          continue;
        }
        if (two === "ph") {
          out += "ፍ";
          i += 1;
          continue;
        }
        if (two === "kh") {
          out += "ክ";
          i += 1;
          continue;
        }
        out += map[lower[i]] ?? lower[i];
      }
      return out;
    })
    .join(" ");
}
