// Sketch5 engine: five 9:16 whiteboard reels for SayTamm (Arabic in IBM Plex Sans Arabic, English in Satoshi, CFG.lang).
// Built on the toons5 engine (word-timed text, textures, the score toolkit and the shared close), with a marker kit in
// place of the cartoon kit: marker strokes with a hand wobble revealed along their length while a pen rides the tip,
// handwriting-style text reveals timed to the narration, scribble fills, a doodle person, a felt eraser and a board camera.
// The narration plays in one piece; «تمّ» / "Tamm" (T_TAMM) is the word itself.
// Each reel file defines REEL = { DUR, T_TAMM, T_WIPE, COVER, images, init(), draw(t), score(k) }. Everything is computed from t.
'use strict';
const CFG = __CFG__, W = 1080, H = 1920;
const cv = document.getElementById('c'); cv.width = W; cv.height = H; const ctx = cv.getContext('2d');
const COL = { ob: '#09090D', gr: '#17171E', g2: '#22212B', g3: '#2E2D39', g4: '#3A3946', g5: '#4A4957', soft: '#F5F3FA', mu: '#96939F', pu: '#6C35FF', pi: '#A78BFA' };
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const eio = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), eo = (t) => 1 - Math.pow(1 - t, 3), eo5 = (t) => 1 - Math.pow(1 - t, 5), ei = (t) => t * t * t;
const eox = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
const eix = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t < 0.5 ? Math.pow(2, 20 * t - 10) / 2 : (2 - Math.pow(2, -20 * t + 10)) / 2);
const back = (t, s = 1.7) => (t <= 0 ? 0 : 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2));
const spring = (t, f = 9, d = 5) => (t <= 0 ? 0 : 1 - Math.exp(-d * t) * Math.cos(f * t));
const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], k))).join(',')})`; };
const rgba = (h, a) => { const c = hex(h); return `rgba(${c[0]},${c[1]},${c[2]},${a})`; };
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const LANG = CFG.lang || 'ar', EN = LANG === 'en', DIR = EN ? 'ltr' : 'rtl';
const M = EN ? 1 : -1;   // reading direction: +1 left to right (English), -1 right to left (Arabic)
const S = (ar, en) => (EN ? en : ar);
const font = (wt, px) => `${wt} ${px}px ${EN ? 'Satoshi, Plex' : 'Plex'}`;
let SYMBOL; const IMG = {};

// ---------- footage (30 fps sequences from prep.py, loaded on demand; seek() awaits draw) ----------
const SEQ = '__SEQ__', SEQN = __SEQN__, TRACK = __TRACK__, FCACHE = new Map();
function frameImg(id, k, ext = 'jpg') {
  k = Math.max(1, Math.min(SEQN[id], k)); const key = id + '/' + k;
  if (!FCACHE.has(key)) { const im = new Image(); im.src = `${SEQ}/${id}/${String(k).padStart(3, '0')}.${ext}`; FCACHE.set(key, im.decode().then(() => im)); if (FCACHE.size > 120) FCACHE.delete(FCACHE.keys().next().value); }
  return FCACHE.get(key);
}
const fno = (lt, o = {}) => Math.floor(Math.max(0, o.hold != null ? Math.min(lt, o.hold) : lt) * (o.speed || 1) * 30) + 1;
// draw clip `id` at local time lt (s) into a rounded box, cover-fitted; o: speed, zoom, fx/fy (focus 0..1), dim, a, hold (freeze at s), r, filter, ext
async function clip(id, lt, x, y, w, h, o = {}) {
  if (w < 2 || h < 2 || (o.a ?? 1) <= 0) return;
  const im = await frameImg(id, o.k ?? fno(lt, o), o.ext);
  const s = Math.max(w / im.width, h / im.height) * (o.zoom || 1), dw = im.width * s, dh = im.height * s;
  const dx = x + (w - dw) * (o.fx ?? 0.5), dy = y + (h - dh) * (o.fy ?? 0.5);
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; rr(x, y, w, h, o.r || 0); ctx.clip(); if (o.filter) ctx.filter = o.filter;
  ctx.drawImage(im, dx, dy, dw, dh); ctx.filter = 'none';
  if (o.dim) { ctx.fillStyle = `rgba(9,9,13,${o.dim})`; ctx.fillRect(x, y, w, h); }
  ctx.restore();
}
const full = (id, lt, o = {}) => clip(id, lt, 0, 0, W, H, o);
function vignette(a = 0.55) { const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, H * 0.75); g.addColorStop(0, 'rgba(9,9,13,0)'); g.addColorStop(1, `rgba(9,9,13,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }

// ---------- the narration's words, in reel time ----------
const WORDS = CFG.words || [];
const wt = (i) => WORDS[i][1], wend = (i) => WORDS[i][2];
const cueAt = (i0, n) => Array.from({ length: n }, (_, k) => wt(i0 + k) - 0.06);

// ---------- keyframes and camera ----------
// K = [[t, v], [t, v, ease?], ...]: v is a number or an object of numbers; the ease belongs to the segment that ends at that key
function kf(t, K, ease = eix) {
  if (t <= K[0][0]) return K[0][1]; const L = K[K.length - 1]; if (t >= L[0]) return L[1];
  let i = 1; while (t > K[i][0]) i++; const [a, va] = K[i - 1], [b, vb, e] = K[i], p = (e || ease)(seg(t, a, b));
  if (typeof va === 'number') return lerp(va, vb, p); const o = {}; for (const k in va) o[k] = lerp(va[k], vb[k] ?? va[k], p); return o;
}
// the world camera c = {x, y, z, r, sx, sy}: world point (x, y) shows at ((x - c.x) * z + W/2, (y - c.y) * z + H/2)
async function world(c, fn) { ctx.save(); ctx.translate(W / 2 + (c.sx || 0), H / 2 + (c.sy || 0)); if (c.r) ctx.rotate(c.r); ctx.scale(c.z, c.z); ctx.translate(-c.x, -c.y); await fn(); ctx.restore(); }
const toScreen = (c, x, y) => [(x - c.x) * c.z + W / 2 + (c.sx || 0), (y - c.y) * c.z + H / 2 + (c.sy || 0)];
// a hit shake that decays over d seconds after each hit time (deterministic)
function shake(t, hits, amp = 16, d = 0.34) { let x = 0, y = 0; for (const h of hits) { const u = t - h; if (u < 0 || u > d) continue; const k = Math.pow(1 - u / d, 2) * amp; x += Math.sin(u * 95 + h * 7) * k; y += Math.cos(u * 81 + h * 3) * k; } return [x, y]; }
// the 12-column grid behind the world, with parallax (depth < 1 moves slower than the world)
function grid(c, a = 1, depth = 0.6) {
  if (a <= 0) return; const z = 1 + (c.z - 1) * depth, cx = W / 2 + (c.x - W / 2) * depth, cy = H / 2 + (c.y - H / 2) * depth; let step = 90; while (step * z < 70) step *= 2;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = '#16161D'; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = Math.floor((cx - W / 2 / z) / step) * step; x <= cx + W / 2 / z; x += step) { const s = Math.round((x - cx) * z + W / 2) + 0.5; ctx.moveTo(s, 0); ctx.lineTo(s, H); }
  for (let y = Math.floor((cy - H / 2 / z) / step) * step; y <= cy + H / 2 / z; y += step) { const s = Math.round((y - cy) * z + H / 2) + 0.5; ctx.moveTo(0, s); ctx.lineTo(W, s); }
  ctx.stroke(); ctx.restore();
}
function at(x, y, s, fn, rot = 0, a = 1) { if (s <= 0.001 || a <= 0) return; ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha *= a; fn(); ctx.restore(); }
function atXY(x, y, sx, sy, fn, a = 1) { if (Math.abs(sx) < 0.001 || Math.abs(sy) < 0.001 || a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sx, sy); ctx.globalAlpha *= a; fn(); ctx.restore(); }
// pop-in scale with a little overshoot, and a squash right after it lands
const popIn = (t, t0, d = 0.42, s = 2.2) => back(seg(t, t0, t0 + d), s);
const squash = (t, t0, k = 0.12) => { const u = t - t0; return u < 0 || u > 0.7 ? 0 : Math.exp(-u * 8) * Math.sin(u * 28) * k; };

