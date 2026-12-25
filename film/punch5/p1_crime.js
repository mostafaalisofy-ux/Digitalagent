// Punch5 · 1 «مين قتل البيعة؟» (Arabic, true crime). The sale is dead and the ad is the first suspect; the CCTV clears it (a
// hand on a phone: the ad seen, tapped, put in the basket); the sales ECG flatlines when someone switches the ad off after
// two days; the print on the switch is yours. Verdict: an ad needs time to learn who buys; don't judge it on its first two days.
// Footage (Pexels, hands only): a phone on a green screen in a dark room (its screen tracked, our UI laid in), a light switch.
'use strict';
const T_TAMM = wt(40), T_WIPE = T_TAMM + 1.25;
const S2 = 2.22, S3 = 4.86, S4 = 6.8, S5 = 10.05, S6 = 11.78, S7 = 13.0, S8 = 13.9, S9 = 15.62, S10 = 16.78, S10B = 17.92, S11 = 21.36;
const FLASHES = [0.06, 0.93, 1.52, wt(5) - 0.07, 4.42, 9.9, S9 - 0.02];
const OFF0 = 11.86, ON0 = 15.65, ECG0 = S5 - 0.3, BEAT = 0.6, FLAT = 13.12;
let ASPH, BOARD, WALL, UIC, FPC, TAMM, SCAN;

