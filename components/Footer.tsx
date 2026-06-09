"use client";

import Link from "next/link";
import Logo from "@/components/Logo";
import { useTranslations } from "@/components/LocaleProvider";

export default function Footer() {
  const t = useTranslations();

  return (
    <footer className="border-t border-trust-100/80 bg-white/80 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-start">
          <div className="flex items-center gap-2">
            <Logo size={32} />
            <span className="font-bold bg-gradient-to-l from-trust-700 to-calm-600 bg-clip-text text-transparent">
              Trust
            </span>
          </div>

          <p className="text-sm text-trust-500">{t.footer.tagline}</p>

          <div className="flex flex-wrap justify-center gap-4 text-sm text-trust-500">
            <Link href="/search" className="hover:text-calm-600 transition-colors">
              {t.nav.search}
            </Link>
            <Link href="/feed" className="hover:text-calm-600 transition-colors">
              {t.nav.feed}
            </Link>
            <Link href="/friends" className="hover:text-calm-600 transition-colors">
              {t.nav.friends}
            </Link>
            <Link href="/profile" className="hover:text-calm-600 transition-colors">
              {t.nav.profile}
            </Link>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-trust-400">
          {t.footer.copyright}
        </p>
      </div>
    </footer>
  );
}
