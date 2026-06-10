"use client";

import { useState } from "react";
import { useTranslations } from "@/components/LocaleProvider";

export default function InviteFriendsCard() {
  const t = useTranslations();
  const [copied, setCopied] = useState(false);

  const inviteUrl =
    typeof window !== "undefined" ? window.location.origin : "";
  const inviteText = t.friends.inviteMessage.replace("{url}", inviteUrl);
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(inviteText)}`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(inviteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }

  async function shareNative() {
    if (navigator.share) {
      await navigator.share({ title: "Trust", text: inviteText, url: inviteUrl });
    } else {
      await copyLink();
    }
  }

  return (
    <div className="card mb-6 border-calm-200 bg-calm-50/50">
      <h3 className="mb-1 font-semibold text-trust-900">{t.friends.inviteTitle}</h3>
      <p className="mb-4 text-sm text-trust-600">{t.friends.inviteSubtitle}</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={shareNative} className="btn-primary !py-2 text-sm">
          {t.friends.inviteShare}
        </button>
        <button type="button" onClick={copyLink} className="btn-secondary !py-2 text-sm">
          {copied ? t.friends.inviteCopied : t.friends.inviteCopy}
        </button>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary !py-2 text-sm"
        >
          {t.friends.inviteWhatsApp}
        </a>
      </div>
    </div>
  );
}
