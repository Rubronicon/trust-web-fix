# Trust — רשת חברתית להמלצות על אנשי מקצוע

גרסת הדגמה של **Trust** — פלטפורמה חברתית בעברית שמחברת בין חברים להמלצות על אנשי מקצוע בכל תחום.

**הכל self-contained** — מסד נתונים SQLite מקומי, ללא שירותים חיצוניים.

## התחלה מהירה

```bash
npm install
npm run db:setup
npm run dev
```

פתחו [http://localhost:3000](http://localhost:3000)

> **Windows SSL:** `$env:NODE_OPTIONS="--use-system-ca"; npm install`

### חשבון דמו

| אימייל | סיסמה |
|--------|--------|
| yuli@trust.app | demo1234 |

## מה כלול

| תכונה | תיאור |
|--------|--------|
| **חיפוש** | חיפוש + סינון + מיון |
| **פיד** | המלצות מחברים |
| **חברים** | הוספה, בקשות, אישור |
| **הרשמה/התחברות** | NextAuth + סיסמה |
| **מסד נתונים** | SQLite (קובץ `prisma/dev.db`) |

## לוגו

| קובץ | שימוש |
|------|--------|
| `public/logo.svg` | וקטורי — לעריכה ב-Figma/Illustrator |
| `public/logo.png` | PNG 512×512 — לשיתוף והחלפה |

ליצירת PNG מחדש: `npm run logo:export`

## מבנה טכני

- **Next.js 15** — App Router
- **SQLite + Prisma** — מסד נתונים מקומי
- **NextAuth** — התחברות עם אימייל וסיסמה
- **Tailwind CSS** — עיצוב סגול+טורקיז

## פקודות

```bash
npm run dev        # הפעלת שרת פיתוח
npm run db:setup   # יצירת DB + נתוני דמו
npm run db:seed    # איפוס נתוני דמו
npm run logo:export # יצירת logo.png
```

## שיתוף עם הבוס

**מהיר:** `npx localtunnel --port 3000`

**קבוע:** פרסמו ב-[Vercel](https://vercel.com) — הוסיפו `DATABASE_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL` ב-Environment Variables.
