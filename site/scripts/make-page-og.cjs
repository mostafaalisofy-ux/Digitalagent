// Per-page share cards (1200x630 JPEG) for every indexable page except the two home pages, which keep the owner's card.
// Background: the owner's Tamm share card (public/og/saytamm-og-en.png, official symbol already on it). On top, set in the
// brand fonts: a section label and the page's own title (its og:title without the brand suffix). Nothing is AI-made here.
// Usage (from site/): PUBLIC_STAGE=production npx astro build --outDir /tmp/og-src && node scripts/make-page-og.cjs /tmp/og-src
// Output: public/og/p/<lang>/<path>.jpg; Base.astro picks a card up automatically when the file exists.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const site = path.resolve(__dirname, '..'); const dist = path.resolve(process.argv[2] || `${site}/dist`);
const out = `${site}/public/og/p`;
const b64 = (f, t) => `data:${t};base64,` + fs.readFileSync(f).toString('base64');
const plex = (s) => b64(`${site}/node_modules/@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-${s}-700-normal.woff2`, 'font/woff2');
const sat = b64(`${site}/public/fonts/satoshi/Satoshi-700.woff2`, 'font/woff2');
const sat5 = b64(`${site}/public/fonts/satoshi/Satoshi-500.woff2`, 'font/woff2');
const bg = b64(`${site}/public/og/saytamm-og-en.png`, 'image/png');
const LABEL = {
  insights: ['Insights', 'مقالات'], glossary: ['Glossary', 'قاموس التسويق'], services: ['Services', 'خدماتنا'],
  work: ['Case study', 'دراسة حالة'], markets: ['Markets', 'الأسواق'], about: ['About', 'من نحن'], contact: ['Contact', 'تواصل معنا'],
  'influencer-marketing': ['Influencer marketing', 'التسويق عبر المؤثرين'], 'work-in-motion': ['Videos', 'فيديوهات'],
  privacy: ['Privacy', 'الخصوصية'], industries: ['Sectors', 'القطاعات'], 'ecommerce-marketing': ['Online stores', 'المتاجر الإلكترونية'], 'tamm-sprint': ['Tamm Sprint', 'Tamm Sprint'],
};
const label = (rel, ar) => {
  const [, sec, sub] = rel.split('/');
  const k = sec === 'insights' && sub === 'glossary' ? 'glossary' : sec === 'egypt' || sec === 'saudi-arabia' ? 'markets'
    : sec === 'work' && !sub ? 'work-index' : sec;
  const v = k === 'work-index' ? ['Work', 'أعمالنا'] : LABEL[k];
  return v ? v[ar ? 1 : 0] : '';
};
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const unesc = (s) => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const pageHtml = (ar, eyebrow, title) => `<html><head><style>
  @font-face{font-family:S;src:url(${sat});font-weight:700} @font-face{font-family:S;src:url(${sat5});font-weight:500}
  @font-face{font-family:P;src:url(${plex('arabic')});font-weight:700} @font-face{font-family:P;src:url(${plex('latin')});font-weight:700}
  body{margin:0;width:1200px;height:630px;background:#09090D url(${bg}) center/cover no-repeat;overflow:hidden;position:relative}
  .t{position:absolute;left:80px;bottom:84px;width:640px;color:#F5F3FA;direction:${ar ? 'rtl' : 'ltr'};text-align:${ar ? 'right' : 'left'};font-family:${ar ? 'P' : 'S'}}
  .e{display:flex;align-items:center;gap:14px;margin:0 0 22px;font:500 24px/1 ${ar ? 'P' : 'S'};color:#96939F;${ar ? 'font-weight:700;' : ''}}
  .e i{display:block;width:36px;height:5px;background:#6C35FF}
  h1{margin:0;font-weight:700;letter-spacing:${ar ? 0 : '-.02em'};line-height:${ar ? 1.3 : 1.08}}
</style></head><body><div class="t">${eyebrow ? `<p class="e"><i></i>${esc(eyebrow)}</p>` : ''}<h1 id="h">${esc(title)}</h1></div></body></html>`;
(async () => {
  const pages = [];
  (function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (f === 'index.html') pages.push(p); } })(dist);
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  let n = 0;
  for (const p of pages.sort()) {
    const rel = path.relative(dist, path.dirname(p)).split(path.sep).join('/'); // e.g. en/insights/what-is-roas
    if (!/^(en|ar)\/.+/.test(rel)) continue; // skip root and the two home pages
    if (process.argv.includes('--missing') && fs.existsSync(`${out}/${rel}.jpg`)) continue; // only new pages
    const t = fs.readFileSync(p, 'utf8');
    if (/<meta name="robots" content="noindex/.test(t)) continue;
    const m = t.match(/<meta property="og:title" content="([^"]*)"/); if (!m) continue;
    const ar = rel.startsWith('ar/');
    const title = unesc(m[1]).replace(/ \| (SayTamm|قول تم)$/, '')
      .replace(/^(.+?) — (Case study|دراسة حالة)$/, '$1'); // the label already says it
    await pg.setContent(pageHtml(ar, label(rel, ar), title)); await pg.evaluate(() => document.fonts.ready);
    // fit: largest size that keeps the title within 4 lines and 330px
    await pg.evaluate((ar) => { const h = document.getElementById('h'); for (let s = 66; s >= 34; s -= 2) { h.style.fontSize = s + 'px';
      const lh = s * (ar ? 1.3 : 1.08); if (h.offsetHeight <= Math.min(330, lh * 4 + 2)) break; } }, ar);
    const file = `${out}/${rel}.jpg`; fs.mkdirSync(path.dirname(file), { recursive: true });
    await pg.screenshot({ path: file, type: 'jpeg', quality: 82 }); n++;
  }
  await b.close(); console.log(n, 'cards written to', out);
})();
