import type { Metadata } from "next";
import { Heebo, Noto_Sans_Arabic, Noto_Sans_Ethiopic } from "next/font/google";
import NavbarWrapper from "@/components/NavbarWrapper";
import MobileBottomNav from "@/components/MobileBottomNav";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import PwaInstallPrompt from "@/components/PwaInstallPrompt";
import SessionProvider from "@/components/SessionProvider";
import { LocaleProvider } from "@/components/LocaleProvider";
import { getServerI18n } from "@/lib/i18n/server";
import "./globals.css";

const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  variable: "--font-heebo",
});

const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
  weight: ["400", "500", "600", "700"],
});

const notoEthiopic = Noto_Sans_Ethiopic({
  subsets: ["ethiopic"],
  variable: "--font-ethiopic",
  weight: ["400", "500", "600", "700"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getServerI18n();
  return {
    title: t.meta.title,
    description: t.meta.description,
    manifest: "/manifest.json",
    appleWebApp: {
      capable: true,
      statusBarStyle: "default",
      title: "Trust",
    },
    viewport: {
      width: "device-width",
      initialScale: 1,
      viewportFit: "cover",
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { locale, dir } = await getServerI18n();

  const fontClass =
    locale === "ar"
      ? "font-arabic"
      : locale === "am"
        ? "font-ethiopic"
        : "font-heebo";

  return (
    <html lang={locale} dir={dir} className={locale === "ar" ? "locale-ar" : locale === "he" ? "locale-he" : ""}>
      <body className={`${heebo.variable} ${notoArabic.variable} ${notoEthiopic.variable} ${fontClass}`}>
        <SessionProvider>
          <LocaleProvider locale={locale}>
            <div className="flex min-h-screen flex-col">
              <NavbarWrapper />
              <main className="flex-1 mobile-main-pad md:pb-0">{children}</main>
              <Footer />
              <MobileBottomNav />
              <PwaInstallPrompt />
              <ChatWidget />
            </div>
          </LocaleProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
