// Cloudflare Pages Function: POST /api/lead
// מקבל פנייה מהטופס באתר ומעביר אותה לCRM בצד השרת, כך שהמפתח לא נחשף בדפדפן.
// ברירת מחדל: ה-CRM ב-https://crm.creditpremium.co.il, נקודת הקליטה הציבורית (בלי מפתח).
// אם מגדירים ב-Cloudflare Pages את CRM_LEAD_SECRET (מפתח מהגדרות ה-CRM), עוברים לקליטה עם מפתח.
//   CRM_INTAKE_URL (לא חובה), כתובת הבסיס של ה-CRM
//   CRM_LEAD_SECRET (לא חובה), המפתח מהגדרות ה-CRM

const TOPICS = ['איחוד הלוואות', 'הסדרי חובות', 'אשראי לעסקים', 'שיפור דירוג אשראי', 'משהו אחר'];
const str = (v, max) => String(v ?? '').trim().slice(0, max);

export async function onRequestPost({ request, env }) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'bad_json' }, 400);
  }

  // מלכודת לבוטים: שדה נסתר שבני אדם לא ממלאים
  if (body.company) return json({ ok: true });

  const lead = {
    name: str(body.name, 120),
    phone: str(body.phone, 20),
    topic: TOPICS.includes(body.topic) ? body.topic : 'משהו אחר',
    source_url: str(body.source_url, 500),
    utm_source: str(body.utm_source, 100),
    utm_medium: str(body.utm_medium, 100),
    utm_campaign: str(body.utm_campaign, 100),
    utm_content: str(body.utm_content, 100),
    utm_term: str(body.utm_term, 100),
    consent: body.consent === true,
    source: 'website',
  };
  if (!lead.consent) return json({ ok: false, error: 'consent_required' }, 400);
  lead.full_name = lead.name;
  lead.reason = lead.topic;

  const base = (env.CRM_INTAKE_URL || 'https://crm.creditpremium.co.il').replace(/\/+$/, '');
  const keyed = Boolean(env.CRM_LEAD_SECRET);
  const url = base + (keyed ? '/api/intake/leads' : '/api/public/website-lead');
  const headers = { 'Content-Type': 'application/json; charset=utf-8' };
  if (keyed) headers['X-Lead-Secret'] = env.CRM_LEAD_SECRET;
  else headers.Origin = 'https://creditpremium.co.il'; // the public endpoint only accepts the site's own origin
  const send = () => fetch(url, { method: 'POST', headers, body: JSON.stringify(lead) });

  let res;
  try {
    res = await send();
    if (res.status >= 500) res = await send(); // ניסיון חוזר אחד, בטוח, כפילויות מסומנות בCRM
  } catch {
    return json({ ok: false, error: 'crm_unreachable' }, 502);
  }

  if (res.status === 201 || res.ok) return json({ ok: true });
  if (res.status === 422) {
    const data = await res.json().catch(() => ({}));
    return json({ ok: false, error: 'validation_failed', fields: data.fields || {} }, 422);
  }
  return json({ ok: false, error: 'crm_error', status: res.status }, 502);
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });
}