// ---------- props ----------
function chalk(name, x, y, size, p, rot = 0) {   // a chalk outline: one thick pass, two thin broken ones
  if (p <= 0) return; const parts = ICONS[name], s = size / 100;
  for (let pass = 0; pass < 3; pass++) {
    ctx.save(); ctx.translate(x + (rnd(pass * 3.1 + 1) - 0.5) * 6, y + (rnd(pass * 7.7 + 2) - 0.5) * 6); ctx.rotate(rot + (rnd(pass + 5) - 0.5) * 0.012); ctx.scale(s, s);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = (pass === 0 ? 13 : 5) / s; ctx.strokeStyle = `rgba(236,234,240,${pass === 0 ? 0.5 : 0.42})`;
    parts.forEach(([pa, len], i) => { const q = clamp(p * parts.length - i); if (q <= 0) return; ctx.setLineDash(q >= 1 ? (pass ? [26 / s, 5 / s, 12 / s, 4 / s] : []) : [len * q, len + 20]); ctx.stroke(pa); });
    ctx.restore();
  }
}
function tent(x, y, n, t, t0) {   // an evidence marker
  const p = popIn(t, t0, 0.4, 2); if (p <= 0) return;
  at(x, y, p, () => {
    ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.beginPath(); ctx.ellipse(14, 66, 84, 17, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#B9B5C3'; ctx.beginPath(); ctx.moveTo(-52, 60); ctx.lineTo(-36, -48); ctx.lineTo(54, -48); ctx.lineTo(80, 58); ctx.closePath(); ctx.fill();
    ctx.fillStyle = COL.soft; ctx.beginPath(); ctx.moveTo(-72, 66); ctx.lineTo(-46, -56); ctx.lineTo(46, -56); ctx.lineTo(72, 66); ctx.closePath(); ctx.fill();
    T(n, 0, 36, { sz: 82, wt: 700, col: COL.ob, dir: 'ltr' });
  });
}
function tape(cx, cy, rot, t, t0, from, seed) {   // crime-scene tape across the frame
  const p = eo5(seg(t, t0, t0 + 0.5)); if (p <= 0) return;
  ctx.save(); ctx.translate(cx + from * (1 - p) * 1600, cy); ctx.rotate(rot);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 14; ctx.fillStyle = COL.soft; ctx.fillRect(-1200, -48, 2400, 96); ctx.restore();
  ctx.fillStyle = COL.ob; ctx.fillRect(-1200, -48, 2400, 8); ctx.fillRect(-1200, 40, 2400, 8);
  const s = 'مسرح جريمة · ممنوع الاقتراب ·', w = tw(s, 40, 700) + 46;
  for (let x = -1200 + ((seed * 97) % w); x < 1200 + w; x += w) T(s, x, 15, { sz: 40, wt: 700, col: COL.ob });
  ctx.restore();
}
function flashA(t) { let a = 0; for (const f of FLASHES) { const u = t - f; if (u >= 0 && u < 0.32) a = Math.max(a, Math.pow(1 - u / 0.32, 2.4)); } return a; }
function pin(x, y) { circle(x + 3, y + 5, 15, 'rgba(0,0,0,0.45)'); circle(x, y, 15, COL.pu); circle(x - 4, y - 5, 5, 'rgba(245,243,250,0.55)'); }
function string(a, b, p) { if (p <= 0) return; const m = [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + 60]; ctx.save(); ctx.strokeStyle = COL.pu; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(a[0], a[1]);
  const N = 30; for (let i = 1; i <= N * clamp(p); i++) { const u = i / N, x = (1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * m[0] + u * u * b[0], y = (1 - u) * (1 - u) * a[1] + 2 * u * (1 - u) * m[1] + u * u * b[1]; ctx.lineTo(x, y); } ctx.stroke(); ctx.restore(); }
function polaroid(w, h, fn, cap) {   // centred on 0,0; fn draws the photo into (-pw/2.., ..)
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 14; ctx.fillStyle = COL.soft; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.restore();
  const pw = w - 36, ph = h - 110; ctx.save(); ctx.beginPath(); ctx.rect(-pw / 2, -h / 2 + 18, pw, ph); ctx.clip(); ctx.fillStyle = COL.gr; ctx.fillRect(-pw / 2, -h / 2 + 18, pw, ph); ctx.translate(0, -h / 2 + 18 + ph / 2); fn(pw, ph); ctx.restore();
  if (cap) T(cap, 0, h / 2 - 34, { sz: 38, wt: 600, col: COL.ob });
}

// ---------- the ad (the suspect, and what the phone shows) ----------
function adCard(w, h, o = {}) {   // centred on 0,0
  const x = -w / 2, y = -h / 2, u = w / 600, ih = h * 0.5;
  card(x, y, w, h, 30 * u, COL.soft);
  circle(x + w - 62 * u, y + 64 * u, 34 * u, COL.gr); icon('bag', x + w - 62 * u, y + 64 * u, 36 * u, 1, { col: COL.soft, lw: 4.5 * u });
  T('متجرك', x + w - 112 * u, y + 58 * u, { sz: 34 * u, wt: 700, col: COL.ob, align: 'right' });
  T('ممول', x + w - 112 * u, y + 96 * u, { sz: 25 * u, wt: 500, col: '#6E6B78', align: 'right' });
  card(x + 26 * u, y + 128 * u, w - 52 * u, ih, 20 * u, COL.gr); icon('bag', 0, y + 128 * u + ih / 2 + 8 * u, 200 * u, 1, { col: COL.soft, lw: 9 * u });
  T('وصلت التشكيلة الجديدة', x + w - 34 * u, y + 128 * u + ih + 70 * u, { sz: 40 * u, wt: 700, col: COL.ob, align: 'right' });
  const by = y + h - 116 * u; card(x + 26 * u, by, w - 52 * u, 90 * u, 45 * u, o.cta || COL.pu); T('تسوّق الآن', 0, by + 59 * u, { sz: 38 * u, wt: 700, col: COL.soft });
}
// the phone's screen (600 x 920): a feed that stops on the ad; the tap; the product page; added to the basket
const UW = 600, UH = 920, ADTOP = 1140;
function post(y, seed) {
  card(20, y, UW - 40, 500, 26, '#FFFFFF'); circle(UW - 70, y + 60, 30, '#D9D6E0');
  bar(UW - 330, y + 42, 220, 18, '#D9D6E0'); bar(UW - 260, y + 74, 150, 14, '#E6E3EB');
  card(40, y + 112, UW - 80, 300, 18, ['#CFCBD8', '#C4C0CF', '#D6D2DE'][seed % 3]); bar(UW - 300, y + 438, 240, 16, '#DDDAE3');
}
function phoneUI(t) {
  const g = UIC.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0);
  withCtx(g, () => {
    ctx.fillStyle = '#EEECF2'; ctx.fillRect(0, 0, UW, UH);
    const Y = lerp(0, ADTOP - 110, eo(seg(t, S4 - 0.2, 7.12))), pp = eio(seg(t, wt(12) + 0.13, wt(12) + 0.42));
    ctx.save(); ctx.translate(pp * UW, -Y);
    post(110, 0); post(630, 1); ctx.save(); ctx.translate(UW / 2, ADTOP + 370); adCard(UW - 40, 740); ctx.restore(); post(ADTOP + 770, 2);
    ripple(UW / 2, ADTOP + 370 + 370 - 63, t, wt(12) - 0.03, COL.ob, 16, 90);
    ctx.restore();
    if (pp > 0) { ctx.save(); ctx.translate((pp - 1) * UW, 0); productPage(t); ctx.restore(); }
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, UW, 92); ctx.fillStyle = '#DEDBE4'; ctx.fillRect(0, 92, UW, 2);
    if (pp < 0.5) T('الرئيسية', UW - 34, 60, { sz: 34, wt: 700, col: COL.ob, align: 'right' });
    else { T('متجرك', UW - 34, 60, { sz: 34, wt: 700, col: COL.ob, align: 'right' }); icon('cart', 62, 48, 46, 1, { col: COL.ob, lw: 5 });
      const b = popIn(t, wt(13) + 0.08, 0.4, 2.6); if (b > 0) at(86, 26, b, () => { circle(0, 0, 19, COL.pu); T('1', 0, 9, { sz: 26, wt: 700, dir: 'ltr' }); }); }
  });
}
function productPage(t) {
  ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, UW, UH);
  card(28, 112, UW - 56, 430, 22, COL.gr); icon('bag', UW / 2, 330, 250, 1, { col: COL.soft, lw: 11 });
  T('حقيبة جلد يومية', UW - 34, 612, { sz: 42, wt: 700, col: COL.ob, align: 'right' }); T('متجرك', UW - 34, 656, { sz: 28, wt: 500, col: '#6E6B78', align: 'right' });
  [[UW - 60, '#17171E'], [UW - 130, '#96939F'], [UW - 200, '#C9B79C']].forEach(([x, c], i) => { circle(x, 718, 24, c, i ? null : COL.pu, 5); });
  const done = seg(t, wt(13) + 0.05, wt(13) + 0.2) > 0;
  card(28, 790, UW - 56, 96, 48, done ? COL.pu : COL.ob);
  if (done) { check(UW / 2 + 150, 838, 34, eo(seg(t, wt(13) + 0.05, wt(13) + 0.35)), COL.soft, 7); T('أُضيفت للسلة', UW / 2 - 20, 852, { sz: 38, wt: 700 }); }
  else T('أضف للسلة', UW / 2, 852, { sz: 38, wt: 700 });
  ripple(UW / 2, 838, t, wt(13) - 0.03, COL.soft, 16, 90);
}

