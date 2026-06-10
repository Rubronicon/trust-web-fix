"use client";

import { useState } from "react";
import CountrySelector from "@/components/CountrySelector";
import { useTranslations } from "@/components/LocaleProvider";
import type { CountryCode } from "@/lib/countries";
import { CITIES } from "@/lib/i18n/city-data";
import type { ProfessionalI18n, ProfessionalI18nBlock } from "@/lib/i18n/professional-catalog";
import { LOCALES, type Locale } from "@/lib/i18n/types";

export type AdminProfessional = {
  id?: string;
  name: string;
  field: string;
  categoryId: string;
  rating: number;
  reviewCount: number;
  location: string;
  country: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  imageUrl: string;
  tags: string[];
  lgbtqFriendly: boolean;
  wheelchairAccessible: boolean;
  womenOwned: boolean;
  translations: ProfessionalI18n;
};

const emptyForm: AdminProfessional = {
  name: "",
  field: "",
  categoryId: "health",
  rating: 4.5,
  reviewCount: 0,
  location: "",
  country: "IL",
  description: "",
  address: "",
  phone: "",
  email: "",
  website: "",
  imageUrl: "",
  tags: [],
  lgbtqFriendly: false,
  wheelchairAccessible: false,
  womenOwned: false,
  translations: {},
};

