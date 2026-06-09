import { notFound } from "next/navigation";
import ProfessionalDetailView from "@/components/ProfessionalDetail";
import { getCurrentUser, getProfessionalDetail } from "@/lib/data";
import { getServerI18n } from "@/lib/i18n/server";
import { safeLoad } from "@/lib/safe-data";
import type { Profile } from "@/lib/types";

export default async function ProfessionalPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [{ locale }, detail, user] = await Promise.all([
    getServerI18n(),
    safeLoad("ProfessionalPage getProfessionalDetail", () => getProfessionalDetail(id), null),
    safeLoad("ProfessionalPage getCurrentUser", getCurrentUser, null as Profile | null),
  ]);

  if (!detail) notFound();

  return <ProfessionalDetailView detail={detail} user={user} locale={locale} />;
}
