"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useTranslations } from "@/components/LocaleProvider";

type AdminUser = {
  id: string;
  email: string;
  fullName: string;
  role: string;
  status: string;
  country: string;
};

export default function AdminUsersPanel() {
  const t = useTranslations();
  const { data: session } = useSession();
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  async function load() {
    setLoading(true);
    const res = await fetch("/api/admin/users");
    if (res.ok) setUsers(await res.json());
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function toggleAdmin(user: AdminUser) {
    const nextRole = user.role === "admin" ? "user" : "admin";
    const res = await fetch(`/api/admin/users/${user.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: nextRole }),
    });
    const data = await res.json();
    if (!res.ok) {
      setMessage(
        data.errorKey === "cannotDemoteSelf"
          ? t.admin.cannotDemoteSelf
          : t.admin.saveFailed
      );
      return;
    }
    setMessage(nextRole === "admin" ? t.admin.promoted : t.admin.demoted);
    await load();
  }

  async function toggleStatus(user: AdminUser) {
    const nextStatus = user.status === "disabled" ? "active" : "disabled";
    const res = await fetch(`/api/admin/users/${user.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    const data = await res.json();
    if (!res.ok) {
      setMessage(
        data.errorKey === "cannotDisableSelf"
          ? t.admin.cannotDisableSelf
          : t.admin.saveFailed
      );
      return;
    }
    setMessage(
      nextStatus === "disabled" ? t.admin.accountDisabled : t.admin.accountEnabled
    );
    await load();
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-trust-900">{t.admin.users}</h1>
        <p className="text-sm text-trust-500">{t.admin.usersDesc}</p>
      </div>

      {message && (
        <p className="rounded-lg bg-sage-50 px-4 py-2 text-sm text-sage-800">{message}</p>
      )}

      {loading ? (
        <p className="text-trust-500">{t.admin.loading}</p>
      ) : (
        <div className="space-y-3">
          {users.map((user) => {
            const isSelf = user.id === session?.user?.id;
            const isDisabled = user.status === "disabled";
            return (
              <div
                key={user.id}
                className={`card flex flex-wrap items-center justify-between gap-3 !p-4 ${
                  isDisabled ? "opacity-75" : ""
                }`}
              >
                <div>
                  <p className="font-medium text-trust-800">{user.fullName}</p>
                  <p className="text-sm text-trust-500">{user.email}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      isDisabled
                        ? "bg-red-100 text-red-700"
                        : "bg-sage-100 text-sage-800"
                    }`}
                  >
                    {isDisabled ? t.admin.statusDisabled : t.admin.statusActive}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      user.role === "admin"
                        ? "bg-calm-100 text-calm-800"
                        : "bg-trust-100 text-trust-600"
                    }`}
                  >
                    {user.role === "admin" ? t.admin.roleAdmin : t.admin.roleUser}
                  </span>
                  <button
                    onClick={() => toggleStatus(user)}
                    className={`btn-secondary !px-3 !py-1.5 text-xs ${
                      isDisabled ? "!border-sage-300 !text-sage-700" : "!border-red-200 !text-red-700"
                    }`}
                    disabled={isSelf}
                  >
                    {isDisabled ? t.admin.enableAccount : t.admin.disableAccount}
                  </button>
                  <button
                    onClick={() => toggleAdmin(user)}
                    className="btn-secondary !px-3 !py-1.5 text-xs"
                    disabled={isSelf && user.role === "admin"}
                  >
                    {user.role === "admin" ? t.admin.revokeAdmin : t.admin.grantAdmin}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
