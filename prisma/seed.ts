import { PrismaClient } from "@prisma/client";
import { PrismaLibSQL } from "@prisma/adapter-libsql";
import bcrypt from "bcryptjs";
import { DEMO_CATEGORIES, DEMO_PROFESSIONALS } from "../lib/demo-catalog";
import { ensureAdminUser } from "../lib/ensure-admin";
import { mapInclusionFromRow } from "../lib/inclusion-attributes";
import { seedTranslationsFor } from "../lib/i18n/professional-catalog";

const categories = DEMO_CATEGORIES;
const professionals = DEMO_PROFESSIONALS;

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
      ...mapInclusionFromRow(pro),
      isPlaceholder: true,
      isHidden: false,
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
  await ensureAdminUser();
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
        emailVerified: new Date(),
        emailVerifyToken: null,
        emailVerifyExpires: null,
      },
      create: {
        email: u.email,
        passwordHash: hash,
        fullName: u.fullName,
        avatarChar: u.avatarChar,
        country: "IL",
        role: "user",
        emailVerified: new Date(),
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
