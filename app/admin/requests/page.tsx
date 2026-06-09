import AdminRequestsPanel from "@/components/admin/AdminRequestsPanel";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLocale } from "@/lib/i18n/server";

export default async function AdminRequestsPage() {
  const locale = await getLocale();
  const t = getDictionary(locale);

  return (
    <div>
      <h1 className="section-title mb-2">{t.admin.requests}</h1>
      <p className="section-subtitle mb-6">{t.admin.requestsDesc}</p>
      <AdminRequestsPanel />
    </div>
  );
}
