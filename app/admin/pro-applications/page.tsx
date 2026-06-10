import AdminProApplicationsPanel from "@/components/admin/AdminProApplicationsPanel";
import { getServerI18n } from "@/lib/i18n/server";

export default async function AdminProApplicationsPage() {
  const { t } = await getServerI18n();

  return (
    <div className="animate-fade-in">
      <h1 className="mb-2 text-2xl font-bold text-trust-900">{t.admin.proApplications}</h1>
      <p className="mb-6 text-trust-600">{t.admin.proApplicationsDesc}</p>
      <AdminProApplicationsPanel />
    </div>
  );
}
