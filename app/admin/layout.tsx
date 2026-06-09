import { redirect } from "next/navigation";
import AdminNav from "@/components/admin/AdminNav";
import { requireAdmin } from "@/lib/admin";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let admin = null;
  try {
    admin = await requireAdmin();
  } catch (error) {
    console.error("AdminLayout requireAdmin failed:", error);
  }
  if (!admin) redirect("/auth/login?callbackUrl=/admin");

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <AdminNav adminName={admin.fullName} />
      {children}
    </div>
  );
}
