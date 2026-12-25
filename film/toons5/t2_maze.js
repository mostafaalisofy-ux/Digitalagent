// Toons5 reel 2: "You promised trainers" (English). He clicks an ad for trainers and lands in a maze: the homepage, with
// menus, banners and everything but the trainers. So he leaves. Every ad makes a promise; land people where it's kept:
// the trainers, the price, one button. Ink cartoon on paper; purple is the promise (the trainers, the seal, the tick).
const T_TAMM = wt(38), T_WIPE = T_TAMM + 1.25;
let TT = 0;
const HIM = { hair: 'curly', top: TN.b, bot: COL.g4 };

// ---------- props ----------
function trainer(x, y, s, col = COL.pu, rot = 0) {   // a plain side-view trainer, no marks
  at(x, y, s, () => {
    ctx.beginPath(); ctx.moveTo(-96, -6); ctx.lineTo(-92, -74); ctx.quadraticCurveTo(-70, -84, -50, -66); ctx.lineTo(-18, -100); ctx.quadraticCurveTo(-2, -106, 6, -92);
    ctx.lineTo(56, -46); ctx.quadraticCurveTo(104, -36, 108, -6); ctx.closePath(); ink(col, 7);
    [0, 1, 2].forEach((i) => line(-30 + i * 22, -82 + i * 16, -10 + i * 22, -70 + i * 16, 5, COL.soft));
    rr(-104, -12, 220, 30, 14); ink(COL.soft, 7);
  }, rot);
}
function adCard(x, y, s, o = {}) {   // the ad: an avatar, two bars, the trainers, a shop button
  at(x, y, s, () => {
    rr(-170, -230, 340, 460, 26); ink(COL.soft, 8);
    circle(-124, -186, 22, TN.c, COL.ob, 5); bar(-90, -196, 130, 13, TN.c); bar(-90, -172, 80, 11, TN.b);
    rr(-146, -140, 292, 250, 12); ink(TN.a, 5); trainer(0, 40 + (o.bob || 0), 1.15);
    rr(-146, 132, 292, 66, 33); ink(COL.ob, 0); line(-20, 165, 26, 165, 7, COL.soft); line(12, 150, 28, 165, 7, COL.soft); line(12, 180, 28, 165, 7, COL.soft);
  }, o.rot || 0, o.a ?? 1);
}
// a maze, carved once from a seeded walk: walls as segments in a 7 × 10 grid
const MZ = (() => { const C = 7, R = 10, r = seeded(5), seen = new Set(), wall = new Set(); for (let y = 0; y < R; y++) for (let x = 0; x < C; x++) { wall.add(`h${x},${y}`); wall.add(`v${x},${y}`); }
  const st = [[0, 0]]; seen.add('0,0'); while (st.length) { const [x, y] = st[st.length - 1], nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => [x + dx, y + dy, dx, dy]).filter(([a, b]) => a >= 0 && b >= 0 && a < C && b < R && !seen.has(`${a},${b}`));
    if (!nb.length) { st.pop(); continue; } const [a, b, dx, dy] = nb[Math.floor(r() * nb.length)]; if (dx === 1) wall.delete(`v${a},${b}`); if (dx === -1) wall.delete(`v${x},${y}`); if (dy === 1) wall.delete(`h${a},${b}`); if (dy === -1) wall.delete(`h${x},${y}`); seen.add(`${a},${b}`); st.push([a, b]); }
  return { C, R, wall }; })();
