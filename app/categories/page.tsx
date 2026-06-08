import CategoryCard from "@/components/CategoryCard";
import ProfessionalCard from "@/components/ProfessionalCard";
import { getCategories, getProfessionals } from "@/lib/data";

export default async function CategoriesPage() {
  const [categories, professionals] = await Promise.all([
    getCategories(),
    getProfessionals(),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-10 text-center animate-fade-in">
        <h1 className="mb-2 text-2xl font-bold text-trust-900">קטגוריות</h1>
        <p className="text-trust-600">
          בחרו תחום ומצאו אנשי מקצוע מומלצים על ידי חברים
        </p>
      </div>

      <div className="mb-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 stagger-children">
        {categories.map((category) => (
          <div key={category.id} id={category.id}>
            <CategoryCard category={category} />
          </div>
        ))}
      </div>

      <div>
        <h2 className="mb-6 text-xl font-bold text-trust-900">
          אנשי מקצוע מומלצים
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 stagger-children">
          {professionals.map((professional) => (
            <ProfessionalCard
              key={professional.id}
              professional={professional}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
