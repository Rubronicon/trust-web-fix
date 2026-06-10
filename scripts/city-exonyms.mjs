/**
 * Resolves city display labels for non-English locales.
 * Used by scripts/generate-locations.mjs and scripts/generate-city-exonyms.mjs
 */

const KNOWN = {
  "Tel Aviv": { ru: "Тель-Авив", fr: "Tel-Aviv", es: "Tel Aviv", ar: "تل أبيب", am: "ቴል አቪቭ" },
  Jerusalem: { ru: "Иерусалим", fr: "Jérusalem", es: "Jerusalén", ar: "القدس", am: "እየሩሳሌም" },
  Haifa: { ru: "Хайфа", fr: "Haïfa", es: "Haifa", ar: "حيفا", am: "ሐይፋ" },
  "New York": { ru: "Нью-Йорк", fr: "New York", es: "Nueva York", ar: "نيويورك", am: "ኒው ዮርክ" },
  "Los Angeles": { ru: "Лос-Анджелес", fr: "Los Angeles", es: "Los Ángeles", ar: "لوس أنجلوس", am: "ሎስ አንጀለስ" },
  Chicago: { ru: "Чикаго", fr: "Chicago", es: "Chicago", ar: "شيكاغو", am: "ሺካጎ" },
  London: { ru: "Лондон", fr: "Londres", es: "Londres", ar: "لندن", am: "ሎንዶን" },
  Paris: { ru: "Париж", fr: "Paris", es: "París", ar: "باريس", am: "ፓሪስ" },
  Berlin: { ru: "Берлин", fr: "Berlin", es: "Berlín", ar: "برلين", am: "በርሊን" },
  Munich: { ru: "Мюнхен", fr: "Munich", es: "Múnich", ar: "ميونخ", am: "ሙኒክ" },
  Hamburg: { ru: "Гамбург", fr: "Hambourg", es: "Hamburgo", ar: "هامبورغ", am: "ሃምቡርግ" },
  Moscow: { ru: "Москва", fr: "Moscou", es: "Moscú", ar: "موسكو", am: "ሞስኮ" },
  "Saint Petersburg": { ru: "Санкт-Петербург", fr: "Saint-Pétersbourg", es: "San Petersburgo", ar: "سانت بطرسبرغ", am: "ሳንት ፔተርስበርግ" },
  Beijing: { ru: "Пекин", fr: "Pékin", es: "Pekín", ar: "بكين", am: "ቤዪጂንግ" },
  Shanghai: { ru: "Шанхай", fr: "Shanghai", es: "Shanghái", ar: "شنغهاي", am: "ሻንግሃይ" },
  Tokyo: { ru: "Токио", fr: "Tokyo", es: "Tokio", ar: "طوكيو", am: "ቶኪዮ" },
  Seoul: { ru: "Сеул", fr: "Séoul", es: "Seúl", ar: "سيول", am: "ሶይል" },
  Mumbai: { ru: "Мумбаи", fr: "Mumbai", es: "Bombay", ar: "مومباي", am: "ሙምባይ" },
  Delhi: { ru: "Дели", fr: "Delhi", es: "Delhi", ar: "دلهي", am: "ዴሊ" },
  Sydney: { ru: "Сидней", fr: "Sydney", es: "Sídney", ar: "سيدني", am: "ሲድኒ" },
  Melbourne: { ru: "Мельбурн", fr: "Melbourne", es: "Melbourne", ar: "ملبورن", am: "ሜልበርን" },
  Toronto: { ru: "Торонто", fr: "Toronto", es: "Toronto", ar: "تورونتو", am: "ቶሮንቶ" },
  Montreal: { ru: "Монреаль", fr: "Montréal", es: "Montreal", ar: "مونتريال", am: "ሞንትሪያል" },
  "São Paulo": { ru: "Сан-Паулу", fr: "São Paulo", es: "São Paulo", ar: "ساو باولو", am: "ሳኦ ፓውሎ" },
  "Rio de Janeiro": { ru: "Рио-де-Жанейро", fr: "Rio de Janeiro", es: "Río de Janeiro", ar: "ريو دي جانيرو", am: "ሪዮ ዴ ጃኔይሮ" },
  Dubai: { ru: "Дубай", fr: "Dubaï", es: "Dubái", ar: "دبي", am: "ዱባይ" },
  Riyadh: { ru: "Эр-Рияд", fr: "Riyad", es: "Riad", ar: "الرياض", am: "ሪያድ" },
  Istanbul: { ru: "Стамбул", fr: "Istanbul", es: "Estambul", ar: "إسطنبول", am: "ኢስታንቡል" },
  Cairo: { ru: "Каир", fr: "Le Caire", es: "El Cairo", ar: "القاهرة", am: "ካይሮ" },
  Johannesburg: { ru: "Йоханнесбург", fr: "Johannesburg", es: "Johannesburgo", ar: "جوهانسبرغ", am: "ጆሃንስበርግ" },
  "Cape Town": { ru: "Кейптаун", fr: "Le Cap", es: "Ciudad del Cabo", ar: "كيب تاون", am: "ኬፕ ታውን" },
  Marseille: { ru: "Марсель", fr: "Marseille", es: "Marsella", ar: "مرسيليا", am: "ማርሲይ" },
  Lyon: { ru: "Лион", fr: "Lyon", es: "Lyon", ar: "ليون", am: "ሊዮን" },
  "San Francisco": { ru: "Сан-Франциско", fr: "San Francisco", es: "San Francisco", ar: "سان فرانسيسكو", am: "ሳን ፍራንሲስኮ" },
  Boston: { ru: "Бостон", fr: "Boston", es: "Boston", ar: "بوسطن", am: "ቦስቶን" },
  Miami: { ru: "Майами", fr: "Miami", es: "Miami", ar: "ميامي", am: "ማያሚ" },
  Seattle: { ru: "Сиэтл", fr: "Seattle", es: "Seattle", ar: "سياتل", am: "ሲያትል" },
  "Las Vegas": { ru: "Лас-Вегас", fr: "Las Vegas", es: "Las Vegas", ar: "لاس فيغاس", am: "ላስ ቬጋስ" },
  "Washington, D.C.": { ru: "Вашингтон", fr: "Washington", es: "Washington D. C.", ar: "واشنطن", am: "ዋሺንግተን" },
  Cologne: { ru: "Кёльн", fr: "Cologne", es: "Colonia", ar: "كولونيا", am: "ኮሎን" },
  Frankfurt: { ru: "Франкфурт", fr: "Francfort", es: "Fráncfort", ar: "فرانكفورت", am: "ፍራንክፈርት" },
  Rome: { ru: "Рим", fr: "Rome", es: "Roma", ar: "روما", am: "ሮም" },
  Milan: { ru: "Милан", fr: "Milan", es: "Milán", ar: "ميلانو", am: "ሚላን" },
  Madrid: { ru: "Мадрид", fr: "Madrid", es: "Madrid", ar: "مدريد", am: "ማድሪድ" },
  Barcelona: { ru: "Барселона", fr: "Barcelone", es: "Barcelona", ar: "برشلونة", am: "ባርሴሎና" },
  Amsterdam: { ru: "Амстердам", fr: "Amsterdam", es: "Ámsterdam", ar: "أمستردام", am: "አምስተርዳም" },
  Brussels: { ru: "Брюссель", fr: "Bruxelles", es: "Bruselas", ar: "بروكسل", am: "ብሩሴል" },
  Vienna: { ru: "Вена", fr: "Vienne", es: "Viena", ar: "فيينا", am: "ቪየና" },
  Warsaw: { ru: "Варшава", fr: "Varsovie", es: "Varsovia", ar: "وارسو", am: "ዋርሶ" },
  Prague: { ru: "Прага", fr: "Prague", es: "Praga", ar: "براغ", am: "ፕራግ" },
  Budapest: { ru: "Будапешт", fr: "Budapest", es: "Budapest", ar: "بودابست", am: "ቡዳፔስት" },
  Athens: { ru: "Афины", fr: "Athènes", es: "Atenas", ar: "أثينا", am: "አቴንስ" },
  Stockholm: { ru: "Стокгольм", fr: "Stockholm", es: "Estocolmo", ar: "ستوكهولم", am: "ስቶክሆልም" },
  Oslo: { ru: "Осло", fr: "Oslo", es: "Oslo", ar: "أوسلو", am: "ኦስሎ" },
  Copenhagen: { ru: "Копенгаген", fr: "Copenhague", es: "Copenhague", ar: "كوبنهاغن", am: "ኮፐንሃገን" },
  Helsinki: { ru: "Хельсинки", fr: "Helsinki", es: "Helsinki", ar: "هلسنكي", am: "ሄልሲንኪ" },
  Dublin: { ru: "Дублин", fr: "Dublin", es: "Dublín", ar: "دبلن", am: "ደብሊን" },
  Lisbon: { ru: "Лиссабон", fr: "Lisbonne", es: "Lisboa", ar: "لشبونة", am: "ሊዝቦን" },
  Zurich: { ru: "Цюрих", fr: "Zurich", es: "Zúrich", ar: "زيورخ", am: "ዙሪክ" },
  Geneva: { ru: "Женева", fr: "Genève", es: "Ginebra", ar: "جنيف", am: "ጄኔቫ" },
  Kiev: { ru: "Киев", fr: "Kiev", es: "Kiev", ar: "كييف", am: "ኪየቭ" },
  Kyiv: { ru: "Киев", fr: "Kiev", es: "Kiev", ar: "كييف", am: "ኪየቭ" },
  Bangkok: { ru: "Бангкок", fr: "Bangkok", es: "Bangkok", ar: "بانكوك", am: "ባንኮክ" },
  Singapore: { ru: "Сингапур", fr: "Singapour", es: "Singapur", ar: "سنغافورة", am: "ሲንጋፖር" },
  "Hong Kong": { ru: "Гонконг", fr: "Hong Kong", es: "Hong Kong", ar: "هونغ كونغ", am: "ሆንግ ኮንግ" },
  "Mexico City": { ru: "Мехико", fr: "Mexico", es: "Ciudad de México", ar: "مكسيكو سيتي", am: "ሜክሲኮ ሲቲ" },
  "Buenos Aires": { ru: "Буэнос-Айрес", fr: "Buenos Aires", es: "Buenos Aires", ar: "بوينس آيرس", am: "ብዌኖስ አይሬስ" },
  Lima: { ru: "Лима", fr: "Lima", es: "Lima", ar: "ليما", am: "ሊማ" },
  Bogotá: { ru: "Богота", fr: "Bogotá", es: "Bogotá", ar: "بوغوتا", am: "ቦጎታ" },
  Santiago: { ru: "Сантьяго", fr: "Santiago", es: "Santiago", ar: "سانتياغو", am: "ሳንቲያጎ" },
  Nazareth: { ru: "Назарет", fr: "Nazareth", es: "Nazaret", ar: "الناصرة", am: "ናዛሬት" },
  Acre: { ru: "Акка", fr: "Acre", es: "Acre", ar: "عكا", am: "አኮ" },
  Akko: { ru: "Акко", fr: "Acre", es: "Acre", ar: "عكا", am: "አኮ" },
  Tiberias: { ru: "Тверия", fr: "Tibériade", es: "Tiberíades", ar: "طبريا", am: "ጥቤርያስ" },
  "Addis Ababa": { he: "אדיס אבבה", ru: "Аддис-Абеба", fr: "Addis-Abeba", es: "Addis Abeba", ar: "أديس أبابا", am: "አዲስ አበባ" },
  "Dire Dawa": { he: "דירה דאווה", ru: "Дыре-Дава", fr: "Dire Daoua", es: "Dire Dawa", ar: "ديري داوا", am: "ድሬ ዳዋ" },
  Mekelle: { he: "מקלה", ru: "Мекеле", fr: "Mekele", es: "Mekele", ar: "ميكيلي", am: "መቀሌ" },
  Gondar: { he: "גונדר", ru: "Гондэр", fr: "Gondar", es: "Gondar", ar: "غوندار", am: "ጎንደር" },
  Hawassa: { he: "הוואסה", ru: "Хавасса", fr: "Hawassa", es: "Hawassa", ar: "هاواسا", am: "ሐዋሳ" },
  "Bahir Dar": { he: "בהיר דאר", ru: "Бахр-Дар", fr: "Bahir Dar", es: "Bahir Dar", ar: "باهير دار", am: "ባሕር ዳር" },
  Adama: { he: "אדמה", ru: "Адама", fr: "Adama", es: "Adama", ar: "أداما", am: "አዳማ" },
  Jimma: { he: "ג'ימה", ru: "Джимма", fr: "Jimma", es: "Jimma", ar: "جيما", am: "ጅማ" },
  Dessie: { he: "דסיה", ru: "Дессе", fr: "Dessie", es: "Dessie", ar: "ديسي", am: "ደሴ" },
  Harar: { he: "הרר", ru: "Харар", fr: "Harar", es: "Harar", ar: "هرر", am: "ሐረር" },
  Jijiga: { he: "ג'יג'יגה", ru: "Джиджига", fr: "Jijiga", es: "Jijiga", ar: "جيجيجا", am: "ጅጅጋ" },
  Shashamane: { he: "שאשמנה", ru: "Шашамане", fr: "Shashamane", es: "Shashamane", ar: "شاشاماني", am: "ሻሸመኔ" },
  "Debre Markos": { he: "דברה מרקוס", ru: "Дебре-Маркос", fr: "Debre Markos", es: "Debre Markos", ar: "ديبري ماركوس", am: "ደብረ ማርቆስ" },
};

