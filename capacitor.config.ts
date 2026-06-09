import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "app.trust.demo",
  appName: "Trust",
  webDir: "out",
  // Points the APK WebView at your live site. Set CAPACITOR_SERVER_URL when building.
  server: {
    url: process.env.CAPACITOR_SERVER_URL || "https://trust.YOUR_SUBDOMAIN.workers.dev",
    cleartext: false,
  },
  android: {
    allowMixedContent: false,
  },
};

export default config;
