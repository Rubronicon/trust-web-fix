import ProSignupForm from "@/components/ProSignupForm";
import { getCategories, getCurrentUser } from "@/lib/data";
import { getServerI18n } from "@/lib/i18n/server";
import { safeLoad } from "@/lib/safe-data";
import type { Category, Profile } from "@/lib/types";

export default async function ProSignupPage() {
  const { t } = await getServerI18n();
  const user = await safeLoad("ProSignup getCurrentUser", getCurrentUser, null as Profile | null);
  const categories = await safeLoad("ProSignup getCategories", getCategories, [] as Category[]);

  return (
    <div className="mx-auto max-w-lg px-4 py-10 sm:px-6">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold text-trust-900">{t.proSignup.title}</h1>
        <p className="mt-2 text-trust-600">{t.proSignup.subtitle}</p>
      </div>
      <ProSignupForm categories={categories} user={user} />
    </div>
  );
}
