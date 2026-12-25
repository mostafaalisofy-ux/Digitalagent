// Toons5 reel 3: «اللي زارك وراح» (Arabic). A visitor walks in, looks, walks out, and the shop just waves goodbye. He was
// interested, then life got in the way: the phone rang, the pot boiled over, he forgot. Remind him gently, with the same
// product he liked, and make the way back easy. Ink cartoon on paper; purple is the thing he liked (the headphones).
const T_TAMM = wt(27), T_WIPE = T_TAMM + 1.25;
let TT = 0;
const VIS = { hair: 'short', glasses: true, top: COL.g4, bot: COL.gr };
const SHOP = { hair: 'scarf', hairCol: TN.c, top: TN.b, bot: COL.g4 };

// ---------- props ----------
function cans(x, y, s, col = COL.pu, rot = 0) {   // headphones
  at(x, y, s, () => { ctx.beginPath(); ctx.arc(0, 0, 80, Math.PI * 1.05, Math.PI * 1.95); ctx.lineCap = 'round'; ctx.strokeStyle = COL.ob; ctx.lineWidth = 34; ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = 20; ctx.stroke();
    [-1, 1].forEach((d) => { rr(d * 80 - 26, -10, 52, 84, 22); ink(col, 7); }); }, rot);
}
function cloud(x, y, w, h, p, fn, tail) {   // a thought cloud; tail = [x, y] of the thinker
  if (p <= 0.001) return; const C = Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * Math.PI * 2; return [Math.cos(a) * w * 0.4, Math.sin(a) * h * 0.38, Math.min(w, h) * 0.28]; });
  at(x, y, p, () => { C.forEach(([cx, cy, r]) => { circle(cx, cy, r, null, COL.ob, 14); }); ell(0, 0, w * 0.42, h * 0.4); ink(COL.ob, 14);
    C.forEach(([cx, cy, r]) => circle(cx, cy, r, COL.soft)); ell(0, 0, w * 0.42, h * 0.4); ctx.fillStyle = COL.soft; ctx.fill(); if (fn) fn(); });
  if (tail) [0.35, 0.62, 0.82].forEach((k, i) => circle(lerp(x, tail[0], k), lerp(y + h * 0.45, tail[1], k), (20 - i * 5) * p, COL.soft, COL.ob, 6));
}
function shopRoom(doorOpen = 0) {   // inside the shop: a shelf, the counter wall, the door on the right
  paper(); ctx.fillStyle = TN.a; ctx.fillRect(0, 1620, W, 300); line(0, 1620, W, 1620, 6);
  ctx.fillStyle = TN.b; ctx.fillRect(880, 620, 200, 1000); ctx.fillStyle = TN.c; ctx.fillRect(900, 650, 180, 970);
  const sw = eo(doorOpen); ctx.fillStyle = TN.a; ctx.fillRect(900, 650, 180 * sw, 970); line(900 + 180 * sw, 650, 900 + 180 * sw, 1620, 6, COL.g5);
  ctx.beginPath(); ctx.arc(930, 600, 26, Math.PI, 0); ink(COL.soft, 6); line(930, 560, 930, 574, 5);
  rr(60, 900, 380, 26, 6); ink(TN.c, 6); rr(60, 1200, 380, 26, 6); ink(TN.c, 6);
  rr(100, 820, 120, 80, 14); ink(TN.b, 6); rr(260, 810, 110, 90, 50); ink(TN.c, 6);
}
function building(x, w, h, col, seed) { ctx.fillStyle = col; ctx.fillRect(x, 1560 - h, w, h); for (let r = 0; r < Math.floor(h / 140); r++) for (let c = 0; c < Math.floor(w / 110); c++) { ctx.fillStyle = TN.a; ctx.fillRect(x + 30 + c * 110, 1560 - h + 40 + r * 140, 60, 80); } }
function stove(x, y) { rr(x - 260, y, 520, 360, 16); ink(TN.b, 8); rr(x - 260, y - 30, 520, 40, 12); ink(TN.c, 8); circle(x - 160, y + 80, 22, TN.c, COL.ob, 6); circle(x + 160, y + 80, 22, TN.c, COL.ob, 6); rr(x - 180, y + 150, 360, 160, 12); ink(TN.a, 6); }
function pot(x, y, s, boil, t) {
  at(x, y, s, () => {
    if (boil > 0) { const k = eo(boil); ctx.beginPath(); ctx.moveTo(-150, -150); for (let i = 0; i <= 8; i++) ctx.quadraticCurveTo(-150 + i * 37.5 - 18, -150 - 60 * k - (i % 2) * 30 * k, -150 + i * 37.5, -150 - 20 * k); ctx.lineTo(150, -150); ink(COL.soft, 7);
      [[-160, 1], [150, -1]].forEach(([dx, d]) => { ctx.beginPath(); ctx.moveTo(dx, -150); ctx.quadraticCurveTo(dx - d * 40, -60, dx - d * 30, 40 * k); ctx.quadraticCurveTo(dx - d * 10, -40, dx + d * 10, -150); ink(COL.soft, 7); }); }
    rr(-160, -150, 320, 170, 30); ink(COL.g4, 8); rr(-200, -132, 44, 22, 10); ink(COL.g4, 6); rr(156, -132, 44, 22, 10); ink(COL.g4, 6);
    const lid = boil > 0 ? Math.abs(Math.sin(t * 22)) * 40 : 0; at(0, -160 - lid, 1, () => { ell(0, 0, 150, 26); ink(COL.g5, 7); circle(0, -30, 16, COL.g5, COL.ob, 6); }, boil > 0 ? Math.sin(t * 17) * 0.12 : 0);
  });
}
function rings(x, y, p, t) { if (p <= 0) return; for (let i = 0; i < 3; i++) { const r = 40 + i * 30 + ((t * 120) % 30); ctx.save(); ctx.globalAlpha *= p * (1 - i * 0.25); [-1, 1].forEach((d) => { ctx.beginPath(); ctx.arc(x, y, r, d > 0 ? -0.6 : Math.PI - 0.6, d > 0 ? 0.6 : Math.PI + 0.6); ink(null, 7); }); ctx.restore(); } }
function plane(x, y, s, rot) { at(x, y, s, () => { ctx.beginPath(); ctx.moveTo(90, 0); ctx.lineTo(-80, -50); ctx.lineTo(-40, 0); ctx.closePath(); ink(COL.soft, 6); ctx.beginPath(); ctx.moveTo(90, 0); ctx.lineTo(-40, 0); ctx.lineTo(-70, 44); ctx.closePath(); ink(TN.b, 6); }, rot); }

