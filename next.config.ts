import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  // OpenNext copies workerd-specific entry points for these packages into the bundle.
  // See: https://opennext.js.org/cloudflare/howtos/workerd
  serverExternalPackages: [
    "@prisma/client",
    ".prisma/client",
    "@libsql/client",
    "@libsql/isomorphic-ws",
    "@prisma/adapter-libsql",
  ],
};

export default nextConfig;

initOpenNextCloudflareForDev();
