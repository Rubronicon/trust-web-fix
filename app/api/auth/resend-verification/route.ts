import { NextResponse } from "next/server";
import { resendVerificationEmail } from "@/lib/email-verification";
import { apiError } from "@/lib/i18n/api-errors";

export async function POST(request: Request) {
  try {
    const { email } = await request.json();
    const normalized = String(email ?? "").trim().toLowerCase();
    if (!normalized) {
      return NextResponse.json(apiError("missingFields"), { status: 400 });
    }

    const result = await resendVerificationEmail(normalized);

    if (result === "notFound") {
      return NextResponse.json(apiError("notFound"), { status: 404 });
    }
    if (result === "alreadyVerified") {
      return NextResponse.json(apiError("emailAlreadyVerified"), { status: 400 });
    }
    if (result === "failed") {
      return NextResponse.json(apiError("verifyEmailFailed"), { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(apiError("verifyEmailFailed"), { status: 500 });
  }
}
