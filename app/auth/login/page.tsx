import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";
import { showDemoLoginHint } from "@/lib/env";

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-16 sm:px-6">
      <Suspense fallback={null}>
        <AuthForm mode="login" showDemoHint={showDemoLoginHint()} />
      </Suspense>
    </div>
  );
}
