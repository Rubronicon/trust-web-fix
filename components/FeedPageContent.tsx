"use client";

import { useMemo, useState } from "react";
import RecommendationCard from "@/components/RecommendationCard";
import PageHeader from "@/components/PageHeader";
import { useTranslations } from "@/components/LocaleProvider";
import { CATEGORY_IDS } from "@/lib/catalog";
import type { Recommendation } from "@/lib/types";

export default function FeedPageContent({
  recommendations,
}: {
  recommendations: Recommendation[];
}) {
  const t = useTranslations();
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filterOptions = useMemo(
    () => [
      { id: "all", label: t.feed.all },
      ...CATEGORY_IDS.map((id) => ({
        id,
        label: t.feed[id as keyof typeof t.feed] as string,
      })),
    ],
    [t]
  );

  const filtered = useMemo(() => {
    if (activeCategory === "all") return recommendations;
    return recommendations.filter(
      (r) => r.professional.categoryId === activeCategory
    );
  }, [recommendations, activeCategory]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <PageHeader title={t.feed.title} subtitle={t.feed.subtitle} />

      <div className="mb-6 flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        {filterOptions.map((filter) => (
          <button
            key={filter.id}
            type="button"
            onClick={() => setActiveCategory(filter.id)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
              activeCategory === filter.id
                ? "bg-gradient-to-l from-trust-600 to-trust-700 text-white shadow-soft"
                : "border border-trust-200 bg-white text-trust-600 hover:border-calm-300 hover:bg-calm-50"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="space-y-6 stagger-children">
        {filtered.length === 0 ? (
          <p className="text-center text-sm text-trust-500 py-8">{t.feed.empty}</p>
        ) : (
          filtered.map((rec) => (
            <RecommendationCard key={rec.id} recommendation={rec} />
          ))
        )}
      </div>
    </div>
  );
}
