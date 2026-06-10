import ProfilePageContent from "@/components/ProfilePageContent";
import {
  getCurrentUser,
  getFriends,
  getProfessionals,
  getSavedProfessionals,
  getUserConversations,
  getUserRecommendations,
  getUserStats,
  getUserVisitReceipts,
} from "@/lib/data";
import type { Professional } from "@/lib/types";
import { safeLoad } from "@/lib/safe-data";
import type { ConversationPreview, Friendship, Recommendation, VisitReceipt } from "@/lib/types";

export default async function ProfilePage() {
  const user = await safeLoad("ProfilePage getCurrentUser", getCurrentUser, null);
  const myRecommendations = user
    ? await safeLoad(
        "ProfilePage getUserRecommendations",
        () => getUserRecommendations(user.id),
        [] as Recommendation[]
      )
    : [];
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
  const friends = user
    ? await safeLoad("ProfilePage getFriends", () => getFriends(user.id), [] as Friendship[])
    : [];
  const receipts = user
    ? await safeLoad(
        "ProfilePage getUserVisitReceipts",
        () => getUserVisitReceipts(user.id),
        [] as VisitReceipt[]
      )
    : [];
  const conversations = user
    ? await safeLoad(
        "ProfilePage getUserConversations",
        () => getUserConversations(user.id),
        [] as ConversationPreview[]
      )
    : [];
  const allProfessionals = await safeLoad(
    "ProfilePage getProfessionals",
    getProfessionals,
    [] as Professional[]
  );

  return (
    <ProfilePageContent
      user={user}
      myRecommendations={myRecommendations}
      savedProfessionals={savedProfessionals}
      friends={friends}
      receipts={receipts}
      conversations={conversations}
      allProfessionals={allProfessionals}
      stats={stats}
    />
  );
}
