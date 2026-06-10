import {
  INCLUSION_ATTRIBUTES,
  type InclusionAttributeKey,
} from "@/lib/inclusion-attributes";
import type { Professional } from "@/lib/types";

type BadgeLabels = Record<InclusionAttributeKey, string>;

const BADGE_STYLES: Partial<Record<InclusionAttributeKey, string>> = {
  lgbtqFriendly: "bg-gradient-to-r from-trust-100 to-calm-100 text-trust-800",
  wheelchairAccessible: "bg-sage-50 text-sage-800",
  womenOwned: "bg-calm-50 text-calm-800",
  seniorFriendly: "bg-warm-50 text-warm-800",
  childFriendly: "bg-trust-50 text-trust-800",
  speaksEnglish: "bg-calm-50 text-calm-900",
  ecoFriendly: "bg-sage-50 text-sage-900",
  homeVisits: "bg-trust-50 text-trust-700",
  freeConsultation: "bg-warm-50 text-warm-900",
};

export default function ProfessionalBadges({
  professional,
  labels,
  className = "",
}: {
  professional: Pick<Professional, InclusionAttributeKey>;
  labels: BadgeLabels;
  className?: string;
}) {
  const badges = INCLUSION_ATTRIBUTES.filter((a) => professional[a.key]).map(
    (a) => ({
      key: a.key,
      label: labels[a.key],
      className:
        BADGE_STYLES[a.key] ?? "bg-trust-50 text-trust-700",
    })
  );

  if (badges.length === 0) return null;

  return (
    <div className={`flex flex-wrap gap-1.5 ${className}`}>
      {badges.map((badge) => (
        <span
          key={badge.key}
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${badge.className}`}
        >
          {badge.label}
        </span>
      ))}
    </div>
  );
}
