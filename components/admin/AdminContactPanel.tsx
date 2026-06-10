"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "@/components/LocaleProvider";

type ContactRow = {
  id: string;
  name: string;
  email: string;
  message: string;
  locale: string;
  status: string;
  createdAt: string;
  user: { fullName: string; email: string } | null;
};

export default function AdminContactPanel() {
  const t = useTranslations();
  const [rows, setRows] = useState<ContactRow[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/admin/contact-requests");
    if (res.ok) setRows(await res.json());
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function markReviewed(id: string) {
    await fetch("/api/admin/contact-requests", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: "reviewed" }),
    });
    await load();
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-trust-900">{t.admin.contact}</h1>
        <p className="text-sm text-trust-500">{t.admin.contactDesc}</p>
      </div>

      {loading ? (
        <p className="text-trust-500">{t.admin.loading}</p>
      ) : rows.length === 0 ? (
        <p className="text-trust-500">{t.admin.noContactMessages}</p>
      ) : (
        <div className="space-y-3">
          {rows.map((row) => (
            <div key={row.id} className="card !p-4">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <p className="font-medium text-trust-900">{row.name}</p>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                    row.status === "pending"
                      ? "bg-warm-100 text-warm-800"
                      : "bg-trust-100 text-trust-600"
                  }`}
                >
                  {row.status === "pending"
                    ? t.admin.contactStatusPending
                    : t.admin.contactStatusReviewed}
                </span>
              </div>
              <p className="text-sm text-trust-600" dir="ltr">
                {row.email} · {row.locale.toUpperCase()}
              </p>
              {row.user && (
                <p className="text-xs text-trust-500">
                  {t.admin.contactFrom}: {row.user.fullName} ({row.user.email})
                </p>
              )}
              <p className="mt-3 whitespace-pre-wrap text-sm text-trust-700">{row.message}</p>
              <p className="mt-2 text-xs text-trust-400">
                {new Date(row.createdAt).toLocaleString()}
              </p>
              {row.status === "pending" && (
                <button
                  onClick={() => markReviewed(row.id)}
                  className="btn-secondary mt-3 !px-3 !py-1.5 text-xs"
                >
                  {t.admin.contactMarkReviewed}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
