// Shared engine for the five SayTamm reels (9:16; Arabic in IBM Plex Sans Arabic, English in Satoshi, CFG.lang). Loaded first; each reel file then defines REEL:
// { DUR, T_TAMM, T_WIPE, tag, init(), draw(t), score(k) }. Everything is computed from t in window.seek(t): no timers, no state.
'use strict';
const CFG = __CFG__, W = 1080, H = 1920;
const cv = document.getElementById('c'); cv.width = W; cv.height = H; const ctx = cv.getContext('2d');
const COL = { ob: '#09090D', gr: '#17171E', g2: '#22212B', g3: '#2E2D39', soft: '#F5F3FA', mu: '#96939F', pu: '#6C35FF', pi: '#A78BFA' };
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const eio = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), eo = (t) => 1 - Math.pow(1 - t, 3), eo5 = (t) => 1 - Math.pow(1 - t, 5), ei = (t) => t * t * t;
const back = (t, s = 1.7) => (t <= 0 ? 0 : 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2));
const spring = (t, f = 9, d = 5) => (t <= 0 ? 0 : 1 - Math.exp(-d * t) * Math.cos(f * t));
const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], k))).join(',')})`; };
const rgba = (h, a) => { const c = hex(h); return `rgba(${c[0]},${c[1]},${c[2]},${a})`; };
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const LANG = CFG.lang || 'ar', EN = LANG === 'en', DIR = EN ? 'ltr' : 'rtl';
const font = (wt, px) => `${wt} ${px}px ${EN ? 'Satoshi, Plex' : 'Plex'}`;
let SYMBOL; const IMG = {};

// ---------- footage (30 fps JPEG sequences from prep.py, loaded on demand; seek() awaits draw) ----------
const SEQ = '__SEQ__', SEQN = __SEQN__, FCACHE = new Map();
function frameImg(id, k) {
  k = Math.max(1, Math.min(SEQN[id], k)); const key = id + '/' + k;
  if (!FCACHE.has(key)) { const im = new Image(); im.src = `${SEQ}/${id}/${String(k).padStart(3, '0')}.jpg`; FCACHE.set(key, im.decode().then(() => im)); if (FCACHE.size > 160) FCACHE.delete(FCACHE.keys().next().value); }
  return FCACHE.get(key);
}
// draw clip `id` at local time lt (s) into a rounded box, cover-fitted; o: speed, zoom, fx/fy (focus 0..1), dim, a, hold (freeze at s), r
async function clip(id, lt, x, y, w, h, o = {}) {
  if (w < 2 || h < 2 || (o.a ?? 1) <= 0) return;
  const tl = o.hold != null ? Math.min(lt, o.hold) : lt, im = await frameImg(id, Math.floor(Math.max(0, tl) * (o.speed || 1) * 30) + 1);
  const s = Math.max(w / im.width, h / im.height) * (o.zoom || 1), dw = im.width * s, dh = im.height * s;
  const dx = x + (w - dw) * (o.fx ?? 0.5), dy = y + (h - dh) * (o.fy ?? 0.5);
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; rr(x, y, w, h, o.r || 0); ctx.clip(); if (o.filter) ctx.filter = o.filter;
  ctx.drawImage(im, dx, dy, dw, dh); ctx.filter = 'none';
  if (o.dim) { ctx.fillStyle = `rgba(9,9,13,${o.dim})`; ctx.fillRect(x, y, w, h); }
  ctx.restore();
}
const full = (id, lt, o = {}) => clip(id, lt, 0, 0, W, H, o);
function vignette(a = 0.55) { const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, H * 0.75); g.addColorStop(0, 'rgba(9,9,13,0)'); g.addColorStop(1, `rgba(9,9,13,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }

