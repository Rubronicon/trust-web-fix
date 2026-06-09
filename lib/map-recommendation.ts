import { formatRelativeDate } from "@/lib/i18n/dates";
import type { TranslationDict } from "@/lib/i18n/get-dictionary";
import { localizeRecommendation } from "@/lib/i18n/recommendation-content";
import type { Locale } from "@/lib/i18n/types";
import { mapProfessional } from "@/lib/map-professional";
import { toPublicProfessional } from "@/lib/public-professional";
import type { Professional, Recommendation } from "@/lib/types";

type RecommendationRow = {
  id: string;
  userId: string;
  comment: string;
  likes: number;
  createdAt: Date | string | number;
  user: {
    fullName: string;
    avatarChar: string;
  };
  professional: Parameters<typeof mapProfessional>[0];
};

export function mapRecommendationRow(
  row: RecommendationRow,
  locale: Locale,
  t: TranslationDict,
  options?: { isFriend?: boolean; sharedProfessional?: Professional }
): Recommendation {
  const hebrewProName = row.professional.name;
  const professional =
    options?.sharedProfessional ?? mapProfessional(row.professional);

  const recommendation: Recommendation = {
    id: row.id,
    userId: row.userId,
    friendName: row.user.fullName,
    friendAvatar: row.user.avatarChar,
    professional,
    comment: row.comment,
    date: formatRelativeDate(row.createdAt, t),
    likes: row.likes,
    isFriend: options?.isFriend,
  };

  const localized = localizeRecommendation(recommendation, locale, hebrewProName);
  return {
    ...localized,
    professional: toPublicProfessional(localized.professional),
  };
}
