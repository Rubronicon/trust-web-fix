import { city } from "./cities/helpers";
import { ISRAEL_CITIES } from "./cities/israel";
import { WORLD_CITIES } from "./cities/world";

export type { CityEntry } from "./cities/helpers";
export { city } from "./cities/helpers";

/** Core cities with richer locale labels (seed data, Israel, etc.) */
const CORE_CITIES = [
  ...ISRAEL_CITIES,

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
  city("et-dire-dawa", "ET", "Dire Dawa", { en: "Dire Dawa", he: "דירה דאווה", am: "ድሬ ዳዋ", fr: "Dire Daoua", ar: "ديري داوا" }),
  city("et-mekelle", "ET", "Mekelle", { en: "Mekelle", he: "מקלה", am: "መቀሌ", fr: "Mekele", ar: "ميكيلي" }),
  city("et-gondar", "ET", "Gondar", { en: "Gondar", he: "גונדר", am: "ጎንደር", fr: "Gondar", ar: "غوندار" }),
  city("et-hawassa", "ET", "Hawassa", { en: "Hawassa", he: "הוואסה", am: "ሐዋሳ", fr: "Hawassa", ar: "هاواسا" }),
  city("et-bahir-dar", "ET", "Bahir Dar", { en: "Bahir Dar", he: "בהיר דאר", am: "ባሕር ዳር", fr: "Bahir Dar", ar: "باهير دار" }),
  city("et-adama", "ET", "Adama", { en: "Adama", he: "אדמה", am: "አዳማ", fr: "Adama", ar: "أداما" }),
  city("et-jimma", "ET", "Jimma", { en: "Jimma", he: "ג'ימה", am: "ጅማ", fr: "Jimma", ar: "جيما" }),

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

const coreIds = new Set(CORE_CITIES.map((c) => c.id));

export const CITIES = [
  ...CORE_CITIES,
  ...WORLD_CITIES.filter((c) => !coreIds.has(c.id)),
];
