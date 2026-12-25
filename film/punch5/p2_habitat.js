// Punch5 · 2 "Natural habitat" (English, wildlife documentary). Whispered, from the bushes: the customer in its natural
// habitat, a thumb scrolling a feed. Ad after ad goes past (they grow wings and fly off); bright colours, even the word
// "sale", ignored. Then an ad names its exact problem (the battery has been at 9% all along) and the thumb stops: freeze.
// It never stops for you; it stops for itself.
// Footage (Pexels, hands only): a phone on a green screen at a café table; prep.py tracks the screen and keys it, so our
// feed sits under the real thumb, and each swipe of the feed follows a stroke of the thumb in the shot.
'use strict';
const T_TAMM = wt(53), T_WIPE = T_TAMM + 1.25;
const C1 = 10.25, C2 = 15.54, FRZ = wt(41), CL = 23.95;   // cuts: the close-up (mirrored), the medium shot, the freeze, the close
let UIC, COMP, TAMM, TIP;
const lin = (x) => x;
// reel time -> time in the footage, per shot (strokes of the thumb land on the words: "Ad… after ad… after ad", "Ignored.")
const KW = [[0, 0], [1.40, 0], [6.82, 5.0], [7.90, 7.0], [9.10, 8.4], [C1, 7.7]];
const KC = [[C1, 1.15], [10.70, 1.57], [11.56, 2.37], [12.20, 3.27], [12.70, 4.0], [13.48, 5.13], [14.64, 6.13], [C2, 7.03]];
const KM = [[C2, 1.41], [16.50, 2.37], [17.40, 3.27], [18.40, 3.90], [FRZ, 3.97]];
// the feed: one item per swipe; [shot start, first item, [[swipe start, end], ...]]
const SCROLL = [[0, 0, [[2.38, 3.10], [3.97, 4.94], [5.74, 6.89], [7.43, 7.93], [8.41, 9.10], [9.40, 9.66]]],
  [C1, 6, [[10.02, 10.70], [11.56, 12.20], [12.70, 13.48], [14.64, C2]]],
  [C2, 10, [[16.50, 17.40]]]];
const scrollAt = (t) => { let S = SCROLL[0]; for (const s of SCROLL) if (t >= s[0]) S = s; return S[1] + S[2].reduce((a, [p, q]) => a + eio(seg(t, p, q)), 0); };
const ITEMS = [['post', 'coffee'], ['post', 'hills'], ['post', 'plant'], ['ad', 0], ['ad', 1], ['ad', 2], ['post', 'city'], ['loud'], ['post', 'cup'],
  ['sale'], ['post', 'dunes'], ['problem']];
const ADS = [['bag', 'New season drop', 'Shop now'], ['cart', 'Free delivery today', 'Order now'], ['play', 'Get the app', 'Install']];

