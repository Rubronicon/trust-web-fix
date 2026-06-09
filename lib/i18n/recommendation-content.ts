import type { Locale } from "./types";
import type { Recommendation } from "@/lib/types";
import { localizeProfessional } from "./professionals";

/** Keyed by friendName|professionalHebrewName */
const commentTranslations: Record<
  string,
  Partial<Record<Exclude<Locale, "he">, string>>
> = {
  "נועה כהן|ד״ר שרה כהן": {
    en: "I came to Dr. Cohen after a difficult period. She listened patiently and helped me find my way. Highly recommend!",
    ru: "Я обратилась к д-ру Коэн после трудного периода. Она терпеливо выслушала и помогла мне найти выход. Очень рекомендую!",
    fr: "Je suis allée voir le Dr Cohen après une période difficile. Elle m'a écoutée avec patience et m'a aidée à trouver ma voie. Je recommande vivement !",
    ar: "ذهبت إلى د. كوهين بعد فترة صعبة. استمعت لي بصبر وساعدتني في إيجاد طريقي. أنصح بشدة!",
    am: "ከከባድ ጊዜ በኋላ ወደ ዶ/ር ኮሄን ሄድኩ። በትዕግስት አዳድሳኝ እና መንገዴን እንድገኝ ረድተኛለች። በጣም እመክራለሁ!",
    es: "Fui a la Dra. Cohen después de un período difícil. Me escuchó con paciencia y me ayudó a encontrar mi camino. ¡La recomiendo muchísimo!",
  },
  "דני לוי|יוסי לוי": {
    en: "Yossi arrived within an hour when we had an urgent leak. Excellent work, fair price. Saved his number!",
    ru: "Йоси приехал в течение часа, когда у нас была срочная протечка. Отличная работа, честная цена. Сохранил его номер!",
    fr: "Yossi est arrivé en une heure lors d'une fuite urgente. Excellent travail, prix équitable. J'ai gardé son numéro !",
    ar: "وصل يوسي خلال ساعة عندما كان لدينا تسرب عاجل. عمل ممتاز، سعر عادل. حفظت رقمه!",
    am: "አስቸኳይ መፍሰስ ሲኖረን ዮሲ በአንድ ሰዓት ውስጥ ደረሰ። ጥሩ ስራ፣ ፍትሃዊ ዋጋ። ቁጥሩን አስቀምጬዋለሁ!",
    es: "Yossi llegó en una hora cuando tuvimos una fuga urgente. Excelente trabajo, precio justo. ¡Guardé su número!",
  },
  "מיכל אברהם|ד״ר מיכל אברהם": {
    en: "Dr. Abraham is the best doctor I've ever had. Professional, warm, and always available for questions.",
    ru: "Д-р Авраам — лучший врач, который у меня когда-либо был. Профессиональная, тёплая и всегда готова ответить на вопросы.",
    fr: "Le Dr Abraham est le meilleur médecin que j'aie jamais eu. Professionnelle, chaleureuse et toujours disponible pour répondre aux questions.",
    ar: "د. أبراهام هي أفضل طبيبة كان لدي. محترفة، دافئة، ودائماً متاحة للأسئلة.",
    am: "ዶ/ር አብርሃም እስካሁን ያገኘሁት ምርጥ ዶክተር ናቸው። ሙያዊ፣ ሞቅ ያለ እና ለጥያቄዎች ሁልጊዜ ተገኝተዋል።",
    es: "La Dra. Abraham es la mejor médica que he tenido. Profesional, cercana y siempre disponible para preguntas.",
  },
  "עמית שמש|אבי שמש": {
    en: "Avi renovated our kitchen — amazing result! On time, clean, and attentive to small details.",
    ru: "Ави отремонтировал нашу кухню — потрясающий результат! Вовремя, чисто и внимателен к мелочам.",
    fr: "Avi a rénové notre cuisine — résultat incroyable ! À l'heure, propre et attentif aux détails.",
    ar: "أفي جدد مطبخنا — نتيجة مذهلة! في الوقت المحدد، نظيف، ومنتبه للتفاصيل الصغيرة.",
    am: "አቪ የኩሽናታችንን አደሰ — አስደናቂ ውጤት! በሰዓቱ፣ ንጹህ እና ለትንን ዝርዝሮች ትኩረት የሚሰጥ!",
    es: "Avi renovó nuestra cocina — ¡resultado increíble! Puntual, limpio y atento a los pequeños detalles.",
  },
  "ליאור ברק|עו״ד רונית ברק": {
    en: "Ronit guided us through buying our apartment. Professional, honest, and saved us from several contract traps.",
    ru: "Ронит сопровождала нас при покупке квартиры. Профессиональная, честная и уберегла нас от нескольких ловушек в договоре.",
    fr: "Ronit nous a accompagnés pour l'achat de notre appartement. Professionnelle, honnête, et nous a évité plusieurs pièges contractuels.",
    ar: "رونيت رافقتنا في شراء شقتنا. محترفة، صادقة، وأنقذتنا من عدة فخاخ في العقد.",
    am: "ሮኒት አፓርታማችንን በመግዛት ጊዜ መሪነት ሰጠችን። ሙያዊ፣ ታማኝ እና ከብዙ የውል ወጥመዶች አድናችን።",
    es: "Ronit nos guió en la compra de nuestro apartamento. Profesional, honesta y nos salvó de varias trampas en el contrato.",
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
  const translatedComment = entry?.[locale as Exclude<Locale, "he">];

  return {
    ...recommendation,
    comment: translatedComment ?? recommendation.comment,
    professional: localizeProfessional(recommendation.professional, locale),
  };
}
