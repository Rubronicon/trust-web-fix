import SearchPanel from "@/components/SearchPanel";
import { getCategories, getProfessionals } from "@/lib/data";

export default async function SearchPage() {
  const [professionals, categories] = await Promise.all([
    getProfessionals(),
    getCategories(),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 animate-fade-in">
        <h1 className="mb-2 text-2xl font-bold text-trust-900">חיפוש אנשי מקצוע</h1>
        <p className="text-trust-600">
          חפשו, סננו ומיינו — מצאו את איש המקצוע המושלם דרך חברים
        </p>
      </div>
      <SearchPanel professionals={professionals} categories={categories} />
    </div>
  );
}
