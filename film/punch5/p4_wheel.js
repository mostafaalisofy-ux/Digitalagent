// Punch5 · 4 "Where's the budget going?!" (English, TV game show). Our contestant runs a shop. Spin the wheel: a viral dance,
// a brand-new logo, a giveaway, and the budget drains with every prize. And the sales? Same as last month (the buzzer).
// Then the show's lights go out: marketing isn't a game of luck. Set one goal (the wheel's one purple slice, the one it never
// landed on), go where your customers already are, and check that one number every week.
// Footage (Pexels, no people): an empty chair under a studio light (the stage, before and after the show); hands flip a shop
// sign to OPEN (the contestant's film). The wheel, the scoreboard and the set are drawn here.
'use strict';
const T_TAMM = wt(58), T_WIPE = T_TAMM + 1.25;
// scenes: the stage, the title, the contestant's film, the wheel, the scoreboard, lights out, goal, where, every week, the close
const TI = wt(3) - 0.05, VT = 3.62, WH = wt(12) - 0.12, SB = wt(27) - 0.1, DK = wt(34) - 0.25, GO = wt(40) - 0.12, WR = wt(43) - 0.1, WK = wt(49) - 0.08, CL = wt(56) - 0.15;
const BZ = wend(33) + 0.04;   // the buzzer, after "…last month."
const lin = (x) => x;
let FACE, FACE2, BK, TAMM;

// ---------- the stage (real footage) ----------
const stageK = (lt) => 1 + (Math.floor(Math.max(0, lt) * 30) % 380);
async function stage(lt, s, cx, cy, X, Y, dim = 0) {   // image point (cx, cy) lands on (X, Y) at s canvas px per image px
  const im = await frameImg('stage', stageK(lt)); ctx.drawImage(im, X - cx * s, Y - cy * s, 1080 * s, 1920 * s);
  if (dim > 0) { ctx.fillStyle = `rgba(9,9,13,${dim})`; ctx.fillRect(0, 0, W, H); }
}
async function backdrop(t, dim = 0.6) {   // the set behind the show: the same stage, far out of focus (drawn small, scaled back up)
  const im = await frameImg('stage', stageK(t + 2)), g = BK.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, BK.width, BK.height);
  ctx.save(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(BK, -60, -100, W + 120, H + 200); ctx.restore();
  ctx.fillStyle = `rgba(9,9,13,${dim})`; ctx.fillRect(0, 0, W, H);
}
const after = (t, dim) => stage(3.2 + t - DK, lerp(1, 1.16, eio(seg(t, DK, CL))), 270, 1360, 270, 1360, dim);   // after the show: a slow push toward the chair

// ---------- set furniture: marquee bulbs (flat, no glow) ----------
function rrPoint(x, y, w, h, r, s) {   // the point at arc length s along a rounded rectangle, clockwise from the top edge
  const L1 = w - 2 * r, L2 = h - 2 * r, q = (Math.PI / 2) * r, P = [L1, q, L2, q, L1, q, L2, q], L = P.reduce((a, b) => a + b, 0);
  s = ((s % L) + L) % L; let i = 0; while (i < 7 && s > P[i]) { s -= P[i]; i++; }
  const arc = (cx, cy, a0) => [cx + Math.cos(a0 + s / r) * r, cy + Math.sin(a0 + s / r) * r];
  return [() => [x + r + s, y], () => arc(x + w - r, y + r, -Math.PI / 2), () => [x + w, y + r + s], () => arc(x + w - r, y + h - r, 0),
    () => [x + w - r - s, y + h], () => arc(x + r, y + h - r, Math.PI / 2), () => [x, y + h - r - s], () => arc(x + r, y + r, Math.PI)][i]();
}
function bulbs(x, y, w, h, r, t, t0, o = {}) {   // they come on one by one around the frame from t0, then chase
  const L = 2 * (w + h) - 8 * r + 2 * Math.PI * r, n = Math.round(L / (o.gap || 44)), pop = o.pop ?? 0.5;
  for (let i = 0; i < n; i++) {
    const on = seg(t, t0 + (i / n) * pop, t0 + (i / n) * pop + 0.06); if (on <= 0) continue;
    const p = rrPoint(x, y, w, h, r, (i / n) * L), lit = o.chase ? (Math.floor(t * (o.hz || 10)) + i) % 3 === 0 : true;
    circle(p[0], p[1], (o.r || 7) * on, lit ? COL.soft : COL.g5);
  }
}

