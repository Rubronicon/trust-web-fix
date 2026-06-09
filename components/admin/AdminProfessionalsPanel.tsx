"use client";

import { useEffect, useState } from "react";
import ProfessionalForm, { type AdminProfessional } from "@/components/admin/ProfessionalForm";
import { useTranslations } from "@/components/LocaleProvider";

export default function AdminProfessionalsPanel({
  categories,
}: {
  categories: { id: string; name: string; icon: string }[];
}) {
  const t = useTranslations();
  const [professionals, setProfessionals] = useState<AdminProfessional[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<AdminProfessional | null>(null);
  const [creating, setCreating] = useState(false);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/admin/professionals");
    if (res.ok) setProfessionals(await res.json());
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function save(data: AdminProfessional) {
    const isNew = !data.id;
    const res = await fetch(
      isNew ? "/api/admin/professionals" : `/api/admin/professionals/${data.id}`,
      {
        method: isNew ? "POST" : "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }
    );
    if (!res.ok) throw new Error("save failed");
    setEditing(null);
    setCreating(false);
    await load();
  }

  async function remove(id: string) {
    if (!confirm(t.admin.deleteConfirm)) return;
    await fetch(`/api/admin/professionals/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-trust-900">{t.admin.professionals}</h1>
          <p className="text-sm text-trust-500">{t.admin.professionalsDesc}</p>
        </div>
        {!creating && !editing && (
          <button onClick={() => setCreating(true)} className="btn-primary">
            {t.admin.addProfessional}
          </button>
        )}
      </div>

      {creating && (
        <ProfessionalForm
          categories={categories}
          onSave={save}
          onCancel={() => setCreating(false)}
        />
      )}

      {editing && (
        <ProfessionalForm
          categories={categories}
          initial={editing}
          onSave={save}
          onCancel={() => setEditing(null)}
        />
      )}

      {loading ? (
        <p className="text-trust-500">{t.admin.loading}</p>
      ) : (
        <div className="space-y-3">
          {professionals.map((pro) => (
            <div key={pro.id} className="card flex flex-wrap items-center justify-between gap-3 !p-4">
              <div>
                <p className="font-medium text-trust-800">{pro.name}</p>
                <p className="text-sm text-trust-500">
                  {pro.field} · {pro.location} · {pro.country}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setCreating(false);
                    setEditing(pro);
                  }}
                  className="btn-secondary !px-3 !py-1.5 text-xs"
                >
                  {t.admin.edit}
                </button>
                <button
                  onClick={() => pro.id && remove(pro.id)}
                  className="rounded-lg border border-red-200 px-3 py-1.5 text-xs text-red-600 hover:bg-red-50"
                >
                  {t.admin.delete}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
