import AdminProfessionalsPanel from "@/components/admin/AdminProfessionalsPanel";
import { prisma } from "@/lib/db";
import { safeLoad } from "@/lib/safe-data";

export default async function AdminProfessionalsPage() {
  const categories = await safeLoad(
    "AdminProfessionalsPage categories",
    () => prisma.category.findMany({ orderBy: { id: "asc" } }),
    []
  );

  return <AdminProfessionalsPanel categories={categories} />;
}
