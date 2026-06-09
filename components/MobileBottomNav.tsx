"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "@/components/LocaleProvider";

const navItems = [
  { href: "/", key: "home" as const, icon: "🏠" },
  { href: "/search", key: "search" as const, icon: "🔍" },
  { href: "/feed", key: "feed" as const, icon: "📰" },
  { href: "/friends", key: "friends" as const, icon: "👥" },
  { href: "/profile", key: "profile" as const, icon: "👤" },
];

export default function MobileBottomNav() {
  const pathname = usePathname();
  const t = useTranslations();

  if (pathname.startsWith("/admin") || pathname.startsWith("/auth")) {
    return null;
  }

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-trust-100 bg-white/95 backdrop-blur-lg md:hidden safe-bottom"
      aria-label="Mobile navigation"
    >
      <div className="mx-auto flex max-w-lg items-stretch justify-around px-1">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex min-h-[3.25rem] flex-1 flex-col items-center justify-center gap-0.5 px-1 py-2 text-[0.625rem] font-medium transition-colors ${
                isActive ? "text-trust-700" : "text-trust-400 hover:text-trust-600"
              }`}
            >
              <span className="text-base leading-none" aria-hidden>
                {item.icon}
              </span>
              <span className="truncate max-w-full">{t.nav[item.key]}</span>
              {isActive && (
                <span className="absolute bottom-1 h-0.5 w-8 rounded-full bg-trust-600" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
