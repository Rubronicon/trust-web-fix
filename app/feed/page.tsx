import FeedPageContent from "@/components/FeedPageContent";
import { getCurrentUser, getRecommendations } from "@/lib/data";
import { safeLoad } from "@/lib/safe-data";
import type { Recommendation } from "@/lib/types";

export default async function FeedPage() {
  const [recommendations, user] = await Promise.all([
    safeLoad("FeedPage getRecommendations", getRecommendations, [] as Recommendation[]),
    safeLoad("FeedPage getCurrentUser", getCurrentUser, null),
  ]);

  return (
    <FeedPageContent recommendations={recommendations} isLoggedIn={!!user} />
  );
}
