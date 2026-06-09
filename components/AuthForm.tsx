"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type Mode = "login" | "signup";

export default function AuthForm({
  mode,
  showDemoHint = false,
}: {
  mode: Mode;
  showDemoHint?: boolean;
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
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
          setError("אימייל או סיסמה שגויים");
          setLoading(false);
          return;
        }

        router.push("/profile");
        router.refresh();
      } else {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password, fullName }),
        });

        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "שגיאה בהרשמה");
          setLoading(false);
          return;
        }

        const loginResult = await signIn("credentials", {
          email,
          password,
          redirect: false,
        });

        if (loginResult?.error) {
          setMessage("נרשמת בהצלחה! התחברו עם האימייל והסיסמה.");
          setLoading(false);
          return;
        }

        router.push("/profile");
        router.refresh();
      }
    } catch {
      setError("שגיאה — נסו שוב");
      setLoading(false);
    }
  }

  return (
    <div className="card animate-fade-in max-w-md mx-auto">
      <h1 className="mb-2 text-2xl font-bold text-trust-900 text-center">
        {isLogin ? "התחברות" : "הרשמה"}
      </h1>
      <p className="mb-6 text-sm text-trust-500 text-center">
        {isLogin ? "ברוכים השבים ל-Trust" : "הצטרפו לרשת ההמלצות שלנו"}
      </p>

      {isLogin && showDemoHint && (
        <div className="mb-4 rounded-lg bg-calm-50 border border-calm-200 px-4 py-3 text-sm text-calm-800">
          פיתוח מקומי: yuli@trust.app / demo1234
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {!isLogin && (
          <div>
            <label className="mb-1 block text-sm font-medium text-trust-700">
              שם מלא
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full rounded-xl border border-trust-200 px-4 py-2.5 text-sm focus:border-calm-400 focus:outline-none focus:ring-2 focus:ring-calm-200"
              placeholder="השם שלכם"
            />
          </div>
        )}

        <div>
          <label className="mb-1 block text-sm font-medium text-trust-700">
            אימייל
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-trust-200 px-4 py-2.5 text-sm focus:border-calm-400 focus:outline-none focus:ring-2 focus:ring-calm-200"
            placeholder="you@example.com"
            dir="ltr"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-trust-700">
            סיסמה
          </label>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-trust-200 px-4 py-2.5 text-sm focus:border-calm-400 focus:outline-none focus:ring-2 focus:ring-calm-200"
            placeholder="••••••••"
            dir="ltr"
          />
        </div>

        {error && (
          <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">
            {error}
          </p>
        )}
        {message && (
          <p className="text-sm text-sage-700 bg-sage-50 rounded-lg px-3 py-2">
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full disabled:opacity-60"
        >
          {loading ? "רגע..." : isLogin ? "התחברות" : "הרשמה"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-trust-500">
        {isLogin ? "אין לכם חשבון?" : "כבר יש לכם חשבון?"}{" "}
        <Link
          href={isLogin ? "/auth/signup" : "/auth/login"}
          className="font-medium text-calm-600 hover:text-calm-700"
        >
          {isLogin ? "הירשמו" : "התחברו"}
        </Link>
      </p>
    </div>
  );
}
