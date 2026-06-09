import type { Locale } from "./types";
import type { TranslationDict } from "./translations/en";
import en from "./translations/en";
import he from "./translations/he";
import ru from "./translations/ru";
import fr from "./translations/fr";
import ar from "./translations/ar";
import am from "./translations/am";

const dictionaries: Record<Locale, TranslationDict> = {
  he,
  en,
  ru,
  fr,
  ar,
  am,
};

export function getDictionary(locale: Locale): TranslationDict {
  return dictionaries[locale] ?? en;
}

export type { TranslationDict };
