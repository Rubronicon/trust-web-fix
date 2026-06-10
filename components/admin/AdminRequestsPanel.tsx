"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "@/components/LocaleProvider";

type RequestRow = {
  id: string;
  name: string;
  field: string;
  categoryId: string | null;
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
  const router = useRouter();
  const [requests, setRequests] = useState<RequestRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/professional-requests")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setRequests(data);
      })
      .finally(() => setLoading(false));
  }, []);

  async function patchRequest(
    id: string,
    body: Record<string, unknown>
  ) {
    setBusyId(id);
    try {
      const res = await fetch("/api/admin/professional-requests", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...body }),
      });
      if (!res.ok) return;
      const data = await res.json();
      if (body.action === "approve" && data.professionalId) {
        router.push(`/admin/professionals`);
        return;
      }
      setRequests((prev) =>
        prev.map((r) =>
          r.id === id
            ? { ...r, status: (body.status as string) ?? r.status }
            : r
        )
      );
    } finally {
      setBusyId(null);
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
              {req.status === "pending"
                ? t.admin.statusPending
                : req.status === "approved"
                  ? t.admin.statusApproved
                  : t.admin.statusReviewed}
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
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                disabled={busyId === req.id}
                onClick={() =>
                  patchRequest(req.id, {
                    action: "approve",
                    categoryId: req.categoryId ?? "health",
                  })
                }
                className="btn-primary !px-4 !py-2 text-xs disabled:opacity-60"
              >
                {t.admin.approveAndCreate}
              </button>
              <button
                type="button"
                disabled={busyId === req.id}
                onClick={() => patchRequest(req.id, { status: "reviewed" })}
                className="btn-secondary !px-4 !py-2 text-xs"
              >
                {t.admin.statusReviewed}
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
