import Link from "next/link";
import { getServerI18n } from "@/lib/i18n/server";

export default async function AdminHomePage() {
  const { t } = await getServerI18n();

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-trust-900">{t.admin.title}</h1>
        <p className="mt-1 text-trust-600">{t.admin.subtitle}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Link href="/admin/professionals" className="card hover:border-calm-300">
          <h2 className="font-semibold text-trust-800">{t.admin.professionals}</h2>
          <p className="mt-1 text-sm text-trust-500">{t.admin.professionalsDesc}</p>
        </Link>
        <Link href="/admin/requests" className="card hover:border-calm-300">
          <h2 className="font-semibold text-trust-800">{t.admin.requests}</h2>
          <p className="mt-1 text-sm text-trust-500">{t.admin.requestsDesc}</p>
        </Link>
        <Link href="/admin/pro-applications" className="card hover:border-calm-300">
          <h2 className="font-semibold text-trust-800">{t.admin.proApplications}</h2>
          <p className="mt-1 text-sm text-trust-500">{t.admin.proApplicationsDesc}</p>
        </Link>
        <Link href="/admin/users" className="card hover:border-calm-300">
          <h2 className="font-semibold text-trust-800">{t.admin.users}</h2>
          <p className="mt-1 text-sm text-trust-500">{t.admin.usersDesc}</p>
        </Link>
      </div>
    </div>
  );
}