// ---------- scenes ----------
async function sZip(lt) {   // 0: in, a look, out
  const t = TT, [tIn, tSee, tOut] = [wt(0), wt(1), wt(2)];
  shopRoom(seg(t, tIn - 0.2, tIn) * (1 - seg(t, tIn + 0.2, tIn + 0.5)) + seg(t, tOut, tOut + 0.15) * (1 - seg(t, tOut + 0.4, tOut + 0.8)));
  cans(250, 1145, 0.75 * (1 + squash(t, tSee, 0.3)));
  const xin = lerp(1180, 520, eo5(seg(t, tIn - 0.15, tIn + 0.2))), xout = lerp(0, 760, ei(seg(t, tOut - 0.05, tOut + 0.25))), x = xin + xout;
  const inn = t > tIn - 0.15, look = seg(t, tSee - 0.1, tSee + 0.1);
  if (inn && x < 1250) {
    guy(x, 1680, 1.55, { ...VIS, f: t > tOut - 0.05 ? 1 : -1, lean: t > tOut - 0.05 ? 0.25 : 0.06 * look, walk: t < tIn + 0.2 || t > tOut ? t * 3 : null, face: { mouth: look > 0 && t < tOut ? 'o' : 'flat', eyes: look > 0 && t < tOut ? 'wide' : null, look: [1, 0.2] } });
    if (t < tIn + 0.2) speed(x + 260, 1300, 300, 400, 0, 1, 2, 7, 7); if (t > tOut - 0.05 && t < tOut + 0.4) speed(x - 300, 1300, 300, 400, Math.PI, 1, 3, 7, 7);
  }
  if (t > tOut + 0.15 && t < tOut + 0.7) { const u = (t - tOut - 0.15) / 0.55; [0, 1, 2].forEach((i) => circle(1000 + i * 30, 1560 - i * 40, (50 - i * 8) * (1 - u), TN.b, COL.ob, 5)); }
  mark('!', 380, 830, 140, popIn(t, tSee, 0.25) * (1 - seg(t, tOut - 0.1, tOut)), COL.ob, 0.1);
  slam('دخل، شاف، وطلع.', 540, 380, t, 0, { sz: 140, at: [tIn - 0.05, tSee - 0.05, tOut - 0.05], hi: [2], col: COL.ob, hic: COL.pu });
}
async function sBye(lt) {   // 1: and you said: goodbye?
  const t = TT, tB = wt(6);
  shopRoom(Math.max(0, 1 - seg(t, 2.45, 3.0)) * 0.6);
  rr(-40, 1330, 760, 600, 20); ink(TN.b, 8);
  const wave = Math.sin(t * 14) * 0.35;
  guy(400, 1660, 1.9, { ...SHOP, f: 1, face: { mouth: 'grin', eyes: 'happy', look: [1, 0] }, arms: [[0.1, -0.2], [2.7 + wave, -0.5]], hands: ['fist', 'fist'],
    holdF: () => { ctx.beginPath(); ctx.moveTo(0, -10); ctx.quadraticCurveTo(60 + wave * 40, -40, 110, 20 + wave * 30); ctx.quadraticCurveTo(70, 40, 30, 70 + wave * 20); ctx.closePath(); ink(COL.soft, 6); } });
  rr(-40, 1330, 760, 600, 20); ink(TN.b, 8); line(0, 1420, 700, 1420, 6, TN.c);
  says([{ s: 'وانت قلت:', i: 3 }, { s: 'مع السلامة؟', i: 5, hi: [1], sz: 128 }], t, 99, { y: 330, lh: 150 });
}
async function sStreet(lt) {   // 2: whoever visited is interested …  3: … but got busy
  const t = TT, tI = wt(9), tBusy = wt(11), scroll = (t - 4.4) * 260;
  paper(); ctx.fillStyle = TN.a; ctx.fillRect(0, 1560, W, 360); line(0, 1560, W, 1560, 6);
  for (let i = -1; i < 5; i++) { const x = ((i * 380 + scroll) % 1900) - 380; building(x, 300, 560 + (i * 137) % 300, i % 2 ? TN.b : TN.a, i); }
  const stop = seg(t, tBusy - 0.3, tBusy);
  guy(560, 1700, 1.6, { ...VIS, f: -1, walk: stop < 1 ? t * 1.6 : null, face: { mouth: t > tI ? 'grin' : 'smile', eyes: t > tI && t < tBusy ? 'heart' : t > tBusy ? 'wide' : null, look: [0.3, -0.6], brow: t > tBusy ? 1 : null },
    arms: t > tBusy ? [[1.3, -0.9], [1.4, -1.0]] : null });
  const cp = popIn(t, wt(7) - 0.1, 0.4) * (1 - ei(seg(t, tBusy + 0.1, tBusy + 0.3)));
  cloud(720, 860, 420, 300, cp, () => cans(0, -10, 0.85), [600, 1100]);
  if (t > tBusy + 0.1 && t < tBusy + 0.6) { const u = (t - tBusy - 0.1) / 0.5; [0, 1, 2, 3].forEach((i) => circle(720 + Math.cos(i * 1.7) * 160 * u, 860 + Math.sin(i * 1.7) * 120 * u, 40 * (1 - u), COL.soft, COL.ob, 5)); }
  const stack = [['box', 0], ['box', 0.12], ['bag', 0.24], ['paper', 0.34]];
  stack.forEach(([k, d], i) => { const p = seg(t, tBusy + d, tBusy + d + 0.18); if (p <= 0) return; const y = lerp(300, 1290 - i * 90, eo5(p)); at(440, y, 1, () => { if (k === 'box') { rr(-110, -45, 220, 90, 8); ink(TN.c, 7); line(-110, -10, 110, -10, 5); } if (k === 'bag') { rr(-80, -50, 160, 100, 10); ink(TN.b, 7); ctx.beginPath(); ctx.arc(0, -50, 30, Math.PI, 0); ink(null, 6); } if (k === 'paper') { rr(-90, -30, 180, 60, 4); ink(COL.soft, 6); bar(-60, -6, 110, 12, TN.c); } }, (rnd(i) - 0.5) * 0.2); });
  veil(0, 560, 0.95);
  if (t < tBusy - 0.25) says([{ s: 'اللي زارك مهتم،', i: 7, hi: [2] }], t, tBusy - 0.45, { y: 340 });
  else says([{ s: 'بس انشغل.', i: 10, hi: [1], sz: 128 }], t, 99, { y: 360 });
}
async function sRing(lt) {   // 4: the phone rang
  const t = TT, tR = wt(13), buzz = t > wt(12) - 0.1 ? Math.sin(t * 90) * 12 : 0;
  paper(); ctx.fillStyle = TN.a; ctx.fillRect(0, 1640, W, 280);
  guy(800, 2150, 2.3, { ...VIS, f: -1, face: { mouth: 'o', eyes: 'wide', look: [1, 0.6], brow: 1 }, arms: [[0.1, -0.2], [1.5, -0.7]], hands: ['fist', 'fist'],
    holdF: () => phone(-20 + buzz / 2.3, -60, 0.9, () => { ctx.fillStyle = COL.g3; ctx.fillRect(-60, -110, 120, 220); circle(0, -30, 26, TN.c, COL.soft, 4); rr(-34, 60, 68, 30, 15); ink(COL.soft, 0); }) });
  rings(330 + buzz, 1150, seg(t, wt(12) - 0.1, wt(12)), t);
  says([{ s: 'الجوال رن،', i: 12, hi: [1], sz: 128 }], t, 99, { y: 360 });
}
async function sPot(lt) {   // 5: the pot boiled over
  const t = TT, tF = wt(15), [sx, sy] = shake(t, [tF], 12);
  paper(); ctx.fillStyle = TN.a; ctx.fillRect(0, 1700, W, 220);
  ctx.save(); ctx.translate(sx, sy);
  zoomAt(330, 1700, 1.3, () => { stove(420, 1340); pot(420, 1310, 1.15, seg(t, tF - 0.15, tF + 0.2), t); });
  ctx.restore();
  const run = seg(t, 8.25, tF + 0.3);
  guy(lerp(1300, 900, eo(run)), 1780, 1.5, { ...VIS, f: -1, walk: run < 1 ? t * 2.4 : null, lean: 0.12, face: { mouth: 'wavy', eyes: 'wide', brow: 1, look: [1, 0.3] }, arms: [[0.4, -0.3], [2.6, -2.3]], hands: ['fist', 'fist'], holdF: () => phone(10, -40, 0.4) });
  sweat(1010, 1060, 1.6, seg(t, tF, tF + 0.1));
  says([{ s: 'القدر فار،', i: 14, hi: [1], sz: 128 }], t, 99, { y: 360 });
}
function sofa() { rr(70, 1060, 940, 560, 80); ink(TN.c, 8); rr(120, 1360, 840, 240, 46); ink(TN.b, 7); rr(30, 1220, 130, 400, 60); ink(TN.c, 8); rr(920, 1220, 130, 400, 60); ink(TN.c, 8); }
async function sForgot(lt) {   // 6: and forgot. 7: remind him gently, with the same product he liked
  const t = TT, tF = wt(16), [tG, tP, tL] = [wt(18), wt(20), wt(22)];
  paper(); ctx.fillStyle = TN.a; ctx.fillRect(0, 1620, W, 300); sofa();
  const land = seg(t, tG - 0.7, tG + 0.05), up = t > tL;
  guy(560, 1590, 1.75, { ...VIS, f: -1, legs: [1.4, 1.5], lean: up ? 0 : -0.1, face: { mouth: up ? 'grin' : 'flat', eyes: up ? 'heart' : t < tG + 0.2 ? 'shut' : null, look: [1, 0.8] },
    arms: [[0.3, -0.3], [0.4, 1.7]], hands: ['fist', 'fist'], holdF: () => { if (t > tG) phone(0, 30, 0.75, () => { const pp = back(seg(t, tP - 0.1, tP + 0.25), 2); ctx.fillStyle = TN.a; ctx.fillRect(-60, -110, 120, 220); if (pp > 0) { rr(-48 * pp, -70 * pp, 96 * pp, 140 * pp, 10); ink(COL.soft, 5); cans(0, -8, 0.32 * pp); } }); } });
  const ce = seg(t, tF - 0.2, tF + 0.1) * (1 - seg(t, tF + 0.5, tF + 0.75)); if (ce > 0) { ctx.save(); ctx.setLineDash([18, 16]); cloud(380, 800, 380, 260, ce, null, [470, 1000]); ctx.restore(); mark('…', 380, 790, 120, ce); }
  if (land < 1 && t > tG - 0.7) { const x = lerp(-120, 420, eo(land)), y = lerp(700, 1150, land) + Math.sin(land * Math.PI * 2) * 40; plane(x, y, 1.3, 0.25 + Math.cos(land * Math.PI * 2) * 0.15); }
  if (t < tG - 0.3) says([{ s: 'ونسي.', i: 16, hi: [0], sz: 140 }], t, tG - 0.5, { y: 380 });
  else { veil(0, 600, 0.95); says([{ s: 'ذكّره بلطف،', i: 17, hi: [1] }, { s: 'بنفس المنتج اللي عجبه،', i: 19, hi: [1] }], t, 99, { y: 300, lh: 120 }); }
}
async function sBack(lt) {   // 8: make the way back easy
  const t = TT, tE = wt(24), tS = wt(25);
  shopRoom(eo(seg(t, 12.85, 13.1)));
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = COL.pu; ctx.lineWidth = 16; ctx.setLineDash([30, 24]); ctx.beginPath(); ctx.moveTo(1080, 1700); ctx.lineTo(lerp(1080, 300, eo(seg(t, 12.9, tE))), 1700); ctx.stroke(); ctx.restore();
  guy(470, 1640, 1.3, { ...SHOP, f: 1, face: { mouth: 'grin', eyes: t > tS ? 'happy' : null, look: [1, 0] }, arms: [[0.1, -0.2], [2.5 + Math.sin(t * 12) * 0.2, -0.3]], hands: ['fist', 'open'] });
  const w = seg(t, tE - 0.2, tS - 0.05), x = lerp(1250, 760, eo(w)), got = t > tS;
  guy(x, 1680, 1.5, { ...VIS, f: -1, walk: w > 0 && w < 1 ? t * 2 : null, face: { mouth: got ? 'grin' : 'smile', eyes: got ? 'happy' : null, look: [1, 0] }, extraHead: got ? () => cans(-4, -36, 1.0 * back(seg(t, tS, tS + 0.25), 2)) : null });
  cans(250, 1145, 0.75 * (1 - seg(t, tS - 0.1, tS)));
  says([{ s: 'وخلّ الرجعة سهلة.', i: 23, hi: [2] }], t, 99, { y: 340 });
}
async function sTag(lt) { tagline(TT, wt(26), T_TAMM); }