// ---------- surveillance ----------
function cctvOverlay(t, cam, day, clock, o = {}) {
  ctx.save(); ctx.globalCompositeOperation = 'saturation'; ctx.globalAlpha = o.sat ?? 0.85; ctx.fillStyle = '#808080'; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.drawImage(SCAN, 0, (Math.floor(t * 60) % 4) - 4); grain(t, 0.16); vignette(0.5);
  const sh = (s, x, y, o2) => { T(s, x + 2, y + 3, { ...o2, col: 'rgba(0,0,0,0.6)' }); T(s, x, y, o2); };
  sh(cam, W - 64, 118, { sz: 40, wt: 600, align: 'right' });
  if (Math.floor(t * 2) % 2 === 0) circle(82, 104, 15, COL.pu);
  sh('تسجيل', 112, 118, { sz: 40, wt: 600, align: 'left' });
  sh(`${day} · ${clock}`, W - 64, 178, { sz: 34, wt: 500, align: 'right' });
}
const clockAt = (t, t0, h, m, s0) => { const s = s0 + Math.floor(t - t0); return `${h}:${String(m + Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
function qcenter(id, k, r = 6) { let x = 0, y = 0, n = 0; for (let j = k - r; j <= k + r; j++) { const q = quadOf(id, j); if (!q) continue; x += (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4; y += (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4; n++; } return [x / n, y / n]; }
function brackets(Q, p, pad = 26) {
  if (p <= 0) return; const xs = Q.map((q) => q[0]), ys = Q.map((q) => q[1]), x0 = Math.min(...xs) - pad, x1 = Math.max(...xs) + pad, y0 = Math.min(...ys) - pad, y1 = Math.max(...ys) + pad;
  const k = lerp(1.25, 1, eo5(p)), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, L = 70;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k); ctx.translate(-cx, -cy); ctx.globalAlpha *= clamp(p * 3); ctx.strokeStyle = COL.pu; ctx.lineWidth = 8; ctx.lineCap = 'square';
  for (const [x, y, sx, sy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x1, y1, -1, -1], [x0, y1, 1, -1]]) { ctx.beginPath(); ctx.moveTo(x + sx * L, y); ctx.lineTo(x, y); ctx.lineTo(x, y + sy * L); ctx.stroke(); }
  ctx.restore();
}
function chip(verb, clock, x, y, t, t0) {   // an evidence note: the verb and when (right-aligned, reads right to left)
  const p = eo5(seg(t, t0, t0 + 0.35)); if (p <= 0) return; const w = tw(verb, 46, 700) + tw(clock, 32, 500) + 92;
  ctx.save(); ctx.globalAlpha *= p; ctx.translate((1 - p) * 60, 0); card(x - w, y - 40, w, 80, 14, 'rgba(9,9,13,0.92)'); ctx.fillStyle = COL.pu; ctx.fillRect(x - 10, y - 40, 10, 80);
  T(verb, x - 34, y + 16, { sz: 46, wt: 700, align: 'right' }); T(clock, x - w + 28, y + 12, { sz: 32, wt: 500, col: COL.mu, align: 'left', dir: 'ltr' }); ctx.restore();
}
async function cctv(t) {
  const lt = t - S4 + 0.2, k = fno(lt), e1 = eox(seg(t, wt(11) - 0.16, wt(11) + 0.24)), e2 = eox(seg(t, wt(12) - 0.16, wt(12) + 0.24)), c = qcenter('cctv', k);
  const s = lerp(lerp(0.5625, 1.22, e1), 1.8, e2), cx = lerp(960, c[0], Math.max(e1, e2)), cy = lerp(540, clamp(c[1] + 40, 1920 / s / 2, 1080 - 1920 / s / 2), e2);
  const v = await view('cctv', lt, { s, cx, cy: e2 > 0 ? cy : 540, x: 540, y: 960 }), Q = quadOf('cctv', v.k).map(v.map);
  phoneUI(t); drawInQuad(UIC, Q, 8, 12);
  cctvOverlay(t, 'كاميرا 02', 'اليوم 1', clockAt(t, S4, 21, 14, 2));
  brackets(Q, seg(t, wt(11) - 0.05, wt(11) + 0.3));
  const P = inQuad(Q, 0.5, (ADTOP - (ADTOP - 110) + 740 - 63) / UH); ripple(P[0], P[1], t, wt(12) - 0.03, COL.pu, 30, 170);
  const P2 = inQuad(Q, 0.5, 838 / UH); if (t > wt(12) + 0.4) ripple(P2[0], P2[1], t, wt(13) - 0.03, COL.pu, 30, 170);
  chip('شافوه', '21:14:03', 1010, 1640, t, wt(11) - 0.02); chip('ضغطوا', '21:14:04', 1010, 1734, t, wt(12) - 0.02); chip('حطّوا في السلة', '21:14:05', 1010, 1828, t, wt(13) - 0.02);
  return Q;
}

// ---------- the sales monitor ----------
function ecgY(ph) {
  if (ph < 0.12) return -20 * Math.sin((ph / 0.12) * Math.PI); if (ph < 0.18) return 0; if (ph < 0.2) return 24 * seg(ph, 0.18, 0.2);
  if (ph < 0.23) return lerp(24, -200, seg(ph, 0.2, 0.23)); if (ph < 0.26) return lerp(-200, 50, seg(ph, 0.23, 0.26)); if (ph < 0.29) return lerp(50, 0, seg(ph, 0.26, 0.29));
  if (ph < 0.5) return 0; if (ph < 0.68) return -44 * Math.sin(seg(ph, 0.5, 0.68) * Math.PI); return 0;
}
function monitor(t, day) {
  const x0 = 70, y0 = 700, w = 940, h = 640, X0 = x0 + 34, WT = w - 68, V = 560, base = y0 + 400, flat = t > FLAT;
  card(x0, y0, w, h, 34, '#0D0D12', COL.g3, 3);
  ctx.save(); ctx.strokeStyle = '#1A1A22'; ctx.lineWidth = 2; ctx.beginPath(); for (let x = x0 + 47; x < x0 + w; x += 47) { ctx.moveTo(x, y0 + 110); ctx.lineTo(x, y0 + h - 30); } for (let y = y0 + 110; y < y0 + h - 20; y += 47) { ctx.moveTo(x0 + 20, y); ctx.lineTo(x0 + w - 20, y); } ctx.stroke(); ctx.restore();
  T('المبيعات', x0 + w - 40, y0 + 74, { sz: 46, wt: 700, align: 'right' }); T(day, x0 + 40, y0 + 74, { sz: 40, wt: 500, col: COL.mu, align: 'left' });
  if (flat && Math.floor(t * 3) % 2 === 0) T('توقّفت', x0 + w / 2, y0 + 74, { sz: 40, wt: 700, col: COL.pi });
  const hx = (((t - ECG0) * V) % WT + WT) % WT;
  ctx.save(); ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  let prev = null;
  for (let x = 0; x <= WT; x += 3) {
    const back = (((hx - x) % WT) + WT) % WT; if (back < 26 && back > 0.5) { prev = null; continue; }
    const ts = t - back / V; if (ts < ECG0) { prev = null; continue; }
    const y = base + (ts > FLAT ? 0 : ecgY(((ts - ECG0) / BEAT) % 1)), a = clamp(1 - back / WT) * (flat && ts > FLAT ? 1 : 1);
    if (prev) { ctx.strokeStyle = ts > FLAT ? `rgba(150,147,159,${a})` : `rgba(245,243,250,${a})`; ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(X0 + x, y); ctx.stroke(); }
    prev = [X0 + x, y];
  }
  ctx.restore();
  // each beat is a sale: a purple dot on the spike, a basket rising from it
  for (let n = 0; ; n++) {
    const tb = ECG0 + BEAT * (n + 0.215); if (tb > t || tb > FLAT) break; const age = t - tb; if (age > 1.3) continue;
    const bx = X0 + ((((tb - ECG0) * V) % WT) + WT) % WT, by = base - 200;
    circle(bx, by, 12 * (1 - seg(age, 0.8, 1.3)), COL.pu); icon('cart', bx, by - 56 - age * 34, 50, 1, { col: COL.soft, lw: 6, a: 1 - seg(age, 0.5, 1.1) });
  }
}

// ---------- the print ----------
function makeFP() {
  const c = makeCanvas(440, 560), g = c.getContext('2d'); g.translate(220, 290); g.strokeStyle = '#F5F3FA'; g.lineCap = 'round';
  for (let i = 0; i < 25; i++) { const r = 12 + i * 8.6; g.lineWidth = 4.4; g.beginPath();
    for (let a = 0; a <= Math.PI * 2 + 0.02; a += 0.025) { const n = Math.sin(a * 3 + i * 0.7) * 2.6 + Math.sin(a * 7 + i * 1.3) * 1.4, rr = r + n, x = Math.cos(a) * rr * 0.8, y = Math.sin(a) * rr - Math.max(0, -Math.sin(a)) * i * 1.4; a === 0 ? g.moveTo(x, y) : g.lineTo(x, y); }
    g.stroke(); }
  g.globalCompositeOperation = 'destination-out'; const r = seeded(4); for (let i = 0; i < 170; i++) { g.beginPath(); g.arc((r() - 0.5) * 400, (r() - 0.5) * 500, 2 + r() * 5, 0, Math.PI * 2); g.fill(); }
  g.globalCompositeOperation = 'destination-in'; const gr = g.createRadialGradient(0, 0, 140, 0, 0, 250); gr.addColorStop(0, '#000'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(-220, -290, 440, 560);
  return c;
}

// ---------- the verdict: seven days of sales ----------
const DAYS = 7, CH = { x0: 110, x1: 970, y0: 820, y1: 1430 };
const dx = (d) => lerp(CH.x0 + 40, CH.x1 - 20, d / DAYS);
const SALES = Array.from({ length: DAYS * 6 + 1 }, (_, i) => { const d = i / 6; return d < 2.6 ? 0.2 + (rnd(i * 3.3) - 0.5) * 0.22 : lerp(0.3, 0.78, eo(seg(d, 2.6, 4.6))) + (rnd(i * 5.1) - 0.5) * 0.12; });
function chart(t) {
  const P = eo(seg(t, S10B + 0.15, 19.5));
  ctx.fillStyle = COL.g2; ctx.fillRect(dx(0), CH.y0, dx(3) - dx(0), CH.y1 - CH.y0);
  pill('مرحلة التعلّم', dx(1.5), CH.y0 + 56, t, S10B + 0.3, { align: 'center', fill: COL.pu, stroke: COL.pu, sz: 34 });
  ctx.fillStyle = COL.g4; ctx.fillRect(CH.x0, CH.y1, CH.x1 - CH.x0, 4);
  for (let d = 1; d <= DAYS; d++) { const x = dx(d - 0.5); T(String(d), x, CH.y1 + 64, { sz: 40, wt: 600, col: COL.mu, dir: 'ltr' }); }
  T('الأيام', CH.x1, CH.y1 + 128, { sz: 34, wt: 500, col: COL.mu, align: 'right' });
  const pts = SALES.map((v, i) => [dx(i / 6), CH.y1 - 30 - v * (CH.y1 - CH.y0 - 150)]);
  path(pts, P, COL.soft, 8);
  for (let d = 3; d < DAYS; d++) { const i = d * 6 + 3, tp = S10B + 0.15 + (i / (pts.length - 1)) * 1.4; const p = popIn(t, tp, 0.35, 2.4); if (p > 0) at(pts[i][0], pts[i][1], p, () => circle(0, 0, 14, COL.pu)); }
  const m = seg(t, 18.55, 18.9); if (m > 0) { ctx.save(); ctx.globalAlpha *= m; ctx.setLineDash([14, 12]); ctx.strokeStyle = COL.soft; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(dx(2), CH.y0 + 110); ctx.lineTo(dx(2), CH.y1); ctx.stroke(); ctx.restore();
    T('هنا طفّيته', dx(2) + 18, CH.y0 + 150, { sz: 36, wt: 700, align: 'left', a: m }); }
}
function stamp(t, t0) {
  const p = seg(t, t0, t0 + 0.18); if (p <= 0) return; const k = lerp(1.9, 1, eo(p));
  ctx.save(); ctx.translate(560, 1150); ctx.rotate(-0.14); ctx.scale(k, k); ctx.globalAlpha *= clamp(p * 3) * 0.95;
  ctx.strokeStyle = COL.soft; ctx.lineWidth = 10; ctx.strokeRect(-330, -110, 660, 220); ctx.lineWidth = 4; ctx.strokeRect(-306, -86, 612, 172);
  T('القضية مُغلقة', 0, 30, { sz: 96, wt: 700 });
  ctx.globalCompositeOperation = 'destination-out'; const r = seeded(9); for (let i = 0; i < 260; i++) { ctx.beginPath(); ctx.arc((r() - 0.5) * 680, (r() - 0.5) * 230, 1 + r() * 4, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
}

// ---------- scenes ----------
async function sceneCrime(t) {
  const hits = slam('مين قتل البيعة؟', 540, 0, -1, 0, { at: [wt(0) - 0.05, wt(1) - 0.05, wt(2) - 0.05] }), [sx, sy] = shake(t, hits, 14);
  await world({ x: 540 - sx, y: 960 - sy, z: lerp(1.14, 1.0, eo(seg(t, 0, S2))), r: lerp(-0.06, 0.02, seg(t, 0, S2)) }, async () => {
    ctx.drawImage(ASPH, -260, -260);
    chalk('cart', 560, 1130, 760, eo(seg(t, 0.05, 1.0)), -0.1);
    tent(250, 1560, '1', t, 0.45); tent(880, 760, '2', t, 0.6); tent(830, 1590, '3', t, 0.75);
  });
  tape(540, 560, -0.2, t, 0.12, -1, 1); tape(540, 1760, 0.16, t, 0.3, 1, 2);
  scrim(0, 520, 0.6);
  slam('مين قتل البيعة؟', 540, 330, t, 0, { sz: 150, at: [wt(0) - 0.05, wt(1) - 0.05, wt(2) - 0.05], hi: [2] });
}
async function sceneLineup(t) {
  const turn = eio(seg(t, 4.3, 4.52)), z = lerp(1.0, 1.07, eo(seg(t, S2, S3)));
  await world({ x: 540, y: 960, z }, async () => {
    ctx.drawImage(WALL, 0, 0);
    for (let i = 0; i <= 13; i++) { const y = 200 + i * 100, cm = 210 - i * 10; ctx.fillStyle = i % 5 === 0 ? 'rgba(245,243,250,0.42)' : 'rgba(245,243,250,0.2)'; ctx.fillRect(60, y, W - 120, i % 5 === 0 ? 5 : 3);
      T(String(cm), 40, y + 12, { sz: 30, wt: 500, col: COL.mu, align: 'left', dir: 'ltr' }); T(String(cm), W - 40, y + 12, { sz: 30, wt: 500, col: COL.mu, align: 'right', dir: 'ltr' }); }
    const sw = Math.sin((t - S2) * 2.2) * 0.012;
    atXY(540, 980, lerp(1, 0.06, turn), 1, () => { ctx.rotate(sw); ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 20; adCard(540, 720); ctx.restore(); });
    atXY(540, 1480, lerp(1, 0.08, turn), 1, () => {
      card(-330, -120, 660, 250, 12, '#0B0B0F', COL.g4, 3); T('المتهم الأول', 0, -40, { sz: 60, wt: 600, col: COL.mu });
      const p = back(seg(t, wt(5) - 0.05, wt(5) + 0.25), 1.6); if (p > 0) at(0, 76, p, () => T('الإعلان', 0, 0, { sz: 110, wt: 700 }));
    });
  });
}
async function sceneBoard(t) {
  const zi = eix(seg(t, 6.2, S4)), MON = [540, 1260], z = lerp(1, W / 760, zi);
  await world({ x: lerp(540, MON[0], zi), y: lerp(980, MON[1] - 46, zi), z }, async () => {
    ctx.drawImage(BOARD, -40, -40);
    at(300, 760, 1, () => polaroid(380, 470, (pw, ph) => { ctx.drawImage(WALL, 300, 600, 400, 500, -pw / 2, -ph / 2, pw, ph); at(0, 10, 0.4, () => adCard(540, 720)); }, 'المتهم؟'), -0.08);
    pin(300, 545);
    const sp = popIn(t, S3 + 0.25, 0.4, 1.6); if (sp > 0) at(800, 700, sp, () => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 10; ctx.fillStyle = COL.soft; ctx.fillRect(-150, -130, 300, 260); ctx.restore(); T('الدافع؟', 0, -20, { sz: 56, wt: 700, col: COL.ob }); T('لا يوجد', 0, 60, { sz: 44, wt: 500, col: '#6E6B78' }); }, 0.07);
    const mp = eo5(seg(t, S3 + 0.35, S3 + 0.9)); ctx.save(); ctx.translate(0, (1 - mp) * 900);
    card(MON[0] - 420, MON[1] - 300, 840, 600, 30, '#0B0B0F', COL.g4, 4);
    ctx.save(); rr(MON[0] - 380, MON[1] - 260, 760, 428, 6); ctx.clip(); ctx.fillStyle = '#000'; ctx.fillRect(MON[0] - 380, MON[1] - 260, 760, 428);
    const im = await frameImg('cctv', 1), ms = 760 / 1920, Q = quadOf('cctv', 1).map((q) => [MON[0] - 380 + q[0] * ms, MON[1] - 260 + q[1] * ms]);
    ctx.filter = 'grayscale(1) contrast(1.1)'; ctx.drawImage(im, MON[0] - 380, MON[1] - 260, 760, 428); phoneUI(t); drawInQuad(UIC, Q, 4, 6); ctx.filter = 'none';
    if (Math.floor(t * 2) % 2 === 0) circle(MON[0] - 345, MON[1] - 225, 10, COL.pu); ctx.restore();
    T('كاميرا 02', MON[0] + 370, MON[1] + 230, { sz: 34, wt: 600, col: COL.mu, align: 'right' }); pin(MON[0], MON[1] - 300);
    ctx.restore();
    string([300, 545], [MON[0], MON[1] - 300 + (1 - mp) * 900], seg(t, S3 + 0.7, S3 + 1.2));
  });
  if (zi < 0.6) { scrim(0, 560, 0.5); kline('بس الأدلة تقول غير:', 540, 360, t, 0, { sz: 88, at: cueAt(6, 4), t1: 6.12 }); }
}
async function sceneSwitch(t, id, t0, dark0, dark1, tc, cam, day, clock) {
  const lt = Math.max(0, t - t0); await full(id, lt);
  const d = lerp(dark0, dark1, eo(seg(t, tc, tc + 0.1))); ctx.fillStyle = `rgba(6,6,10,${d})`; ctx.fillRect(0, 0, W, H);
  cctvOverlay(t, cam, day, clock, { sat: 0.6 });
}
async function scenePrint(t) {
  const z = lerp(1.25, 2.0, eo(seg(t, S8, S8 + 0.6))), FX = 690, FY = 800;
  ctx.save(); ctx.translate(540, 900); ctx.scale(z, z); ctx.translate(-FX, -FY); await clip('sw_off', 0, 0, 0, W, H, { k: 60 }); ctx.restore();
  ctx.fillStyle = 'rgba(6,6,10,0.62)'; ctx.fillRect(0, 0, W, H);
  const rev = eo(seg(t, wt(24) - 0.1, wt(25) + 0.5));
  if (rev > 0) { ctx.save(); ctx.beginPath(); ctx.arc(540, 900, 40 + rev * 360, 0, Math.PI * 2); ctx.clip(); ctx.globalAlpha = 0.85; ctx.drawImage(FPC, 540 - 220 * 1.05, 900 - 290 * 1.05, 440 * 1.05, 560 * 1.05); ctx.restore(); }
  const sc = seg(t, 14.55, 15.45); if (sc > 0 && sc < 1) { const y = lerp(600, 1210, eio(sc)); ctx.fillStyle = 'rgba(108,53,255,0.18)'; ctx.fillRect(250, y - 70, 580, 70); ctx.fillStyle = COL.pu; ctx.fillRect(230, y - 4, 620, 8); }
  const pp = eo5(seg(t, 14.45, 14.8)); if (pp > 0) { ctx.save(); ctx.globalAlpha *= pp; card(160, 1380, 760, 190, 24, 'rgba(9,9,13,0.92)', COL.g4, 3);
    T('مطابقة البصمة…', 880, 1452, { sz: 46, wt: 700, align: 'right' }); bar(200, 1500, 680, 22, COL.g3); bar(200, 1500, 680 * eio(seg(t, 14.55, S9 - 0.08)), 22, COL.pu); ctx.restore(); }
  grain(t, 0.12); vignette(0.6);
  scrim(0, 560, 0.55); kline('ومين طفّاه؟', 540, 360, t, 0, { sz: 110, at: cueAt(24, 2) });
}
async function sceneYou(t) {
  ctx.fillStyle = COL.ob; ctx.fillRect(0, 0, W, H);
  const hits = slam('إنت.', 540, 0, -1, 0, { at: [wt(26) - 0.05] }), [sx, sy] = shake(t, hits, 22, 0.4);
  ctx.save(); ctx.translate(sx, sy);
  const p = popIn(t, S9 + 0.02, 0.4, 1.8); if (p > 0) at(540, 560, p, () => { card(-150, -150, 300, 300, 40, COL.gr, COL.g4, 3); ctx.drawImage(FPC, -110, -140, 220, 280); circle(118, 118, 44, COL.pu); check(118, 120, 44, 1, COL.soft, 9); });
  T('تطابق', 540, 800, { sz: 44, wt: 600, col: COL.mu, a: clamp(p) });
  slam('إنت.', 540, 1130, t, 0, { sz: 330, at: [wt(26) - 0.05] });
  const q = eo5(seg(t, wt(26) + 0.35, wt(26) + 0.75)); if (q > 0) { ctx.fillStyle = COL.pu; ctx.fillRect(540 - 210 * q, 1210, 420 * q, 14); T('صاحب الحملة', 540, 1330, { sz: 52, wt: 600, col: COL.mu, a: q }); }
  ctx.restore();
}
async function sceneVerdict(t) {
  ctx.fillStyle = COL.ob; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalAlpha = 0.5; for (let y = 0; y < H; y += 90) { ctx.fillStyle = '#121218'; ctx.fillRect(0, y, W, 2); } ctx.restore();
  card(70, 700, 940, 900, 34, '#0D0D12', COL.g3, 3);
  chart(t); stamp(t, 20.88);
}

const CAPS = [   // caption blocks over the switch, the monitor and the verdict
  { t0: S6, t1: S8 - 0.12, L: [{ s: 'لين أحد طفّاه', i: 19 }, { s: 'بعد يومين.', i: 22, hi: [1] }] },
  { t0: S10, t1: 19.42, L: [{ s: 'الإعلان يحتاج وقت يتعلّم', i: 27 }, { s: 'مين يشتري…', i: 31, hi: [1] }] },
  { t0: 19.42, t1: S11 - 0.1, L: [{ s: 'لا تحكم عليه', i: 33 }, { s: 'من أول يومين.', i: 36, hi: [2] }] },
];

const REEL = {
  DUR: T_WIPE + 3.8, T_TAMM, T_WIPE, COVER: 2.0, images: ['tamm-cut.webp'],
  music: [{ f: 'm605', ss: 0, at: 0, dur: 14.75, fi: 0.05, fo: 1.0, db: -9 }, { f: 'm605', ss: 30, at: 16.85, dur: 4.6, fi: 0.5, fo: 0.9, db: -10 }],
  sfx: [['s432', 0.0, -16, { dur: 2.3, fo: 0.7 }], ['s1430', 0.06, -8], ['s1133', 0.93, -8], ['s1430', 1.52, -9], ['s1430', wt(5) - 0.07, -7], ['s1133', 4.42, -8],
    ['s1530', S3 + 0.3, -11], ['s1430', 9.9, -8], ['s2579', 12.3, -3], ['s1133', S9 - 0.02, -7], ['s2585', 17.02, -5]],
  init() {
    ASPH = makePaper(W + 520, H + 520, '#131318', { fibres: 0, flecks: 70000, fleckCol: 'rgba(245,243,250,0.07)', seed: 5 });
    BOARD = makePaper(W + 80, H + 80, '#1A1920', { fibres: 3000, flecks: 30000, fibreCol: 'rgba(245,243,250,0.03)', fleckCol: 'rgba(0,0,0,0.25)', seed: 11 });
    WALL = makePaper(W, H, '#1C1B23', { fibres: 1500, flecks: 12000, fibreCol: 'rgba(245,243,250,0.025)', fleckCol: 'rgba(245,243,250,0.04)', seed: 3 });
    UIC = makeCanvas(UW, UH); FPC = makeFP(); TAMM = IMG['tamm-cut.webp'];
    SCAN = makeCanvas(W, H + 8); const g = SCAN.getContext('2d'); g.fillStyle = 'rgba(0,0,0,0.16)'; for (let y = 0; y < H + 8; y += 4) g.fillRect(0, y, W, 2);
  },
  async draw(t) {
    if (t < S2) await sceneCrime(t);
    else if (t < S3) await sceneLineup(t);
    else if (t < S4) await sceneBoard(t);
    else if (t < S5) await cctv(t);
    else if (t < S6) { ctx.fillStyle = COL.ob; ctx.fillRect(0, 0, W, H); monitor(t, 'اليوم 1'); scrim(0, 560, 0.4); kline('يعني كان شغّال…', 540, 380, t, 0, { sz: 96, at: cueAt(16, 3) }); grain(t, 0.08); }
    else if (t < S7) await sceneSwitch(t, 'sw_off', OFF0, 0.12, 0.62, wt(21) + 0.02, 'كاميرا 04', 'اليوم 2', clockAt(t, S6, '09', 12, 40));
    else if (t < S8) { ctx.fillStyle = COL.ob; ctx.fillRect(0, 0, W, H); monitor(t, 'اليوم 2'); grain(t, 0.08); }
    else if (t < S9) await scenePrint(t);
    else if (t < S10) await sceneYou(t);
    else if (t < S10B) await sceneSwitch(t, 'sw_on', ON0, 0.68, 0.04, 17.02, 'كاميرا 04', 'اليوم 3', clockAt(t, S10, '08', 30, 12));
    else if (t < S11) await sceneVerdict(t);
    else {
      ctx.fillStyle = COL.ob; ctx.fillRect(0, 0, W, H);
      kline('قول.', 540, 700, t, 0, { sz: 200, at: [wt(39) - 0.06] }); stampTamm(t, T_TAMM - 0.04, 540, 1010, 'تمّ.', 230);
      const p = popIn(t, T_TAMM + 0.12, 0.5, 1.6); if (p > 0) at(540, 1560, p * 0.5, () => ctx.drawImage(TAMM, -TAMM.width / 2, -TAMM.height / 2));
    }
    for (const C of CAPS) if (t >= C.t0 && t < C.t1) { scrim(0, 640, 0.6); caps(C.L, t, C.t1 - 0.25, { y: 340, sz: 92, lh: 116 }); }
    const f = flashA(t); if (f > 0) { ctx.fillStyle = `rgba(245,243,250,${f * 0.92})`; ctx.fillRect(0, 0, W, H); }
  },
  score(k) {
    const { A, osc, noise, hit, thud, whoosh, swish, pop, chime, riser } = k;
    const tone = (f, t0, t1, p) => { const o = A.createOscillator(), g = A.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(p, t0 + 0.01); g.gain.setValueAtTime(p, t1 - 0.05); g.gain.linearRampToValueAtTime(0, t1); o.connect(g).connect(A.destination); o.start(t0); o.stop(t1 + 0.02); };
    hit(wt(2) - 0.05, 0.7); [S2, S3, S5, S6, S8, S10B].forEach((t) => thud(t, 0.5));
    whoosh(S2 - 0.25, 0.3, 0.3); riser(6.0, S4, 0.16); whoosh(S4 - 0.2, 0.35, 0.3); whoosh(S5 - 0.12, 0.25, 0.2, false);
    for (const t0 of [wt(11) - 0.16, wt(12) - 0.16]) { osc('square', 1400, 2300, t0, 0.07, 0.02); osc('square', 2300, 1700, t0 + 0.08, 0.07, 0.016); noise(t0, 0.2, 'bandpass', 3000, 2, 0.05, 0.01, 0, 9000); }
    noise(S4, 0.5, 'bandpass', 2500, 0.6, 0.03, 0.05, 0, 3000);
    pop(wt(12) - 0.03, 900, 0.1); pop(wt(13) - 0.03, 900, 0.1); chime(wt(13) + 0.08, 1318.5, 0.03);
    for (let n = 0; ; n++) { const tb = ECG0 + BEAT * (n + 0.215); if (tb > FLAT) break; if ((tb > S5 && tb < S6) || (tb > S7 && tb < FLAT)) tone(980, tb, tb + 0.11, 0.06); }
    tone(980, FLAT + 0.02, S8 - 0.05, 0.05);
    for (const t of [14.05, 14.62, 15.12, 15.5]) { thud(t, 0.42); thud(t + 0.18, 0.28); }
    hit(wt(26) - 0.05, 1); noise(wt(26) - 0.05, 0.5, 'lowpass', 900, 0.7, 0.3);
    for (let d = 3; d < DAYS; d++) pop(S10B + 0.15 + ((d * 6 + 3) / (DAYS * 6)) * 1.4, 700 + d * 60, 0.07);
    thud(20.88, 0.9); noise(20.88, 0.06, 'bandpass', 1800, 0.9, 0.3);
    k.close(T_TAMM, T_WIPE, S11);
  },
};
