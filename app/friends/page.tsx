import FriendsPageContent from "@/components/FriendsPageContent";
import { getCurrentUser, getFriends, getFriendRequests } from "@/lib/data";

export default async function FriendsPage() {
  const user = await getCurrentUser();
  const [friends, requests] = await Promise.all([
    getFriends(user?.id),
    getFriendRequests(),
  ]);

  return (
    <FriendsPageContent
      friends={friends}
      requests={requests}
      isLoggedIn={!!user}
    />
  );
}
