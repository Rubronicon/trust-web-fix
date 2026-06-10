"use client";

import { useMemo } from "react";
import CategoryCard from "@/components/CategoryCard";
import ProfessionalCard from "@/components/ProfessionalCard";
import PageHeader from "@/components/PageHeader";
import { useTranslations } from "@/components/LocaleProvider";
import { DEMO_CATEGORIES } from "@/lib/demo-catalog";
import type { Category, Professional } from "@/lib/types";

export default function CategoriesPageContent({
  categories,
  professionals,
}: {
  categories: Category[];
  professionals: Professional[];
}) {
  const t = useTranslations();

  const visibleCategories = useMemo(() => {
    if (categories.length > 0) return categories;
    return DEMO_CATEGORIES.map((c) => ({
      id: c.id,
      name: c.name,
      icon: c.icon,
      description: c.description,
      count: 0,
    }));
  }, [categories]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <PageHeader title={t.categories.pageTitle} subtitle={t.categories.pageSubtitle} />

      <div className="mb-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 stagger-children">
        {visibleCategories.map((category) => (
          <div key={category.id} id={category.id}>
            <CategoryCard category={category} />
          </div>
        ))}
      </div>

      <div>
        <h2 className="mb-6 text-xl font-bold text-trust-900">
          {t.categories.featuredTitle}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 stagger-children">
          {professionals.length === 0 ? (
            <p className="text-sm text-trust-500 sm:col-span-2">{t.categories.noFeatured}</p>
          ) : (
            professionals.slice(0, 8).map((professional) => (
              <ProfessionalCard key={professional.id} professional={professional} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
