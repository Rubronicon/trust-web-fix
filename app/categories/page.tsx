import CategoriesPageContent from "@/components/CategoriesPageContent";
import { getCategories, getProfessionals } from "@/lib/data";

export default async function CategoriesPage() {
  const [categories, professionals] = await Promise.all([
    getCategories(),
    getProfessionals(),
  ]);

  return (
    <CategoriesPageContent categories={categories} professionals={professionals} />
  );
}
