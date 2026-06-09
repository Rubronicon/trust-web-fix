import type { Locale } from "./types";
import type { Recommendation } from "@/lib/types";
import { localizeProfessional } from "./professionals";

/** Keyed by friendName|professionalHebrewName */
const commentTranslations: Record<
  string,
  Partial<Record<Exclude<Locale, "he">, string>>
> = {
  "נועה כהן|ד״ר שרה כהן": {
    en: "I came to Dr. Cohen after a difficult period. She listened patiently and helped me find my way. Highly recommend! 💜",
    ar: "ذهبت إلى د. كوهين بعد فترة صعبة. استمعت لي بصبر وساعدتني في إيجاد طريقي. أنصح بشدة! 💜",
  },
  "דני לוי|יוסי לוי": {
    en: "Yossi arrived within an hour when we had an urgent leak. Excellent work, fair price. Saved his number!",
    ar: "وصل يوسي خلال ساعة عندما كان لدينا تسرب عاجل. عمل ممتاز، سعر عادل. حفظت رقمه!",
  },
  "מיכל אברהם|ד״ר מיכל אברהם": {
    en: "Dr. Abraham is the best doctor I've ever had. Professional, warm, and always available for questions.",
    ar: "د. أبراهام هي أفضل طبيبة كان لدي. محترفة، دافئة، ودائماً متاحة للأسئلة.",
  },
  "עמית שמש|אבי שמש": {
    en: "Avi renovated our kitchen — amazing result! On time, clean, and attentive to small details.",
    ar: "أفي جدد مطبخنا — نتيجة مذهلة! في الوقت المحدد، نظيف، ومنتبه للتفاصيل الصغيرة.",
  },
  "ליאור ברק|עו״ד רונית ברק": {
    en: "Ronit guided us through buying our apartment. Professional, honest, and saved us from several contract traps.",
    ar: "رونيت رافقتنا في شراء شقتنا. محترفة، صادقة، وأنقذتنا من عدة فخاخ في العقد.",
  },
};

function commentKey(friendName: string, professionalHebrewName: string): string {
  return `${friendName}|${professionalHebrewName}`;
}

export function localizeRecommendation(
  recommendation: Recommendation,
  locale: Locale,
  professionalHebrewName: string
): Recommendation {
  if (locale === "he") return recommendation;

  const key = commentKey(recommendation.friendName, professionalHebrewName);
  const entry = commentTranslations[key];
  const translatedComment =
    entry?.[locale as Exclude<Locale, "he">] ?? entry?.en;

  return {
    ...recommendation,
    comment: translatedComment ?? recommendation.comment,
    professional: localizeProfessional(recommendation.professional, locale),
  };
}