const SPANISH_OVERRIDES = {
  Munich: "Múnich",
  Cologne: "Colonia",
  Naples: "Nápoles",
  Florence: "Florencia",
  Venice: "Venecia",
  Munich: "Múnich",
  Brussels: "Bruselas",
  Copenhagen: "Copenhague",
  Warsaw: "Varsovia",
  Bucharest: "Bucarest",
  Belgrade: "Belgrado",
  Zagreb: "Zagreb",
  Athens: "Atenas",
  Prague: "Praga",
  Bucharest: "Bucarest",
  "The Hague": "La Haya",
  Luxembourg: "Luxemburgo",
};

const FRENCH_OVERRIDES = {
  Munich: "Munich",
  Cologne: "Cologne",
  Naples: "Naples",
  Florence: "Florence",
  Venice: "Venise",
  Brussels: "Bruxelles",
  Copenhagen: "Copenhague",
  Warsaw: "Varsovie",
  Bucharest: "Bucarest",
  Belgrade: "Belgrade",
  Zagreb: "Zagreb",
  Athens: "Athènes",
  Prague: "Prague",
  "The Hague": "La Haye",
  Luxembourg: "Luxembourg",
  Florence: "Florence",
  Naples: "Naples",
};

function capitalizeRu(s) {
  if (!s) return s;
  return s[0].toUpperCase() + s.slice(1);
}

