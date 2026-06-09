"use client";

import { signOut } from "next-auth/react";
import Link from "next/link";
import { useTranslations } from "@/components/LocaleProvider";
import type { Profile } from "@/lib/types";

export default function UserMenu({ user }: { user: Profile | null }) {
  const t = useTranslations();

  async function handleLogout() {
    await signOut({ callbackUrl: "/" });
  }

  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <Link href="/auth/login" className="btn-secondary hidden text-sm sm:inline-flex !px-4 !py-2">
          {t.nav.login}
        </Link>
        <Link href="/auth/signup" className="btn-primary text-sm !px-4 !py-2">
          {t.nav.signup}
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      {user.role === "admin" && (
        <Link
          href="/admin"
          className="hidden text-xs font-medium text-calm-600 hover:text-calm-700 sm:block"
        >
          {t.nav.admin}
        </Link>
      )}
      <Link
        href="/profile"
        className="flex items-center gap-2 rounded-lg px-2 py-1 hover:bg-trust-50 transition-colors"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-trust-300 to-calm-300 text-sm font-bold text-trust-800">
          {user.avatarChar}
        </span>
        <span className="hidden text-sm font-medium text-trust-700 sm:block">
          {user.fullName}
        </span>
      </Link>
      <button
        onClick={handleLogout}
        className="text-xs text-trust-500 hover:text-trust-700 transition-colors"
      >
        {t.nav.logout}
      </button>
    </div>
  );
}