// ---------- the phone's screen: a feed (540 x 1260) ----------
const UW = 540, UH = 1260, TOP = 140, IH = UH - TOP;
const fit = (s, sz, w, wt = 700) => Math.min(sz, (sz * w) / tw(s, sz, wt));
function illus(kind) {
  const bg = { coffee: COL.g3, hills: COL.g2, plant: '#E4E1EA', city: '#1C1B23', cup: COL.g4, dunes: '#2A2934' }[kind]; ctx.fillStyle = bg; ctx.fillRect(0, 0, UW, IH);
  if (kind === 'coffee' || kind === 'cup') {
    const y = kind === 'cup' ? 470 : 520; ctx.fillStyle = 'rgba(9,9,13,0.25)'; ctx.beginPath(); ctx.ellipse(UW / 2, y + 120, 210, 46, 0, 0, Math.PI * 2); ctx.fill();
    circle(UW / 2, y, 150, COL.soft); circle(UW / 2, y, 118, '#8E7B66'); circle(UW / 2 - 30, y - 26, 34, 'rgba(245,243,250,0.35)');
    ctx.strokeStyle = COL.soft; ctx.lineWidth = 18; ctx.beginPath(); ctx.arc(UW / 2 + 170, y, 44, -1.1, 1.1); ctx.stroke();
    for (let i = 0; i < 3; i++) path([[UW / 2 - 60 + i * 60, y - 190], [UW / 2 - 40 + i * 60, y - 240], [UW / 2 - 66 + i * 60, y - 290], [UW / 2 - 46 + i * 60, y - 340]], 1, 'rgba(245,243,250,0.45)', 8);
  } else if (kind === 'hills' || kind === 'dunes') {
    circle(UW * 0.68, 300, 86, kind === 'hills' ? COL.mu : '#B9B5C3');
    ctx.fillStyle = COL.g4; ctx.beginPath(); ctx.moveTo(-40, IH); ctx.quadraticCurveTo(140, 330, 380, 640); ctx.quadraticCurveTo(470, 560, UW + 40, 700); ctx.lineTo(UW + 40, IH); ctx.fill();
    ctx.fillStyle = COL.gr; ctx.beginPath(); ctx.moveTo(-40, IH); ctx.quadraticCurveTo(220, 520, UW + 40, 820); ctx.lineTo(UW + 40, IH); ctx.fill();
  } else if (kind === 'plant') {
    for (const [a, l] of [[-0.9, 260], [-0.35, 330], [0.25, 300], [0.8, 250], [-1.4, 200], [1.3, 190]]) { ctx.save(); ctx.translate(UW / 2, 640); ctx.rotate(a - Math.PI / 2); ctx.fillStyle = COL.g2;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(l * 0.5, -70, l, 0); ctx.quadraticCurveTo(l * 0.5, 70, 0, 0); ctx.fill(); ctx.restore(); }
    ctx.fillStyle = COL.gr; ctx.beginPath(); ctx.moveTo(UW / 2 - 120, 620); ctx.lineTo(UW / 2 + 120, 620); ctx.lineTo(UW / 2 + 92, 860); ctx.lineTo(UW / 2 - 92, 860); ctx.fill();
  } else if (kind === 'city') {
    const r = seeded(3); for (let i = 0; i < 9; i++) { const x = i * 64 - 20, h = 260 + r() * 420; ctx.fillStyle = i % 2 ? COL.g3 : COL.g4; ctx.fillRect(x, IH - 260 - h, 70, h + 260);
      for (let y = IH - 240 - h; y < IH - 300; y += 44) for (let k = 0; k < 2; k++) if (r() < 0.5) { ctx.fillStyle = 'rgba(245,243,250,0.55)'; ctx.fillRect(x + 14 + k * 26, y, 14, 18); } }
    circle(UW * 0.75, 220, 44, '#D8D4E0');
  }
}
function post(kind, y) {
  ctx.save(); ctx.translate(0, y); illus(kind);
  const g = ctx.createLinearGradient(0, IH - 320, 0, IH); g.addColorStop(0, 'rgba(9,9,13,0)'); g.addColorStop(1, 'rgba(9,9,13,0.6)'); ctx.fillStyle = g; ctx.fillRect(0, IH - 320, UW, 320);
  circle(70, IH - 160, 34, COL.mu); bar(122, IH - 178, 170, 20, 'rgba(245,243,250,0.92)'); bar(40, IH - 104, 380, 16, 'rgba(245,243,250,0.62)'); bar(40, IH - 72, 250, 16, 'rgba(245,243,250,0.62)');
  icon('heart', UW - 58, IH - 440, 54, 1, { col: COL.soft, lw: 5 }); icon('bubble', UW - 58, IH - 340, 52, 1, { col: COL.soft, lw: 5 });
  ctx.restore();
}
function adHead(dark) { circle(66, 64, 30, dark ? COL.g3 : COL.gr); bar(110, 44, 150, 18, dark ? COL.g4 : '#CFCBD8'); T('Sponsored', 110, 98, { sz: 25, wt: 500, col: COL.mu, align: 'left' }); }
function cta(s, y, fill, col) { card(28, y, UW - 56, 96, 48, fill); T(s, UW / 2, y + 62, { sz: 36, wt: 700, col }); }
function ad(n, y) {
  const [ic, head, c] = ADS[n]; ctx.save(); ctx.translate(0, y); ctx.fillStyle = COL.soft; ctx.fillRect(0, 0, UW, IH); adHead();
  card(28, 130, UW - 56, 620, 26, COL.gr); icon(ic, UW / 2, 440, 250, 1, { col: COL.soft, lw: 10 });
  T(head, 36, 836, { sz: fit(head, 48, UW - 72), wt: 700, col: COL.ob, align: 'left' }); bar(36, 870, 300, 16, '#D6D2DE');
  cta(c, IH - 200, COL.ob, COL.soft); ctx.restore();
}
function burst(r1, r2, n) { ctx.beginPath(); for (let i = 0; i <= n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2, r = i % 2 ? r2 : r1; i ? ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r) : ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); }
function loud(y, t) {   // "bright colours": rays turning, a burst that throbs, NEW
  ctx.save(); ctx.translate(0, y); ctx.beginPath(); ctx.rect(0, 0, UW, IH); ctx.clip(); ctx.fillStyle = COL.soft; ctx.fillRect(0, 0, UW, IH);
  const cx = UW / 2, cy = 470, n = 18, a0 = t * 1.5;
  for (let i = 0; i < n; i++) { if (i % 2 === 0) continue; const a = a0 + (i / n) * Math.PI * 2, b = a0 + ((i + 1) / n) * Math.PI * 2; ctx.fillStyle = i === 1 || i === 11 ? COL.pu : i % 4 === 3 ? COL.gr : COL.g4;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * 1400, cy + Math.sin(a) * 1400); ctx.lineTo(cx + Math.cos(b) * 1400, cy + Math.sin(b) * 1400); ctx.closePath(); ctx.fill(); }
  const k = 1 + Math.max(0, Math.sin(t * 22)) * 0.07;
  at(cx, cy, k, () => { ctx.save(); ctx.rotate(t * 0.6); burst(250, 196, 14); ctx.fillStyle = COL.soft; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = COL.ob; ctx.stroke(); ctx.restore();
    ctx.rotate(-0.12); T('LOOK!', 0, 44, { sz: 124, wt: 700, col: COL.ob }); });
  at(cx + 170, cy - 210, 1 + Math.sin(t * 15) * 0.08, () => { circle(0, 0, 62, COL.ob); T('NEW', 0, 12, { sz: 34, wt: 700 }); }, 0.2);
  card(20, 24, 170, 46, 23, 'rgba(9,9,13,0.85)'); T('Sponsored', 105, 56, { sz: 24, wt: 600 });
  cta('Shop now', IH - 200, COL.ob, COL.soft); ctx.restore();
}
function sale(y, t) {
  ctx.save(); ctx.translate(0, y); ctx.fillStyle = COL.soft; ctx.fillRect(0, 0, UW, IH); adHead();
  const k = 1 + Math.max(0, Math.sin(t * 9)) * 0.06;
  at(UW / 2, 470, k, () => { T('SALE', 0, 60, { sz: 210, wt: 700, col: COL.ob }); ctx.fillStyle = COL.pu; ctx.fillRect(-230, 104, 460, 18); }, -0.07);
  card(UW / 2 - 140, 660, 280, 72, 36, COL.gr); T('Today only', UW / 2, 708, { sz: 34, wt: 700 });
  T('Everything must go', UW / 2, 818, { sz: 34, wt: 500, col: COL.mu });
  cta('Shop now', IH - 200, COL.ob, COL.soft); ctx.restore();
}
function problem(y) {   // the one that names the problem: calm, dark, plain
  ctx.save(); ctx.translate(0, y); ctx.fillStyle = COL.gr; ctx.fillRect(0, 0, UW, IH); adHead(true);
  T('Phone dead', 36, 236, { sz: 66, wt: 700, align: 'left' }); T('before lunch?', 36, 316, { sz: 66, wt: 700, align: 'left' });
  at(UW / 2, 640, 1, () => { card(-112, -176, 224, 352, 44, COL.g2, COL.g5, 5); icon('bolt', 0, -24, 136, 1, { col: COL.soft, lw: 7 });
    for (let i = 0; i < 4; i++) circle(-45 + i * 30, 124, 9, i < 3 ? COL.soft : COL.g5); });
  T('Charge it in your pocket.', UW / 2, 884, { sz: 32, wt: 500, col: COL.mu });
  cta('Shop now', IH - 200, COL.soft, COL.ob); ctx.restore();
}
function statusBar(t) {
  ctx.fillStyle = COL.soft; ctx.fillRect(0, 0, UW, TOP); ctx.fillStyle = '#DCD9E3'; ctx.fillRect(0, TOP - 2, UW, 2);
  T('9:41', 36, 46, { sz: 28, wt: 700, col: COL.ob, align: 'left' });
  ctx.fillStyle = COL.ob; for (let i = 0; i < 4; i++) ctx.fillRect(UW - 196 + i * 11, 44 - (i + 1) * 6, 7, (i + 1) * 6);
  const bx = UW - 92, by = 22; T('9%', bx - 12, 46, { sz: 26, wt: 700, col: COL.ob, align: 'right' });
  card(bx, by, 52, 26, 7, null, COL.ob, 3); ctx.fillRect(bx + 53, by + 8, 4, 10); ctx.fillStyle = COL.pu; ctx.fillRect(bx + 5, by + 5, 6, 16);
  T('Feed', 36, 114, { sz: 38, wt: 700, col: COL.ob, align: 'left' }); icon('search', UW - 56, 100, 40, 1, { col: COL.ob, lw: 4.5 });
}
function drawUI(t) {
  const g = UIC.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); const sc = scrollAt(t);
  withCtx(g, () => {
    ctx.fillStyle = '#E9E6F0'; ctx.fillRect(0, 0, UW, UH);
    ctx.save(); ctx.beginPath(); ctx.rect(0, TOP, UW, IH); ctx.clip(); ctx.translate(0, TOP);
    for (const i of [Math.floor(sc), Math.floor(sc) + 1]) { const it = ITEMS[i], y = (i - sc) * IH; if (!it || y >= IH) continue;
      if (it[0] === 'post') post(it[1], y); else if (it[0] === 'ad') ad(it[1], y); else if (it[0] === 'loud') loud(y, t); else if (it[0] === 'sale') sale(y, t); else problem(y); }
    ctx.restore(); statusBar(t);
  });
}

