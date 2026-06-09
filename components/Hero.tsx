"use client";

import Link from "next/link";
import Logo from "@/components/Logo";
import { useTranslations } from "@/components/LocaleProvider";

export default function Hero() {
  const t = useTranslations();

  return (
    <section className="relative border-b border-trust-100 bg-gradient-to-b from-trust-50/80 to-white">
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-6 flex justify-center">
            <Logo height={52} className="sm:h-14" priority />
          </div>

          <div className="mb-5 inline-flex items-center rounded-full border border-trust-200 bg-white px-4 py-1.5 text-sm text-trust-600">
            {t.hero.badge}
          </div>

          <h1 className="mb-5 text-4xl font-semibold leading-tight tracking-tight text-trust-900 sm:text-5xl">
            {t.hero.title}
            <br />
            <span className="text-trust-700">{t.hero.titleHighlight}</span>
          </h1>

          <p className="mb-8 text-lg leading-relaxed text-trust-500">
            {t.hero.subtitle}
          </p>

          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/search" className="btn-primary w-full sm:w-auto">
              {t.hero.searchBtn}
            </Link>
            <Link href="/feed" className="btn-secondary w-full sm:w-auto">
              {t.hero.feedBtn}
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-14 grid max-w-3xl grid-cols-3 gap-4 text-center sm:gap-6">
          {[
            { value: "500+", label: t.hero.statRecommendations },
            { value: "12", label: t.hero.statCategories },
            { value: "100%", label: t.hero.statFriends },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-trust-100 bg-white px-4 py-5 shadow-card">
              <div className="text-2xl font-semibold text-trust-800">{stat.value}</div>
              <div className="mt-1 text-sm text-trust-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