// ---------- the title ----------
function slamWord(parts, cx, y, t, t0, sz) {   // one word that slams in; parts in different colours ("GOING" + "?!")
  const p = seg(t, t0, t0 + 0.22); if (p <= 0) return; const k = lerp(2.4, 1, back(p, 1.25)), ws = parts.map(([s]) => tw(s, sz, 700)), tot = ws.reduce((a, b) => a + b, 0);
  at(cx, y - sz * 0.35, k, () => { let x = -tot / 2; parts.forEach(([s, col], i) => { T(s, x, sz * 0.35, { sz, wt: 700, col, align: 'left' }); x += ws[i]; }); }, 0, clamp(p * 5));
}
async function sceneTitle(t) {
  await backdrop(t, 0.5);
  const [sx, sy] = shake(t, [wt(3), wt(5), wt(6)], 14, 0.3), out = eix(seg(t, 3.26, VT)), s = lerp(1, 1.8, out);
  ctx.save(); ctx.translate(540 + sx, 970 + sy); ctx.scale(s, s); ctx.translate(-540, -970); ctx.globalAlpha = 1 - out;
  const x = 60, y = 590, w = 960, h = 760, r = 60, pin = eo5(seg(t, TI, TI + 0.25));
  card(x, y, w, h, r, `rgba(23,23,30,${0.9 * pin})`);
  bulbs(x, y, w, h, r, t, wt(3) - 0.02, { pop: 0.55, chase: t > wt(6) + 0.35, hz: 9 });
  const s1 = 112, a = tw("WHERE'S", s1), b = tw('THE', s1), sp = tw(' ', s1), L = a + sp + b;
  slamWord([["WHERE'S", COL.soft]], 540 - L / 2 + a / 2, 785, t, wt(3) - 0.04, s1); slamWord([['THE', COL.soft]], 540 + L / 2 - b / 2, 785, t, wt(4) - 0.04, s1);
  slamWord([['BUDGET', COL.soft]], 540, 1035, t, wt(5) - 0.04, Math.min(260, (860 * 260) / tw('BUDGET', 260)));
  slamWord([['GOING', COL.soft], ['?!', COL.pu]], 540, 1262, t, wt(6) - 0.04, Math.min(220, (820 * 220) / tw('GOING?!', 220)));
  ctx.restore();
  grain(t, 0.05);
}

// ---------- the contestant's film ----------
function contestant(t) {
  const t0 = wt(7) - 0.12, p = eo5(seg(t, t0, t0 + 0.45)); if (p <= 0) return;
  const x = 60, y = 1220, w = 960, h = 250;
  ctx.save(); ctx.globalAlpha *= p; ctx.translate(0, (1 - p) * 60);
  card(x, y, w, h, 34, 'rgba(23,23,30,0.95)', COL.g4, 3);
  circle(x + 125, y + h / 2, 72, COL.g2, COL.g4, 3); icon('bag', x + 125, y + h / 2 - 4, 76, seg(t, t0 + 0.15, t0 + 0.7), { col: COL.soft, lw: 6 });
  T('Contestant', x + 236, y + 76, { sz: 34, wt: 500, col: COL.mu, align: 'left' });
  kline('Shop owner', x + 236, y + 152, t, 0, { sz: 70, at: [wt(9) - 0.06, wt(11) - 0.06], align: 'left' });
  const g = eo(seg(t, wend(11) + 0.05, wend(11) + 0.4));
  if (g > 0) { T('Goal:', x + 236, y + 212, { sz: 36, wt: 500, col: COL.mu, align: 'left', a: g }); T('???', x + 236 + tw('Goal: ', 36, 500), y + 212, { sz: 36, wt: 700, align: 'left', a: g }); }
  ctx.restore();
}
async function sceneVT(t) {
  await backdrop(t, 0.62);
  const p = eo5(seg(t, VT, VT + 0.45)), s = lerp(0.9, 1, p), x = 60, y = 560, w = 960, h = 540;
  ctx.save(); ctx.globalAlpha = p; ctx.translate(540, 830); ctx.scale(s, s); ctx.translate(-540, -830);
  card(x - 20, y - 20, w + 40, h + 40, 54, COL.gr);
  bulbs(x - 20, y - 20, w + 40, h + 40, 54, t, VT + 0.05, { pop: 0.4, r: 6, gap: 40, chase: true, hz: 6 });
  await clip('sign', kf(t, [[VT, 0], [4.25, 0.44], [WH, 2.65]], lin), x, y, w, h, { r: 34 });   // CLOSED, then the flip to OPEN on "runs a shop"
  ctx.restore();
  contestant(t);
  grain(t, 0.05);
}

// ---------- the wheel ----------
const SEGS = [['Viral dance', 'soft'], ['One goal', 'pu'], ['New logo', 'soft'], ['Influencer', 'gr'], ['Boost post', 'soft'], ['Giveaway', 'gr'],
  ['More hashtags', 'soft'], ['New website', 'gr'], ['Discount', 'soft'], ['Bigger budget', 'gr']];   // slice i spans 36i…36(i+1)° clockwise from the top
