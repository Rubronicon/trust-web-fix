import { getServerSession } from "next-auth/next";
import type { Session } from "next-auth";
import { getAuthOptions } from "@/lib/auth";

export async function safeGetServerSession(): Promise<Session | null> {
  try {
    return (await getServerSession(getAuthOptions())) ?? null;
  } catch (error) {
    console.error("getServerSession failed:", error);
    return null;
  }
}
