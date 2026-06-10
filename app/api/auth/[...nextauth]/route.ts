import NextAuth from "next-auth";
import type { NextRequest } from "next/server";
import { authOptions } from "@/lib/auth";
import { ensureProductionAuthUrl } from "@/lib/runtime-env";

const handler = NextAuth(authOptions);

type RouteContext = { params: Promise<{ nextauth: string[] }> };

async function withAuthUrl(
  req: NextRequest,
  context: RouteContext,
  method: "GET" | "POST"
) {
  ensureProductionAuthUrl(req.url);
  return handler(req, context);
}

export async function GET(req: NextRequest, context: RouteContext) {
  return withAuthUrl(req, context, "GET");
}

export async function POST(req: NextRequest, context: RouteContext) {
  return withAuthUrl(req, context, "POST");
}
