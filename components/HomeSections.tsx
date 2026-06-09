"use client";

import Link from "next/link";
import CategoryCard from "@/components/CategoryCard";
import RecommendationCard from "@/components/RecommendationCard";
import { useTranslations } from "@/components/LocaleProvider";
import type { Category, Recommendation } from "@/lib/types";

export default function HomeSections({
  categories,
  recommendations,
}: {
  categories: Category[];
  recommendations: Recommendation[];
}) {
  const t = useTranslations();

  const steps = [
    { step: "1", title: t.home.step1Title, desc: t.home.step1Desc },
    { step: "2", title: t.home.step2Title, desc: t.home.step2Desc },
    { step: "3", title: t.home.step3Title, desc: t.home.step3Desc },
  ];

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="section-title mb-2">{t.home.howTitle}</h2>
          <p className="section-subtitle">{t.home.howSubtitle}</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-3 stagger-children">
          {steps.map((item) => (
            <div key={item.step} className="card text-center">
              <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-trust-700 text-sm font-semibold text-white">
                {item.step}
              </div>
              <h3 className="mb-2 font-semibold text-trust-900">{item.title}</h3>
              <p className="text-sm text-trust-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-trust-100 bg-trust-50/50 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="section-title mb-2">{t.home.popularCategories}</h2>
              <p className="section-subtitle">{t.home.popularCategoriesDesc}</p>
            </div>
            <Link href="/categories" className="hidden text-sm font-medium text-calm-600 hover:text-calm-700 sm:block">
              {t.home.allCategories} →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 stagger-children">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="section-title mb-2">{t.home.recentRecs}</h2>
            <p className="section-subtitle">{t.home.recentRecsDesc}</p>
          </div>
          <Link href="/feed" className="hidden text-sm font-medium text-calm-600 hover:text-calm-700 sm:block">
            {t.home.fullFeed} →
          </Link>
        </div>
        <div className="grid gap-5 lg:grid-cols-3 stagger-children">
          {recommendations.map((rec) => (
            <RecommendationCard key={rec.id} recommendation={rec} />
          ))}
        </div>
      </section>

      <section className="bg-trust-800 py-16">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <h2 className="mb-3 text-2xl font-semibold tracking-tight text-white">{t.home.ctaTitle}</h2>
          <p className="mb-8 text-trust-200">{t.home.ctaSubtitle}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/auth/signup" className="inline-flex items-center justify-center rounded-xl bg-white px-8 py-3 text-sm font-medium text-trust-800 shadow-soft transition-all hover:bg-trust-50 active:scale-[0.98]">
              {t.home.ctaSignup}
            </Link>
            <Link href="/search" className="inline-flex items-center justify-center rounded-xl border border-white/25 px-8 py-3 text-sm font-medium text-white transition-all hover:bg-white/10 active:scale-[0.98]">
              {t.home.ctaSearch}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
