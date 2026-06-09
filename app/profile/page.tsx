import ProfilePageContent from "@/components/ProfilePageContent";
import { getCurrentUser, getRecommendations, getUserStats } from "@/lib/data";

export default async function ProfilePage() {
  const user = await getCurrentUser();
  const recommendations = await getRecommendations();
  const myRecommendations = user
    ? recommendations.filter((r) => r.friendName === user.fullName).slice(0, 2)
    : recommendations.slice(0, 2);
  const stats = user ? await getUserStats(user.id) : null;

  return (
    <ProfilePageContent
      user={user}
      myRecommendations={myRecommendations}
      stats={stats}
    />
  );
}
