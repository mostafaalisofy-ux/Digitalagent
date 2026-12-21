// SayTamm Brand Film 02 «Beyond the Mark»: renderer. The aspect (16:9, 9:16, 1:1) follows --size; each is its own composition. Usage (repo root):
//   node film/beyond/render.mjs --size 3840x2160 --name beyond_4k --frames 2.4,6.5        → spot frames (PNG)
//   node film/beyond/render.mjs --size 3840x2160 --name beyond_4k [--from f0 --to f1] [--part k --parts n]
//        → lossless master part (FFV1). Frames are numbered at 25 fps (0–499).
// Every frame is drawn on the original logo paths (brand/production/logo). Motion blur is computed in the page (adaptive sub-frames).
import fs from 'node:fs';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), HERE = path.join(ROOT, 'film/beyond');
const arg = (k, d = null) => { const i = process.argv.indexOf(k); return i < 0 ? d : process.argv[i + 1] ?? true; };
const [W, H] = String(arg('--size', '1920x1080')).split('x').map(Number), ASPECT = W > H * 1.2 ? 'L' : H > W * 1.2 ? 'P' : 'Q';
const NAME = arg('--name', `beyond_${W}x${H}`), OUT = path.join(ROOT, 'handover/launch-film/beyond', NAME); fs.mkdirSync(OUT, { recursive: true });
const T = JSON.parse(fs.readFileSync(path.join(HERE, 'timing.json'), 'utf8'));
const svg = (f) => fs.readFileSync(path.join(ROOT, 'brand/production/logo', f), 'utf8');
const paths = (s) => [...s.matchAll(/<path[^>]*\sd="([^"]+)"/g)].map((m) => m[1]);
const fills = (s) => [...s.matchAll(/<path[^>]*fill="(#[0-9A-Fa-f]{6})"/g)].map((m) => m[1]);
const SW = svg('SayTamm_Symbol_Signature_White-Purple.svg');
const [pt, pb] = paths(SW), [ft, fb] = fills(SW);
const ADIR = path.join(ROOT, 'handover/launch-film/beyond/assets'), AS = JSON.parse(fs.readFileSync(path.join(ADIR, 'assets.json'), 'utf8'));
const CFG = { w: W, h: H, aspect: ASPECT, T, AS, base: pathToFileURL(ADIR).href, paths: { t: pt, b: pb }, fills: { t: ft, b: fb } };
const html = fs.readFileSync(path.join(HERE, 'film.html'), 'utf8').replace('__CFG__', () => JSON.stringify(CFG))
  .replaceAll('__SAT__', pathToFileURL(path.join(ROOT, 'site/public/fonts/satoshi')).href)      // licensed local files, never committed (D-027)
  .replaceAll('__CAIRO__', pathToFileURL(path.join(ROOT, 'site/public/fonts/cairo')).href);
const PART = arg('--part'), PARTS = Number(arg('--parts', 1)), TAG = PART !== null ? `_${PART}` : arg('--frames') ? '_f' : '_a';
const TMP = path.join(OUT, `_film${TAG}.html`); fs.writeFileSync(TMP, html);
const require = createRequire(import.meta.url);
let playwright; try { playwright = require('playwright'); } catch { playwright = require(execFileSync('npm', ['root', '-g']).toString().trim() + '/playwright'); }
const browser = await playwright.chromium.launch({ args: ['--allow-file-access-from-files', '--disable-web-security'] });   // local asset files must not taint the canvas
const page = await browser.newPage({ viewport: { width: W, height: H } }); page.setDefaultTimeout(0);
const errs = []; page.on('pageerror', (e) => errs.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
await page.goto(pathToFileURL(TMP).href, { waitUntil: 'load' });
await page.evaluate(() => window.ready);
if (errs.length) throw new Error(errs.join('\n'));
const shot = async (t, o = {}) => { const k = await page.evaluate((x) => window.frame(x), t); return [await page.screenshot({ type: 'png', ...o }), k]; };
const done = async () => { if (errs.length) throw new Error(errs.join('\n')); await browser.close(); try { fs.rmSync(TMP); } catch {} };
if (arg('--frames')) {
  const d = path.join(OUT, '_frames'); fs.mkdirSync(d, { recursive: true });
  for (const t of String(arg('--frames')).split(',').map(Number)) { const [, k] = await shot(t, { path: path.join(d, `t${t.toFixed(2)}.png`) }); console.log('t', t, 'K', k); }
  await done(); console.log('frames in', d); process.exit(0);
}
const A0 = Number(arg('--from', 0)), A1 = Number(arg('--to', Math.round(T.DUR * T.FPS))), FT = A1 - A0;
const F0 = A0 + (PART === null ? 0 : Math.floor((Number(PART) * FT) / PARTS)), F1 = A0 + (PART === null ? FT : Math.floor(((Number(PART) + 1) * FT) / PARTS));
const MKV = path.join(OUT, `_part${TAG}.mkv`);
const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(T.FPS), '-c:v', 'png', '-i', '-',
  '-c:v', 'ffv1', '-level', '3', '-pix_fmt', 'bgr0', '-g', '1', '-an', MKV], { stdio: ['pipe', 'inherit', 'inherit'] });
const fin = new Promise((r, j) => ff.on('close', (c) => (c ? j(new Error('ffmpeg ' + c)) : r())));
let ks = 0;
for (let f = F0; f < F1; f++) {
  const [buf, k] = await shot(f / T.FPS); ks += k;
  if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  if ((f - F0) % 25 === 0) console.log('frame', f, `(${F0}–${F1})`);
}
ff.stdin.end(); await fin; await done();
const got = Number(execFileSync('ffprobe', ['-v', 'error', '-count_packets', '-select_streams', 'v', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', MKV]).toString().trim());
if (got !== F1 - F0) { console.error(`SHORT ${MKV}: ${got} of ${F1 - F0} frames`); process.exit(3); }
console.log('wrote', MKV, got, 'frames, sub-frames', ks);