function maze(x0, y0, cell, p = 1, col = COL.ob, lw = 12) {
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath(); let i = 0;
  for (const w of MZ.wall) { i++; if (rnd(i * 1.7) > p * 1.2) continue; const [x, y] = w.slice(1).split(',').map(Number); if (w[0] === 'h') { if (y === 0 && x === 0) continue; ctx.moveTo(x0 + x * cell, y0 + y * cell); ctx.lineTo(x0 + (x + 1) * cell, y0 + y * cell); } else { ctx.moveTo(x0 + x * cell, y0 + y * cell); ctx.lineTo(x0 + x * cell, y0 + (y + 1) * cell); } }
  ctx.moveTo(x0 + MZ.C * cell, y0); ctx.lineTo(x0 + MZ.C * cell, y0 + MZ.R * cell); ctx.lineTo(x0, y0 + MZ.R * cell); ctx.stroke(); ctx.restore();
}
function browser(x, y, w, h) { rr(x, y, w, h, 24); ink(COL.soft, 8); ctx.save(); rr(x, y, w, h, 24); ctx.clip(); ctx.fillStyle = TN.b; ctx.fillRect(x, y, w, 70); ctx.restore(); line(x, y + 70, x + w, y + 70, 6); [0, 1, 2].forEach((i) => circle(x + 40 + i * 34, y + 35, 10, COL.soft, COL.ob, 4)); bar(x + 160, y + 22, w - 200, 26, COL.soft); }
function menuList(x, y, n, p) { if (p <= 0) return; const h = (n * 58 + 20) * eo(p); rr(x, y, 230, h, 12); ink(COL.soft, 6); ctx.save(); rr(x, y, 230, h, 12); ctx.clip(); for (let i = 0; i < n; i++) bar(x + 20, y + 26 + i * 58, 150 - (i * 37) % 60, 16, TN.c); ctx.restore(); }
function banner(x, y, w, h, p, seed) { if (p <= 0.001) return; at(x + w / 2, y + h / 2, back(p, 1.6), () => { rr(-w / 2, -h / 2, w, h, 14); ink(COL.g4, 7); ctx.save(); rr(-w / 2, -h / 2, w, h, 14); ctx.clip(); for (let i = -6; i < 12; i++) line(-w / 2 + i * 70, h / 2, -w / 2 + i * 70 + h, -h / 2, 22, COL.g5); ctx.restore(); burst(w * 0.3, 0, h * 0.42, 1, COL.soft, { seed, lw: 6 }); bar(-w / 2 + 30, -20, w * 0.38, 18, COL.soft); bar(-w / 2 + 30, 14, w * 0.24, 14, TN.c); }); }
function popup(x, y, w, h, p) { if (p <= 0.001) return; at(x, y, back(p, 2), () => { rr(-w / 2, -h / 2, w, h, 16); ink(COL.soft, 7); bar(-w / 2 + 26, -h / 2 + 34, w * 0.5, 16, TN.c); bar(-w / 2 + 26, -h / 2 + 64, w * 0.7, 12, TN.b); rr(-w / 2 + 26, h / 2 - 60, w * 0.45, 36, 18); ink(COL.g4, 0); line(w / 2 - 44, -h / 2 + 22, w / 2 - 22, -h / 2 + 44, 6); line(w / 2 - 22, -h / 2 + 22, w / 2 - 44, -h / 2 + 44, 6); }); }
function seal(x, y, r, p) { if (p <= 0.001) return; at(x, y, lerp(1.8, 1, eo(clamp(p))), () => { ctx.beginPath(); for (let i = 0; i <= 32; i++) { const a = (i / 32) * Math.PI * 2, k = i % 2 ? 0.88 : 1; ctx.lineTo(Math.cos(a) * r * k, Math.sin(a) * r * k); } ctx.closePath(); ink(COL.pu, 7); circle(0, 0, r * 0.68, null, COL.soft, 6); check(0, 4, r * 0.75, 1, COL.soft, 12); }, -0.15, clamp(p * 3)); }
function parachute(x, y, s, open) { at(x, y, s, () => { const w = 220 * open; line(-w * 0.9, -260, -40, -40, 4); line(w * 0.9, -260, 40, -40, 4); line(0, -300, 0, -40, 4); ctx.beginPath(); ctx.moveTo(-w, -250); ctx.quadraticCurveTo(0, -470 * open - 60, w, -250); ctx.quadraticCurveTo(w * 0.5, -280, 0, -260); ctx.quadraticCurveTo(-w * 0.5, -280, -w, -250); ink(TN.b, 7); }); }

