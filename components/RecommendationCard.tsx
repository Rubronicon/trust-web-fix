"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import RecommendationScoresDisplay from "@/components/RecommendationScores";
import { StarIcon } from "@/components/icons";
import { useTranslations } from "@/components/LocaleProvider";
import type { Recommendation } from "@/lib/types";

export default function RecommendationCard({
  recommendation,
  savedIds = [],
  onSaveChange,
}: {
  recommendation: Recommendation;
  savedIds?: string[];
  onSaveChange?: (professionalId: string, saved: boolean) => void;
}) {
  const t = useTranslations();
  const { friendName, friendAvatar, professional, comment, date, likes } =
    recommendation;
  const [saved, setSaved] = useState(savedIds.includes(professional.id));
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setSaved(savedIds.includes(professional.id));
  }, [savedIds, professional.id]);

  async function toggleSave() {
    setSaving(true);
    try {
      const res = await fetch("/api/saves", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ professionalId: professional.id }),
      });
      if (res.status === 401) {
        window.location.href = "/auth/login";
        return;
      }
      const data = await res.json();
      if (res.ok) {
        setSaved(data.saved);
        onSaveChange?.(professional.id, data.saved);
      }
    } finally {
      setSaving(false);
    }
  }

  async function shareRec() {
    const url = `${window.location.origin}/professional/${professional.id}`;
    const text = `${friendName} ${t.recommendation.recommended} ${professional.name}`;
    if (navigator.share) {
      await navigator.share({ title: professional.name, text, url });
    } else {
      await navigator.clipboard.writeText(`${text}\n${url}`);
    }
  }

  const friendCount = professional.friendRecommendationCount;

  return (
    <article className="card">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-trust-100 text-sm font-semibold text-trust-700">
          {friendAvatar}
        </div>
        <div>
          <p className="text-sm text-trust-800">
            <span className="font-semibold">{friendName}</span>{" "}
            {t.recommendation.recommended}
            {recommendation.isFriend && (
              <span className="ms-2 rounded-full bg-calm-100 px-2 py-0.5 text-xs font-medium text-calm-800">
                {t.professional.friend}
              </span>
            )}
          </p>
          <p className="text-xs text-trust-400">{date}</p>
        </div>
      </div>

      <Link
        href={`/professional/${professional.id}`}
        className="mb-4 block rounded-xl border border-trust-100 bg-trust-50/50 p-4 transition-colors hover:border-trust-200"
      >
        <div className="mb-2 flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-3">
            {professional.imageUrl ? (
              <img
                src={professional.imageUrl}
                alt=""
                className="h-12 w-12 shrink-0 rounded-xl object-cover"
              />
            ) : (
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-trust-100 text-lg font-semibold text-trust-600">
                {professional.name.charAt(0)}
              </div>
            )}
            <div className="min-w-0">
              <h3 className="font-semibold text-trust-900 truncate">
                {professional.name}
              </h3>
              <p className="text-sm text-trust-500">
                {professional.field} · {professional.location}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1 text-trust-600">
            <span className="text-sm font-semibold">{professional.rating}</span>
            <StarIcon className="h-3.5 w-3.5 text-calm-500" />
          </div>
        </div>
        {friendCount && friendCount > 0 ? (
          <p className="mb-2 text-xs font-medium text-calm-700">
            {t.recommendation.friendCount.replace("{n}", String(friendCount))}
          </p>
        ) : null}
        <div className="flex flex-wrap gap-1.5">
          {(professional.tags ?? []).map((tag) => (
            <span key={tag} className="badge">
              {tag}
            </span>
          ))}
        </div>
      </Link>

      {recommendation.scores ? (
        <RecommendationScoresDisplay
          scores={recommendation.scores}
          labels={t.recommendation.scores}
        />
      ) : null}

      <p className="mb-4 text-sm leading-relaxed text-trust-700 whitespace-pre-wrap">
        {comment}
      </p>

      <div className="flex items-center gap-4 border-t border-trust-100 pt-3 text-sm text-trust-500">
        <span className="text-sm">♥ {likes}</span>
        <button type="button" onClick={shareRec} className="btn-ghost !px-0 !py-0 text-sm">
          {t.recommendation.share}
        </button>
        <button
          type="button"
          onClick={toggleSave}
          disabled={saving}
          className={`btn-ghost !px-0 !py-0 text-sm ${saved ? "text-calm-700 font-medium" : ""}`}
        >
          {saved ? t.recommendation.saved : t.recommendation.save}
        </button>
      </div>
    </article>
  );
}
