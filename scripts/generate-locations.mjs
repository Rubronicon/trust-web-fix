/**
 * Generates lib/countries.ts and lib/i18n/cities/world.ts from embedded location data.
 * Run: node scripts/generate-locations.mjs
 */
import { writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { resolveExonyms, countryEsName } from "./city-exonyms.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const countries = [
  { code: "IL", flag: "🇮🇱", en: "Israel", he: "ישראל", ru: "Израиль", fr: "Israël", ar: "إسرائيل", am: "እስራኤል" },
  { code: "US", flag: "🇺🇸", en: "United States", he: "ארצות הברית", ru: "США", fr: "États-Unis", ar: "الولايات المتحدة", am: "አሜሪካ" },
  { code: "GB", flag: "🇬🇧", en: "United Kingdom", he: "בריטניה", ru: "Великобритания", fr: "Royaume-Uni", ar: "المملكة المتحدة", am: "እንግሊዝ" },
  { code: "FR", flag: "🇫🇷", en: "France", he: "צרפת", ru: "Франция", fr: "France", ar: "فرنسا", am: "ፈረንሳይ" },
  { code: "DE", flag: "🇩🇪", en: "Germany", he: "גרמניה", ru: "Германия", fr: "Allemagne", ar: "ألمانيا", am: "ጀርመን" },
  { code: "RU", flag: "🇷🇺", en: "Russia", he: "רוסיה", ru: "Россия", fr: "Russie", ar: "روسيا", am: "ሩሲያ" },
  { code: "ET", flag: "🇪🇹", en: "Ethiopia", he: "אתיופיה", ru: "Эфиопия", fr: "Éthiopie", ar: "إثيوبيا", am: "ኢትዮጵያ" },
  { code: "SA", flag: "🇸🇦", en: "Saudi Arabia", he: "ערב הסעודית", ru: "Саудовская Аравия", fr: "Arabie saoudite", ar: "المملكة العربية السعودية", am: "ሳዑዲ አረቢያ" },
  { code: "AE", flag: "🇦🇪", en: "United Arab Emirates", he: "איחוד האמירויות", ru: "ОАЭ", fr: "Émirats arabes unis", ar: "الإمارات العربية المتحدة", am: "የተባበሩት አረብ ኤምሬትስ" },
  { code: "CA", flag: "🇨🇦", en: "Canada", he: "קנדה", ru: "Канада", fr: "Canada", ar: "كندا", am: "ካናዳ" },
  { code: "AU", flag: "🇦🇺", en: "Australia", he: "אוסטרליה", ru: "Австралия", fr: "Australie", ar: "أستراليا", am: "አውስትራሊያ" },
  { code: "NZ", flag: "🇳🇿", en: "New Zealand", he: "ניו זילנד", ru: "Новая Зеландия", fr: "Nouvelle-Zélande", ar: "نيوزيلندا", am: "ኒው ዚላንድ" },
  { code: "IT", flag: "🇮🇹", en: "Italy", he: "איטליה", ru: "Италия", fr: "Italie", ar: "إيطاليا", am: "ጣሊያን" },
  { code: "ES", flag: "🇪🇸", en: "Spain", he: "ספרד", ru: "Испания", fr: "Espagne", ar: "إسبانيا", am: "ስፔን" },
  { code: "PT", flag: "🇵🇹", en: "Portugal", he: "פורטוגל", ru: "Португалия", fr: "Portugal", ar: "البرتغال", am: "ፖርቱጋል" },
  { code: "NL", flag: "🇳🇱", en: "Netherlands", he: "הולנד", ru: "Нидерланды", fr: "Pays-Bas", ar: "هولندا", am: "ኔዘርላንድ" },
  { code: "BE", flag: "🇧🇪", en: "Belgium", he: "בלגיה", ru: "Бельгия", fr: "Belgique", ar: "بلجيكا", am: "ቤልጄም" },
  { code: "CH", flag: "🇨🇭", en: "Switzerland", he: "שווייץ", ru: "Швейцария", fr: "Suisse", ar: "سويسرا", am: "ስዊዘርላንድ" },
  { code: "AT", flag: "🇦🇹", en: "Austria", he: "אוסטריה", ru: "Австрия", fr: "Autriche", ar: "النمسا", am: "ኦስትሪያ" },
  { code: "PL", flag: "🇵🇱", en: "Poland", he: "פולין", ru: "Польша", fr: "Pologne", ar: "بولندا", am: "ፖላንድ" },
  { code: "CZ", flag: "🇨🇿", en: "Czech Republic", he: "צ'כיה", ru: "Чехия", fr: "Tchéquie", ar: "التشيك", am: "ቼክ ሪፐብሊክ" },
  { code: "HU", flag: "🇭🇺", en: "Hungary", he: "הונגריה", ru: "Венгрия", fr: "Hongrie", ar: "المجر", am: "ሃንጋሪ" },
  { code: "RO", flag: "🇷🇴", en: "Romania", he: "רומניה", ru: "Румыния", fr: "Roumanie", ar: "رومانيا", am: "ሮማኒያ" },
  { code: "BG", flag: "🇧🇬", en: "Bulgaria", he: "בולגריה", ru: "Болгария", fr: "Bulgarie", ar: "بلغاريا", am: "ቡልጋሪያ" },
  { code: "GR", flag: "🇬🇷", en: "Greece", he: "יוון", ru: "Греция", fr: "Grèce", ar: "اليونان", am: "ግሪክ" },
  { code: "SE", flag: "🇸🇪", en: "Sweden", he: "שוודיה", ru: "Швеция", fr: "Suède", ar: "السويد", am: "ስዊድን" },
  { code: "NO", flag: "🇳🇴", en: "Norway", he: "נורווגיה", ru: "Норвегия", fr: "Norvège", ar: "النرويج", am: "ኖርዌይ" },
  { code: "DK", flag: "🇩🇰", en: "Denmark", he: "דנמרק", ru: "Дания", fr: "Danemark", ar: "الدنمارك", am: "ዴንማርክ" },
  { code: "FI", flag: "🇫🇮", en: "Finland", he: "פינלנד", ru: "Финляндия", fr: "Finlande", ar: "فنلندا", am: "ፊንላንድ" },
  { code: "IE", flag: "🇮🇪", en: "Ireland", he: "אירלנד", ru: "Ирландия", fr: "Irlande", ar: "أيرلندا", am: "አየርላንድ" },
  { code: "UA", flag: "🇺🇦", en: "Ukraine", he: "אוקראינה", ru: "Украина", fr: "Ukraine", ar: "أوكرانيا", am: "ዩክሬን" },
  { code: "TR", flag: "🇹🇷", en: "Turkey", he: "טורקיה", ru: "Турция", fr: "Turquie", ar: "تركيا", am: "ቱርክ" },
  { code: "CN", flag: "🇨🇳", en: "China", he: "סין", ru: "Китай", fr: "Chine", ar: "الصين", am: "ቻይና" },
  { code: "JP", flag: "🇯🇵", en: "Japan", he: "יפן", ru: "Япония", fr: "Japon", ar: "اليابان", am: "ጃፓን" },
  { code: "KR", flag: "🇰🇷", en: "South Korea", he: "דרום קוריאה", ru: "Южная Корея", fr: "Corée du Sud", ar: "كوريا الجنوبية", am: "ደቡብ ኮሪያ" },
  { code: "IN", flag: "🇮🇳", en: "India", he: "הודו", ru: "Индия", fr: "Inde", ar: "الهند", am: "ህንድ" },
  { code: "TH", flag: "🇹🇭", en: "Thailand", he: "תאילנד", ru: "Таиланд", fr: "Thaïlande", ar: "تايلاند", am: "ታይላንድ" },
  { code: "VN", flag: "🇻🇳", en: "Vietnam", he: "וייטנאם", ru: "Вьетнам", fr: "Viêt Nam", ar: "فيتنام", am: "ቬትናም" },
  { code: "PH", flag: "🇵🇭", en: "Philippines", he: "הפיליפינים", ru: "Филиппины", fr: "Philippines", ar: "الفلبين", am: "ፊሊፒንስ" },
  { code: "ID", flag: "🇮🇩", en: "Indonesia", he: "אינדונזיה", ru: "Индонезия", fr: "Indonésie", ar: "إندونيسيا", am: "ኢንዶኔዥያ" },
  { code: "MY", flag: "🇲🇾", en: "Malaysia", he: "מלזיה", ru: "Малайзия", fr: "Malaisie", ar: "ماليزيا", am: "ማሌዥያ" },
  { code: "SG", flag: "🇸🇬", en: "Singapore", he: "סינגפור", ru: "Сингапур", fr: "Singapour", ar: "سنغافورة", am: "ሲንጋፖር" },
  { code: "HK", flag: "🇭🇰", en: "Hong Kong", he: "הונג קונג", ru: "Гонконг", fr: "Hong Kong", ar: "هونغ كونغ", am: "ሆንግ ኮንግ" },
  { code: "TW", flag: "🇹🇼", en: "Taiwan", he: "טייוואן", ru: "Тайвань", fr: "Taïwan", ar: "تايوان", am: "ታይዋን" },
  { code: "PK", flag: "🇵🇰", en: "Pakistan", he: "פקיסטן", ru: "Пакистан", fr: "Pakistan", ar: "باكستان", am: "ፓኪስታን" },
  { code: "BD", flag: "🇧🇩", en: "Bangladesh", he: "בנגלדש", ru: "Бангладеш", fr: "Bangladesh", ar: "بنغلاديش", am: "ባንግላዴሽ" },
  { code: "LK", flag: "🇱🇰", en: "Sri Lanka", he: "סרי לנקה", ru: "Шри-Ланка", fr: "Sri Lanka", ar: "سريلانكا", am: "ሲሪላንካ" },
  { code: "KZ", flag: "🇰🇿", en: "Kazakhstan", he: "קזחסטן", ru: "Казахстан", fr: "Kazakhstan", ar: "كازاخستان", am: "ካዛክስታን" },
  { code: "UZ", flag: "🇺🇿", en: "Uzbekistan", he: "אוזבקיסטן", ru: "Узбекистан", fr: "Ouzbékistan", ar: "أوزبكستان", am: "ኡዝቤኪስታን" },
  { code: "AZ", flag: "🇦🇿", en: "Azerbaijan", he: "אזרבייג'ן", ru: "Азербайджан", fr: "Azerbaïdjan", ar: "أذربيجان", am: "አዘርባይጃን" },
  { code: "GE", flag: "🇬🇪", en: "Georgia", he: "גאורגיה", ru: "Грузия", fr: "Géorgie", ar: "جورجيا", am: "ጆርጂያ" },
  { code: "AM", flag: "🇦🇲", en: "Armenia", he: "ארמניה", ru: "Армения", fr: "Arménie", ar: "أرمينيا", am: "አርሜኒያ" },
  { code: "QA", flag: "🇶🇦", en: "Qatar", he: "קטר", ru: "Катар", fr: "Qatar", ar: "قطر", am: "ቀጠር" },
  { code: "KW", flag: "🇰🇼", en: "Kuwait", he: "כווית", ru: "Кувейт", fr: "Koweït", ar: "الكويت", am: "ኩዌት" },
  { code: "BH", flag: "🇧🇭", en: "Bahrain", he: "בחריין", ru: "Бахрейн", fr: "Bahreïn", ar: "البحرين", am: "ባህሬን" },
  { code: "OM", flag: "🇴🇲", en: "Oman", he: "עומאן", ru: "Оман", fr: "Oman", ar: "عُمان", am: "ኦማን" },
  { code: "JO", flag: "🇯🇴", en: "Jordan", he: "ירדן", ru: "Иордания", fr: "Jordanie", ar: "الأردن", am: "ጆርዳን" },
  { code: "LB", flag: "🇱🇧", en: "Lebanon", he: "לבנון", ru: "Ливан", fr: "Liban", ar: "لبنان", am: "ሊባኖስ" },
  { code: "EG", flag: "🇪🇬", en: "Egypt", he: "מצרים", ru: "Египет", fr: "Égypte", ar: "مصر", am: "ግብጽ" },
  { code: "MA", flag: "🇲🇦", en: "Morocco", he: "מרוקו", ru: "Марокко", fr: "Maroc", ar: "المغرب", am: "ሞሮኮ" },
  { code: "TN", flag: "🇹🇳", en: "Tunisia", he: "תוניסיה", ru: "Тунис", fr: "Tunisie", ar: "تونس", am: "ቱኒዚያ" },
  { code: "DZ", flag: "🇩🇿", en: "Algeria", he: "אלג'יריה", ru: "Алжир", fr: "Algérie", ar: "الجزائر", am: "አልጄሪያ" },
  { code: "NG", flag: "🇳🇬", en: "Nigeria", he: "ניגריה", ru: "Нигерия", fr: "Nigéria", ar: "نيجيريا", am: "ናይጄሪያ" },
  { code: "KE", flag: "🇰🇪", en: "Kenya", he: "קניה", ru: "Кения", fr: "Kenya", ar: "كينيا", am: "ኬንያ" },
  { code: "ZA", flag: "🇿🇦", en: "South Africa", he: "דרום אפריקה", ru: "ЮАР", fr: "Afrique du Sud", ar: "جنوب أفريقيا", am: "ደቡብ አፍሪካ" },
  { code: "GH", flag: "🇬🇭", en: "Ghana", he: "גאנה", ru: "Гана", fr: "Ghana", ar: "غانا", am: "ጋና" },
  { code: "TZ", flag: "🇹🇿", en: "Tanzania", he: "טנזניה", ru: "Танзания", fr: "Tanzanie", ar: "تنزانيا", am: "ታንዛኒያ" },
  { code: "UG", flag: "🇺🇬", en: "Uganda", he: "אוגנדה", ru: "Уганда", fr: "Ouganda", ar: "أوغندا", am: "ዩጋንዳ" },
  { code: "RW", flag: "🇷🇼", en: "Rwanda", he: "רואנדה", ru: "Руанда", fr: "Rwanda", ar: "رواندا", am: "ሩዋንዳ" },
  { code: "SN", flag: "🇸🇳", en: "Senegal", he: "סנגל", ru: "Сенегал", fr: "Sénégal", ar: "السنغال", am: "ሴኔጋል" },
  { code: "MX", flag: "🇲🇽", en: "Mexico", he: "מקסיקו", ru: "Мексика", fr: "Mexique", ar: "المكسيك", am: "ሜክሲኮ" },
  { code: "BR", flag: "🇧🇷", en: "Brazil", he: "ברזיל", ru: "Бразилия", fr: "Brésil", ar: "البرازيل", am: "ብራዚል" },
  { code: "AR", flag: "🇦🇷", en: "Argentina", he: "ארגנטינה", ru: "Аргентина", fr: "Argentine", ar: "الأرجنتين", am: "አርጀንቲና" },
  { code: "CL", flag: "🇨🇱", en: "Chile", he: "צ'ילה", ru: "Чили", fr: "Chili", ar: "تشيلي", am: "ቺሊ" },
  { code: "CO", flag: "🇨🇴", en: "Colombia", he: "קולומביה", ru: "Колумбия", fr: "Colombie", ar: "كولومبيا", am: "ኮሎምቢያ" },
  { code: "PE", flag: "🇵🇪", en: "Peru", he: "פרו", ru: "Перу", fr: "Pérou", ar: "بيرو", am: "ፔሩ" },
  { code: "VE", flag: "🇻🇪", en: "Venezuela", he: "ונצואלה", ru: "Венесуэла", fr: "Venezuela", ar: "فنزويلا", am: "ቬኔዝዌላ" },
  { code: "EC", flag: "🇪🇨", en: "Ecuador", he: "אקוודור", ru: "Эквадор", fr: "Équateur", ar: "الإكوادور", am: "ኢኳዶር" },
  { code: "UY", flag: "🇺🇾", en: "Uruguay", he: "אורוגוואי", ru: "Уругвай", fr: "Uruguay", ar: "أوروغواي", am: "ኡራጓይ" },
  { code: "CR", flag: "🇨🇷", en: "Costa Rica", he: "קוסטה ריקה", ru: "Коста-Рика", fr: "Costa Rica", ar: "كوستاريكا", am: "ኮስታ ሪካ" },
  { code: "PA", flag: "🇵🇦", en: "Panama", he: "פנמה", ru: "Панама", fr: "Panama", ar: "بنما", am: "ፓናማ" },
  { code: "GT", flag: "🇬🇹", en: "Guatemala", he: "גואטמלה", ru: "Гватемала", fr: "Guatemala", ar: "غواتيمالا", am: "ጓቴማላ" },
  { code: "DO", flag: "🇩🇴", en: "Dominican Republic", he: "הרפובליקה הדומיניקנית", ru: "Доминикана", fr: "République dominicaine", ar: "جمهورية الدومينيكان", am: "ዶሚኒካን ሪፐብሊክ" },
  { code: "PR", flag: "🇵🇷", en: "Puerto Rico", he: "פוארטו ריקו", ru: "Пуэрто-Рико", fr: "Porto Rico", ar: "بورتوريكو", am: "ፖርቶ ሪኮ" },
  { code: "HR", flag: "🇭🇷", en: "Croatia", he: "קרואטיה", ru: "Хорватия", fr: "Croatie", ar: "كرواتيا", am: "ክሮኤሽያ" },
  { code: "RS", flag: "🇷🇸", en: "Serbia", he: "סרביה", ru: "Сербия", fr: "Serbie", ar: "صربيا", am: "ሰርቢያ" },
  { code: "SI", flag: "🇸🇮", en: "Slovenia", he: "סלובניה", ru: "Словения", fr: "Slovénie", ar: "سلوفينيا", am: "ስሎቬኒያ" },
  { code: "SK", flag: "🇸🇰", en: "Slovakia", he: "סלובקיה", ru: "Словакия", fr: "Slovaquie", ar: "سلوفاكيا", am: "ስሎቫኪያ" },
  { code: "LT", flag: "🇱🇹", en: "Lithuania", he: "ליטא", ru: "Литва", fr: "Lituanie", ar: "ليتوانيا", am: "ሊቱዌኒያ" },
  { code: "LV", flag: "🇱🇻", en: "Latvia", he: "לטביה", ru: "Латвия", fr: "Lettonie", ar: "لاتفيا", am: "ላትቪያ" },
  { code: "EE", flag: "🇪🇪", en: "Estonia", he: "אסטוניה", ru: "Эстония", fr: "Estonie", ar: "إستونيا", am: "ኤስቶኒያ" },
  { code: "IS", flag: "🇮🇸", en: "Iceland", he: "איסלנד", ru: "Исландия", fr: "Islande", ar: "آيسلندا", am: "አይስላንድ" },
  { code: "LU", flag: "🇱🇺", en: "Luxembourg", he: "לוקסמבורג", ru: "Люксембург", fr: "Luxembourg", ar: "لوكسمبورغ", am: "ሉክሰምበርግ" },
  { code: "MT", flag: "🇲🇹", en: "Malta", he: "מלטה", ru: "Мальта", fr: "Malte", ar: "مالطا", am: "ማልታ" },
  { code: "CY", flag: "🇨🇾", en: "Cyprus", he: "קפריסין", ru: "Кипр", fr: "Chypre", ar: "قبرص", am: "ቆפרስ" },
  { code: "BY", flag: "🇧🇾", en: "Belarus", he: "בלארוס", ru: "Беларусь", fr: "Biélorussie", ar: "بيلاروس", am: "ቤላሩስ" },
  { code: "MD", flag: "🇲🇩", en: "Moldova", he: "מולדובה", ru: "Молдова", fr: "Moldavie", ar: "مولدوفا", am: "ሞልዶቫ" },
  { code: "IR", flag: "🇮🇷", en: "Iran", he: "איראן", ru: "Иран", fr: "Iran", ar: "إيران", am: "ኢራን" },
  { code: "IQ", flag: "🇮🇶", en: "Iraq", he: "עיראק", ru: "Ирак", fr: "Irak", ar: "العراق", am: "ኢራቅ" },
  { code: "PS", flag: "🇵🇸", en: "Palestine", he: "פלסטין", ru: "Палестина", fr: "Palestine", ar: "فلسطين", am: "ፍልስጤም" },
  { code: "CM", flag: "🇨🇲", en: "Cameroon", he: "קמרון", ru: "Камерун", fr: "Cameroun", ar: "الكاميرون", am: "ካሜሩን" },
  { code: "CI", flag: "🇨🇮", en: "Ivory Coast", he: "חוף השנהב", ru: "Кот-д'Ивуар", fr: "Côte d'Ivoire", ar: "ساحل العاج", am: "አይቮሪ ኮስት" },
  { code: "AO", flag: "🇦🇴", en: "Angola", he: "אנגולה", ru: "Ангола", fr: "Angola", ar: "أنغولا", am: "አንጎላ" },
  { code: "MZ", flag: "🇲🇿", en: "Mozambique", he: "מוזמביק", ru: "Мозамбик", fr: "Mozambique", ar: "موزمبيق", am: "ሞዛምቢክ" },
  { code: "ZW", flag: "🇿🇼", en: "Zimbabwe", he: "זימבבואה", ru: "Зимбабве", fr: "Zimbabwe", ar: "زيمبابوي", am: "ዚምባብዌ" },
  { code: "NA", flag: "🇳🇦", en: "Namibia", he: "נמיביה", ru: "Намибия", fr: "Namibie", ar: "ناميبيا", am: "ናሚቢያ" },
  { code: "BW", flag: "🇧🇼", en: "Botswana", he: "בוטסואנה", ru: "Ботсвана", fr: "Botswana", ar: "بوتسوانا", am: "ቦትስዋና" },
  { code: "PY", flag: "🇵🇾", en: "Paraguay", he: "פרגוואי", ru: "Парагвай", fr: "Paraguay", ar: "باراغواي", am: "ፓራጓይ" },
  { code: "BO", flag: "🇧🇴", en: "Bolivia", he: "בוליביה", ru: "Боливия", fr: "Bolivie", ar: "بوليفيا", am: "ቦሊቪያ" },
  { code: "CU", flag: "🇨🇺", en: "Cuba", he: "קובה", ru: "Куба", fr: "Cuba", ar: "كوبا", am: "ኩባ" },
  { code: "NP", flag: "🇳🇵", en: "Nepal", he: "נפאל", ru: "Непал", fr: "Népal", ar: "نيبال", am: "ኔፓል" },
  { code: "MM", flag: "🇲🇲", en: "Myanmar", he: "מיאנמר", ru: "Мьянма", fr: "Myanmar", ar: "ميانمار", am: "ሚያንማር" },
  { code: "KH", flag: "🇰🇭", en: "Cambodia", he: "קמבודיה", ru: "Камбоджа", fr: "Cambodge", ar: "كمبوديا", am: "ካምቦዲያ" },
  { code: "LA", flag: "🇱🇦", en: "Laos", he: "לאוס", ru: "Лаос", fr: "Laos", ar: "لاوس", am: "ላኦስ" },
  { code: "MN", flag: "🇲🇳", en: "Mongolia", he: "מונגוליה", ru: "Монголия", fr: "Mongolie", ar: "منغوليا", am: "ሞንጎሊያ" },
];

