import type { RecommendationScores as Scores } from "@/lib/types";

export default function RecommendationScoresDisplay({
  scores,
  labels,
}: {
  scores: Scores;
  labels: { quality: string; punctuality: string; value: string };
}) {
  const items = [
    scores.quality ? { label: labels.quality, value: scores.quality } : null,
    scores.punctuality
      ? { label: labels.punctuality, value: scores.punctuality }
      : null,
    scores.value ? { label: labels.value, value: scores.value } : null,
  ].filter(Boolean) as { label: string; value: number }[];

  if (items.length === 0) return null;

  return (
    <div className="mb-3 flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item.label}
          className="rounded-full bg-trust-50 px-2.5 py-0.5 text-xs text-trust-600"
        >
          {item.label}: {item.value}/5
        </span>
      ))}
    </div>
  );
}
