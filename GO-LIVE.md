# Trust — פרסום קבוע לאתר חי

מדריך להפעלת Trust כ**אתר אמיתי וקבוע** — הרשמה, התחברות, חברים והמלצות לכל המשתמשים.

**קוד:** [github.com/trustcompanyil/trustwebdemo](https://github.com/trustcompanyil/trustwebdemo)

---

## ארכיטקטורה (חינם)

| שכבה | שירות | תפקיד |
|------|--------|--------|
| קוד | GitHub (`trustcompanyil`) | ניהול גרסאות |
| אחסון | Cloudflare Workers (מומלץ), Netlify או Vercel | האתר החי 24/7 |
| מסד נתונים | [Turso](https://turso.tech) | משתמשים, חברים, המלצות |

אין תלות ב-Supabase או במחשב שלכם.

---

## שלב 1: Turso (מסד נתונים קבוע)

1. הירשמו ב-[turso.tech](https://turso.tech) (GitHub)
2. **Create database** → שם: `trust-production`
3. מהדשבורד, העתיקו:
   - **URL** → `TURSO_DATABASE_URL` (מתחיל ב-`libsql://`)
   - **Token** → `TURSO_AUTH_TOKEN`

> בפרודקשן **לא** נוצרים משתמשי דמו. משתמשים אמיתיים נרשמים ב-`/auth/signup`.

---

## שלב 2: Cloudflare Workers (מומלץ — חינם)

ראו מדריך מלא באנגלית: **[docs/CLOUDFLARE.md](docs/CLOUDFLARE.md)**

1. [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages → Import from Git**
2. בחרו **trustwebdemo**
3. Build command: `npm run build:cloudflare`
4. Deploy command: `npx wrangler deploy`
5. משתני סביבה: `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`

---

## שלב 2 (חלופי): Netlify

### חיבור

1. [app.netlify.com](https://app.netlify.com) → **Add new site → Import from Git**
2. GitHub → **trustcompanyil/trustwebdemo**
3. Build settings (אוטומטי מ-`netlify.toml`):
   - Build command: `npm run build:production`
   - Plugin: `@netlify/plugin-nextjs`

### משתני סביבה (חובה)

Site settings → **Environment variables**:

| Key | Value | הערות |
|-----|--------|--------|
| `TURSO_DATABASE_URL` | `libsql://xxx.turso.io` | מ-Turso → Connect |
| `TURSO_AUTH_TOKEN` | `eyJ...` | מ-Turso → Connect → Create token |
| `NEXTAUTH_SECRET` | מחרוזת אקראית 32+ תווים | [יצירה](https://generate-secret.vercel.app/32) |
| `NEXTAUTH_URL` | `https://YOUR-SITE.netlify.app` | עדכנו אחרי דיפלוי ראשון |

> **חשוב:** אל תגדירו `DATABASE_URL` ל-`libsql://` ב-Netlify — זה גורם לשגיאת build. רק `TURSO_DATABASE_URL` + `TURSO_AUTH_TOKEN`.

### דיפלוי

1. **Deploy site**
2. אחרי שהאתר עלה — העתיקו את ה-URL האמיתי
3. עדכנו `NEXTAUTH_URL` ל-URL המדויק
4. **Deploys → Trigger deploy → Clear cache and deploy**

### דומיין משלכם (אופציונלי)

Netlify → **Domain management** → Add custom domain (למשל `trust.co.il`)

עדכנו גם את `NEXTAUTH_URL` לדומיין החדש.

---

## שלב 3 (חלופה): Vercel

1. [vercel.com](https://vercel.com) → Import **trustwebdemo**
2. אותם משתני סביבה
3. Framework: Next.js (מזוהה אוטומטית)
4. Deploy

---

## אחרי העלייה לאוויר

1. גלשו ל-`/auth/signup` והירשמו כמשתמש ראשון (מנהל/מייסד)
2. שתפו את הקישור עם משתמשים
3. משתמשים יכולים: להירשם, להוסיף חברים, לראות המלצות, לחפש אנשי מקצוע

### מה נטען אוטומטית בפרודקשן

- 6 קטגוריות (בריאות, בית, משפט...)
- קטלוג התחלתי של אנשי מקצוע לדוגמה (ניתן להחליף/להרחיב בהמשך)

### מה **לא** נטען בפרודקשן

- משתמשי דמו עם סיסמה חלשה
- המלצות וחברויות מזויפות

---

## פיתוח מקומי

```powershell
npm install
npm run db:setup
npm run dev
```

דמו מקומי: `yuli@trust.app` / `demo1234`

---

## פתרון בעיות

| בעיה | פתרון |
|------|--------|
| התחברות לא עובדת | ודאו ש-`NEXTAUTH_URL` תואם בדיוק ל-URL של האתר |
| דף ריק / שגיאת DB | בדקו `TURSO_*` ב-Netlify, עשו Redeploy |
| Build נכשל | בדקו לוגים ב-Netlify → Deploy log |