const WX = 540, WY = 1120, R = 440, FS = 2;
// spins: [start, land, from°, to°]. The pointer reads the wheel at -θ: the first spin passes "One goal" and stops just after it,
// the second stops just short of it (resting on the peg), the third lands on "Giveaway".
const SP = [[wt(12) + 0.08, wt(15) - 0.05, -150, 690], [wt(18) + 0.08, wt(20) - 0.05, 690, 1724], [wt(23) + 0.15, wt(25) - 0.05, 1724, 2682]];
const PRZ = [[0, 'A viral dance!', 15], [2, 'A brand-new logo!', 20], [5, 'A giveaway!', 25]];
function theta(t) {
  let th = SP[0][2];
  for (const [a, b, f, e] of SP) {
    if (t < a - 0.22) return th;
    if (t < a) return f - 9 * eo(seg(t, a - 0.22, a));   // the wind-up
    if (t < b) { const u = seg(t, a, b); return f - 9 + (e - f + 9) * (1 - Math.pow(1 - u, 3)); }
    const v = t - b; th = e - 2.6 * Math.exp(-v * 6) * Math.sin(v * 16);   // it settles against the pointer
  }
  return th;
}
function flap(th) {   // the pointer's swing (degrees, + = tip to the right): pushed by the coming peg, snapping back once it passes
  const psi = ((((-th) % 360) + 360) % 360) % 36;
  if (psi < 7) return 24 * (1 - psi / 7);
  if (psi > 31) { const s = (36 - psi) / 5; return -7 * Math.sin(s * Math.PI) * (1 - s * 0.5); }
  return 0;
}
function wedgePath(r) { const a = (18 * Math.PI) / 180; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, -a, a); ctx.closePath(); }
function wedge(i) {   // slice i in local coordinates: its middle along +x
  const [lab, f] = SEGS[i]; wedgePath(R); ctx.fillStyle = COL[f]; ctx.fill(); ctx.strokeStyle = COL.ob; ctx.lineWidth = 4; ctx.stroke();
  const sz = Math.min(36, (36 * 290) / tw(lab, 36, 700)); T(lab, R - 42, sz * 0.36, { sz, wt: 700, align: 'right', col: f === 'soft' ? COL.ob : COL.soft });
}
function makeFace() {   // the slices and their labels, drawn once (twice the size, so a push-in stays sharp)
  const S = (R + 6) * FS, c = makeCanvas(S * 2, S * 2), g = c.getContext('2d'); g.setTransform(FS, 0, 0, FS, S, S);
  withCtx(g, () => { SEGS.forEach((_, i) => { ctx.save(); ctx.rotate(((i * 36 + 18 - 90) * Math.PI) / 180); wedge(i); ctx.restore(); }); });
  return c;
}
function pointer(d) {
  ctx.save(); ctx.translate(WX, WY - R - 64); ctx.rotate((-d * Math.PI) / 180);
  ctx.beginPath(); ctx.moveTo(-34, 0); ctx.quadraticCurveTo(0, -34, 34, 0); ctx.lineTo(0, 92); ctx.closePath();
  ctx.fillStyle = COL.soft; ctx.fill(); ctx.strokeStyle = COL.ob; ctx.lineWidth = 5; ctx.stroke(); circle(0, -4, 11, COL.ob); ctx.restore();
}
function wheelAt(t, th, o = {}) {   // rim, face (blurred by copies when it is fast), pegs, bulbs, hub and the pointer
  const a = (th * Math.PI) / 180, v = o.v || 0, n = Math.min(14, 1 + Math.floor(Math.abs(v) / 140)), spread = ((v / 60) * Math.PI) / 180, S = R + 6, F = n > 1 ? FACE2 : FACE;
  ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.38)'; ctx.beginPath(); ctx.arc(WX, WY + 28, R + 44, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  circle(WX, WY, R + 24, COL.gr, COL.g4, 3);
  for (let i = 0; i < n; i++) {   // equal-weight copies across one frame's turn (1, 1/2, 1/3… on top of each other), from a half-size face
    const da = n > 1 ? (i / (n - 1) - 0.5) * spread : 0; ctx.save(); ctx.globalAlpha *= 1 / (i + 1); ctx.translate(WX, WY); ctx.rotate(a + da); ctx.drawImage(F, -S, -S, S * 2, S * 2); ctx.restore();
  }
  for (let i = 0; i < 10; i++) { const b = a + ((i * 36 - 90) * Math.PI) / 180; circle(WX + Math.cos(b) * (R - 8), WY + Math.sin(b) * (R - 8), 9, COL.soft, COL.ob, 3); }
  for (let i = 0; i < 30; i++) { const b = a + ((i * 12 + 6 - 90) * Math.PI) / 180, lit = o.chase ? (Math.floor(t * 12) + i) % 3 === 0 : i % 2 === 0;
    circle(WX + Math.cos(b) * (R + 24), WY + Math.sin(b) * (R + 24), 6, lit ? COL.soft : COL.g5); }
  circle(WX, WY, 78, COL.ob, COL.soft, 6); circle(WX, WY, 16, COL.g4);
  pointer(o.d || 0);
}
function blinkWedge(i, th, u) {   // the prize slice blinks as it lands
  if (Math.floor(u * 9) % 2) return; const b = ((i * 36 + 18 + th - 90) * Math.PI) / 180;
  ctx.save(); ctx.translate(WX, WY); ctx.rotate(b); wedgePath(R - 3); ctx.fillStyle = 'rgba(9,9,13,0.38)'; ctx.fill(); ctx.restore();
}
function prizeIcon(j) {   // at the origin: a video (the dance), a generic mark (the logo), a gift
  ctx.save(); ctx.strokeStyle = COL.soft; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (j === 0) icon('play', 0, 0, 78, 1, { col: COL.soft, lw: 5 });
  else if (j === 1) { ctx.beginPath(); for (let k = 0; k < 6; k++) { const a = (k * Math.PI) / 3 - Math.PI / 2; ctx[k ? 'lineTo' : 'moveTo'](Math.cos(a) * 36, Math.sin(a) * 36); } ctx.closePath(); ctx.stroke(); circle(0, 0, 9, COL.soft); }
  else { ctx.strokeRect(-30, -4, 60, 40); ctx.strokeRect(-36, -18, 72, 14); ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(0, 36); ctx.stroke();
    for (const d of [-1, 1]) { ctx.beginPath(); ctx.ellipse(d * 11, -28, 11, 8, d * 0.5, 0, Math.PI * 2); ctx.stroke(); } }
  ctx.restore();
}
function prizeCard(t, j) {
  const [, s, i0] = PRZ[j], b = SP[j][1], end = j < 2 ? SP[j + 1][0] - 0.3 : SB + 0.05;
  const p = back(seg(t, b, b + 0.4), 1.6), q = ei(seg(t, end - 0.25, end)); if (p <= 0 || q >= 1) return;
  at(540, 1300, lerp(0.6, 1, p) * (1 - q * 0.2), () => {
    card(-450, -110, 900, 220, 40, 'rgba(9,9,13,0.95)', COL.soft, 4);
    circle(-332, 0, 68, COL.gr, COL.g4, 3); ctx.save(); ctx.translate(-332, 0); prizeIcon(j); ctx.restore();
    const n = s.split(' ').length, sz = Math.min(84, (84 * 600) / tw(s, 84)); kline(s, -232, sz * 0.36, t, 0, { sz, at: cueAt(i0, n), align: 'left' });
  }, 0, clamp(p * 3) * (1 - q));
}
const DRAIN = SP.map(([, b]) => [0, 1, 2].map((k) => b + 0.42 + k * 0.1));   // three cells go out after each prize
function meter(t) {   // the budget: ten cells, draining from the right; the last one blinks
  const p = eo5(seg(t, WH + 0.05, WH + 0.5)) * (1 - eo(seg(t, DK - 0.3, DK))); if (p <= 0) return;
  const y = 1690, x0 = 250, cw = 67, gap = 10, outs = DRAIN.flat();
  ctx.save(); ctx.globalAlpha *= p; ctx.translate(0, (1 - p) * 120);
  T('Budget', 60, y + 43, { sz: 40, wt: 700, align: 'left' });
  for (let i = 0; i < 10; i++) {
    const x = x0 + i * (cw + gap), tOut = i ? outs[9 - i] : null, f = tOut == null ? 1 : 1 - eo(seg(t, tOut, tOut + 0.14));
    card(x, y, cw, 58, 10, null, COL.g4, 3);
    if (f > 0) { ctx.save(); if (i === 0 && t > outs[8] + 0.3 && Math.floor(t * 4) % 2) ctx.globalAlpha *= 0.3; card(x + 5, y + 5 + (1 - f) * 48, cw - 10, 48 * f, 6, COL.soft); ctx.restore(); }
  }
  ctx.restore();
}
async function sceneWheel(t) {
  await backdrop(t, 0.66);
  const th = theta(t), v = (theta(t + 0.004) - theta(t - 0.004)) / 0.008, ap = eo5(seg(t, WH, WH + 0.45));
  let z = lerp(0.8, 1, ap); for (const [a, b] of SP) z += 0.05 * eio(seg(t, a, b)) * (1 - eio(seg(t, b + 0.6, b + 1.2)));   // push in while it spins
  const [sx, sy] = shake(t, SP.map((s) => s[1]), 10, 0.3);
  ctx.save(); ctx.globalAlpha = ap; ctx.translate(540 + sx, 760 + sy); ctx.scale(z, z); ctx.translate(-540, -760);
  wheelAt(t, th, { v, d: flap(th), chase: SP.some(([a, b]) => t > a - 0.2 && t < b + 0.9) });
  SP.forEach(([, b], j) => { if (t > b && t < b + 0.7) blinkWedge(PRZ[j][0], th, t - b); });
  ctx.restore();
  PRZ.forEach((_, j) => prizeCard(t, j));
  meter(t); grain(t, 0.05);
}

