/** True when NEXTAUTH_URL points at local dev, not the live site. */
export function isLocalAuthUrl(url: string | undefined): boolean {
  if (!url) return true;
  return /localhost|127\.0\.0\.1/i.test(url);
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
}

export function getEffectiveAuthUrl(): string | null {
  const url = process.env.NEXTAUTH_URL;
  if (!url || isLocalAuthUrl(url)) return null;
  return url;
}
