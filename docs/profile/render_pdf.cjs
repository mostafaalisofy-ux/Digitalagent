// Company profile → print PDF: one 1920×1080 page per slide, vector text, images at the print master's resolution.
// Build the print HTML first: PROFILE_PRINT=1 python3 docs/profile/build_profile_v2.py handover/profile/SayTamm_Company_Profile_EN_print.html
// Usage (repo root): node docs/profile/render_pdf.cjs <in.html> <out.pdf> [width height]
// The PDF embeds Satoshi: keep it internal until the font licence is confirmed.
const { chromium } = require('playwright');
const path = require('node:path');
(async () => {
const [, , src, out, PW = '1920', PH = '1080'] = process.argv;   // optional page size (mobile edition: 1080 1350)
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: +PW, height: +PH } });
await p.goto('file://' + path.resolve(src), { waitUntil: 'networkidle' });
await p.addStyleTag({ content: `
  @page { size: ${PW}px ${PH}px; margin: 0; }
  html, body { background: #09090D !important; }
  .deck { display: block !important; padding: 0 !important; gap: 0 !important; }
  .pg { width: ${PW}px !important; height: ${PH}px !important; aspect-ratio: auto !important; border-radius: 0 !important;
        box-shadow: none !important; break-after: page; page-break-after: always; margin: 0 !important; }
  img { filter: none !important; }   /* CSS filters force page rasterisation in PDF */
  .pg:last-child { break-after: auto; page-break-after: auto; }` });
await p.evaluate(() => document.fonts.ready);
await p.waitForTimeout(1500);
await p.pdf({ path: out, width: PW + 'px', height: PH + 'px', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
await b.close();
console.log('wrote', out);
})();
