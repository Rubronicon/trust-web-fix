import FeedPageContent from "@/components/FeedPageContent";
import { getRecommendations } from "@/lib/data";
import { safeLoad } from "@/lib/safe-data";
import type { Recommendation } from "@/lib/types";

export default async function FeedPage() {
  const recommendations = await safeLoad(
    "FeedPage getRecommendations",
    getRecommendations,
    [] as Recommendation[]
  );

  return <FeedPageContent recommendations={recommendations} />;
}
