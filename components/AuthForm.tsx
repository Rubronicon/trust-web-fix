"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useTranslations } from "@/components/LocaleProvider";
import CountrySelector from "@/components/CountrySelector";
import type { CountryCode } from "@/lib/countries";
import { resolveApiError } from "@/lib/i18n/api-errors";

type Mode = "login" | "signup";

export default function AuthForm({
  mode,
  showDemoHint = false,
}: {
  mode: Mode;
  showDemoHint?: boolean;
}) {
  const t = useTranslations();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [country, setCountry] = useState<CountryCode | "">("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const isLogin = mode === "login";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      if (isLogin) {
        const result = await signIn("credentials", {
          email,
          password,
          redirect: false,
        });

        if (result?.error) {
          setError(t.auth.wrongCredentials);
          setLoading(false);
          return;
        }

        router.push("/profile");
        router.refresh();
      } else {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password, fullName, country }),
        });

        const data = await res.json();
        if (!res.ok) {
          setError(resolveApiError(data, t, t.auth.genericError));
          setLoading(false);
          return;
        }

        const loginResult = await signIn("credentials", {
          email,
          password,
          redirect: false,
        });

        if (loginResult?.error) {
          setMessage(t.auth.signupSuccess);
          setLoading(false);
          return;
        }

        router.push("/profile");
        router.refresh();
      }
    } catch {
      setError(t.auth.genericError);
      setLoading(false);
    }
  }

  return (
    <div className="card animate-fade-in max-w-md mx-auto">
      <h1 className="mb-2 text-2xl font-bold text-trust-900 text-center">
        {isLogin ? t.auth.loginTitle : t.auth.signupTitle}
      </h1>
      <p className="mb-6 text-sm text-trust-500 text-center">
        {isLogin ? t.auth.loginSubtitle : t.auth.signupSubtitle}
      </p>

      {isLogin && showDemoHint && (
        <div className="mb-4 rounded-lg bg-calm-50 border border-calm-200 px-4 py-3 text-sm text-calm-800">
          {t.auth.demoHint}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {!isLogin && (
          <>
            <div>
              <label className="mb-1 block text-sm font-medium text-trust-700">
                {t.auth.fullName}
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-xl border border-trust-200 px-4 py-2.5 text-sm focus:border-calm-400 focus:outline-none focus:ring-2 focus:ring-calm-200"
                placeholder={t.auth.fullNamePlaceholder}
              />
            </div>
            <CountrySelector
              value={country}
              onChange={(c) => c !== "all" && setCountry(c)}
              required
              className="[&_label]:text-sm [&_label]:text-trust-700 [&_select]:rounded-xl [&_select]:py-2.5"
            />
          </>
        )}

        <div>
          <label className="mb-1 block text-sm font-medium text-trust-700">
            {t.auth.email}
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-trust-200 px-4 py-2.5 text-sm focus:border-calm-400 focus:outline-none focus:ring-2 focus:ring-calm-200"
            placeholder={t.auth.emailPlaceholder}
            dir="ltr"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-trust-700">
            {t.auth.password}
          </label>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-trust-200 px-4 py-2.5 text-sm focus:border-calm-400 focus:outline-none focus:ring-2 focus:ring-calm-200"
            placeholder={t.auth.passwordPlaceholder}
            dir="ltr"
          />
        </div>

        {error && (
          <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>
        )}
        {message && (
          <p className="text-sm text-sage-700 bg-sage-50 rounded-lg px-3 py-2">{message}</p>
        )}

        <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60">
          {loading ? t.auth.loading : isLogin ? t.auth.loginBtn : t.auth.signupBtn}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-trust-500">
        {isLogin ? t.auth.noAccount : t.auth.hasAccount}{" "}
        <Link
          href={isLogin ? "/auth/signup" : "/auth/login"}
          className="font-medium text-calm-600 hover:text-calm-700"
        >
          {isLogin ? t.auth.signupLink : t.auth.loginLink}
        </Link>
      </p>
    </div>
  );
}
