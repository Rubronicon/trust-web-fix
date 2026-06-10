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
      description: "Работает с тревогой и депрессией. Слушает без спешки, не осуждает — и даёт пространство разобраться в себе.",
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
    ru: { name: "Йоси Леви", field: "Сантехник", description: "Приезжает быстро, даже в срочных случаях. Работает чисто, цены адекватные — без сюрпризов.", tags: ["Срочно", "Надёжный", "Без обмана"] },
    fr: { name: "Yossi Levi", field: "Plombier", description: "Travail précis, prix équitables, grande disponibilité.", tags: ["Urgent", "Recommandé", "Fiable"] },
    ar: { name: "يوسي ليفي", field: "سباك", description: "عمل دقيق، أسعار عادلة، توفر عالٍ.", tags: ["عاجل", "موصى به", "موثوق"] },
    am: { name: "ዮሲ ሊቪ", field: "ቧንቧ ሰሪ", description: "ትክክለኛ ስራ፣ ፍትሃዊ ዋጋ፣ ከፍተኛ ተገኝነት።", tags: ["አስቸኳይ", "የሚመከር", "አስተማማኝ"] },
    es: { name: "Yossi Levi", field: "Fontanero", description: "Trabajo preciso, precios justos, alta disponibilidad.", tags: ["Urgente", "Recomendado", "Fiable"] },
  },
  "ד״ר מיכל אברהם": {
    he: { name: "ד״ר מיכל אברהם", field: "רופאת משפחה", description: "מקשיבה, סבלנית, ומסבירה הכל בפשטות.", tags: ["משפחה", "ילדים", "מקצועית"], address: "רחוב סוקולוב 45, הרצליה" },
    en: { name: "Dr. Michal Abraham", field: "Family doctor", description: "Attentive, patient, and explains everything simply.", tags: ["Family", "Children", "Professional"], address: "45 Sokolov St, Herzliya" },
    ru: { name: "Др. Михаль Авраам", field: "Семейный врач", description: "Не торопит, слушает по-настоящему и объясняет по-человечески — не как в учебнике. Подходит для всей семьи.", tags: ["Семья", "Дети", "Не торопит"], address: "ул. Соколов, 45, Герцлия" },
    fr: { name: "Dr Michal Abraham", field: "Médecin de famille", description: "À l'écoute, patiente, explique tout simplement.", tags: ["Famille", "Enfants", "Professionnelle"], address: "45 rue Sokolov, Herzliya" },
    ar: { name: "د. ميخال أبراهام", field: "طبيبة عائلية", description: "منصتة، صبورة، وتشرح كل شيء ببساطة.", tags: ["عائلة", "أطفال", "محترفة"], address: "شارع سوكولوف 45، هرتسليا" },
    am: { name: "ዶ/ር ሚካል አብርሃም", field: "የቤተሰብ ዶክተር", description: "ሰምታ፣ ትዕግስታ ያለች፣ ሁሉን በቀላሉ ታስረዳለች።", tags: ["ቤተሰብ", "ልጆች", "ሙያዊ"], address: "ሶኮሎቭ መንገድ 45፣ ሄርዝሊያ" },
    es: { name: "Dra. Michal Abraham", field: "Médica de familia", description: "Atenta, paciente y explica todo con sencillez.", tags: ["Familia", "Niños", "Profesional"], address: "Calle Sokolov 45, Herzliya" },
  },
  "אבי שמש": {
    he: { name: "אבי שמש", field: "שיפוצניק", description: "שיפוצים קטנים וגדולים, עבודה נקייה ומסודרת.", tags: ["שיפוצים", "נקי", "מדויק"] },
    en: { name: "Avi Shemesh", field: "Handyman", description: "Small and large renovations, clean and organized work.", tags: ["Renovations", "Clean", "Precise"] },
    ru: { name: "Ави Шемеш", field: "Мастер по ремонту", description: "Берётся за любой ремонт — от мелочёвки до серьёзных работ. Убирает за собой и доделывает то, о чём не просили.", tags: ["Ремонт", "Аккуратно", "В срок"] },
    fr: { name: "Avi Shemesh", field: "Artisan", description: "Petites et grandes rénovations, travail propre et soigné.", tags: ["Rénovation", "Propre", "Précis"] },
    ar: { name: "أفي شمش", field: "مقاول تجديدات", description: "تجديدات صغيرة وكبيرة، عمل نظيف ومنظم.", tags: ["تجديدات", "نظيف", "دقيق"] },
    am: { name: "አቪ ሸሜሽ", field: "ጥገና ሰሪ", description: "ትናንሽ እና ትልቅ እድሳት፣ ንጹህ ስራ።", tags: ["እድሳት", "ንጹህ", "ትክክለኛ"] },
    es: { name: "Avi Shemesh", field: "Manitas", description: "Reformas pequeñas y grandes, trabajo limpio y ordenado.", tags: ["Reformas", "Limpio", "Preciso"] },
  },
  "עו״ד רונית ברק": {
    he: { name: "עו״ד רונית ברק", field: "עורכת דין", description: "מתמחה בדיני עבודה ונדל״ן, ייצוג מקצועי ואכפתי.", tags: ["עבודה", "נדל״ן", "מומחית"], address: "רחוב רוטשילד 22, תל אביב" },
    en: { name: "Adv. Ronit Barak", field: "Lawyer", description: "Specializes in labor and real estate law, professional and caring representation.", tags: ["Labor", "Real estate", "Expert"], address: "22 Rothschild Blvd, Tel Aviv" },
    ru: { name: "Адв. Ронит Барак", field: "Адвокат", description: "Трудовые споры и сделки с недвижимостью. Честно говорит, что думает, — не тянет дело ради гонорара.", tags: ["Трудовое право", "Недвижимость", "Честная"], address: "бул. Ротшильд, 22, Тель-Авив" },
    fr: { name: "Me Ronit Barak", field: "Avocate", description: "Droit du travail et immobilier, représentation professionnelle.", tags: ["Travail", "Immobilier", "Experte"], address: "22 bd Rothschild, Tel Aviv" },
    ar: { name: "المحامية رونيت باراك", field: "محامية", description: "متخصصة في قانون العمل والعقارات.", tags: ["عمل", "عقارات", "خبيرة"], address: "شارع روتشيلد 22، تل أبيب" },
    am: { name: "አቶ ሮኒት ባራክ", field: "ጠበቃ", description: "በስራ እና በንግድ ንብረት ሕግ ላይ ልዩ ባለሙያ።", tags: ["ስራ", "ንግድ ንብረት", "ባለሙያ"], address: "ሮትሺልድ መንገድ 22፣ ቴል አቪቭ" },
    es: { name: "Abg. Ronit Barak", field: "Abogada", description: "Especialista en derecho laboral e inmobiliario, representación profesional y cercana.", tags: ["Laboral", "Inmobiliario", "Experta"], address: "Bulevar Rothschild 22, Tel Aviv" },
  },
  "ד״ר אלון פרץ": {
    he: { name: "ד״ר אלון פרץ", field: "פסיכולוג קליני", description: "טיפול קוגניטיבי-התנהגותי לילדים ומבוגרים.", tags: ["CBT", "ילדים", "חרדה"] },
    en: { name: "Dr. Alon Peretz", field: "Clinical psychologist", description: "Cognitive-behavioral therapy for children and adults.", tags: ["CBT", "Children", "Anxiety"] },
    ru: { name: "Др. Алон Перец", field: "Клинический психолог", description: "Когнитивно-поведенческая терапия для детей и взрослых. Умеет найти подход — и к ребёнку, и к взрослому.", tags: ["КПТ", "Дети", "Тревога"] },
    fr: { name: "Dr Alon Peretz", field: "Psychologue clinicien", description: "Thérapie cognitivo-comportementale pour enfants et adultes.", tags: ["TCC", "Enfants", "Anxiété"] },
    ar: { name: "د. ألون بيرتس", field: "أخصائي نفسي سريري", description: "علاج معرفي سلوكي للأطفال والبالغين.", tags: ["CBT", "أطفال", "قلق"] },
    am: { name: "ዶ/ር አሎን ፔሬትስ", field: "ክሊኒካል ሳይኮሎጂስት", description: "ለልጆች እና ለጎልማሶች የእውቀት-ባህሪ ሕክምና።", tags: ["CBT", "ልጆች", "ጭንቀት"] },
    es: { name: "Dr. Alon Peretz", field: "Psicólogo clínico", description: "Terapia cognitivo-conductual para niños y adultos.", tags: ["TCC", "Niños", "Ansiedad"] },
  },
  "מאיה גולן": {
    he: { name: "מאיה גולן", field: "קוסמטיקאית", description: "טיפולי פנים מתקדמים, גישה עדינה ומקצועית.", tags: ["פנים", "אנטי אייג׳ינג", "מומלצת"] },
    en: { name: "Maya Golan", field: "Cosmetician", description: "Advanced facial treatments, gentle and professional approach.", tags: ["Facial", "Anti-aging", "Recommended"] },
    ru: { name: "Майя Голан", field: "Косметолог", description: "Глубокий уход за кожей лица — работает мягко, не давит на «дороже». Результат виден уже после первой процедуры.", tags: ["Уход за лицом", "Омоложение", "Советуют"] },
    fr: { name: "Maya Golan", field: "Esthéticienne", description: "Soins du visage avancés, approche douce et professionnelle.", tags: ["Visage", "Anti-âge", "Recommandée"] },
    ar: { name: "مايا جولان", field: "أخصائية تجميل", description: "علاجات وجه متقدمة، نهج لطيف ومهني.", tags: ["وجه", "مضاد للشيخوخة", "موصى بها"] },
    am: { name: "ማያ ጎላን", field: "ኮስሜቲሽያን", description: "የላቀ የፊት ሕክምና፣ ርኅሩኅ እና ሙያዊ አቀራረብ።", tags: ["ፊት", "መቆየት", "የሚመከር"] },
    es: { name: "Maya Golan", field: "Cosmetóloga", description: "Tratamientos faciales avanzados, enfoque suave y profesional.", tags: ["Facial", "Antiedad", "Recomendada"] },
  },
  "רועי דהן": {
    he: { name: "רועי דהן", field: "חשמלאי", description: "עבודות חשמל לבית ולעסק, זמין גם בסופ״ש.", tags: ["דחוף", "מוסמך", "אמין"] },
    en: { name: "Roi Dahan", field: "Electrician", description: "Home and business electrical work, available on weekends too.", tags: ["Urgent", "Licensed", "Reliable"] },
    ru: { name: "Рои Дахан", field: "Электрик", description: "Берёт как домашние, так и коммерческие объекты. Один из немногих, кто реально отвечает в выходные.", tags: ["Срочно", "Лицензия", "Надёжный"] },
    fr: { name: "Roi Dahan", field: "Électricien", description: "Travaux électriques résidentiels et commerciaux.", tags: ["Urgent", "Agréé", "Fiable"] },
    ar: { name: "روئي داهان", field: "كهربائي", description: "أعمال كهربائية للمنزل والأعمال.", tags: ["عاجل", "مرخص", "موثوق"] },
    am: { name: "ሮይ ዳሃን", field: "ኤሌክትሪሻን", description: "ለቤት እና ለንግድ የኤሌክትሪክ ስራ።", tags: ["አስቸኳይ", "የተፈቀደ", "አስተማማኝ"] },
    es: { name: "Roi Dahan", field: "Electricista", description: "Trabajos eléctricos en hogar y negocio, disponible también los fines de semana.", tags: ["Urgente", "Certificado", "Fiable"] },
  },
  "נעמה שלו": {
    he: { name: "נעמה שלו", field: "מורה לאנגלית", description: "הכנה לבגרות ושיחה יומיומית, סבלנות וחום.", tags: ["בגרות", "שיחה", "מומלצת"] },
    en: { name: "Naama Shalev", field: "English teacher", description: "Bagrut prep and everyday conversation, patient and warm.", tags: ["Bagrut", "Conversation", "Recommended"] },
    ru: { name: "Наама Шалев", field: "Преподаватель английского", description: "Готовит к багруту и помогает с разговорным английским. Терпелива — даже с теми, кто боится говорить.", tags: ["Багрут", "Разговорный", "Советуют"] },
    fr: { name: "Naama Shalev", field: "Professeure d'anglais", description: "Préparation au bagrut et conversation quotidienne.", tags: ["Bagrut", "Conversation", "Recommandée"] },
    ar: { name: "نعمة شاليف", field: "معلمة إنجليزية", description: "تحضير للبجروت ومحادثة يومية.", tags: ["بجروت", "محادثة", "موصى بها"] },
    am: { name: "ናአማ ሻሌቭ", field: "የእንግሊዝኛ መምህር", description: "የባግሩት ዝግጅት እና ዕለታዊ ውይይት።", tags: ["ባግሩት", "ውይይት", "የሚመከር"] },
    es: { name: "Naama Shalev", field: "Profesora de inglés", description: "Preparación para el bagrut y conversación cotidiana, paciente y cercana.", tags: ["Bagrut", "Conversación", "Recomendada"] },
  },
  "גיל אשכנזי": {
    he: { name: "גיל אשכנזי", field: "טכנאי מחשבים", description: "תיקון מחשבים, התקנות ורשתות — שירות עד הבית.", tags: ["תיקון", "רשתות", "מהיר"] },
    en: { name: "Gil Ashkenazi", field: "Computer technician", description: "Computer repair, installations and networks — home service.", tags: ["Repair", "Networks", "Fast"] },
    ru: { name: "Гил Ашкенази", field: "Компьютерный мастер", description: "Компьютер завис, не включается или нужна сеть — приедет сам. Объясняет понятно, не грузит терминами.", tags: ["Ремонт ПК", "Сети", "Выезд на дом"] },
    fr: { name: "Gil Ashkenazi", field: "Technicien informatique", description: "Réparation, installation et réseaux — service à domicile.", tags: ["Réparation", "Réseaux", "Rapide"] },
    ar: { name: "غيل أشكنازي", field: "فني حاسوب", description: "إصلاح حواسيب، تثبيت وشبكات — خدمة حتى المنزل.", tags: ["إصلاح", "شبكات", "سريع"] },
    am: { name: "ጊል አሽከናዚ", field: "ኮምፒዩተር ቴክኒሻን", description: "የኮምፒዩተር ጥገና፣ ጭነት እና ኔትወርክ።", tags: ["ጥገና", "ኔትወርክ", "ፈጣን"] },
    es: { name: "Gil Ashkenazi", field: "Técnico informático", description: "Reparación de ordenadores, instalaciones y redes — servicio a domicilio.", tags: ["Reparación", "Redes", "Rápido"] },
  },
  "Dr. James Miller": {
    en: { name: "Dr. James Miller", field: "Cardiologist", description: "Heart health specialist with a calm, thorough approach.", tags: ["Heart", "Preventive", "Recommended"] },
    he: { name: "ד״ר ג'יימס מילר", field: "קרדיולוג", description: "מומחה לבריאות הלב, גישה רגועה ויסודית.", tags: ["לב", "מניעה", "מומלץ"] },
    ru: { name: "Др. Джеймс Миллер", field: "Кардиолог", description: "Подходит основательно: не ставит диагноз за пять минут. Хорошо объясняет результаты и не нагнетает без повода.", tags: ["Сердце", "Профилактика", "Советуют"] },
    fr: { name: "Dr James Miller", field: "Cardiologue", description: "Spécialiste de la santé cardiaque.", tags: ["Cœur", "Prévention", "Recommandé"] },
    ar: { name: "د. جيمس ميلر", field: "أخصائي قلب", description: "متخصص في صحة القلب.", tags: ["قلب", "وقائي", "موصى به"] },
    am: { name: "ዶ/ር ጄምስ ሚለር", field: "የልብ ሐኪም", description: "የልብ ጤና ልዩ ባለሙያ።", tags: ["ልብ", "መከላከል", "የሚመከር"] },
    es: { name: "Dr. James Miller", field: "Cardiólogo", description: "Especialista en salud cardíaca con un enfoque tranquilo y minucioso.", tags: ["Corazón", "Preventivo", "Recomendado"] },
  },
  "Lisa Chen": {
    en: { name: "Lisa Chen", field: "Plumber", description: "Fast response, fair pricing, and spotless work.", tags: ["Urgent", "Reliable", "Licensed"] },
    he: { name: "ליסה צ'ן", field: "אינסטלטורית", description: "תגובה מהירה, מחירים הוגנים ועבודה נקייה.", tags: ["דחוף", "אמינה", "מוסמכת"] },
    ru: { name: "Лиза Чен", field: "Сантехник", description: "Отвечает быстро, приезжает в срок и работает аккуратно. Ценит чужое время — не опаздывает и не исчезает.", tags: ["Срочно", "Надёжная", "Лицензия"] },
    fr: { name: "Lisa Chen", field: "Plombière", description: "Réponse rapide, prix équitables, travail impeccable.", tags: ["Urgent", "Fiable", "Agréée"] },
    ar: { name: "ليسا تشين", field: "سباكة", description: "استجابة سريعة، أسعار عادلة وعمل نظيف.", tags: ["عاجل", "موثوقة", "مرخصة"] },
    am: { name: "ሊሳ ቼን", field: "ቧንቧ ሰሪ", description: "ፈጣን ምላሽ፣ ፍትሃዊ ዋጋ፣ ንጹህ ስራ።", tags: ["አስቸኳይ", "አስተማማኝ", "የተፈቀደ"] },
    es: { name: "Lisa Chen", field: "Fontanera", description: "Respuesta rápida, precios justos y trabajo impecable.", tags: ["Urgente", "Fiable", "Certificada"] },
  },
  "ד״ר ענת רוזן": {
    he: { name: "ד״ר ענת רוזן", field: "וטרינרית", description: "טיפול רגיש לחיות מחמד, גישה ללא שיפוט וסבלנות.", tags: ["כלבים", "חתולים", "מומלצת"] },
    en: { name: "Dr. Anat Rozen", field: "Veterinarian", description: "Compassionate pet care with a patient, non-judgmental approach.", tags: ["Dogs", "Cats", "Recommended"] },
    ru: { name: "Др. Анат Розен", field: "Ветеринар", description: "Любит животных по-настоящему. Терпелива с пугливыми питомцами и никогда не осуждает хозяев за «неправильный» уход.", tags: ["Собаки", "Кошки", "Советуют"] },
    fr: { name: "Dr Anat Rozen", field: "Vétérinaire", description: "Soins attentionnés pour animaux, approche patiente et bienveillante.", tags: ["Chiens", "Chats", "Recommandée"] },
    ar: { name: "د. عناة روزن", field: "طبيبة بيطرية", description: "رعاية حنونة للحيوانات الأليفة، نهج صبور ودون أحكام.", tags: ["كلاب", "قطط", "موصى بها"] },
    am: { name: "ዶ/ር አናት ሮዜን", field: "የእንስሳት ዶክተር", description: "ለቤት እንስሳት ርኅሩኅ እና ትዕግስታ ያለው እንክብካቤ።", tags: ["ውሻዎች", "ድመቶች", "የሚመከር"] },
    es: { name: "Dra. Anat Rozen", field: "Veterinaria", description: "Cuidado compasivo de mascotas, enfoque paciente y sin prejuicios.", tags: ["Perros", "Gatos", "Recomendada"] },
  },
  "יואב מזרחי": {
    he: { name: "יואב מזרחי", field: "מאמן כושר אישי", description: "אימון מותאם אישית, גישה מעודדת ותוצאות מדידות.", tags: ["כושר", "אימון", "מקצועי"] },
    en: { name: "Yoav Mizrahi", field: "Personal trainer", description: "Tailored fitness coaching with encouraging, measurable results.", tags: ["Fitness", "Training", "Professional"] },
    ru: { name: "Йоав Мизрахи", field: "Персональный тренер", description: "Строит программу под вас — не гоняет, не кричит, но результат реальный. Подходит даже тем, кто давно бросил.", tags: ["Фитнес", "Индивидуально", "Результат"] },
    fr: { name: "Yoav Mizrahi", field: "Coach sportif", description: "Entraînement sur mesure, approche encourageante et résultats mesurables.", tags: ["Fitness", "Coaching", "Professionnel"] },
    ar: { name: "يوآف مزراحي", field: "مدرب لياقة شخصي", description: "تدريب مخصص، نهج مشجع ونتائج قابلة للقياس.", tags: ["لياقة", "تدريب", "محترف"] },
    am: { name: "ዮአቭ ሚዝራሂ", field: "የግል አሠልጣኝ", description: "በትእምርት የተበጃጄ ስፖርት ስልጠና እና የሚለኩ ውጤቶች።", tags: ["እንቅስቃሴ", "ስልጠና", "ሙያዊ"] },
    es: { name: "Yoav Mizrahi", field: "Entrenador personal", description: "Entrenamiento a medida, enfoque motivador y resultados medibles.", tags: ["Fitness", "Entrenamiento", "Profesional"] },
  },
  "שף דנה לוין": {
    he: { name: "שף דנה לוין", field: "שפית לאירועים", description: "תפריטים מותאמים, כשרות וטבעונות, שירות מוקפד.", tags: ["אירועים", "טבעוני", "כשר"] },
    en: { name: "Chef Dana Levin", field: "Event chef", description: "Custom menus, kosher and vegan options, meticulous service.", tags: ["Events", "Vegan", "Kosher"] },
    ru: { name: "Шеф Дана Левин", field: "Шеф-повар для мероприятий", description: "Готовит на мероприятия любого масштаба: кошер, веган, диетические запросы — всё без проблем. Еда запоминается.", tags: ["Мероприятия", "Веган", "Кошер"] },
    fr: { name: "Chef Dana Levin", field: "Chef événementiel", description: "Menus sur mesure, options casher et véganes, service soigné.", tags: ["Événements", "Végan", "Casher"] },
    ar: { name: "الشيف دانا ليفين", field: "طباخة مناسبات", description: "قوائم مخصصة، خيارات كوشير ونباتية، خدمة دقيقة.", tags: ["مناسبات", "نباتي", "كوشير"] },
    am: { name: "ሼፍ ዳና ሊቪን", field: "የዝግጅት ሼፍ", description: "በትእምርት የተዘጋጁ ምናሌዎች፣ ኮሸር እና ቬጋን አማራጮች።", tags: ["ዝግጅቶች", "ቬጋን", "ኮሸር"] },
    es: { name: "Chef Dana Levin", field: "Chef de eventos", description: "Menús a medida, opciones kosher y veganas, servicio impecable.", tags: ["Eventos", "Vegano", "Kosher"] },
  },
  "עופר כהן": {
    he: { name: "עופר כהן", field: "צלם אירועים", description: "צילום טבעי ומרגש לחתונות, בר-מצוות ואירועים משפחתיים.", tags: ["חתונה", "אירועים", "מומלץ"] },
    en: { name: "Ofer Cohen", field: "Event photographer", description: "Natural, emotional photography for weddings, bar mitzvahs and family events.", tags: ["Wedding", "Events", "Recommended"] },
    ru: { name: "Офер Коэн", field: "Фотограф", description: "Снимает свадьбы, бар-мицвы и семейные праздники — живо, без постановки. На фото видно настоящие эмоции, не улыбки на камеру.", tags: ["Свадьба", "Семейные события", "Советуют"] },
    fr: { name: "Ofer Cohen", field: "Photographe d'événements", description: "Photos naturelles et émouvantes pour mariages, bar mitzvah et fêtes familiales.", tags: ["Mariage", "Événements", "Recommandé"] },
    ar: { name: "أوفر كوهين", field: "مصور مناسبات", description: "تصوير طبيعي ومؤثر للأعراس وحفلات البار متزف والمناسبات العائلية.", tags: ["زفاف", "مناسبات", "موصى به"] },
    am: { name: "ኦፈር ኮሄን", field: "የዝግጅት ፎቶግራፈር", description: "ለሰዓሊያት፣ ባር ሚትዝቫ እና የቤተሰብ ዝግጅቶች ተፈጥሯዊ ፎቶግራፊ።", tags: ["ሰዓሊያ", "ዝግጅቶች", "የሚመከር"] },
    es: { name: "Ofer Cohen", field: "Fotógrafo de eventos", description: "Fotografía natural y emotiva para bodas, bar mitzvah y eventos familiares.", tags: ["Boda", "Eventos", "Recomendado"] },
  },
  "מוטי גרין": {
    he: { name: "מוטי גרין", field: "מכונאי רכב", description: "תיקון מקצועי, אבחון מדויק ומחירים הוגנים.", tags: ["תיקון", "אמין", "מהיר"] },
    en: { name: "Moti Green", field: "Auto mechanic", description: "Professional repairs, accurate diagnostics and fair pricing.", tags: ["Repair", "Reliable", "Fast"] },
    ru: { name: "Моти Грин", field: "Автомеханик", description: "Диагностирует точно и не придумывает лишнего. Говорит прямо — что нужно сейчас, а с чем можно подождать.", tags: ["Авторемонт", "Честный", "Быстро"] },
    fr: { name: "Moti Green", field: "Mécanicien auto", description: "Réparations professionnelles, diagnostic précis et prix équitables.", tags: ["Réparation", "Fiable", "Rapide"] },
    ar: { name: "موتي غرين", field: "ميكانيكي سيارات", description: "إصلاح احترافي، تشخيص دقيق وأسعار عادلة.", tags: ["إصلاح", "موثوق", "سريع"] },
    am: { name: "ሞቲ ግሪን", field: "የመኪና ሜካኒክ", description: "ሙያዊ ጥገና፣ ትክክለኛ ድርጅት እና ፍትሃዊ ዋጋ።", tags: ["ጥገና", "አስተማማኝ", "ፈጣን"] },
    es: { name: "Moti Green", field: "Mecánico de autos", description: "Reparaciones profesionales, diagnóstico preciso y precios justos.", tags: ["Reparación", "Fiable", "Rápido"] },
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