// ---------- the scoreboard ----------
const LV = 0.6;   // last month's level
const barF = (t) => kf(t, [[15.6, 0], [16.05, 0.46, eo], [16.3, 0.5], [16.5, 0.74, eio], [wt(30) - 0.02, LV, eix]], lin) + (t > 15.6 && t < 16.5 ? Math.sin(t * 40) * 0.006 : 0);
function board(t) {
  const x = 60, y = 560, w = 960, h = 900;
  card(x - 20, y - 20, w + 40, h + 40, 54, COL.gr); bulbs(x - 20, y - 20, w + 40, h + 40, 54, t, SB + 0.1, { pop: 0.45, r: 6, gap: 40, chase: t < wt(30), hz: 10 });
  card(x, y, w, h, 34, COL.ob);
  T('Sales', x + 64, y + 118, { sz: 76, wt: 700, align: 'left' }); T('This month vs last month', x + 66, y + 176, { sz: 34, wt: 500, col: COL.mu, align: 'left' });
  const base = y + h - 140, top = y + 290, HB = base - top, bw = 250, xa = x + 170, xb = x + w - 170 - bw;
  ctx.fillStyle = COL.g3; ctx.fillRect(x + 60, base, w - 120, 4);
  card(xa, base - HB * LV, bw, HB * LV, 14, COL.g4);
  const f = barF(t); if (f > 0.003) card(xb, base - HB * f, bw, HB * f, 14, COL.soft);
  ctx.save(); ctx.setLineDash([18, 14]); ctx.strokeStyle = COL.mu; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + 60, base - HB * LV); ctx.lineTo(x + w - 60, base - HB * LV); ctx.stroke(); ctx.restore();
  T('Last month', xa + bw / 2, base + 72, { sz: 38, wt: 600, col: COL.mu }); T('This month', xb + bw / 2, base + 72, { sz: 38, wt: 600 });
  const xp = back(seg(t, BZ, BZ + 0.3), 2);   // the buzzer: a big cross stamped over the board
  if (xp > 0) at(x + w / 2, y + h / 2 + 40, lerp(1.6, 1, eo(seg(t, BZ, BZ + 0.25))), () => {
    ctx.lineCap = 'round'; for (const [c, lw] of [[COL.ob, 84], [COL.soft, 56]]) { ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(-210, -210); ctx.lineTo(210, 210); ctx.moveTo(210, -210); ctx.lineTo(-210, 210); ctx.stroke(); }
  }, 0, clamp(xp * 3));
}
async function sceneBoard(t) {
  await backdrop(t, 0.66);
  const sl = 1 - eo5(seg(t, SB, SB + 0.38)), z = 1 + 0.06 * eio(seg(t, 15.6, wt(30))) - 0.06 * eo(seg(t, wt(30), wt(30) + 0.3)), [sx, sy] = shake(t, [BZ], 18, 0.35);
  if (sl > 0) { ctx.save(); ctx.translate(-1080 * (1 - sl), 0); wheelAt(t, theta(SB), {}); prizeCard(t, 2); ctx.restore(); }   // the wheel leaves to the left
  ctx.save(); ctx.translate(1080 * sl + sx, sy); ctx.translate(540, 1010); ctx.scale(z, z); ctx.translate(-540, -1010); board(t); ctx.restore();
  meter(t); grain(t, 0.05);
}