// ---------- text ----------
function T(s, x, y, o = {}) {
  ctx.save(); ctx.font = font(o.wt || 700, o.sz || 60); ctx.direction = o.dir || DIR; ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'alphabetic';
  ctx.globalAlpha *= o.a ?? 1; ctx.fillStyle = o.col || COL.soft; if (o.ls) ctx.letterSpacing = o.ls + 'px'; ctx.fillText(s, x, y); ctx.restore();
}
function tw(s, sz, wt = 700) { ctx.save(); ctx.font = font(wt, sz); ctx.direction = DIR; const w = ctx.measureText(s).width; ctx.restore(); return w; }
// lay out one line word by word; returns [{w, x (left edge), wd}] in reading order. align: 'left' | 'right' | centred
function layWords(s, cx, sz, wt, align) {
  ctx.save(); ctx.font = font(wt, sz); ctx.direction = DIR; const ws = s.split(' '), sp = ctx.measureText(' ').width, wd = ws.map((w) => ctx.measureText(w).width); ctx.restore();
  const tot = wd.reduce((a, b) => a + b, 0) + sp * (ws.length - 1), left = align === 'right' ? cx - tot : align === 'left' ? cx : cx - tot / 2;
  let x = EN ? left : left + tot; const out = [];
  ws.forEach((w, i) => { out.push({ w, x: EN ? x : x - wd[i], wd: wd[i] }); x += (EN ? 1 : -1) * (wd[i] + sp); });
  return { out, tot };
}
// one line, word by word: each word rises out of a mask. o.at = start time per word (default: stagger from t0); o.hi = purple words; o.out = outlined words; o.t1 = out time
function kline(s, cx, y, t, t0, o = {}) {
  const sz = o.sz || 84, wt = o.wt || 700, stag = o.stag ?? 0.07, dur = o.dur ?? 0.45, { out, tot } = layWords(s, cx, sz, wt, o.align);
  ctx.save(); ctx.font = font(wt, sz); ctx.direction = 'ltr'; ctx.textAlign = 'left';
  out.forEach(({ w, x, wd }, i) => {
    const a = o.at ? o.at[i] : t0 + i * stag, p = eo5(seg(t, a, a + dur)), q = o.t1 != null ? ei(seg(t, o.t1 + i * 0.03, o.t1 + 0.28 + i * 0.03)) : 0;
    if (p > 0 && q < 1) {
      ctx.save(); ctx.beginPath(); ctx.rect(x - 14, y - sz * 1.3, wd + 28, sz * 1.9); ctx.clip(); ctx.direction = DIR; ctx.textAlign = EN ? 'left' : 'right';
      ctx.fillStyle = (o.hi || []).includes(i) ? (o.hic || COL.pi) : (o.col || COL.soft); ctx.globalAlpha *= o.a ?? 1;
      const yy = y + (1 - p) * sz * 1.35 - q * sz * 1.35;
      if ((o.out || []).includes(i)) { ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = Math.max(2, sz * 0.022); ctx.strokeText(w, EN ? x : x + wd, yy); } else ctx.fillText(w, EN ? x : x + wd, yy); ctx.restore();
    }
  });
  ctx.restore(); return tot;
}
// hook type: words slam in (from big, a short settle). Returns the hit times so the reel can shake on them.
function slam(s, cx, y, t, t0, o = {}) {
  const sz = o.sz || 130, wt = o.wt || 700, gap = o.gap ?? 0.16, { out } = layWords(s, cx, sz, wt, o.align), hits = [];
  out.forEach(({ w, x, wd }, i) => {
    const a = o.at ? o.at[i] : t0 + i * gap; hits.push(a); const p = seg(t, a, a + 0.22), q = o.t1 != null ? eix(seg(t, o.t1 + i * 0.04, o.t1 + 0.35 + i * 0.04)) : 0;
    if (p <= 0 || q >= 1) return; const k = lerp(o.from ?? 2.3, 1, back(p, 1.25)), al = clamp(p * 5) * (1 - q);
    at(x + wd / 2, y - sz * 0.35 - q * 120, k, () => T(w, 0, sz * 0.35, { sz, wt, col: (o.hi || []).includes(i) ? (o.hic || COL.pi) : (o.col || COL.soft) }), 0, al);
  });
  return hits;
}
// a darkening band behind captions so they read over busy frames
function scrim(y0, y1, a) { if (a <= 0) return; const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, `rgba(9,9,13,${a})`); g.addColorStop(1, 'rgba(9,9,13,0)'); ctx.fillStyle = g; ctx.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); }
// a caption block at the top of the frame, timed to the narration: L = [{s, i (first word index), hi}], out at t1
function caps(L, t, t1, o = {}) {
  const y0 = o.y ?? 380, sz0 = o.sz ?? 80;
  L.forEach((l, j) => { const n = l.s.split(' ').length, base = l.sz || sz0, sz = Math.min(base, (base * (o.maxw || 940)) / tw(l.s, base));
    kline(l.s, o.x ?? 540, y0 + j * (o.lh ?? 96), t, 0, { sz, at: l.at || cueAt(l.i, n), t1, hi: l.hi, col: l.col, align: o.align }); });
}

// ---------- shapes ----------
function rr(x, y, w, h, r) { r = Math.max(0, Math.min(r, w / 2, h / 2)); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function card(x, y, w, h, r, fill, stroke, lw = 2) { rr(x, y, w, h, r); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } }
const bar = (x, y, w, h, c) => card(x, y, w, h, h / 2, c);
function circle(x, y, r, fill, stroke, lw = 4) { ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, Math.PI * 2); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } }
// a soft drop shadow under a card (depth, not glow)
function shadow(x, y, w, h, r, a = 0.5) { ctx.save(); ctx.shadowColor = `rgba(0,0,0,${a})`; ctx.shadowBlur = 50; ctx.shadowOffsetY = 24; rr(x, y, w, h, r); ctx.fillStyle = '#0B0B10'; ctx.fill(); ctx.restore(); }
function check(x, y, s, p, col = COL.soft, lw = 10) {   // a tick drawn stroke by stroke (p 0..1)
  if (p <= 0) return; const a = [x - s * 0.5, y], b = [x - s * 0.12, y + s * 0.38], c = [x + s * 0.55, y - s * 0.42], k = clamp(p * 2), k2 = clamp(p * 2 - 1);
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(lerp(a[0], b[0], k), lerp(a[1], b[1], k));
  if (k2 > 0) ctx.lineTo(lerp(b[0], c[0], k2), lerp(b[1], c[1], k2)); ctx.stroke(); ctx.restore();
}
function ripple(x, y, t, t0, col = COL.soft, r0 = 20, r1 = 110) {   // a tap: a ring that grows and fades
  const p = seg(t, t0, t0 + 0.45); if (p <= 0 || p >= 1) return;
  ctx.save(); ctx.strokeStyle = col; ctx.globalAlpha *= 1 - p; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y, r0 + eo(p) * (r1 - r0), 0, Math.PI * 2); ctx.stroke();
  ctx.globalAlpha = (1 - p) * 0.9; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 26 * (1 - p * 0.6), 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
// a polyline drawn to fraction p of its length
function path(pts, p, col = COL.soft, lw = 8, o = {}) {
  if (p <= 0) return; const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
  let left = tot * clamp(p); ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (o.dash) ctx.setLineDash(o.dash); ctx.globalAlpha *= o.a ?? 1;
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length && left > 0; i++) { const k = Math.min(1, left / L[i - 1]); ctx.lineTo(lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)); left -= L[i - 1]; }
  ctx.stroke(); ctx.restore();
}
// the 45° cut: a purple bar crossing (cx, cy); p 0..1 in, q 0..1 out
function bladeBar(cx, cy, len, th, p, q = 0) {
  if (p <= 0 || q >= 1) return; const d = [Math.SQRT1_2, -Math.SQRT1_2], a = [cx - d[0] * len / 2, cy - d[1] * len / 2], e = [lerp(a[0], cx + d[0] * len / 2, eo(p)), lerp(a[1], cy + d[1] * len / 2, eo(p))];
  ctx.save(); ctx.strokeStyle = COL.pu; ctx.lineCap = 'round'; ctx.lineWidth = th * (1 - q); ctx.beginPath(); ctx.moveTo(lerp(a[0], e[0], eo(q)), lerp(a[1], e[1], eo(q))); ctx.lineTo(e[0], e[1]); ctx.stroke(); ctx.restore();
}

