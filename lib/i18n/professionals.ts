import type { Locale } from "./types";
import type { Professional } from "@/lib/types";
import { localizeLocation } from "./locations";

type ProfessionalContent = Pick<Professional, "name" | "field" | "description" | "tags">;

/** Keyed by name as stored in the database */
const professionalTranslations: Record<
  string,
  Partial<Record<Locale, ProfessionalContent>>
> = {
  "ד״ר שרה כהן": {
    en: {
      name: "Dr. Sarah Cohen",
      field: "Psychiatrist",
      description:
        "Specialist in anxiety and depression treatment, warm and empathetic approach.",
      tags: ["Anxiety", "Depression", "CBT"],
    },
    ar: {
      name: "د. سارة كوهين",
      field: "طبيبة نفسية",
      description: "متخصصة في علاج القلق والاكتئاب، نهج دافئ ومتعاطف.",
      tags: ["قلق", "اكتئاب", "CBT"],
    },
  },
  "יוסי לוי": {
    en: {
      name: "Yossi Levi",
      field: "Plumber",
      description: "Precise work, fair prices, high availability.",
      tags: ["Urgent", "Recommended", "Reliable"],
    },
    ar: {
      name: "يوسي ليفي",
      field: "سباك",
      description: "عمل دقيق، أسعار عادلة، توفر عالٍ.",
      tags: ["عاجل", "موصى به", "موثوق"],
    },
  },
  "ד״ר מיכל אברהם": {
    en: {
      name: "Dr. Michal Abraham",
      field: "Family doctor",
      description: "Attentive, patient, and explains everything simply.",
      tags: ["Family", "Children", "Professional"],
    },
    ar: {
      name: "د. ميخال أبراهام",
      field: "طبيبة عائلية",
      description: "منصتة، صبورة، وتشرح كل شيء ببساطة.",
      tags: ["عائلة", "أطفال", "محترفة"],
    },
  },
  "אבי שמש": {
    en: {
      name: "Avi Shemesh",
      field: "Handyman",
      description: "Small and large renovations, clean and organized work.",
      tags: ["Renovations", "Clean", "Precise"],
    },
    ar: {
      name: "أفي شمش",
      field: "مقاول تجديدات",
      description: "تجديدات صغيرة وكبيرة، عمل نظيف ومنظم.",
      tags: ["تجديدات", "نظيف", "دقيق"],
    },
  },
  "עו״ד רונית ברק": {
    en: {
      name: "Adv. Ronit Barak",
      field: "Lawyer",
      description: "Specializes in labor and real estate law, professional and caring representation.",
      tags: ["Labor", "Real estate", "Expert"],
    },
    ar: {
      name: "المحامية رونيت باراك",
      field: "محامية",
      description: "متخصصة في قانون العمل والعقارات، تمثيل مهني ومهتم.",
      tags: ["عمل", "عقارات", "خبيرة"],
    },
  },
  "ד״ר אלון פרץ": {
    en: {
      name: "Dr. Alon Peretz",
      field: "Clinical psychologist",
      description: "Cognitive-behavioral therapy for children and adults.",
      tags: ["CBT", "Children", "Anxiety"],
    },
    ar: {
      name: "د. ألون بيرتس",
      field: "أخصائي نفسي سريري",
      description: "علاج معرفي سلوكي للأطفال والبالغين.",
      tags: ["CBT", "أطفال", "قلق"],
    },
  },
  "מאיה גולן": {
    en: {
      name: "Maya Golan",
      field: "Cosmetician",
      description: "Advanced facial treatments, gentle and professional approach.",
      tags: ["Facial", "Anti-aging", "Recommended"],
    },
    ar: {
      name: "مايا جولان",
      field: "أخصائية تجميل",
      description: "علاجات وجه متقدمة، نهج لطيف ومهني.",
      tags: ["وجه", "مضاد للشيخوخة", "موصى بها"],
    },
  },
  "רועי דהן": {
    en: {
      name: "Roi Dahan",
      field: "Electrician",
      description: "Home and business electrical work, available on weekends too.",
      tags: ["Urgent", "Licensed", "Reliable"],
    },
    ar: {
      name: "روئي داهان",
      field: "كهربائي",
      description: "أعمال كهربائية للمنزل والأعمال، متاح في عطلة نهاية الأسبوع أيضاً.",
      tags: ["عاجل", "مرخص", "موثوق"],
    },
  },
  "נעמה שלו": {
    en: {
      name: "Naama Shalev",
      field: "English teacher",
      description: "Bagrut prep and everyday conversation, patient and warm.",
      tags: ["Bagrut", "Conversation", "Recommended"],
    },
    ar: {
      name: "نعمة شاليف",
      field: "معلمة إنجليزية",
      description: "تحضير للبجروت ومحادثة يومية، صبورة ودافئة.",
      tags: ["بجروت", "محادثة", "موصى بها"],
    },
  },
  "גיל אשכנזי": {
    en: {
      name: "Gil Ashkenazi",
      field: "Computer technician",
      description: "Computer repair, installations and networks — home service.",
      tags: ["Repair", "Networks", "Fast"],
    },
    ar: {
      name: "غيل أشكنازي",
      field: "فني حاسوب",
      description: "إصلاح حواسيب، تثبيت وشبكات — خدمة حتى المنزل.",
      tags: ["إصلاح", "شبكات", "سريع"],
    },
  },
  "Dr. James Miller": {
    he: {
      name: "ד״ר ג'יימס מילר",
      field: "קרדיולוג",
      description: "מומחה לבריאות הלב, גישה רגועה ויסודית.",
      tags: ["לב", "מניעה", "מומלץ"],
    },
    ar: {
      name: "د. جيمس ميلر",
      field: "أخصائي قلب",
      description: "متخصص في صحة القلب، نهج هادئ وشامل.",
      tags: ["قلب", "وقائي", "موصى به"],
    },
  },
  "Lisa Chen": {
    he: {
      name: "ליסה צ'ן",
      field: "אינסטלטורית",
      description: "תגובה מהירה, מחירים הוגנים ועבודה נקייה.",
      tags: ["דחוף", "אמינה", "מוסמכת"],
    },
    ar: {
      name: "ليسا تشين",
      field: "سباكة",
      description: "استجابة سريعة، أسعار عادلة وعمل نظيف.",
      tags: ["عاجل", "موثوقة", "مرخصة"],
    },
  },
};

export function localizeProfessional(
  professional: Professional,
  locale: Locale
): Professional {
  const entry = professionalTranslations[professional.name];
  const translated = entry?.[locale] ?? (locale !== "en" ? entry?.en : undefined);

  if (!translated) {
    return {
      ...professional,
      location: localizeLocation(professional.location, locale),
    };
  }

  return {
    ...professional,
    ...translated,
    location: localizeLocation(professional.location, locale),
  };
}

export function localizeProfessionals(
  professionals: Professional[],
  locale: Locale
): Professional[] {
  return professionals.map((p) => localizeProfessional(p, locale));
}
