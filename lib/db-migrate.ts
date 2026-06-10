import { prisma } from "@/lib/db";

/**
 * Base tables — required when Turso was never seeded (runtime self-heal).
 * ALTER TABLE migrations below assume these exist.
 */
const BASE_TABLE_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "avatarChar" TEXT NOT NULL DEFAULT '?',
    "country" TEXT NOT NULL DEFAULT 'IL',
    "role" TEXT NOT NULL DEFAULT 'user',
    "status" TEXT NOT NULL DEFAULT 'active',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS "Category" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "icon" TEXT NOT NULL,
    "description" TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS "Professional" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "field" TEXT NOT NULL,
    "categoryId" TEXT NOT NULL,
    "rating" REAL NOT NULL DEFAULT 0,
    "reviewCount" INTEGER NOT NULL DEFAULT 0,
    "location" TEXT NOT NULL,
    "country" TEXT NOT NULL DEFAULT 'IL',
    "description" TEXT NOT NULL,
    "address" TEXT NOT NULL DEFAULT '',
    "phone" TEXT NOT NULL DEFAULT '',
    "email" TEXT NOT NULL DEFAULT '',
    "website" TEXT NOT NULL DEFAULT '',
    "tags" TEXT NOT NULL DEFAULT '[]',
    "translations" TEXT NOT NULL DEFAULT '{}',
    "lgbtqFriendly" INTEGER NOT NULL DEFAULT 0,
    "wheelchairAccessible" INTEGER NOT NULL DEFAULT 0,
    "womenOwned" INTEGER NOT NULL DEFAULT 0,
    "imageUrl" TEXT NOT NULL DEFAULT '',
    CONSTRAINT "Professional_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Category" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
  )`,
  `CREATE TABLE IF NOT EXISTS "Recommendation" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "professionalId" TEXT NOT NULL,
    "comment" TEXT NOT NULL,
    "likes" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Recommendation_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Recommendation_professionalId_fkey" FOREIGN KEY ("professionalId") REFERENCES "Professional" ("id") ON DELETE CASCADE ON UPDATE CASCADE
  )`,
  `CREATE TABLE IF NOT EXISTS "Friendship" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "requesterId" TEXT NOT NULL,
    "addresseeId" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Friendship_requesterId_fkey" FOREIGN KEY ("requesterId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Friendship_addresseeId_fkey" FOREIGN KEY ("addresseeId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS "User_email_key" ON "User"("email")`,
  `CREATE UNIQUE INDEX IF NOT EXISTS "Friendship_requesterId_addresseeId_key" ON "Friendship"("requesterId", "addresseeId")`,
];

const MIGRATION_STATEMENTS = [
  `ALTER TABLE "User" ADD COLUMN "country" TEXT NOT NULL DEFAULT 'IL'`,
  `ALTER TABLE "User" ADD COLUMN "role" TEXT NOT NULL DEFAULT 'user'`,
  `ALTER TABLE "Professional" ADD COLUMN "country" TEXT NOT NULL DEFAULT 'IL'`,
  `ALTER TABLE "Professional" ADD COLUMN "translations" TEXT NOT NULL DEFAULT '{}'`,
  `ALTER TABLE "User" ADD COLUMN "status" TEXT NOT NULL DEFAULT 'active'`,
  `ALTER TABLE "Professional" ADD COLUMN "address" TEXT NOT NULL DEFAULT ''`,
  `ALTER TABLE "Professional" ADD COLUMN "phone" TEXT NOT NULL DEFAULT ''`,
  `ALTER TABLE "Professional" ADD COLUMN "email" TEXT NOT NULL DEFAULT ''`,
  `ALTER TABLE "Professional" ADD COLUMN "website" TEXT NOT NULL DEFAULT ''`,
  `ALTER TABLE "Professional" ADD COLUMN "lgbtqFriendly" INTEGER NOT NULL DEFAULT 0`,
  `ALTER TABLE "Professional" ADD COLUMN "wheelchairAccessible" INTEGER NOT NULL DEFAULT 0`,
  `ALTER TABLE "Professional" ADD COLUMN "womenOwned" INTEGER NOT NULL DEFAULT 0`,
  `ALTER TABLE "Professional" ADD COLUMN "imageUrl" TEXT NOT NULL DEFAULT ''`,
  `ALTER TABLE "User" ADD COLUMN "emailVerified" DATETIME`,
  `ALTER TABLE "User" ADD COLUMN "emailVerifyToken" TEXT`,
  `ALTER TABLE "User" ADD COLUMN "emailVerifyExpires" DATETIME`,
  `ALTER TABLE "Professional" ADD COLUMN "seniorFriendly" INTEGER NOT NULL DEFAULT 0`,
  `ALTER TABLE "Professional" ADD COLUMN "childFriendly" INTEGER NOT NULL DEFAULT 0`,
  `ALTER TABLE "Professional" ADD COLUMN "speaksEnglish" INTEGER NOT NULL DEFAULT 0`,
  `ALTER TABLE "Professional" ADD COLUMN "ecoFriendly" INTEGER NOT NULL DEFAULT 0`,
  `ALTER TABLE "Professional" ADD COLUMN "homeVisits" INTEGER NOT NULL DEFAULT 0`,
  `ALTER TABLE "Professional" ADD COLUMN "freeConsultation" INTEGER NOT NULL DEFAULT 0`,
  `ALTER TABLE "Professional" ADD COLUMN "isPlaceholder" INTEGER NOT NULL DEFAULT 0`,
  `ALTER TABLE "Professional" ADD COLUMN "isHidden" INTEGER NOT NULL DEFAULT 0`,
  `ALTER TABLE "Recommendation" ADD COLUMN "scoreQuality" INTEGER`,
  `ALTER TABLE "Recommendation" ADD COLUMN "scorePunctuality" INTEGER`,
  `ALTER TABLE "Recommendation" ADD COLUMN "scoreValue" INTEGER`,
  `CREATE TABLE IF NOT EXISTS "ContactRequest" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "locale" TEXT NOT NULL DEFAULT 'en',
    "status" TEXT NOT NULL DEFAULT 'pending',
    "userId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ContactRequest_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE
  )`,
  `CREATE TABLE IF NOT EXISTS "SavedProfessional" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "professionalId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "SavedProfessional_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "SavedProfessional_professionalId_fkey" FOREIGN KEY ("professionalId") REFERENCES "Professional" ("id") ON DELETE CASCADE ON UPDATE CASCADE
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS "SavedProfessional_userId_professionalId_key" ON "SavedProfessional"("userId", "professionalId")`,
  `CREATE TABLE IF NOT EXISTS "ProfessionalRequest" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "field" TEXT NOT NULL,
    "categoryId" TEXT,
    "country" TEXT NOT NULL DEFAULT 'IL',
    "location" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "submitterName" TEXT,
    "submitterEmail" TEXT,
    "userId" TEXT,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ProfessionalRequest_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE
  )`,
  `ALTER TABLE "Professional" ADD COLUMN "userId" TEXT`,
  `ALTER TABLE "Professional" ADD COLUMN "verificationStatus" TEXT NOT NULL DEFAULT 'verified'`,
  `CREATE UNIQUE INDEX IF NOT EXISTS "Professional_userId_key" ON "Professional"("userId")`,
  `CREATE TABLE IF NOT EXISTS "ProfessionalApplication" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "businessName" TEXT NOT NULL DEFAULT '',
    "field" TEXT NOT NULL,
    "categoryId" TEXT,
    "country" TEXT NOT NULL DEFAULT 'IL',
    "location" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "phone" TEXT NOT NULL DEFAULT '',
    "email" TEXT NOT NULL DEFAULT '',
    "website" TEXT NOT NULL DEFAULT '',
    "status" TEXT NOT NULL DEFAULT 'pending',
    "professionalId" TEXT,
    "reviewNote" TEXT NOT NULL DEFAULT '',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ProfessionalApplication_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
  )`,
  `CREATE TABLE IF NOT EXISTS "VisitReceipt" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "professionalId" TEXT NOT NULL,
    "title" TEXT NOT NULL DEFAULT '',
    "amount" REAL,
    "currency" TEXT NOT NULL DEFAULT 'ILS',
    "visitDate" DATETIME,
    "notes" TEXT NOT NULL DEFAULT '',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "VisitReceipt_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "VisitReceipt_professionalId_fkey" FOREIGN KEY ("professionalId") REFERENCES "Professional" ("id") ON DELETE CASCADE ON UPDATE CASCADE
  )`,
  `CREATE TABLE IF NOT EXISTS "Conversation" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "professionalId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Conversation_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Conversation_professionalId_fkey" FOREIGN KEY ("professionalId") REFERENCES "Professional" ("id") ON DELETE CASCADE ON UPDATE CASCADE
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS "Conversation_userId_professionalId_key" ON "Conversation"("userId", "professionalId")`,
  `CREATE TABLE IF NOT EXISTS "ConversationMessage" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "conversationId" TEXT NOT NULL,
    "senderRole" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "read" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ConversationMessage_conversationId_fkey" FOREIGN KEY ("conversationId") REFERENCES "Conversation" ("id") ON DELETE CASCADE ON UPDATE CASCADE
  )`,
];

let migratePromise: Promise<void> | null = null;

function isIgnorableMigrationError(error: unknown): boolean {
  const msg = (error instanceof Error ? error.message : String(error)).toLowerCase();
  return (
    msg.includes("duplicate column") ||
    msg.includes("already exists") ||
    msg.includes("unique constraint failed")
  );
}

async function runStatement(sql: string): Promise<void> {
  try {
    await prisma.$executeRawUnsafe(sql);
  } catch (error) {
    if (!isIgnorableMigrationError(error)) {
      console.error("db-migrate statement failed:", sql.slice(0, 60), error);
    }
  }
}

async function runMigrations(): Promise<void> {
  for (const sql of BASE_TABLE_STATEMENTS) {
    await runStatement(sql);
  }
  for (const sql of MIGRATION_STATEMENTS) {
    await runStatement(sql);
  }
}

/** Applies pending schema changes once per process (production self-heal). */
export async function ensureDbSchema(): Promise<void> {
  if (!migratePromise) {
    migratePromise = runMigrations().finally(() => {
      migratePromise = null;
    });
  }
  await migratePromise;
}