export function transliterateLatinToRussian(text) {
  const map = {
    a: "а", b: "б", c: "к", d: "д", e: "е", f: "ф", g: "г", h: "х",
    i: "и", j: "дж", k: "к", l: "л", m: "м", n: "н", o: "о", p: "п",
    q: "к", r: "р", s: "с", t: "т", u: "у", v: "в", w: "в", x: "кс",
    y: "й", z: "з", "'": "", "-": "-", " ": " ", ".": ".",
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

/** Phonetic Latin → Arabic for cities without a dedicated Arabic exonym */
export function transliterateLatinToArabic(text) {
  const map = {
    a: "ا", b: "ب", c: "ك", d: "د", e: "ي", f: "ف", g: "غ", h: "ه",
    i: "ي", j: "ج", k: "ك", l: "ل", m: "م", n: "ن", o: "و", p: "ب",
    q: "ق", r: "ر", s: "س", t: "ت", u: "و", v: "ف", w: "و", x: "كس",
    y: "ي", z: "ز", "'": "", "-": " ", " ": " ", ".": ".",
  };
  return text
    .split(" ")
    .map((word) => {
      let out = "";
      const lower = word.toLowerCase();
      for (let i = 0; i < lower.length; i++) {
        const two = lower.slice(i, i + 2);
        if (two === "ch") { out += "تش"; i += 1; continue; }
        if (two === "sh") { out += "ش"; i += 1; continue; }
        if (two === "th") { out += "ث"; i += 1; continue; }
        if (two === "ph") { out += "ف"; i += 1; continue; }
        out += map[lower[i]] ?? lower[i];
      }
      return out;
    })
    .join(" ");
}

/**
 * @param {string} en English city name
 * @param {Partial<Record<string, string>>} [overrides] explicit labels from source data
 */
export function transliterateLatinToHebrew(text) {
  const map = {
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
        if (two === "ch") { out += "צ'"; i += 1; continue; }
        if (two === "sh") { out += "ש"; i += 1; continue; }
        if (two === "th") { out += "ת"; i += 1; continue; }
        if (two === "ph") { out += "פ"; i += 1; continue; }
        if (two === "kh") { out += "ח"; i += 1; continue; }
        out += map[lower[i]] ?? lower[i];
      }
      return out;
    })
    .join(" ");
}