// ---------- stroke icons (100-unit box centred on 0,0), drawn line by line with progress p ----------
const ICONS = {}, SVGNS = 'http://www.w3.org/2000/svg';
const O = (cx, cy, r) => `M${cx} ${cy - r} A${r} ${r} 0 1 1 ${cx} ${cy + r} A${r} ${r} 0 1 1 ${cx} ${cy - r}`;
const ICON_SRC = {
  eye: ['M-48 0 Q0 -46 48 0 Q0 46 -48 0 Z', O(0, 0, 17)],
  eyeShut: ['M-48 -4 Q0 40 48 -4', 'M-30 14 L-40 30 M-10 22 L-13 40 M10 22 L13 40 M30 14 L40 30'],
  bag: ['M-36 -16 L36 -16 L42 46 L-42 46 Z', 'M-17 -16 L-17 -26 A17 17 0 0 1 17 -26 L17 -16'],
  heart: ['M0 42 C-58 4 -50 -42 -16 -40 C-6 -39 -1 -32 0 -24 C1 -32 6 -39 16 -40 C50 -42 58 4 0 42 Z'],
  check: [O(0, 0, 46), 'M-22 2 L-7 17 L24 -16'],
  search: [O(-8, -8, 30), 'M14 14 L44 44'],
  target: [O(0, 0, 44), O(0, 0, 20), 'M0 -58 L0 -30 M0 30 L0 58 M-58 0 L-30 0 M30 0 L58 0'],
  bolt: ['M10 -50 L-26 6 L2 6 L-10 50 L28 -8 L0 -8 Z'],
  cart: ['M-50 -34 L-34 -34 L-22 22 L34 22 L44 -18 L-29 -18', O(-16, 40, 7), O(28, 40, 7)],
  bubble: ['M-46 -32 Q-46 -44 -34 -44 L34 -44 Q46 -44 46 -32 L46 12 Q46 24 34 24 L-6 24 L-26 44 L-24 24 L-34 24 Q-46 24 -46 12 Z'],
  chart: ['M-46 -46 L-46 46 L48 46', 'M-34 28 L-10 4 L8 18 L40 -26', 'M22 -26 L40 -26 L40 -8'],
  ruler: ['M-50 -16 L50 -16 L50 16 L-50 16 Z', 'M-34 -16 L-34 0 M-18 -16 L-18 -6 M-2 -16 L-2 0 M14 -16 L14 -6 M30 -16 L30 0'],
  bill: ['M-50 -28 L50 -28 L50 28 L-50 28 Z', O(0, 0, 13), 'M-38 -16 L-30 -16 M30 16 L38 16'],
  play: [O(0, 0, 46), 'M-12 -20 L22 0 L-12 20 Z'],
  star: ['M0 -46 L13 -15 L46 -13 L20 9 L28 42 L0 24 L-28 42 L-20 9 L-46 -13 L-13 -15 Z'],
  layout: ['M-46 -46 L46 -46 L46 46 L-46 46 Z', 'M-46 -8 L46 -8 M6 -8 L6 46'],
  swatch: [O(0, 0, 44), 'M-31 31 L31 -31'],
  clock: [O(0, 0, 46), 'M0 -26 L0 0 L18 12'],
  link: ['M-8 14 L-20 26 A16 16 0 0 1 -43 3 L-31 -9 A16 16 0 0 1 -8 -9', 'M8 -14 L20 -26 A16 16 0 0 1 43 -3 L31 9 A16 16 0 0 1 8 9', 'M-14 14 L14 -14'],
  arrowUp: ['M0 46 L0 -42', 'M-28 -14 L0 -44 L28 -14'],
  plus: ['M0 -40 L0 40 M-40 0 L40 0'],
  question: ['M-24 -20 A24 24 0 1 1 6 4 Q0 8 0 18 L0 24', O(0, 42, 2)],
};
function defineIcons() {
  const svg = document.createElementNS(SVGNS, 'svg'); svg.style.cssText = 'position:absolute;width:0;height:0'; document.body.appendChild(svg); const sp = document.createElementNS(SVGNS, 'path'); svg.appendChild(sp);
  for (const [n, ds] of Object.entries(ICON_SRC)) ICONS[n] = ds.map((d) => { sp.setAttribute('d', d); return [new Path2D(d), sp.getTotalLength()]; });
}
// o: col, cols[] (per part), lw (screen px), fill (filled once drawn), fillA, rot, a
function icon(name, x, y, size, p, o = {}) {
  if (p <= 0 || size <= 0) return; const parts = ICONS[name], n = parts.length, s = size / 100, ov = 0.5;
  ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); ctx.scale(s, s); ctx.globalAlpha *= o.a ?? 1; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = (o.lw || 7) / s;
  parts.forEach(([pa, len], i) => { const q = clamp(p * (1 + (n - 1) * ov) - i * ov); if (q <= 0) return;
    if (o.fill && i === 0) { ctx.save(); ctx.globalAlpha *= (o.fillA ?? 1) * eo(seg(q, 0.6, 1)); ctx.fillStyle = o.fill; ctx.fill(pa); ctx.restore(); }
    ctx.strokeStyle = (o.cols && o.cols[i]) || o.col || COL.soft; ctx.setLineDash(q >= 1 ? [] : [len * q, len + 20]); ctx.stroke(pa); });
  ctx.restore();
}
// an icon inside a disc that pops in: the usual "station" look
function badge(name, x, y, r, t, t0, o = {}) {
  const p = popIn(t, t0, 0.45, o.bs ?? 1.8); if (p <= 0) return; const q = o.t1 != null ? ei(seg(t, o.t1, o.t1 + 0.3)) : 0; if (q >= 1) return;
  at(x, y, p * (1 - q), () => { circle(0, 0, r, o.disc || COL.gr, o.ring || COL.g4, 4); icon(name, 0, 0, r * 1.05, seg(t, t0 + 0.1, t0 + 0.75), { col: o.col, cols: o.cols, lw: o.lw || 7, fill: o.fill }); });
}
// a pill label; side: where the text starts (follows the reading direction)
function pill(s, x, y, t, t0, o = {}) {
  const p = eo5(seg(t, t0, t0 + 0.45)); if (p <= 0) return; const q = o.t1 != null ? ei(seg(t, o.t1, o.t1 + 0.3)) : 0; if (q >= 1) return;
  const sz = o.sz || 40, w = tw(s, sz, o.wt || 600) + 70, h = sz * 1.75, x0 = o.align === 'center' ? x - w / 2 : (EN ? x : x - w);
  ctx.save(); ctx.globalAlpha *= p * (1 - q); ctx.translate(0, (1 - p) * 30); card(x0, y - h / 2, w * lerp(0.6, 1, p), h, h / 2, o.fill || 'rgba(23,23,30,0.94)', o.stroke || COL.g4, 3);
  T(s, x0 + w / 2, y + sz * 0.36, { sz, wt: o.wt || 600, col: o.col || COL.soft }); ctx.restore();
}

