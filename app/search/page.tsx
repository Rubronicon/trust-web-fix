import SearchPanel from "@/components/SearchPanel";
import SearchPageHeader from "@/components/SearchPageHeader";
import { getCategories, getProfessionals } from "@/lib/data";
import { getCountry } from "@/lib/i18n/country-server";
import { safeLoad } from "@/lib/safe-data";
import type { Category, Professional, SearchCountry } from "@/lib/types";

export default async function SearchPage() {
  const [professionals, categories, selectedCountry] = await Promise.all([
    safeLoad("SearchPage getProfessionals", getProfessionals, [] as Professional[]),
    safeLoad("SearchPage getCategories", getCategories, [] as Category[]),
    safeLoad("SearchPage getCountry", getCountry, "all" as SearchCountry),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <SearchPageHeader />
      <SearchPanel
        professionals={professionals}
        categories={categories}
        selectedCountry={selectedCountry}
      />
    </div>
  );
}