// ---------- text ----------
function T(s, x, y, o = {}) {
  ctx.save(); ctx.font = font(o.wt || 700, o.sz || 60); ctx.direction = o.dir || DIR; ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'alphabetic';
  ctx.globalAlpha *= o.a ?? 1; ctx.fillStyle = o.col || COL.soft; if (o.ls) ctx.letterSpacing = o.ls + 'px'; ctx.fillText(s, x, y); ctx.restore();
}
function tw(s, sz, wt = 700) { ctx.save(); ctx.font = font(wt, sz); ctx.direction = DIR; const w = ctx.measureText(s).width; ctx.restore(); return w; }
// one line, word by word: each word rises out of a mask; o.hi = indices of words in purple; o.t1 = out time
// o.align: 'right' puts the line's right edge on cx, 'left' its left edge; default centred. Arabic runs right to left, English left to right.
function kline(s, cx, y, t, t0, o = {}) {
  const sz = o.sz || 84, wt = o.wt || 700, ws = s.split(' '), stag = o.stag ?? 0.07, dur = o.dur ?? 0.5;
  ctx.save(); ctx.font = font(wt, sz); ctx.direction = DIR; ctx.textAlign = EN ? 'left' : 'right';
  const sp = ctx.measureText(' ').width, wd = ws.map((w) => ctx.measureText(w).width), tot = wd.reduce((a, b) => a + b, 0) + sp * (ws.length - 1);
  const left = o.align === 'right' ? cx - tot : o.align === 'left' ? cx : cx - tot / 2;
  let x = EN ? left : left + tot;
  ws.forEach((w, i) => {
    const a = t0 + i * stag, p = eo5(seg(t, a, a + dur)), q = o.t1 != null ? ei(seg(t, o.t1 + i * 0.03, o.t1 + 0.28 + i * 0.03)) : 0;
    if (p > 0 && q < 1) {
      const x0 = EN ? x : x - wd[i]; ctx.save(); ctx.beginPath(); ctx.rect(x0 - 12, y - sz * 1.3, wd[i] + 24, sz * 1.9); ctx.clip();
      ctx.fillStyle = (o.hi || []).includes(i) ? (o.hic || COL.pi) : (o.col || COL.soft); ctx.globalAlpha *= o.a ?? 1;
      ctx.fillText(w, x, y + (1 - p) * sz * 1.35 - q * sz * 1.35); ctx.restore();
    }
    x += (EN ? 1 : -1) * (wd[i] + sp);
  });
  ctx.restore(); return tot;
}
// several lines; L = [{s, hi}], gap between lines = sz*lh
function kblock(L, cx, y, t, t0, o = {}) { const sz = o.sz || 84; L.forEach((l, i) => kline(l.s, cx, y + i * sz * (o.lh || 1.28), t, t0 + i * (o.lstag ?? 0.22), { ...o, hi: l.hi, col: l.col || o.col })); }
// a darkening band behind captions so they read over busy frames
function scrim(y0, y1, a) { if (a <= 0) return; const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, `rgba(9,9,13,${a})`); g.addColorStop(1, 'rgba(9,9,13,0)'); ctx.fillStyle = g; ctx.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); }

// ---------- shapes ----------
function rr(x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function card(x, y, w, h, r, fill, stroke, lw = 2) { rr(x, y, w, h, r); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } }
function check(x, y, s, p, col = COL.soft, lw = 10) {   // a tick drawn stroke by stroke (p 0..1)
  if (p <= 0) return; const a = [x - s * 0.5, y], b = [x - s * 0.12, y + s * 0.38], c = [x + s * 0.55, y - s * 0.42], k = clamp(p * 2), k2 = clamp(p * 2 - 1);
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(lerp(a[0], b[0], k), lerp(a[1], b[1], k));
  if (k2 > 0) ctx.lineTo(lerp(b[0], c[0], k2), lerp(b[1], c[1], k2)); ctx.stroke(); ctx.restore();
}
function ripple(x, y, t, t0, col = COL.soft) {   // a tap: a ring that grows and fades
  const p = seg(t, t0, t0 + 0.45); if (p <= 0 || p >= 1) return;
  ctx.save(); ctx.strokeStyle = col; ctx.globalAlpha = 1 - p; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y, 20 + eo(p) * 90, 0, Math.PI * 2); ctx.stroke();
  ctx.globalAlpha = (1 - p) * 0.9; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 26 * (1 - p * 0.6), 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
// the 45° cut: a purple bar crossing (cx, cy); p 0..1 in, q 0..1 out
function bladeBar(cx, cy, len, th, p, q = 0) {
  if (p <= 0 || q >= 1) return; const d = [Math.SQRT1_2, -Math.SQRT1_2], a = [cx - d[0] * len / 2, cy - d[1] * len / 2], e = [lerp(a[0], cx + d[0] * len / 2, eo(p)), lerp(a[1], cy + d[1] * len / 2, eo(p))];
  ctx.save(); ctx.strokeStyle = COL.pu; ctx.lineCap = 'round'; ctx.lineWidth = th * (1 - q); ctx.beginPath(); ctx.moveTo(lerp(a[0], e[0], eo(q)), lerp(a[1], e[1], eo(q))); ctx.lineTo(e[0], e[1]); ctx.stroke(); ctx.restore();
}
// draw fn() split along a 45° line through (cx, cy); the halves move apart by dist and fade by a
function split45(cx, cy, dist, a, fn) {
  const ang = -Math.PI / 4, nx = Math.cos(ang + Math.PI / 2), ny = Math.sin(ang + Math.PI / 2), R = 3000, dx = Math.cos(ang) * R, dy = Math.sin(ang) * R;
  [1, -1].forEach((s) => { ctx.save(); ctx.translate(s * nx * dist, s * ny * dist); ctx.beginPath(); ctx.moveTo(cx - dx, cy - dy); ctx.lineTo(cx + dx, cy + dy);
    ctx.lineTo(cx + dx + s * nx * R, cy + dy + s * ny * R); ctx.lineTo(cx - dx + s * nx * R, cy - dy + s * ny * R); ctx.closePath(); ctx.clip(); ctx.globalAlpha = a; fn(); ctx.restore(); });
}

