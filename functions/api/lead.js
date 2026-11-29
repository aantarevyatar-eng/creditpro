// Cloudflare Pages Function: POST /api/lead
// מקבל פנייה מהטופס באתר ומעביר אותה ל-CRM בצד השרת, כך שהסוד לא נחשף בדפדפן.
// הגדרות (Cloudflare Pages → Settings → Variables and Secrets):
//   CRM_LEAD_URL     – כתובת קליטת הלידים ב-CRM
//   CRM_LEAD_SECRET  – סוד משותף שנשלח בכותרת X-Lead-Secret

const TOPICS = ['איחוד הלוואות', 'הסדרי חובות', 'אשראי לעסקים', 'שיפור דירוג אשראי', 'משהו אחר'];

export async function onRequestPost({ request, env }) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'bad_json' }, 400);
  }

  const name = String(body.name || '').trim().slice(0, 120);
  const phone = String(body.phone || '').replace(/[^\d+]/g, '').slice(0, 20);
  const topic = TOPICS.includes(body.topic) ? body.topic : 'משהו אחר';
  if (!name || phone.length < 9 || body.consent !== true) {
    return json({ ok: false, error: 'invalid' }, 400);
  }
  // מלכודת לבוטים: שדה נסתר שבני אדם לא ממלאים
  if (body.company) return json({ ok: true });

  const lead = {
    name,
    phone,
    topic,
    source_url: String(body.source_url || '').slice(0, 500),
    utm_source: String(body.utm_source || '').slice(0, 100),
    utm_medium: String(body.utm_medium || '').slice(0, 100),
    utm_campaign: String(body.utm_campaign || '').slice(0, 100),
    consent: true,
    created_at: new Date().toISOString(),
  };

  if (!env.CRM_LEAD_URL) {
    return json({ ok: false, error: 'crm_not_configured' }, 503);
  }

  const res = await fetch(env.CRM_LEAD_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Lead-Secret': env.CRM_LEAD_SECRET || '' },
    body: JSON.stringify(lead),
  });
  if (!res.ok) return json({ ok: false, error: 'crm_error' }, 502);
  return json({ ok: true });
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });
}
