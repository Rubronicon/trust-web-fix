import type { Locale } from "./types";

export type ProfessionalI18nBlock = {
  name: string;
  field: string;
  description: string;
  tags: string[];
  address?: string;
};

export type ProfessionalI18n = Partial<Record<Locale, ProfessionalI18nBlock>>;

/** Fallback catalog keyed by canonical (DB) name */
export const PROFESSIONAL_CATALOG: Record<string, ProfessionalI18n> = {
  "ד״ר שרה כהן": {
    he: {
      name: "ד״ר שרה כהן",
      field: "פסיכיאטרית",
      description: "מומחית בטיפול בחרדה ודיכאון, גישה חמה ואמפתית.",
      tags: ["חרדה", "דיכאון", "CBT"],
      address: "רחוב דיזנגוף 120, תל אביב",
    },
    en: {
      name: "Dr. Sarah Cohen",
      field: "Psychiatrist",
      description:
        "Specialist in anxiety and depression treatment, warm and empathetic approach.",
      tags: ["Anxiety", "Depression", "CBT"],
      address: "120 Dizengoff St, Tel Aviv",
    },
    ru: {
      name: "Др. Сара Коэн",
      field: "Психиатр",
      description: "Специалист по лечению тревоги и депрессии, тёплый и эмпатичный подход.",
      tags: ["Тревога", "Депрессия", "КПТ"],
      address: "ул. Дизенгоф, 120, Тель-Авив",
    },
    fr: {
      name: "Dr Sarah Cohen",
      field: "Psychiatre",
      description: "Spécialiste du traitement de l'anxiété et de la dépression.",
      tags: ["Anxiété", "Dépression", "TCC"],
      address: "120 rue Dizengoff, Tel Aviv",
    },
    ar: {
      name: "د. سارة كوهين",
      field: "طبيبة نفسية",
      description: "متخصصة في علاج القلق والاكتئاب، نهج دافئ ومتعاطف.",
      tags: ["قلق", "اكتئاب", "CBT"],
      address: "شارع ديزنغوف 120، تل أبيب",
    },
    am: {
      name: "ዶ/ር ሳራ ኮሄን",
      field: "ስነ-አእምሮ ሐኪም",
      description: "በጭንቀት እና በድpression ሕክምና ላይ ልዩ ባለሙያ።",
      tags: ["ጭንቀት", "ድpression", "CBT"],
      address: "ዲዘንጎፍ መንገድ 120፣ ቴል አቪቭ",
    },
    es: {
      name: "Dra. Sarah Cohen",
      field: "Psiquiatra",
      description: "Especialista en ansiedad y depresión, enfoque cálido y empático.",
      tags: ["Ansiedad", "Depresión", "TCC"],
      address: "Calle Dizengoff 120, Tel Aviv",
    },
  },
  "יוסי לוי": {
    he: { name: "יוסי לוי", field: "אינסטלטור", description: "עבודה מדויקת, מחירים הוגנים, זמינות גבוהה.", tags: ["דחוף", "מומלץ", "אמין"] },
    en: { name: "Yossi Levi", field: "Plumber", description: "Precise work, fair prices, high availability.", tags: ["Urgent", "Recommended", "Reliable"] },
    ru: { name: "Йоси Леви", field: "Сантехник", description: "Точная работа, честные цены, высокая доступность.", tags: ["Срочно", "Рекомендуем", "Надёжный"] },
    fr: { name: "Yossi Levi", field: "Plombier", description: "Travail précis, prix équitables, grande disponibilité.", tags: ["Urgent", "Recommandé", "Fiable"] },
    ar: { name: "يوسي ليفي", field: "سباك", description: "عمل دقيق، أسعار عادلة، توفر عالٍ.", tags: ["عاجل", "موصى به", "موثوق"] },
    am: { name: "ዮሲ ሊቪ", field: "ቧንቧ ሰሪ", description: "ትክክለኛ ስራ፣ ፍትሃዊ ዋጋ፣ ከፍተኛ ተገኝነት።", tags: ["አስቸኳይ", "የሚመከር", "አስተማማኝ"] },
    es: { name: "Yossi Levi", field: "Fontanero", description: "Trabajo preciso, precios justos, alta disponibilidad.", tags: ["Urgente", "Recomendado", "Fiable"] },
  },
  "ד״ר מיכל אברהם": {
    he: { name: "ד״ר מיכל אברהם", field: "רופאת משפחה", description: "מקשיבה, סבלנית, ומסבירה הכל בפשטות.", tags: ["משפחה", "ילדים", "מקצועית"], address: "רחוב סוקולוב 45, הרצליה" },
    en: { name: "Dr. Michal Abraham", field: "Family doctor", description: "Attentive, patient, and explains everything simply.", tags: ["Family", "Children", "Professional"], address: "45 Sokolov St, Herzliya" },
    ru: { name: "Др. Михаль Авраам", field: "Семейный врач", description: "Внимательная, терпеливая, всё объясняет просто.", tags: ["Семья", "Дети", "Профессионал"], address: "ул. Соколов, 45, Герцлия" },
    fr: { name: "Dr Michal Abraham", field: "Médecin de famille", description: "À l'écoute, patiente, explique tout simplement.", tags: ["Famille", "Enfants", "Professionnelle"], address: "45 rue Sokolov, Herzliya" },
    ar: { name: "د. ميخال أبراهام", field: "طبيبة عائلية", description: "منصتة، صبورة، وتشرح كل شيء ببساطة.", tags: ["عائلة", "أطفال", "محترفة"], address: "شارع سوكولوف 45، هرتسليا" },
    am: { name: "ዶ/ር ሚካል አብርሃም", field: "የቤተሰብ ዶክተር", description: "ሰምታ፣ ትዕግስታ ያለች፣ ሁሉን በቀላሉ ታስረዳለች።", tags: ["ቤተሰብ", "ልጆች", "ሙያዊ"], address: "ሶኮሎቭ መንገድ 45፣ ሄርዝሊያ" },
    es: { name: "Dra. Michal Abraham", field: "Médica de familia", description: "Atenta, paciente y explica todo con sencillez.", tags: ["Familia", "Niños", "Profesional"], address: "Calle Sokolov 45, Herzliya" },
  },
  "אבי שמש": {
    he: { name: "אבי שמש", field: "שיפוצניק", description: "שיפוצים קטנים וגדולים, עבודה נקייה ומסודרת.", tags: ["שיפוצים", "נקי", "מדויק"] },
    en: { name: "Avi Shemesh", field: "Handyman", description: "Small and large renovations, clean and organized work.", tags: ["Renovations", "Clean", "Precise"] },
    ru: { name: "Ави Шемеш", field: "Мастер на все руки", description: "Мелкий и крупный ремонт, чистая и аккуратная работа.", tags: ["Ремонт", "Чисто", "Точно"] },
    fr: { name: "Avi Shemesh", field: "Artisan", description: "Petites et grandes rénovations, travail propre et soigné.", tags: ["Rénovation", "Propre", "Précis"] },
    ar: { name: "أفي شمش", field: "مقاول تجديدات", description: "تجديدات صغيرة وكبيرة، عمل نظيف ومنظم.", tags: ["تجديدات", "نظيف", "دقيق"] },
    am: { name: "አቪ ሸሜሽ", field: "ጥገና ሰሪ", description: "ትናንሽ እና ትልቅ እድሳት፣ ንጹህ ስራ።", tags: ["እድሳት", "ንጹህ", "ትክክለኛ"] },
    es: { name: "Avi Shemesh", field: "Manitas", description: "Reformas pequeñas y grandes, trabajo limpio y ordenado.", tags: ["Reformas", "Limpio", "Preciso"] },
  },
  "עו״ד רונית ברק": {
    he: { name: "עו״ד רונית ברק", field: "עורכת דין", description: "מתמחה בדיני עבודה ונדל״ן, ייצוג מקצועי ואכפתי.", tags: ["עבודה", "נדל״ן", "מומחית"], address: "רחוב רוטשילד 22, תל אביב" },
    en: { name: "Adv. Ronit Barak", field: "Lawyer", description: "Specializes in labor and real estate law, professional and caring representation.", tags: ["Labor", "Real estate", "Expert"], address: "22 Rothschild Blvd, Tel Aviv" },
    ru: { name: "Адв. Ронит Барак", field: "Адвокат", description: "Специализация: трудовое и недвижимое право.", tags: ["Труд", "Недвижимость", "Эксперт"], address: "бул. Ротшильд, 22, Тель-Авив" },
    fr: { name: "Me Ronit Barak", field: "Avocate", description: "Droit du travail et immobilier, représentation professionnelle.", tags: ["Travail", "Immobilier", "Experte"], address: "22 bd Rothschild, Tel Aviv" },
    ar: { name: "المحامية رونيت باراك", field: "محامية", description: "متخصصة في قانون العمل والعقارات.", tags: ["عمل", "عقارات", "خبيرة"], address: "شارع روتشيلد 22، تل أبيب" },
    am: { name: "አቶ ሮኒት ባራክ", field: "ጠበቃ", description: "በስራ እና በንግድ ንብረት ሕግ ላይ ልዩ ባለሙያ።", tags: ["ስራ", "ንግድ ንብረት", "ባለሙያ"], address: "ሮትሺልድ መንገድ 22፣ ቴል አቪቭ" },
    es: { name: "Abg. Ronit Barak", field: "Abogada", description: "Especialista en derecho laboral e inmobiliario, representación profesional y cercana.", tags: ["Laboral", "Inmobiliario", "Experta"], address: "Bulevar Rothschild 22, Tel Aviv" },
  },
  "ד״ר אלון פרץ": {
    he: { name: "ד״ר אלון פרץ", field: "פסיכולוג קליני", description: "טיפול קוגניטיבי-התנהגותי לילדים ומבוגרים.", tags: ["CBT", "ילדים", "חרדה"] },
    en: { name: "Dr. Alon Peretz", field: "Clinical psychologist", description: "Cognitive-behavioral therapy for children and adults.", tags: ["CBT", "Children", "Anxiety"] },
    ru: { name: "Др. Алон Перец", field: "Клинический психолог", description: "КПТ для детей и взрослых.", tags: ["КПТ", "Дети", "Тревога"] },
    fr: { name: "Dr Alon Peretz", field: "Psychologue clinicien", description: "Thérapie cognitivo-comportementale pour enfants et adultes.", tags: ["TCC", "Enfants", "Anxiété"] },
    ar: { name: "د. ألون بيرتس", field: "أخصائي نفسي سريري", description: "علاج معرفي سلوكي للأطفال والبالغين.", tags: ["CBT", "أطفال", "قلق"] },
    am: { name: "ዶ/ር አሎን ፔሬትስ", field: "ክሊኒካል ሳይኮሎጂስት", description: "ለልጆች እና ለጎልማሶች የእውቀት-ባህሪ ሕክምና።", tags: ["CBT", "ልጆች", "ጭንቀት"] },
    es: { name: "Dr. Alon Peretz", field: "Psicólogo clínico", description: "Terapia cognitivo-conductual para niños y adultos.", tags: ["TCC", "Niños", "Ansiedad"] },
  },
  "מאיה גולן": {
    he: { name: "מאיה גולן", field: "קוסמטיקאית", description: "טיפולי פנים מתקדמים, גישה עדינה ומקצועית.", tags: ["פנים", "אנטי אייג׳ינג", "מומלצת"] },
    en: { name: "Maya Golan", field: "Cosmetician", description: "Advanced facial treatments, gentle and professional approach.", tags: ["Facial", "Anti-aging", "Recommended"] },
    ru: { name: "Майя Голан", field: "Косметолог", description: "Продвинутый уход за лицом, деликатный подход.", tags: ["Лицо", "Антивозрастной", "Рекомендуем"] },
    fr: { name: "Maya Golan", field: "Esthéticienne", description: "Soins du visage avancés, approche douce et professionnelle.", tags: ["Visage", "Anti-âge", "Recommandée"] },
    ar: { name: "مايا جولان", field: "أخصائية تجميل", description: "علاجات وجه متقدمة، نهج لطيف ومهني.", tags: ["وجه", "مضاد للشيخوخة", "موصى بها"] },
    am: { name: "ማያ ጎላን", field: "ኮስሜቲሽያን", description: "የላቀ የፊት ሕክምና፣ ርኅሩኅ እና ሙያዊ አቀራረብ።", tags: ["ፊት", "መቆየት", "የሚመከር"] },
    es: { name: "Maya Golan", field: "Cosmetóloga", description: "Tratamientos faciales avanzados, enfoque suave y profesional.", tags: ["Facial", "Antiedad", "Recomendada"] },
  },
  "רועי דהן": {
    he: { name: "רועי דהן", field: "חשמלאי", description: "עבודות חשמל לבית ולעסק, זמין גם בסופ״ש.", tags: ["דחוף", "מוסמך", "אמין"] },
    en: { name: "Roi Dahan", field: "Electrician", description: "Home and business electrical work, available on weekends too.", tags: ["Urgent", "Licensed", "Reliable"] },
    ru: { name: "Рои Дахан", field: "Электрик", description: "Электромонтаж для дома и бизнеса, работает в выходные.", tags: ["Срочно", "Лицензия", "Надёжный"] },
    fr: { name: "Roi Dahan", field: "Électricien", description: "Travaux électriques résidentiels et commerciaux.", tags: ["Urgent", "Agréé", "Fiable"] },
    ar: { name: "روئي داهان", field: "كهربائي", description: "أعمال كهربائية للمنزل والأعمال.", tags: ["عاجل", "مرخص", "موثوق"] },
    am: { name: "ሮይ ዳሃን", field: "ኤሌክትሪሻን", description: "ለቤት እና ለንግድ የኤሌክትሪክ ስራ።", tags: ["አስቸኳይ", "የተፈቀደ", "አስተማማኝ"] },
    es: { name: "Roi Dahan", field: "Electricista", description: "Trabajos eléctricos en hogar y negocio, disponible también los fines de semana.", tags: ["Urgente", "Certificado", "Fiable"] },
  },
  "נעמה שלו": {
    he: { name: "נעמה שלו", field: "מורה לאנגלית", description: "הכנה לבגרות ושיחה יומיומית, סבלנות וחום.", tags: ["בגרות", "שיחה", "מומלצת"] },
    en: { name: "Naama Shalev", field: "English teacher", description: "Bagrut prep and everyday conversation, patient and warm.", tags: ["Bagrut", "Conversation", "Recommended"] },
    ru: { name: "Наама Шалев", field: "Учитель английского", description: "Подготовка к багруту и разговорная практика.", tags: ["Багрут", "Разговор", "Рекомендуем"] },
    fr: { name: "Naama Shalev", field: "Professeure d'anglais", description: "Préparation au bagrut et conversation quotidienne.", tags: ["Bagrut", "Conversation", "Recommandée"] },
    ar: { name: "نعمة شاليف", field: "معلمة إنجليزية", description: "تحضير للبجروت ومحادثة يومية.", tags: ["بجروت", "محادثة", "موصى بها"] },
    am: { name: "ናአማ ሻሌቭ", field: "የእንግሊዝኛ መምህር", description: "የባግሩት ዝግጅት እና ዕለታዊ ውይይት።", tags: ["ባግሩት", "ውይይት", "የሚመከር"] },
    es: { name: "Naama Shalev", field: "Profesora de inglés", description: "Preparación para el bagrut y conversación cotidiana, paciente y cercana.", tags: ["Bagrut", "Conversación", "Recomendada"] },
  },
  "גיל אשכנזי": {
    he: { name: "גיל אשכנזי", field: "טכנאי מחשבים", description: "תיקון מחשבים, התקנות ורשתות — שירות עד הבית.", tags: ["תיקון", "רשתות", "מהיר"] },
    en: { name: "Gil Ashkenazi", field: "Computer technician", description: "Computer repair, installations and networks — home service.", tags: ["Repair", "Networks", "Fast"] },
    ru: { name: "Гил Ашенази", field: "Компьютерный техник", description: "Ремонт ПК, установка и сети — выезд на дом.", tags: ["Ремонт", "Сети", "Быстро"] },
    fr: { name: "Gil Ashkenazi", field: "Technicien informatique", description: "Réparation, installation et réseaux — service à domicile.", tags: ["Réparation", "Réseaux", "Rapide"] },
    ar: { name: "غيل أشكنازي", field: "فني حاسوب", description: "إصلاح حواسيب، تثبيت وشبكات — خدمة حتى المنزل.", tags: ["إصلاح", "شبكات", "سريع"] },
    am: { name: "ጊል አሽከናዚ", field: "ኮምፒዩተር ቴክኒሻን", description: "የኮምፒዩተር ጥገና፣ ጭነት እና ኔትወርክ።", tags: ["ጥገና", "ኔትወርክ", "ፈጣን"] },
    es: { name: "Gil Ashkenazi", field: "Técnico informático", description: "Reparación de ordenadores, instalaciones y redes — servicio a domicilio.", tags: ["Reparación", "Redes", "Rápido"] },
  },
  "Dr. James Miller": {
    en: { name: "Dr. James Miller", field: "Cardiologist", description: "Heart health specialist with a calm, thorough approach.", tags: ["Heart", "Preventive", "Recommended"] },
    he: { name: "ד״ר ג'יימס מילר", field: "קרדיולוג", description: "מומחה לבריאות הלב, גישה רגועה ויסודית.", tags: ["לב", "מניעה", "מומלץ"] },
    ru: { name: "Др. Джеймс Миллер", field: "Кардиолог", description: "Специалист по здоровью сердца.", tags: ["Сердце", "Профилактика", "Рекомендуем"] },
    fr: { name: "Dr James Miller", field: "Cardiologue", description: "Spécialiste de la santé cardiaque.", tags: ["Cœur", "Prévention", "Recommandé"] },
    ar: { name: "د. جيمس ميلر", field: "أخصائي قلب", description: "متخصص في صحة القلب.", tags: ["قلب", "وقائي", "موصى به"] },
    am: { name: "ዶ/ር ጄምስ ሚለር", field: "የልብ ሐኪም", description: "የልብ ጤና ልዩ ባለሙያ።", tags: ["ልብ", "መከላከል", "የሚመከር"] },
    es: { name: "Dr. James Miller", field: "Cardiólogo", description: "Especialista en salud cardíaca con un enfoque tranquilo y minucioso.", tags: ["Corazón", "Preventivo", "Recomendado"] },
  },
  "Lisa Chen": {
    en: { name: "Lisa Chen", field: "Plumber", description: "Fast response, fair pricing, and spotless work.", tags: ["Urgent", "Reliable", "Licensed"] },
    he: { name: "ליסה צ'ן", field: "אינסטלטורית", description: "תגובה מהירה, מחירים הוגנים ועבודה נקייה.", tags: ["דחוף", "אמינה", "מוסמכת"] },
    ru: { name: "Лиза Чен", field: "Сантехник", description: "Быстрый отклик, честные цены, чистая работа.", tags: ["Срочно", "Надёжная", "Лицензия"] },
    fr: { name: "Lisa Chen", field: "Plombière", description: "Réponse rapide, prix équitables, travail impeccable.", tags: ["Urgent", "Fiable", "Agréée"] },
    ar: { name: "ليسا تشين", field: "سباكة", description: "استجابة سريعة، أسعار عادلة وعمل نظيف.", tags: ["عاجل", "موثوقة", "مرخصة"] },
    am: { name: "ሊሳ ቼን", field: "ቧንቧ ሰሪ", description: "ፈጣን ምላሽ፣ ፍትሃዊ ዋጋ፣ ንጹህ ስራ።", tags: ["አስቸኳይ", "አስተማማኝ", "የተፈቀደ"] },
    es: { name: "Lisa Chen", field: "Fontanera", description: "Respuesta rápida, precios justos y trabajo impecable.", tags: ["Urgente", "Fiable", "Certificada"] },
  },
};

export function catalogTranslationsFor(name: string): ProfessionalI18n | undefined {
  return PROFESSIONAL_CATALOG[name];
}

export function buildTranslationsFromPrimary(
  name: string,
  field: string,
  description: string,
  tags: string[]
): ProfessionalI18n {
  const catalog = PROFESSIONAL_CATALOG[name];
  if (catalog) return { ...catalog };

  const he: ProfessionalI18nBlock = { name, field, description, tags };
  return {
    he,
    en: { name, field, description, tags },
  };
}

/** Full catalog translations for seeding — always prefers the curated 7-locale catalog. */
export function seedTranslationsFor(
  name: string,
  field: string,
  description: string,
  tags: string[]
): ProfessionalI18n {
  return buildTranslationsFromPrimary(name, field, description, tags);
}