const SCENES = [[0, sZip], [2.45, sBye, 'pop'], [4.45, sStreet, 'whip'], [7.0, sRing, 'pop'], [8.25, sPot, 'whip'], [9.35, sForgot, 'whip'], [12.85, sBack, 'whip'], [14.5, sTag]];

const REEL = {
  DUR: T_WIPE + 3.8, T_TAMM, T_WIPE, COVER: 1.3, images: ['tamm-cut.webp'],
  init() { TAMM = makeSticker(IMG['tamm-cut.webp'], 16); },
  async draw(t) { TT = t; await play(t, SCENES); },
  score(k) {
    const { osc, noise, kick, hat, snap, bass, pluck, pop, swish, thud, hit, chime, tick, clap, whoosh, RT } = k, B = 0.5;
    const boing = (t, p = 0.1) => osc('sine', 180, 620, t, 0.28, p, 0.004), slide = (t, d, a, b, p = 0.05) => osc('sine', a, b, t, d, p, d * 0.3);
    const prog = ['F', 'C', 'G', 'A'];
    for (let b = 0, t = 2.45; t < T_TAMM - 1.0; b++, t += B) {
      kick(t, b % 2 === 0 ? 0.45 : 0.28); if (b % 2 === 1) snap(t, 0.15); hat(t + B / 2, 0.045);
      const ch = prog[Math.floor(b / 4) % 4]; bass(t, RT[ch] * 2, 0.16, 0.15); if (b % 4 === 3) bass(t + B / 2, RT[ch] * 3, 0.1, 0.08);
      if (b % 2 === 0) pluck(t, k.CH[ch][(b / 2) % 3] * 2, 0.03, 0.25);
    }
    chime(wt(0) - 0.15, 2637, 0.05); whoosh(wt(0) - 0.2, 0.3, 0.3, true); pop(wt(1), 800, 0.1); whoosh(wt(2) - 0.05, 0.3, 0.35, false); thud(wt(2) + 0.2, 0.35); chime(wt(2) + 0.1, 2637, 0.04);
    for (let i = 0; i < 6; i++) pluck(wt(6) - 0.1 + i * 0.09, [783.99, 659.25, 523.25, 659.25, 783.99, 1046.5][i], 0.04);
    [4.45, 8.25, 9.35, 12.85].forEach((t) => swish(t - 0.05, 0.2, 0.3)); [2.45, 7.0].forEach((t) => pop(t, 300, 0.08));
    pop(wt(7), 600, 0.1); chime(wt(9), 1318.5, 0.04); noise(wt(11) + 0.1, 0.15, 'bandpass', 1500, 1, 0.2); [0, 0.12, 0.24, 0.34].forEach((d) => thud(wt(11) + d + 0.15, 0.3));
    for (let i = 0; i < 10; i++) { osc('square', 1300, 1300, wt(12) + i * 0.07, 0.04, 0.02, 0.002, 0, 3000); } for (let i = 0; i < 10; i++) osc('square', 1300, 1300, wt(13) + 0.1 + i * 0.07, 0.04, 0.02, 0.002, 0, 3000);
    noise(wt(15) - 0.1, 0.6, 'bandpass', 2500, 0.8, 0.12, 0.2); for (let i = 0; i < 8; i++) tick(wt(15) + i * 0.05, 900 + (i % 2) * 300, 0.06);
    slide(wt(16), 0.6, 523.25, 261.63, 0.04); slide(wt(18) - 0.7, 0.75, 400, 900, 0.03); pop(wt(18), 900, 0.08); pop(wt(20), 700, 0.1); pluck(wt(20), 783.99, 0.06); chime(wt(22), 1567.98, 0.05);
    for (let i = 0; i < 4; i++) tick(wt(24) - 0.2 + i * 0.2, 900, 0.05); chime(wt(25), 2093, 0.06); boing(wt(25) + 0.05, 0.05);
    k.close(T_TAMM, T_WIPE, T_TAMM - 1);
  },
};
