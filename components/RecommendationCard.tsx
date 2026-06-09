"use client";

import { useTranslations } from "@/components/LocaleProvider";
import type { Recommendation } from "@/lib/types";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      <span className="text-sm font-semibold text-trust-700">{rating}</span>
      <span className="text-trust-400">★</span>
    </div>
  );
}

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
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-trust-200 text-sm font-bold text-trust-700">
          {friendAvatar}
        </div>
        <div>
          <p className="text-sm font-medium text-trust-800">
            <span className="font-semibold">{friendName}</span> {t.recommendation.recommended}
          </p>
          <p className="text-xs text-trust-400">{date}</p>
        </div>
      </div>

      <div className="mb-4 rounded-xl bg-trust-50 p-4">
        <div className="mb-2 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-trust-800">{professional.name}</h3>
            <p className="text-sm text-trust-500">
              {professional.field} · {professional.location}
            </p>
          </div>
          <StarRating rating={professional.rating} />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {professional.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-trust-100 px-2.5 py-0.5 text-xs text-trust-600"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <p className="mb-4 text-sm leading-relaxed text-trust-700">{comment}</p>

      <div className="flex items-center gap-4 border-t border-trust-100 pt-3 text-sm text-trust-400">
        <button className="flex items-center gap-1 transition-colors hover:text-trust-600">
          <span>💜</span>
          <span>{likes}</span>
        </button>
        <button className="transition-colors hover:text-trust-600">
          {t.recommendation.share}
        </button>
        <button className="transition-colors hover:text-trust-600">
          {t.recommendation.save}
        </button>
      </div>
    </article>
  );
}
