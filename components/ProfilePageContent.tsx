"use client";

import { useState } from "react";
import Link from "next/link";
import ProfessionalCard from "@/components/ProfessionalCard";
import RecommendationCard from "@/components/RecommendationCard";
import VisitReceiptForm from "@/components/VisitReceiptForm";
import { useTranslations } from "@/components/LocaleProvider";
import type {
  ConversationPreview,
  Friendship,
  Professional,
  Profile,
  Recommendation,
  VisitReceipt,
} from "@/lib/types";

type Tab = "overview" | "reviews" | "friends" | "receipts" | "messages" | "saved";

export default function ProfilePageContent({
  user,
  myRecommendations,
  savedProfessionals,
  friends,
  receipts,
  conversations,
  allProfessionals,
  stats,
}: {
  user: Profile | null;
  myRecommendations: Recommendation[];
  savedProfessionals: Professional[];
  friends: Friendship[];
  receipts: VisitReceipt[];
  conversations: ConversationPreview[];
  allProfessionals: Professional[];
  stats: {
    friendsCount: number;
    recommendationsGiven: number;
    recommendationsReceived: number;
  } | null;
}) {
  const t = useTranslations();
  const [tab, setTab] = useState<Tab>("overview");

  const tabs: { id: Tab; label: string }[] = [
    { id: "overview", label: t.profile.tabOverview },
    { id: "reviews", label: t.profile.tabReviews },
    { id: "friends", label: t.profile.tabFriends },
    { id: "receipts", label: t.profile.tabReceipts },
    { id: "messages", label: t.profile.tabMessages },
    { id: "saved", label: t.profile.tabSaved },
  ];

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <div className="card mb-6 text-center animate-fade-in">
        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-trust-300 via-warm-200 to-calm-300 text-2xl font-bold text-trust-800 shadow-glow">
          {user?.avatarChar || "?"}
        </div>
        <h1 className="mb-1 text-2xl font-bold text-trust-900">
          {t.profile.greeting}, {user?.fullName || t.profile.guest}! 👋
        </h1>
        <p className="text-trust-500">{user?.email || t.profile.welcome}</p>

        {user && (
          <div className="mt-6 grid grid-cols-3 gap-4 border-t border-trust-100 pt-6">
            <div>
              <div className="text-xl font-bold text-calm-600">{stats?.friendsCount ?? 0}</div>
              <div className="text-xs text-trust-500">{t.profile.friends}</div>
            </div>
            <div>
              <div className="text-xl font-bold text-trust-600">
                {stats?.recommendationsGiven ?? 0}
              </div>
              <div className="text-xs text-trust-500">{t.profile.givenLabel}</div>
            </div>
            <div>
              <div className="text-xl font-bold text-warm-500">
                {stats?.recommendationsReceived ?? 0}
              </div>
              <div className="text-xs text-trust-500">{t.profile.receivedLabel}</div>
            </div>
          </div>
        )}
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

      {user && (
        <div className="mb-6 flex gap-1 overflow-x-auto pb-1 scrollbar-none">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`shrink-0 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                tab === item.id
                  ? "bg-trust-100 text-trust-800"
                  : "text-trust-600 hover:bg-trust-50"
              }`}
            >
              {item.label}
              {item.id === "messages" &&
                conversations.some((c) => c.unreadCount > 0) && (
                  <span className="ms-1 inline-block h-2 w-2 rounded-full bg-calm-500" />
                )}
            </button>
          ))}
        </div>
      )}

      {tab === "overview" && user && (
        <div className="space-y-4">
          <Link href="/search" className="btn-primary block w-full text-center">
            {t.profile.addRecommendation}
          </Link>
          <Link href="/friends" className="btn-ghost block w-full text-center">
            {t.profile.manageFriends}
          </Link>
          {user.role === "professional" && (
            <Link href="/pro/dashboard" className="btn-ghost block w-full text-center">
              {t.profile.proDashboardLink}
            </Link>
          )}
        </div>
      )}

      {tab === "reviews" && (
        <div className="space-y-6">
          {myRecommendations.length === 0 ? (
            <p className="text-sm text-trust-500">{t.profile.noReviews}</p>
          ) : (
            myRecommendations.map((rec) => (
              <RecommendationCard key={rec.id} recommendation={rec} />
            ))
          )}
        </div>
      )}

      {tab === "friends" && (
        <div className="space-y-4">
          <Link href="/friends" className="text-sm text-calm-600 hover:underline">
            {t.profile.manageFriends} →
          </Link>
          {friends.length === 0 ? (
            <p className="text-sm text-trust-500">{t.profile.noFriends}</p>
          ) : (
            friends.map((f) => (
              <div key={f.id} className="card flex items-center gap-3 !p-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-trust-100 font-semibold text-trust-700">
                  {f.friend?.avatarChar}
                </span>
                <span className="font-medium text-trust-800">{f.friend?.fullName}</span>
              </div>
            ))
          )}
        </div>
      )}

      {tab === "receipts" && user && (
        <div>
          <VisitReceiptForm professionals={allProfessionals} />
          {receipts.length === 0 ? (
            <p className="text-sm text-trust-500">{t.profile.noReceipts}</p>
          ) : (
            <div className="space-y-3">
              {receipts.map((r) => (
                <div key={r.id} className="card !p-4">
                  <p className="font-semibold text-trust-900">{r.professionalName}</p>
                  <p className="text-xs text-trust-500">{r.professionalField}</p>
                  {r.title && <p className="mt-1 text-sm text-trust-700">{r.title}</p>}
                  <div className="mt-2 flex flex-wrap gap-3 text-xs text-trust-500">
                    {r.amount != null && (
                      <span>
                        {r.amount} {r.currency}
                      </span>
                    )}
                    {r.visitDate && (
                      <span>{new Date(r.visitDate).toLocaleDateString()}</span>
                    )}
                  </div>
                  {r.notes && (
                    <p className="mt-2 text-sm text-trust-600 whitespace-pre-wrap">{r.notes}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "messages" && (
        <div className="space-y-3">
          {conversations.length === 0 ? (
            <p className="text-sm text-trust-500">{t.profile.noMessages}</p>
          ) : (
            conversations.map((c) => (
              <Link
                key={c.id}
                href={`/professional/${c.professionalId}`}
                className="card block !p-4 hover:border-calm-300"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-trust-900">
                      {c.professionalName}
                      {c.unreadCount > 0 && (
                        <span className="ms-2 rounded-full bg-calm-100 px-2 py-0.5 text-xs text-calm-800">
                          {c.unreadCount}
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-trust-500">{c.professionalField}</p>
                    <p className="mt-2 line-clamp-2 text-sm text-trust-700">{c.lastMessage}</p>
                  </div>
                  <span className="text-xs text-trust-400">
                    {new Date(c.lastMessageAt).toLocaleDateString()}
                  </span>
                </div>
              </Link>
            ))
          )}
        </div>
      )}

      {tab === "saved" && (
        <div>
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
    </div>
  );
}
