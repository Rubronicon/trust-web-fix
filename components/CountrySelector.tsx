"use client";

import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "@/components/LocaleProvider";
import {
  COUNTRIES,
  countryConfig,
  getCountryName,
  type CountryCode,
} from "@/lib/countries";

export default function CountrySelector({
  value,
  onChange,
  persist = false,
  className = "",
  compact = false,
}: {
  value: CountryCode;
  onChange?: (country: CountryCode) => void;
  persist?: boolean;
  className?: string;
  compact?: boolean;
}) {
  const { locale } = useLocale();
  const t = useTranslations();
  const router = useRouter();

  async function handleChange(next: string) {
    if (!isValidCountryClient(next)) return;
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
      {!compact && (
        <label className="mb-1 block text-xs font-medium text-trust-500">
          {t.country.label}
        </label>
      )}
      <select
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        aria-label={t.country.select}
        className={`w-full rounded-lg border border-trust-200 bg-white text-trust-800 focus:border-calm-400 focus:outline-none focus:ring-2 focus:ring-calm-200 ${
          compact ? "px-2.5 py-1.5 text-xs" : "px-3 py-2 text-sm"
        }`}
      >
        {COUNTRIES.map((code) => (
          <option key={code} value={code}>
            {countryConfig[code].flag} {getCountryName(code, locale)}
          </option>
        ))}
      </select>
    </div>
  );
}

function isValidCountryClient(value: string): value is CountryCode {
  return value in countryConfig;
}