// ---------- the shot: the keyed frame over our feed, through a virtual camera ----------
// cam: image point (cx, cy) lands on canvas (X, Y) at s canvas px per image px; flip mirrors the footage (never the feed)
function cover(c, flip) { const X = flip ? W - c.X : c.X; return { ...c, cx: clamp(c.cx, X / c.s, 1080 - (W - X) / c.s), cy: clamp(c.cy, c.Y / c.s, 1920 - (H - c.Y) / c.s) }; }
async function shot(t, ft, cam, o = {}) {
  const f = clamp(ft * 30, 0, 254), k0 = Math.floor(f) + 1, a = o.blend ? f - Math.floor(f) : 0, k1 = Math.min(255, k0 + 1);
  const im0 = await frameImg('thumb', k0, 'webp'), im1 = a > 0.03 ? await frameImg('thumb', k1, 'webp') : null;
  const q0 = quadOf('thumb', k0), q1 = quadOf('thumb', k1), Q = q0.map((p, i) => [lerp(p[0], q1[i][0], a), lerp(p[1], q1[i][1], a)]);
  const fx = o.flip ? -1 : 1, map = (p) => [cam.X + fx * (p[0] - cam.cx) * cam.s, cam.Y + (p[1] - cam.cy) * cam.s];
  const QC = Q.map(map), QU = o.flip ? [QC[1], QC[0], QC[3], QC[2]] : QC;
  drawUI(t);
  const paint = () => {
    const c = [QC.reduce((s, p) => s + p[0], 0) / 4, QC.reduce((s, p) => s + p[1], 0) / 4];   // the bezel under the keyed edge
    ctx.fillStyle = '#0B0B0F'; ctx.beginPath(); QC.forEach((p, i) => { const dx = p[0] - c[0], dy = p[1] - c[1], L = Math.hypot(dx, dy) || 1, g = [p[0] + (dx / L) * 20 * cam.s, p[1] + (dy / L) * 20 * cam.s]; if (i) ctx.lineTo(g[0], g[1]); else ctx.moveTo(g[0], g[1]); }); ctx.closePath(); ctx.fill();
    drawInQuad(UIC, QU, 8, 18);
    ctx.save(); ctx.translate(cam.X, cam.Y); ctx.scale(fx * cam.s, cam.s); ctx.translate(-cam.cx, -cam.cy); ctx.drawImage(im0, 0, 0); if (im1) { ctx.globalAlpha = a; ctx.drawImage(im1, 0, 0); } ctx.restore();
  };
  if (o.blur > 0.3) { const g = COMP.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); withCtx(g, paint); ctx.save(); ctx.filter = `blur(${o.blur}px)`; ctx.drawImage(COMP, 0, 0); ctx.restore(); }
  else paint();
  return { QC, QU, map, k: k0, s: cam.s, f };
}
// the thumb's tip (prep.py), steadied over a few frames
const tipAt = (f) => { const k = Math.floor(f), a = f - k, p0 = TIP[k], p1 = TIP[Math.min(254, k + 1)] || p0; return p0 ? [lerp(p0[0], p1[0], a), lerp(p0[1], p1[1], a)] : p1; };

