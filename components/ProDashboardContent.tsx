"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTranslations } from "@/components/LocaleProvider";

type DashboardData = {
  professional: { id: string; name: string; field: string; rating: number; reviewCount: number } | null;
  application: { status: string; reviewNote: string; createdAt: string } | null;
  stats: { conversationCount: number; unreadMessages: number; reviewCount: number; rating: number };
  conversations: {
    id: string;
    userName: string;
    userEmail: string;
    lastMessage: string;
    lastMessageAt: string;
    unread: boolean;
  }[];
};

export default function ProDashboardContent() {
  const t = useTranslations();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [replyFor, setReplyFor] = useState<string | null>(null);
  const [replyBody, setReplyBody] = useState("");
  const [busy, setBusy] = useState(false);

  function load() {
    fetch("/api/pro/dashboard")
      .then((r) => r.json())
      .then((json) => setData(json))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    load();
  }, []);

  async function sendReply(conversationId: string) {
    if (!replyBody.trim()) return;
    setBusy(true);
    try {
      const res = await fetch("/api/pro/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ conversationId, body: replyBody }),
      });
      if (res.ok) {
        setReplyBody("");
        setReplyFor(null);
        load();
      }
    } finally {
      setBusy(false);
    }
  }

  if (loading) {
    return <p className="text-sm text-trust-500">{t.proDashboard.loading}</p>;
  }

  if (!data) {
    return <p className="text-sm text-red-600">{t.proDashboard.error}</p>;
  }

  const pending = data.application?.status === "pending";
  const rejected = data.application?.status === "rejected";

  return (
    <div className="space-y-8">
      {pending && (
        <div className="card border-warm-200 bg-warm-50">
          <h2 className="font-semibold text-trust-900">{t.proDashboard.pendingTitle}</h2>
          <p className="mt-1 text-sm text-trust-600">{t.proDashboard.pendingBody}</p>
        </div>
      )}

      {rejected && (
        <div className="card border-red-200 bg-red-50">
          <h2 className="font-semibold text-trust-900">{t.proDashboard.rejectedTitle}</h2>
          <p className="mt-1 text-sm text-trust-600">
            {data.application?.reviewNote || t.proDashboard.rejectedBody}
          </p>
          <Link href="/pro/signup" className="btn-primary mt-4 inline-block">
            {t.proDashboard.reapply}
          </Link>
        </div>
      )}

      {data.professional && (
        <div className="card">
          <h2 className="text-lg font-bold text-trust-900">{data.professional.name}</h2>
          <p className="text-sm text-trust-500">{data.professional.field}</p>
          <div className="mt-4 grid grid-cols-3 gap-4 border-t border-trust-100 pt-4 text-center">
            <div>
              <div className="text-xl font-bold text-trust-700">{data.stats.rating.toFixed(1)}</div>
              <div className="text-xs text-trust-500">{t.proDashboard.rating}</div>
            </div>
            <div>
              <div className="text-xl font-bold text-calm-600">{data.stats.reviewCount}</div>
              <div className="text-xs text-trust-500">{t.proDashboard.reviews}</div>
            </div>
            <div>
              <div className="text-xl font-bold text-warm-500">{data.stats.unreadMessages}</div>
              <div className="text-xs text-trust-500">{t.proDashboard.unread}</div>
            </div>
          </div>
          <Link
            href={`/professional/${data.professional.id}`}
            className="mt-4 inline-block text-sm text-calm-600 hover:underline"
          >
            {t.proDashboard.viewListing}
          </Link>
        </div>
      )}

      <div>
        <h2 className="mb-4 text-lg font-bold text-trust-900">{t.proDashboard.messagesTitle}</h2>
        {data.conversations.length === 0 ? (
          <p className="text-sm text-trust-500">{t.proDashboard.noMessages}</p>
        ) : (
          <div className="space-y-3">
            {data.conversations.map((c) => (
              <div key={c.id} className="card !p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-trust-900">
                      {c.userName}
                      {c.unread && (
                        <span className="ms-2 rounded-full bg-calm-100 px-2 py-0.5 text-xs text-calm-800">
                          {t.proDashboard.new}
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-trust-400">{c.userEmail}</p>
                    <p className="mt-2 text-sm text-trust-700">{c.lastMessage}</p>
                  </div>
                  <button
                    type="button"
                    className="btn-ghost shrink-0 text-xs"
                    onClick={() => setReplyFor(replyFor === c.id ? null : c.id)}
                  >
                    {t.proDashboard.reply}
                  </button>
                </div>
                {replyFor === c.id && (
                  <div className="mt-3 space-y-2 border-t border-trust-100 pt-3">
                    <textarea
                      className="input-field min-h-[80px]"
                      value={replyBody}
                      onChange={(e) => setReplyBody(e.target.value)}
                      placeholder={t.proDashboard.replyPlaceholder}
                    />
                    <button
                      type="button"
                      className="btn-primary text-sm"
                      disabled={busy}
                      onClick={() => sendReply(c.id)}
                    >
                      {t.proDashboard.sendReply}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
