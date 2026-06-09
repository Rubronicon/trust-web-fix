"use client";

import Link from "next/link";
import { StarIcon } from "@/components/icons";
import { useTranslations } from "@/components/LocaleProvider";
import type { Recommendation } from "@/lib/types";

export default function RecommendationCard({
  recommendation,
}: {
  recommendation: Recommendation;
}) {
  const t = useTranslations();
  const { friendName, friendAvatar, professional, comment, date, likes } =
    recommendation;

  return (
    <article className="card">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-trust-100 text-sm font-semibold text-trust-700">
          {friendAvatar}
        </div>
        <div>
          <p className="text-sm text-trust-800">
            <span className="font-semibold">{friendName}</span> {t.recommendation.recommended}
          </p>
          <p className="text-xs text-trust-400">{date}</p>
        </div>
      </div>

      <Link
        href={`/professional/${professional.id}`}
        className="mb-4 block rounded-xl border border-trust-100 bg-trust-50/50 p-4 transition-colors hover:border-trust-200"
      >
        <div className="mb-2 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-semibold text-trust-900 truncate">{professional.name}</h3>
            <p className="text-sm text-trust-500">
              {professional.field} · {professional.location}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1 text-trust-600">
            <span className="text-sm font-semibold">{professional.rating}</span>
            <StarIcon className="h-3.5 w-3.5 text-calm-500" />
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(professional.tags ?? []).map((tag) => (
            <span key={tag} className="badge">
              {tag}
            </span>
          ))}
        </div>
      </Link>

      <p className="mb-4 text-sm leading-relaxed text-trust-700 whitespace-pre-wrap">{comment}</p>

      <div className="flex items-center gap-4 border-t border-trust-100 pt-3 text-sm text-trust-500">
        <button type="button" className="btn-ghost !px-0 !py-0 text-sm">
          ♥ {likes}
        </button>
        <button type="button" className="btn-ghost !px-0 !py-0 text-sm">
          {t.recommendation.share}
        </button>
        <button type="button" className="btn-ghost !px-0 !py-0 text-sm">
          {t.recommendation.save}
        </button>
      </div>
    </article>
  );
}
