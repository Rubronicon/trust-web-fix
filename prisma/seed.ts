import { PrismaClient } from "@prisma/client";
import { PrismaLibSQL } from "@prisma/adapter-libsql";
import bcrypt from "bcryptjs";
import { seedTranslationsFor } from "../lib/i18n/professional-catalog";

function createPrisma() {
  const tursoUrl = process.env.TURSO_DATABASE_URL;
  const tursoToken = process.env.TURSO_AUTH_TOKEN;

  if (tursoUrl && tursoToken) {
    const url = tursoUrl.startsWith("libsql://")
      ? tursoUrl.replace("libsql://", "https://")
      : tursoUrl;
    const adapter = new PrismaLibSQL({ url, authToken: tursoToken });
    return new PrismaClient({ adapter });
  }

  return new PrismaClient();
}

const prisma = createPrisma();

const skipDemo = process.env.SEED_DEMO_DATA === "false";

const categories = [
  { id: "health", name: "בריאות", icon: "🩺", description: "רופאים, פסיכיאטרים, פיזיותרפיסטים ועוד" },
  { id: "home", name: "בית ותחזוקה", icon: "🔧", description: "אינסטלטורים, חשמלאים, שיפוצניקים" },
  { id: "legal", name: "משפט ופיננסים", icon: "⚖️", description: "עורכי דין, רואי חשבון, יועצי משכנתאות" },
  { id: "education", name: "חינוך והדרכה", icon: "📚", description: "מורים פרטיים, מטפלים, מאמנים" },
  { id: "beauty", name: "יופי וטיפוח", icon: "💆", description: "מספרות, קוסמטיקאיות, מעצבי שיער" },
  { id: "tech", name: "טכנולוגיה", icon: "💻", description: "טכנאי מחשבים, מפתחים, מעצבי אתרים" },
  { id: "pets", name: "חיות וטיפול", icon: "🐾", description: "וטרינרים, מטפלים, מאלפי כלבים" },
  { id: "fitness", name: "כושר וספורט", icon: "🏋️", description: "מאמני כושר, פיזיותרפיסטים, מדריכי יוגה" },
  { id: "food", name: "אוכל ואירוח", icon: "🍽️", description: "שפים, קייטרינג, קונדיטוריות" },
  { id: "events", name: "אירועים וצילום", icon: "📸", description: "צלמים, מפיקי אירועים, די-ג'ייז" },
  { id: "automotive", name: "רכב ותחבורה", icon: "🚗", description: "מכונאים, חשמלאי רכב, שטיפות" },
];

