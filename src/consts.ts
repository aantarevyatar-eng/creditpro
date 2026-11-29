// כל פרטי העסק במקום אחד. מה שמסומן TODO צריך להחליף בפרטים אמיתיים.
export const SITE = {
  name: 'קרדיט פרימיום',
  nameEn: 'Credit Premium',
  // הדומיין נקבע במשתנה הסביבה SITE_URL (ב-Cloudflare Pages). עד שנבחר דומיין – כתובת ה-pages.dev.
  url: ((typeof process !== 'undefined' && process.env.SITE_URL) || 'https://creditpro.pages.dev').replace(/\/+$/, ''),
  tagline: 'ייעוץ אשראי, הסדרי חובות ואיחוד הלוואות',
  description:
    'קרדיט פרימיום – ייעוץ אשראי אישי לפרטיים ולעסקים: איחוד הלוואות, הסדרי חובות, שיפור דירוג אשראי וליווי מול הבנקים. שיחת היכרות ללא עלות.',
  phone: '050-000-0000', // TODO
  phoneIntl: '972500000000', // TODO: אותו מספר בפורמט בינלאומי, בלי + ובלי 0 בהתחלה
  email: 'info@creditpremium.co.il', // TODO: לפתוח תיבה (למשל Cloudflare Email Routing לג'ימייל)
  area: 'כל הארץ', // TODO
  owner: {
    name: 'שם היועץ', // TODO
    title: 'יועץ אשראי ומימון',
    bio: 'TODO: כמה משפטים על הניסיון, הרקע וההסמכות שלך.',
  },
  hours: 'א׳–ה׳ 9:00–19:00', // TODO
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
