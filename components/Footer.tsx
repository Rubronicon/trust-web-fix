"use client";

import Link from "next/link";
import Logo from "@/components/Logo";
import { useTranslations } from "@/components/LocaleProvider";

export default function Footer() {
  const t = useTranslations();

  return (
    <footer className="hidden border-t border-trust-100 bg-white md:block">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:justify-between sm:text-start">
          <Link href="/" className="flex items-center" aria-label="Trust">
            <Logo height={32} />
          </Link>

          <p className="text-sm text-trust-500 max-w-sm">{t.footer.tagline}</p>

          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-trust-500">
            <Link href="/search" className="hover:text-trust-800 transition-colors">
              {t.nav.search}
            </Link>
            <Link href="/feed" className="hover:text-trust-800 transition-colors">
              {t.nav.feed}
            </Link>
            <Link href="/friends" className="hover:text-trust-800 transition-colors">
              {t.nav.friends}
            </Link>
            <Link href="/profile" className="hover:text-trust-800 transition-colors">
              {t.nav.profile}
            </Link>
            <Link href="/request" className="hover:text-trust-800 transition-colors">
              {t.nav.request}
            </Link>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-trust-400">
          {t.footer.copyright}
        </p>
      </div>
    </footer>
  );
}
