import type { TranslationDict } from "./get-dictionary";

export type ApiErrorKey = keyof TranslationDict["api"];

export function apiError(key: ApiErrorKey) {
  return { errorKey: key };
}

export function resolveApiError(
  data: { errorKey?: string; error?: string },
  t: TranslationDict,
  fallback: string
): string {
  if (data.errorKey && data.errorKey in t.api) {
    return t.api[data.errorKey as ApiErrorKey];
  }
  return data.error || fallback;
}
