"use client";

import RecommendationCard from "@/components/RecommendationCard";
import PageHeader from "@/components/PageHeader";
import { useTranslations } from "@/components/LocaleProvider";
import type { Recommendation } from "@/lib/types";

export default function FeedPageContent({
  recommendations,
}: {
  recommendations: Recommendation[];
}) {
  const t = useTranslations();

  const filterLabels = [
    t.feed.all,
    t.feed.health,
    t.feed.home,
    t.feed.legal,
    t.feed.education,
  ];

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <PageHeader title={t.feed.title} subtitle={t.feed.subtitle} />

      <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
        {filterLabels.map((filter, i) => (
          <button
            key={filter}
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
              i === 0
                ? "bg-gradient-to-l from-trust-600 to-trust-700 text-white shadow-soft"
                : "border border-trust-200 bg-white text-trust-600 hover:border-calm-300 hover:bg-calm-50"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="space-y-6 stagger-children">
        {recommendations.map((rec) => (
          <RecommendationCard key={rec.id} recommendation={rec} />
        ))}
      </div>
    </div>
  );
}
