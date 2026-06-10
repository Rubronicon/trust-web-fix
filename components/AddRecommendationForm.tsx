"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "@/components/LocaleProvider";
import { resolveApiError } from "@/lib/i18n/api-errors";
import type { Profile } from "@/lib/types";

function ScoreInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <label className="mb-1 block text-xs font-medium text-trust-500">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full rounded-lg border border-trust-200 px-3 py-2 text-sm"
      >
        <option value={0}>—</option>
        {[1, 2, 3, 4, 5].map((n) => (
          <option key={n} value={n}>
            {n}/5
          </option>
        ))}
      </select>
    </div>
  );
}

export default function AddRecommendationForm({
  professionalId,
  user,
  userHasRecommended,
}: {
  professionalId: string;
  user: Profile | null;
  userHasRecommended: boolean;
}) {
  const t = useTranslations();
  const router = useRouter();
  const [comment, setComment] = useState("");
  const [scoreQuality, setScoreQuality] = useState(0);
  const [scorePunctuality, setScorePunctuality] = useState(0);
  const [scoreValue, setScoreValue] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  if (!user) {
    return (
      <p className="text-sm text-trust-600">
        <Link href="/auth/login" className="font-medium text-calm-600 hover:underline">
          {t.professional.loginToRecommend}
        </Link>
      </p>
    );
  }

  if (success) {
    return (
      <p className="rounded-lg bg-sage-50 px-4 py-3 text-sm text-sage-800">
        {t.professional.recommendationSubmitted}
      </p>
    );
  }

  if (userHasRecommended) {
    return (
      <p className="rounded-lg bg-sage-50 px-4 py-3 text-sm text-sage-800">
        {t.professional.alreadyRecommended}
      </p>
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch("/api/recommendations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        professionalId,
        comment,
        scoreQuality: scoreQuality || undefined,
        scorePunctuality: scorePunctuality || undefined,
        scoreValue: scoreValue || undefined,
      }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(resolveApiError(data, t, t.professional.recommendationFailed));
      return;
    }

    setSuccess(true);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-3">
      <h3 className="font-semibold text-trust-900">{t.professional.addRecommendation}</h3>
      <textarea
        required
        rows={4}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder={t.professional.commentPlaceholder}
        className="w-full rounded-lg border border-trust-200 px-3 py-2 text-sm"
      />
      <p className="text-xs font-medium text-trust-600">{t.professional.scoresOptional}</p>
      <div className="grid gap-3 sm:grid-cols-3">
        <ScoreInput
          label={t.recommendation.scores.quality}
          value={scoreQuality}
          onChange={setScoreQuality}
        />
        <ScoreInput
          label={t.recommendation.scores.punctuality}
          value={scorePunctuality}
          onChange={setScorePunctuality}
        />
        <ScoreInput
          label={t.recommendation.scores.value}
          value={scoreValue}
          onChange={setScoreValue}
        />
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={loading || comment.trim().length < 10}
        className="btn-primary disabled:opacity-60"
      >
        {loading ? t.professional.submitting : t.professional.submitRecommendation}
      </button>
    </form>
  );
}
