import NextAuth from "next-auth";
import type { NextRequest } from "next/server";
import { getAuthOptions } from "@/lib/auth";
import { ensureProductionAuthUrl } from "@/lib/runtime-env";

type RouteContext = { params: Promise<{ nextauth: string[] }> };

let cachedHandler: ReturnType<typeof NextAuth> | null = null;

function getHandler(req: NextRequest): ReturnType<typeof NextAuth> {
  ensureProductionAuthUrl(req.url);
  if (!cachedHandler) {
    cachedHandler = NextAuth(getAuthOptions());
  }
  return cachedHandler;
}

export async function GET(req: NextRequest, context: RouteContext) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (getHandler(req) as any)(req, context);
}

export async function POST(req: NextRequest, context: RouteContext) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (getHandler(req) as any)(req, context);
}
