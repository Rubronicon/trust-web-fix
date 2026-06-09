"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "@/components/LocaleProvider";
import { localeConfigs } from "@/lib/i18n/locales";
import { LOCALES, type Locale } from "@/lib/i18n/types";

export default function LanguageSwitcher() {
  const { locale, t } = useLocale();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState<Locale | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  async function switchLocale(next: Locale) {
    if (next === locale) {
      setOpen(false);
      return;
    }
    setLoading(next);
    await fetch("/api/locale", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ locale: next }),
    });
    setOpen(false);
    router.refresh();
    setLoading(null);
  }

  const current = localeConfigs[locale];

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 rounded-lg border border-trust-200 bg-white px-2 py-1.5 text-sm text-trust-700 transition-all hover:border-calm-300 hover:bg-calm-50 min-w-0"
        aria-label={t.language.select}
        aria-expanded={open}
      >
        <span className="text-base leading-none">{current.flag}</span>
        <span className="hidden sm:inline font-medium truncate max-w-[5.5rem]">{current.nativeName}</span>
        <svg
          className={`h-3.5 w-3.5 text-trust-400 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute top-full z-50 mt-1 min-w-[10rem] rounded-xl border border-trust-100 bg-white py-1 shadow-soft animate-fade-in end-0">
          {LOCALES.map((code) => {
            const config = localeConfigs[code];
            const isActive = code === locale;
            return (
              <button
                key={code}
                type="button"
                onClick={() => switchLocale(code)}
                disabled={loading === code}
                className={`flex w-full items-center gap-2.5 px-3 py-2 text-sm transition-colors hover:bg-trust-50 ${
                  isActive ? "bg-trust-50 font-medium text-trust-700" : "text-trust-600"
                }`}
              >
                <span className="text-base">{config.flag}</span>
                <span>{config.nativeName}</span>
                {isActive && <span className="ms-auto text-calm-500">✓</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