// ---------- documentary furniture ----------
const LEAVES = [[-40, 300, 0.25], [-60, 520, -0.2], [1120, 240, 2.9], [1130, 520, 3.4], [-50, 1500, 0.3], [-30, 1780, -0.35], [1120, 1640, 3.0], [1100, 1900, 3.6], [420, 1990, -1.4], [700, 2000, -1.8]];
function foliage(t) {   // out-of-focus leaves in front of the lens; the camera pushes through them
  const out = eio(seg(t, 1.45, 2.7)); if (out >= 1) return;
  ctx.save(); ctx.filter = 'blur(14px)';
  LEAVES.forEach(([x, y, r], i) => {
    const push = 1 + out * (0.8 + (i % 3) * 0.25), px = 540 + (x - 540) * push + Math.sin(t * 1.3 + i) * 9, py = 960 + (y - 960) * push + Math.cos(t * 1.1 + i) * 7, L = 430 + (i % 4) * 70, w = 120 + (i % 3) * 30;
    ctx.save(); ctx.translate(px, py); ctx.rotate(r + Math.sin(t * 0.9 + i * 2) * 0.04); ctx.fillStyle = i % 2 ? '#0A0A0D' : '#101015';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(L * 0.5, -w, L, 0); ctx.quadraticCurveTo(L * 0.5, w, 0, 0); ctx.fill(); ctx.restore();
  });
  ctx.restore();
}
function Ti(s, x, y, sz, col, a = 1) { ctx.save(); ctx.font = `italic 500 ${sz}px Satoshi, Plex`; ctx.textAlign = 'left'; ctx.fillStyle = col; ctx.globalAlpha *= a; ctx.fillText(s, x, y); ctx.restore(); }
function speciesCard(t) {   // the lower third: what we are looking at
  const t0 = wt(5) - 0.08, t1 = 5.4, p = eo5(seg(t, t0, t0 + 0.5)), q = ei(seg(t, t1 - 0.3, t1)); if (p <= 0 || q >= 1) return;
  const x = 64, y = 1530; ctx.save(); ctx.globalAlpha = 1 - q;
  const g = ctx.createLinearGradient(0, 0, 900, 0); g.addColorStop(0, 'rgba(9,9,13,0.82)'); g.addColorStop(1, 'rgba(9,9,13,0)'); ctx.fillStyle = g; ctx.fillRect(0, y - 30, 900 * p, 290);
  ctx.fillStyle = COL.pu; ctx.fillRect(x, y, 8, 226 * p);
  kline('The customer', x + 38, y + 80, t, 0, { sz: 76, at: [wt(5), wt(6)], align: 'left' });
  Ti('Homo scrollens', x + 40, y + 148, 46, COL.soft, eo(seg(t, wt(6) + 0.3, wt(6) + 0.7)));
  T('Natural habitat: the feed', x + 40, y + 208, { sz: 36, wt: 500, col: COL.mu, align: 'left', a: eo(seg(t, wt(9) - 0.1, wt(9) + 0.3)) });
  ctx.restore();
}
function reticle(t, R) {   // "Watch the thumb": the camera locks on
  const t0 = wt(11) - 0.06, t1 = 6.95; if (t < t0 || t > t1) return; const tp = tipAt(R.f); if (!tp) return;
  const p = R.map(tp), k = eo5(seg(t, t0, t0 + 0.4)), out = ei(seg(t, t1 - 0.22, t1)), r = lerp(230, 92, k);
  ctx.save(); ctx.globalAlpha = (1 - out) * clamp(k * 2.5); ctx.strokeStyle = COL.soft; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 4; i++) { const an = i * Math.PI / 2 + Math.PI / 4; ctx.beginPath(); ctx.moveTo(p[0] + Math.cos(an) * (r - 20), p[1] + Math.sin(an) * (r - 20)); ctx.lineTo(p[0] + Math.cos(an) * (r + 26), p[1] + Math.sin(an) * (r + 26)); ctx.stroke(); }
  const lx = clamp(p[0] - 300, 40, W - 300), ly = p[1] - r - 46; card(lx, ly - 40, 250, 64, 32, 'rgba(9,9,13,0.88)'); circle(lx + 34, ly - 8, 9, COL.pu); T('Subject: thumb', lx + 56, ly + 3, { sz: 28, wt: 600, align: 'left' });
  ctx.restore();
}
function wings(f, s) { for (const d of [-1, 1]) { ctx.save(); ctx.scale(d, 1); ctx.translate(70 * s, -30 * s); ctx.rotate(-0.5 + f * 0.9); ctx.fillStyle = COL.soft;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(80 * s, -90 * s, 170 * s, -40 * s); ctx.quadraticCurveTo(100 * s, -10 * s, 0, 30 * s); ctx.fill(); ctx.restore(); } }
function flock(t, R) {   // "Gone.": the three ads grow wings and fly off
  const t0 = 9.3; if (t < t0 || t > 10.4) return; const o = inQuad(R.QU, 0.5, 0.5);
  [[0, -760, -1500], [1, 120, -1700], [2, 820, -1350]].forEach(([i, ex, ey], j) => {
    const u = seg(t, t0 + j * 0.08, t0 + j * 0.08 + 0.95); if (u <= 0 || u >= 1) return;
    const e = ei(u) * 0.8 + u * 0.2, x = o[0] + ex * e + Math.sin(u * 9 + j) * 30, y = o[1] + ey * e - Math.sin(u * Math.PI) * 140, s = lerp(1.35, 0.6, u), f = Math.sin(t * 36 + j * 2);
    at(x, y, s, () => { wings(f, 1); card(-74, -96, 148, 192, 18, COL.soft); icon(ADS[i][0], 0, -14, 84, 1, { col: COL.ob, lw: 6 }); bar(-46, 52, 92, 14, COL.g5); }, (ex > 0 ? 0.18 : -0.18) * (1 - u), clamp(u * 6));
  });
}
function batteryCall(t, R) {   // the status bar has said 9% all along
  const t0 = 17.32, t1 = FRZ + 0.12, p = eo5(seg(t, t0, t0 + 0.45)), q = ei(seg(t, t1 - 0.3, t1)); if (p <= 0 || q >= 1) return;
  const b = inQuad(R.QU, (UW - 70) / UW, 34 / UH), L = [b[0] + 170, b[1] - 170];
  ctx.save(); ctx.globalAlpha = 1 - q; circle(b[0], b[1], 52 * p, null, COL.pu, 6);
  path([[b[0] + 40, b[1] - 40], [L[0], L[1] + 36]], seg(t, t0 + 0.1, t0 + 0.4), COL.soft, 4);
  const a = eo5(seg(t, t0 + 0.3, t0 + 0.7)); if (a > 0) { ctx.globalAlpha *= a; card(L[0] - 20, L[1] - 50, 300, 84, 42, 'rgba(9,9,13,0.9)', COL.g4, 3); T('Battery: 9%', L[0] + 130, L[1] + 6, { sz: 40, wt: 700 }); }
  ctx.restore();
}
function ring(x, y, r, p) { if (p <= 0) return; ctx.save(); ctx.strokeStyle = COL.soft; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p); ctx.stroke(); ctx.restore(); }

