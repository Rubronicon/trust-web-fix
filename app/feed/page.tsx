import RecommendationCard from "@/components/RecommendationCard";
import { getRecommendations } from "@/lib/data";

export default async function FeedPage() {
  const recommendations = await getRecommendations();

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <div className="mb-8 animate-fade-in">
        <h1 className="mb-2 text-2xl font-bold text-trust-900">פיד ההמלצות</h1>
        <p className="text-trust-600">
          המלצות על אנשי מקצוע מהחברים שלכם
        </p>
      </div>

      <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
        {["הכל", "בריאות", "בית", "משפט", "חינוך"].map((filter, i) => (
          <button
            key={filter}
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
              i === 0
                ? "bg-gradient-to-l from-trust-600 to-trust-700 text-white shadow-soft"
                : "border border-trust-200 bg-white text-trust-600 hover:border-calm-300 hover:bg-calm-50"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="space-y-6 stagger-children">
        {recommendations.map((rec) => (
          <RecommendationCard key={rec.id} recommendation={rec} />
        ))}
      </div>
    </div>
  );
}
