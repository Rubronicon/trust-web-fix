"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "@/components/LocaleProvider";

type RequestRow = {
  id: string;
  name: string;
  field: string;
  country: string;
  location: string;
  description: string;
  submitterName: string | null;
  submitterEmail: string | null;
  status: string;
  createdAt: string;
  user: { fullName: string; email: string } | null;
};

export default function AdminRequestsPanel() {
  const t = useTranslations();
  const [requests, setRequests] = useState<RequestRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/professional-requests")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setRequests(data);
      })
      .finally(() => setLoading(false));
  }, []);

  async function markReviewed(id: string) {
    const res = await fetch("/api/admin/professional-requests", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: "reviewed" }),
    });
    if (res.ok) {
      setRequests((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: "reviewed" } : r))
      );
    }
  }

  if (loading) {
    return <p className="text-sm text-trust-500">{t.admin.loading}</p>;
  }

  if (requests.length === 0) {
    return <p className="text-sm text-trust-500">{t.admin.noRequests}</p>;
  }

  return (
    <div className="space-y-4">
      {requests.map((req) => (
        <div key={req.id} className="card !p-4">
          <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-trust-900">{req.name}</h3>
              <p className="text-sm text-trust-500">
                {req.field} · {req.location}, {req.country}
              </p>
            </div>
            <span className="badge">
              {req.status === "pending" ? t.admin.statusPending : t.admin.statusReviewed}
            </span>
          </div>
          <p className="mb-3 text-sm text-trust-600">{req.description}</p>
          <p className="text-xs text-trust-400">
            {t.admin.requestFrom}:{" "}
            {req.user?.fullName ?? req.submitterName ?? "—"}
            {req.user?.email || req.submitterEmail
              ? ` (${req.user?.email ?? req.submitterEmail})`
              : ""}
          </p>
          {req.status === "pending" && (
            <button
              type="button"
              onClick={() => markReviewed(req.id)}
              className="btn-secondary mt-3 !px-4 !py-2 text-xs"
            >
              {t.admin.statusReviewed}
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
