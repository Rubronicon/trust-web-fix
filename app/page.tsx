import Hero from "@/components/Hero";
import HomeSections from "@/components/HomeSections";
import { getCategories, getRecommendations } from "@/lib/data";
import { safeLoad } from "@/lib/safe-data";
import type { Category, Recommendation } from "@/lib/types";

export default async function HomePage() {
  const [categories, recommendations] = await Promise.all([
    safeLoad("HomePage getCategories", getCategories, [] as Category[]),
    safeLoad("HomePage getRecommendations", getRecommendations, [] as Recommendation[]),
  ]);

  return (
    <>
      <Hero />
      <HomeSections
        categories={categories}
        recommendations={recommendations.slice(0, 3)}
      />
    </>
  );
}
