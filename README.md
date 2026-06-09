# Trust

רשת חברתית בעברית להמלצות על אנשי מקצוע — מפסיכיאטרים ועד אינסטלטורים. המלצות מאנשים שאתם באמת מכירים.

## פיתוח מקומי

```bash
npm install
npm run db:setup
npm run dev
```

פתחו [http://localhost:3000](http://localhost:3000)

**חשבון פיתוח:** `yuli@trust.app` / `demo1234`

## פרסום לאתר חי

ראו **[GO-LIVE.md](./GO-LIVE.md)** — מדריך מלא לפריסה קבועה ב-Netlify/Vercel + Turso.

**Repo:** [trustcompanyil/trustwebdemo](https://github.com/trustcompanyil/trustwebdemo)

## תכונות

- הרשמה והתחברות (NextAuth)
- חיפוש, סינון ומיון אנשי מקצוע
- פיד המלצות מחברים
- ניהול חברים ובקשות חברות
- מסד נתונים SQLite (מקומי) / Turso (פרודקשן)

## טכנולוגיות

- Next.js 15 · TypeScript · Tailwind CSS
- Prisma · SQLite / Turso
- NextAuth
