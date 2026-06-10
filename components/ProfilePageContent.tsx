"use client";

import Link from "next/link";
import ProfessionalCard from "@/components/ProfessionalCard";
import RecommendationCard from "@/components/RecommendationCard";
import { useTranslations } from "@/components/LocaleProvider";
import type { Professional, Profile, Recommendation } from "@/lib/types";

export default function ProfilePageContent({
  user,
  myRecommendations,
  savedProfessionals,
  stats,
}: {
  user: Profile | null;
  myRecommendations: Recommendation[];
  savedProfessionals: Professional[];
  stats: {
    friendsCount: number;
    recommendationsGiven: number;
    recommendationsReceived: number;
  } | null;
}) {
  const t = useTranslations();

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <div className="card mb-8 text-center animate-fade-in">
        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-trust-300 via-warm-200 to-calm-300 text-2xl font-bold text-trust-800 shadow-glow">
          {user?.avatarChar || "?"}
        </div>
        <h1 className="mb-1 text-2xl font-bold text-trust-900">
          {t.profile.greeting}, {user?.fullName || t.profile.guest}! 👋
        </h1>
        <p className="text-trust-500">{user?.email || t.profile.welcome}</p>

        <div className="mt-6 grid grid-cols-3 gap-4 border-t border-trust-100 pt-6">
          <div className="animate-slide-up">
            <div className="text-xl font-bold text-calm-600">
              {stats?.friendsCount ?? 0}
            </div>
            <div className="text-xs text-trust-500">{t.profile.friends}</div>
          </div>
          <div className="animate-slide-up" style={{ animationDelay: "0.1s" }}>
            <div className="text-xl font-bold text-trust-600">
              {stats?.recommendationsGiven ?? 0}
            </div>
            <div className="text-xs text-trust-500">{t.profile.givenLabel}</div>
          </div>
          <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="text-xl font-bold text-warm-500">
              {stats?.recommendationsReceived ?? 0}
            </div>
            <div className="text-xs text-trust-500">{t.profile.receivedLabel}</div>
          </div>
        </div>
      </div>

      {!user && (
        <div className="card mb-6 bg-gradient-to-l from-trust-50 to-calm-50 border-calm-200 !p-4">
          <p className="text-sm text-trust-700">
            <Link href="/auth/login" className="font-medium text-calm-600 hover:underline">
              {t.profile.loginPrompt}
            </Link>{" "}
            {t.profile.or}{" "}
            <Link href="/auth/signup" className="font-medium text-calm-600 hover:underline">
              {t.profile.signupPrompt}
            </Link>{" "}
            {t.profile.loginPromptRest}
          </p>
        </div>
      )}

      <button className="btn-primary mb-8 w-full">{t.profile.addRecommendation}</button>

      {user && (
        <div className="mb-8">
          <h2 className="mb-4 text-lg font-bold text-trust-900">{t.profile.savedPros}</h2>
          {savedProfessionals.length === 0 ? (
            <p className="text-sm text-trust-500">{t.profile.noSaved}</p>
          ) : (
            <div className="space-y-4">
              {savedProfessionals.map((pro) => (
                <ProfessionalCard key={pro.id} professional={pro} />
              ))}
            </div>
          )}
        </div>
      )}

      <div>
        <h2 className="mb-4 text-lg font-bold text-trust-900">
          {t.profile.myRecommendations}
        </h2>
        <div className="space-y-6 stagger-children">
          {myRecommendations.map((rec) => (
            <RecommendationCard key={rec.id} recommendation={rec} />
          ))}
        </div>
      </div>
    </div>
  );
}
