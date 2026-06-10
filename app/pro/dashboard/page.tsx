import { redirect } from "next/navigation";
import ProDashboardContent from "@/components/ProDashboardContent";
import { getCurrentUser } from "@/lib/data";
import { getLatestApplication } from "@/lib/professional-account";
import { getServerI18n } from "@/lib/i18n/server";

export default async function ProDashboardPage() {
  const { t } = await getServerI18n();
  const user = await getCurrentUser();

  if (!user) {
    redirect("/auth/login?callbackUrl=/pro/dashboard");
  }

  const application = await getLatestApplication(user.id);
  const canAccess =
    user.role === "professional" || user.role === "admin" || application;

  if (!canAccess) {
    redirect("/pro/signup");
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-trust-900">{t.proDashboard.title}</h1>
        <p className="mt-1 text-trust-600">{t.proDashboard.subtitle}</p>
      </div>
      <ProDashboardContent />
    </div>
  );
}
