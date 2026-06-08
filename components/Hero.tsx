import Link from "next/link";
import Logo from "@/components/Logo";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-bl from-trust-100 via-calm-50/50 to-warm-50/30" />
      <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-trust-300/30 blur-3xl animate-pulse-soft" />
      <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-calm-300/25 blur-3xl animate-pulse-soft" />
      <div className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-warm-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-calm-200 bg-white/70 px-4 py-1.5 text-sm text-trust-600 backdrop-blur-sm animate-fade-in">
            <Logo size={22} />
            <span>רשת חברתית של אמון והמלצות</span>
          </div>

          <h1 className="mb-6 text-4xl font-bold leading-tight text-trust-900 sm:text-5xl animate-slide-up">
            מצאו אנשי מקצוע
            <br />
            <span className="bg-gradient-to-l from-trust-600 via-calm-500 to-trust-700 bg-clip-text text-transparent">
              דרך חברים שאתם סומכים עליהם
            </span>
          </h1>

          <p className="mb-10 text-lg leading-relaxed text-trust-600 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            Trust מחברת בינכם לבין המלצות אמיתיות על רופאים, פסיכיאטרים,
            אינסטלטורים, שיפוצניקים ועוד — מאנשים שאתם באמת מכירים.
          </p>

          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <Link href="/search" className="btn-primary w-full sm:w-auto">
              🔍 חפשו אנשי מקצוע
            </Link>
            <Link href="/feed" className="btn-secondary w-full sm:w-auto">
              צפו בהמלצות של חברים
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-3xl grid-cols-3 gap-6 text-center stagger-children">
          {[
            { value: "500+", label: "המלצות", color: "text-trust-700" },
            { value: "12", label: "קטגוריות", color: "text-calm-600" },
            { value: "100%", label: "מחברים", color: "text-warm-500" },
          ].map((stat) => (
            <div key={stat.label} className="card !p-4">
              <div className={`text-2xl font-bold ${stat.color}`}>
                {stat.value}
              </div>
              <div className="text-sm text-trust-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
