// כל פרטי העסק במקום אחד. מה שמסומן TODO צריך להחליף בפרטים אמיתיים.
export const SITE = {
  name: 'קרדיט פרימיום',
  nameEn: 'Credit Premium',
  // הדומיין נקבע במשתנה הסביבה SITE_URL (ב-Cloudflare Pages). עד שנבחר דומיין – כתובת ה-pages.dev.
  url: ((typeof process !== 'undefined' && process.env.SITE_URL) || 'https://creditpro.pages.dev').replace(/\/+$/, ''),
  tagline: 'תיקון נתוני BDI, הסדרי חוב וסגירת תיקי הוצאה לפועל',
  description:
    'קרדיט פרימיום – תיקון נתונים שליליים ב-BDI, ייעוץ פיננסי, סגירת תיקי הוצאה לפועל לפי תקנה 126(ד) והסדרי חוב בהוצאה לפועל. ליווי אישי, שיחת היכרות ללא עלות.',
  phone: '050-000-0000',
  phoneIntl: '972500000000',
  // המייל יוצג באתר רק כש-emailActive=true (אחרי קניית הדומיין והגדרת הפניה לג'ימייל)
  email: 'info@creditpremium.co.il',
  emailActive: false,
  area: 'כל הארץ',
  serviceMode: 'בטלפון, בזום ובפגישה לפי תיאום',
  owner: {
    name: 'אביתר ענתר',
    title: 'מומחה לפתרונות תשלום ואיחוד הלוואות',
    // TODO: לחזק ולהרחיב – ניסיון, מספר לקוחות, השכלה
    bio: 'יזם עם רקע וניסיון בשוק ההון, שמלווה אנשים ומשפחות בבניית התנהלות כלכלית בריאה – מאיחוד הלוואות ופתרונות תשלום ועד הבנה של דוח האשראי ותכנון קדימה. אצלי מדברים ישירות עם היועץ, לא עם מוקד.',
  },
  hours: 'א׳–ה׳ 10:00–18:00',
};

// רשתות חברתיות – מופיעות בתחתית העמוד ובסימון לגוגל (sameAs)
// TODO: להוסיף אינסטגרם (@creditpremium.il) כשהחשבון פעיל
export const SOCIAL: { label: string; url: string }[] = [
  { label: 'פייסבוק', url: 'https://www.facebook.com/profile.php?id=61596869678881' },
];

// פס מספרים מתחת לחלק העליון בדף הבית. מוצג רק כשיש כאן מספרים אמיתיים.
// לדוגמה: { value: '12', label: 'שנות ניסיון' }, { value: '+800', label: 'לקוחות שליווינו' }
export const STATS: { value: string; label: string }[] = [];

export const NAV = [
  { href: '/', label: 'בית' },
  { href: '/services/', label: 'שירותים' },
  { href: '/blog/', label: 'מדריכים' },
  { href: '/tools/loan-consolidation-calculator/', label: 'מחשבון' },
  { href: '/about/', label: 'אודות' },
  { href: '/contact/', label: 'צור קשר' },
];