const professionals = [
  { name: "ד״ר שרה כהן", field: "פסיכיאטרית", categoryId: "health", country: "IL", rating: 4.9, reviewCount: 47, location: "תל אביב", description: "מומחית בטיפול בחרדה ודיכאון, גישה חמה ואמפתית.", tags: ["חרדה", "דיכאון", "CBT"], address: "רחוב דיזנגוף 120, תל אביב", phone: "03-555-1234", email: "sarah.cohen@example.co.il", website: "www.sarahcohen.co.il", lgbtqFriendly: true, wheelchairAccessible: true },
  { name: "יוסי לוי", field: "אינסטלטור", categoryId: "home", country: "IL", rating: 4.8, reviewCount: 63, location: "רמת גן", description: "עבודה מדויקת, מחירים הוגנים, זמינות גבוהה.", tags: ["דחוף", "מומלץ", "אמין"], phone: "052-555-7890" },
  { name: "ד״ר מיכל אברהם", field: "רופאת משפחה", categoryId: "health", country: "IL", rating: 5.0, reviewCount: 31, location: "הרצליה", description: "מקשיבה, סבלנית, ומסבירה הכל בפשטות.", tags: ["משפחה", "ילדים", "מקצועית"], address: "רחוב סוקולוב 45, הרצליה", phone: "09-555-4567", email: "michal@example.co.il" },
  { name: "אבי שמש", field: "שיפוצניק", categoryId: "home", country: "IL", rating: 4.7, reviewCount: 28, location: "חולון", description: "שיפוצים קטנים וגדולים, עבודה נקייה ומסודרת.", tags: ["שיפוצים", "נקי", "מדויק"] },
  { name: "עו״ד רונית ברק", field: "עורכת דין", categoryId: "legal", country: "IL", rating: 4.9, reviewCount: 19, location: "תל אביב", description: "מתמחה בדיני עבודה ונדל״ן, ייצוג מקצועי ואכפתי.", tags: ["עבודה", "נדל״ן", "מומחית"], address: "רחוב רוטשילד 22, תל אביב", phone: "03-555-9012", email: "ronit@example.co.il", website: "ronitbarak.co.il", lgbtqFriendly: true, womenOwned: true },
  { name: "ד״ר אלון פרץ", field: "פסיכולוג קליני", categoryId: "health", country: "IL", rating: 4.6, reviewCount: 22, location: "ירושלים", description: "טיפול קוגניטיבי-התנהגותי לילדים ומבוגרים.", tags: ["CBT", "ילדים", "חרדה"] },
  { name: "מאיה גולן", field: "קוסמטיקאית", categoryId: "beauty", country: "IL", rating: 4.8, reviewCount: 41, location: "תל אביב", description: "טיפולי פנים מתקדמים, גישה עדינה ומקצועית.", tags: ["פנים", "אנטי אייג׳ינג", "מומלצת"] },
  { name: "רועי דהן", field: "חשמלאי", categoryId: "home", country: "IL", rating: 4.5, reviewCount: 35, location: "פתח תקווה", description: "עבודות חשמל לבית ולעסק, זמין גם בסופ״ש.", tags: ["דחוף", "מוסמך", "אמין"] },
  { name: "נעמה שלו", field: "מורה לאנגלית", categoryId: "education", country: "IL", rating: 4.9, reviewCount: 18, location: "רעננה", description: "הכנה לבגרות ושיחה יומיומית, סבלנות וחום.", tags: ["בגרות", "שיחה", "מומלצת"] },
  { name: "גיל אשכנזי", field: "טכנאי מחשבים", categoryId: "tech", country: "IL", rating: 4.7, reviewCount: 52, location: "חיפה", description: "תיקון מחשבים, התקנות ורשתות — שירות עד הבית.", tags: ["תיקון", "רשתות", "מהיר"] },
  { name: "Dr. James Miller", field: "Cardiologist", categoryId: "health", country: "US", rating: 4.8, reviewCount: 24, location: "New York", description: "Heart health specialist with a calm, thorough approach.", tags: ["Heart", "Preventive", "Recommended"] },
  { name: "Lisa Chen", field: "Plumber", categoryId: "home", country: "US", rating: 4.7, reviewCount: 38, location: "Los Angeles", description: "Fast response, fair pricing, and spotless work.", tags: ["Urgent", "Reliable", "Licensed"], womenOwned: true },
  { name: "ד״ר ענת רוזן", field: "וטרינרית", categoryId: "pets", country: "IL", rating: 4.9, reviewCount: 33, location: "תל אביב", description: "טיפול רגיש לחיות מחמד, גישה ללא שיפוט וסבלנות.", tags: ["כלבים", "חתולים", "מומלצת"], lgbtqFriendly: true },
  { name: "יואב מזרחי", field: "מאמן כושר אישי", categoryId: "fitness", country: "IL", rating: 4.8, reviewCount: 27, location: "רמת אביב", description: "אימון מותאם אישית, גישה מעודדת ותוצאות מדידות.", tags: ["כושר", "אימון", "מקצועי"], wheelchairAccessible: true },
  { name: "שף דנה לוין", field: "שפית לאירועים", categoryId: "food", country: "IL", rating: 4.9, reviewCount: 21, location: "הרצליה", description: "תפריטים מותאמים, כשרות וטבעונות, שירות מוקפד.", tags: ["אירועים", "טבעוני", "כשר"], womenOwned: true, lgbtqFriendly: true },
  { name: "עופר כהן", field: "צלם אירועים", categoryId: "events", country: "IL", rating: 4.8, reviewCount: 44, location: "תל אביב", description: "צילום טבעי ומרגש לחתונות, בר-מצוות ואירועים משפחתיים.", tags: ["חתונה", "אירועים", "מומלץ"], lgbtqFriendly: true },
  { name: "מוטי גרין", field: "מכונאי רכב", categoryId: "automotive", country: "IL", rating: 4.6, reviewCount: 56, location: "חולון", description: "תיקון מקצועי, אבחון מדויק ומחירים הוגנים.", tags: ["תיקון", "אמין", "מהיר"] },
];

const demoUsers = [
  { email: "yuli@trust.app", fullName: "יולי", password: "demo1234", avatarChar: "י" },
  { email: "noa@trust.app", fullName: "נועה כהן", password: "demo1234", avatarChar: "נ" },
  { email: "dani@trust.app", fullName: "דני לוי", password: "demo1234", avatarChar: "ד" },
  { email: "michal@trust.app", fullName: "מיכל אברהם", password: "demo1234", avatarChar: "מ" },
  { email: "amit@trust.app", fullName: "עמית שמש", password: "demo1234", avatarChar: "ע" },
  { email: "lior@trust.app", fullName: "ליאור ברק", password: "demo1234", avatarChar: "ל" },
  { email: "shira@trust.app", fullName: "שירה גולן", password: "demo1234", avatarChar: "ש" },
];

async function seedCatalog() {
  for (const cat of categories) {
    await prisma.category.upsert({
      where: { id: cat.id },
      update: cat,
      create: cat,
    });
  }

  for (const pro of professionals) {
    const existing = await prisma.professional.findFirst({
      where: { name: pro.name, field: pro.field },
    });
    const translations = JSON.stringify(
      seedTranslationsFor(pro.name, pro.field, pro.description, pro.tags)
    );
    const data = {
      name: pro.name,
      field: pro.field,
      categoryId: pro.categoryId,
      rating: pro.rating,
      reviewCount: pro.reviewCount,
      location: pro.location,
      country: pro.country ?? "IL",
      description: pro.description,
      tags: JSON.stringify(pro.tags),
      translations,
      address: pro.address ?? "",
      phone: pro.phone ?? "",
      email: pro.email ?? "",
      website: pro.website ?? "",
      lgbtqFriendly: pro.lgbtqFriendly ?? false,
      wheelchairAccessible: pro.wheelchairAccessible ?? false,
      womenOwned: pro.womenOwned ?? false,
    };

    if (existing) {
      await prisma.professional.update({
        where: { id: existing.id },
        data,
      });
    } else {
      await prisma.professional.create({ data });
    }
  }
}

