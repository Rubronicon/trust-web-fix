import Link from "next/link";
import Hero from "@/components/Hero";
import CategoryCard from "@/components/CategoryCard";
import RecommendationCard from "@/components/RecommendationCard";
import { getCategories, getRecommendations } from "@/lib/data";

export default async function HomePage() {
  const [categories, recommendations] = await Promise.all([
    getCategories(),
    getRecommendations(),
  ]);
  const featuredRecommendations = recommendations.slice(0, 3);

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-10 text-center animate-fade-in">
          <h2 className="mb-3 text-2xl font-bold text-trust-900">
            איך Trust עובד?
          </h2>
          <p className="text-trust-600">
            שלושה צעדים פשוטים למציאת אנשי מקצוע שאפשר לסמוך עליהם
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3 stagger-children">
          {[
            {
              step: "1",
              title: "התחברו לחברים",
              desc: "בנו רשת של אנשים שאתם מכירים וסומכים עליהם",
              color: "from-trust-500 to-trust-700",
            },
            {
              step: "2",
              title: "גלו המלצות",
              desc: "ראו מי החברים שלכם המליצו על — ולמה",
              color: "from-calm-400 to-calm-600",
            },
            {
              step: "3",
              title: "שתפו את שלכם",
              desc: "עזרו לחברים למצוא אנשי מקצוע טובים",
              color: "from-warm-400 to-warm-600",
            },
          ].map((item) => (
            <div key={item.step} className="card text-center">
              <div
                className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-bl ${item.color} text-lg font-bold text-white shadow-soft`}
              >
                {item.step}
              </div>
              <h3 className="mb-2 font-semibold text-trust-800">
                {item.title}
              </h3>
              <p className="text-sm text-trust-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white/60 py-16 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="mb-2 text-2xl font-bold text-trust-900">
                קטגוריות פופולריות
              </h2>
              <p className="text-trust-600">מצאו אנשי מקצוע בכל תחום</p>
            </div>
            <Link
              href="/categories"
              className="hidden text-sm font-medium text-calm-600 hover:text-calm-700 sm:block"
            >
              כל הקטגוריות ←
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 stagger-children">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="mb-2 text-2xl font-bold text-trust-900">
              המלצות אחרונות מחברים
            </h2>
            <p className="text-trust-600">המלצות אמיתיות מאנשים שאתם מכירים</p>
          </div>
          <Link
            href="/feed"
            className="hidden text-sm font-medium text-calm-600 hover:text-calm-700 sm:block"
          >
            לפיד המלא ←
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-3 stagger-children">
          {featuredRecommendations.map((rec) => (
            <RecommendationCard key={rec.id} recommendation={rec} />
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-l from-trust-600 via-trust-700 to-calm-700 py-16">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 animate-fade-in">
          <h2 className="mb-4 text-2xl font-bold text-white">
            מוכנים להתחיל?
          </h2>
          <p className="mb-8 text-trust-200">
            הצטרפו ל-Trust וגלו המלצות מאנשים שאתם באמת סומכים עליהם
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/auth/signup"
              className="inline-flex items-center justify-center rounded-xl bg-white px-8 py-3 text-sm font-medium text-trust-700 shadow-soft transition-all hover:bg-calm-50 active:scale-[0.98]"
            >
              הרשמה חינם
            </Link>
            <Link
              href="/search"
              className="inline-flex items-center justify-center rounded-xl border border-white/30 px-8 py-3 text-sm font-medium text-white transition-all hover:bg-white/10 active:scale-[0.98]"
            >
              חפשו עכשיו
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
