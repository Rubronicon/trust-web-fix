"use client";

import { useMemo, useState } from "react";
import CountrySelector from "@/components/CountrySelector";
import { useLocale, useTranslations } from "@/components/LocaleProvider";
import { DEMO_CATEGORIES } from "@/lib/demo-catalog";
import { getLocalizedCategory } from "@/lib/i18n/categories";
import { getLocationOptions } from "@/lib/i18n/locations";
import { resolveApiError } from "@/lib/i18n/api-errors";
import type { CountryCode } from "@/lib/countries";
import type { Category, Profile } from "@/lib/types";

export default function ProfessionalRequestForm({
  categories,
  user,
}: {
  categories: Category[];
  user: Profile | null;
}) {
  const { locale } = useLocale();
  const t = useTranslations();

  const [name, setName] = useState("");
  const [field, setField] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [country, setCountry] = useState<CountryCode>("IL");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [submitterName, setSubmitterName] = useState(user?.fullName ?? "");
  const [submitterEmail, setSubmitterEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const categoryOptions = useMemo(() => {
    if (categories.length > 0) return categories;
    return DEMO_CATEGORIES.map((c) => ({
      id: c.id,
      name: c.name,
      icon: c.icon,
      description: c.description,
      count: 0,
    }));
  }, [categories]);

  const cities = useMemo(
    () => getLocationOptions(locale, country, "").slice(1),
    [locale, country]
  );

  function handleCountryChange(next: CountryCode | "all") {
    if (next === "all") return;
    setCountry(next);
    setLocation("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/professional-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          field,
          categoryId: categoryId || null,
          country,
          location,
          description,
          submitterName: user ? undefined : submitterName,
          submitterEmail: user ? undefined : submitterEmail,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(resolveApiError(data, t, t.professionalRequest.submit));
        setLoading(false);
        return;
      }

      setSuccess(true);
      setName("");
      setField("");
      setCategoryId("");
      setLocation("");
      setDescription("");
      if (!user) {
        setSubmitterName("");
        setSubmitterEmail("");
      }
    } catch {
      setError(t.api.requestFailed);
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="card max-w-xl mx-auto text-center py-10">
        <p className="text-lg font-medium text-trust-800">{t.professionalRequest.success}</p>
        <button
          type="button"
          onClick={() => setSuccess(false)}
          className="btn-secondary mt-6"
        >
          {t.professionalRequest.submit}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card max-w-xl mx-auto space-y-4">
      {!user && (
        <p className="text-sm text-trust-500">{t.professionalRequest.loginHint}</p>
      )}

      <div>
        <label className="label">{t.professionalRequest.name}</label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="input"
          placeholder={t.professionalRequest.namePlaceholder}
        />
      </div>

      <div>
        <label className="label">{t.professionalRequest.field}</label>
        <input
          type="text"
          required
          value={field}
          onChange={(e) => setField(e.target.value)}
          className="input"
          placeholder={t.professionalRequest.fieldPlaceholder}
        />
      </div>

      <div>
        <label className="label">{t.professionalRequest.category}</label>
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          className="select"
        >
          <option value="">{t.professionalRequest.selectCategory}</option>
          {categoryOptions.map((c) => {
            const loc = getLocalizedCategory(t, c.id, c);
            return (
              <option key={c.id} value={c.id}>
                {loc.name}
              </option>
            );
          })}
        </select>
      </div>

      <CountrySelector value={country} onChange={handleCountryChange} />

      <div>
        <label className="label">{t.professionalRequest.city}</label>
        <select
          required
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="select"
        >
          <option value="" disabled>
            {t.professionalRequest.selectCity}
          </option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="label">{t.professionalRequest.description}</label>
        <textarea
          required
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="input resize-y"
          placeholder={t.professionalRequest.descriptionPlaceholder}
        />
      </div>

      {!user && (
        <>
          <div>
            <label className="label">{t.professionalRequest.yourName}</label>
            <input
              type="text"
              required
              value={submitterName}
              onChange={(e) => setSubmitterName(e.target.value)}
              className="input"
            />
          </div>
          <div>
            <label className="label">{t.professionalRequest.yourEmail}</label>
            <input
              type="email"
              required
              value={submitterEmail}
              onChange={(e) => setSubmitterEmail(e.target.value)}
              className="input"
              dir="ltr"
            />
          </div>
        </>
      )}

      {error && (
        <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>
      )}

      <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60">
        {loading ? t.professionalRequest.submitting : t.professionalRequest.submit}
      </button>
    </form>
  );
}
