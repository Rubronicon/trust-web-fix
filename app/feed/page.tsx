import FeedPageContent from "@/components/FeedPageContent";
import { getRecommendations } from "@/lib/data";

export default async function FeedPage() {
  const recommendations = await getRecommendations();
  return <FeedPageContent recommendations={recommendations} />;
}
