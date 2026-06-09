import AdminProfessionalsPanel from "@/components/admin/AdminProfessionalsPanel";
import { prisma } from "@/lib/db";

export default async function AdminProfessionalsPage() {
  const categories = await prisma.category.findMany({ orderBy: { id: "asc" } });
  return <AdminProfessionalsPanel categories={categories} />;
}
