"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "@/components/LocaleProvider";
import { resolveApiError } from "@/lib/i18n/api-errors";
import type { Profile } from "@/lib/types";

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
      body: JSON.stringify({ professionalId, comment }),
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
