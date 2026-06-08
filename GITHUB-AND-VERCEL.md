# העלאה ל-GitHub ופריסה ב-Vercel

## הקובץ המוכן

`Trust-for-GitHub.zip` — עותק נקי של הפרויקט (בלי `node_modules`, `.next`, סיסמאות).

---

## שלב 1: GitHub (הדרך הקלה)

GitHub לא מאפשר להעלות תיקיות דרך האתר — צריך **Git** (פקודה אחת בטרמינל).

### א. צרו repo ריק ב-GitHub

1. היכנסו ל-[github.com/new](https://github.com/new)
2. שם: `trust` (או כל שם)
3. **Public** או Private
4. **אל** תסמנו "Add README" — repo ריק
5. לחצו **Create repository**

### ב. העלו את הקוד (בטרמינל)

פתחו PowerShell בתיקיית הפרויקט (או חלצו את ה-ZIP קודם):

```powershell
cd "c:\Users\julie\OneDrive\Documents\Trust"

git init
git add .
git commit -m "Initial Trust demo"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/trust.git
git push -u origin main
```

החליפו `YOUR_USERNAME/trust` בכתובת ש-GitHub נתן לכם.

---

## שלב 2: Vercel

1. [vercel.com](https://vercel.com) → התחברות עם GitHub
2. **Add New → Project** → בחרו את `trust`
3. **Environment Variables** — הוסיפו:

| Name | Value |
|------|--------|
| `NEXTAUTH_SECRET` | מחרוזת אקראית ארוכה (למשל מ-[generate-secret.vercel.app](https://generate-secret.vercel.app)) |
| `NEXTAUTH_URL` | `https://YOUR-APP.vercel.app` (אחרי הדיפלוי — אפשר לעדכן) |
| `DATABASE_URL` | `file:./dev.db` |

4. **Deploy**

5. אחרי הדיפלוי — ב-Vercel → Settings → Environment Variables עדכנו `NEXTAUTH_URL` ל-URL האמיתי של האתר.

6. **Build Command** (אם צריך): הוסיפו בסקריפט build:
   `prisma db push && prisma db seed && next build`
   או הגדירו ב-Vercel → Settings → Build & Development:
   - Build Command: `npx prisma db push && npx prisma db seed && next build`

---

## הערה על מסד הנתונים ב-Vercel

SQLite מקומי עובד מצוין על המחשב שלכם. ב-Vercel השרתים זמניים — לדמו קבוע מומלץ בעתיד לעבור ל-[Turso](https://turso.tech) (חינמי). לבינתיים הדיפלוי יציג את האתר; הרשמה/חברים עשויים לדרוש DB מארח.

---

## חלופה: שיתוף מהיר בלי GitHub

```powershell
npx localtunnel --port 3000
```

שלחו לבוס את הקישור — המחשב שלכם צריך להישאר דלוק.
