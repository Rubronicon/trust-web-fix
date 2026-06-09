"use client";

import FriendsPanel from "@/components/FriendsPanel";
import PageHeader from "@/components/PageHeader";
import { useTranslations } from "@/components/LocaleProvider";
import type { Friendship } from "@/lib/types";

export default function FriendsPageContent({
  friends,
  requests,
  isLoggedIn,
}: {
  friends: Friendship[];
  requests: Friendship[];
  isLoggedIn: boolean;
}) {
  const t = useTranslations();

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <PageHeader title={t.friends.pageTitle} subtitle={t.friends.pageSubtitle} />
      <FriendsPanel friends={friends} requests={requests} isLoggedIn={isLoggedIn} />
    </div>
  );
}
