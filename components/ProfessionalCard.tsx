"use client";

import Link from "next/link";
import ProfessionalBadges from "@/components/ProfessionalBadges";
import { StarIcon } from "@/components/icons";
import { useLocale, useTranslations } from "@/components/LocaleProvider";
import { localizeProfessional } from "@/lib/i18n/professionals";
import type { Professional } from "@/lib/types";

export default function ProfessionalCard({
  professional,
}: {
  professional: Professional;
}) {
  const { locale } = useLocale();
  const t = useTranslations();
  const pro = localizeProfessional(professional, locale);

  return (
    <Link href={`/professional/${pro.id}`} className="card block transition-shadow hover:shadow-md">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          {pro.imageUrl ? (
            <img src={pro.imageUrl} alt="" className="h-11 w-11 shrink-0 rounded-xl object-cover" />
          ) : (
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-trust-100 text-sm font-semibold text-trust-600">
              {pro.name.charAt(0)}
            </div>
          )}
          <div className="min-w-0">
          <h3 className="font-semibold text-trust-900 truncate">{pro.name}</h3>
          <p className="text-sm text-trust-500">
            {pro.field} · {pro.location}
          </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1 rounded-lg bg-trust-50 px-2.5 py-1 text-trust-600">
          <span className="text-sm font-semibold">{pro.rating}</span>
          <StarIcon className="h-3.5 w-3.5 text-calm-500" />
        </div>
      </div>

      <p className="mb-4 text-sm leading-relaxed text-trust-600 line-clamp-3">
        {pro.description}
      </p>

      <ProfessionalBadges
        professional={pro}
        labels={t.professional.badges}
        className="mb-3"
      />

      <div className="flex flex-wrap gap-1.5">
        {(pro.tags ?? []).map((tag) => (
          <span key={tag} className="badge">
            {tag}
          </span>
        ))}
      </div>

      <p className="mt-4 text-xs text-trust-400">
        {pro.reviewCount} {t.search.reviews} · {t.professional.viewProfile}
      </p>
    </Link>
  );
}
