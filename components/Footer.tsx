import Link from "next/link";
import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer className="border-t border-trust-100/80 bg-white/80 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-right">
          <div className="flex items-center gap-2">
            <Logo size={32} />
            <span className="font-bold bg-gradient-to-l from-trust-700 to-calm-600 bg-clip-text text-transparent">
              Trust
            </span>
          </div>

          <p className="text-sm text-trust-500">
            המלצות מאנשים שאתם סומכים עליהם 💜
          </p>

          <div className="flex flex-wrap justify-center gap-4 text-sm text-trust-500">
            <Link href="/search" className="hover:text-calm-600 transition-colors">
              חיפוש
            </Link>
            <Link href="/feed" className="hover:text-calm-600 transition-colors">
              פיד
            </Link>
            <Link href="/friends" className="hover:text-calm-600 transition-colors">
              חברים
            </Link>
            <Link href="/profile" className="hover:text-calm-600 transition-colors">
              פרופיל
            </Link>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-trust-400">
          © 2026 Trust — המלצות מאנשים שאתם סומכים עליהם
        </p>
      </div>
    </footer>
  );
}
