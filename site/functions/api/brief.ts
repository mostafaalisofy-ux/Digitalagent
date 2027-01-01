// POST /api/brief: the contact form's enquiry, emailed to the team (Cloudflare Pages Function; docs/DEPLOY_CLOUDFLARE.md).
// Sends through Resend's HTTP API with the visitor's address (when given) as Reply-To. Until RESEND_API_KEY and BRIEF_TO are set it answers
// 503, and the form falls back to opening the visitor's email app (ContactForm.astro), so no enquiry is lost before launch.
// No enquiry is stored here. Spam guards: same-origin only, a honeypot field, a minimum fill time, length limits.
// BRIEF_DRY_RUN=1 (local testing only) accepts and validates without sending.
interface Env { RESEND_API_KEY?: string; BRIEF_TO?: string; BRIEF_FROM?: string; BRIEF_DRY_RUN?: string }
type Ctx = { request: Request; env: Env };

const LIMIT: Record<string, number> = { name: 120, email: 200, company: 160, role: 120, industry: 120, market: 80, timeline: 80,
  phone: 40, website: 300, budget: 120, services: 400, message: 5000, lang: 2, page: 300 };
const LABEL: [string, string][] = [['name', 'Name'], ['email', 'Email'], ['phone', 'Phone'], ['company', 'Company'], ['role', 'Role'], ['industry', 'Industry'],
  ['market', 'Market'], ['timeline', 'Timeline'], ['website', 'Website'], ['services', 'Needs'], ['budget', 'Monthly media budget']];
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export const onRequestPost = async ({ request, env }: Ctx) => {
  const origin = request.headers.get('origin');
  if (origin && new URL(origin).host !== new URL(request.url).host) return json({ ok: false, reason: 'origin' }, 403);
  let b: Record<string, unknown>;
  try { b = await request.json(); } catch { return json({ ok: false, reason: 'bad_request' }, 400); }
  if (b.company_url) return json({ ok: true });                                 // honeypot: look successful, send nothing
  if (typeof b.t === 'number' && b.t < 3000) return json({ ok: true });         // filled in under 3 s: a bot
  const v: Record<string, string> = {};
  for (const [k, max] of Object.entries(LIMIT)) {
    const raw = b[k]; if (raw == null) continue;
    const s = String(raw).trim(); if (s.length > max) return json({ ok: false, reason: 'too_long', field: k }, 400); v[k] = s;
  }
  for (const k of ['name', 'message']) if (!v[k]) return json({ ok: false, reason: 'missing', field: k }, 400);
  if (!v.email && !v.phone) return json({ ok: false, reason: 'missing', field: 'email' }, 400);   // one of the two is enough
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) return json({ ok: false, reason: 'email' }, 400);
  if (env.BRIEF_DRY_RUN === '1') return json({ ok: true, dry: true });
  if (!env.RESEND_API_KEY || !env.BRIEF_TO) return json({ ok: false, reason: 'not_configured' }, 503);

  const rows = LABEL.map(([k, l]) => [l, v[k] || '-']);
  const text = [...rows.map(([l, x]) => `${l}: ${x}`), '', v.message, '', `Language: ${v.lang || '-'} · Page: ${v.page || '-'}`].join('\n');
  const html = `<table cellpadding="6" style="font:14px/1.5 sans-serif;border-collapse:collapse">${rows.map(([l, x]) => `<tr><td style="color:#77748A">${esc(l)}</td><td>${esc(x)}</td></tr>`).join('')}</table>`
    + `<p style="font:15px/1.6 sans-serif;white-space:pre-wrap">${esc(v.message)}</p><p style="font:12px sans-serif;color:#77748A">Language: ${esc(v.lang || '-')} · Page: ${esc(v.page || '-')}</p>`;
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST', headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: env.BRIEF_FROM || 'SayTamm website <website@saytamm.com>', to: env.BRIEF_TO.split(',').map((s) => s.trim()),
      reply_to: v.email || undefined, subject: `New project enquiry: ${v.company || v.name}`, text, html }),
  });
  return r.ok ? json({ ok: true }) : json({ ok: false, reason: 'send_failed' }, 502);
};