// Cities: [countryCode, slug, name, optional Hebrew name]
const cityData = [
  // Australia
  ["AU", "sydney", "Sydney"], ["AU", "melbourne", "Melbourne"], ["AU", "brisbane", "Brisbane"],
  ["AU", "perth", "Perth"], ["AU", "adelaide", "Adelaide"], ["AU", "canberra", "Canberra"],
  ["AU", "gold-coast", "Gold Coast"], ["AU", "hobart", "Hobart"], ["AU", "darwin", "Darwin"],
  ["AU", "newcastle-au", "Newcastle"], ["AU", "wollongong", "Wollongong"], ["AU", "cairns", "Cairns"],
  // New Zealand
  ["NZ", "auckland", "Auckland"], ["NZ", "wellington", "Wellington"], ["NZ", "christchurch", "Christchurch"],
  ["NZ", "hamilton-nz", "Hamilton"], ["NZ", "tauranga", "Tauranga"], ["NZ", "dunedin", "Dunedin"],
  // Italy
  ["IT", "rome", "Rome", "רומא"], ["IT", "milan", "Milan", "מילאנו"], ["IT", "naples", "Naples", "נאפולי"],
  ["IT", "turin", "Turin"], ["IT", "palermo", "Palermo"], ["IT", "genoa", "Genoa"],
  ["IT", "bologna", "Bologna"], ["IT", "florence", "Florence", "פירנצה"], ["IT", "venice", "Venice", "ונציה"],
  ["IT", "verona", "Verona"], ["IT", "bari", "Bari"], ["IT", "catania", "Catania"],
  // Spain
  ["ES", "madrid", "Madrid", "מדריד"], ["ES", "barcelona", "Barcelona", "ברצלונה"], ["ES", "valencia", "Valencia"],
  ["ES", "seville", "Seville"], ["ES", "zaragoza", "Zaragoza"], ["ES", "malaga", "Málaga"],
  ["ES", "murcia", "Murcia"], ["ES", "palma", "Palma"], ["ES", "bilbao", "Bilbao"],
  ["ES", "alicante", "Alicante"], ["ES", "granada", "Granada"], ["ES", "cordoba", "Córdoba"],
  // Portugal
  ["PT", "lisbon", "Lisbon", "ליסבון"], ["PT", "porto", "Porto"], ["PT", "braga", "Braga"],
  ["PT", "coimbra", "Coimbra"], ["PT", "faro", "Faro"], ["PT", "aveiro", "Aveiro"],
  // Netherlands
  ["NL", "amsterdam", "Amsterdam", "אמסטרדם"], ["NL", "rotterdam", "Rotterdam"], ["NL", "the-hague", "The Hague"],
  ["NL", "utrecht", "Utrecht"], ["NL", "eindhoven", "Eindhoven"], ["NL", "groningen", "Groningen"],
  ["NL", "tilburg", "Tilburg"], ["NL", "almere", "Almere"], ["NL", "breda", "Breda"],
  // Belgium
  ["BE", "brussels", "Brussels", "בריסל"], ["BE", "antwerp", "Antwerp"], ["BE", "ghent", "Ghent"],
  ["BE", "charleroi", "Charleroi"], ["BE", "liege", "Liège"], ["BE", "bruges", "Bruges"],
  // Switzerland
  ["CH", "zurich", "Zurich", "ציריך"], ["CH", "geneva", "Geneva", "ז'נבה"], ["CH", "basel", "Basel"],
  ["CH", "bern", "Bern"], ["CH", "lausanne", "Lausanne"], ["CH", "winterthur", "Winterthur"],
  ["CH", "lucerne", "Lucerne"], ["CH", "st-gallen", "St. Gallen"],
  // Austria
  ["AT", "vienna", "Vienna", "וינה"], ["AT", "graz", "Graz"], ["AT", "linz", "Linz"],
  ["AT", "salzburg", "Salzburg"], ["AT", "innsbruck", "Innsbruck"], ["AT", "klagenfurt", "Klagenfurt"],
  // Poland
  ["PL", "warsaw", "Warsaw", "ורשה"], ["PL", "krakow", "Kraków"], ["PL", "lodz", "Łódź"],
  ["PL", "wroclaw", "Wrocław"], ["PL", "poznan", "Poznań"], ["PL", "gdansk", "Gdańsk"],
  ["PL", "szczecin", "Szczecin"], ["PL", "lublin", "Lublin"], ["PL", "katowice", "Katowice"],
  // Czech Republic
  ["CZ", "prague", "Prague", "פראג"], ["CZ", "brno", "Brno"], ["CZ", "ostrava", "Ostrava"],
  ["CZ", "plzen", "Plzeň"], ["CZ", "liberec", "Liberec"], ["CZ", "olomouc", "Olomouc"],
  // Hungary
  ["HU", "budapest", "Budapest", "בודפשט"], ["HU", "debrecen", "Debrecen"], ["HU", "szeged", "Szeged"],
  ["HU", "miskolc", "Miskolc"], ["HU", "pecs", "Pécs"], ["HU", "gyor", "Győr"],
  // Romania
  ["RO", "bucharest", "Bucharest", "בוקרשט"], ["RO", "cluj-napoca", "Cluj-Napoca"], ["RO", "timisoara", "Timișoara"],
  ["RO", "iasi", "Iași"], ["RO", "constanta", "Constanța"], ["RO", "brasov", "Brașov"],
  // Bulgaria
  ["BG", "sofia", "Sofia", "סופיה"], ["BG", "plovdiv", "Plovdiv"], ["BG", "varna", "Varna"],
  ["BG", "burgas", "Burgas"], ["BG", "ruse", "Ruse"],
  // Greece
  ["GR", "athens", "Athens", "אתונה"], ["GR", "thessaloniki", "Thessaloniki"], ["GR", "patras", "Patras"],
  ["GR", "heraklion", "Heraklion"], ["GR", "larissa", "Larissa"], ["GR", "volos", "Volos"],
  // Sweden
  ["SE", "stockholm", "Stockholm", "שטוקהולם"], ["SE", "gothenburg", "Gothenburg"], ["SE", "malmo", "Malmö"],
  ["SE", "uppsala", "Uppsala"], ["SE", "linkoping", "Linköping"], ["SE", "orebro", "Örebro"],
  // Norway
  ["NO", "oslo", "Oslo", "אוסלו"], ["NO", "bergen", "Bergen"], ["NO", "trondheim", "Trondheim"],
  ["NO", "stavanger", "Stavanger"], ["NO", "drammen", "Drammen"], ["NO", "fredrikstad", "Fredrikstad"],
  // Denmark
  ["DK", "copenhagen", "Copenhagen", "קופנהגן"], ["DK", "aarhus", "Aarhus"], ["DK", "odense", "Odense"],
  ["DK", "aalborg", "Aalborg"], ["DK", "esbjerg", "Esbjerg"],
  // Finland
  ["FI", "helsinki", "Helsinki", "הלסינקי"], ["FI", "espoo", "Espoo"], ["FI", "tampere", "Tampere"],
  ["FI", "vantaa", "Vantaa"], ["FI", "oulu", "Oulu"], ["FI", "turku", "Turku"],
  // Ireland
  ["IE", "dublin", "Dublin", "דבלין"], ["IE", "cork", "Cork"], ["IE", "limerick", "Limerick"],
  ["IE", "galway", "Galway"], ["IE", "waterford", "Waterford"],
  // Ukraine
  ["UA", "kyiv", "Kyiv", "קייב"], ["UA", "kharkiv", "Kharkiv"], ["UA", "odesa", "Odesa"],
  ["UA", "dnipro", "Dnipro"], ["UA", "lviv", "Lviv"], ["UA", "zaporizhzhia", "Zaporizhzhia"],
  ["UA", "mykolaiv", "Mykolaiv"], ["UA", "vinnytsia", "Vinnytsia"],
  // Turkey
  ["TR", "istanbul", "Istanbul", "איסטנבול"], ["TR", "ankara", "Ankara", "אנקרה"], ["TR", "izmir", "İzmir"],
  ["TR", "bursa", "Bursa"], ["TR", "antalya", "Antalya"], ["TR", "adana", "Adana"],
  ["TR", "gaziantep", "Gaziantep"], ["TR", "konya", "Konya"], ["TR", "mersin", "Mersin"],
  // China
  ["CN", "beijing", "Beijing", "בייג'ינג"], ["CN", "shanghai", "Shanghai", "שנחאי"], ["CN", "guangzhou", "Guangzhou"],
  ["CN", "shenzhen", "Shenzhen"], ["CN", "chengdu", "Chengdu"], ["CN", "hangzhou", "Hangzhou"],
  ["CN", "wuhan", "Wuhan"], ["CN", "xian", "Xi'an"], ["CN", "nanjing", "Nanjing"],
  ["CN", "tianjin", "Tianjin"], ["CN", "chongqing", "Chongqing"], ["CN", "suzhou", "Suzhou"],
  // Japan
  ["JP", "tokyo", "Tokyo", "טוקיו"], ["JP", "osaka", "Osaka", "אוסקה"], ["JP", "yokohama", "Yokohama"],
  ["JP", "nagoya", "Nagoya"], ["JP", "sapporo", "Sapporo"], ["JP", "fukuoka", "Fukuoka"],
  ["JP", "kobe", "Kobe"], ["JP", "kyoto", "Kyoto", "קיוטו"], ["JP", "sendai", "Sendai"],
  ["JP", "hiroshima", "Hiroshima"], ["JP", "naha", "Naha"],
  // South Korea
  ["KR", "seoul", "Seoul", "סיאול"], ["KR", "busan", "Busan"], ["KR", "incheon", "Incheon"],
  ["KR", "daegu", "Daegu"], ["KR", "daejeon", "Daejeon"], ["KR", "gwangju", "Gwangju"],
  ["KR", "suwon", "Suwon"], ["KR", "ulsan", "Ulsan"],
  // India
  ["IN", "mumbai", "Mumbai", "מומבאי"], ["IN", "delhi", "Delhi", "דלהי"], ["IN", "bangalore", "Bengaluru"],
  ["IN", "hyderabad", "Hyderabad"], ["IN", "chennai", "Chennai"], ["IN", "kolkata", "Kolkata"],
  ["IN", "pune", "Pune"], ["IN", "ahmedabad", "Ahmedabad"], ["IN", "jaipur", "Jaipur"],
  ["IN", "lucknow", "Lucknow"], ["IN", "surat", "Surat"], ["IN", "kochi", "Kochi"],
  // Thailand
  ["TH", "bangkok", "Bangkok", "בנגקוק"], ["TH", "chiang-mai", "Chiang Mai"], ["TH", "phuket", "Phuket"],
  ["TH", "pattaya", "Pattaya"], ["TH", "hat-yai", "Hat Yai"], ["TH", "nakhon-ratchasima", "Nakhon Ratchasima"],
  // Vietnam
  ["VN", "ho-chi-minh", "Ho Chi Minh City"], ["VN", "hanoi", "Hanoi"], ["VN", "da-nang", "Da Nang"],
  ["VN", "hai-phong", "Hai Phong"], ["VN", "can-tho", "Can Tho"], ["VN", "nha-trang", "Nha Trang"],
  // Philippines
  ["PH", "manila", "Manila"], ["PH", "quezon-city", "Quezon City"], ["PH", "davao", "Davao"],
  ["PH", "cebu", "Cebu City"], ["PH", "makati", "Makati"], ["PH", "pasig", "Pasig"],
  // Indonesia
  ["ID", "jakarta", "Jakarta"], ["ID", "surabaya", "Surabaya"], ["ID", "bandung", "Bandung"],
  ["ID", "medan", "Medan"], ["ID", "semarang", "Semarang"], ["ID", "bali", "Denpasar"],
  ["ID", "makassar", "Makassar"], ["ID", "yogyakarta", "Yogyakarta"],
  // Malaysia
  ["MY", "kuala-lumpur", "Kuala Lumpur"], ["MY", "george-town", "George Town"], ["MY", "johor-bahru", "Johor Bahru"],
  ["MY", "ipoh", "Ipoh"], ["MY", "shah-alam", "Shah Alam"], ["MY", "petaling-jaya", "Petaling Jaya"],
  // Singapore
  ["SG", "singapore", "Singapore"],
  // Hong Kong
  ["HK", "hong-kong", "Hong Kong"],
  // Taiwan
  ["TW", "taipei", "Taipei"], ["TW", "kaohsiung", "Kaohsiung"], ["TW", "taichung", "Taichung"],
  ["TW", "tainan", "Tainan"], ["TW", "hsinchu", "Hsinchu"],
  // Pakistan
  ["PK", "karachi", "Karachi"], ["PK", "lahore", "Lahore"], ["PK", "islamabad", "Islamabad"],
  ["PK", "faisalabad", "Faisalabad"], ["PK", "rawalpindi", "Rawalpindi"], ["PK", "peshawar", "Peshawar"],
  // Bangladesh
  ["BD", "dhaka", "Dhaka"], ["BD", "chittagong", "Chittagong"], ["BD", "khulna", "Khulna"],
  ["BD", "rajshahi", "Rajshahi"], ["BD", "sylhet", "Sylhet"],
  // Sri Lanka
  ["LK", "colombo", "Colombo"], ["LK", "kandy", "Kandy"], ["LK", "galle", "Galle"],
  ["LK", "jaffna", "Jaffna"], ["LK", "negombo", "Negombo"],
  // Kazakhstan
  ["KZ", "almaty", "Almaty"], ["KZ", "astana", "Astana"], ["KZ", "shymkent", "Shymkent"],
  ["KZ", "karaganda", "Karaganda"], ["KZ", "aktobe", "Aktobe"],
  // Uzbekistan
  ["UZ", "tashkent", "Tashkent"], ["UZ", "samarkand", "Samarkand"], ["UZ", "bukhara", "Bukhara"],
  ["UZ", "namangan", "Namangan"], ["UZ", "andijan", "Andijan"],
  // Azerbaijan
  ["AZ", "baku", "Baku"], ["AZ", "ganja", "Ganja"], ["AZ", "sumqayit", "Sumqayit"],
  // Georgia
  ["GE", "tbilisi", "Tbilisi"], ["GE", "batumi", "Batumi"], ["GE", "kutaisi", "Kutaisi"],
  // Armenia
  ["AM", "yerevan", "Yerevan"], ["AM", "gyumri", "Gyumri"], ["AM", "vanadzor", "Vanadzor"],
  // Qatar
  ["QA", "doha", "Doha", "דוחה"], ["QA", "al-wakrah", "Al Wakrah"], ["QA", "al-khor", "Al Khor"],
  // Kuwait
  ["KW", "kuwait-city", "Kuwait City"], ["KW", "hawalli", "Hawalli"], ["KW", "salmiya", "Salmiya"],
  // Bahrain
  ["BH", "manama", "Manama"], ["BH", "riffa", "Riffa"], ["BH", "muharraq", "Muharraq"],
  // Oman
  ["OM", "muscat", "Muscat"], ["OM", "salalah", "Salalah"], ["OM", "sohar", "Sohar"],
  // Jordan
  ["JO", "amman", "Amman", "עמאן"], ["JO", "zarqa", "Zarqa"], ["JO", "irbid", "Irbid"],
  ["JO", "aqaba", "Aqaba"], ["JO", "madaba", "Madaba"],
  // Lebanon
  ["LB", "beirut", "Beirut", "ביירות"], ["LB", "tripoli", "Tripoli"], ["LB", "sidon", "Sidon"],
  ["LB", "tyre", "Tyre"], ["LB", "jounieh", "Jounieh"],
  // Egypt
  ["EG", "cairo", "Cairo", "קהיר"], ["EG", "alexandria", "Alexandria", "אלכסנדריה"], ["EG", "giza", "Giza"],
  ["EG", "sharm-el-sheikh", "Sharm El Sheikh"], ["EG", "luxor", "Luxor"], ["EG", "aswan", "Aswan"],
  ["EG", "hurghada", "Hurghada"], ["EG", "port-said", "Port Said"],
  // Morocco
  ["MA", "casablanca", "Casablanca"], ["MA", "rabat", "Rabat"], ["MA", "marrakech", "Marrakech"],
  ["MA", "fes", "Fes"], ["MA", "tangier", "Tangier"], ["MA", "agadir", "Agadir"],
  // Tunisia
  ["TN", "tunis", "Tunis"], ["TN", "sfax", "Sfax"], ["TN", "sousse", "Sousse"],
  ["TN", "kairouan", "Kairouan"], ["TN", "bizerte", "Bizerte"],
  // Algeria
  ["DZ", "algiers", "Algiers"], ["DZ", "oran", "Oran"], ["DZ", "constantine", "Constantine"],
  ["DZ", "annaba", "Annaba"], ["DZ", "blida", "Blida"],
  // Nigeria
  ["NG", "lagos", "Lagos"], ["NG", "abuja", "Abuja"], ["NG", "kano", "Kano"],
  ["NG", "ibadan", "Ibadan"], ["NG", "port-harcourt", "Port Harcourt"], ["NG", "benin-city", "Benin City"],
  // Kenya
  ["KE", "nairobi", "Nairobi"], ["KE", "mombasa", "Mombasa"], ["KE", "kisumu", "Kisumu"],
  ["KE", "nakuru", "Nakuru"], ["KE", "eldoret", "Eldoret"],
  // South Africa
  ["ZA", "johannesburg", "Johannesburg"], ["ZA", "cape-town", "Cape Town"], ["ZA", "durban", "Durban"],
  ["ZA", "pretoria", "Pretoria"], ["ZA", "port-elizabeth", "Gqeberha"], ["ZA", "bloemfontein", "Bloemfontein"],
  // Ghana
  ["GH", "accra", "Accra"], ["GH", "kumasi", "Kumasi"], ["GH", "tamale", "Tamale"],
  // Tanzania
  ["TZ", "dar-es-salaam", "Dar es Salaam"], ["TZ", "dodoma", "Dodoma"], ["TZ", "arusha", "Arusha"],
  ["TZ", "mbeya", "Mbeya"], ["TZ", "zanzibar", "Zanzibar City"],
  // Uganda
  ["UG", "kampala", "Kampala"], ["UG", "gulu", "Gulu"], ["UG", "mbarara", "Mbarara"],
  // Rwanda
  ["RW", "kigali", "Kigali"], ["RW", "butare", "Butare"], ["RW", "gisenyi", "Gisenyi"],
  // Senegal
  ["SN", "dakar", "Dakar"], ["SN", "touba", "Touba"], ["SN", "thies", "Thiès"],
  // Mexico
  ["MX", "mexico-city", "Mexico City"], ["MX", "guadalajara", "Guadalajara"], ["MX", "monterrey", "Monterrey"],
  ["MX", "puebla", "Puebla"], ["MX", "tijuana", "Tijuana"], ["MX", "leon", "León"],
  ["MX", "merida", "Mérida"], ["MX", "cancun", "Cancún"], ["MX", "queretaro", "Querétaro"],
  // Brazil
  ["BR", "sao-paulo", "São Paulo"], ["BR", "rio", "Rio de Janeiro"], ["BR", "brasilia", "Brasília"],
  ["BR", "salvador", "Salvador"], ["BR", "fortaleza", "Fortaleza"], ["BR", "belo-horizonte", "Belo Horizonte"],
  ["BR", "manaus", "Manaus"], ["BR", "curitiba", "Curitiba"], ["BR", "recife", "Recife"],
  ["BR", "porto-alegre", "Porto Alegre"], ["BR", "goiania", "Goiânia"],
  // Argentina
  ["AR", "buenos-aires", "Buenos Aires"], ["AR", "cordoba", "Córdoba"], ["AR", "rosario", "Rosario"],
  ["AR", "mendoza", "Mendoza"], ["AR", "la-plata", "La Plata"], ["AR", "mar-del-plata", "Mar del Plata"],
  // Chile
  ["CL", "santiago", "Santiago"], ["CL", "valparaiso", "Valparaíso"], ["CL", "concepcion", "Concepción"],
  ["CL", "la-serena", "La Serena"], ["CL", "antofagasta", "Antofagasta"],
  // Colombia
  ["CO", "bogota", "Bogotá"], ["CO", "medellin", "Medellín"], ["CO", "cali", "Cali"],
  ["CO", "barranquilla", "Barranquilla"], ["CO", "cartagena", "Cartagena"], ["CO", "bucaramanga", "Bucaramanga"],
  // Peru
  ["PE", "lima", "Lima"], ["PE", "arequipa", "Arequipa"], ["PE", "trujillo", "Trujillo"],
  ["PE", "cusco", "Cusco"], ["PE", "chiclayo", "Chiclayo"],
  // Venezuela
  ["VE", "caracas", "Caracas"], ["VE", "maracaibo", "Maracaibo"], ["VE", "valencia-ve", "Valencia"],
  ["VE", "barquisimeto", "Barquisimeto"],
  // Ecuador
  ["EC", "quito", "Quito"], ["EC", "guayaquil", "Guayaquil"], ["EC", "cuenca", "Cuenca"],
  // Uruguay
  ["UY", "montevideo", "Montevideo"], ["UY", "salto", "Salto"], ["UY", "paysandu", "Paysandú"],
  // Costa Rica
  ["CR", "san-jose", "San José"], ["CR", "limon", "Limón"], ["CR", "alajuela", "Alajuela"],
  // Panama
  ["PA", "panama-city", "Panama City"], ["PA", "colon", "Colón"], ["PA", "david", "David"],
  // Guatemala
  ["GT", "guatemala-city", "Guatemala City"], ["GT", "quetzaltenango", "Quetzaltenango"],
  // Dominican Republic
  ["DO", "santo-domingo", "Santo Domingo"], ["DO", "santiago-do", "Santiago de los Caballeros"],
  ["DO", "la-romana", "La Romana"], ["DO", "puerto-plata", "Puerto Plata"],
  // Puerto Rico
  ["PR", "san-juan", "San Juan"], ["PR", "ponce", "Ponce"], ["PR", "mayaguez", "Mayagüez"],
  // Croatia
  ["HR", "zagreb", "Zagreb"], ["HR", "split", "Split"], ["HR", "rijeka", "Rijeka"],
  ["HR", "osijek", "Osijek"], ["HR", "dubrovnik", "Dubrovnik"],
  // Serbia
  ["RS", "belgrade", "Belgrade"], ["RS", "novi-sad", "Novi Sad"], ["RS", "nis", "Niš"],
  // Slovenia
  ["SI", "ljubljana", "Ljubljana"], ["SI", "maribor", "Maribor"], ["SI", "celje", "Celje"],
  // Slovakia
  ["SK", "bratislava", "Bratislava"], ["SK", "kosice", "Košice"], ["SK", "presov", "Prešov"],
  // Lithuania
  ["LT", "vilnius", "Vilnius"], ["LT", "kaunas", "Kaunas"], ["LT", "klaipeda", "Klaipėda"],
  // Latvia
  ["LV", "riga", "Riga"], ["LV", "daugavpils", "Daugavpils"], ["LV", "liepaja", "Liepāja"],
  // Estonia
  ["EE", "tallinn", "Tallinn"], ["EE", "tartu", "Tartu"], ["EE", "narva", "Narva"],
  // Iceland
  ["IS", "reykjavik", "Reykjavik"], ["IS", "kopavogur", "Kópavogur"], ["IS", "akureyri", "Akureyri"],
  // Luxembourg
  ["LU", "luxembourg-city", "Luxembourg City"], ["LU", "esch", "Esch-sur-Alzette"],
  // Malta
  ["MT", "valletta", "Valletta"], ["MT", "sliema", "Sliema"], ["MT", "st-julians", "St. Julian's"],
  // Cyprus
  ["CY", "nicosia", "Nicosia"], ["CY", "limassol", "Limassol"], ["CY", "larnaca", "Larnaca"],
  // Belarus
  ["BY", "minsk", "Minsk"], ["BY", "gomel", "Gomel"], ["BY", "vitebsk", "Vitebsk"],
  // Moldova
  ["MD", "chisinau", "Chișinău"], ["MD", "tiraspol", "Tiraspol"], ["MD", "balti", "Bălți"],
  // Iran
  ["IR", "tehran", "Tehran"], ["IR", "mashhad", "Mashhad"], ["IR", "isfahan", "Isfahan"],
  ["IR", "shiraz", "Shiraz"], ["IR", "tabriz", "Tabriz"],
  // Iraq
  ["IQ", "baghdad", "Baghdad"], ["IQ", "basra", "Basra"], ["IQ", "mosul", "Mosul"],
  ["IQ", "erbil", "Erbil"], ["IQ", "kirkuk", "Kirkuk"],
  // Palestine
  ["PS", "ramallah", "Ramallah", "רמאללה"], ["PS", "bethlehem", "Bethlehem", "בית לחם"],
  ["PS", "hebron", "Hebron", "חברון"], ["PS", "nablus", "Nablus", "שכם"],
  ["PS", "jenin", "Jenin"], ["PS", "gaza", "Gaza", "עזה"],
  // Cameroon
  ["CM", "douala", "Douala"], ["CM", "yaounde", "Yaoundé"], ["CM", "garoua", "Garoua"],
  // Ivory Coast
  ["CI", "abidjan", "Abidjan"], ["CI", "yamoussoukro", "Yamoussoukro"], ["CI", "bouake", "Bouaké"],
  // Angola
  ["AO", "luanda", "Luanda"], ["AO", "huambo", "Huambo"], ["AO", "lobito", "Lobito"],
  // Mozambique
  ["MZ", "maputo", "Maputo"], ["MZ", "beira", "Beira"], ["MZ", "nampula", "Nampula"],
  // Zimbabwe
  ["ZW", "harare", "Harare"], ["ZW", "bulawayo", "Bulawayo"], ["ZW", "mutare", "Mutare"],
  // Namibia
  ["NA", "windhoek", "Windhoek"], ["NA", "walvis-bay", "Walvis Bay"], ["NA", "swakopmund", "Swakopmund"],
  // Botswana
  ["BW", "gaborone", "Gaborone"], ["BW", "francistown", "Francistown"], ["BW", "maun", "Maun"],
  // Paraguay
  ["PY", "asuncion", "Asunción"], ["PY", "ciudad-del-este", "Ciudad del Este"],
  // Bolivia
  ["BO", "la-paz", "La Paz"], ["BO", "santa-cruz", "Santa Cruz"], ["BO", "cochabamba", "Cochabamba"],
  // Cuba
  ["CU", "havana", "Havana"], ["CU", "santiago-cu", "Santiago de Cuba"], ["CU", "camaguey", "Camagüey"],
  // Nepal
  ["NP", "kathmandu", "Kathmandu"], ["NP", "pokhara", "Pokhara"], ["NP", "lalitpur", "Lalitpur"],
  // Myanmar
  ["MM", "yangon", "Yangon"], ["MM", "mandalay", "Mandalay"], ["MM", "naypyidaw", "Naypyidaw"],
  // Cambodia
  ["KH", "phnom-penh", "Phnom Penh"], ["KH", "siem-reap", "Siem Reap"], ["KH", "battambang", "Battambang"],
  // Laos
  ["LA", "vientiane", "Vientiane"], ["LA", "luang-prabang", "Luang Prabang"], ["LA", "pakse", "Pakse"],
  // Mongolia
  ["MN", "ulaanbaatar", "Ulaanbaatar"], ["MN", "erdenet", "Erdenet"], ["MN", "darkhan", "Darkhan"],
  // More US cities
  ["US", "charlotte", "Charlotte"], ["US", "nashville", "Nashville"], ["US", "indianapolis", "Indianapolis"],
  ["US", "columbus", "Columbus"], ["US", "fort-worth", "Fort Worth"], ["US", "memphis", "Memphis"],
  ["US", "baltimore", "Baltimore"], ["US", "milwaukee", "Milwaukee"], ["US", "albuquerque", "Albuquerque"],
  ["US", "tucson", "Tucson"], ["US", "fresno", "Fresno"], ["US", "sacramento", "Sacramento"],
  ["US", "kansas-city", "Kansas City"], ["US", "mesa", "Mesa"], ["US", "atlanta", "Atlanta"],
  ["US", "omaha", "Omaha"], ["US", "colorado-springs", "Colorado Springs"], ["US", "raleigh", "Raleigh"],
  ["US", "long-beach", "Long Beach"], ["US", "virginia-beach", "Virginia Beach"], ["US", "oakland", "Oakland"],
  ["US", "minneapolis", "Minneapolis"], ["US", "tulsa", "Tulsa"], ["US", "tampa", "Tampa"],
  ["US", "arlington", "Arlington"], ["US", "new-orleans", "New Orleans"], ["US", "wichita", "Wichita"],
  ["US", "cleveland", "Cleveland"], ["US", "bakersfield", "Bakersfield"], ["US", "aurora", "Aurora"],
  ["US", "anaheim", "Anaheim"], ["US", "honolulu", "Honolulu"], ["US", "santa-ana", "Santa Ana"],
  ["US", "riverside", "Riverside"], ["US", "corpus-christi", "Corpus Christi"], ["US", "lexington", "Lexington"],
  ["US", "pittsburgh", "Pittsburgh"], ["US", "anchorage", "Anchorage"], ["US", "stockton", "Stockton"],
  ["US", "cincinnati", "Cincinnati"], ["US", "st-louis", "St. Louis"], ["US", "orlando", "Orlando"],
  ["US", "buffalo", "Buffalo"], ["US", "jersey-city", "Jersey City"], ["US", "chandler", "Chandler"],
  // More UK
  ["GB", "nottingham", "Nottingham"], ["GB", "southampton", "Southampton"], ["GB", "leicester", "Leicester"],
  ["GB", "coventry", "Coventry"], ["GB", "bradford", "Bradford"], ["GB", "aberdeen", "Aberdeen"],
  ["GB", "plymouth", "Plymouth"], ["GB", "stoke", "Stoke-on-Trent"], ["GB", "wolverhampton", "Wolverhampton"],
  ["GB", "derby", "Derby"], ["GB", "swansea", "Swansea"], ["GB", "southampton", "Southampton"],
  // More France
  ["FR", "toulon", "Toulon"], ["FR", "grenoble", "Grenoble"], ["FR", "dijon", "Dijon"],
  ["FR", "angers", "Angers"], ["FR", "nimes", "Nîmes"], ["FR", "aix", "Aix-en-Provence"],
  ["FR", "clermont", "Clermont-Ferrand"], ["FR", "le-havre", "Le Havre"], ["FR", "saint-etienne", "Saint-Étienne"],
  // More Germany
  ["DE", "nuremberg", "Nuremberg"], ["DE", "duisburg", "Duisburg"], ["DE", "bochum", "Bochum"],
  ["DE", "wuppertal", "Wuppertal"], ["DE", "bielefeld", "Bielefeld"], ["DE", "bonn", "Bonn"],
  ["DE", "mannheim", "Mannheim"], ["DE", "karlsruhe", "Karlsruhe"], ["DE", "augsburg", "Augsburg"],
  ["DE", "wiesbaden", "Wiesbaden"], ["DE", "munster", "Münster"], ["DE", "aachen", "Aachen"],
  // More Russia
  ["RU", "chelyabinsk", "Chelyabinsk"], ["RU", "ufa", "Ufa"], ["RU", "volgograd", "Volgograd"],
  ["RU", "perm", "Perm"], ["RU", "krasnoyarsk", "Krasnoyarsk"], ["RU", "voronezh", "Voronezh"],
  ["RU", "saratov", "Saratov"], ["RU", "krasnodar", "Krasnodar"], ["RU", "tolyatti", "Tolyatti"],
  ["RU", "izhevsk", "Izhevsk"], ["RU", "barnaul", "Barnaul"], ["RU", "vladivostok", "Vladivostok"],
  // More Canada
  ["CA", "surrey", "Surrey"], ["CA", "laval", "Laval"], ["CA", "london-ca", "London"], ["CA", "kitchener", "Kitchener"],
  ["CA", "windsor", "Windsor"], ["CA", "saskatoon", "Saskatoon"], ["CA", "regina", "Regina"],
  ["CA", "st-johns", "St. John's"], ["CA", "barrie", "Barrie"], ["CA", "kelowna", "Kelowna"],
  // More Ethiopia
  ["ET", "dessie", "Dessie"], ["ET", "harar", "Harar"], ["ET", "jijiga", "Jijiga"],
  ["ET", "shashamane", "Shashamane"], ["ET", "debre-markos", "Debre Markos"],
  // More Saudi
  ["SA", "buraidah", "Buraidah"], ["SA", "khamis-mushait", "Khamis Mushait"], ["SA", "hail", "Hail"],
  ["SA", "najran", "Najran"], ["SA", "jubail", "Jubail"],
  // More UAE
  ["AE", "al-ain", "Al Ain"], ["AE", "umm-al-quwain", "Umm Al Quwain"],
];

