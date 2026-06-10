import type { Locale } from "./types";
import type { Recommendation } from "@/lib/types";
import { localizeProfessional } from "./professionals";

/** Keyed by friendName|professionalHebrewName */
const commentTranslations: Record<
  string,
  Partial<Record<Exclude<Locale, "he">, string>>
> = {
  "נועה כהן|ד״ר שרה כהן": {
    en: "I came to Dr. Cohen after a really dark period. She listened without rushing me, without judging — and helped me find my footing again. Recommend her wholeheartedly! 💜",
    ru: "Пришла к доктору Коэн в очень непростое время. Слушала без спешки, не осуждала — и помогла выбраться. Рекомендую от всего сердца! 💜",
    fr: "Je suis allée voir la Dr Cohen dans une période très sombre. Elle a écouté sans me brusquer, sans jugement — et m'a aidée à m'en sortir. Je la recommande de tout cœur !",
    ar: "ذهبت إلى د. كوهين في وقت صعب جداً. استمعت دون تسرع أو إصدار أحكام — وساعدتني على الخروج من تلك الفترة. أنصح بها من كل قلبي!",
    am: "ወደ ዶ/ር ኮሄን ሄድኩ በጣም ጨለማ ወቅት። ሳትቸኩል ሰምቻኝ፣ ሳትፈርድ — እና እንድወጣ ረድቶኛለች። ከልቤ እመክራለሁ! 💜",
    es: "Fui a la Dra. Cohen en un momento muy oscuro. Escuchó sin prisas, sin juzgar — y me ayudó a salir adelante. ¡La recomiendo de todo corazón! 💜",
  },
  "דני לוי|יוסי לוי": {
    en: "Called Yossi when our pipe burst — he was there in under an hour. Fixed it cleanly, fair price. His number is staying in my contacts for good 👍",
    ru: "Позвонил Йоси, когда у нас прорвало трубу — приехал меньше чем за час. Сделал чисто, цена нормальная. Его номер теперь у меня в избранных навсегда 👍",
    fr: "J'ai appelé Yossi quand notre tuyau a éclaté — il était là en moins d'une heure. Travail propre, prix honnête. Son numéro est définitivement dans mes favoris 👍",
    ar: "اتصلت بيوسي حين انفجرت أنابيبنا — وصل في أقل من ساعة. عمل نظيف، سعر مناسب. رقمه باقٍ عندي للأبد 👍",
    am: "ቧንቧ ሲፈነዳ ዮሲን ጠራሁ — ከአንድ ሰዓት ባነሰ ጊዜ ደረሰ። ንጹህ ስራ፣ ፍትሃዊ ዋጋ። ቁጥሩ ለዘላለም ይቆያል 👍",
    es: "Llamé a Yossi cuando reventó una tubería — llegó en menos de una hora. Trabajo limpio, precio justo. Su número se queda en mis favoritos para siempre 👍",
  },
  "מיכל אברהם|ד״ר מיכל אברהם": {
    en: "Honestly the best family doctor I've come across. She doesn't rush you, explains everything in plain words, and actually listens. Doctors like her are hard to find.",
    ru: "Пожалуй, лучший семейный врач из тех, что мне попадались. Не торопит, объясняет всё по-человечески, реально слушает. Такие врачи — редкость.",
    fr: "Franchement la meilleure médecin de famille que j'aie rencontrée. Elle ne vous presse pas, explique tout clairement et écoute vraiment. Des médecins comme elle, c'est rare.",
    ar: "بصراحة أفضل طبيبة عائلية قابلتها. لا تستعجل، تشرح كل شيء بكلمات بسيطة، وتستمع فعلاً. أطباء مثلها نادرون.",
    am: "እስካሁን ካገኘሁት ምርጥ የቤተሰብ ዶክተር። አትቸኩልም፣ ሁሉን በቀጥታ ቃላት ታስረዳለች፣ እና በእርግጥ ትሰማለች። እንደዚህ ያሉ ዶክተሮች ያሌ ናቸው።",
    es: "Honestamente la mejor médica de familia que he encontrado. No te mete prisa, explica todo con palabras claras y de verdad escucha. Médicos así son difíciles de encontrar.",
  },
  "עמית שמש|אבי שמש": {
    en: "Avi did our kitchen — I didn't expect results like this. Came on time, cleaned up after himself, and noticed details we hadn't even mentioned. Seriously impressive.",
    ru: "Ави сделал нам кухню — я не ожидала такого результата. Пришёл вовремя, прибрал за собой, заметил то, о чём мы даже не говорили. Честно, впечатлил.",
    fr: "Avi a refait notre cuisine — je n'attendais pas un tel résultat. Il est venu à l'heure, a tout rangé après lui et a remarqué des détails dont on n'avait même pas parlé. Vraiment impressionnant.",
    ar: "أفي جدد مطبخنا — لم أتوقع نتيجة كهذه. جاء في الوقت المحدد، نظّف بعده، ولاحظ تفاصيل لم نذكرها حتى. بصراحة، أدهشني.",
    am: "አቪ ኩሽናታችንን ሰራ — ይህን ያህል ውጤት አልጠበቅሁም። በሰዓቱ መጣ፣ ካጸዳ በኋላ ሄደ፣ እና ያልናቸውን ዝርዝሮች አስተዋለ። እውነቱን ለመናገር፣ አስደንቆኛል።",
    es: "Avi nos hizo la cocina — no esperaba un resultado así. Llegó puntual, recogió todo al terminar y notó detalles que nosotros ni habíamos mencionado. Sinceramente, impresionante.",
  },
  "ליאור ברק|עו״ד רונית ברק": {
    en: "Ronit guided us through buying our apartment. We would have never spotted those problem clauses ourselves — she found them and sorted everything out. An honest person.",
    ru: "Ронит вела нас при покупке квартиры. Мы бы сами никогда не нашли те проблемные места в договоре — она нашла и всё разрулила. Честный человек.",
    fr: "Ronit nous a accompagnés pour l'achat de notre appartement. On n'aurait jamais trouvé ces clauses problématiques tout seuls — elle les a trouvées et tout a été réglé. Une personne honnête.",
    ar: "رونيت أشرفت على شراء شقتنا. لم كنا لنلاحظ تلك البنود الإشكالية بأنفسنا — وجدتها وأصلحت كل شيء. شخص أمين حقاً.",
    am: "ሮኒት አፓርታማ ስንገዛ መሪነት ሰጠቸን። እኛ ብቻ ያ ችግር ያለው ቃል ፈጽሞ አናገኝም ነበር — አገኘቸው እና ሁሉን ፈታቸው። ታማኝ ሰው።",
    es: "Ronit nos guió en la compra de nuestro piso. Nunca habríamos encontrado esas cláusulas problemáticas solos — las encontró y lo solucionó todo. Una persona honesta de verdad.",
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
