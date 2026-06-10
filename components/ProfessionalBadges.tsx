import type { Professional } from "@/lib/types";

type BadgeLabels = {
  lgbtqFriendly: string;
  wheelchairAccessible: string;
  womenOwned: string;
};

export default function ProfessionalBadges({
  professional,
  labels,
  className = "",
}: {
  professional: Pick<
    Professional,
    "lgbtqFriendly" | "wheelchairAccessible" | "womenOwned"
  >;
  labels: BadgeLabels;
  className?: string;
}) {
  const badges: { key: string; label: string; className: string }[] = [];

  if (professional.lgbtqFriendly) {
    badges.push({
      key: "lgbtq",
      label: labels.lgbtqFriendly,
      className: "bg-gradient-to-r from-trust-100 to-calm-100 text-trust-800",
    });
  }
  if (professional.wheelchairAccessible) {
    badges.push({
      key: "wheelchair",
      label: labels.wheelchairAccessible,
      className: "bg-sage-50 text-sage-800",
    });
  }
  if (professional.womenOwned) {
    badges.push({
      key: "women",
      label: labels.womenOwned,
      className: "bg-calm-50 text-calm-800",
    });
  }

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
