import Navbar from "@/components/Navbar";
import { getCurrentUser } from "@/lib/data";

export default async function NavbarWrapper() {
  try {
    const user = await getCurrentUser();
    return <Navbar user={user} />;
  } catch {
    return <Navbar user={null} />;
  }
}
