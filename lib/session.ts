import { getServerSession } from "next-auth";
import type { Session } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function safeGetServerSession(): Promise<Session | null> {
  try {
    return (await getServerSession(authOptions)) ?? null;
  } catch (error) {
    console.error("getServerSession failed:", error);
    return null;
  }
}
