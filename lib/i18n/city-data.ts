import type { CountryCode } from "@/lib/countries";
import type { Locale } from "./types";

export type CityEntry = {
  id: string;
  country: CountryCode;
  /** Value stored in the database for this city */
  canonical: string;
  he: string;
  en: string;
  ar: string;
  ru: string;
  fr: string;
  am: string;
};

function city(
  id: string,
  country: CountryCode,
  canonical: string,
  labels: { en: string } & Partial<Record<Locale, string>>
): CityEntry {
  return {
    id,
    country,
    canonical,
    he: labels.he ?? labels.en,
    en: labels.en,
    ar: labels.ar ?? labels.en,
    ru: labels.ru ?? labels.en,
    fr: labels.fr ?? labels.en,
    am: labels.am ?? labels.en,
  };
}

export const CITIES: CityEntry[] = [
  // Israel
  city("il-tel-aviv", "IL", "תל אביב", { he: "תל אביב", en: "Tel Aviv", ar: "تل أبيب", ru: "Тель-Авив" }),
  city("il-jerusalem", "IL", "ירושלים", { he: "ירושלים", en: "Jerusalem", ar: "القدس", ru: "Иерусалим" }),
  city("il-haifa", "IL", "חיפה", { he: "חיפה", en: "Haifa", ar: "حيفا", ru: "Хайфа" }),
  city("il-rishon", "IL", "ראשון לציון", { he: "ראשון לציון", en: "Rishon LeZion", ru: "Ришон-ле-Цион" }),
  city("il-petah-tikva", "IL", "פתח תקווה", { he: "פתח תקווה", en: "Petah Tikva", ru: "Петах-Тиква" }),
  city("il-ashdod", "IL", "אשדוד", { he: "אשדוד", en: "Ashdod", ru: "Ашдод" }),
  city("il-netanya", "IL", "נתניה", { he: "נתניה", en: "Netanya", ru: "Нетания" }),
  city("il-beer-sheva", "IL", "באר שבע", { he: "באר שבע", en: "Beer Sheva", ru: "Беэр-Шева" }),
  city("il-holon", "IL", "חולון", { he: "חולון", en: "Holon", ru: "Холон" }),
  city("il-bnei-brak", "IL", "בני ברק", { he: "בני ברק", en: "Bnei Brak" }),
  city("il-ramat-gan", "IL", "רמת גן", { he: "רמת גן", en: "Ramat Gan", ru: "Рамат-Ган" }),
  city("il-rehovot", "IL", "רחובות", { he: "רחובות", en: "Rehovot" }),
  city("il-ashkelon", "IL", "אשקלון", { he: "אשקלון", en: "Ashkelon" }),
  city("il-bat-yam", "IL", "בת ים", { he: "בת ים", en: "Bat Yam" }),
  city("il-herzliya", "IL", "הרצליה", { he: "הרצליה", en: "Herzliya", ru: "Герцлия" }),
  city("il-kfar-saba", "IL", "כפר סבא", { he: "כפר סבא", en: "Kfar Saba" }),
  city("il-hadera", "IL", "חדרה", { he: "חדרה", en: "Hadera" }),
  city("il-modiin", "IL", "מודיעין", { he: "מודיעין", en: "Modi'in" }),
  city("il-raanana", "IL", "רעננה", { he: "רעננה", en: "Ra'anana", ru: "Раанана" }),
  city("il-lod", "IL", "לוד", { he: "לוד", en: "Lod" }),
  city("il-ramla", "IL", "רמלה", { he: "רמלה", en: "Ramla" }),
  city("il-nazareth", "IL", "נצרת", { he: "נצרת", en: "Nazareth", ar: "الناصرة" }),
  city("il-eilat", "IL", "אילת", { he: "אילת", en: "Eilat" }),
  city("il-akko", "IL", "עכו", { he: "עכו", en: "Akko", ar: "عكا" }),
  city("il-tiberias", "IL", "טבריה", { he: "טבריה", en: "Tiberias", ar: "طبريا" }),
  city("il-safed", "IL", "צפת", { he: "צפת", en: "Safed" }),
  city("il-kiryat-gat", "IL", "קרית גת", { he: "קרית גת", en: "Kiryat Gat" }),
  city("il-kiryat-motzkin", "IL", "קרית מוצקין", { he: "קרית מוצקין", en: "Kiryat Motzkin" }),
  city("il-kiryat-bialik", "IL", "קרית ביאליק", { he: "קרית ביאליק", en: "Kiryat Bialik" }),
  city("il-kiryat-yam", "IL", "קרית ים", { he: "קרית ים", en: "Kiryat Yam" }),
  city("il-afula", "IL", "עפולה", { he: "עפולה", en: "Afula" }),
  city("il-nahariya", "IL", "נהריה", { he: "נהריה", en: "Nahariya" }),
  city("il-carmiel", "IL", "כרמיאל", { he: "כרמיאל", en: "Carmiel" }),
  city("il-givatayim", "IL", "גבעתיים", { he: "גבעתיים", en: "Givatayim" }),
  city("il-hod-hasharon", "IL", "הוד השרון", { he: "הוד השרון", en: "Hod HaSharon" }),
  city("il-or-yehuda", "IL", "אור יהודה", { he: "אור יהודה", en: "Or Yehuda" }),
  city("il-yavne", "IL", "יבנה", { he: "יבנה", en: "Yavne" }),
  city("il-ramat-hasharon", "IL", "רמת השרון", { he: "רמת השרון", en: "Ramat HaSharon" }),
  city("il-nes-ziona", "IL", "נס ציונה", { he: "נס ציונה", en: "Nes Ziona" }),
  city("il-dimona", "IL", "דימונה", { he: "דימונה", en: "Dimona" }),
  city("il-arad", "IL", "ערד", { he: "ערד", en: "Arad" }),
  city("il-sderot", "IL", "שדרות", { he: "שדרות", en: "Sderot" }),
  city("il-gedera", "IL", "גדרה", { he: "גדרה", en: "Gedera" }),
  city("il-beit-shemesh", "IL", "בית שמש", { he: "בית שמש", en: "Beit Shemesh" }),
  city("il-maale-adumim", "IL", "מעלה אדומים", { he: "מעלה אדומים", en: "Ma'ale Adumim" }),
  city("il-ariel", "IL", "אריאל", { he: "אריאל", en: "Ariel" }),
  city("il-elad", "IL", "אלעד", { he: "אלעד", en: "Elad" }),
  city("il-yokneam", "IL", "יקנעם", { he: "יקנעם", en: "Yokneam" }),
  city("il-ofakim", "IL", "אופקים", { he: "אופקים", en: "Ofakim" }),
  city("il-migdal-haemek", "IL", "מגדל העמק", { he: "מגדל העמק", en: "Migdal HaEmek" }),
  city("il-tira", "IL", "טירה", { he: "טירה", en: "Tira", ar: "الطيرة" }),
  city("il-tayibe", "IL", "טייבה", { he: "טייבה", en: "Tayibe", ar: "الطيبة" }),
  city("il-um-al-fahm", "IL", "אום אל-פחם", { he: "אום אל-פחם", en: "Umm al-Fahm", ar: "أم الفحم" }),
  city("il-sakhnin", "IL", "סח'נין", { he: "סח'נין", en: "Sakhnin", ar: "سخنين" }),
  city("il-maalot", "IL", "מעלות-תרשיחא", { he: "מעלות-תרשיחא", en: "Ma'alot-Tarshiha" }),

  // United States
  city("us-new-york", "US", "New York", { en: "New York", he: "ניו יורק", ar: "نيويورك", ru: "Нью-Йорк" }),
  city("us-los-angeles", "US", "Los Angeles", { en: "Los Angeles", he: "לוס אנג'לס", ar: "لوس أنجلوس", ru: "Лос-Анджелес" }),
  city("us-chicago", "US", "Chicago", { en: "Chicago", he: "שיקגו", ru: "Чикаго" }),
  city("us-houston", "US", "Houston", { en: "Houston", he: "יוסטון" }),
  city("us-phoenix", "US", "Phoenix", { en: "Phoenix", he: "פיניקס" }),
  city("us-philadelphia", "US", "Philadelphia", { en: "Philadelphia", he: "פילדלפיה" }),
  city("us-san-antonio", "US", "San Antonio", { en: "San Antonio" }),
  city("us-san-diego", "US", "San Diego", { en: "San Diego", he: "סן דייגו" }),
  city("us-dallas", "US", "Dallas", { en: "Dallas", he: "דאלאס" }),
  city("us-san-jose", "US", "San Jose", { en: "San Jose" }),
  city("us-austin", "US", "Austin", { en: "Austin", he: "אוסטין" }),
  city("us-jacksonville", "US", "Jacksonville", { en: "Jacksonville" }),
  city("us-san-francisco", "US", "San Francisco", { en: "San Francisco", he: "סן פרנסיסקו", ru: "Сан-Франциско" }),
  city("us-seattle", "US", "Seattle", { en: "Seattle", he: "סיאטל", ru: "Сиэтл" }),
  city("us-denver", "US", "Denver", { en: "Denver", he: "דנוור" }),
  city("us-boston", "US", "Boston", { en: "Boston", he: "בוסטון", ru: "Бостон" }),
  city("us-miami", "US", "Miami", { en: "Miami", he: "מיאמי", ru: "Майами" }),
  city("us-atlanta", "US", "Atlanta", { en: "Atlanta", he: "אטלנטה" }),
  city("us-detroit", "US", "Detroit", { en: "Detroit", he: "דטרויט" }),
  city("us-minneapolis", "US", "Minneapolis", { en: "Minneapolis" }),
  city("us-las-vegas", "US", "Las Vegas", { en: "Las Vegas", he: "לאס וגאס" }),
  city("us-portland", "US", "Portland", { en: "Portland" }),
  city("us-washington-dc", "US", "Washington, D.C.", { en: "Washington, D.C.", he: "וושינגטון" }),
  city("us-brooklyn", "US", "Brooklyn", { en: "Brooklyn", he: "ברוקלין" }),

  // United Kingdom
  city("gb-london", "GB", "London", { en: "London", he: "לונדון", fr: "Londres", ru: "Лондон" }),
  city("gb-manchester", "GB", "Manchester", { en: "Manchester", he: "מנצ'סטר", ru: "Манчестер" }),
  city("gb-birmingham", "GB", "Birmingham", { en: "Birmingham", he: "בירמינגהם" }),
  city("gb-leeds", "GB", "Leeds", { en: "Leeds", he: "לידס" }),
  city("gb-glasgow", "GB", "Glasgow", { en: "Glasgow", he: "גלאזגו", ru: "Глазго" }),
  city("gb-liverpool", "GB", "Liverpool", { en: "Liverpool", he: "ליברפול" }),
  city("gb-edinburgh", "GB", "Edinburgh", { en: "Edinburgh", he: "אדינבורו" }),
  city("gb-bristol", "GB", "Bristol", { en: "Bristol", he: "בריסטול" }),
  city("gb-sheffield", "GB", "Sheffield", { en: "Sheffield" }),
  city("gb-newcastle", "GB", "Newcastle", { en: "Newcastle" }),
  city("gb-cardiff", "GB", "Cardiff", { en: "Cardiff" }),
  city("gb-belfast", "GB", "Belfast", { en: "Belfast" }),
  city("gb-cambridge", "GB", "Cambridge", { en: "Cambridge", he: "קיימברידג'" }),
  city("gb-oxford", "GB", "Oxford", { en: "Oxford", he: "אוקספורד" }),

  // France
  city("fr-paris", "FR", "Paris", { en: "Paris", he: "פריז", fr: "Paris", ru: "Париж", ar: "باريس" }),
  city("fr-marseille", "FR", "Marseille", { en: "Marseille", fr: "Marseille", he: "מרסיי" }),
  city("fr-lyon", "FR", "Lyon", { en: "Lyon", fr: "Lyon", he: "ליון" }),
  city("fr-toulouse", "FR", "Toulouse", { en: "Toulouse", fr: "Toulouse" }),
  city("fr-nice", "FR", "Nice", { en: "Nice", fr: "Nice", he: "ניס" }),
  city("fr-nantes", "FR", "Nantes", { en: "Nantes", fr: "Nantes" }),
  city("fr-strasbourg", "FR", "Strasbourg", { en: "Strasbourg", fr: "Strasbourg", he: "שטרסבורג" }),
  city("fr-montpellier", "FR", "Montpellier", { en: "Montpellier", fr: "Montpellier" }),
  city("fr-bordeaux", "FR", "Bordeaux", { en: "Bordeaux", fr: "Bordeaux", he: "בורדו" }),
  city("fr-lille", "FR", "Lille", { en: "Lille", fr: "Lille" }),
  city("fr-rennes", "FR", "Rennes", { en: "Rennes", fr: "Rennes" }),
  city("fr-reims", "FR", "Reims", { en: "Reims", fr: "Reims" }),

  // Germany
  city("de-berlin", "DE", "Berlin", { en: "Berlin", he: "ברלין", ru: "Берлин", fr: "Berlin" }),
  city("de-hamburg", "DE", "Hamburg", { en: "Hamburg", he: "המבורג", ru: "Гамбург" }),
  city("de-munich", "DE", "Munich", { en: "Munich", he: "מינכן", ru: "Мюнхен", fr: "Munich" }),
  city("de-cologne", "DE", "Cologne", { en: "Cologne", he: "קלן", fr: "Cologne" }),
  city("de-frankfurt", "DE", "Frankfurt", { en: "Frankfurt", he: "פרנקפורט", ru: "Франкфурт" }),
  city("de-stuttgart", "DE", "Stuttgart", { en: "Stuttgart", he: "שטוטגרט" }),
  city("de-dusseldorf", "DE", "Düsseldorf", { en: "Düsseldorf", he: "דיסלדורף" }),
  city("de-leipzig", "DE", "Leipzig", { en: "Leipzig", he: "לייפציג" }),
  city("de-dortmund", "DE", "Dortmund", { en: "Dortmund" }),
  city("de-essen", "DE", "Essen", { en: "Essen" }),
  city("de-bremen", "DE", "Bremen", { en: "Bremen" }),
  city("de-dresden", "DE", "Dresden", { en: "Dresden", he: "דרזדן" }),

  // Russia
  city("ru-moscow", "RU", "Moscow", { en: "Moscow", he: "מוסקבה", ru: "Москва", fr: "Moscou" }),
  city("ru-saint-petersburg", "RU", "Saint Petersburg", { en: "Saint Petersburg", he: "סנט פטרסבורג", ru: "Санкт-Петербург" }),
  city("ru-novosibirsk", "RU", "Novosibirsk", { en: "Novosibirsk", ru: "Новосибирск" }),
  city("ru-yekaterinburg", "RU", "Yekaterinburg", { en: "Yekaterinburg", ru: "Екатеринбург" }),
  city("ru-kazan", "RU", "Kazan", { en: "Kazan", ru: "Казань" }),
  city("ru-nizhny-novgorod", "RU", "Nizhny Novgorod", { en: "Nizhny Novgorod", ru: "Нижний Новгород" }),
  city("ru-samara", "RU", "Samara", { en: "Samara", ru: "Самара" }),
  city("ru-rostov", "RU", "Rostov-on-Don", { en: "Rostov-on-Don", ru: "Ростов-на-Дону" }),

  // Ethiopia
  city("et-addis-ababa", "ET", "Addis Ababa", { en: "Addis Ababa", he: "אדיס אבבה", am: "አዲስ አበባ", ar: "أديس أبابا" }),
  city("et-dire-dawa", "ET", "Dire Dawa", { en: "Dire Dawa", am: "ድሬ ዳዋ" }),
  city("et-mekelle", "ET", "Mekelle", { en: "Mekelle", am: "መቀሌ" }),
  city("et-gondar", "ET", "Gondar", { en: "Gondar", am: "ጎንደር" }),
  city("et-hawassa", "ET", "Hawassa", { en: "Hawassa", am: "ሐዋሳ" }),
  city("et-bahir-dar", "ET", "Bahir Dar", { en: "Bahir Dar", am: "ባሕር ዳር" }),
  city("et-adama", "ET", "Adama", { en: "Adama", am: "አዳማ" }),
  city("et-jimma", "ET", "Jimma", { en: "Jimma", am: "ጅማ" }),

  // Saudi Arabia
  city("sa-riyadh", "SA", "Riyadh", { en: "Riyadh", he: "ריאד", ar: "الرياض", ru: "Эр-Рияд" }),
  city("sa-jeddah", "SA", "Jeddah", { en: "Jeddah", he: "ג'דה", ar: "جدة" }),
  city("sa-mecca", "SA", "Mecca", { en: "Mecca", ar: "مكة", he: "מכה" }),
  city("sa-medina", "SA", "Medina", { en: "Medina", ar: "المدينة", he: "עדינה" }),
  city("sa-dammam", "SA", "Dammam", { en: "Dammam", ar: "الدمام", he: "דמאם" }),
  city("sa-khobar", "SA", "Khobar", { en: "Khobar", ar: "الخبر", he: "ח'ובר" }),
  city("sa-tabuk", "SA", "Tabuk", { en: "Tabuk", ar: "تبوك" }),
  city("sa-abha", "SA", "Abha", { en: "Abha", ar: "أبها" }),

  // UAE
  city("ae-dubai", "AE", "Dubai", { en: "Dubai", he: "דובאי", ar: "دبي", ru: "Дубай" }),
  city("ae-abu-dhabi", "AE", "Abu Dhabi", { en: "Abu Dhabi", he: "אבו דאבי", ar: "أبو ظبي" }),
  city("ae-sharjah", "AE", "Sharjah", { en: "Sharjah", ar: "الشارقة", he: "שארג'ה" }),
  city("ae-ajman", "AE", "Ajman", { en: "Ajman", ar: "عجمان" }),
  city("ae-ras-al-khaimah", "AE", "Ras Al Khaimah", { en: "Ras Al Khaimah", ar: "رأس الخيمة" }),
  city("ae-fujairah", "AE", "Fujairah", { en: "Fujairah", ar: "الفجيرة" }),

  // Canada
  city("ca-toronto", "CA", "Toronto", { en: "Toronto", he: "טורונטו", fr: "Toronto", ru: "Торонто" }),
  city("ca-vancouver", "CA", "Vancouver", { en: "Vancouver", he: "ונקובר", fr: "Vancouver" }),
  city("ca-montreal", "CA", "Montreal", { en: "Montreal", he: "מונטריאול", fr: "Montréal" }),
  city("ca-calgary", "CA", "Calgary", { en: "Calgary" }),
  city("ca-edmonton", "CA", "Edmonton", { en: "Edmonton" }),
  city("ca-ottawa", "CA", "Ottawa", { en: "Ottawa", he: "אוטווה", fr: "Ottawa" }),
  city("ca-winnipeg", "CA", "Winnipeg", { en: "Winnipeg" }),
  city("ca-quebec-city", "CA", "Quebec City", { en: "Quebec City", fr: "Québec" }),
  city("ca-halifax", "CA", "Halifax", { en: "Halifax" }),
  city("ca-victoria", "CA", "Victoria", { en: "Victoria" }),
  city("ca-mississauga", "CA", "Mississauga", { en: "Mississauga" }),
  city("ca-hamilton", "CA", "Hamilton", { en: "Hamilton" }),
];
