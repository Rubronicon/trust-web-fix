import Link from "next/link";
import RecommendationCard from "@/components/RecommendationCard";
import { getCurrentUser, getRecommendations, getUserStats } from "@/lib/data";

export default async function ProfilePage() {
  const user = await getCurrentUser();
  const recommendations = await getRecommendations();
  const myRecommendations = user
    ? recommendations.filter((r) => r.friendName === user.fullName).slice(0, 2)
    : recommendations.slice(0, 2);
  const stats = user ? await getUserStats(user.id) : null;

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <div className="card mb-8 text-center animate-fade-in">
        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-trust-300 via-warm-200 to-calm-300 text-2xl font-bold text-trust-800 shadow-glow">
          {user?.avatarChar || "?"}
        </div>
        <h1 className="mb-1 text-2xl font-bold text-trust-900">
          שלום, {user?.fullName || "אורח"}! 👋
        </h1>
        <p className="text-trust-500">
          {user?.email || "ברוכים הבאים ל-Trust"}
        </p>

        <div className="mt-6 grid grid-cols-3 gap-4 border-t border-trust-100 pt-6">
          <div className="animate-slide-up">
            <div className="text-xl font-bold text-calm-600">
              {stats?.friendsCount ?? 0}
            </div>
            <div className="text-xs text-trust-500">חברים</div>
          </div>
          <div className="animate-slide-up" style={{ animationDelay: "0.1s" }}>
            <div className="text-xl font-bold text-trust-600">
              {stats?.recommendationsGiven ?? 0}
            </div>
            <div className="text-xs text-trust-500">המלצות שנתתי</div>
          </div>
          <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="text-xl font-bold text-warm-500">
              {stats?.recommendationsReceived ?? 0}
            </div>
            <div className="text-xs text-trust-500">המלצות שקיבלתי</div>
          </div>
        </div>
      </div>

      {!user && (
        <div className="card mb-6 bg-gradient-to-l from-trust-50 to-calm-50 border-calm-200 !p-4">
          <p className="text-sm text-trust-700">
            <Link href="/auth/login" className="font-medium text-calm-600 hover:underline">
              התחברו
            </Link>{" "}
            או{" "}
            <Link href="/auth/signup" className="font-medium text-calm-600 hover:underline">
              הירשמו
            </Link>{" "}
            לחשבון אישי.
          </p>
        </div>
      )}

      <button className="btn-primary mb-8 w-full">
        + הוסיפי המלצה חדשה
      </button>

      <div>
        <h2 className="mb-4 text-lg font-bold text-trust-900">ההמלצות שלי</h2>
        <div className="space-y-6 stagger-children">
          {myRecommendations.map((rec) => (
            <RecommendationCard key={rec.id} recommendation={rec} />
          ))}
        </div>
      </div>
    </div>
  );
}
