// Screenshots of the SayTamm website (the team's own bilingual build, site/dist) for the Digital & Technology chapter.
// Serves site/dist locally, captures EN desktop (full page), AR desktop (full page) and EN mobile (full page). The staging bar is hidden.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { execFileSync } from 'node:child_process';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..'), DIST = path.join(ROOT, 'site/dist'), OUT = path.join(ROOT, 'handover/launch-film/beyond/assets'); fs.mkdirSync(OUT, { recursive: true });
const MIME = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.json': 'application/json' };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); let f = path.join(DIST, p); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); if (!fs.existsSync(f)) { r.statusCode = 404; return r.end(); } r.setHeader('Content-Type', MIME[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(4391);
const require = createRequire(import.meta.url); let pw; try { pw = require('playwright'); } catch { pw = require(execFileSync('npm', ['root', '-g']).toString().trim() + '/playwright'); }
const b = await pw.chromium.launch();
const HIDE = '[class*="preview"],[class*="staging"],[id*="preview"],[data-stage]{display:none!important} *{animation:none!important;transition:none!important} html{scroll-behavior:auto!important}';
async function cap(url, vw, vh, dsf, file, full) {
  const pg = await b.newPage({ viewport: { width: vw, height: vh }, deviceScaleFactor: dsf, reducedMotion: 'reduce' });
  await pg.goto('http://localhost:4391' + url, { waitUntil: 'networkidle' }); await pg.addStyleTag({ content: HIDE });
  for (let y = 0; y < 30000; y += vh) { await pg.evaluate((v) => window.scrollTo(0, v), y); await pg.waitForTimeout(60); }   // trigger lazy images
  await pg.evaluate(() => window.scrollTo(0, 0)); await pg.waitForTimeout(600);
  await pg.screenshot({ path: path.join(OUT, file), fullPage: full, type: 'jpeg', quality: 92 }); await pg.close(); console.log('shot', file);
}
await cap('/en/', 1440, 900, 2, 'site_en_desktop.jpg', true);
await cap('/ar/', 1440, 900, 2, 'site_ar_desktop.jpg', true);
await cap('/en/', 390, 844, 2, 'site_en_mobile.jpg', true);
await b.close(); srv.close();
