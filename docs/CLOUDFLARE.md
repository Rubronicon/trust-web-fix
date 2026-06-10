# Deploy Trust on Cloudflare Workers

Host Trust on Cloudflare’s **free tier** — generous bandwidth, global CDN, and no Netlify credits.

| Service | Cost |
|---------|------|
| Cloudflare Workers (free) | $0 — 100k requests/day |
| Turso database | Free tier |
| Custom domain on Cloudflare | $0 |

---

## Architecture

```
Users → Cloudflare Edge → Workers (Next.js via OpenNext) → Turso
```

Trust uses **Turso** for the database (same as before). Cloudflare only hosts the app.

---

## Part 1 — Prerequisites

1. A [Cloudflare account](https://dash.cloudflare.com/sign-up)
2. Your code on **GitHub** ([trustcompanyil/trustwebdemo](https://github.com/trustcompanyil/trustwebdemo))
3. A **Turso** database with `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN`
4. A random secret for auth:

```bash
openssl rand -base64 32
```

---

## Part 2 — Deploy via Cloudflare Dashboard (recommended)

### 1. Create a Worker from Git

1. Go to [dash.cloudflare.com](https://dash.cloudflare.com)
2. **Workers & Pages → Create → Import a repository**
3. Connect GitHub and select **trustwebdemo**
4. Configure build settings:

| Setting | Value |
|---------|-------|
| **Framework preset** | None (or Next.js if offered) |
| **Build command** | `npm run build:cloudflare` |
| **Deploy command** | `npx wrangler deploy` (or leave default) |
| **Root directory** | `/` |

> If Cloudflare auto-detects Next.js and sets `npm run build`, change it to `npm run build:cloudflare`.

### 2. Add environment variables (runtime — required for login/signup)

> **Login or sign-up failing?** This is almost always missing **runtime** secrets. Build variables only exist during `npm run build:cloudflare` — they are **not** available when users visit the site. You must add the same values under **Settings → Variables and secrets** (runtime).

| Where in Cloudflare | Used when | Needed for live site? |
|---------------------|-----------|------------------------|
| **Settings → Builds → Build variables** | `npm run build:cloudflare` only | Build + Turso seed |
| **Settings → Variables and secrets** | Every user request | **Yes — login, sign-up, database** |

Open `/api/health` on your live URL. If `tursoUrl` or `tursoToken` is `false`, add them under **Variables and secrets** (not only Builds), then redeploy.

In the project → **Settings → Variables and secrets**, add:

| Variable | Value | Secret? |
|----------|-------|---------|
| `TURSO_DATABASE_URL` | `libsql://your-db.turso.io` | No |
| `TURSO_AUTH_TOKEN` | your Turso token | **Yes** |
| `NEXTAUTH_SECRET` | output of `openssl rand -base64 32` | **Yes** |
| `NODE_VERSION` | `22` (recommended) or `20` | No — use `22` if possible; repo pins Wrangler 4.86 for Node 20 compatibility |

Do **not** set `NEXTAUTH_URL` yet — you need the deployed URL first.

### 3. Deploy

Click **Deploy**. The first build may take a few minutes.

### 4. Set NEXTAUTH_URL

After the first successful deploy, copy your Worker URL (e.g. `https://trust.your-subdomain.workers.dev`).

Add another variable:

| Variable | Value |
|----------|-------|
| `NEXTAUTH_URL` | `https://trust.your-subdomain.workers.dev` |

Redeploy (push a commit or click **Retry deployment**).

### 5. Verify

Open:

- `https://your-worker-url.workers.dev` — homepage
- `https://your-worker-url.workers.dev/api/health` — should show env flags as `true`

---

## Part 3 — Custom domain (optional)

1. In your Worker project → **Settings → Domains & routes**
2. **Add custom domain** → e.g. `trust.yourdomain.com`
3. If the domain is on Cloudflare DNS, it configures automatically
4. Update `NEXTAUTH_URL` to `https://trust.yourdomain.com`
5. Redeploy

---

## Part 4 — Deploy from your computer (CLI)

```bash
# One-time login
npx wrangler login

# Copy local env for preview (optional)
cp .dev.vars.example .dev.vars
# Edit .dev.vars with your Turso + auth values

# Preview locally in Workers runtime
npm run preview:cloudflare

# Deploy to Cloudflare
npm run deploy:cloudflare
```

Set production secrets via Wrangler (instead of dashboard):

```bash
npx wrangler secret put TURSO_AUTH_TOKEN
npx wrangler secret put NEXTAUTH_SECRET
```

Plain vars can go in `wrangler.jsonc` under `"vars"` or in the dashboard.

---

## Environment variables reference

| Variable | Required | Notes |
|----------|----------|-------|
| `TURSO_DATABASE_URL` | Yes | `libsql://...` from Turso dashboard |
| `TURSO_AUTH_TOKEN` | Yes | Turso auth token |
| `NEXTAUTH_SECRET` | Yes | Long random string |
| `NEXTAUTH_URL` | Yes | Exact public URL (with `https://`) |
| `SEED_DEMO_DATA` | No | Set `false` to skip demo users on deploy (demo data seeds by default) |

---

## Demo logins (if seeded)

- User: `yuli@trust.app` / `demo1234`
- Admin: `trustadmin` / `admin` (legacy username `trsutadmin` also works)

---

## Troubleshooting

### Build fails — worker too large

The free plan limits Workers to ~3 MiB gzipped. If the build exceeds this:

1. Check build logs for bundle size
2. Consider Cloudflare Workers Paid ($5/mo) for a 10 MiB limit
3. Or trim heavy dependencies

### Site shows 500 Internal Server Error

1. Open `https://your-worker-url.workers.dev/api/health`
2. If `tursoUrl` or `tursoToken` is `false` → add **runtime** variables (see step 2 above), not only **Build** variables under Settings → Builds
3. If env vars are `true` but `database` has an error → check Turso token and that build logs show “Seed complete”
4. Set `NEXTAUTH_URL` to your exact Worker URL and redeploy

### Login or sign-up doesn’t work

1. Open `https://your-worker-url.workers.dev/api/health` — look at `checks` and `hints`
2. Open `/api/auth/diagnose` for a deeper check (database + bcrypt)
3. Confirm all three runtime values are set under **Variables and secrets**:
   - `TURSO_DATABASE_URL`
   - `TURSO_AUTH_TOKEN` (secret)
   - `NEXTAUTH_SECRET` (secret)
4. Set `NEXTAUTH_URL` to the exact URL in the browser (with `https://`)
5. **Redeploy** after changing any variable — saving alone is not enough

Common mistake: Turso and auth secrets added only under **Build variables**. The build succeeds (and seeds Turso), but login fails because the live Worker has no database credentials.

### Database errors

- Confirm Turso credentials in Cloudflare env vars
- Run schema sync locally: `npm run db:sync-turso`

### Build fails: `Could not resolve "@libsql/isomorphic-ws"`

Known OpenNext + Turso/Prisma bundling issue. OpenNext must copy the `workerd` entry (`web.mjs`) for `@libsql/isomorphic-ws` into `.open-next/server-functions/.../node_modules/`. If only `package.json` is copied, esbuild fails with `./web.mjs was not found`.

This repo fixes it three ways:

1. `serverExternalPackages` in `next.config.ts` lists all `@libsql/*` packages used by Prisma
2. `package.json` `overrides` dedupe nested `@libsql/client` inside `@prisma/adapter-libsql`
3. `scripts/patch-opennext-workerd.mjs` runs before OpenNext build (via `npm run build:cloudflare`) to force-copy workerd files

Build command must be `npm run build:cloudflare`. If you build locally on Windows, use WSL/Linux Node or the patch script (Windows path separators can also break the copy).

### Deploy fails: `Wrangler requires at least Node.js v22.0.0`

Wrangler 4.87+ requires Node 22. This repo pins **Wrangler 4.86.0** so deploy works on Node 20.

If you still see this error after pulling latest `main`, either:

1. **Redeploy** so `npm ci` installs Wrangler 4.86 (not 4.99), or
2. In **Settings → Builds → Build variables**, set `NODE_VERSION` to `22` (or delete `NODE_VERSION=20` to use the default 22.16.0).

> Build variables live under **Settings → Builds**, not only **Variables and secrets** (runtime).

### `process.env` empty at runtime

`wrangler.jsonc` uses `compatibility_date: "2025-04-01"` so `process.env` is populated from Cloudflare bindings. Don’t use an earlier date.

---

## Updating the site

Push to `main` on GitHub — Cloudflare rebuilds automatically.

Or from CLI:

```bash
npm run deploy:cloudflare
```

---

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run build:cloudflare` | Turso sync + OpenNext build (CI) |
| `npm run preview:cloudflare` | Local preview in Workers runtime |
| `npm run deploy:cloudflare` | Build + deploy to Cloudflare |