// ---------- textures: paper, grain (precomputed once, deterministic) ----------
function seeded(seed) { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function makeCanvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
// a sheet of paper: base colour, fibres and flecks. o: fibres, flecks, fibreCol, fleckCol, seed
function makePaper(w, h, base, o = {}) {
  const c = makeCanvas(w, h), g = c.getContext('2d'), r = seeded(o.seed || 7); g.fillStyle = base; g.fillRect(0, 0, w, h);
  g.lineCap = 'round';
  for (let i = 0; i < (o.fibres ?? 2600); i++) { const x = r() * w, y = r() * h, a = r() * Math.PI, l = 6 + r() * 26; g.strokeStyle = o.fibreCol || 'rgba(9,9,13,0.035)'; g.lineWidth = 0.6 + r() * 1.1;
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + (r() - 0.5) * 6, y + Math.sin(a) * l * 0.5 + (r() - 0.5) * 6, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  for (let i = 0; i < (o.flecks ?? 9000); i++) { g.fillStyle = r() < 0.5 ? (o.fleckCol || 'rgba(9,9,13,0.05)') : 'rgba(255,255,255,0.06)'; g.fillRect(r() * w, r() * h, 1 + r() * 1.6, 1 + r() * 1.6); }
  return c;
}
// film grain: a few noise frames at half size, cycled at 24 per second and laid over with 'overlay'
const GRAIN = [];
function makeGrain(n = 6) { for (let k = 0; k < n; k++) { const c = makeCanvas(540, 960), g = c.getContext('2d'), im = g.createImageData(540, 960), r = seeded(101 + k * 17);
  for (let i = 0; i < im.data.length; i += 4) { const v = 128 + (r() + r() + r() - 1.5) * 120; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); GRAIN.push(c); } }
function grain(t, a = 0.12) { if (!GRAIN.length) makeGrain(); ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = a; ctx.drawImage(GRAIN[Math.floor(t * 24) % GRAIN.length], 0, 0, W, H); ctx.restore(); }

// ---------- halftone ink (print look) ----------
// Draw a layer's shapes in greys into a small offscreen sheet (screen coordinates, scaled by 1/k), then screen it:
// a dot on a rotated lattice for each cell, its area following the ink density. Two inks give the black and the purple plate.
const INK = {};
function inkLayer(id, k = 5) {
  let L = INK[id]; if (!L) { const c = makeCanvas(Math.ceil(W / k), Math.ceil(H / k)); L = INK[id] = { c, g: c.getContext('2d', { willReadFrequently: true }), k }; }
  const g = L.g; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = '#fff'; g.fillRect(0, 0, L.c.width, L.c.height); g.setTransform(1 / k, 0, 0, 1 / k, 0, 0); return L;
}
// o: dx, dy (plate offset = misregistration), gain (dot size), comp (composite op)
function screenInk(L, cell, angle, col, o = {}) {
  const w = L.c.width, h = L.c.height, d = L.g.getImageData(0, 0, w, h).data, ca = Math.cos(angle), sa = Math.sin(angle), n = Math.ceil(Math.hypot(W, H) / 2 / cell) + 1, gn = (o.gain ?? 0.64) * cell;
  ctx.save(); if (o.comp) ctx.globalCompositeOperation = o.comp; ctx.globalAlpha *= o.a ?? 1; ctx.beginPath();
  for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) {
    const x = W / 2 + (i * ca - j * sa) * cell, y = H / 2 + (i * sa + j * ca) * cell; if (x < -cell || x > W + cell || y < -cell || y > H + cell) continue;
    const px = Math.min(w - 1, Math.max(0, Math.round(x / L.k))), py = Math.min(h - 1, Math.max(0, Math.round(y / L.k))), v = 1 - d[(py * w + px) * 4] / 255;
    if (v < 0.05) continue; const r = gn * Math.sqrt(v), X = x + (o.dx || 0), Y = y + (o.dy || 0); ctx.moveTo(X + r, Y); ctx.arc(X, Y, r, 0, Math.PI * 2);
  }
  ctx.fillStyle = col; ctx.fill(); ctx.restore();
}

// ---------- paper cut-outs (collage look) ----------
// a torn-edged polygon around a rectangle; rough = tear depth (px); seed fixes the tear
function tornPath(g, x, y, w, h, seed, rough = 5, step = 14) {
  const r = seeded(seed), pts = [], edge = (x0, y0, x1, y1) => { const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.round(L / step)), nx = -(y1 - y0) / L, ny = (x1 - x0) / L;
    for (let i = 0; i < n; i++) { const k = i / n, j = (r() - 0.5) * 2 * rough; pts.push([lerp(x0, x1, k) + nx * j, lerp(y0, y1, k) + ny * j]); } };
  edge(x, y, x + w, y); edge(x + w, y, x + w, y + h); edge(x + w, y + h, x, y + h); edge(x, y + h, x, y);
  g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (const p of pts) g.lineTo(p[0], p[1]); g.closePath();
}
// a piece of paper: fill, its own texture, a cast shadow (lifted off the board). o: shadow, tex (canvas), rough, seed, a
function paperPiece(x, y, w, h, col, o = {}) {
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  if (o.shadow !== false) { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 10; ctx.shadowOffsetX = 7; ctx.shadowOffsetY = 10; tornPath(ctx, x, y, w, h, o.seed || 1, o.rough ?? 4); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
  tornPath(ctx, x, y, w, h, o.seed || 1, o.rough ?? 4); ctx.fillStyle = col; ctx.fill();
  if (o.tex) { ctx.save(); ctx.clip(); ctx.globalAlpha *= 0.9; ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(o.tex, (o.seed || 1) * 37 % 400, (o.seed || 1) * 53 % 600, w + 40, h + 40, x - 20, y - 20, w + 40, h + 40); ctx.restore(); }
  ctx.restore();
}
// stop-motion: time held on a 12 fps grid, and a small per-step "boil" for each piece
const stepT = (t, fps = 12) => Math.floor(t * fps + 1e-6) / fps;
const boil = (t, id, amp = 1.6, fps = 12) => { const s = Math.floor(t * fps + 1e-6); return [(rnd(id * 13.1 + s * 7.7) - 0.5) * 2 * amp, (rnd(id * 5.3 + s * 3.1) - 0.5) * 2 * amp, (rnd(id * 2.9 + s * 9.3) - 0.5) * 0.012 * amp]; };

// ---------- Tamm as a sticker: the website's cut-out with a white die-cut border (built once) ----------
function makeSticker(im, border = 14) {
  const w = im.width + border * 2, h = im.height + border * 2, c = makeCanvas(w, h), g = c.getContext('2d');
  for (let a = 0; a < 24; a++) { const th = (a / 24) * Math.PI * 2; g.drawImage(im, border + Math.cos(th) * border, border + Math.sin(th) * border); }
  g.globalCompositeOperation = 'source-in'; g.fillStyle = '#F5F3FA'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'source-over'; g.drawImage(im, border, border); return c;
}

// ======================================================================
// ---------- marker kit (sketch5) ----------
// A whiteboard drawn live: every line is a marker stroke with a hand wobble, revealed along its length while a marker
// pen rides the tip. Lines only (no flat fills); purple is a second marker, used for the one thing that matters, often
// as a scribbled fill. Text is written in place, in reading order, timed to the narration. The camera pans over one big
// board, and a felt eraser wipes a patch clean when the story turns.
const MK = 9;                       // marker width
let BOARD = null, BOARDPAT = null, PEN = null, TAMM = null;
function makeBoard() {
  const w = 1080, h = 1920, c = makeCanvas(w, h), g = c.getContext('2d'), r = seeded(41); g.fillStyle = COL.soft; g.fillRect(0, 0, w, h);
  // ghosting: faint wide smears of old marker, wrapped at the edges so the board tiles without seams
  g.filter = 'blur(10px)'; g.lineCap = 'round';
  for (let i = 0; i < 26; i++) { const x = r() * w, y = r() * h, a = r() * Math.PI, l = 120 + r() * 420, lw = 18 + r() * 60; g.strokeStyle = `rgba(150,147,159,${0.018 + r() * 0.022})`; g.lineWidth = lw;
    for (const [ox, oy] of [[0, 0], [-w, 0], [w, 0], [0, -h], [0, h]]) { g.beginPath(); g.moveTo(x + ox, y + oy); g.quadraticCurveTo(x + ox + Math.cos(a) * l * 0.5 + (r() - 0.5) * 80, y + oy + Math.sin(a) * l * 0.5 + (r() - 0.5) * 80, x + ox + Math.cos(a) * l, y + oy + Math.sin(a) * l); g.stroke(); } }
  g.filter = 'none';
  for (let i = 0; i < 2600; i++) { g.fillStyle = r() < 0.6 ? 'rgba(9,9,13,0.03)' : 'rgba(255,255,255,0.5)'; g.fillRect(r() * w, r() * h, 1 + r() * 1.5, 1 + r() * 1.5); }
  return c;
}
// fill the view with the board, in the current (world) coordinates so it travels with the camera
function board() { if (!BOARD) { BOARD = makeBoard(); BOARDPAT = ctx.createPattern(BOARD, 'repeat'); } ctx.save(); ctx.fillStyle = BOARDPAT; ctx.fillRect(-6000, -6000, 12000, 12000); ctx.restore(); }

// ---- strokes: {pts, col, w}; built with a hand wobble (deterministic per seed) ----
const wob = (u, seed, a) => [Math.sin(u * 5.3 + seed * 1.7) * a + Math.sin(u * 13.1 + seed * 4.1) * a * 0.35, Math.cos(u * 4.7 + seed * 2.3) * a + Math.sin(u * 11.3 + seed * 0.7) * a * 0.35];
function hand(f, n, seed = 1, a = 2.2, col = COL.ob, w = MK) { const pts = []; for (let i = 0; i <= n; i++) { const u = i / n, [x, y] = f(u), [dx, dy] = wob(u, seed, a); pts.push([x + dx, y + dy]); } return { pts, col, w }; }
// a straight line with a slight bow and a little overshoot at both ends, as a marker does
function L(x0, y0, x1, y1, o = {}) {
  const s = o.seed ?? (x0 * 0.13 + y1 * 0.07), len = Math.hypot(x1 - x0, y1 - y0) || 1, ux = (x1 - x0) / len, uy = (y1 - y0) / len, ov = o.ov ?? Math.min(10, len * 0.04), bow = (o.bow ?? 0.018) * len * (rnd(s) - 0.5) * 2;
  const ax = x0 - ux * ov * rnd(s + 1), ay = y0 - uy * ov * rnd(s + 1), bx = x1 + ux * ov * rnd(s + 2), by = y1 + uy * ov * rnd(s + 2);
  return hand((u) => [lerp(ax, bx, u) - uy * Math.sin(u * Math.PI) * bow, lerp(ay, by, u) + ux * Math.sin(u * Math.PI) * bow], Math.max(6, Math.round(len / 14)), s, o.a ?? 1.6, o.col, o.w);
}
// an ellipse (a circle when ry is omitted), started at angle a0, closing with a small overlap
function E(cx, cy, rx, ry, o = {}) {
  ry = ry ?? rx; const s = o.seed ?? (cx * 0.11 + cy * 0.05), a0 = o.a0 ?? (-2.2 + rnd(s) * 0.6), sweep = Math.PI * 2 + (o.over ?? 0.3), dir = o.dir ?? 1;
  return hand((u) => { const a = a0 + dir * u * sweep, k = 1 + 0.035 * Math.sin(u * 7 + s); return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]; }, Math.max(16, Math.round((rx + ry) / 5)), s, o.a ?? 1.4, o.col, o.w);
}
function ARC(cx, cy, r, a0, a1, o = {}) { return hand((u) => [cx + Math.cos(lerp(a0, a1, u)) * r, cy + Math.sin(lerp(a0, a1, u)) * r], Math.max(8, Math.round(Math.abs(a1 - a0) * r / 12)), o.seed ?? (cx + cy), o.a ?? 1.2, o.col, o.w); }
// a rectangle as four strokes with overshooting corners; o.r rounds it instead (one stroke)
function R(x, y, w, h, o = {}) {
  if (o.r) { const r = Math.min(o.r, w / 2, h / 2), P = [], seg4 = [[x + r, y, x + w - r, y], [x + w, y + r, x + w, y + h - r], [x + w - r, y + h, x + r, y + h], [x, y + h - r, x, y + r]], cs = [[x + w - r, y + r, -Math.PI / 2], [x + w - r, y + h - r, 0], [x + r, y + h - r, Math.PI / 2], [x + r, y + r, Math.PI]];
    for (let i = 0; i < 4; i++) { const [a, b, c, d] = seg4[i]; for (let k = 0; k <= 6; k++) P.push([lerp(a, c, k / 6), lerp(b, d, k / 6)]); const [cx, cy, a0] = cs[i]; for (let k = 1; k <= 5; k++) P.push([cx + Math.cos(a0 + (k / 6) * Math.PI / 2) * r, cy + Math.sin(a0 + (k / 6) * Math.PI / 2) * r]); }
    P.push(P[0], P[1]); return poly(P, o); }
  const s = o.seed ?? (x * 0.07 + y * 0.03); return [L(x, y, x + w, y, { ...o, seed: s }), L(x + w, y, x + w, y + h, { ...o, seed: s + 1 }), L(x + w, y + h, x, y + h, { ...o, seed: s + 2 }), L(x, y + h, x, y, { ...o, seed: s + 3 })];
}
// a polyline through points (with wobble), or a smooth curve through them (Catmull-Rom) when o.smooth
function poly(P, o = {}) {
  const s = o.seed ?? (P[0][0] * 0.1 + P[0][1] * 0.05), out = [];
  if (o.smooth) { for (let i = 0; i < P.length - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)], n = Math.max(4, Math.round(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / 14));
    for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u; out.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3))); } } out.push(P[P.length - 1]); }
  else for (let i = 0; i < P.length - 1; i++) { const n = Math.max(2, Math.round(Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]) / 14)); for (let k = 0; k < n; k++) out.push([lerp(P[i][0], P[i + 1][0], k / n), lerp(P[i][1], P[i + 1][1], k / n)]); } if (!o.smooth) out.push(P[P.length - 1]);
  const a = o.a ?? 1.4; return { pts: out.map(([x, y], i) => { const [dx, dy] = wob(i / out.length, s, a); return [x + dx, y + dy]; }), col: o.col || COL.ob, w: o.w || MK };
}
// an arrow: a (slightly curved) shaft and a two-stroke head
function ARROW(x0, y0, x1, y1, o = {}) {
  const bend = o.bend ?? 0.12, mx = (x0 + x1) / 2 - (y1 - y0) * bend, my = (y0 + y1) / 2 + (x1 - x0) * bend, sh = poly([[x0, y0], [mx, my], [x1, y1]], { ...o, smooth: true });
  const n = sh.pts.length, [ax, ay] = sh.pts[n - 1], [bx, by] = sh.pts[Math.max(0, n - 4)], a = Math.atan2(ay - by, ax - bx), hl = o.head ?? 40;
  return [sh, L(ax, ay, ax - Math.cos(a - 0.5) * hl, ay - Math.sin(a - 0.5) * hl, { ...o, ov: 0 }), L(ax, ay, ax - Math.cos(a + 0.5) * hl, ay - Math.sin(a + 0.5) * hl, { ...o, ov: 0 })];
}
const CHECK = (x, y, s, o = {}) => poly([[x - s * 0.5, y], [x - s * 0.12, y + s * 0.4], [x + s * 0.6, y - s * 0.5]], { w: MK * 1.3, ...o });
const CROSS = (x, y, s, o = {}) => [L(x - s / 2, y - s / 2, x + s / 2, y + s / 2, o), L(x + s / 2, y - s / 2, x - s / 2, y + s / 2, o)];
const DOT = (x, y, o = {}) => ({ pts: [[x, y], [x + 0.5, y + 0.5]], col: o.col || COL.ob, w: o.w || MK * 1.6 });
// a zigzag scribble filling a convex polygon (P) at angle ang, chords gap apart: one long purple stroke
function SCRIB(P, o = {}) {
  const ang = o.ang ?? -0.5, gap = o.gap ?? 18, nx = -Math.sin(ang), ny = Math.cos(ang), ds = P.map(([x, y]) => x * nx + y * ny), d0 = Math.min(...ds), d1 = Math.max(...ds), out = [];
  let flip = false;
  for (let d = d0 + gap * 0.5; d < d1; d += gap) {
    const hits = []; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], da = a[0] * nx + a[1] * ny - d, db = b[0] * nx + b[1] * ny - d; if (da * db < 0) { const k = da / (da - db); hits.push([lerp(a[0], b[0], k), lerp(a[1], b[1], k)]); } }
    if (hits.length < 2) continue; hits.sort((p, q) => (p[0] * Math.cos(ang) + p[1] * Math.sin(ang)) - (q[0] * Math.cos(ang) + q[1] * Math.sin(ang))); const [h0, h1] = flip ? [hits[hits.length - 1], hits[0]] : [hits[0], hits[hits.length - 1]];
    out.push(h0, h1); flip = !flip;
  }
  return poly(out.length ? out : [P[0], P[0]], { col: o.col || COL.pu, w: o.w || MK * 1.15, a: 1.5, seed: o.seed });
}
const RECTP = (x, y, w, h, m = 6) => [[x + m, y + m], [x + w - m, y + m], [x + w - m, y + h - m], [x + m, y + h - m]];
const CIRP = (cx, cy, r, n = 28) => Array.from({ length: n }, (_, i) => [cx + Math.cos((i / n) * Math.PI * 2) * r, cy + Math.sin((i / n) * Math.PI * 2) * r]);
// colour and width for a whole group
const ink2 = (S, col, w) => S.flat(9).map((s) => ({ ...s, col: col || s.col, w: w || s.w }));

