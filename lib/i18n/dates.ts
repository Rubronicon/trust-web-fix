import type { TranslationDict } from "./get-dictionary";

export type DateLike = Date | string | number;

export function toDate(value: DateLike): Date {
  if (value instanceof Date) return value;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}

export function formatRelativeDate(date: DateLike, t: TranslationDict): string {
  const d = toDate(date);
  const now = new Date();
  const diffDays = Math.floor(
    (now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (diffDays === 0) return t.dates.today;
  if (diffDays === 1) return t.dates.yesterday;
  if (diffDays < 7) return t.dates.daysAgo.replace("{n}", String(diffDays));
  if (diffDays < 14) return t.dates.weekAgo;
  if (diffDays < 30) {
    return t.dates.weeksAgo.replace("{n}", String(Math.floor(diffDays / 7)));
  }
  return t.dates.monthsAgo.replace("{n}", String(Math.floor(diffDays / 30)));
}
