import { mapInclusionFromRow } from "@/lib/inclusion-attributes";
import { DEMO_CATEGORIES, DEMO_PROFESSIONALS } from "@/lib/demo-catalog";
import { prisma } from "@/lib/db";
import { shouldSeedDemoData } from "@/lib/env";
import { seedTranslationsFor } from "@/lib/i18n/professional-catalog";

let ensurePromise: Promise<void> | null = null;

/** Seeds placeholder categories and professionals when the catalog is empty (production self-heal). */
export async function ensureDemoContent(): Promise<void> {
  if (!shouldSeedDemoData()) return;

  if (!ensurePromise) {
    ensurePromise = runEnsureDemoContent().finally(() => {
      ensurePromise = null;
    });
  }
  await ensurePromise;
}

async function runEnsureDemoContent(): Promise<void> {
  const categoryCount = await prisma.category.count();
  const visibleProCount = await prisma.professional.count({
    where: { isHidden: false },
  });

  if (categoryCount > 0 && visibleProCount > 0) return;

  for (const cat of DEMO_CATEGORIES) {
    await prisma.category.upsert({
      where: { id: cat.id },
      update: cat,
      create: cat,
    });
  }

  for (const pro of DEMO_PROFESSIONALS) {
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
      imageUrl: pro.imageUrl ?? "",
      isPlaceholder: true,
      isHidden: false,
      ...mapInclusionFromRow(pro),
    };

    if (existing) {
      await prisma.professional.update({
        where: { id: existing.id },
        data: {
          ...data,
          isPlaceholder: existing.isPlaceholder || true,
          isHidden: existing.isHidden,
        },
      });
    } else {
      await prisma.professional.create({ data });
    }
  }
}
