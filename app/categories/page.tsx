import CategoriesPageContent from "@/components/CategoriesPageContent";
import { getCategories, getProfessionals } from "@/lib/data";
import { safeLoad } from "@/lib/safe-data";
import type { Category, Professional } from "@/lib/types";

export default async function CategoriesPage() {
  const [categories, professionals] = await Promise.all([
    safeLoad("CategoriesPage getCategories", getCategories, [] as Category[]),
    safeLoad("CategoriesPage getProfessionals", getProfessionals, [] as Professional[]),
  ]);

  return (
    <CategoriesPageContent categories={categories} professionals={professionals} />
  );
}
