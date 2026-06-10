"use client";

import Link from "next/link";
import RecommendationScoresDisplay from "@/components/RecommendationScores";
import ProfessionalBadges from "@/components/ProfessionalBadges";
import { StarIcon } from "@/components/icons";
import AddRecommendationForm from "@/components/AddRecommendationForm";
import ContactProForm from "@/components/ContactProForm";
import { useTranslations } from "@/components/LocaleProvider";
import { getLocalizedCategory } from "@/lib/i18n/categories";
import { localizeLocation } from "@/lib/i18n/locations";
import type { Locale } from "@/lib/i18n/types";
import type { ProfessionalDetail as Detail, Profile, Recommendation } from "@/lib/types";

function RecommendationItem({ rec }: { rec: Recommendation }) {
  const t = useTranslations();

  return (
    <article className="rounded-xl border border-trust-100 bg-white p-4">
      <div className="mb-3 flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-trust-100 text-sm font-semibold text-trust-700">
          {rec.friendAvatar}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-trust-900">
            {rec.friendName}
            {rec.isFriend && (
              <span className="ms-2 rounded-full bg-calm-100 px-2 py-0.5 text-xs font-medium text-calm-800">
                {t.professional.friend}
              </span>
            )}
          </p>
          <p className="text-xs text-trust-400">{rec.date}</p>
        </div>
      </div>
      {rec.scores ? (
        <RecommendationScoresDisplay scores={rec.scores} labels={t.recommendation.scores} />
      ) : null}
      <p className="text-sm leading-relaxed text-trust-700 whitespace-pre-wrap">{rec.comment}</p>
      {rec.likes > 0 && (
        <p className="mt-2 text-xs text-trust-400">♥ {rec.likes}</p>
      )}
    </article>
  );
}

function ContactRow({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  if (!value) return null;
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
      <span className="shrink-0 text-xs font-medium uppercase tracking-wide text-trust-400 sm:w-28">
        {label}
      </span>
      {href ? (
        <a
          href={href}
          className="text-sm text-calm-600 hover:underline break-all"
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        >
          {value}
        </a>
      ) : (
        <span className="text-sm text-trust-800 break-words">{value}</span>
      )}
    </div>
  );
}

export default function ProfessionalDetailView({
  detail,
  user,
  locale,
}: {
  detail: Detail;
  user: Profile | null;
  locale: Locale;
}) {
  const t = useTranslations();
  const { professional, categoryIcon, recommendations, friendRecommendations } = detail;
  const pro = professional;

  const categoryName = getLocalizedCategory(t, pro.categoryId).name;

  const hasContact = Boolean(pro.address || pro.phone || pro.email || pro.website);
  const locationLabel = localizeLocation(pro.location, locale);

  const otherRecommendations = recommendations.filter((r) => !r.isFriend);

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8 space-y-8 animate-fade-in">
      <Link href="/search" className="text-sm text-calm-600 hover:underline">
        ← {t.professional.backToSearch}
      </Link>

      <header className="card">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-4">
            {pro.imageUrl ? (
              <img
                src={pro.imageUrl}
                alt=""
                className="h-16 w-16 shrink-0 rounded-xl object-cover"
              />
            ) : (
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-trust-100 text-xl font-semibold text-trust-600">
                {pro.name.charAt(0)}
              </div>
            )}
          <div className="min-w-0">
            <p className="mb-1 text-sm text-trust-500">
              {categoryIcon} {categoryName}
            </p>
            <h1 className="text-2xl font-bold text-trust-900">{pro.name}</h1>
            <p className="mt-1 text-trust-600">
              {pro.field} · {locationLabel}
            </p>
          </div>
          </div>
          <div className="flex shrink-0 items-center gap-1 rounded-lg bg-trust-50 px-3 py-1.5 text-trust-700">
            <span className="text-lg font-semibold">{pro.rating}</span>
            <StarIcon className="h-4 w-4 text-calm-500" />
          </div>
        </div>

        <p className="mb-4 text-sm leading-relaxed text-trust-700">{pro.description}</p>

        <ProfessionalBadges
          professional={pro}
          labels={t.professional.badges}
          className="mb-3"
        />

        <div className="flex flex-wrap gap-1.5">
          {(pro.tags ?? []).map((tag) => (
            <span key={tag} className="badge">
              {tag}
            </span>
          ))}
        </div>

        <p className="mt-4 text-xs text-trust-400">
          {pro.reviewCount} {t.search.reviews}
        </p>
      </header>

      <section className="card space-y-3">
        <h2 className="font-semibold text-trust-900">{t.professional.contactInfo}</h2>
        {hasContact ? (
          <div className="space-y-3">
            <ContactRow label={t.professional.address} value={pro.address} />
            <ContactRow
              label={t.professional.phone}
              value={pro.phone}
              href={pro.phone ? `tel:${pro.phone.replace(/\s/g, "")}` : undefined}
            />
            <ContactRow
              label={t.professional.email}
              value={pro.email}
              href={pro.email ? `mailto:${pro.email}` : undefined}
            />
            <ContactRow
              label={t.professional.website}
              value={pro.website}
              href={
                pro.website
                  ? pro.website.startsWith("http")
                    ? pro.website
                    : `https://${pro.website}`
                  : undefined
              }
            />
          </div>
        ) : (
          <p className="text-sm text-trust-500">{t.professional.noContact}</p>
        )}
      </section>

      <section className="card space-y-3">
        <h2 className="font-semibold text-trust-900">{t.contactPro.title}</h2>
        <ContactProForm
          professionalId={pro.id}
          professionalName={pro.name}
          user={user}
        />
      </section>

      <AddRecommendationForm
        professionalId={pro.id}
        user={user}
        userHasRecommended={detail.userHasRecommended}
      />

      {friendRecommendations.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-trust-900">
            {t.professional.friendsWhoRecommend}
            <span className="ms-2 text-sm font-normal text-trust-500">
              ({friendRecommendations.length})
            </span>
          </h2>
          <div className="space-y-3">
            {friendRecommendations.map((rec) => (
              <RecommendationItem key={rec.id} rec={rec} />
            ))}
          </div>
        </section>
      )}

      {otherRecommendations.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-trust-900">
            {friendRecommendations.length > 0
              ? t.professional.otherRecommendations
              : t.professional.allRecommendations}
            <span className="ms-2 text-sm font-normal text-trust-500">
              ({otherRecommendations.length})
            </span>
          </h2>
          <div className="space-y-3">
            {otherRecommendations.map((rec) => (
              <RecommendationItem key={rec.id} rec={rec} />
            ))}
          </div>
        </section>
      )}

      {recommendations.length === 0 && (
        <p className="text-center text-sm text-trust-500 py-8">{t.professional.noRecommendations}</p>
      )}
    </div>
  );
}
