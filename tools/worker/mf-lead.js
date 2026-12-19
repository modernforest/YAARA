// Modern Forest – mf-lead worker
// Receives details from the apps (Yaara, Sylvia, app2) and emails them to Modern Forest.
// Secrets: RESEND_KEY (required). YAARA_CODE (optional: an internal access code, so project drafts are analyzed).
const TO = 'modernforest.global@gmail.com';
const API = 'https://yaara-api.modanyshay.workers.dev';
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'POST, OPTIONS', 'access-control-allow-headers': 'content-type' };
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, 'content-type': 'application/json' } });
const esc = s => String(s == null ? '' : s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

async function send(env, subject, html, attachments) {
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: 'Bearer ' + env.RESEND_KEY, 'content-type': 'application/json' },
    body: JSON.stringify({ from: 'Modern Forest App <onboarding@resend.dev>', to: [env.TO || TO], subject, html, attachments })
  });
  return r.ok;
}

async function draft(env, d) {
  try {
    const r = await fetch(API + '/', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-yaara-code': env.YAARA_CODE },
      body: JSON.stringify({ prompt: d.prompt, images: (d.images || []).slice(0, 6), tier: 'default' })
    });
    const j = await r.json().catch(() => ({}));
    return r.ok ? (j.text || '') : ('analysis failed: ' + (j.error || r.status));
  } catch (e) { return 'analysis failed: ' + e.message; }
}

export default {
  async fetch(req, env, ctx) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
    if (req.method !== 'POST') return new Response('mf-lead ok', { headers: CORS });
    const raw = await req.text();
    if (raw.length > 20e6) return J({ ok: false, error: 'too big' }, 413);
    let d; try { d = JSON.parse(raw); } catch (_) { return J({ ok: false, error: 'bad json' }, 400); }
    if (!env.RESEND_KEY) return J({ ok: false, error: 'no RESEND_KEY' }, 500);
    const f = d.fields || {};
    const rows = Object.keys(f).map(k => `<tr><td style="padding:4px 10px;color:#555">${esc(k)}</td><td style="padding:4px 10px"><b>${esc(f[k])}</b></td></tr>`).join('');
    const subject = `[${esc(d.app || 'App')}${d.v ? ' ' + esc(d.v) : ''}] ${d.subject || d.kind || 'lead'}`.slice(0, 180);
    const html = (body) => `<div dir="auto" style="font-family:Arial,sans-serif;font-size:15px"><h2>${esc(d.subject || d.kind)}</h2><table>${rows}</table>${d.text ? `<pre style="white-space:pre-wrap;font-family:inherit">${esc(d.text)}</pre>` : ''}${body || ''}<p style="color:#888;font-size:12px">${esc(new Date().toISOString())}</p></div>`;
    const att = (d.files || []).slice(0, 12).filter(x => x && x.b64).map(x => ({ filename: String(x.name || 'file.jpg').slice(0, 80), content: x.b64 }));
    (d.images || []).slice(0, 6).forEach((b, i) => att.push({ filename: `image_${i + 1}.jpg`, content: b }));
    if (d.kind === 'project' && d.prompt) {
      // answer fast, analyze in the background, then send a second email with the draft
      const ok = await send(env, subject, html('<p>Draft analysis will follow in a separate email.</p>'), att);
      if (env.YAARA_CODE) ctx.waitUntil((async () => {
        const t = await draft(env, d);
        await send(env, subject + ' – DRAFT ANALYSIS', html(`<h3>Draft analysis (not shown to the client)</h3><pre style="white-space:pre-wrap">${esc(t)}</pre><h3>Prompt</h3><pre style="white-space:pre-wrap;font-size:12px">${esc(d.prompt)}</pre>`), [{ filename: 'draft.json', content: btoa(unescape(encodeURIComponent(t))) }]);
      })());
      return J({ ok });
    }
    const ok = await send(env, subject, html(), att);
    return J({ ok });
  }
};
