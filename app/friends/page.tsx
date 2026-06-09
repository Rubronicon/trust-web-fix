import FriendsPageContent from "@/components/FriendsPageContent";
import { getCurrentUser, getFriends, getFriendRequests } from "@/lib/data";
import { safeLoad } from "@/lib/safe-data";
import type { Friendship, Profile } from "@/lib/types";

export default async function FriendsPage() {
  const user = await safeLoad("FriendsPage getCurrentUser", getCurrentUser, null as Profile | null);
  const [friends, requests] = await Promise.all([
    safeLoad("FriendsPage getFriends", () => getFriends(user?.id), [] as Friendship[]),
    safeLoad("FriendsPage getFriendRequests", getFriendRequests, [] as Friendship[]),
  ]);

  return (
    <FriendsPageContent
      friends={friends}
      requests={requests}
      isLoggedIn={!!user}
    />
  );
}
