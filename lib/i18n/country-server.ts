import { cookies } from "next/headers";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import {
  COUNTRY_COOKIE,
  DEFAULT_COUNTRY,
  isValidCountry,
  type CountryCode,
} from "@/lib/countries";

export async function getCountry(): Promise<CountryCode> {
  const session = await getServerSession(authOptions);
  if (session?.user?.id) {
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { country: true },
    });
    if (user?.country && isValidCountry(user.country)) {
      return user.country;
    }
  }

  const cookieStore = await cookies();
  const value = cookieStore.get(COUNTRY_COOKIE)?.value;
  if (value && isValidCountry(value)) return value;

  return DEFAULT_COUNTRY;
}