// ---- reveal: strokes drawn in order over [t0, t0 + d], the pen riding the tip ----
function mstroke(pts, n, col, w) {
  if (n < 2) { if (n >= 1 && pts.length) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(pts[0][0], pts[0][1], w / 2, 0, Math.PI * 2); ctx.fill(); } return; }
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  const k = Math.floor(n); for (let i = 1; i < Math.min(k, pts.length); i++) ctx.lineTo(pts[i][0], pts[i][1]);
  if (k < pts.length && n > k) { const a = pts[k - 1], b = pts[k]; ctx.lineTo(lerp(a[0], b[0], n - k), lerp(a[1], b[1], n - k)); }
  ctx.globalAlpha *= 0.94; ctx.lineWidth = w; ctx.stroke(); ctx.globalAlpha *= 0.3; ctx.lineWidth = w * 0.45; ctx.stroke(); ctx.restore();   // a marker: a darker core
}
function setPen(x, y, t0, col, kind = 'pen') { const m = ctx.getTransform(), P = m.transformPoint(new DOMPoint(x, y)); if (!PEN || t0 >= PEN.t0) PEN = { x: P.x, y: P.y, t0, col, kind }; }
function drawn(S, t, t0, d, o = {}) {
  S = ink2([S]); if (!S.length) return 0; const p = d <= 0 ? (t >= t0 ? 1 : 0) : clamp((t - t0) / d), q = o.t1 != null ? seg(t, o.t1, o.t1 + 0.25) : 0; if (p <= 0 || q >= 1) return p;
  const lens = S.map((s) => { let l = 0; for (let i = 1; i < s.pts.length; i++) l += Math.hypot(s.pts[i][0] - s.pts[i - 1][0], s.pts[i][1] - s.pts[i - 1][1]); return Math.max(l, 1); }), tot = lens.reduce((a, b) => a + b, 0);
  let left = (o.ease ? o.ease(p) : p) * tot; ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * (1 - q);
  for (let j = 0; j < S.length && left > 0; j++) {
    const s = S[j]; if (left >= lens[j]) { mstroke(s.pts, s.pts.length, s.col, s.w); left -= lens[j]; continue; }
    let acc = 0, i = 1; for (; i < s.pts.length; i++) { const sl = Math.hypot(s.pts[i][0] - s.pts[i - 1][0], s.pts[i][1] - s.pts[i - 1][1]); if (acc + sl >= left) { const f = (left - acc) / sl; mstroke(s.pts, i + f, s.col, s.w); if (o.pen !== false) setPen(lerp(s.pts[i - 1][0], s.pts[i][0], f), lerp(s.pts[i - 1][1], s.pts[i][1], f), t0, s.col); break; } acc += sl; }
    left = 0;
  }
  ctx.restore(); return p;
}
// write text in place, in reading order, as if by hand: the pen rides the writing edge. o: sz, wt, col, align, hi (purple words), d
function write(s, x, y, t, t0, d, o = {}) {
  const sz = o.sz || 90, wt = o.wt || 700, { out, tot } = layWords(s, x, sz, wt, o.align), p = clamp((t - t0) / Math.max(0.01, d)), q = o.t1 != null ? seg(t, o.t1, o.t1 + 0.25) : 0;
  if (p <= 0 || q >= 1) return tot; const left = o.align === 'right' ? x - tot : o.align === 'left' ? x : x - tot / 2, edge = EN ? left + tot * p : left + tot * (1 - p);
  ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * (1 - q); ctx.beginPath(); if (EN) ctx.rect(left - 20, y - sz * 1.3, tot * p + 20, sz * 1.9); else ctx.rect(edge, y - sz * 1.3, tot * p + 20, sz * 1.9); ctx.clip();
  ctx.font = font(wt, sz); ctx.direction = DIR; ctx.textAlign = EN ? 'left' : 'right';
  out.forEach(({ w, x: wx, wd }, i) => { ctx.fillStyle = (o.hi || []).includes(i) ? COL.pu : (o.col || COL.ob); ctx.fillText(w, EN ? wx : wx + wd, y); });
  ctx.restore();
  if (p < 1 && o.pen !== false) setPen(edge, y - sz * 0.25 + Math.sin(t * 46) * sz * 0.16, t0, o.col || COL.ob);
  return tot;
}
// a caption line written over its words in the narration: {s, i (first word), hi, sz}; done a beat before the voice
function say(l, x, y, t, o = {}) {
  const n = l.s.split(' ').length, base = l.sz || o.sz || 92, sz = Math.min(base, (base * (o.maxw || 960)) / tw(l.s, base)), t0 = l.t0 ?? (wt(l.i) - 0.12), d = l.d ?? Math.max(0.22, (wend(l.i + n - 1) - wt(l.i)) * 0.8);
  return write(l.s, x, y, t, t0, d, { sz, hi: l.hi, col: l.col, t1: o.t1, align: o.align, a: o.a });
}
// the marker in the hand (screen space): a white barrel with an ink-coloured band, tip at (x, y)
function penIcon(P) {
  if (!P) return; ctx.save(); ctx.translate(P.x, P.y);
  if (P.kind === 'eraser') { ctx.rotate(-0.18); ctx.fillStyle = 'rgba(9,9,13,0.12)'; rr(-118, -30, 250, 100, 14); ctx.fill(); rr(-130, -50, 250, 92, 14); ctx.fillStyle = COL.g4; ctx.fill(); rr(-130, 10, 250, 32, 10); ctx.fillStyle = COL.mu; ctx.fill(); rr(-130, -50, 250, 92, 14); ctx.strokeStyle = COL.ob; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); return; }
  ctx.rotate(0.62); ctx.lineJoin = 'round';
  ctx.save(); ctx.translate(14, 10); ctx.fillStyle = 'rgba(9,9,13,0.12)'; rr(-22, -262, 44, 230, 12); ctx.fill(); ctx.restore();   // a soft cast shadow on the board
  ctx.beginPath(); ctx.moveTo(-5, -2); ctx.lineTo(5, -2); ctx.lineTo(12, -30); ctx.lineTo(-12, -30); ctx.closePath(); ctx.fillStyle = P.col; ctx.fill();
  rr(-17, -46, 34, 18, 4); ctx.fillStyle = COL.mu; ctx.fill();
  rr(-22, -262, 44, 220, 12); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.strokeStyle = COL.ob; ctx.lineWidth = 4; ctx.stroke();
  rr(-22, -262, 44, 46, 12); ctx.fillStyle = P.col; ctx.fill(); ctx.stroke();
  ctx.restore();
}
// the felt eraser: sweeps a zigzag over (x, y, w, h) in world space during [t0, t0 + d]; the board shows clean behind it
function erase(t, t0, d, x, y, w, h, rows = 4) {
  const p = clamp((t - t0) / d); if (p <= 0) return; const P = []; for (let i = 0; i <= rows; i++) { const yy = y + (h * i) / rows; P.push(i % 2 ? [x + w, yy] : [x, yy]); if (i < rows) P.push(i % 2 ? [x, yy + h / rows / 2] : [x + w, yy + h / rows / 2]); }
  const lens = []; let tot = 0; for (let i = 1; i < P.length; i++) { const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); lens.push(l); tot += l; }
  let left = tot * eio(p), tip = P[0]; ctx.save(); ctx.strokeStyle = BOARDPAT; ctx.lineWidth = h / rows * 1.9 + 40; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]);
  for (let i = 1; i < P.length && left > 0; i++) { const k = Math.min(1, left / lens[i - 1]); tip = [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]; ctx.lineTo(tip[0], tip[1]); left -= lens[i - 1]; }
  ctx.stroke(); ctx.restore(); if (p < 1) setPen(tip[0], tip[1], t0, COL.ob, 'eraser');
}

