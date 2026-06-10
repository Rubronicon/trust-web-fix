import ProfilePageContent from "@/components/ProfilePageContent";
import { getCurrentUser, getRecommendations, getSavedProfessionals, getUserStats } from "@/lib/data";
import type { Professional } from "@/lib/types";
import { safeLoad } from "@/lib/safe-data";
import type { Recommendation } from "@/lib/types";

export default async function ProfilePage() {
  const user = await safeLoad("ProfilePage getCurrentUser", getCurrentUser, null);
  const recommendations = await safeLoad(
    "ProfilePage getRecommendations",
    getRecommendations,
    [] as Recommendation[]
  );
  const myRecommendations = user
    ? recommendations.filter((r) => r.friendName === user.fullName).slice(0, 2)
    : recommendations.slice(0, 2);
  const stats = user
    ? await safeLoad("ProfilePage getUserStats", () => getUserStats(user.id), null)
    : null;
  const savedProfessionals = user
    ? await safeLoad(
        "ProfilePage getSavedProfessionals",
        getSavedProfessionals,
        [] as Professional[]
      )
    : [];

  return (
    <ProfilePageContent
      user={user}
      myRecommendations={myRecommendations}
      savedProfessionals={savedProfessionals}
      stats={stats}
    />
  );
}
