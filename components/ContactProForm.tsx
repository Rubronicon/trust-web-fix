"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "@/components/LocaleProvider";
import { resolveApiError } from "@/lib/i18n/api-errors";
import type { Profile } from "@/lib/types";

export default function ContactProForm({
  professionalId,
  professionalName,
  user,
}: {
  professionalId: string;
  professionalName: string;
  user: Profile | null;
}) {
  const t = useTranslations();
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  if (!user) {
    return (
      <p className="text-sm text-trust-600">
        <a href={`/auth/login?callbackUrl=/professional/${professionalId}`} className="text-calm-600 hover:underline">
          {t.contactPro.loginPrompt}
        </a>{" "}
        {t.contactPro.loginRest}
      </p>
    );
  }

  if (sent) {
    return (
      <div className="rounded-xl border border-calm-200 bg-calm-50 p-4 text-sm text-trust-700">
        {t.contactPro.sent}
      </div>
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/conversations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ professionalId, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(resolveApiError(data, t, t.contactPro.error));
        return;
      }
      setSent(true);
      router.refresh();
    } catch {
      setError(t.contactPro.error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <p className="text-sm text-trust-600">
        {t.contactPro.intro.replace("{name}", professionalName)}
      </p>
      <textarea
        className="input-field min-h-[100px]"
        placeholder={t.contactPro.placeholder}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
      />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button type="submit" className="btn-primary" disabled={loading}>
        {loading ? t.contactPro.sending : t.contactPro.send}
      </button>
    </form>
  );
}