// ---- a doodle person: round head, dot eyes, line body. Built as strokes (head, face, body, arms, legs) for drawn() ----
// o: f (facing ±1), arms [[a1, a2], [a1, a2]] (back, front; radians from straight down, + toward the facing side), legs [a, a], walk (phase),
// face: {eyes: 'dot'|'shut'|'wide'|'x', mouth: 'smile'|'frown'|'o'|'flat'|'grin', look: [dx, dy]}, hat: fn(strokes, headX, headY)
function person(x, y, s = 1, o = {}) {
  const f = o.f ?? 1, sd = o.seed ?? Math.round(x + y), hx = x + (o.lean || 0) * 60 * s, hy = y - 270 * s, S = [], fc = o.face || {}, lk = fc.look || [0.3 * f, 0];
  const P = (dx, dy) => [x + dx * s, y + dy * s];
  S.push(E(hx, hy, 50 * s, 50 * s, { seed: sd, w: o.w }));
  const ex = hx + lk[0] * 14 * s, ey = hy - 6 * s + lk[1] * 10 * s;
  if (fc.eyes === 'shut') { S.push(ARC(ex - 15 * s, ey, 8 * s, 0.2, Math.PI - 0.2, { w: MK * 0.8 }), ARC(ex + 15 * s, ey, 8 * s, 0.2, Math.PI - 0.2, { w: MK * 0.8 })); }
  else if (fc.eyes === 'x') { S.push(...CROSS(ex - 16 * s, ey, 14 * s, { w: MK * 0.7 }), ...CROSS(ex + 16 * s, ey, 14 * s, { w: MK * 0.7 })); }
  else { const r = fc.eyes === 'wide' ? 1.5 : 1; S.push(DOT(ex - 16 * s, ey, { w: MK * 1.5 * r * s }), DOT(ex + 16 * s, ey, { w: MK * 1.5 * r * s })); }
  const mx = hx + lk[0] * 10 * s, my = hy + 20 * s, m = fc.mouth || 'smile';
  if (m === 'smile') S.push(ARC(mx, my - 8 * s, 18 * s, 0.35, Math.PI - 0.35, { w: MK * 0.8 }));
  else if (m === 'grin') S.push(poly([[mx - 22 * s, my - 4 * s], [mx, my + 14 * s], [mx + 22 * s, my - 4 * s], [mx - 22 * s, my - 4 * s]], { w: MK * 0.8 }));
  else if (m === 'frown') S.push(ARC(mx, my + 14 * s, 16 * s, Math.PI + 0.45, Math.PI * 2 - 0.45, { w: MK * 0.8 }));
  else if (m === 'o') S.push(E(mx, my + 2 * s, 9 * s, 11 * s, { w: MK * 0.7 }));
  else S.push(L(mx - 14 * s, my + 2 * s, mx + 14 * s, my + 2 * s, { w: MK * 0.8, ov: 0 }));
  if (o.hat) o.hat(S, hx, hy, s);
  const nk = [hx, hy + 50 * s], hip = P(0, -110), sh = [lerp(nk[0], hip[0], 0.22), lerp(nk[1], hip[1], 0.22)];
  S.push(L(nk[0], nk[1], hip[0], hip[1], { ov: 0, seed: sd + 3, w: o.w }));
  const limb = (b, a1, a2, l1, l2) => { const e = [b[0] + Math.sin(a1) * f * l1 * s, b[1] + Math.cos(a1) * l1 * s], h = [e[0] + Math.sin(a1 + a2) * f * l2 * s, e[1] + Math.cos(a1 + a2) * l2 * s]; return { st: poly([b, e, h], { smooth: true, seed: sd + a1 * 10, w: o.w }), e, h }; };
  const ar = o.arms || [[0.35, 0.1], [-0.25, -0.1]], wk = o.walk != null ? Math.sin(o.walk) * 0.5 : 0, lg = o.legs || [0.22 + wk, -0.22 - wk];
  const A0 = limb(sh, ar[0][0], ar[0][1], 66, 60), A1 = limb(sh, ar[1][0], ar[1][1], 66, 60), L0 = limb(hip, lg[0], Math.max(0, -lg[0]) * 0.6, 58, 56), L1 = limb(hip, lg[1], Math.max(0, -lg[1]) * 0.6, 58, 56);
  S.push(A0.st, A1.st, L0.st, L1.st); S.hands = [A0.h, A1.h]; S.head = [hx, hy];
  if (o.hold) o.hold(S, A1.h);
  return S;
}

