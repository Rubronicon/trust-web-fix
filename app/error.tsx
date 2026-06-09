"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center">
      <h1 className="mb-4 text-2xl font-bold text-trust-900">משהו השתבש</h1>
      <p className="mb-6 text-trust-600">
        אירעה שגיאה בטעינת הדף. נסו שוב בעוד רגע.
      </p>
      <button onClick={reset} className="btn-primary">
        נסו שוב
      </button>
      {process.env.NODE_ENV === "development" && (
        <pre className="mt-6 text-left text-xs text-red-600 overflow-auto">
          {error.message}
        </pre>
      )}
    </div>
  );
}
