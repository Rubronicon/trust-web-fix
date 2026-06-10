/** True when NEXTAUTH_URL points at local dev, not the live site. */
export function isLocalAuthUrl(url: string | undefined): boolean {
  if (!url) return true;
  return /localhost|127\.0\.0\.1/i.test(url);
}

export type RuntimeConfigStatus = {
  tursoUrl: boolean;
  tursoToken: boolean;
  databaseReady: boolean;
  nextAuthSecret: boolean;
  nextAuthUrl: string | null;
  authUrlLooksLocal: boolean;
  authReady: boolean;
};

/** Snapshot of env vars required for login/signup (after Cloudflare populates process.env). */
export function getRuntimeConfigStatus(): RuntimeConfigStatus {
  const tursoUrl = Boolean(process.env.TURSO_DATABASE_URL);
  const tursoToken = Boolean(process.env.TURSO_AUTH_TOKEN);
  const nextAuthSecret = Boolean(process.env.NEXTAUTH_SECRET);
  const nextAuthUrl = process.env.NEXTAUTH_URL ?? null;

  return {
    tursoUrl,
    tursoToken,
    databaseReady: tursoUrl && tursoToken,
    nextAuthSecret,
    nextAuthUrl,
    authUrlLooksLocal: isLocalAuthUrl(nextAuthUrl ?? undefined),
    authReady: tursoUrl && tursoToken && nextAuthSecret,
  };
}

/**
 * Cloudflare Workers often bake NEXTAUTH_URL=http://localhost:3000 at build time.
 * NextAuth needs the real public origin or sign-in / CSRF will fail.
 */
export function ensureProductionAuthUrl(requestUrl: string): void {
  if (process.env.NODE_ENV !== "production") return;

  const origin = new URL(requestUrl).origin;
  const current = process.env.NEXTAUTH_URL;

  if (isLocalAuthUrl(current)) {
    process.env.NEXTAUTH_URL = origin;
  }

  // NextAuth v4: trust the request host on Cloudflare (workers.dev or custom domain).
  process.env.AUTH_TRUST_HOST = "true";
}

export function getEffectiveAuthUrl(): string | null {
  const url = process.env.NEXTAUTH_URL;
  if (!url || isLocalAuthUrl(url)) return null;
  return url;
}

export function getRuntimeConfigHints(status: RuntimeConfigStatus): string[] {
  const hints: string[] = [];

  if (!status.tursoUrl || !status.tursoToken) {
    hints.push(
      "Add TURSO_DATABASE_URL and TURSO_AUTH_TOKEN under Workers → Settings → Variables and secrets (runtime), not only under Builds."
    );
  }
  if (!status.nextAuthSecret) {
    hints.push(
      "Add NEXTAUTH_SECRET as a Worker secret under Variables and secrets (runtime). Generate with: openssl rand -base64 32"
    );
  }
  if (status.authUrlLooksLocal) {
    hints.push(
      "Set NEXTAUTH_URL to your exact live URL (e.g. https://trustglobal.<subdomain>.workers.dev), then redeploy."
    );
  }

  return hints;
}