// a soft board-coloured band behind screen captions where the drawing passes under them
function veil(y0, y1, a = 0.9) { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, rgba(COL.soft, a)); g.addColorStop(0.75, rgba(COL.soft, a)); g.addColorStop(1, rgba(COL.soft, 0)); ctx.fillStyle = g; ctx.fillRect(0, y0, W, y1 - y0); }
const punch = (t, hits, amt = 0.06, d = 0.3) => 1 + hits.reduce((a, h) => { const u = t - h; return u < 0 || u > d ? a : a + amt * Math.exp(-u * 12) * (1 - u / d); }, 0);

// ---- the close on the board: «قول.» written, «تمّ.» written with a purple underline and a circle; Tamm as a magnet sticker ----
function boardTag(t, tQ, tT, cx = 540, cy = 820, o = {}) {
  const q = EN ? 'Say it.' : 'قول.', d = EN ? 'Tamm it.' : 'تمّ.', sz = EN ? 170 : 200;
  write(q, cx, cy - 130, t, tQ - 0.12, 0.34, { sz });
  const w2 = write(d, cx, cy + 130, t, tT - 0.12, 0.3, { sz });
  drawn(L(cx - w2 * 0.5, cy + 185, cx + w2 * 0.5, cy + 172, { w: MK * 2.2, col: COL.pu, ov: 6 }), t, tT + 0.2, 0.24);
  if (TAMM) { const p = back(seg(t, tT + 0.25, tT + 0.65), 1.8), h = o.th ?? 640, w = (h * TAMM.width) / TAMM.height; if (p > 0) at(o.tx ?? (cx + (EN ? 310 : -310)), o.ty ?? (cy + 960), p, () => { ctx.drawImage(TAMM, -w / 2, -h, w, h); circle(0, -h + 26, 20, COL.pu); circle(-5, -h + 20, 6, 'rgba(255,255,255,0.35)'); }, (EN ? 1 : -1) * 0.05); }
}

// ---------- series furniture ----------
function stampTamm(t, t0, cx, cy, s = EN ? 'Done.' : 'تمّ.', sz = 230) {   // the payoff: «تمّ» lands, the bar draws under it
  const p = back(seg(t, t0, t0 + 0.38), 2.2); if (p <= 0) return; const k = lerp(1.6, 1, eo(seg(t, t0, t0 + 0.3)));
  ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k); ctx.globalAlpha = clamp(p * 1.4); T(s, 0, 0, { sz, wt: 700 }); ctx.restore();
  const bw = eo5(seg(t, t0 + 0.12, t0 + 0.5)) * tw(s, sz) * 0.9; ctx.fillStyle = COL.pu; ctx.fillRect(cx - bw / 2, cy + sz * 0.3, bw, sz * 0.07);
}
function endCard(t, T_END) {
  ctx.fillStyle = COL.ob; ctx.fillRect(0, 0, W, H);
  const p = back(seg(t, T_END + 0.05, T_END + 0.7), 1.3), h = 320 * p, w = h * 600 / 721, cy = H / 2 - 150;
  if (p > 0) ctx.drawImage(SYMBOL, W / 2 - w / 2, cy - h / 2, w, h);
  const r1 = eo5(seg(t, T_END + 0.55, T_END + 1.05)), r2 = eo5(seg(t, T_END + 0.75, T_END + 1.25));
  ctx.save(); ctx.beginPath(); ctx.rect(0, cy + 190, W, 200); ctx.clip();
  T('www.saytamm.com', W / 2, cy + 270 + (1 - r1) * 80, { sz: 60, wt: 600, dir: 'ltr', ls: 2 });
  T(EN ? 'A digital marketing & performance agency' : 'وكالة تسويق رقمي وأداء', W / 2, cy + 340 + (1 - r2) * 80, { sz: EN ? 34 : 36, wt: 500, col: COL.mu });
  ctx.restore();
  const bw = eo5(seg(t, T_END + 0.9, T_END + 1.5)) * 120; ctx.fillStyle = COL.pu; ctx.fillRect(W / 2 - bw / 2, cy + 380, bw, 5);
}
function wipe(t, T_WIPE, T_END) {   // a wide purple blade crosses at 45°; behind it, the end card
  const R = Math.hypot(W, H), n = [Math.SQRT1_2, Math.SQRT1_2], pos = lerp(-R / 2 - 300, R / 2 + 300, eio(seg(t, T_WIPE, T_WIPE + 0.75))), th = 360, tg = [-n[1], n[0]];
  const band = (d0, d1) => { const c0 = [W / 2 + n[0] * d0, H / 2 + n[1] * d0], c1 = [W / 2 + n[0] * d1, H / 2 + n[1] * d1]; ctx.beginPath();
    ctx.moveTo(c0[0] - tg[0] * R, c0[1] - tg[1] * R); ctx.lineTo(c0[0] + tg[0] * R, c0[1] + tg[1] * R); ctx.lineTo(c1[0] + tg[0] * R, c1[1] + tg[1] * R); ctx.lineTo(c1[0] - tg[0] * R, c1[1] - tg[1] * R); ctx.closePath(); };
  ctx.save(); band(pos - th / 2, -R * 2); ctx.clip(); endCard(t, T_END); ctx.restore();
  ctx.save(); band(pos - th / 2, pos + th / 2); ctx.fillStyle = COL.pu; ctx.fill(); ctx.restore();
}

