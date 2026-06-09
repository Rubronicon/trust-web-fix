"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "@/components/LocaleProvider";
import { resolveApiError } from "@/lib/i18n/api-errors";
import type { Friendship, Profile } from "@/lib/types";

function Avatar({ char, className = "" }: { char: string; className?: string }) {
  return (
    <div
      className={`flex items-center justify-center rounded-full bg-gradient-to-br from-trust-200 to-calm-200 font-bold text-trust-700 ${className}`}
    >
      {char}
    </div>
  );
}

export default function FriendsPanel({
  friends: initialFriends,
  requests: initialRequests,
  isLoggedIn,
}: {
  friends: Friendship[];
  requests: Friendship[];
  isLoggedIn: boolean;
}) {
  const t = useTranslations();
  const router = useRouter();
  const [friends, setFriends] = useState(initialFriends);
  const [requests, setRequests] = useState(initialRequests);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Profile[]>([]);
  const [message, setMessage] = useState("");

  const friendIds = new Set(friends.map((f) => f.friend?.id));

  async function handleSearch(q: string) {
    setSearchQuery(q);
    if (q.length < 2) {
      setSearchResults([]);
      return;
    }

    if (!isLoggedIn) return;

    const res = await fetch(`/api/users/search?q=${encodeURIComponent(q)}`);
    if (res.ok) {
      const users = await res.json();
      setSearchResults(users.filter((u: Profile) => !friendIds.has(u.id)));
    }
  }

  async function sendRequest(userId: string) {
    if (!isLoggedIn) {
      setMessage(t.friends.loginToAdd);
      return;
    }

    const res = await fetch("/api/friends", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ addresseeId: userId }),
    });

    if (!res.ok) {
      const data = await res.json();
      setMessage(resolveApiError(data, t, t.friends.requestFailed));
    } else {
      setMessage(t.friends.requestSent);
      setSearchResults([]);
      setSearchQuery("");
    }
  }

  async function respondToRequest(id: string, accept: boolean) {
    if (!isLoggedIn) return;

    const res = await fetch(`/api/friends/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: accept ? "accept" : "decline" }),
    });

    if (res.ok) {
      const req = requests.find((r) => r.id === id);
      if (accept && req) {
        setFriends([...friends, { ...req, status: "accepted" }]);
      }
      setRequests(requests.filter((r) => r.id !== id));
      router.refresh();
    }
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {!isLoggedIn && (
        <div className="card bg-gradient-to-l from-trust-50 to-calm-50 border-calm-200">
          <p className="text-sm text-trust-700">
            <a href="/auth/login" className="font-medium text-calm-600 hover:underline">
              {t.friends.loginPrompt}
            </a>{" "}
            {t.friends.loginPromptRest}
          </p>
        </div>
      )}

      {message && (
        <p className="text-sm text-sage-700 bg-sage-50 rounded-lg px-4 py-2 animate-fade-in">
          {message}
        </p>
      )}

      {requests.length > 0 && (
        <section>
          <h2 className="mb-4 text-lg font-bold text-trust-900">
            {t.friends.requests} ({requests.length})
          </h2>
          <div className="space-y-3">
            {requests.map((req) => (
              <div
                key={req.id}
                className="card flex items-center justify-between !p-4 animate-slide-up"
              >
                <div className="flex items-center gap-3">
                  <Avatar char={req.friend?.avatarChar || "?"} className="h-10 w-10 text-sm" />
                  <span className="font-medium text-trust-800">
                    {req.friend?.fullName}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => respondToRequest(req.id, true)}
                    className="rounded-lg bg-sage-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-sage-600 transition-colors"
                  >
                    {t.friends.approve}
                  </button>
                  <button
                    onClick={() => respondToRequest(req.id, false)}
                    className="rounded-lg border border-trust-200 px-3 py-1.5 text-xs font-medium text-trust-600 hover:bg-trust-50 transition-colors"
                  >
                    {t.friends.decline}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="mb-4 text-lg font-bold text-trust-900">
          {t.friends.addFriend} ({friends.length} {t.friends.friendsCount})
        </h2>
        <input
          type="search"
          placeholder={t.friends.searchPlaceholder}
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          disabled={!isLoggedIn}
          className="w-full rounded-xl border border-trust-200 bg-white px-4 py-2.5 text-sm focus:border-calm-400 focus:outline-none focus:ring-2 focus:ring-calm-200 mb-3 disabled:opacity-50"
        />
        {searchResults.length > 0 && (
          <div className="card !p-2 space-y-1">
            {searchResults.map((user) => (
              <div
                key={user.id}
                className="flex items-center justify-between rounded-lg px-3 py-2 hover:bg-trust-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Avatar char={user.avatarChar} className="h-8 w-8 text-xs" />
                  <span className="text-sm font-medium text-trust-800">
                    {user.fullName}
                  </span>
                </div>
                <button
                  onClick={() => sendRequest(user.id)}
                  className="text-xs font-medium text-calm-600 hover:text-calm-700"
                >
                  {t.friends.add}
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-4 text-lg font-bold text-trust-900">{t.friends.myFriends}</h2>
        {friends.length === 0 ? (
          <div className="card text-center py-8">
            <p className="text-trust-500">{t.friends.noFriends}</p>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 stagger-children">
            {friends.map((f) => (
              <div
                key={f.id}
                className="card flex items-center gap-3 !p-4 animate-slide-up hover:border-calm-200 transition-colors"
              >
                <Avatar char={f.friend?.avatarChar || "?"} className="h-12 w-12" />
                <div>
                  <p className="font-medium text-trust-800">{f.friend?.fullName}</p>
                  <p className="text-xs text-sage-600">{t.friends.friendStatus}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
