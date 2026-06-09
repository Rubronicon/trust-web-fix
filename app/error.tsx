"use client";

import { useTranslations } from "@/components/LocaleProvider";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations();

  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center">
      <h1 className="mb-4 text-2xl font-bold text-trust-900">{t.error.title}</h1>
      <p className="mb-6 text-trust-600">{t.error.message}</p>
      <button onClick={reset} className="btn-primary">
        {t.error.retry}
      </button>
      {process.env.NODE_ENV === "development" && (
        <pre className="mt-6 text-left text-xs text-red-600 overflow-auto">
          {error.message}
        </pre>
      )}
    </div>
  );
}