export default function ProfessionalForm({
  categories,
  initial,
  onSave,
  onCancel,
}: {
  categories: { id: string; name: string; icon: string }[];
  initial?: AdminProfessional;
  onSave: (data: AdminProfessional) => Promise<void>;
  onCancel: () => void;
}) {
  const t = useTranslations();
  const [form, setForm] = useState<AdminProfessional>(initial ?? emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [openLocale, setOpenLocale] = useState<Locale | null>("he");

  const cityOptions = CITIES.filter((c) => c.country === form.country).map(
    (c) => c.canonical
  );

  function updateTranslation(locale: Locale, key: keyof ProfessionalI18nBlock, value: string) {
    setForm((prev) => {
      const block = { ...(prev.translations[locale] ?? {
        name: prev.name,
        field: prev.field,
        description: prev.description,
        tags: prev.tags,
      }) };
      if (key === "tags") {
        block.tags = value.split(",").map((x) => x.trim()).filter(Boolean);
      } else {
        block[key] = value;
      }
      return {
        ...prev,
        translations: { ...prev.translations, [locale]: block },
      };
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const heTags =
        form.translations.he?.tags ??
        form.tags ??
        [];
      const translations: ProfessionalI18n = {
        ...form.translations,
        he: {
          name: form.name,
          field: form.field,
          description: form.description,
          tags: heTags,
          address: form.address,
        },
      };
      await onSave({ ...form, tags: heTags, translations });
    } catch {
      setError(t.admin.saveFailed);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-4">
      <h3 className="font-semibold text-trust-900">
        {initial?.id ? t.admin.editProfessional : t.admin.addProfessional}
      </h3>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-trust-500">{t.admin.nameHe}</label>
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-lg border border-trust-200 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-trust-500">{t.admin.fieldHe}</label>
          <input
            required
            value={form.field}
            onChange={(e) => setForm({ ...form, field: e.target.value })}
            className="w-full rounded-lg border border-trust-200 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-trust-500">{t.admin.category}</label>
          <select
            value={form.categoryId}
            onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
            className="w-full rounded-lg border border-trust-200 px-3 py-2 text-sm"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
            ))}
          </select>
        </div>
        <CountrySelector
          value={form.country as CountryCode}
          onChange={(c) => {
            if (c !== "all") setForm({ ...form, country: c, location: "" });
          }}
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-trust-500">{t.admin.city}</label>
        <select
          required
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
          className="w-full rounded-lg border border-trust-200 px-3 py-2 text-sm"
        >
          <option value="">{t.admin.selectCity}</option>
          {cityOptions.map((loc) => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-trust-500">{t.admin.descriptionHe}</label>
        <textarea
          required
          rows={3}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full rounded-lg border border-trust-200 px-3 py-2 text-sm"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-trust-500">{t.admin.address}</label>
          <input
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="w-full rounded-lg border border-trust-200 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-trust-500">{t.admin.phone}</label>
          <input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full rounded-lg border border-trust-200 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-trust-500">{t.admin.email}</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-lg border border-trust-200 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-trust-500">{t.admin.website}</label>
          <input
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
            className="w-full rounded-lg border border-trust-200 px-3 py-2 text-sm"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1 block text-xs font-medium text-trust-500">{t.admin.imageUrl}</label>
          <input
            type="url"
            value={form.imageUrl}
            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
            placeholder="https://..."
            className="w-full rounded-lg border border-trust-200 px-3 py-2 text-sm"
            dir="ltr"
          />
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-4">
        {(
          [
            ["lgbtqFriendly", t.admin.lgbtqFriendly],
            ["wheelchairAccessible", t.admin.wheelchairAccessible],
            ["womenOwned", t.admin.womenOwned],
          ] as const
        ).map(([key, label]) => (
          <label key={key} className="inline-flex items-center gap-2 text-sm text-trust-700">
            <input
              type="checkbox"
              checked={form[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.checked })}
              className="h-4 w-4 rounded border-trust-300 text-calm-600"
            />
            {label}
          </label>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-trust-500">{t.admin.rating}</label>
          <input
            type="number"
            min={0}
            max={5}
            step={0.1}
            value={form.rating}
            onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
            className="w-full rounded-lg border border-trust-200 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-trust-500">{t.admin.reviewCount}</label>
          <input
            type="number"
            min={0}
            value={form.reviewCount}
            onChange={(e) => setForm({ ...form, reviewCount: Number(e.target.value) })}
            className="w-full rounded-lg border border-trust-200 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div className="border-t border-trust-100 pt-4">
        <p className="mb-1 text-sm font-medium text-trust-700">{t.admin.translations}</p>
        <p className="mb-3 text-xs text-trust-500">{t.admin.tagsPerLocale}</p>
        <div className="space-y-2">
          {LOCALES.map((locale) => {
            const block = form.translations[locale];
            const isOpen = openLocale === locale;
            const isHe = locale === "he";
            return (
              <div key={locale} className="rounded-lg border border-trust-100">
                <button
                  type="button"
                  onClick={() => setOpenLocale(isOpen ? null : locale)}
                  className="flex w-full items-center justify-between px-3 py-2 text-sm font-medium text-trust-700"
                >
                  {t.admin.localeLabels[locale]}
                  <span>{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && (
                  <div className="space-y-2 border-t border-trust-100 p-3">
                    {!isHe && (
                      <>
                        <input
                          placeholder={t.admin.name}
                          value={block?.name ?? ""}
                          onChange={(e) => updateTranslation(locale, "name", e.target.value)}
                          className="w-full rounded-lg border border-trust-200 px-3 py-2 text-sm"
                        />
                        <input
                          placeholder={t.admin.field}
                          value={block?.field ?? ""}
                          onChange={(e) => updateTranslation(locale, "field", e.target.value)}
                          className="w-full rounded-lg border border-trust-200 px-3 py-2 text-sm"
                        />
                        <textarea
                          placeholder={t.admin.description}
                          rows={2}
                          value={block?.description ?? ""}
                          onChange={(e) => updateTranslation(locale, "description", e.target.value)}
                          className="w-full rounded-lg border border-trust-200 px-3 py-2 text-sm"
                        />
                        <input
                          placeholder={t.admin.address}
                          value={block?.address ?? ""}
                          onChange={(e) => updateTranslation(locale, "address", e.target.value)}
                          className="w-full rounded-lg border border-trust-200 px-3 py-2 text-sm"
                        />
                      </>
                    )}
                    {isHe && (
                      <p className="text-xs text-trust-500">{t.admin.hebrewFieldsAbove}</p>
                    )}
                    <div>
                      <label className="mb-1 block text-xs font-medium text-trust-500">
                        {t.admin.tags} ({t.admin.localeLabels[locale]})
                      </label>
                      <input
                        placeholder={t.admin.tagsPlaceholder}
                        value={(block?.tags ?? (isHe ? form.tags : [])).join(", ")}
                        onChange={(e) => updateTranslation(locale, "tags", e.target.value)}
                        className="w-full rounded-lg border border-trust-200 px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="flex gap-2">
        <button type="submit" disabled={saving} className="btn-primary disabled:opacity-60">
          {saving ? t.admin.saving : t.admin.save}
        </button>
        <button type="button" onClick={onCancel} className="btn-secondary">
          {t.admin.cancel}
        </button>
      </div>
    </form>
  );
}
