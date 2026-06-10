import { NextResponse } from "next/server";
import { verifyEmailToken } from "@/lib/email-verification";
import { apiError } from "@/lib/i18n/api-errors";

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token");
  if (!token) {
    return NextResponse.json(apiError("missingFields"), { status: 400 });
  }

  const ok = await verifyEmailToken(token);
  if (!ok) {
    return NextResponse.json(apiError("verifyEmailInvalid"), { status: 400 });
  }

  return NextResponse.json({ success: true });
}
