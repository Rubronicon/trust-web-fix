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
      href={`/search?category=${category.id}`}
      className="card group flex flex-col items-center text-center"
    >
      <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-trust-50 text-xl transition-colors group-hover:bg-trust-100">
        {category.icon}
      </span>
      <h3 className="mb-1 font-semibold text-trust-900">{localized.name}</h3>
      <p className="mb-3 text-sm text-trust-500 line-clamp-2">{localized.description}</p>
      <span className="text-xs font-medium text-trust-400">
        {category.count} {t.categories.recommendations}
      </span>
    </Link>
  );
}
