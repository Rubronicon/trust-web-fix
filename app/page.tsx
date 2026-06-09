import Hero from "@/components/Hero";
import HomeSections from "@/components/HomeSections";
import { getCategories, getRecommendations } from "@/lib/data";
import type { Category, Recommendation } from "@/lib/types";

export default async function HomePage() {
  let categories: Category[] = [];
  let recommendations: Recommendation[] = [];

  try {
    categories = await getCategories();
  } catch (error) {
    console.error("HomePage getCategories failed:", error);
  }

  try {
    recommendations = await getRecommendations();
  } catch (error) {
    console.error("HomePage getRecommendations failed:", error);
  }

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
