import type { Metadata } from "next";
import { Heebo } from "next/font/google";
import NavbarWrapper from "@/components/NavbarWrapper";
import Footer from "@/components/Footer";
import SessionProvider from "@/components/SessionProvider";
import "./globals.css";

const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  variable: "--font-heebo",
});

export const metadata: Metadata = {
  title: "Trust — המלצות מאנשים שאתם סומכים עליהם",
  description:
    "רשת חברתית להמלצות על אנשי מקצוע — מפסיכיאטרים ועד אינסטלטורים. המלצות מאנשים שאתם באמת מכירים.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="he" dir="rtl">
      <body className={`${heebo.variable} font-heebo`}>
        <SessionProvider>
          <div className="flex min-h-screen flex-col">
            <NavbarWrapper />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </SessionProvider>
      </body>
    </html>
  );
}
