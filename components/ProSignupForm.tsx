"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import CountrySelector from "@/components/CountrySelector";
import { useLocale, useTranslations } from "@/components/LocaleProvider";
import { DEMO_CATEGORIES } from "@/lib/demo-catalog";
import { getLocalizedCategory } from "@/lib/i18n/categories";
import { getLocationOptions } from "@/lib/i18n/locations";
import { resolveApiError } from "@/lib/i18n/api-errors";
import type { CountryCode } from "@/lib/countries";
import type { Category, Profile } from "@/lib/types";

export default function ProSignupForm({
  categories,
  user,
}: {
  categories: Category[];
  user: Profile | null;
}) {
  const { locale } = useLocale();
  const t = useTranslations();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState(user?.fullName ?? "");
  const [name, setName] = useState(user?.fullName ?? "");
  const [businessName, setBusinessName] = useState("");
  const [field, setField] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [country, setCountry] = useState<CountryCode>(
    (user?.country as CountryCode) || "IL"
  );
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [phone, setPhone] = useState("");
  const [businessEmail, setBusinessEmail] = useState(user?.email ?? "");
  const [website, setWebsite] = useState("");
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

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/pro/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: user ? undefined : email.trim().toLowerCase(),
          password: user ? undefined : password,
          fullName: user ? undefined : fullName.trim(),
          name: name.trim(),
          businessName: businessName.trim(),
          field: field.trim(),
          categoryId: categoryId || undefined,
          country,
          location,
          description: description.trim(),
          phone: phone.trim(),
          businessEmail: businessEmail.trim(),
          website: website.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(resolveApiError(data, t, t.proSignup.error));
        return;
      }

      if (data.requiresLogin) {
        const login = await signIn("credentials", {
          email: email.trim().toLowerCase(),
          password,
          redirect: false,
        });
        if (login?.error) {
          setSuccess(true);
          return;
        }
      }

      setSuccess(true);
      router.push("/pro/dashboard");
      router.refresh();
    } catch {
      setError(t.proSignup.error);
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="card text-center">
        <h2 className="text-xl font-bold text-trust-900">{t.proSignup.successTitle}</h2>
        <p className="mt-2 text-sm text-trust-600">{t.proSignup.successBody}</p>
        <Link href="/pro/dashboard" className="btn-primary mt-6 inline-block">
          {t.proSignup.goToDashboard}
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-5">
      <p className="text-sm text-trust-600">{t.proSignup.intro}</p>

      {/* ── Account section (guests only) ── */}
      {!user && (
        <div className="space-y-3 rounded-xl border border-trust-100 bg-trust-50/50 p-4">
          <h3 className="text-sm font-semibold text-trust-800">{t.proSignup.accountSection}</h3>
          <input
            className="input-field"
            placeholder={t.auth.fullName}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
          <input
            type="email"
            className="input-field"
            placeholder={t.auth.email}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            className="input-field"
            placeholder={t.auth.password}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
          />
          <p className="text-xs text-trust-500">
            {t.auth.hasAccount}{" "}
            <Link href="/auth/login?callbackUrl=/pro/signup" className="text-calm-600 hover:underline">
              {t.auth.loginLink}
            </Link>
          </p>
        </div>
      )}

      {/* ── Business info section ── */}
      <div className="space-y-3 rounded-xl border border-trust-100 bg-trust-50/50 p-4">
        <h3 className="text-sm font-semibold text-trust-800">{t.proSignup.businessSection}</h3>

        <input
          className="input-field"
          placeholder={t.proSignup.name}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          className="input-field"
          placeholder={t.proSignup.businessName}
          value={businessName}
          onChange={(e) => setBusinessName(e.target.value)}
        />
        <input
          className="input-field"
          placeholder={t.proSignup.field}
          value={field}
          onChange={(e) => setField(e.target.value)}
          required
        />

        <select
          className="input-field"
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
        >
          <option value="">{t.proSignup.selectCategory}</option>
          {categoryOptions.map((c) => (
            <option key={c.id} value={c.id}>
              {getLocalizedCategory(t, c.id).name}
            </option>
          ))}
        </select>

        {/* Country + City side-by-side */}
        <div className="grid grid-cols-2 gap-3">
          <CountrySelector value={country} onChange={(c) => c !== "all" && setCountry(c)} showLabel={false} />
          <select
            className="input-field"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          >
            <option value="">{t.proSignup.selectCity}</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        <textarea
          className="input-field min-h-[100px]"
          placeholder={t.proSignup.description}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </div>

      {/* ── Contact info section ── */}
      <div className="space-y-3 rounded-xl border border-trust-100 bg-trust-50/50 p-4">
        <h3 className="text-sm font-semibold text-trust-800">{t.proSignup.contactSection || "Contact"}</h3>
        <input
          className="input-field"
          placeholder={t.proSignup.phone}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <input
          type="email"
          className="input-field"
          placeholder={t.proSignup.businessEmail}
          value={businessEmail}
          onChange={(e) => setBusinessEmail(e.target.value)}
        />
        <input
          className="input-field"
          placeholder={t.proSignup.website}
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {error && <p className="rounded-lg bg-red-50 px-4 py-2.5 text-sm text-red-600">{error}</p>}

      <button type="submit" className="btn-primary w-full" disabled={loading}>
        {loading ? t.proSignup.submitting : t.proSignup.submit}
      </button>
    </form>
  );
}
