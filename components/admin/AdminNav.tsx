"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "@/components/LocaleProvider";

export default function AdminNav({ adminName }: { adminName: string }) {
  const pathname = usePathname();
  const t = useTranslations();

  const links = [
    { href: "/admin", label: t.admin.overview },
    { href: "/admin/professionals", label: t.admin.professionals },
    { href: "/admin/requests", label: t.admin.requests },
    { href: "/admin/pro-applications", label: t.admin.proApplications },
    { href: "/admin/contact", label: t.admin.contact },
    { href: "/admin/users", label: t.admin.users },
  ];

  return (
    <div className="mb-8 border-b border-trust-100 pb-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-trust-500">
          {t.admin.signedInAs} <span className="font-medium text-trust-700">{adminName}</span>
        </p>
        <Link href="/" className="text-sm text-calm-600 hover:underline">
          {t.admin.backToSite}
        </Link>
      </div>
      <nav className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 scrollbar-none sm:flex-wrap sm:overflow-visible">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`shrink-0 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              pathname === link.href
                ? "bg-trust-100 text-trust-800"
                : "text-trust-600 hover:bg-trust-50"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
