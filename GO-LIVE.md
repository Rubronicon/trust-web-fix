# פרסום Trust באינטרנט — מדריך שלב-אחר-שלב

## מה צריך (חינם)

1. **GitHub** — הקוד כבר שם: `trustcompanyil/trustwebdemo`
2. **Turso** — מסד נתונים חינמי ([turso.tech](https://turso.tech))
3. **Netlify** או **Vercel** — אחסון האתר

---

## שלב 1: Turso (מסד נתונים)

1. הירשמו ב-[turso.tech](https://turso.tech) (אפשר עם GitHub)
2. התקינו Turso CLI (אופציונלי) או השתמשו בלוח הבקרה
3. צרו database בשם `trust`
4. העתיקו:
   - **Database URL** → `TURSO_DATABASE_URL`
   - **Auth Token** → `TURSO_AUTH_TOKEN`

---

## שלב 2: Netlify (מומלץ — כבר מוגדר בפרויקט)

1. היכנסו ל-[app.netlify.com](https://app.netlify.com)
2. **Add new site → Import an existing project**
3. חברו GitHub → בחרו `trustcompanyil/trustwebdemo`
4. **Site settings → Environment variables** — הוסיפו:

| Key | Value |
|-----|--------|
| `TURSO_DATABASE_URL` | `libsql://....turso.io` |
| `TURSO_AUTH_TOKEN` | הטוקן מ-Turso |
| `DATABASE_URL` | `file:./dev.db` (נדרש ל-Prisma, לא בשימוש בפרודקשן) |
| `NEXTAUTH_SECRET` | מחרוזת אקראית ארוכה |
| `NEXTAUTH_URL` | `https://YOUR-SITE.netlify.app` (אחרי הדיפלוי) |

5. לחצו **Deploy site**
6. אחרי הדיפלוי — עדכנו `NEXTAUTH_URL` ל-URL האמיתי ועשו **Redeploy**

**חשבון דמו אחרי דיפלוי:** `yuli@trust.app` / `demo1234`

---

## שלב 3 (חלופה): Vercel

1. [vercel.com](https://vercel.com) → Import `trustwebdemo`
2. אותם משתני סביבה כמו למעלה
3. Deploy

---

## בדיקה מקומית לפני פרסום

```powershell
npm install
npm run db:setup
npm run dev
```

---

## שיתוף עם הבוס

שלחו את הקישור מ-Netlify/Vercel, למשל:
`https://trustwebdemo.netlify.app`
