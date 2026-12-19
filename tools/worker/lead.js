// Modern Forest – lead mailer (Cloudflare Worker). POST /lead -> one email to Modern Forest.
// Secrets/vars (set in Cloudflare, never in the repo):
//   RESEND_API_KEY  – key of the mail service (resend.com)
//   MAIL_FROM       – verified sender, e.g. "Modern Forest Apps <apps@your-domain>"
//   MAIL_TO         – modernforest.global@gmail.com
//   ALLOWED_ORIGINS – comma list of app origins, e.g. "https://modernforest.github.io"
// The apps call it when window.MF_LEAD_API is set (app/config.js). Until then they open a ready email instead.
const MAX_BODY = 12e6, MAX_FIELDS = 80, MAX_VAL = 20000, MAX_FILES = 6, MAX_FILE = 4e6;
const hits = new Map(); // best-effort per-IP limit (per isolate)
function limited(ip) {
  const now = Date.now(), w = hits.get(ip) || [];
  const recent = w.filter(t => now - t < 600000); recent.push(now); hits.set(ip, recent);
  return recent.length > 20;
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function cors(origin, env) {
  const ok = String(env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
  const allow = ok.includes(origin) ? origin : '';
  return { 'access-control-allow-origin': allow, 'access-control-allow-methods': 'POST, OPTIONS', 'access-control-allow-headers': 'content-type', 'vary': 'origin' };
}
export default {
  async fetch(req, env) {
    const url = new URL(req.url), origin = req.headers.get('origin') || '', h = cors(origin, env);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
    if (url.pathname !== '/lead' || req.method !== 'POST') return new Response('not found', { status: 404, headers: h });
    if (!h['access-control-allow-origin']) return new Response('forbidden', { status: 403, headers: h });
    const ip = req.headers.get('cf-connecting-ip') || '';
    if (limited(ip)) return new Response('slow down', { status: 429, headers: h });
    const len = +(req.headers.get('content-length') || 0);
    if (len > MAX_BODY) return new Response('too large', { status: 413, headers: h });
    let j; try { j = await req.json(); } catch (_) { return new Response('bad json', { status: 400, headers: h }); }
    const fields = Object.entries(j.fields || {}).slice(0, MAX_FIELDS).map(([k, v]) => [String(k).slice(0, 200), String(v).slice(0, MAX_VAL)]);
    const subject = String(j.subject || 'Modern Forest – request').replace(/[\r\n]+/g, ' ').slice(0, 200);
    const files = (Array.isArray(j.files) ? j.files : []).slice(0, MAX_FILES)
      .filter(f => f && typeof f.data === 'string' && f.data.length * 0.75 <= MAX_FILE)
      .map(f => ({ filename: String(f.name || 'file').replace(/[^\w.\- ]/g, '_').slice(0, 100), content: f.data }));
    const html = `<h2>${esc(subject)}</h2><table cellpadding="6" style="border-collapse:collapse">${fields.map(([k, v]) => `<tr><td style="vertical-align:top;font-weight:bold">${esc(k)}</td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`).join('')}</table><p style="color:#777;font-size:12px">${esc(j.kind || '')} · ${esc(j.app || '')} · ${esc(j.page || '')}</p>`;
    const replyTo = (fields.find(([k, v]) => /@/.test(v) && /mail|מייל|почт|البريد|e-?post|correo|メール|이메일|ელფოსტ/i.test(k)) || [])[1];
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST', headers: { authorization: 'Bearer ' + env.RESEND_API_KEY, 'content-type': 'application/json' },
      body: JSON.stringify({ from: env.MAIL_FROM, to: [env.MAIL_TO], subject, html, attachments: files, ...(replyTo ? { reply_to: replyTo } : {}) })
    });
    return new Response(JSON.stringify({ ok: r.ok }), { status: r.ok ? 200 : 502, headers: { ...h, 'content-type': 'application/json' } });
  }
};