async function seedAdminUser() {
  const hash = await bcrypt.hash("admin", 10);
  const adminData = {
    passwordHash: hash,
    fullName: "Trust Admin",
    avatarChar: "A",
    role: "admin",
    status: "active",
  };

  await prisma.user.upsert({
    where: { email: "trustadmin@trust.app" },
    update: adminData,
    create: {
      email: "trustadmin@trust.app",
      ...adminData,
      country: "IL",
    },
  });

  const legacy = await prisma.user.findUnique({
    where: { email: "trsutadmin@trust.app" },
  });
  if (legacy) {
    await prisma.user.update({
      where: { id: legacy.id },
      data: adminData,
    });
  }
}

async function seedDemoContent() {
  const proRecords = await prisma.professional.findMany();
  const userRecords = [];

  for (const u of demoUsers) {
    const hash = await bcrypt.hash(u.password, 10);
    const user = await prisma.user.upsert({
      where: { email: u.email },
      update: {
        fullName: u.fullName,
        avatarChar: u.avatarChar,
        country: "IL",
        role: "user",
      },
      create: {
        email: u.email,
        passwordHash: hash,
        fullName: u.fullName,
        avatarChar: u.avatarChar,
        country: "IL",
        role: "user",
      },
    });
    userRecords.push(user);
  }

  const [yuli, noa, dani, michal, amit, lior, shira] = userRecords;

  const recs = [
    { userId: noa.id, proIdx: 0, comment: "הגעתי לד״ר כהן אחרי תקופה קשה. היא הקשיבה לי בסבלנות ועזרה לי למצוא את הדרך. ממליצה בחום! 💜", likes: 12, daysAgo: 2 },
    { userId: dani.id, proIdx: 1, comment: "יוסי הגיע תוך שעה כשהיה לנו נזילה דחופה. עבודה מעולה, מחיר הוגן. שמרתי את המספר!", likes: 8, daysAgo: 4 },
    { userId: michal.id, proIdx: 2, comment: "ד״ר אברהם היא הרופאה הכי טובה שהייתה לי. מקצועית, חמה, ותמיד זמינה לשאלות.", likes: 15, daysAgo: 7 },
    { userId: amit.id, proIdx: 3, comment: "אבי שיפץ לנו את המטבח — תוצאה מדהימה! עבד בזמן, נקי, ועם תשומת לב לפרטים הקטנים.", likes: 6, daysAgo: 14 },
    { userId: lior.id, proIdx: 4, comment: "רונית ליוותה אותנו בקניית הדירה. מקצועית, ישרה, והצילה אותנו מכמה מלכודות בחוזה.", likes: 9, daysAgo: 21 },
  ];

  for (const r of recs) {
    const pro = proRecords[r.proIdx];
    if (!pro) continue;
    const exists = await prisma.recommendation.findFirst({
      where: { userId: r.userId, professionalId: pro.id },
    });
    if (!exists) {
      const date = new Date();
      date.setDate(date.getDate() - r.daysAgo);
      await prisma.recommendation.create({
        data: {
          userId: r.userId,
          professionalId: pro.id,
          comment: r.comment,
          likes: r.likes,
          createdAt: date,
        },
      });
    }
  }

  const friendshipData = [
    { requesterId: yuli.id, addresseeId: noa.id, status: "accepted" },
    { requesterId: yuli.id, addresseeId: dani.id, status: "accepted" },
    { requesterId: michal.id, addresseeId: yuli.id, status: "accepted" },
    { requesterId: amit.id, addresseeId: yuli.id, status: "accepted" },
    { requesterId: shira.id, addresseeId: yuli.id, status: "pending" },
    { requesterId: lior.id, addresseeId: yuli.id, status: "pending" },
  ];

  for (const f of friendshipData) {
    await prisma.friendship.upsert({
      where: {
        requesterId_addresseeId: {
          requesterId: f.requesterId,
          addresseeId: f.addresseeId,
        },
      },
      update: { status: f.status },
      create: f,
    });
  }
}

async function main() {
  console.log("Seeding database...");
  await seedCatalog();
  await seedAdminUser();

  if (skipDemo) {
    console.log("Demo content skipped (SEED_DEMO_DATA=false). Admin login: trustadmin / admin");
  } else {
    await seedDemoContent();
    console.log("Demo users, friendships, and recommendations seeded.");
    console.log("Demo login: yuli@trust.app / demo1234");
    console.log("Admin login: trustadmin / admin");
  }

  console.log("Seed complete!");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