function esc(s) {
  return s.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/'/g, "\\'");
}

// Generate countries.ts
const countryCodes = countries.map((c) => c.code);
let countriesTs = `import type { Locale } from "@/lib/i18n/types";

export const COUNTRIES = [\n`;
for (const c of countries) {
  countriesTs += `  "${c.code}",\n`;
}
countriesTs += `] as const;

export type CountryCode = (typeof COUNTRIES)[number];

export const COUNTRY_COOKIE = "trust_country";
export const SEARCH_COUNTRY_ALL = "all" as const;

export const countryConfig: Record<
  CountryCode,
  { flag: string; names: Record<Locale, string> }
> = {\n`;

for (const c of countries) {
  countriesTs += `  ${c.code}: {\n`;
  countriesTs += `    flag: "${c.flag}",\n`;
  countriesTs += `    names: {\n`;
  countriesTs += `      he: "${esc(c.he ?? c.en)}",\n`;
  countriesTs += `      en: "${esc(c.en)}",\n`;
  countriesTs += `      ru: "${esc(c.ru ?? c.en)}",\n`;
  countriesTs += `      fr: "${esc(c.fr ?? c.en)}",\n`;
  countriesTs += `      ar: "${esc(c.ar ?? c.en)}",\n`;
  countriesTs += `      am: "${esc(c.am ?? c.en)}",\n`;
  countriesTs += `      es: "${esc(c.es ?? countryEsName(c.en))}",\n`;
  countriesTs += `    },\n`;
  countriesTs += `  },\n`;
}

