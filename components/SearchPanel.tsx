"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import CountrySelector from "@/components/CountrySelector";
import ProfessionalCard from "@/components/ProfessionalCard";
import { SearchIcon } from "@/components/icons";
import { useLocale, useTranslations } from "@/components/LocaleProvider";
import { openStreetMapSearchUrl } from "@/lib/map-links";
import type { SearchCountry } from "@/lib/types";
import { getLocalizedCategory } from "@/lib/i18n/categories";
import { getLocationOptions } from "@/lib/i18n/locations";
import { localizeProfessionals } from "@/lib/i18n/professionals";
import { filterAndSortProfessionals } from "@/lib/search";
import type { Category, Professional, SearchFilters } from "@/lib/types";

function SearchPanelInner({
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
  const router = useRouter();
  const searchParams = useSearchParams();
  const [viewMode, setViewMode] = useState<"list" | "map">("list");

  const defaultFilters: SearchFilters = {
    query: "",
    categoryId: "all",
    country: selectedCountry,
    location: t.locations.all,
    minRating: 0,
    sort: "rating-desc",
    lgbtqFriendly: false,
    wheelchairAccessible: false,
    womenOwned: false,
  };

  const [filters, setFilters] = useState<SearchFilters>(() => ({
    ...defaultFilters,
    query: searchParams.get("q") ?? "",
    categoryId: searchParams.get("category") ?? "all",
    country: (searchParams.get("country") as SearchCountry) || selectedCountry,
    minRating: Number(searchParams.get("minRating") ?? 0),
    lgbtqFriendly: searchParams.get("lgbtq") === "1",
    wheelchairAccessible: searchParams.get("wheelchair") === "1",
    womenOwned: searchParams.get("women") === "1",
    sort: (searchParams.get("sort") as SearchFilters["sort"]) || "rating-desc",
  }));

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

  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.query) params.set("q", filters.query);
    if (filters.categoryId !== "all") params.set("category", filters.categoryId);
    if (filters.country !== "all") params.set("country", filters.country);
    if (filters.minRating > 0) params.set("minRating", String(filters.minRating));
    if (filters.lgbtqFriendly) params.set("lgbtq", "1");
    if (filters.wheelchairAccessible) params.set("wheelchair", "1");
    if (filters.womenOwned) params.set("women", "1");
    if (filters.sort !== "rating-desc") params.set("sort", filters.sort);
    const qs = params.toString();
    router.replace(qs ? `/search?${qs}` : "/search", { scroll: false });
  }, [filters, router]);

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

  const byLocation = useMemo(() => {
    const map = new Map<string, Professional[]>();
    for (const pro of results) {
      const key = pro.location;
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(pro);
    }
    return [...map.entries()];
  }, [results]);

  function handleCountryChange(country: SearchCountry) {
    setFilters((prev) => ({
      ...prev,
      country,
      location: t.locations.all,
    }));
  }

  return (
    <div>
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
            className="input py-3 ps-4 pe-10"
          />
          <span className="pointer-events-none absolute end-3.5 top-1/2 -translate-y-1/2 text-trust-400">
            <SearchIcon />
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          <div>
            <label className="label">{t.search.category}</label>
            <select
              value={filters.categoryId}
              onChange={(e) => setFilters({ ...filters, categoryId: e.target.value })}
              className="select"
            >
              <option value="all">{t.search.allCategories}</option>
              {categories.map((c) => {
                const loc = getLocalizedCategory(t, c.id, c);
                return (
                  <option key={c.id} value={c.id}>
                    {loc.name}
                  </option>
                );
              })}
            </select>
          </div>

          <div>
            <label className="label">{t.search.location}</label>
            <select
              value={filters.location}
              onChange={(e) => setFilters({ ...filters, location: e.target.value })}
              className="select"
            >
              {locations.map((loc) => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="label">{t.search.minRating}</label>
            <select
              value={filters.minRating}
              onChange={(e) => setFilters({ ...filters, minRating: Number(e.target.value) })}
              className="select"
            >
              <option value={0}>{t.search.allRatings}</option>
              <option value={4}>{t.search.stars4}</option>
              <option value={4.5}>{t.search.stars45}</option>
              <option value={4.8}>{t.search.stars48}</option>
            </select>
          </div>

          <div className="sm:col-span-2 lg:col-span-1 xl:col-span-2">
            <label className="label">{t.search.sort}</label>
            <select
              value={filters.sort}
              onChange={(e) =>
                setFilters({ ...filters, sort: e.target.value as SearchFilters["sort"] })
              }
              className="select"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <p className="label mb-2">{t.search.inclusionFilters}</p>
          <div className="flex flex-wrap gap-3">
            {(
              [
                ["lgbtqFriendly", t.search.lgbtqFriendly],
                ["wheelchairAccessible", t.search.wheelchairAccessible],
                ["womenOwned", t.search.womenOwned],
              ] as const
            ).map(([key, label]) => (
              <label
                key={key}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-trust-200 bg-white px-3 py-2 text-sm text-trust-700 transition-colors hover:border-calm-300"
              >
                <input
                  type="checkbox"
                  checked={filters[key]}
                  onChange={(e) =>
                    setFilters({ ...filters, [key]: e.target.checked })
                  }
                  className="h-4 w-4 rounded border-trust-300 text-calm-600 focus:ring-calm-500"
                />
                {label}
              </label>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {(filters.query ||
            filters.categoryId !== "all" ||
            filters.location !== t.locations.all ||
            filters.minRating > 0 ||
            filters.lgbtqFriendly ||
            filters.wheelchairAccessible ||
            filters.womenOwned ||
            filters.country !== selectedCountry) && (
            <button
              type="button"
              onClick={() => setFilters(defaultFilters)}
              className="text-sm font-medium text-calm-600 hover:text-calm-700 transition-colors"
            >
              {t.search.clearFilters}
            </button>
          )}
          <div className="ms-auto flex gap-2">
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`rounded-lg px-3 py-1.5 text-sm ${viewMode === "list" ? "bg-trust-700 text-white" : "border border-trust-200"}`}
            >
              {t.search.listView}
            </button>
            <button
              type="button"
              onClick={() => setViewMode("map")}
              className={`rounded-lg px-3 py-1.5 text-sm ${viewMode === "map" ? "bg-trust-700 text-white" : "border border-trust-200"}`}
            >
              {t.search.mapView}
            </button>
          </div>
        </div>
      </div>

      <p className="mb-4 text-sm text-trust-500">
        {results.length} {t.search.results}
      </p>

      {results.length === 0 ? (
        <div className="card text-center py-14">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-trust-50 text-trust-400">
            <SearchIcon className="h-5 w-5" />
          </div>
          <p className="font-medium text-trust-700">{t.search.noResults}</p>
          <p className="text-sm text-trust-500 mt-1 mb-4">{t.search.noResultsHint}</p>
          <p className="text-sm text-trust-600 mb-4">{t.search.emptyCta}</p>
          <Link href="/request" className="btn-primary inline-flex">
            {t.search.emptyCtaButton}
          </Link>
        </div>
      ) : viewMode === "list" ? (
        <div className="grid gap-4 sm:grid-cols-2 stagger-children">
          {results.map((pro) => (
            <ProfessionalCard key={pro.id} professional={pro} />
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          {byLocation.map(([location, pros]) => (
            <section key={location} className="card">
              <div className="mb-3 flex items-center justify-between gap-2">
                <h3 className="font-semibold text-trust-900">{location}</h3>
                <a
                  href={openStreetMapSearchUrl(location, pros[0]?.country ?? "IL")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-calm-600 hover:underline"
                >
                  {t.search.viewOnMap}
                </a>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {pros.map((pro) => (
                  <ProfessionalCard key={pro.id} professional={pro} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SearchPanel(props: {
  professionals: Professional[];
  categories: Category[];
  selectedCountry: SearchCountry;
}) {
  return (
    <Suspense fallback={null}>
      <SearchPanelInner {...props} />
    </Suspense>
  );
}