// ---------- scenes ----------
async function sClick(lt) {   // 0: the ad, the finger, the click
  const t = TT, tc = wt(1), [sx, sy] = shake(t, [tc], 12);
  paper(); ctx.fillStyle = TN.a; ctx.fillRect(0, 1560, W, 360);
  ctx.save(); ctx.translate(sx, sy);
  focus(560, 1180, 540, seg(t, tc - 0.04, tc + 0.02) * (1 - seg(t, 1.2, 1.5)) * 0.5, 7);
  zoomAt(560, 1180, punch(t, [tc, wt(4)], 0.04), () => phone(560, 1180, 3.0, () => adCard(0, 0, 0.32, { bob: -Math.abs(Math.sin(t * 7)) * 8 })));
  const reach = eo(seg(t, 0, tc)), tap = Math.exp(-Math.max(0, t - tc) * 12) * (t > tc ? 1 : 0), hx = lerp(1150, 640, reach) - tap * 10, hy = lerp(1700, 1250, reach) + tap * 16;
  noodle([[1200, 2000], [1050, 1600], [hx + 60, hy + 50]], 46, TN.b); at(hx, hy, 2.4, () => hand('point', COL.soft, LW), -2.4);
  ctx.restore();
  guy(150, 2150, 2.0, { ...HIM, face: { mouth: 'grin', eyes: t > wt(4) ? 'heart' : null, look: [1, -0.6] } });
  says([{ s: 'He clicked for the trainers,', i: 0, hi: [4] }], t, 99, { y: 330, sz: 88 });
}
async function sMaze(lt) {   // 1: … and got a maze
  const t = TT, tm = wt(8), z = lerp(1.5, 1, eo5(seg(t, 1.62, tm + 0.3)));
  paper();
  zoomAt(540, 1150, z, () => {
    ctx.fillStyle = TN.a; ctx.fillRect(85, 540, 910, 1300); maze(85, 540, 130, 1);
    const k = seg(t, tm, tm + 0.6), lx = Math.sin(t * 9) > 0 ? 1 : -1;
    guy(540 - 65, 1210, 0.62, { ...HIM, f: lx, face: { mouth: 'wavy', eyes: t > tm ? 'spiral' : 'wide', brow: 1 }, sq: squash(t, 1.95, 0.18) });
    mark('?', 400, 850, 120 * popIn(t, tm, 0.3), 1, COL.ob, -0.2); mark('?', 640, 820, 90 * popIn(t, tm + 0.15, 0.3), 1, COL.ob, 0.25);
  });
  veil(0, 520, 0.95); says([{ s: 'He clicked for the trainers,', i: 0, hi: [4] }, { s: 'and got a maze.', i: 5, hi: [3] }], t, 99, { y: 300, sz: 80, lh: 100 });
}
async function sHome(lt) {   // 2: your homepage: menus, banners, everything but the trainers
  const t = TT, [tH, tM, tB, tE, tT] = [wt(10), wt(11), wt(12), wt(13), wt(16)];
  paper();
  const hits = [tM, tB, tB + 0.2, tE, tE + 0.12, tE + 0.24, tE + 0.36], [sx, sy] = shake(t, hits, 8, 0.22);
  ctx.save(); ctx.translate(sx, sy);
  browser(60, 520, 960, 1280);
  ctx.save(); rr(60, 590, 960, 1210, 0); ctx.clip();
  ctx.globalAlpha = 0.35; maze(110, 640, 120, 1, TN.c, 10); ctx.globalAlpha = 1;
  ctx.fillStyle = COL.soft; ctx.fillRect(60, 590, 960, 90); line(60, 680, 1020, 680, 6); bar(100, 620, 120, 30, COL.g4); [0, 1, 2, 3, 4].forEach((i) => bar(300 + i * 140, 626, 100, 18, TN.c));
  menuList(290, 690, 6, seg(t, tM - 0.1, tM + 0.25)); menuList(570, 690, 5, seg(t, tM + 0.05, tM + 0.4)); menuList(780, 690, 7, seg(t, tM + 0.15, tM + 0.5));
  banner(90, 960, 900, 260, seg(t, tB - 0.05, tB + 0.3), 3); banner(90, 1250, 600, 200, seg(t, tB + 0.15, tB + 0.5), 8);
  popup(720, 1360, 440, 300, seg(t, tE, tE + 0.3)); popup(330, 1500, 400, 260, seg(t, tE + 0.12, tE + 0.42));
  const ck = eo(seg(t, tE + 0.24, tE + 0.5)); ctx.fillStyle = COL.g3; ctx.fillRect(60, 1800 - 150 * ck, 960, 150); bar(100, 1800 - 110 * ck, 520, 18, TN.c); rr(760, 1800 - 116 * ck, 210, 60, 30); ink(COL.soft, 0);
  bubble(920, 1180, 150, 120, 960, 1290, back(seg(t, tE + 0.36, tE + 0.6), 2), () => { [-30, 0, 30].forEach((d) => circle(d, 0, 9, COL.ob)); });
  ctx.restore();
  const em = seg(t, tT - 0.1, tT + 0.25); if (em > 0) { ctx.save(); ctx.setLineDash([22, 16]); rr(380, 1080, 320, 230, 20); ink(COL.soft, 8); ctx.restore(); mark('?', 540, 1195, 150, back(em, 2)); }
  guy(540 + Math.sin(t * 4) * 20, 1770, 0.7, { ...HIM, f: Math.sin(t * 5) > 0 ? 1 : -1, face: { mouth: 'wavy', eyes: 'wide', brow: 1, look: [Math.sin(t * 7), -0.5] } });
  ctx.restore();
  veil(0, 500, 0.95);
  says([{ s: 'Your homepage:', i: 9, sz: 92 }, { s: 'menus, banners, everything', i: 11, sz: 76 }, { s: 'but the trainers.', i: 14, hi: [2], sz: 76 }], t, 99, { y: 230, lh: 96, sz: 76 });
}
async function sLeft(lt) {   // 3: so he left
  const t = TT, tl = wt(19), go = seg(t, tl - 0.35, tl + 0.9), off = seg(t, tl + 0.2, tl + 0.35);
  paper(); ctx.fillStyle = TN.a; ctx.fillRect(0, 1640, W, 280);
  phone(300, 1250, 2.2, () => { if (off < 1) { browser(-55, -108, 110, 214); banner(-50, -20, 100, 40, 1, 2); popup(0, 40, 80, 60, 1); } ctx.fillStyle = rgba(COL.gr, off); ctx.fillRect(-60, -110, 120, 220); });
  const x = lerp(540, 1250, go);
  guy(x, 1700, 1.5, { ...HIM, walk: t * 1.6, face: { mouth: 'flat', look: [1, 0], brow: -0.6, blink: 0.45 } });
  if (go > 0.05) speed(x - 140, 1450, 220, 300, 0, 0.7 * (1 - go), 5, 6, 6);
  says([{ s: 'So he left.', i: 17, hi: [2] }], t, 99, { y: 340 });
}
async function sPromise(lt) {   // 4: every ad makes a promise
  const t = TT, tA = wt(21), tP = wt(24);
  paper(); ctx.fillStyle = TN.a; ctx.fillRect(0, 1640, W, 280);
  const pa = back(seg(t, tA - 0.15, tA + 0.25), 1.8), raise = eo(seg(t, tP - 0.35, tP));
  if (pa > 0) {
    at(540, 1160, pa, () => {
      noodle([[-170, 40], [-260, 140], [-250, 300]], 24, COL.soft); circle(-250, 300, 22, COL.soft, COL.ob, 7);
      noodle([[170, -20], [270, -40 - 100 * raise], [300, -200 - 120 * raise]], 24, COL.soft); at(300, -200 - 120 * raise, 1.3, () => hand('open', COL.soft, LW), -Math.PI / 2);
      noodle([[-60, 230], [-70, 380]], 24, COL.g4); noodle([[60, 230], [70, 380]], 24, COL.g4); ell(-56, 390, 32, 16); ink(COL.ob, 0); ell(84, 390, 32, 16); ink(COL.ob, 0);
      adCard(0, 0, 1.1, { bob: -Math.abs(Math.sin(t * 6)) * 6 });
    });
  }
  seal(760, 1330, 110, seg(t, tP, tP + 0.22));
  guy(150, 1720, 1.0, { ...HIM, face: { mouth: t > tP ? 'smile' : 'flat', look: [1, -0.4] } });
  says([{ s: 'Every ad makes a promise.', i: 20, hi: [4] }], t, 99, { y: 340 });
}
async function sLand(lt) {   // 5: land people where it's kept
  const t = TT, tL = wt(25), tK = wt(29), d = seg(t, 10.9, tK), y = lerp(500, 1520, eo(d) * 0.4 + d * 0.6), [sx, sy] = shake(t, [tK], 10);
  paper(); ctx.fillStyle = TN.a; ctx.fillRect(0, 1640, W, 280);
  ctx.save(); ctx.translate(sx, sy);
  ctx.save(); ctx.translate(540, 1690); ctx.scale(1, 0.32); circle(0, 0, 340, COL.soft, COL.ob, 10); circle(0, 0, 230, null, COL.pu, 14); circle(0, 0, 110, COL.pu); ctx.restore();
  const sway = Math.sin(t * 3) * 0.08 * (1 - seg(t, tK - 0.3, tK));
  if (t < tK + 0.25) at(540, y - 110 * 1.25, 1.25, () => parachute(0, 0, 1, eo(seg(t, 10.9, tL + 0.2))), sway);
  guy(540, Math.min(y + 30, 1700), 1.25, { ...HIM, sq: squash(t, tK, 0.25), arms: t < tK ? [[2.6, 0.2], [2.6, -0.2]] : [[0.3, -0.3], [2.7, -0.2]], hands: ['fist', t < tK ? 'fist' : 'thumb'], face: { mouth: t < tK ? 'o' : 'grin', look: [0, 1] } });
  ctx.restore();
  says([{ s: "Land people where it's kept:", i: 25, hi: [4] }], t, 99, { y: 340 });
}
async function sPage(lt) {   // 6: the trainers, the price, one button; then the trainers are on his feet
  const t = TT, [tT, tP, tO, tB] = [wt(31), wt(33), wt(34), wt(35)], tap = tB + 0.12;
  paper(); ctx.fillStyle = TN.a; ctx.fillRect(0, 1700, W, 220);
  rr(250, 520, 600, 1150, 46); ink(COL.ob, 9); rr(274, 548, 552, 1094, 28); ink(COL.soft, 0);
  ctx.save(); rr(274, 548, 552, 1094, 28); ctx.clip(); ctx.fillStyle = TN.a; ctx.fillRect(274, 548, 552, 520);
  trainer(550, 900, 2.0 * back(seg(t, tT - 0.1, tT + 0.25), 1.8));
  const pp = back(seg(t, tP - 0.1, tP + 0.25), 2); if (pp > 0) at(400, 1170, pp, () => { ctx.beginPath(); ctx.moveTo(-90, -46); ctx.lineTo(70, -46); ctx.lineTo(110, 0); ctx.lineTo(70, 46); ctx.lineTo(-90, 46); ctx.closePath(); ink(COL.soft, 7); circle(70, 0, 10, COL.soft, COL.ob, 5); bar(-66, -10, 100, 20, COL.ob); }, -0.06);
  const bp = back(seg(t, tO - 0.05, tB + 0.2), 1.8), pr = Math.exp(-Math.max(0, t - tap) * 10) * (t > tap ? 1 : 0); if (bp > 0) at(550, 1450 + pr * 8, bp * (1 - pr * 0.06), () => { rr(-210, -60, 420, 120, 60); ink(COL.ob, 0); T('Buy', 0, 22, { sz: 62, col: COL.soft, dir: 'ltr' }); });
  check(745, 1180, 110, seg(t, tap + 0.05, tap + 0.3), COL.pu, 18);
  ctx.restore();
  const wear = t > tap + 0.2, hop = wear ? Math.abs(Math.sin((t - tap - 0.2) * 9)) * 70 : 0;
  guy(930, 1790 - hop, 1.3, { ...HIM, f: -1, face: { mouth: wear ? 'grin' : 'smile', eyes: wear ? 'happy' : null, look: [1, 0] }, arms: t > tB - 0.1 && t < tap + 0.2 ? [[0.1, -0.2], [1.5, -0.3]] : null, hands: ['fist', 'point'] });
  if (wear) [[-14, 0], [16, 4]].forEach(([hx, dy]) => at(930 - (hx + 14) * 1.3, 1786 - hop + dy, 1, () => { ctx.scale(-1, 1); trainer(0, 0, 0.42, COL.pu); }));
  veil(0, 500, 0.9);
  says([{ s: 'the trainers, the price,', i: 30, hi: [1] }, { s: 'one button.', i: 34 }], t, 99, { y: 290, sz: 84, lh: 100 });
}
async function sTag(lt) { tagline(TT, wt(36), T_TAMM); }

