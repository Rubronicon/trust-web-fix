"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "@/components/LocaleProvider";
function VerifyEmailContent() {
  const t = useTranslations();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");

  useEffect(() => {
    if (!token) {
      setStatus("error");
      return;
    }

    fetch(`/api/auth/verify-email?token=${encodeURIComponent(token)}`)
      .then(async (res) => {
        if (res.ok) {
          setStatus("success");
          return;
        }
        setStatus("error");
      })
      .catch(() => setStatus("error"));
  }, [token]);

  return (
    <div className="card max-w-md mx-auto text-center animate-fade-in">
      {status === "loading" && (
        <>
          <h1 className="mb-2 text-xl font-semibold text-trust-900">
            {t.auth.verifyEmailTitle}
          </h1>
          <p className="text-sm text-trust-500">{t.auth.loading}</p>
        </>
      )}
      {status === "success" && (
        <>
          <h1 className="mb-2 text-xl font-semibold text-trust-900">
            {t.auth.verifyEmailSuccess}
          </h1>
          <p className="mb-6 text-sm text-trust-600">{t.auth.verifyEmailSuccessHint}</p>
          <Link href="/auth/login" className="btn-primary inline-block">
            {t.auth.loginBtn}
          </Link>
        </>
      )}
      {status === "error" && (
        <>
          <h1 className="mb-2 text-xl font-semibold text-trust-900">
            {t.auth.verifyEmailFailed}
          </h1>
          <p className="mb-6 text-sm text-trust-600">{t.auth.verifyEmailFailedHint}</p>
          <Link href="/auth/login" className="btn-primary inline-block">
            {t.auth.loginBtn}
          </Link>
        </>
      )}
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-16 sm:px-6">
      <Suspense fallback={null}>
        <VerifyEmailContent />
      </Suspense>
    </div>
  );
}
