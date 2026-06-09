import type { Locale } from "../types";
import type { CityEntry } from "./helpers";
import { transliterateLatinToRussian } from "./transliterate";

/** Extra locale labels for world cities (keyed by city id) */
const WORLD_LABELS: Record<string, Partial<Record<Locale, string>>> = {
  "ru-moscow": { ru: "Москва", fr: "Moscou", ar: "موسكو", am: "ሞስኮ" },
  "ru-saint-petersburg": { ru: "Санкт-Петербург", fr: "Saint-Pétersbourg", ar: "سانت بطرسبرغ", am: "ሳንት ፔተርስበርግ" },
  "fr-paris": { fr: "Paris", ru: "Париж", ar: "باريس", am: "ፓሪስ" },
  "fr-marseille": { fr: "Marseille", ru: "Марсель", ar: "مرسيليا", am: "ማርሲይ" },
  "fr-lyon": { fr: "Lyon", ru: "Лион", ar: "ليون", am: "ሊዮን" },
  "de-berlin": { ru: "Берлин", fr: "Berlin", ar: "برلين", am: "በርሊን" },
  "de-munich": { ru: "Мюнхен", fr: "Munich", ar: "ميونخ", am: "ሙኒክ" },
  "de-hamburg": { ru: "Гамбург", fr: "Hambourg", ar: "هامبورغ", am: "ሃምቡርግ" },
  "us-new-york": { ru: "Нью-Йорк", fr: "New York", ar: "نيويورك", am: "ኒው ዮርክ" },
  "us-los-angeles": { ru: "Лос-Анджелес", fr: "Los Angeles", ar: "لوس أنجلوس", am: "ሎስ አንጀለስ" },
  "us-chicago": { ru: "Чикаго", fr: "Chicago", ar: "شيكاغو", am: "ሺካጎ" },
  "us-san-francisco": { ru: "Сан-Франциско", fr: "San Francisco", ar: "سان فرانسيسكو", am: "ሳን ፍራንሲስኮ" },
  "gb-london": { ru: "Лондон", fr: "Londres", ar: "لندن", am: "ሎንዶን" },
  "cn-beijing": { ru: "Пекин", fr: "Pékin", ar: "بكين", am: "ቤዪጂንግ" },
  "cn-shanghai": { ru: "Шанхай", fr: "Shanghai", ar: "شنغهاي", am: "ሻንግሃይ" },
  "jp-tokyo": { ru: "Токио", fr: "Tokyo", ar: "طوكيو", am: "ቶኪዮ" },
  "kr-seoul": { ru: "Сеул", fr: "Séoul", ar: "سيول", am: "ሶይል" },
  "in-mumbai": { ru: "Мумбаи", fr: "Mumbai", ar: "مومباي", am: "ሙምባይ" },
  "in-delhi": { ru: "Дели", fr: "Delhi", ar: "دلهي", am: "ዴሊ" },
  "au-sydney": { ru: "Сидней", fr: "Sydney", ar: "سيدني", am: "ሲድኒ" },
  "au-melbourne": { ru: "Мельбурн", fr: "Melbourne", ar: "ملبورن", am: "ሜልበርን" },
  "ca-toronto": { ru: "Торонто", fr: "Toronto", ar: "تورونتو", am: "ቶሮንቶ" },
  "ca-montreal": { ru: "Монреаль", fr: "Montréal", ar: "مونتريال", am: "ሞንትሪያል" },
  "br-sao-paulo": { ru: "Сан-Паулу", fr: "São Paulo", ar: "ساو باولو", am: "ሳኦ ፓውሎ" },
  "br-rio": { ru: "Рио-де-Жанейро", fr: "Rio de Janeiro", ar: "ريو دي جانيرو", am: "ሪዮ ዴ ጃኔይሮ" },
  "ae-dubai": { ru: "Дубай", fr: "Dubaï", ar: "دبي", am: "ዱባይ" },
  "sa-riyadh": { ru: "Эр-Рияд", fr: "Riyad", ar: "الرياض", am: "ሪያድ" },
  "tr-istanbul": { ru: "Стамбул", fr: "Istanbul", ar: "إسطنبول", am: "ኢስታንቡል" },
  "eg-cairo": { ru: "Каир", fr: "Le Caire", ar: "القاهرة", am: "ካይሮ" },
  "za-johannesburg": { ru: "Йоханнесбург", fr: "Johannesburg", ar: "جوهانسبرغ", am: "ጆሃንስበርግ" },
  "za-cape-town": { ru: "Кейптаун", fr: "Le Cap", ar: "كيب تاون", am: "ኬፕ ታውን" },
};

function hasDistinctLabel(entry: CityEntry, locale: Locale): boolean {
  const label = entry[locale];
  if (!label) return false;
  if (locale === "he" && entry.country === "IL") return label !== entry.en;
  return label !== entry.en;
}

/**
 * Resolve the display label for a city in the given UI locale.
 */
export function getCityLabel(entry: CityEntry, locale: Locale): string {
  const extra = WORLD_LABELS[entry.id];
  if (extra?.[locale]) return extra[locale]!;

  if (locale === "he") {
    if (entry.country === "IL") return entry.he || entry.canonical;
    return entry.he || entry.en;
  }

  if (hasDistinctLabel(entry, locale)) {
    return entry[locale];
  }

  if (locale === "ru") {
    return transliterateLatinToRussian(entry.en);
  }

  if (locale === "fr") {
    return entry.fr !== entry.en ? entry.fr : entry.en;
  }

  if (locale === "ar" || locale === "am") {
    const label = entry[locale];
    if (label && label !== entry.en) return label;
    return entry.en;
  }

  return entry.en;
}
