"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "@/components/LocaleProvider";
import type { Professional } from "@/lib/types";

export default function VisitReceiptForm({
  professionals,
}: {
  professionals: Professional[];
}) {
  const t = useTranslations();
  const router = useRouter();
  const [professionalId, setProfessionalId] = useState(professionals[0]?.id ?? "");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [visitDate, setVisitDate] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/visit-receipts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          professionalId,
          title,
          amount,
          visitDate: visitDate || undefined,
          notes,
        }),
      });
      if (!res.ok) {
        setError(t.profile.receiptError);
        return;
      }
      setTitle("");
      setAmount("");
      setVisitDate("");
      setNotes("");
      router.refresh();
    } catch {
      setError(t.profile.receiptError);
    } finally {
      setLoading(false);
    }
  }

  if (professionals.length === 0) {
    return <p className="text-sm text-trust-500">{t.profile.noReceiptPros}</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="card mb-6 space-y-3 !p-4">
      <h3 className="font-semibold text-trust-800">{t.profile.addReceipt}</h3>
      <select
        className="input-field"
        value={professionalId}
        onChange={(e) => setProfessionalId(e.target.value)}
        required
      >
        {professionals.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name} — {p.field}
          </option>
        ))}
      </select>
      <input
        className="input-field"
        placeholder={t.profile.receiptTitle}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <div className="flex gap-2">
        <input
          type="number"
          step="0.01"
          className="input-field flex-1"
          placeholder={t.profile.receiptAmount}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <input
          type="date"
          className="input-field flex-1"
          value={visitDate}
          onChange={(e) => setVisitDate(e.target.value)}
        />
      </div>
      <textarea
        className="input-field min-h-[60px]"
        placeholder={t.profile.receiptNotes}
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button type="submit" className="btn-primary text-sm" disabled={loading}>
        {t.profile.saveReceipt}
      </button>
    </form>
  );
}
