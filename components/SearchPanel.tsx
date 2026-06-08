"use client";

import { useMemo, useState } from "react";
import ProfessionalCard from "@/components/ProfessionalCard";
import { filterAndSortProfessionals, LOCATIONS, SORT_OPTIONS } from "@/lib/search";
import type { Category, Professional, SearchFilters } from "@/lib/types";

const defaultFilters: SearchFilters = {
  query: "",
  categoryId: "all",
  location: "הכל",
  minRating: 0,
  sort: "rating-desc",
};

export default function SearchPanel({
  professionals,
  categories,
}: {
  professionals: Professional[];
  categories: Category[];
}) {
  const [filters, setFilters] = useState<SearchFilters>(defaultFilters);

  const results = useMemo(
    () => filterAndSortProfessionals(professionals, filters),
    [professionals, filters]
  );

  return (
    <div className="animate-fade-in">
      <div className="card mb-6 space-y-4">
        <div className="relative">
          <input
            type="search"
            placeholder="חפשו לפי שם, תחום, מיקום או תגית..."
            value={filters.query}
            onChange={(e) => setFilters({ ...filters, query: e.target.value })}
            className="w-full rounded-xl border border-trust-200 bg-trust-50/50 py-3 pr-4 pl-10 text-sm text-trust-900 placeholder:text-trust-400 focus:border-calm-400 focus:outline-none focus:ring-2 focus:ring-calm-200 transition-all"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-trust-400">
            🔍
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-trust-500">
              קטגוריה
            </label>
            <select
              value={filters.categoryId}
              onChange={(e) =>
                setFilters({ ...filters, categoryId: e.target.value })
              }
              className="w-full rounded-lg border border-trust-200 bg-white px-3 py-2 text-sm text-trust-800 focus:border-calm-400 focus:outline-none focus:ring-2 focus:ring-calm-200"
            >
              <option value="all">כל הקטגוריות</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.icon} {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-trust-500">
              מיקום
            </label>
            <select
              value={filters.location}
              onChange={(e) =>
                setFilters({ ...filters, location: e.target.value })
              }
              className="w-full rounded-lg border border-trust-200 bg-white px-3 py-2 text-sm text-trust-800 focus:border-calm-400 focus:outline-none focus:ring-2 focus:ring-calm-200"
            >
              {LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-trust-500">
              דירוג מינימלי
            </label>
            <select
              value={filters.minRating}
              onChange={(e) =>
                setFilters({ ...filters, minRating: Number(e.target.value) })
              }
              className="w-full rounded-lg border border-trust-200 bg-white px-3 py-2 text-sm text-trust-800 focus:border-calm-400 focus:outline-none focus:ring-2 focus:ring-calm-200"
            >
              <option value={0}>כל הדירוגים</option>
              <option value={4}>4+ כוכבים</option>
              <option value={4.5}>4.5+ כוכבים</option>
              <option value={4.8}>4.8+ כוכבים</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-trust-500">
              מיון
            </label>
            <select
              value={filters.sort}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  sort: e.target.value as SearchFilters["sort"],
                })
              }
              className="w-full rounded-lg border border-trust-200 bg-white px-3 py-2 text-sm text-trust-800 focus:border-calm-400 focus:outline-none focus:ring-2 focus:ring-calm-200"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {(filters.query ||
          filters.categoryId !== "all" ||
          filters.location !== "הכל" ||
          filters.minRating > 0) && (
          <button
            onClick={() => setFilters(defaultFilters)}
            className="text-sm text-calm-600 hover:text-calm-700 transition-colors"
          >
            נקו סינון
          </button>
        )}
      </div>

      <p className="mb-4 text-sm text-trust-500">
        {results.length} תוצאות
      </p>

      {results.length === 0 ? (
        <div className="card animate-fade-in text-center py-12">
          <p className="text-4xl mb-3">🔍</p>
          <p className="font-medium text-trust-700">לא נמצאו תוצאות</p>
          <p className="text-sm text-trust-500 mt-1">
            נסו לשנות את החיפוש או הסינון
          </p>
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
