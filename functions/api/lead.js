// Cloudflare Pages Function: POST /api/lead
// מקבל פנייה מהטופס באתר ומעביר אותה ל-CRM בצד השרת, כך שהמפתח לא נחשף בדפדפן.
// הגדרות (Cloudflare Pages → Settings → Variables and Secrets):
//   CRM_INTAKE_URL   – כתובת הבסיס של ה-CRM, למשל https://crm.creditpremium.co.il
//   CRM_LEAD_SECRET  – המפתח מתוך ה-CRM: הגדרות → "קליטת לידים אוטומטית"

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
  if (!env.CRM_INTAKE_URL) return json({ ok: false, error: 'crm_not_configured' }, 503);

  const url = env.CRM_INTAKE_URL.replace(/\/+$/, '') + '/api/intake/leads';
  const send = () =>
    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Lead-Secret': env.CRM_LEAD_SECRET || '' },
      body: JSON.stringify(lead),
    });

  let res;
  try {
    res = await send();
    if (res.status >= 500) res = await send(); // ניסיון חוזר אחד – בטוח, כפילויות מסומנות ב-CRM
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
