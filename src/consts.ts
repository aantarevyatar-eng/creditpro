// כל פרטי העסק במקום אחד. מה שמסומן TODO צריך להחליף בפרטים אמיתיים.
export const SITE = {
  name: 'קרדיט פאת׳',
  nameEn: 'CreditPath',
  // הדומיין נקבע במשתנה הסביבה SITE_URL (ב-Cloudflare Pages). עד שנבחר דומיין – כתובת ה-pages.dev.
  url: ((typeof process !== 'undefined' && process.env.SITE_URL) || 'https://creditpro.pages.dev').replace(/\/+$/, ''),
  tagline: 'ייעוץ אשראי, הסדרי חובות ואיחוד הלוואות',
  description:
    'קרדיט פאת׳ – ייעוץ אשראי אישי לפרטיים ולעסקים: איחוד הלוואות, הסדרי חובות, שיפור דירוג אשראי וליווי מול הבנקים. שיחת היכרות ללא עלות.',
  phone: '050-000-0000', // TODO
  phoneIntl: '972500000000', // TODO: אותו מספר בפורמט בינלאומי, בלי + ובלי 0 בהתחלה
  email: 'info@creditpath.co.il', // TODO: לפתוח תיבה (למשל Cloudflare Email Routing לג'ימייל)
  area: 'כל הארץ', // TODO
  owner: {
    name: 'שם היועץ', // TODO
    title: 'יועץ אשראי ומימון',
    bio: 'TODO: כמה משפטים על הניסיון, הרקע וההסמכות שלך.',
  },
  hours: 'א׳–ה׳ 9:00–19:00', // TODO
};

export const NAV = [
  { href: '/', label: 'בית' },
  { href: '/services/', label: 'שירותים' },
  { href: '/blog/', label: 'מדריכים' },
  { href: '/about/', label: 'אודות' },
  { href: '/contact/', label: 'צור קשר' },
];
