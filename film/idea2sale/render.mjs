// Idea-to-sale film renderer (repo root): node film/idea2sale/render.mjs [--frames 1,4,9] | [--part k --parts 4] ; 60 fps, 2 sub-frames blended.
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { pathToFileURL, fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), OUT = path.join(ROOT, 'handover/launch-film/idea2sale'), SEQ = path.join(OUT, 'seq');
const arg = (k) => { const i = process.argv.indexOf(k); return i < 0 ? null : process.argv[i + 1]; };
const url = (p) => pathToFileURL(path.join(ROOT, p)).href;
const fonts = ['arabic', 'latin'].flatMap((s) => [600, 800].map((w) => `@font-face{font-family:Cairo;font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(ROOT, `site/public/fonts/cairo/cairo-${s}-${w}.woff2`)).toString('base64')}) format('woff2');unicode-range:${s === 'latin' ? 'U+0000-00FF,U+2000-206F' : 'U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF'}}`)).join('');
const html = fs.readFileSync(path.join(ROOT, 'film/idea2sale/film.html'), 'utf8').replace('__FONTS__', () => fonts)
  .replace('__SEQ__', pathToFileURL(SEQ).href).replace('__SEQN__', JSON.stringify(Object.fromEntries(fs.readdirSync(SEQ).map((d) => [d, fs.readdirSync(path.join(SEQ, d)).length]))))
  .replace('__SYMBOL__', url('brand/production/logo/SayTamm_Symbol_Signature_White-Purple.svg')).replace('__TAMM__', url('site/public/media/tamm-cut.webp'));
const part = arg('--part'), parts = Number(arg('--parts') || 1), tmp = path.join(OUT, `_film${part ?? 'f'}.html`);
fs.writeFileSync(tmp, html);
const browser = await createRequire(import.meta.url)('playwright').chromium.launch({ args: ['--allow-file-access-from-files'] });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
await page.goto(pathToFileURL(tmp).href); await page.evaluate(() => window.ready);
const shot = async (t) => { await page.evaluate((x) => window.seek(x), t); return page.screenshot({ type: 'jpeg', quality: 100 }); };
if (arg('--frames')) {
  for (const t of arg('--frames').split(',').map(Number)) fs.writeFileSync(path.join(OUT, `f_${t}.jpg`), await shot(t));
} else {
  const FPS = 60, FT = 21 * FPS, a = Math.floor(Number(part) * FT / parts), b = Math.floor((Number(part) + 1) * FT / parts);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '120', '-c:v', 'mjpeg', '-i', '-', '-vf', "tmix=frames=2,select='not(mod(n\\,2))',setpts=N/(60*TB)", '-r', '60',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', path.join(OUT, `_part_${part}.mp4`)], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((r, j) => ff.on('close', (c) => (c ? j(new Error('ffmpeg ' + c)) : r())));
  for (let f = a; f < b; f++) for (const k of [-.25, .25]) { const buf = await shot(Math.max(0, (f + k) / FPS)); if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await done;
}
await browser.close(); fs.rmSync(tmp);
