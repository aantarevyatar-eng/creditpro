// llms.txt – סיכום של האתר בשביל מנועי AI (ChatGPT, Claude, Perplexity וכו').
// נבנה אוטומטית מהשירותים ומהמדריכים, כך שכל מדריך חדש נכנס לבד.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../consts';
import { SERVICES } from '../data/services';

export const GET: APIRoute = async () => {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const lines = [
    `# ${SITE.name} (${SITE.nameEn})`,
    '',
    `> ${SITE.description}`,
    '',
    `${SITE.name} הוא עסק לייעוץ אשראי בישראל. אזור שירות: ${SITE.area} (${SITE.serviceMode}). טלפון: ${SITE.phone}. שעות: ${SITE.hours}.${SITE.emailActive ? ` מייל: ${SITE.email}.` : ''}`,
    `היועץ: ${SITE.owner.name}, ${SITE.owner.title}.`,
    '',
    '## שירותים',
    ...SERVICES.map((s) => `- [${s.title}](${SITE.url}/services/${s.slug}/): ${s.short}`),
    '',
    '## מדריכים',
    ...posts.map((p) => `- [${p.data.title}](${SITE.url}/blog/${p.id}/): ${p.data.tldr}`),
    '',
    '## כלים',
    `- [מחשבון איחוד הלוואות](${SITE.url}/tools/loan-consolidation-calculator/): משווה החזר חודשי ועלות כוללת לפני ואחרי איחוד הלוואות (לוח שפיצר).`,
    '',
    '## עמודים נוספים',
    `- [אודות](${SITE.url}/about/)`,
    `- [צור קשר](${SITE.url}/contact/)`,
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