// ---------- seek ----------
window.seek = async (t) => {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.setLineDash([]); ctx.fillStyle = COL.ob; ctx.fillRect(0, 0, W, H);
  const TE = REEL.T_WIPE + 0.65;
  PEN = null;
  if (t < REEL.T_WIPE + 0.8) { ctx.save(); await REEL.draw(t); ctx.restore(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.setLineDash([]); if (t < REEL.T_WIPE + 0.2) penIcon(PEN); }
  if (t >= REEL.T_WIPE) wipe(t, REEL.T_WIPE, TE);
  const fo = seg(t, REEL.DUR - 0.6, REEL.DUR); if (fo > 0) { ctx.fillStyle = `rgba(9,9,13,${fo})`; ctx.fillRect(0, 0, W, H); }
};

// ---------- the score toolkit ----------
window.renderAudio = async () => {
  const DUR = REEL.DUR, SR = 48000, A = new OfflineAudioContext(2, Math.round(SR * DUR), SR), OUT = A.createGain(); OUT.gain.value = 0.7; OUT.connect(A.destination);
  const NB = A.createBuffer(1, SR * 2, SR); { const d = NB.getChannelData(0); let s = 777; for (let i = 0; i < d.length; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; d[i] = s / 0x3fffffff - 1; } }
  const REV = A.createConvolver(); { const L = Math.round(SR * 2.4), ir = A.createBuffer(2, L, SR); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let s = 99 + c; for (let i = 0; i < L; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; d[i] = (s / 0x3fffffff - 1) * Math.pow(1 - i / L, 3.2); } } REV.buffer = ir; }
  const RG = A.createGain(); RG.gain.value = 0.22; REV.connect(RG).connect(OUT);
  const env = (g, t, at, pk, dec) => { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(pk, t + at); g.gain.exponentialRampToValueAtTime(0.0001, t + at + dec); };
  const route = (n, pan, rev) => { let m = n; if (pan) { const p = A.createStereoPanner(); p.pan.value = pan; m = n.connect(p); } m.connect(OUT); if (rev) { const s = A.createGain(); s.gain.value = rev; m.connect(s).connect(REV); } };
  function osc(type, f0, f1, t, dec, pk, at = 0.002, pan = 0, lp = 0, rev = 0) {
    if (t < 0 || t > DUR) return; const o = A.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + Math.max(0.02, dec * 0.6));
    const g = A.createGain(); env(g, t, at, pk, dec); let n = o;
    if (lp) { const f = A.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(lp, t); f.frequency.exponentialRampToValueAtTime(Math.max(120, lp / 5), t + dec); n = n.connect(f); }
    route(n.connect(g), pan, rev); o.start(t); o.stop(t + at + dec + 0.05);
  }
  function noise(t, dec, type, fr, q, pk, at = 0.001, pan = 0, f1 = 0, rev = 0) {
    if (t < 0 || t > DUR) return; const s = A.createBufferSource(); s.buffer = NB; const f = A.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(fr, t); if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + at + dec); f.Q.value = q;
    const g = A.createGain(); env(g, t, at, pk, dec); route(s.connect(f).connect(g), pan, rev); s.start(t, (t * 0.731) % 1.4); s.stop(t + at + dec + 0.05);
  }
  const CH = { A: [220, 261.63, 329.63], F: [174.61, 220, 261.63], C: [196, 261.63, 329.63], G: [196, 246.94, 293.66], E: [164.81, 207.65, 246.94], D: [146.83, 174.61, 220], Dm: [146.83, 174.61, 220], Am7: [220, 261.63, 329.63, 392], Fmaj7: [174.61, 220, 261.63, 329.63], Em: [164.81, 196, 246.94] };
  const RT = { A: 55, F: 43.65, C: 65.41, G: 49, E: 41.2, D: 36.71, Dm: 36.71, Am7: 55, Fmaj7: 43.65, Em: 41.2 };
  const k = {
    A, DUR, osc, noise, CH, RT,
    stab: (t, ch, p = 0.07, dec = 0.4, rev = 0.3) => CH[ch].forEach((f, i) => { for (const dt of [-0.004, 0.004]) osc('sawtooth', f * (1 + dt), f * (1 + dt), t, dec, p, 0.004, (i - 1) * 0.35, 3000, rev); }),
    pad: (t, ch, len, p = 0.03, oct = 0.5) => CH[ch].forEach((f, i) => osc('triangle', f * oct, f * oct, t, len, p, 0.4, (i - 1) * 0.4, 0, 0.4)),
    pluck: (t, f, p = 0.06, pan = 0) => { osc('triangle', f, f, t, 0.35, p, 0.003, pan, 0, 0.35); osc('sine', f * 2, f * 2, t, 0.15, p * 0.4, 0.002, pan); },
    kick: (t, p = 0.9) => osc('sine', 160, 42, t, 0.34, p),
    hat: (t, p = 0.07, open = false) => noise(t, open ? 0.12 : 0.02, 'highpass', 8000, 0.7, p, 0.001, 0.2),
    clap: (t, p = 0.28) => { for (const d of [0, 0.012]) noise(t + d, 0.012, 'bandpass', 1500, 0.9, p); noise(t + 0.02, 0.15, 'bandpass', 1300, 0.8, p * 0.7, 0.001, 0, 0, 0.5); },
    snap: (t, p = 0.22) => noise(t, 0.05, 'bandpass', 2200, 1.4, p, 0.001, 0, 0, 0.3),
    bass: (t, f, len = 0.2, p = 0.24) => { osc('sawtooth', f, f, t, len, p, 0.004, 0, 650); osc('sine', f, f, t, len + 0.02, p, 0.004); },
    whoosh: (t, d = 0.45, p = 0.35, up = true) => noise(t, d, 'bandpass', up ? 500 : 5000, 1.0, p, d * 0.8, 0, up ? 6000 : 400),
    swish: (t, d = 0.22, p = 0.25, pan = 0) => noise(t, d, 'bandpass', 1200, 1.2, p, d * 0.5, pan, 7000),
    hit: (t, p = 1, low = 110) => { osc('sine', low, 30, t, 1.1, p); noise(t, 0.4, 'lowpass', 1200, 0.7, p * 0.5); noise(t, 0.03, 'highpass', 4000, 0.7, 0.2); },
    thud: (t, p = 0.7) => { osc('sine', 120, 40, t, 0.45, p); noise(t, 0.12, 'lowpass', 700, 0.7, p * 0.4); },
    pop: (t, f = 700, p = 0.1, pan = 0) => { osc('sine', f, f * 1.9, t, 0.09, p, 0.002, pan); noise(t, 0.02, 'bandpass', 3000, 1, p * 0.6, 0.001, pan); },
    tick: (t, f = 2200, p = 0.05, pan = 0) => osc('sine', f, f, t, 0.03, p, 0.001, pan),
    key: (t, p = 0.14) => { noise(t, 0.018, 'bandpass', 3000 + rnd(t * 100) * 1200, 2, p); osc('sine', 1700, 1700, t, 0.012, 0.015); },
    riser: (t0, t1, p = 0.22) => { noise(t0, t1 - t0, 'bandpass', 400, 0.8, p, (t1 - t0) * 0.95, 0, 6000); osc('sawtooth', 55, 110, t0, t1 - t0, 0.05, (t1 - t0) * 0.8, 0, 900); },
    chime: (t, f = 1046.5, p = 0.05) => [1, 1.5, 2].forEach((m, i) => osc('sine', f * m, f * m, t + i * 0.05, 0.6, p / (i + 1), 0.003, (i - 1) * 0.3, 0, 0.5)),
  };
  // the shared close: a build to «تم», the hit, the wipe and the end card
  k.close = (T_TAMM, T_WIPE, from) => { const { osc, hat, riser, whoosh, hit, stab, pad } = k; for (let t = from; t < T_TAMM - 0.05; t += 0.12) hat(t, 0.02 + (t - from) * 0.025); riser(from + 0.3, T_TAMM - 0.02, 0.2);
    hit(T_TAMM, 1); stab(T_TAMM, 'A', 0.1, 1.4); stab(T_TAMM + 0.02, 'E', 0.04, 1.8); [110, 164.81, 220, 329.63].forEach((f, i) => osc('triangle', f, f, T_TAMM + 0.05, 2.4, 0.045, 0.02, (i - 1.5) * 0.3, 0, 0.4));
    whoosh(T_WIPE - 0.1, 0.5, 0.45); osc('sine', 90, 36, T_WIPE + 0.35, 0.9, 0.7);
    const TE = T_WIPE + 0.65; pad(TE, 'A', 3.0, 0.04); [440, 523.25, 659.25].forEach((f, i) => osc('sine', f, f, TE + 0.6 + i * 0.12, 1.6, 0.04, 0.01, (i - 1) * 0.3, 0, 0.5)); };
  // the pen's path, sampled at 30 fps from the drawing itself, so the marker and eraser sounds follow what is drawn
  const PT = []; for (let i = 0, n = Math.floor(Math.min(DUR, REEL.T_WIPE) * 30); i < n; i++) { await window.seek(i / 30); PT.push(PEN ? { t: i / 30, x: PEN.x, y: PEN.y, kind: PEN.kind, t0: PEN.t0 } : null); } await window.seek(0);
  k.penTrack = (p = 0.09) => { for (let i = 1; i < PT.length; i++) { const a = PT[i - 1], b = PT[i]; if (!b) continue; const v = a && a.t0 === b.t0 ? Math.hypot(b.x - a.x, b.y - a.y) : 0, t = b.t;
      if (b.kind === 'eraser') { noise(t, 0.05, 'lowpass', 900, 0.8, p * 1.6 * clamp(v / 40 + 0.3), 0.01, 0); noise(t + 0.015, 0.03, 'bandpass', 2200, 1, p * 0.4, 0.004); continue; }
      if (!a || a.t0 !== b.t0) osc('sine', 2300 + rnd(t * 9) * 500, 2900 + rnd(t * 5) * 400, t, 0.06, p * 0.12, 0.004, 0.15);   // a stroke starts: a small squeak
      const g = clamp(v / 26), f = 2600 + rnd(t * 31) * 1800; for (const dt of [0, 0.011, 0.022]) noise(t + dt, 0.016, 'bandpass', f + dt * 9000, 2.2, p * (0.25 + g * 0.75), 0.002, 0.15); } };
  REEL.score(k);
  const buf = await A.startRendering();
  let pk = 0; for (let ch = 0; ch < 2; ch++) { const d = buf.getChannelData(ch); for (let i = 0; i < d.length; i++) pk = Math.max(pk, Math.abs(d[i])); }
  const g = 0.89 / pk, n = buf.length, ab = new ArrayBuffer(44 + n * 4), v = new DataView(ab), ws = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  ws(0, 'RIFF'); v.setUint32(4, 36 + n * 4, true); ws(8, 'WAVE'); ws(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 2, true);
  v.setUint32(24, SR, true); v.setUint32(28, SR * 4, true); v.setUint16(32, 4, true); v.setUint16(34, 16, true); ws(36, 'data'); v.setUint32(40, n * 4, true);
  const Lc = buf.getChannelData(0), Rc = buf.getChannelData(1); let o = 44;
  for (let i = 0; i < n; i++) for (const d of [Lc, Rc]) { const s = Math.max(-1, Math.min(1, d[i] * g)); v.setInt16(o, s < 0 ? s * 0x8000 : s * 0x7fff, true); o += 2; }
  const u8 = new Uint8Array(ab); let bin = ''; for (let i = 0; i < u8.length; i += 0x8000) bin += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
  return btoa(bin);
};
function boot() { window.DUR_S = REEL.DUR; window.ready = (async () => {
  await Promise.all([300, 400, 500, 600, 700].map((w) => document.fonts.load(`${w} 40px Plex`, 'قول تمّ 0123 www.saytamm.com «»')));
  if (EN) await Promise.all([400, 500, 700].map((w) => document.fonts.load(`${w} 40px Satoshi`, 'Say it. Done. 0123')));
  defineIcons();
  SYMBOL = new Image(); SYMBOL.src = '__SYMBOL__'; await SYMBOL.decode();
  for (const n of REEL.images || []) { const im = new Image(); im.src = `__ASSETS__/${n}`; await im.decode(); IMG[n] = im; }
  if (REEL.init) await REEL.init();
  await window.seek(0); return true;
})(); }
