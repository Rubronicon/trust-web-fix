import type { Locale } from "./types";
import type { Professional } from "@/lib/types";
import { localizeLocation } from "./locations";
import {
  type ProfessionalI18n,
  catalogTranslationsFor,
} from "./professional-catalog";

export type { ProfessionalI18n, ProfessionalI18nBlock } from "./professional-catalog";

export function parseProfessionalI18n(raw: string | undefined | null): ProfessionalI18n {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as ProfessionalI18n;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function resolveBlock(
  professional: Professional,
  locale: Locale
): ProfessionalI18n[keyof ProfessionalI18n] | null {
  const db = professional.translations ?? {};
  const catalog = catalogTranslationsFor(professional.name) ?? {};

  const block =
    db[locale] ??
    catalog[locale] ??
    (locale !== "en" ? db.en ?? catalog.en : undefined);

  return block ?? null;
}

export function localizeProfessional(
  professional: Professional,
  locale: Locale
): Professional {
  const block = resolveBlock(professional, locale);

  if (!block) {
    return {
      ...professional,
      location: localizeLocation(professional.location, locale),
    };
  }

  return {
    ...professional,
    name: block.name,
    field: block.field,
    description: block.description,
    tags: block.tags ?? professional.tags,
    address: block.address ?? professional.address,
    location: localizeLocation(professional.location, locale),
  };
}

export function localizeProfessionals(
  professionals: Professional[],
  locale: Locale
): Professional[] {
  return professionals.map((p) => localizeProfessional(p, locale));
}
