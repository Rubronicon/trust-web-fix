"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "@/components/LocaleProvider";

type ApplicationRow = {
  id: string;
  name: string;
  businessName: string;
  field: string;
  categoryId: string | null;
  country: string;
  location: string;
  description: string;
  phone: string;
  email: string;
  website: string;
  status: string;
  createdAt: string;
  user: { fullName: string; email: string };
};

export default function AdminProApplicationsPanel() {
  const t = useTranslations();
  const router = useRouter();
  const [applications, setApplications] = useState<ApplicationRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/pro-applications")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setApplications(data);
      })
      .finally(() => setLoading(false));
  }, []);

  async function patchApplication(id: string, action: "approve" | "reject") {
    setBusyId(id);
    try {
      const res = await fetch("/api/admin/pro-applications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, action }),
      });
      if (!res.ok) return;
      const data = await res.json();
      if (action === "approve" && data.professionalId) {
        router.push("/admin/professionals");
        return;
      }
      setApplications((prev) => prev.filter((a) => a.id !== id));
    } finally {
      setBusyId(null);
    }
  }

  if (loading) {
    return <p className="text-sm text-trust-500">{t.admin.loading}</p>;
  }

  if (applications.length === 0) {
    return <p className="text-sm text-trust-500">{t.admin.noProApplications}</p>;
  }

  return (
    <div className="space-y-4">
      {applications.map((app) => (
        <div key={app.id} className="card !p-4">
          <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-trust-900">{app.name}</h3>
              {app.businessName && (
                <p className="text-sm text-trust-500">{app.businessName}</p>
              )}
              <p className="text-sm text-trust-600">
                {app.field} · {app.location}
              </p>
            </div>
            <span className="rounded-full bg-warm-100 px-2 py-1 text-xs font-medium text-warm-800">
              {t.admin.statusPending}
            </span>
          </div>
          <p className="mb-3 text-sm text-trust-700 whitespace-pre-wrap">{app.description}</p>
          <p className="mb-3 text-xs text-trust-500">
            {t.admin.proApplicant}: {app.user.fullName} ({app.user.email})
          </p>
          {(app.phone || app.email || app.website) && (
            <p className="mb-3 text-xs text-trust-500">
              {[app.phone, app.email, app.website].filter(Boolean).join(" · ")}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="btn-primary text-sm"
              disabled={busyId === app.id}
              onClick={() => patchApplication(app.id, "approve")}
            >
              {t.admin.approveProApplication}
            </button>
            <button
              type="button"
              className="btn-ghost text-sm text-red-600"
              disabled={busyId === app.id}
              onClick={() => patchApplication(app.id, "reject")}
            >
              {t.admin.rejectProApplication}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