// ---------- after the show ----------
async function sceneDark(t) {
  if (t < DK + 0.14) { ctx.fillStyle = COL.ob; ctx.fillRect(0, 0, W, H); return; }   // the show's lights go out
  await after(t, lerp(1, 0.16, eo(seg(t, DK + 0.14, DK + 0.9))));
  grain(t, 0.08); vignette(0.5);
}
async function sceneGoal(t) {   // the wheel comes back stopped on its purple slice; the other nine fall away
  await after(t, 0.58);
  const ap = eo5(seg(t, GO, GO + 0.35)), tf = wt(40) - 0.04, rim = 1 - eo(seg(t, tf, tf + 0.3)), th = -54;
  ctx.save(); ctx.globalAlpha = ap; ctx.translate(540, 1080); const s = lerp(0.7, 0.86, ap); ctx.scale(s, s); ctx.translate(-WX, -WY);
  if (rim > 0) { ctx.save(); ctx.globalAlpha *= rim; circle(WX, WY, R + 24, COL.gr, COL.g4, 3); ctx.restore(); }
  const ORD = [4, 0, 6, 2, 8, 3, 7, 1, 5];   // the order they let go
  [0, 2, 3, 4, 5, 6, 7, 8, 9].forEach((i, j) => {
    const d = seg(t, tf + ORD[j] * 0.035, tf + ORD[j] * 0.035 + 0.75), m = ((i * 36 + 18 + th - 90) * Math.PI) / 180; if (d >= 1) return;
    ctx.save(); ctx.globalAlpha *= 1 - seg(d, 0.55, 1); ctx.translate(WX + Math.cos(m) * 140 * d, WY + Math.sin(m) * 140 * d + 1900 * d * d); ctx.rotate(m + (j % 2 ? 1.6 : -1.6) * d); wedge(i); ctx.restore();
  });
  const g = 1 + 0.38 * eo5(seg(t, tf + 0.5, tf + 1.0));   // what is left grows: the one slice and the pointer
  ctx.save(); ctx.translate(WX, WY - 250); ctx.scale(g, g); ctx.translate(-WX, -(WY - 250));
  ctx.save(); ctx.translate(WX, WY); ctx.rotate(((36 + 18 + th - 90) * Math.PI) / 180); wedge(1); ctx.restore();
  if (rim > 0) { ctx.save(); ctx.globalAlpha *= rim; circle(WX, WY, 78, COL.ob, COL.soft, 6); ctx.restore(); }
  pointer(0); ctx.restore();
  ctx.restore();
  grain(t, 0.07);
}
const CROWD = (() => { const r = seeded(41), P = [];   // customers, seen from above: most of them in one place
  for (let i = 0; i < 46; i++) { const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 165; P.push([740 + Math.cos(a) * d * 1.3, 1270 + Math.sin(a) * d * 0.8, r()]); }
  for (let i = 0; i < 12; i++) P.push([110 + r() * 860, 840 + r() * 760, r()]);
  return P; })();