export function resolveExonyms(en, overrides = {}) {
  const known = KNOWN[en] ?? {};
  const he = overrides.he ?? known.he ?? transliterateLatinToHebrew(en);
  const ru = overrides.ru ?? known.ru ?? transliterateLatinToRussian(en);
  const fr = overrides.fr ?? known.fr ?? FRENCH_OVERRIDES[en] ?? en;
  const es = overrides.es ?? known.es ?? SPANISH_OVERRIDES[en] ?? en;
  const ar = overrides.ar ?? known.ar ?? transliterateLatinToArabic(en);
  const am = overrides.am ?? known.am ?? transliterateLatinToAmharic(en);
  return { he, ru, fr, es, ar, am };
}

/** Phonetic Latin → Amharic for generated exonyms */
export function transliterateLatinToAmharic(text) {
  const map = {
    a: "አ", b: "ብ", c: "ክ", d: "ድ", e: "እ", f: "ፍ", g: "ግ", h: "ህ",
    i: "ኢ", j: "ጀ", k: "ክ", l: "ል", m: "ም", n: "ን", o: "ኦ", p: "ፕ",
    q: "ቅ", r: "ር", s: "ስ", t: "ት", u: "ኡ", v: "ቭ", w: "ው", x: "ክስ",
    y: "ይ", z: "ዝ",
  };
  return text.split(" ").map((word) => {
    let out = "";
    const lower = word.toLowerCase();
    for (let i = 0; i < lower.length; i++) {
      const two = lower.slice(i, i + 2);
      if (two === "ch") { out += "ች"; i += 1; continue; }
      if (two === "sh") { out += "ሽ"; i += 1; continue; }
      if (two === "th") { out += "ት"; i += 1; continue; }
      if (two === "ph") { out += "ፍ"; i += 1; continue; }
      out += map[lower[i]] ?? lower[i];
    }
    return out;
  }).join(" ");
}

