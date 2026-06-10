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
  scoreQuality?: number | null;
  scorePunctuality?: number | null;
  scoreValue?: number | null;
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
  options?: {
    isFriend?: boolean;
    sharedProfessional?: Professional;
    friendRecommendationCount?: number;
  }
): Recommendation {
  const hebrewProName = row.professional.name;
  const professional =
    options?.sharedProfessional ?? mapProfessional(row.professional);

  const scores =
    row.scoreQuality || row.scorePunctuality || row.scoreValue
      ? {
          quality: row.scoreQuality ?? undefined,
          punctuality: row.scorePunctuality ?? undefined,
          value: row.scoreValue ?? undefined,
        }
      : undefined;

  const recommendation: Recommendation = {
    id: row.id,
    userId: row.userId,
    friendName: row.user.fullName,
    friendAvatar: row.user.avatarChar,
    professional: {
      ...professional,
      friendRecommendationCount: options?.friendRecommendationCount,
    },
    comment: row.comment,
    date: formatRelativeDate(row.createdAt, t),
    likes: row.likes,
    isFriend: options?.isFriend,
    scores,
  };

  const localized = localizeRecommendation(recommendation, locale, hebrewProName);
  return {
    ...localized,
    professional: {
      ...toPublicProfessional(localized.professional),
      friendRecommendationCount: options?.friendRecommendationCount,
      imageUrl: professional.imageUrl,
    },
  };
}