async function sceneWhere(t) {   // the light swings from an empty spot onto where the customers already are
  await after(t, 0.74);
  const m = eio(seg(t, wt(46) - 0.15, wt(48) - 0.05)), cx = lerp(300, 740, m), cy = lerp(1000, 1270, m), rx = 270, ry = 175, ap = eo5(seg(t, WR, WR + 0.35));
  ctx.save(); ctx.globalAlpha = ap;
  ctx.fillStyle = 'rgba(245,243,250,0.07)'; ctx.beginPath(); ctx.moveTo(520, 610); ctx.lineTo(560, 610); ctx.lineTo(cx + rx, cy); ctx.lineTo(cx - rx, cy); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(245,243,250,0.11)'; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(245,243,250,0.35)'; ctx.lineWidth = 3; ctx.stroke();
  circle(540, 610, 26, COL.soft);   // the lamp
  CROWD.forEach(([x, y, r], i) => { const p = popIn(t, WR + 0.05 + r * 0.45, 0.4, 1.8); if (p <= 0) return;
    const lit = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 1; circle(x, y, 12 * p, lit ? COL.soft : COL.g5); });
  ctx.restore();
  grain(t, 0.07);
}
const CK = [0, 1, 2, 3].map((i) => wt(50) + i * 0.4);   // four weeks, four checks
async function sceneWeek(t) {
  await after(t, 0.74);
  const ap = eo5(seg(t, WK, WK + 0.4));
  ctx.save(); ctx.globalAlpha = ap; ctx.translate(0, (1 - ap) * 40);
  card(190, 720, 700, 180, 36, 'rgba(23,23,30,0.95)', COL.g4, 3); icon('chart', 300, 810, 86, seg(t, WK + 0.1, WK + 0.7), { col: COL.soft, lw: 6 });
  T('One number', 390, 832, { sz: 64, wt: 700, align: 'left' });
  for (let i = 0; i < 4; i++) {
    const x = 60 + i * 250, y = 1010, p = popIn(t, WK + 0.12 + i * 0.06, 0.4, 1.6); if (p <= 0) continue;
    at(x + 105, y + 125, p, () => { card(-105, -125, 210, 250, 30, 'rgba(23,23,30,0.95)', COL.g4, 3); T(`Week ${i + 1}`, 0, -58, { sz: 36, wt: 600, col: COL.mu }); check(0, 38, 92, seg(t, CK[i], CK[i] + 0.28), COL.soft, 12); });
  }
  const u = eo5(seg(t, wt(55) - 0.05, wt(55) + 0.4)); if (u > 0) { ctx.fillStyle = COL.pu; ctx.fillRect(60, 1300, 960 * u, 8); }   // every week
  ctx.restore();
  grain(t, 0.07);
}
async function sceneOpen(t) {   // the stage before the show: the light comes on
  await stage(t, lerp(1.0, 1.05, eio(seg(t, 0, TI))), 540, 1100, 540, 1100, lerp(1, 0.1, eo(seg(t, 0.02, 0.16))));
  grain(t, 0.08); vignette(0.45);
}
function closeCard(t) {
  ctx.fillStyle = COL.ob; ctx.fillRect(0, 0, W, H);
  kline('Say it.', 540, 700, t, 0, { sz: 170, at: [wt(56) - 0.06, wt(57) - 0.06] }); stampTamm(t, T_TAMM - 0.04, 540, 1010, 'Tamm it.', 180);
  const p = popIn(t, T_TAMM + 0.12, 0.5, 1.6); if (p > 0) at(540, 1560, p * 0.5, () => ctx.drawImage(TAMM, -TAMM.width / 2, -TAMM.height / 2));
}