// ---------- scenes ----------
async function sceneWide(t) {
  const c = kf(t, [[0, { s: 1.16, cx: 560, cy: 1010, X: 540, Y: 960 }], [1.5, { s: 1.11, cx: 556, cy: 1000, X: 540, Y: 960 }], [2.9, { s: 1.02, cx: 545, cy: 975, X: 540, Y: 960 }, eo],
    [5.45, { s: 1.04, cx: 548, cy: 975, X: 540, Y: 960 }], [6.5, { s: 1.34, cx: 700, cy: 1060, X: 560, Y: 1080 }, eio], [7.3, { s: 1.22, cx: 590, cy: 1010, X: 540, Y: 1080 }, eio],
    [9.2, { s: 1.16, cx: 580, cy: 1005, X: 540, Y: 1080 }], [C1, { s: 1.06, cx: 560, cy: 990, X: 540, Y: 1020 }, eo]], lin);
  c.X += Math.sin(t * 0.9) * 6; c.Y += Math.cos(t * 0.7) * 5;
  const R = await shot(t, kf(t, KW, lin), cover(c), { blur: lerp(16, 0, eio(seg(t, 1.55, 2.15))) });
  foliage(t); grain(t, 0.1); vignette(0.45);
  speciesCard(t); reticle(t, R); flock(t, R);
}
async function sceneClose(t) {
  const c = kf(t, [[C1, { s: 1.62, cx: 575, cy: 990, X: 540, Y: 1140 }], [C2, { s: 1.74, cx: 575, cy: 995, X: 540, Y: 1140 }]], lin);
  c.X += Math.sin(t * 1.1) * 5; c.Y += Math.cos(t * 0.8) * 5;
  await shot(t, kf(t, KC, lin), cover(c, true), { flip: true });
  grain(t, 0.1); vignette(0.5);
}
async function sceneMedium(t) {
  const fr = t >= FRZ, ft = fr ? 3.97 : kf(t, KM, lin);
  const c = kf(t, [[C2, { s: 1.2, cx: 580, cy: 990, X: 540, Y: 1060 }], [FRZ, { s: 1.27, cx: 585, cy: 992, X: 540, Y: 1070 }], [CL, { s: 1.58, cx: 600, cy: 1010, X: 540, Y: 1150 }, eo]], lin);
  if (!fr) { c.X += Math.sin(t * 0.9) * 5; c.Y += Math.cos(t * 0.7) * 4; }
  const R = await shot(t, ft, cover(c), { blend: t > 17.4 });
  if (fr) {   // the freeze: colour drains, a flash, the thumb ringed
    const u = t - FRZ;
    ctx.save(); ctx.globalCompositeOperation = 'saturation'; ctx.globalAlpha = 0.8 * clamp(u / 0.1); ctx.fillStyle = '#808080'; ctx.fillRect(0, 0, W, H); ctx.restore();
    ctx.fillStyle = `rgba(9,9,13,${0.34 * clamp(u / 0.25)})`; ctx.fillRect(0, 0, W, H);
    const tp = tipAt(R.f); if (tp) { const p = R.map(tp); ring(p[0], p[1], 105 * R.s, eo(seg(t, FRZ + 0.12, FRZ + 0.6))); }
  }
  grain(t, fr ? 0.16 : 0.1); vignette(fr ? 0.6 : 0.5);
  batteryCall(t, R);
  if (fr) { const fl = 1 - seg(t, FRZ, FRZ + 0.32); if (fl > 0) { ctx.fillStyle = `rgba(245,243,250,${0.9 * fl * fl})`; ctx.fillRect(0, 0, W, H); } }
}
function closeCard(t) {
  ctx.fillStyle = COL.ob; ctx.fillRect(0, 0, W, H);
  kline('Say it.', 540, 700, t, 0, { sz: 170, at: [wt(51) - 0.06, wt(52) - 0.06] }); stampTamm(t, T_TAMM - 0.04, 540, 1010, 'Tamm it.', 180);
  const p = popIn(t, T_TAMM + 0.12, 0.5, 1.6); if (p > 0) at(540, 1560, p * 0.5, () => ctx.drawImage(TAMM, -TAMM.width / 2, -TAMM.height / 2));
}

