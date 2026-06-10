"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useTranslations } from "@/components/LocaleProvider";
import CountrySelector from "@/components/CountrySelector";
import type { CountryCode } from "@/lib/countries";
import { resolveApiError } from "@/lib/i18n/api-errors";
import { isAdminLoginEmail } from "@/lib/login-aliases";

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
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [country, setCountry] = useState<CountryCode | "">("IL");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const isLogin = mode === "login";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    const normalizedEmail = email.trim().toLowerCase();

    try {
      if (isLogin) {
        const result = await signIn("credentials", {
          email: normalizedEmail,
          password,
          redirect: false,
        });

        if (result?.error) {
          setError(
            result.error === "accountDisabled"
              ? t.api.accountDisabled
              : result.error === "emailNotVerified"
                ? t.auth.emailNotVerified
                : result.error === "Configuration"
                  ? t.auth.genericError
                  : t.auth.wrongCredentials
          );
          return;
        }

        if (result && !result.ok) {
          setError(t.auth.wrongCredentials);
          return;
        }

        const dest =
          callbackUrl?.startsWith("/")
            ? callbackUrl
            : isAdminLoginEmail(normalizedEmail)
              ? "/admin"
              : "/profile";
        router.push(dest);
        router.refresh();
      } else {
        if (!country) {
          setError(t.api.missingFields);
          return;
        }

        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: normalizedEmail,
            password,
            fullName: fullName.trim(),
            country,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          setError(resolveApiError(data, t, t.auth.genericError));
          return;
        }

        if (data.requiresVerification) {
          setMessage(t.auth.verifyEmailSent);
          return;
        }

        const loginResult = await signIn("credentials", {
          email: normalizedEmail,
          password,
          redirect: false,
        });

        if (loginResult?.error) {
          setMessage(t.auth.signupSuccess);
          return;
        }

        router.push("/profile");
        router.refresh();
      }
    } catch {
      setError(t.auth.genericError);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card animate-fade-in max-w-md mx-auto">
      <h1 className="mb-2 text-2xl font-semibold tracking-tight text-trust-900 text-center">
        {isLogin ? t.auth.loginTitle : t.auth.signupTitle}
      </h1>
      <p className="mb-6 text-sm text-trust-500 text-center">
        {isLogin ? t.auth.loginSubtitle : t.auth.signupSubtitle}
      </p>

      {isLogin && showDemoHint && (
        <div className="mb-4 rounded-lg bg-calm-50 border border-calm-200 px-4 py-3 text-sm text-calm-800">
          <p>{t.auth.demoHint}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {!isLogin && (
          <>
            <div>
              <label className="label">{t.auth.fullName}</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="input"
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
          <label className="label">
            {isLogin ? t.auth.loginIdentifier : t.auth.email}
          </label>
          <input
            type={isLogin ? "text" : "email"}
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input"
            placeholder={
              isLogin ? t.auth.loginIdentifierPlaceholder : t.auth.emailPlaceholder
            }
            dir="ltr"
            autoComplete={isLogin ? "username" : "email"}
          />
        </div>

        <div>
          <label className="label">{t.auth.password}</label>
          <input
            type="password"
            required
            minLength={isLogin ? undefined : 6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input"
            placeholder={t.auth.passwordPlaceholder}
            dir="ltr"
            autoComplete={isLogin ? "current-password" : "new-password"}
          />
        </div>

        {error && (
          <div className="space-y-2">
            <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>
            {isLogin && error === t.auth.emailNotVerified && email.trim() && (
              <button
                type="button"
                disabled={loading}
                onClick={async () => {
                  setLoading(true);
                  setMessage("");
                  const res = await fetch("/api/auth/resend-verification", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email: email.trim().toLowerCase() }),
                  });
                  setLoading(false);
                  if (res.ok) {
                    setMessage(t.auth.resendVerificationSent);
                    setError("");
                  }
                }}
                className="text-sm font-medium text-calm-600 hover:underline"
              >
                {t.auth.resendVerification}
              </button>
            )}
          </div>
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