// ---------- captions (the prizes are their own cards) ----------
const CAPS = [
  { t0: 0.24, t1: TI, sz: 88, L: [{ s: 'Welcome back to…', i: 0 }] },
  { t0: 3.74, t1: WH - 0.02, y: 300, sz: 96, lh: 108, L: [{ s: 'Our contestant', i: 7 }, { s: 'runs a shop.', i: 9, hi: [2] }] },
  { t0: wt(12) - 0.1, t1: wt(15) - 0.12, sz: 110, L: [{ s: 'Spin the wheel!', i: 12 }] },
  { t0: wt(18) - 0.1, t1: wt(20) - 0.12, sz: 110, L: [{ s: 'Spin again!', i: 18 }] },
  { t0: wt(23) - 0.1, t1: wt(25) - 0.12, sz: 110, L: [{ s: 'And again…', i: 23 }] },
  { t0: wt(27) - 0.1, t1: wt(30) - 0.08, sz: 110, L: [{ s: 'And the sales?', i: 27, hi: [2] }] },
  { t0: wt(30) - 0.08, t1: DK - 0.02, sz: 100, L: [{ s: 'Same as last month.', i: 30, hi: [0] }] },
  { t0: wt(34) - 0.1, t1: GO - 0.02, y: 330, sz: 104, lh: 118, L: [{ s: 'Marketing isn’t', i: 34 }, { s: 'a game of luck.', i: 36, hi: [3] }] },
  { t0: wt(40) - 0.1, t1: WR - 0.02, sz: 112, L: [{ s: 'Set one goal.', i: 40, hi: [1] }] },
  { t0: wt(43) - 0.1, t1: WK - 0.02, y: 300, sz: 92, lh: 108, L: [{ s: 'Go where your customers', i: 43 }, { s: 'already are.', i: 47 }] },
  { t0: wt(49) - 0.1, t1: CL - 0.02, y: 300, sz: 88, lh: 104, L: [{ s: 'And check that one number', i: 49 }, { s: 'every week.', i: 54, hi: [0, 1] }] },
];

