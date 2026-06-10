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
        <Link href="/auth/login" className="btn-ghost text-xs sm:text-sm !px-2 sm:!px-4">
          {t.nav.login}
        </Link>
        <Link href="/auth/signup" className="btn-primary text-xs sm:text-sm !px-3 !py-2 sm:!px-4">
          {t.nav.signup}
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      {user.role === "admin" && (
        <Link
          href="/admin"
          className="hidden text-xs font-medium text-calm-600 hover:text-calm-700 sm:block"
        >
          {t.nav.admin}
        </Link>
      )}
      {(user.role === "professional" || user.role === "admin") && (
        <Link
          href="/pro/dashboard"
          className="hidden text-xs font-medium text-calm-600 hover:text-calm-700 sm:block"
        >
          {t.nav.proDashboard}
        </Link>
      )}
      <Link
        href="/profile"
        className="flex items-center gap-2 rounded-lg px-2 py-1 hover:bg-trust-50 transition-colors"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-trust-100 text-sm font-semibold text-trust-700">
          {user.avatarChar}
        </span>
        <span className="hidden text-sm font-medium text-trust-700 sm:block max-w-[8rem] truncate">
          {user.fullName}
        </span>
      </Link>
      <button
        onClick={handleLogout}
        className="btn-ghost !px-2 !py-1.5 text-xs"
      >
        {t.nav.logout}
      </button>
    </div>
  );
}
