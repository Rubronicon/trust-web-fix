"use client";

import Link from "next/link";
import { useTranslations } from "@/components/LocaleProvider";
import { getLocalizedCategory } from "@/lib/i18n/categories";
import type { Category } from "@/lib/types";

export default function CategoryCard({ category }: { category: Category }) {
  const t = useTranslations();
  const localized = getLocalizedCategory(t, category.id, {
    name: category.name,
    description: category.description,
  });

  return (
    <Link
      href={`/categories#${category.id}`}
      className="card group flex flex-col items-center text-center"
    >
      <span className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-trust-100 to-calm-100 text-2xl transition-all group-hover:from-trust-200 group-hover:to-calm-200 group-hover:scale-105">
        {category.icon}
      </span>
      <h3 className="mb-1 font-semibold text-trust-800">{localized.name}</h3>
      <p className="mb-3 text-sm text-trust-500">{localized.description}</p>
      <span className="text-xs font-medium text-trust-400">
        {category.count} {t.categories.recommendations}
      </span>
    </Link>
  );
}