const REEL = {
  DUR: T_WIPE + 3.8, T_TAMM, T_WIPE, COVER: 3.05, images: ['tamm-cut.webp'],
  music: [{ f: 's943', ss: 0.25, at: 0, dur: SB + 0.95, fi: 0.08, stop: 0.55, db: -15 }],   // its first stab lands on "WHERE'S"; it grinds to a halt on "sales?"
  sfx: [['s2579', 0.0, 4], ['s485', 1.9, -12, { ss: 0.25, dur: 2.5, fo: 0.9 }],
    ['s961', SP[0][1] - 0.02, -15], ['s485', SP[0][1] + 0.3, -18, { ss: 1.2, dur: 1.3, fo: 0.6 }],
    ['s424', SP[1][1] + 0.3, -13, { dur: 1.5, fo: 0.6 }],
    ['s961', SP[2][1] - 0.02, -15], ['s437', SP[2][1] + 0.2, -16, { ss: 0.9, dur: 1.3, fo: 0.6 }],
    ['s954', BZ, -9], ['s469', BZ + 0.12, -14, { ss: 0.2, dur: 1.2, fo: 0.6 }], ['s2579', DK, 4]],
  init() { FACE = makeFace(); FACE2 = makeCanvas(FACE.width / 2, FACE.height / 2); FACE2.getContext('2d').drawImage(FACE, 0, 0, FACE2.width, FACE2.height); BK = makeCanvas(72, 128); TAMM = IMG['tamm-cut.webp']; },
  async draw(t) {
    if (t < TI) await sceneOpen(t);
    else if (t < VT) await sceneTitle(t);
    else if (t < WH) await sceneVT(t);
    else if (t < SB) await sceneWheel(t);
    else if (t < DK) await sceneBoard(t);
    else if (t < GO) await sceneDark(t);
    else if (t < WR) await sceneGoal(t);
    else if (t < WK) await sceneWhere(t);
    else if (t < CL) await sceneWeek(t);
    else closeCard(t);
    for (const C of CAPS) if (t >= C.t0 && t < C.t1) { scrim(0, 720, 0.62); caps(C.L, t, C.t1 - 0.22, { y: C.y ?? 330, sz: C.sz, lh: C.lh ?? 116 }); }
  },
  score(k) {
    const { osc, noise, hit, thud, whoosh, swish, pop, tick, chime, pad, pluck } = k;
    thud(0.02, 0.4);   // the stage light
    [wt(3), wt(5), wt(6)].forEach((t) => hit(t - 0.03, 0.5, 95)); thud(wt(4) - 0.03, 0.3);
    for (let i = 0; i < 14; i++) tick(wt(3) + i * 0.04, 2400 + i * 70, 0.025, (i / 13 - 0.5) * 0.9);   // the bulbs come on
    whoosh(3.26, 0.36, 0.22); swish(VT + 0.02, 0.25, 0.1); swish(4.62, 0.3, 0.1);
    for (const [a, b] of SP) { swish(a - 0.22, 0.2, 0.07, -0.2); whoosh(a - 0.02, 0.45, 0.16); chime(b + 0.02, 1318.5, 0.04); }
    let prev = Math.floor(theta(WH) / 36);   // a click for every peg that passes the pointer
    for (let t = WH; t < SB; t += 0.0015) { const c = Math.floor(theta(t) / 36); if (c !== prev) { noise(t, 0.012, 'bandpass', 3200, 2.2, 0.16, 0.0005, 0.05); osc('sine', 1650, 1200, t, 0.018, 0.035, 0.001, 0.05); prev = c; } }
    DRAIN.forEach((ts) => ts.forEach((t, j) => osc('square', 740 - j * 150, 520 - j * 120, t, 0.09, 0.022, 0.002, 0, 2400)));   // the budget drains
    whoosh(SB - 0.06, 0.34, 0.26, false);
    for (let t = 15.6, dt = 0.07; t < wt(30) - 0.04; t += dt, dt = Math.max(0.028, dt * 0.95)) noise(t, 0.05, 'bandpass', 1900, 0.9, 0.05 + 0.13 * seg(t, 15.6, 16.6), 0.001, (rnd(t * 9) - 0.5) * 0.3, 0, 0.2);   // drumroll
    osc('sine', 260, 560, 15.62, 1.25, 0.018, 0.4); osc('sawtooth', 560, 330, 16.5, 0.28, 0.012, 0.01, 0, 1400);   // the bar climbs… and drops back
    noise(wt(30) - 0.02, 1.1, 'highpass', 6500, 0.6, 0.07, 0.002); thud(BZ, 0.5);
    thud(DK, 0.7); osc('sine', 70, 40, DK, 1.0, 0.2);   // the lights go out
    pad(DK + 0.35, 'Am7', 2.4, 0.026); pad(GO, 'Fmaj7', 1.5, 0.026); pad(WR, 'C', 2.4, 0.026); pad(WK, 'G', 2.9, 0.026);
    for (let t = GO + 0.02, i = 0; t < CL - 0.1; t += 0.5, i++) pluck(t, [440, 523.25, 659.25, 523.25][i % 4], 0.03, i % 2 ? 0.2 : -0.2);
    for (let i = 0; i < 9; i++) swish(wt(40) - 0.04 + i * 0.035, 0.18, 0.05, (i / 8 - 0.5) * 0.8);   // nine slices fall away
    thud(wt(40) + 0.55, 0.25); pop(wt(42) - 0.02, 880, 0.09);
    whoosh(wt(46) - 0.15, 0.6, 0.14); chime(wt(47) + 0.25, 1046.5, 0.04);   // the light finds the customers
    CK.forEach((t, i) => pop(t + 0.02, 660 * Math.pow(1.122, i), 0.08));   // four weeks, four checks
    k.close(T_TAMM, T_WIPE, CL);
  },
};
