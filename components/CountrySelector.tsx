"use client";

import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "@/components/LocaleProvider";
import {
  COUNTRIES,
  SEARCH_COUNTRY_ALL,
  countryConfig,
  getCountryName,
  isValidCountry,
  type CountryCode,
} from "@/lib/countries";
import type { SearchCountry } from "@/lib/types";

export default function CountrySelector({
  value,
  onChange,
  persist = false,
  allowAll = false,
  required = false,
  className = "",
  compact = false,
  showLabel = true,
}: {
  value: SearchCountry | "";
  onChange?: (country: SearchCountry) => void;
  persist?: boolean;
  allowAll?: boolean;
  required?: boolean;
  className?: string;
  compact?: boolean;
  showLabel?: boolean;
}) {
  const { locale } = useLocale();
  const t = useTranslations();
  const router = useRouter();

  async function handleChange(next: string) {
    if (allowAll && next === SEARCH_COUNTRY_ALL) {
      onChange?.(SEARCH_COUNTRY_ALL);
      if (persist) {
        await fetch("/api/country", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ country: SEARCH_COUNTRY_ALL }),
        });
        router.refresh();
      }
      return;
    }

    if (!isValidCountry(next)) return;

    onChange?.(next);
    if (persist) {
      await fetch("/api/country", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ country: next }),
      });
      router.refresh();
    }
  }

  return (
    <div className={className}>
      {!compact && showLabel && (
        <label className="label">{t.country.label}</label>
      )}
      <select
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        aria-label={t.country.select}
        required={required}
        className={`select ${compact ? "!px-2.5 !py-1.5 text-xs" : ""}`}
      >
        {!value && required && (
          <option value="" disabled>
            {t.country.select}
          </option>
        )}
        {allowAll && (
          <option value={SEARCH_COUNTRY_ALL}>{t.country.all}</option>
        )}
        {COUNTRIES.map((code) => (
          <option key={code} value={code}>
            {countryConfig[code].flag} {getCountryName(code, locale)}
          </option>
        ))}
      </select>
    </div>
  );
}
