import CategoriesPageContent from "@/components/CategoriesPageContent";
import { getCategories, getProfessionals } from "@/lib/data";
import { safeLoad } from "@/lib/safe-data";
import type { Professional } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function CategoriesPage() {
  const [categories, professionals] = await Promise.all([
    getCategories(),
    safeLoad("CategoriesPage getProfessionals", getProfessionals, [] as Professional[]),
  ]);

  return (
    <CategoriesPageContent categories={categories} professionals={professionals} />
  );
}
