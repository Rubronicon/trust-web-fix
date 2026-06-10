"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import UserMenu from "@/components/UserMenu";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { CloseIcon, MenuIcon } from "@/components/icons";
import { useTranslations } from "@/components/LocaleProvider";
import type { Profile } from "@/lib/types";

export default function Navbar({ user }: { user: Profile | null }) {
  const pathname = usePathname();
  const t = useTranslations();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/search", label: t.nav.search },
    { href: "/feed", label: t.nav.feed },
    { href: "/categories", label: t.nav.categories },
    { href: "/friends", label: t.nav.friends },
    { href: "/profile", label: t.nav.profile },
    { href: "/request", label: t.nav.request },
    { href: "/pro/signup", label: t.nav.proSignup },
  ];

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-trust-100 bg-white/90 backdrop-blur-lg safe-top">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3">
          <Link href="/" className="flex shrink-0 items-center" aria-label="Trust">
            <Logo height={32} priority className="h-8 sm:h-9" />
          </Link>

          <div className="hidden items-center gap-0.5 md:flex flex-1 justify-center max-w-2xl mx-2">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link ${isActive ? "nav-link-active" : ""}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <LanguageSwitcher />
            <UserMenu user={user} />
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className="btn-ghost !p-2 md:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </nav>
      </header>

      {mobileOpen && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-40 bg-trust-950/30 backdrop-blur-[2px] md:hidden"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed inset-x-0 top-[3.25rem] z-50 max-h-[calc(100dvh-3.25rem)] overflow-y-auto border-b border-trust-100 bg-white px-4 py-3 shadow-lg md:hidden safe-bottom animate-fade-in">
            <div className="flex flex-col gap-1">
              {links.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`nav-link !py-3 text-base ${isActive ? "nav-link-active" : ""}`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              {user?.role === "admin" && (
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="nav-link !py-3 text-base text-calm-600"
                >
                  {t.nav.admin}
                </Link>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}
