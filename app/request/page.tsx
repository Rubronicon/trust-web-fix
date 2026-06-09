import PageHeader from "@/components/PageHeader";
import ProfessionalRequestForm from "@/components/ProfessionalRequestForm";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLocale } from "@/lib/i18n/server";
import { getCategories, getCurrentUser } from "@/lib/data";

export default async function RequestPage() {
  const locale = await getLocale();
  const t = getDictionary(locale);
  const [categories, user] = await Promise.all([
    getCategories(),
    getCurrentUser(),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <PageHeader
        title={t.professionalRequest.title}
        subtitle={t.professionalRequest.subtitle}
      />
      <ProfessionalRequestForm categories={categories} user={user} />
    </div>
  );
}
