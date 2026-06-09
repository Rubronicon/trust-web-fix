# Trust Android app (Capacitor)

The Android app wraps the live Trust site in a native WebView, synced to production.

## Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [Android Studio](https://developer.android.com/studio) with SDK 34+
- Java 17

## Setup

```bash
npm install
npm run cap:init
npm run cap:sync
npm run cap:open:android
```

In Android Studio: **Build → Build Bundle(s) / APK(s) → Build APK(s)**.

## Development against local site

1. Run `npm run dev`
2. Set `CAPACITOR_SERVER_URL=http://10.0.2.2:3000` (Android emulator) or your LAN IP
3. Run `npm run cap:sync`

## Production

Set your live Cloudflare Workers URL (or custom domain) before building the APK:

```bash
# Windows PowerShell
$env:CAPACITOR_SERVER_URL="https://trust.your-subdomain.workers.dev"
npm run cap:sync
```

By default `capacitor.config.ts` uses `CAPACITOR_SERVER_URL`. Update it when the production URL changes, then:

```bash
npm run cap:sync
```

## Scripts

| Script | Description |
|--------|-------------|
| `cap:init` | Add Android platform (first time) |
| `cap:sync` | Sync web assets and config to Android |
| `cap:open:android` | Open project in Android Studio |