// ---------- series furniture ----------
function tagPill(t, s, t0 = 0.25) {   // the series tag at the top: what the reel is for
  const p = eo5(seg(t, t0, t0 + 0.5)); if (p <= 0) return; const sz = 30, w = tw(s, sz, 500) + 74, x = EN ? 80 : W - 80 - w, y = 196, dy = (1 - p) * 30;
  ctx.save(); ctx.globalAlpha = p; card(x, y - dy, w, 58, 29, 'rgba(23,23,30,0.88)', '#2E2D39', 2); ctx.fillStyle = COL.pu;
  if (EN) { ctx.fillRect(x + 20, y + 22 - dy, 14, 14); T(s, x + 50, y + 40 - dy, { sz, wt: 500, col: COL.soft, align: 'left' }); }
  else { ctx.fillRect(x + w - 34, y + 22 - dy, 14, 14); T(s, x + w - 50, y + 40 - dy, { sz, wt: 500, col: COL.soft, align: 'right' }); }
  ctx.restore();
}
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
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.fillStyle = COL.ob; ctx.fillRect(0, 0, W, H);
  const TE = REEL.T_WIPE + 0.65;
  if (t < REEL.T_WIPE + 0.8) { ctx.save(); await REEL.draw(t); ctx.restore(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; if (REEL.tag) tagPill(t, REEL.tag); }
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
  const CH = { A: [220, 261.63, 329.63], F: [174.61, 220, 261.63], C: [196, 261.63, 329.63], G: [196, 246.94, 293.66], E: [164.81, 207.65, 246.94], D: [146.83, 174.61, 220], Am7: [220, 261.63, 329.63, 392] };
  const RT = { A: 55, F: 43.65, C: 65.41, G: 49, E: 41.2, D: 36.71, Am7: 55 };
  const k = {
    A, DUR, osc, noise, CH, RT,
    stab: (t, ch, p = 0.07, dec = 0.4, rev = 0.3) => CH[ch].forEach((f, i) => { for (const dt of [-0.004, 0.004]) osc('sawtooth', f * (1 + dt), f * (1 + dt), t, dec, p, 0.004, (i - 1) * 0.35, 3000, rev); }),
    pad: (t, ch, len, p = 0.03, oct = 0.5) => CH[ch].forEach((f, i) => osc('triangle', f * oct, f * oct, t, len, p, 0.4, (i - 1) * 0.4, 0, 0.4)),
    kick: (t, p = 0.9) => osc('sine', 160, 42, t, 0.34, p),
    hat: (t, p = 0.07, open = false) => noise(t, open ? 0.12 : 0.02, 'highpass', 8000, 0.7, p, 0.001, 0.2),
    clap: (t, p = 0.28) => { for (const d of [0, 0.012]) noise(t + d, 0.012, 'bandpass', 1500, 0.9, p); noise(t + 0.02, 0.15, 'bandpass', 1300, 0.8, p * 0.7, 0.001, 0, 0, 0.5); },
    bass: (t, f, len = 0.2, p = 0.24) => { osc('sawtooth', f, f, t, len, p, 0.004, 0, 650); osc('sine', f, f, t, len + 0.02, p, 0.004); },
    whoosh: (t, d = 0.45, p = 0.35, up = true) => noise(t, d, 'bandpass', up ? 500 : 5000, 1.0, p, d * 0.8, 0, up ? 6000 : 400),
    hit: (t, p = 1, low = 110) => { osc('sine', low, 30, t, 1.1, p); noise(t, 0.4, 'lowpass', 1200, 0.7, p * 0.5); noise(t, 0.03, 'highpass', 4000, 0.7, 0.2); },
    tick: (t, f = 2200, p = 0.05, pan = 0) => osc('sine', f, f, t, 0.03, p, 0.001, pan),
    key: (t, p = 0.14) => { noise(t, 0.018, 'bandpass', 3000 + rnd(t * 100) * 1200, 2, p); osc('sine', 1700, 1700, t, 0.012, 0.015); },
    riser: (t0, t1, p = 0.22) => { noise(t0, t1 - t0, 'bandpass', 400, 0.8, p, (t1 - t0) * 0.95, 0, 6000); osc('sawtooth', 55, 110, t0, t1 - t0, 0.05, (t1 - t0) * 0.8, 0, 900); },
  };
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
  SYMBOL = new Image(); SYMBOL.src = '__SYMBOL__'; await SYMBOL.decode();
  for (const n of REEL.images || []) { const im = new Image(); im.src = `__ASSETS__/${n}`; await im.decode(); IMG[n] = im; }
  if (REEL.init) await REEL.init();
  await window.seek(0); return true;
})(); }
