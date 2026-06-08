import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const { email, password, fullName } = await request.json();

    if (!email || !password || !fullName) {
      return NextResponse.json(
        { error: "חסרים שדות חובה" },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "הסיסמה חייבת להכיל לפחות 6 תווים" },
        { status: 400 }
      );
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "כתובת האימייל כבר רשומה" },
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const avatarChar = fullName.trim().charAt(0) || "?";

    await prisma.user.create({
      data: { email, passwordHash, fullName, avatarChar },
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "שגיאה בהרשמה" },
      { status: 500 }
    );
  }
}
