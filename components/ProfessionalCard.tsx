import type { Professional } from "@/lib/types";

export default function ProfessionalCard({
  professional,
}: {
  professional: Professional;
}) {
  return (
    <div className="card">
      <div className="mb-3 flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-trust-800">{professional.name}</h3>
          <p className="text-sm text-trust-500">
            {professional.field} · {professional.location}
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-lg bg-trust-50 px-2 py-1">
          <span className="text-sm font-semibold text-trust-700">
            {professional.rating}
          </span>
          <span className="text-trust-400">★</span>
        </div>
      </div>

      <p className="mb-3 text-sm leading-relaxed text-trust-600">
        {professional.description}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {professional.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-trust-100 px-2.5 py-0.5 text-xs text-trust-600"
          >
            {tag}
          </span>
        ))}
      </div>

      <p className="mt-3 text-xs text-trust-400">
        {professional.reviewCount} המלצות מחברים
      </p>
    </div>
  );
}
