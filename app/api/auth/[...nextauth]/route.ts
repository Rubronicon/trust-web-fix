import NextAuth from "next-auth";
import type { NextRequest } from "next/server";
import { getAuthOptions } from "@/lib/auth";
import { ensureProductionAuthUrl } from "@/lib/runtime-env";

type RouteContext = { params: Promise<{ nextauth: string[] }> };
type NextAuthHandler = ReturnType<typeof NextAuth>;

let handler: NextAuthHandler | null = null;

function getHandler(req: NextRequest): NextAuthHandler {
  ensureProductionAuthUrl(req.url);
  if (!handler) {
    handler = NextAuth(getAuthOptions());
  }
  return handler;
}

async function withAuthUrl(req: NextRequest, context: RouteContext) {
  return getHandler(req)(req, context);
}

export async function GET(req: NextRequest, context: RouteContext) {
  return withAuthUrl(req, context);
}

export async function POST(req: NextRequest, context: RouteContext) {
  return withAuthUrl(req, context);
}
