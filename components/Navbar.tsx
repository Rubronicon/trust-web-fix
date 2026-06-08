"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import UserMenu from "@/components/UserMenu";
import type { Profile } from "@/lib/types";

const links = [
  { href: "/", label: "בית" },
  { href: "/search", label: "חיפוש" },
  { href: "/feed", label: "פיד" },
  { href: "/categories", label: "קטגוריות" },
  { href: "/friends", label: "חברים" },
  { href: "/profile", label: "פרופיל" },
];

export default function Navbar({ user }: { user: Profile | null }) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-trust-100/80 bg-white/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 shrink-0 group">
          <Logo size={38} />
          <span className="text-xl font-bold bg-gradient-to-l from-trust-700 to-calm-600 bg-clip-text text-transparent">
            Trust
          </span>
        </Link>

        <div className="hidden items-center gap-0.5 lg:flex">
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

        <UserMenu user={user} />
      </nav>
    </header>
  );
}