// ---------- captions (top, except over the medium shot) ----------
const CAPS = [
  { t0: 0.24, t1: 1.84, y: 330, sz: 78, L: [{ s: 'Don’t move…', i: 0 }] },
  { t0: 1.86, t1: 2.9, y: 330, sz: 96, L: [{ s: 'There it is.', i: 2 }] },
  { t0: 5.48, t1: 6.76, y: 330, sz: 96, L: [{ s: 'Watch the thumb.', i: 11, hi: [2] }] },
  { t0: 6.78, t1: 9.78, y: 300, sz: 96, lh: 108, L: [{ s: 'Ad…', i: 14 }, { s: 'after ad…', i: 15 }, { s: 'after ad.', i: 17 }] },
  { t0: 9.8, t1: C1 + 0.05, y: 430, sz: 180, L: [{ s: 'Gone.', i: 19 }] },
  { t0: 10.55, t1: 12.78, y: 300, sz: 100, lh: 116, L: [{ s: 'Bright colours?', i: 20 }, { s: 'Ignored.', i: 22, hi: [0] }] },
  { t0: 12.8, t1: 15.6, y: 300, sz: 96, lh: 116, L: [{ s: 'Even the word “sale”…', i: 26 }, { s: 'ignored.', i: 30, hi: [0] }] },
  { t0: 15.76, t1: 18.8, y: 1650, sz: 84, lh: 100, bottom: true, L: [{ s: 'But when an ad names', i: 31 }, { s: 'its exact problem…', i: 36, hi: [2] }] },
  { t0: 18.82, t1: 20.45, y: 330, sz: 112, L: [{ s: 'the thumb stops.', i: 39, hi: [2] }] },
  { t0: 20.5, t1: CL - 0.02, y: 300, sz: 92, lh: 112, L: [{ s: 'It never stops for you.', i: 42 }, { s: 'It stops for itself.', i: 47, hi: [3] }] },
];

