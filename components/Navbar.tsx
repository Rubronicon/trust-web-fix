"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import UserMenu from "@/components/UserMenu";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useTranslations } from "@/components/LocaleProvider";
import type { Profile } from "@/lib/types";

export default function Navbar({ user }: { user: Profile | null }) {
  const pathname = usePathname();
  const t = useTranslations();

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/search", label: t.nav.search },
    { href: "/feed", label: t.nav.feed },
    { href: "/categories", label: t.nav.categories },
    { href: "/friends", label: t.nav.friends },
    { href: "/profile", label: t.nav.profile },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-trust-100/80 bg-white/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 shrink-0 group">
          <Logo size={38} />
          <span className="text-xl font-bold bg-gradient-to-l from-trust-700 to-calm-600 bg-clip-text text-transparent">
            Trust
          </span>
        </Link>

        <div className="hidden items-center gap-0.5 md:flex flex-1 justify-center max-w-2xl mx-2">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-gradient-to-l from-trust-100 to-calm-50 text-trust-700 shadow-sm"
                    : "text-trust-600 hover:bg-trust-50 hover:text-trust-800"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <LanguageSwitcher />
          <UserMenu user={user} />
        </div>
      </nav>
    </header>
  );
}
