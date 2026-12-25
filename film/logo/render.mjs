// SayTamm logo animation: renderer. Usage (repo root):
//   node film/logo/render.mjs --cut full --theme dark --size 3840x2160 --name full_16x9_4k --frames 0.5,1.3,2.13,3.7   → spot frames (PNG)
//   node film/logo/render.mjs --cut full --theme dark --size 3840x2160 --name full_16x9_4k [--part k --parts n]       → lossless master part (FFV1, RGBA)
// Every frame is drawn on the original logo paths (brand/production/logo). Motion blur is computed in the page (adaptive sub-frames).
import fs from 'node:fs';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), HERE = path.join(ROOT, 'film/logo');
const arg = (k, d = null) => { const i = process.argv.indexOf(k); return i < 0 ? d : process.argv[i + 1] ?? true; };
const CUT = arg('--cut', 'full'), THEME = arg('--theme', 'dark'), [W, H] = String(arg('--size', '1920x1080')).split('x').map(Number);
const NAME = arg('--name', `${CUT}_${THEME}_${W}x${H}`), OUT = path.join(ROOT, 'handover/launch-film/logo', NAME); fs.mkdirSync(OUT, { recursive: true });
const T = JSON.parse(fs.readFileSync(path.join(HERE, 'timing.json'), 'utf8'))[CUT];
const svg = (f) => fs.readFileSync(path.join(ROOT, 'brand/production/logo', f), 'utf8');
const paths = (s) => [...s.matchAll(/<path[^>]*\sd="([^"]+)"/g)].map((m) => m[1]);
const fills = (s) => [...s.matchAll(/<path[^>]*fill="(#[0-9A-Fa-f]{6})"/g)].map((m) => m[1]);
const SW = svg('SayTamm_Symbol_Signature_White-Purple.svg'), SB = svg('SayTamm_Symbol_Signature_Black-Purple.svg');
const [pt, pb] = paths(SW), [ft, fb] = fills(SW), [ftl] = fills(SB);
if (paths(SB)[0] !== pt || paths(SB)[1] !== pb) throw new Error('the two signature files should share the same paths');
const CFG = { w: W, h: H, theme: THEME, cut: CUT, T, paths: { t: pt, b: pb }, fills: { t: ft, b: fb, tLight: ftl } };
const html = fs.readFileSync(path.join(HERE, 'logo.html'), 'utf8').replace('__CFG__', () => JSON.stringify(CFG))
  .replaceAll('__SAT__', pathToFileURL(path.join(ROOT, 'site/public/fonts/satoshi')).href)      // licensed local files, never committed (D-027)
  .replaceAll('__CAIRO__', pathToFileURL(path.join(ROOT, 'site/public/fonts/cairo')).href);
const PART = arg('--part'), PARTS = Number(arg('--parts', 1)), TAG = PART !== null ? `_${PART}` : arg('--frames') ? '_f' : '_a';
const TMP = path.join(OUT, `_logo${TAG}.html`); fs.writeFileSync(TMP, html);
const require = createRequire(import.meta.url);
let playwright; try { playwright = require('playwright'); } catch { playwright = require(execFileSync('npm', ['root', '-g']).toString().trim() + '/playwright'); }
const browser = await playwright.chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H } });
const errs = []; page.on('pageerror', (e) => errs.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
await page.goto(pathToFileURL(TMP).href, { waitUntil: 'load' });
await page.evaluate(() => window.ready);
if (errs.length) throw new Error(errs.join('\n'));
const alpha = THEME.startsWith('alpha');
const shot = async (t, o = {}) => { const k = await page.evaluate((x) => window.frame(x), t); return [await page.screenshot({ type: 'png', omitBackground: alpha, ...o }), k]; };
const done = async () => { if (errs.length) throw new Error(errs.join('\n')); await browser.close(); try { fs.rmSync(TMP); } catch {} };
if (arg('--frames')) {
  const d = path.join(OUT, '_frames'); fs.mkdirSync(d, { recursive: true });
  for (const t of String(arg('--frames')).split(',').map(Number)) { const [, k] = await shot(t, { path: path.join(d, `t${t.toFixed(3)}.png`) }); console.log('t', t, 'K', k); }
  await done(); console.log('frames in', d); process.exit(0);
}
const DUR = await page.evaluate(() => window.DUR), FT = Math.round(DUR * 60);
const F0 = PART === null ? 0 : Math.floor((Number(PART) * FT) / PARTS), F1 = PART === null ? FT : Math.floor(((Number(PART) + 1) * FT) / PARTS);
const MKV = path.join(OUT, `_part${TAG}.mkv`);
const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '60', '-c:v', 'png', '-i', '-',
  '-c:v', 'ffv1', '-level', '3', '-pix_fmt', alpha ? 'bgra' : 'bgr0', '-g', '1', '-an', MKV], { stdio: ['pipe', 'inherit', 'inherit'] });
const fin = new Promise((r, j) => ff.on('close', (c) => (c ? j(new Error('ffmpeg ' + c)) : r())));
let ks = 0;
for (let f = F0; f < F1; f++) {
  const [buf, k] = await shot(f / 60); ks += k;
  if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  if ((f - F0) % 60 === 0) console.log('frame', f, `(${F0}–${F1})`);
}
ff.stdin.end(); await fin; await done();
const got = Number(execFileSync('ffprobe', ['-v', 'error', '-count_packets', '-select_streams', 'v', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', MKV]).toString().trim());
if (got !== F1 - F0) { console.error(`SHORT ${MKV}: ${got} of ${F1 - F0} frames`); process.exit(3); }
console.log('wrote', MKV, got, 'frames, sub-frames', ks);