const SCENES = [[0, sClick], [1.62, sMaze, 'pop'], [3.2, sHome, 'whip'], [7.8, sLeft, 'whip'], [9.0, sPromise, 'whip'], [10.85, sLand, 'whip'], [12.95, sPage, 'pop'], [15.86, sTag]];

const REEL = {
  DUR: T_WIPE + 3.8, T_TAMM, T_WIPE, COVER: 0.95, images: ['tamm-cut.webp'],
  init() { TAMM = makeSticker(IMG['tamm-cut.webp'], 16); },
  async draw(t) { TT = t; await play(t, SCENES); },
  score(k) {
    const { osc, noise, kick, hat, snap, bass, pluck, pop, swish, thud, hit, chime, tick, stab, clap, whoosh, RT } = k, B = 0.52;
    const boing = (t, p = 0.1) => osc('sine', 180, 620, t, 0.28, p, 0.004), slide = (t, d, a, b, p = 0.05) => osc('sine', a, b, t, d, p, d * 0.3);
    const prog = ['A', 'F', 'C', 'G'];
    for (let b = 0, t = 1.62; t < T_TAMM - 1.0; b++, t += B) {
      kick(t, b % 2 === 0 ? 0.5 : 0.3); if (b % 2 === 1) clap(t, 0.12); hat(t + B / 2, 0.05); hat(t + B * 0.75, 0.025);
      const ch = prog[Math.floor(b / 4) % 4]; bass(t, RT[ch] * 2, 0.14, 0.17); bass(t + B * 0.5, RT[ch] * 4, 0.08, 0.07);
      if (b % 2 === 0) pluck(t + B * 0.25, k.CH[ch][(b / 2) % 3] * 2, 0.03, -0.3);
    }
    tick(wt(1), 2400, 0.09); hit(wt(1), 0.5); boing(wt(4)); swish(1.55, 0.3, 0.3); whoosh(1.62, 0.35, 0.3, false); slide(wt(8) - 0.2, 0.6, 900, 250, 0.05);
    [3.2, 7.8, 9.0, 10.85].forEach((t) => swish(t - 0.05, 0.2, 0.3)); pop(12.95, 300, 0.08);
    const H = [wt(11), wt(11) + 0.15, wt(11) + 0.25, wt(12), wt(12) + 0.2, wt(13), wt(13) + 0.12, wt(13) + 0.24, wt(13) + 0.36]; H.forEach((t, i) => pop(t, 380 + i * 60, 0.09, (i % 3 - 1) * 0.4)); thud(wt(12), 0.4);
    pop(wt(16), 250, 0.12); for (let i = 0; i < 6; i++) tick(wt(19) - 0.3 + i * 0.22, 900, 0.05); thud(wt(19) + 0.25, 0.4);
    pop(wt(21), 500, 0.1); thud(wt(24), 0.6); chime(wt(24) + 0.05, 1046.5, 0.05);
    slide(10.9, 1.4, 1200, 500, 0.03); thud(wt(29), 0.7);
    pop(wt(31), 600, 0.1); pluck(wt(31), 659.25, 0.07); pop(wt(33), 700, 0.1); pluck(wt(33), 783.99, 0.07); pop(wt(34), 800, 0.1); pluck(wt(35), 1046.5, 0.07);
    tick(wt(35) + 0.12, 2000, 0.08); chime(wt(35) + 0.17, 1567.98, 0.06); [0, 1, 2].forEach((i) => boing(wt(35) + 0.32 + i * 0.35, 0.05));
    k.close(T_TAMM, T_WIPE, T_TAMM - 1);
  },
};
