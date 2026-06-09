import type { Professional } from "@/lib/types";

/** Strip server-only i18n payload before passing professionals to client components. */
export function toPublicProfessional(professional: Professional): Professional {
  const { translations: _translations, ...publicPro } = professional;
  return publicPro;
}