countriesTs += `};

export function isValidCountry(value: string): value is CountryCode {
  return value in countryConfig;
}

export function getCountryName(code: CountryCode, locale: Locale): string {
  return countryConfig[code].names[locale] ?? countryConfig[code].names.en;
}
`;

writeFileSync(join(root, "lib", "countries.ts"), countriesTs);

// Generate world cities (new cities only - existing IL/US/GB etc. stay in city-data.ts)
let worldTs = `import type { CountryCode } from "@/lib/countries";
import type { Locale } from "../types";
import type { CityEntry } from "./helpers";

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
    es: labels.es ?? labels.en,
  };
}

/** Auto-generated world cities — run scripts/generate-locations.mjs to update */
export const WORLD_CITIES: CityEntry[] = [\n`;

const existingPrefixes = new Set([
  "il-", "us-", "gb-", "fr-", "de-", "ru-", "et-", "sa-", "ae-", "ca-",
]);

for (const [country, slug, name, he] of cityData) {
  const id = `${country.toLowerCase()}-${slug}`;
  const canonical = name;
  const ex = resolveExonyms(name, he ? { he } : {});
  const heLabel = he ? `, he: "${esc(he)}"` : "";
  worldTs += `  city("${id}", "${country}", "${esc(canonical)}", { en: "${esc(name)}"${heLabel}, ru: "${esc(ex.ru)}", fr: "${esc(ex.fr)}", ar: "${esc(ex.ar)}", am: "${esc(ex.am)}", es: "${esc(ex.es)}" }),\n`;
}

worldTs += `];\n`;

writeFileSync(join(root, "lib", "i18n", "cities", "world.ts"), worldTs);

console.log(`Generated ${countries.length} countries and ${cityData.length} world cities.`);