const REEL = {
  DUR: T_WIPE + 3.8, T_TAMM, T_WIPE, COVER: 6.2, images: ['tamm-cut.webp'],
  music: [{ f: 'm595', ss: 1.5, at: 1.85, dur: FRZ - 1.85 + 0.45, fi: 0.4, stop: 0.45, db: -11 }],
  sfx: [['s1210', 0.0, 4, { ss: 0.75, dur: 2.7, fo: 0.9, fi: 0.15 }], ['s2472', 0.75, -6, { dur: 1.9, fo: 0.6 }], ['s444', 1.7, -9, { ss: 2, dur: FRZ - 1.7, fo: 0.12, fi: 0.7 }],
    ['s1430', FRZ - 0.02, -6]],
  init() {
    UIC = makeCanvas(UW, UH); COMP = makeCanvas(W, H); TAMM = IMG['tamm-cut.webp'];
    const tr = TRACK.thumb; TIP = [];
    for (let k = 0; k < 255; k++) { const P = []; for (let j = k - 3; j <= k + 3; j++) { const p = tr.tip[j]; if (p && p[4] > 3000) P.push(p); }
      if (!P.length) { TIP.push(null); continue; } const md = (a) => a.sort((x, y) => x - y)[a.length >> 1]; TIP.push([md(P.map((p) => p[0])), md(P.map((p) => p[1]))]); }
  },
  async draw(t) {
    if (t < C1) await sceneWide(t);
    else if (t < C2) await sceneClose(t);
    else if (t < CL) await sceneMedium(t);
    else closeCard(t);
    for (const C of CAPS) if (t >= C.t0 && t < C.t1) { if (C.bottom) scrim(H, H - 560, 0.7); else scrim(0, 720, t > FRZ ? 0.8 : 0.6); caps(C.L, t, C.t1 - 0.22, { y: C.y, sz: C.sz, lh: C.lh ?? 116 }); }
    if (t > 22.95 && t < CL) kline('Speak to its problem, not your product.', 540, 560, t, 22.95, { sz: 46, wt: 500, col: '#C9C6D1', stag: 0.04, t1: CL - 0.3 });
  },
  score(k) {
    const { osc, noise, hit, thud, whoosh, swish, pop, chime, pad, tick } = k;
    pad(0.05, 'Am7', 2.2, 0.02); tick(2.02, 2400, 0.05); tick(2.1, 2400, 0.05);
    for (const [, , E] of SCROLL) for (const [a] of E) swish(a, 0.2, 0.1);
    [6.89, 7.93, 9.10].forEach((t) => pop(t, 880, 0.07));
    osc('square', 1500, 2400, wt(11) + 0.2, 0.06, 0.015); osc('square', 2400, 1800, wt(11) + 0.28, 0.06, 0.012);
    for (let t = 9.32; t < 10.2; t += 0.075) noise(t, 0.035, 'bandpass', 900 + rnd(t * 10) * 500, 1.3, 0.05);
    whoosh(9.75, 0.45, 0.22); thud(C1, 0.45); whoosh(C1 - 0.12, 0.2, 0.18, false);
    osc('sawtooth', 500, 1900, 10.62, 0.18, 0.025, 0.01, 0, 3000); thud(11.56, 0.35); thud(14.64, 0.35);
    chime(13.5, 1568, 0.035); thud(C2, 0.4);
    chime(17.42, 1046.5, 0.05); pop(17.6, 700, 0.07);
    hit(FRZ, 0.8); noise(FRZ, 0.6, 'lowpass', 800, 0.7, 0.2); pad(FRZ + 0.2, 'Em', 4.2, 0.03, 0.25);
    for (let t = 20.5; t < CL - 0.2; t += 0.86) { thud(t, 0.16); thud(t + 0.16, 0.1); }
    k.close(T_TAMM, T_WIPE, CL);
  },
};
