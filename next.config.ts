import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  // OpenNext copies workerd-specific entry points for these packages into the bundle.
  // See: https://opennext.js.org/cloudflare/howtos/workerd
  serverExternalPackages: [
    "@prisma/client",
    ".prisma/client",
    "@prisma/adapter-libsql",
    "@libsql/client",
    "@libsql/core",
    "@libsql/hrana-client",
    "@libsql/isomorphic-fetch",
    "@libsql/isomorphic-ws",
  ],
};

export default nextConfig;

initOpenNextCloudflareForDev();
