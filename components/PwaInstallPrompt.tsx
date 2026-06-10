"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "@/components/LocaleProvider";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export default function PwaInstallPrompt() {
  const t = useTranslations();
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("trust-pwa-dismissed")) return;

    function onBeforeInstall(e: Event) {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
      setVisible(true);
    }

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    return () => window.removeEventListener("beforeinstallprompt", onBeforeInstall);
  }, []);

  if (!visible || !deferred) return null;

  async function install() {
    await deferred!.prompt();
    setVisible(false);
    setDeferred(null);
  }

  function dismiss() {
    localStorage.setItem("trust-pwa-dismissed", "1");
    setVisible(false);
  }

  return (
    <div className="fixed bottom-20 inset-x-4 z-40 mx-auto max-w-md rounded-2xl border border-trust-200 bg-white p-4 shadow-lg md:bottom-6">
      <p className="mb-3 text-sm font-medium text-trust-900">{t.pwa.installTitle}</p>
      <div className="flex gap-2">
        <button type="button" onClick={install} className="btn-primary flex-1 !py-2 text-sm">
          {t.pwa.installBtn}
        </button>
        <button type="button" onClick={dismiss} className="btn-secondary !py-2 text-sm">
          {t.pwa.dismiss}
        </button>
      </div>
    </div>
  );
}
