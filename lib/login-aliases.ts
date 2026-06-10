/** Map short usernames to canonical login emails. */
export const LOGIN_EMAIL_ALIASES: Record<string, string> = {
  trustadmin: "trustadmin@trust.app",
  trsutadmin: "trustadmin@trust.app",
  admin: "trustadmin@trust.app",
  yuli: "yuli@trust.app",
  noa: "noa@trust.app",
  dani: "dani@trust.app",
  michal: "michal@trust.app",
  amit: "amit@trust.app",
  lior: "lior@trust.app",
  shira: "shira@trust.app",
};

export const ADMIN_LOGIN_USERNAMES = new Set([
  "trustadmin",
  "trsutadmin",
  "admin",
  "trustadmin@trust.app",
  "trsutadmin@trust.app",
]);

export function resolveLoginEmail(identifier: string): string {
  const normalized = identifier.trim().toLowerCase();
  if (LOGIN_EMAIL_ALIASES[normalized]) {
    return LOGIN_EMAIL_ALIASES[normalized];
  }
  if (!normalized.includes("@")) {
    return `${normalized}@trust.app`;
  }
  return normalized;
}

const ADMIN_CANONICAL_EMAIL = "trustadmin@trust.app";

export function isAdminLoginEmail(identifier: string): boolean {
  return resolveLoginEmail(identifier) === ADMIN_CANONICAL_EMAIL;
}
