import Hero from "@/components/Hero";
import HomeSections from "@/components/HomeSections";
import { getCategories, getRecommendations } from "@/lib/data";

export default async function HomePage() {
  const [categories, recommendations] = await Promise.all([
    getCategories(),
    getRecommendations(),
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
