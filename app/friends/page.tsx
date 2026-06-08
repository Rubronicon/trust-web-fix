import FriendsPanel from "@/components/FriendsPanel";
import { getCurrentUser, getFriends, getFriendRequests } from "@/lib/data";

export default async function FriendsPage() {
  const user = await getCurrentUser();
  const [friends, requests] = await Promise.all([
    getFriends(user?.id),
    getFriendRequests(),
  ]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="mb-2 text-2xl font-bold text-trust-900">החברים שלי</h1>
        <p className="text-trust-600">
          נהלו את רשת החברים שלכם — הוסיפו, אשרו בקשות וגלו המלצות
        </p>
      </div>
      <FriendsPanel
        friends={friends}
        requests={requests}
        isLoggedIn={!!user}
      />
    </div>
  );
}
