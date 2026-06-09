"use client";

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
    <div className="card">
      <div className="mb-3 flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-trust-800">{pro.name}</h3>
          <p className="text-sm text-trust-500">
            {pro.field} · {pro.location}
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-lg bg-trust-50 px-2 py-1">
          <span className="text-sm font-semibold text-trust-700">
            {pro.rating}
          </span>
          <span className="text-trust-400">★</span>
        </div>
      </div>

      <p className="mb-3 text-sm leading-relaxed text-trust-600">
        {pro.description}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {pro.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-trust-100 px-2.5 py-0.5 text-xs text-trust-600"
          >
            {tag}
          </span>
        ))}
      </div>

      <p className="mt-3 text-xs text-trust-400">
        {pro.reviewCount} {t.search.reviews}
      </p>
    </div>
  );
}
