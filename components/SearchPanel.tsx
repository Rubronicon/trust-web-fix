"use client";

import { useEffect, useMemo, useState } from "react";
import CountrySelector from "@/components/CountrySelector";
import ProfessionalCard from "@/components/ProfessionalCard";
import { useLocale, useTranslations } from "@/components/LocaleProvider";
import type { SearchCountry } from "@/lib/types";
import { getLocalizedCategory } from "@/lib/i18n/categories";
import { getLocationOptions } from "@/lib/i18n/locations";
import { localizeProfessionals } from "@/lib/i18n/professionals";
import { filterAndSortProfessionals } from "@/lib/search";
import type { Category, Professional, SearchFilters } from "@/lib/types";

export default function SearchPanel({
  professionals,
  categories,
  selectedCountry,
}: {
  professionals: Professional[];
  categories: Category[];
  selectedCountry: SearchCountry;
}) {
  const { locale } = useLocale();
  const t = useTranslations();

  const defaultFilters: SearchFilters = {
    query: "",
    categoryId: "all",
    country: selectedCountry,
    location: t.locations.all,
    minRating: 0,
    sort: "rating-desc",
  };

  const [filters, setFilters] = useState<SearchFilters>(defaultFilters);

  const locations = useMemo(
    () => getLocationOptions(locale, filters.country, t.locations.all),
    [locale, filters.country, t.locations.all]
  );

  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      country: selectedCountry,
      location: t.locations.all,
    }));
  }, [selectedCountry, t.locations.all]);

  const sortOptions = [
    { value: "rating-desc" as const, label: t.sort.ratingDesc },
    { value: "rating-asc" as const, label: t.sort.ratingAsc },
    { value: "reviews-desc" as const, label: t.sort.reviewsDesc },
    { value: "name-asc" as const, label: t.sort.nameAsc },
  ];

  const allLocationLabels = useMemo(
    () => [t.locations.all, "הכל", "All", "Все", "Tous", "الكل", "ሁሉም"],
    [t.locations.all]
  );

  const results = useMemo(() => {
    const localized = localizeProfessionals(professionals, locale);
    const filtered = filterAndSortProfessionals(
      localized,
      filters,
      locale,
      allLocationLabels
    );
    const order = filtered.map((p) => p.id);
    return professionals
      .filter((p) => order.includes(p.id))
      .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  }, [professionals, filters, locale, allLocationLabels]);

  function handleCountryChange(country: SearchCountry) {
    setFilters((prev) => ({
      ...prev,
      country,
      location: t.locations.all,
    }));
  }

  return (
    <div className="animate-fade-in">
      <div className="card mb-6 space-y-4">
        <CountrySelector
          value={filters.country}
          onChange={handleCountryChange}
          allowAll
          persist
        />
        <p className="text-xs text-trust-400 -mt-2">{t.country.hint}</p>

        <div className="relative">
          <input
            type="search"
            placeholder={t.search.placeholder}
            value={filters.query}
            onChange={(e) => setFilters({ ...filters, query: e.target.value })}
            className="w-full rounded-xl border border-trust-200 bg-trust-50/50 py-3 ps-4 pe-10 text-sm text-trust-900 placeholder:text-trust-400 focus:border-calm-400 focus:outline-none focus:ring-2 focus:ring-calm-200 transition-all"
          />
          <span className="absolute end-3 top-1/2 -translate-y-1/2 text-trust-400">🔍</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          <div>
            <label className="mb-1 block text-xs font-medium text-trust-500">
              {t.search.category}
            </label>
            <select
              value={filters.categoryId}
              onChange={(e) => setFilters({ ...filters, categoryId: e.target.value })}
              className="w-full rounded-lg border border-trust-200 bg-white px-3 py-2 text-sm text-trust-800 focus:border-calm-400 focus:outline-none focus:ring-2 focus:ring-calm-200"
            >
              <option value="all">{t.search.allCategories}</option>
              {categories.map((c) => {
                const loc = getLocalizedCategory(t, c.id, c);
                return (
                  <option key={c.id} value={c.id}>
                    {c.icon} {loc.name}
                  </option>
                );
              })}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-trust-500">
              {t.search.location}
            </label>
            <select
              value={filters.location}
              onChange={(e) => setFilters({ ...filters, location: e.target.value })}
              className="w-full rounded-lg border border-trust-200 bg-white px-3 py-2 text-sm text-trust-800 focus:border-calm-400 focus:outline-none focus:ring-2 focus:ring-calm-200"
            >
              {locations.map((loc) => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-trust-500">
              {t.search.minRating}
            </label>
            <select
              value={filters.minRating}
              onChange={(e) => setFilters({ ...filters, minRating: Number(e.target.value) })}
              className="w-full rounded-lg border border-trust-200 bg-white px-3 py-2 text-sm text-trust-800 focus:border-calm-400 focus:outline-none focus:ring-2 focus:ring-calm-200"
            >
              <option value={0}>{t.search.allRatings}</option>
              <option value={4}>{t.search.stars4}</option>
              <option value={4.5}>{t.search.stars45}</option>
              <option value={4.8}>{t.search.stars48}</option>
            </select>
          </div>

          <div className="sm:col-span-2 lg:col-span-1 xl:col-span-2">
            <label className="mb-1 block text-xs font-medium text-trust-500">
              {t.search.sort}
            </label>
            <select
              value={filters.sort}
              onChange={(e) =>
                setFilters({ ...filters, sort: e.target.value as SearchFilters["sort"] })
              }
              className="w-full rounded-lg border border-trust-200 bg-white px-3 py-2 text-sm text-trust-800 focus:border-calm-400 focus:outline-none focus:ring-2 focus:ring-calm-200"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        {(filters.query ||
          filters.categoryId !== "all" ||
          filters.location !== t.locations.all ||
          filters.minRating > 0 ||
          filters.country !== selectedCountry) && (
          <button
            onClick={() => setFilters(defaultFilters)}
            className="text-sm text-calm-600 hover:text-calm-700 transition-colors"
          >
            {t.search.clearFilters}
          </button>
        )}
      </div>

      <p className="mb-4 text-sm text-trust-500">
        {results.length} {t.search.results}
      </p>

      {results.length === 0 ? (
        <div className="card animate-fade-in text-center py-12">
          <p className="text-4xl mb-3">🔍</p>
          <p className="font-medium text-trust-700">{t.search.noResults}</p>
          <p className="text-sm text-trust-500 mt-1">{t.search.noResultsHint}</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 stagger-children">
          {results.map((pro) => (
            <div key={pro.id} className="animate-slide-up">
              <ProfessionalCard professional={pro} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