/** Spanish country names keyed by English */
export const COUNTRY_ES = {
  Israel: "Israel",
  "United States": "Estados Unidos",
  "United Kingdom": "Reino Unido",
  France: "Francia",
  Germany: "Alemania",
  Russia: "Rusia",
  Ethiopia: "Etiopía",
  "Saudi Arabia": "Arabia Saudita",
  "United Arab Emirates": "Emiratos Árabes Unidos",
  Canada: "Canadá",
  Australia: "Australia",
  "New Zealand": "Nueva Zelanda",
  Italy: "Italia",
  Spain: "España",
  Portugal: "Portugal",
  Netherlands: "Países Bajos",
  Belgium: "Bélgica",
  Switzerland: "Suiza",
  Austria: "Austria",
  Poland: "Polonia",
  "Czech Republic": "República Checa",
  Hungary: "Hungría",
  Romania: "Rumanía",
  Bulgaria: "Bulgaria",
  Greece: "Grecia",
  Sweden: "Suecia",
  Norway: "Noruega",
  Denmark: "Dinamarca",
  Finland: "Finlandia",
  Ireland: "Irlanda",
  Ukraine: "Ucrania",
  Turkey: "Turquía",
  China: "China",
  Japan: "Japón",
  "South Korea": "Corea del Sur",
  India: "India",
  Thailand: "Tailandia",
  Vietnam: "Vietnam",
  Philippines: "Filipinas",
  Indonesia: "Indonesia",
  Malaysia: "Malasia",
  Singapore: "Singapur",
  "Hong Kong": "Hong Kong",
  Taiwan: "Taiwán",
  Pakistan: "Pakistán",
  Bangladesh: "Bangladés",
  "Sri Lanka": "Sri Lanka",
  Kazakhstan: "Kazajistán",
  Uzbekistan: "Uzbekistán",
  Azerbaijan: "Azerbaiyán",
  Georgia: "Georgia",
  Armenia: "Armenia",
  Qatar: "Catar",
  Kuwait: "Kuwait",
  Bahrain: "Baréin",
  Oman: "Omán",
  Jordan: "Jordania",
  Lebanon: "Líbano",
  Egypt: "Egipto",
  Morocco: "Marruecos",
  Tunisia: "Túnez",
  Algeria: "Argelia",
  Nigeria: "Nigeria",
  Kenya: "Kenia",
  "South Africa": "Sudáfrica",
  Ghana: "Ghana",
  Tanzania: "Tanzania",
  Uganda: "Uganda",
  Rwanda: "Ruanda",
  Senegal: "Senegal",
  Mexico: "México",
  Brazil: "Brasil",
  Argentina: "Argentina",
  Chile: "Chile",
  Colombia: "Colombia",
  Peru: "Perú",
  Venezuela: "Venezuela",
  Ecuador: "Ecuador",
  Uruguay: "Uruguay",
  "Costa Rica": "Costa Rica",
  Panama: "Panamá",
  Guatemala: "Guatemala",
  "Dominican Republic": "República Dominicana",
  "Puerto Rico": "Puerto Rico",
  Croatia: "Croacia",
  Serbia: "Serbia",
  Slovenia: "Eslovenia",
  Slovakia: "Eslovaquia",
  Lithuania: "Lituania",
  Latvia: "Letonia",
  Estonia: "Estonia",
  Iceland: "Islandia",
  Luxembourg: "Luxemburgo",
  Malta: "Malta",
  Cyprus: "Chipre",
  Belarus: "Bielorrusia",
  Moldova: "Moldavia",
  Iran: "Irán",
  Iraq: "Irak",
  Palestine: "Palestina",
  Cameroon: "Camerún",
  "Ivory Coast": "Costa de Marfil",
  Angola: "Angola",
  Mozambique: "Mozambique",
  Zimbabwe: "Zimbabue",
  Namibia: "Namibia",
  Botswana: "Botsuana",
  Paraguay: "Paraguay",
  Bolivia: "Bolivia",
};

export function countryEsName(en) {
  return COUNTRY_ES[en] ?? en;
}
