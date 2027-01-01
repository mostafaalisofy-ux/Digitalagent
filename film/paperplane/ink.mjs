// Handwriting on the paper props (transparent PNG ink layers). node film/paperplane/ink.mjs <font.woff2>
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../handover/launch-film/paperplane/ink'); fs.mkdirSync(OUT, { recursive: true });
const f = fs.readFileSync(process.argv[2]).toString('base64'), latin = fs.readFileSync(process.argv[2].replace('arabic-arabic', 'arabic-latin')).toString('base64');
const b = await createRequire(import.meta.url)('playwright').chromium.launch(), p = await b.newPage();
const sheets = { wish: [1400, 1000, ['السنة دي', 'هنبيع أكتر'], 235, '#1c1a2b'], how: [1000, 1400, ['إزاي؟'], 400, '#1c1a2b'], y26: [1200, 900, ['2026', 'هنبيع أكتر'], 190, '#2a2430'] };
for (const [n, [w, h, lines, s, c]] of Object.entries(sheets)) {
  await p.setViewportSize({ width: w, height: h });
  await p.setContent(`<style>@font-face{font-family:H;src:url(data:font/woff2;base64,${f});unicode-range:U+0600-06FF}@font-face{font-family:H;src:url(data:font/woff2;base64,${latin});unicode-range:U+0-FF}body{margin:0;height:100vh;display:grid;place-content:center;text-align:center;direction:rtl;font:${s}px/1.45 H;color:${c}}div{transform:rotate(-2deg)}</style><div>${lines.join('<br>')}</div>`);
  await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: `${OUT}/${n}.png`, omitBackground: true });
}
await b.close();
