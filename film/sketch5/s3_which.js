// Sketch5 reel 3: «أي إعلان باع؟» (Arabic). Five ads are running and orders are coming in… but which ad sold? If you
// don't know, you split your money between them equally, and pay for the ones that don't sell. Tag every link, follow
// the order until it completes, then put your money on the one that sells. Whiteboard: five ad cards, arrows into a
// basket of orders that tangle into a knot; the money is split into five equal piles and four of them sink; the eraser
// clears the board, every card gets a tag, a purple trail runs from one tag to the cart and the receipt; the coins move
// to the card that sells.
const T_TAMM = wt(36), T_WIPE = T_TAMM + 1.25;
const CX = [130, 335, 540, 745, 950], CT = 560, CW = 170, CH = 230, WIN = 3;
const T_E1 = 5.98, D_E1 = 0.5, T_E2 = 10.92, D_E2 = 0.45;
const tD = (k) => wt(14) + k * 0.11, BASE = 1240, STK = 540;
const LOSERS = [0, 1, 2, 4], tHole = (n) => wt(18) + 0.1 + n * 0.09, tSink = (n) => wt(19) + 0.05 + n * 0.12;
const tHop = (k) => wt(30) + k * 0.13, PX2 = 850, PB2 = 1150, SX = 150, SB = 1400;
const CAM = [[0, { x: 540, y: 900, z: 1 }], [6.0, { x: 540, y: 900, z: 1 }], [6.6, { x: 540, y: 1010, z: 1 }], [16.85, { x: 540, y: 1010, z: 1 }], [17.2, { x: 1800, y: 960, z: 1 }]];

// the five products, one per ad card
function prodIcon(i, cx, cy) {
  if (i === 0) return [poly([[cx - 40, cy - 34], [cx - 34, cy + 40], [cx + 30, cy + 40], [cx + 36, cy - 34]], { seed: 11 }), L(cx - 44, cy - 34, cx + 40, cy - 34, { seed: 12 }), ARC(cx + 36, cy + 2, 20, -Math.PI / 2, Math.PI / 2, { seed: 13 })];
  if (i === 1) return [poly([[cx - 15, cy - 44], [cx - 32, cy - 44], [cx - 58, cy - 22], [cx - 45, cy - 4], [cx - 33, cy - 12], [cx - 33, cy + 42], [cx + 33, cy + 42], [cx + 33, cy - 12], [cx + 45, cy - 4], [cx + 58, cy - 22], [cx + 32, cy - 44], [cx + 15, cy - 44]], { seed: 21 }), ARC(cx, cy - 44, 15, 0, Math.PI, { seed: 22 })];
  if (i === 2) return [E(cx, cy, 30, 30, { seed: 31 }), L(cx - 15, cy - 28, cx - 15, cy - 54, { seed: 32 }), L(cx + 15, cy - 28, cx + 15, cy - 54, { seed: 33 }), L(cx - 15, cy + 28, cx - 15, cy + 54, { seed: 34 }), L(cx + 15, cy + 28, cx + 15, cy + 54, { seed: 35 }), L(cx, cy, cx, cy - 18, { w: 6, ov: 0 }), L(cx, cy, cx + 13, cy + 6, { w: 6, ov: 0 })];
  if (i === 3) return [ARC(cx, cy + 6, 44, Math.PI * 1.05, Math.PI * 1.95, { seed: 41 }), R(cx - 56, cy + 2, 24, 44, { r: 9, seed: 42 }), R(cx + 32, cy + 2, 24, 44, { r: 9, seed: 43 })];
  return [poly([[cx - 30, cy + 2], [cx + 30, cy + 2], [cx + 22, cy + 46], [cx - 22, cy + 46], [cx - 30, cy + 2]], { seed: 51 }), poly([[cx, cy + 2], [cx - 6, cy - 22], [cx - 28, cy - 44]], { smooth: true, seed: 52 }), poly([[cx, cy + 2], [cx + 8, cy - 26], [cx + 30, cy - 46]], { smooth: true, seed: 53 }),
    poly([[cx - 28, cy - 44], [cx - 6, cy - 40], [cx - 6, cy - 22]], { smooth: true, seed: 54, w: 6 }), poly([[cx + 30, cy - 46], [cx + 10, cy - 44], [cx + 8, cy - 26]], { smooth: true, seed: 55, w: 6 })];
}
const adCard = (i) => { const cx = CX[i]; return [R(cx - CW / 2, CT, CW, CH, { r: 18, seed: i * 7 + 1 }), prodIcon(i, cx, CT + 85), L(cx - 52, CT + 162, cx + 52, CT + 162, { w: 6, seed: i * 7 + 2 }), R(cx - 46, CT + 182, 92, 30, { r: 15, w: 6, seed: i * 7 + 3 })]; };
// the tracking tags: one mark per link
function mark(i, cx, cy) {
  if (i === 0) return E(cx, cy, 14, 14, { w: 6, seed: 61 });
  if (i === 1) return poly([[cx, cy - 15], [cx + 15, cy + 12], [cx - 15, cy + 12], [cx, cy - 15]], { w: 6, seed: 62 });
  if (i === 2) return R(cx - 13, cy - 13, 26, 26, { w: 6, seed: 63 });
  if (i === 3) return poly(Array.from({ length: 11 }, (_, k) => { const a = -Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 ? 8 : 19; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; }), { w: 6, seed: 64 });
  return poly([[cx, cy - 17], [cx + 14, cy], [cx, cy + 17], [cx - 14, cy], [cx, cy - 17]], { w: 6, seed: 65 });
}
const tag = (i) => { const cx = CX[i]; return [L(cx, CT + CH, cx, 838, { w: 5, ov: 0, seed: 70 + i }), poly([[cx - 30, 862], [cx, 838], [cx + 30, 862], [cx + 30, 932], [cx - 30, 932], [cx - 30, 862]], { w: 6, seed: 75 + i }), mark(i, cx, 896)]; };
function coin(x, y, a = 1) { const s = E(x, y, 52, 17, { seed: 5, w: 7, a: 0.8 }); ctx.save(); ctx.globalAlpha *= a; mstroke(s.pts, s.pts.length, COL.ob, 7); ctx.restore(); }
const slip = () => [R(-28, -38, 56, 76, { r: 6, w: 6, seed: 81 }), L(-16, -18, 16, -18, { w: 5, ov: 0 }), L(-16, -2, 10, -2, { w: 5, ov: 0 }), L(-16, 14, 16, 14, { w: 5, ov: 0 })];
const ELP = (cx, cy, rx, ry, n = 24) => Array.from({ length: n }, (_, i) => [cx + Math.cos((i / n) * Math.PI * 2) * rx, cy + Math.sin((i / n) * Math.PI * 2) * ry]);
function dashes(P0, C, P1, n, dl = 0.55) {   // a dashed quadratic trail, as separate marker dashes
  const B = (u) => [0, 1].map((j) => (1 - u) * (1 - u) * P0[j] + 2 * u * (1 - u) * C[j] + u * u * P1[j]), out = [];
  for (let k = 0; k < n; k++) { const a = B(k / n), b = B((k + dl) / n); out.push(L(a[0], a[1], b[0], b[1], { col: COL.pu, w: MK * 1.2, ov: 0, seed: 90 + k })); }
  return out;
}

const REEL = {
  DUR: T_WIPE + 3.8, T_TAMM, T_WIPE, COVER: 1.7, images: ['tamm-cut.webp'],
  init() { TAMM = makeSticker(IMG['tamm-cut.webp'], 16); },
  async draw(t) {
    const c = kf(t, CAM, eio);
    await world(c, () => {
      board();
      // ---- A: five ads running, orders coming in… which one sold? ----
      if (t < T_E1 + D_E1) {
        drawn([poly([[400, 1262], [680, 1262], [645, 1410], [435, 1410], [400, 1262]], { seed: 101 }), L(388, 1262, 692, 1262, { seed: 102 }), L(472, 1276, 480, 1398, { w: 6 }), L(540, 1276, 540, 1398, { w: 6 }), L(608, 1276, 600, 1398, { w: 6 })], t, wt(3) - 0.1, 0.35);
        for (let i = 0; i < 5; i++) drawn(ARROW(CX[i], 806, 462 + i * 39, 1150, { bend: (i - 2) * 0.07, head: 26, w: 7, seed: 110 + i }), t, wt(3) + 0.15 + i * 0.07, 0.22);
        [[478, 1222, -0.2], [532, 1214, 0.08], [590, 1224, 0.24], [506, 1200, -0.05], [562, 1196, 0.14]].forEach(([x, y, r], j) => { const t0 = wt(4) - 0.35 + j * 0.27, p = back(seg(t, t0, t0 + 0.25), 2); if (p > 0) at(x, y, p, () => drawn(slip(), t, t0, 0.01, { pen: false }), r); });
        const K = Array.from({ length: 36 }, (_, k) => { const a = k * 2.39 + rnd(k + 7) * 0.9, r = 0.35 + rnd(k + 50) * 0.65; return [540 + Math.cos(a) * 340 * r, 1010 + Math.sin(a) * 100 * r]; });
        drawn(poly(K, { smooth: true, seed: 120, w: MK * 1.1 }), t, wt(6) - 0.05, 0.75, { ease: eio });
      }
      if (t > T_E1 - 0.05 && t < T_E1 + D_E1 + 0.05) erase(t, T_E1, D_E1, 0, 840, 1080, 600, 4);
      // ---- B: split equally… and pay for the ones that don't sell ----
      if (t > T_E1 + D_E1 - 0.1 && t < T_E2 + D_E2) {
        const gone = (k) => t >= tD(k);
        let left = 10; for (let k = 0; k < 10; k++) if (gone(k)) left--;
        const pS = seg(t, T_E1 + D_E1 - 0.05, T_E1 + D_E1 + 0.45);
        for (let j = 0; j < left; j++) if (pS * 10 > j) coin(STK, BASE - j * 18);
        if (pS > 0 && pS < 1) setPen(STK + 46, BASE - Math.floor(pS * 10) * 18, T_E1 + D_E1, COL.ob);
        LOSERS.forEach((i, n) => { const t0 = tHole(n); if (t >= t0) drawn([E(CX[i], 1264, 70, 21, { seed: 130 + n, w: 7 }), SCRIB(ELP(CX[i], 1264, 64, 16), { col: COL.ob, gap: 8, seed: 135 + n, w: 6 })], t, t0, 0.2); });
        for (let k = 0; k < 10; k++) {
          if (!gone(k)) continue; const i = k % 5, l = Math.floor(k / 5), u = eio(seg(t, tD(k), tD(k) + 0.32)), x0 = STK, y0 = BASE - (9 - k) * 18, x1 = CX[i], y1 = BASE - l * 18;
          const n = LOSERS.indexOf(i), sk = n < 0 ? 0 : ei(seg(t, tSink(n), tSink(n) + 0.5)) * 150;
          ctx.save(); if (u >= 1 && n >= 0) { ctx.beginPath(); ctx.rect(x1 - 90, 0, 180, 1262); ctx.clip(); }
          coin(lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(u * Math.PI) * 150 + (u >= 1 ? sk : 0)); ctx.restore();
        }
        for (let i = 0; i < 4; i++) { const mx = (CX[i] + CX[i + 1]) / 2; drawn([L(mx - 18, 1214, mx + 18, 1214, { w: 7, ov: 0 }), L(mx - 18, 1236, mx + 18, 1236, { w: 7, ov: 0 })], t, wt(17) + i * 0.12, 0.15); }
      }
      if (t > T_E2 - 0.05 && t < T_E2 + D_E2 + 0.05) erase(t, T_E2, D_E2, 0, 1130, 1080, 240, 2);
      // ---- the cards stay up through it all ----
      for (let i = 0; i < 5; i++) {
        const dim = i === WIN ? 1 : lerp(1, 0.35, seg(t, wt(33) - 0.1, wt(34)));
        drawn(adCard(i), t, 0.04 + i * 0.15, 0.32, { ease: eo, a: dim });
        if (t > 5.0 && t < 6.3) write('؟', CX[i], 540, t, wt(10) - 0.15 + i * 0.05, 0.12, { sz: 66, col: COL.mu, t1: 6.0, pen: false });
        if (t > 10.9) drawn(tag(i), t, wt(22) + i * 0.2, 0.3, { a: dim });
      }
      // ---- C: tag every link, follow the order to the end ----
      if (t > 12.0) {
        drawn(dashes([745, 942], [745, 1130], [492, 1236], 13), t, wt(25) - 0.05, 0.45);
        drawn([poly([[310, 1236], [352, 1236], [380, 1340], [510, 1340], [530, 1260], [362, 1260]], { seed: 151 }), E(392, 1372, 14, 14, { seed: 152, w: 7 }), E(492, 1372, 14, 14, { seed: 153, w: 7 })], t, wt(26) - 0.05, 0.4);
        drawn(dashes([430, 1400], [430, 1460], [430, 1515], 4), t, wt(27) - 0.05, 0.2);
        drawn([poly([[350, 1530], [510, 1530], [510, 1730], [490, 1714], [470, 1730], [450, 1714], [430, 1730], [410, 1714], [390, 1730], [370, 1714], [350, 1730], [350, 1530]], { seed: 161 }),
          mark(3, 430, 1580), L(378, 1632, 482, 1632, { w: 6, ov: 0 }), L(378, 1672, 455, 1672, { w: 6, ov: 0 })], t, wt(27) + 0.12, 0.35);
        drawn(CHECK(590, 1620, 120, { col: COL.pu, w: MK * 1.8 }), t, wt(28) - 0.02, 0.28);
      }
      // ---- D: then put the money on the one that sells ----
      if (t > wt(29) - 0.2) {
        const pS = seg(t, wt(29) - 0.05, wt(29) + 0.4);
        for (let j = 0; j < 10; j++) { const k = 9 - j; if (t >= tHop(k)) continue; if (pS * 10 > j) coin(SX, SB - j * 18); }
        if (pS > 0 && pS < 1) setPen(SX + 46, SB - Math.floor(pS * 10) * 18, wt(29) - 0.05, COL.ob);
        for (let k = 0; k < 10; k++) { if (t < tHop(k)) continue; const u = eio(seg(t, tHop(k), tHop(k) + 0.3)), j = 9 - k; coin(lerp(SX, PX2, u), lerp(SB - j * 18, PB2 - k * 18, u) - Math.sin(u * Math.PI) * 260); }
        drawn(R(CX[WIN] - 104, CT - 22, 208, CH + 44, { r: 30, col: COL.pu, w: MK * 1.5, seed: 171 }), t, wt(33) - 0.05, 0.35);
      }
      if (t > 16.9) boardTag(t, wt(35), T_TAMM, 1800, 820);
    });
    // screen captions
    if (t < 3.45) { say({ s: 'خمس إعلانات شغالة،', i: 0 }, 540, 300, t, { sz: 96 }); say({ s: 'والطلبات جاية…', i: 3 }, 540, 420, t, { sz: 96 }); }
    if (t > 3.4 && t < 6.1) { say({ s: 'بس أي إعلان فيهم', i: 5 }, 540, 300, t, { sz: 96, t1: 5.85 }); say({ s: 'اللي باع؟', i: 9, hi: [1], sz: 124 }, 540, 440, t, { t1: 5.85 }); }
    if (t > 6.0 && t < 9.2) { say({ s: 'لو ما تدري،', i: 11 }, 540, 300, t, { sz: 92, t1: 8.95 }); say({ s: 'بتوزّع فلوسك عليهم بالتساوي،', i: 14 }, 540, 420, t, { sz: 92, t1: 8.95 }); }
    if (t > 9.1 && t < 11.0) say({ s: 'وتدفع للي ما يبيع.', i: 18 }, 540, 350, t, { sz: 104, t1: 10.8 });
    if (t > 10.95 && t < 14.15) { say({ s: 'علّم كل رابط،', i: 22, hi: [0] }, 540, 300, t, { sz: 92, t1: 13.95 }); say({ s: 'وتابع الطلب لين يكتمل،', i: 25 }, 540, 420, t, { sz: 92, t1: 13.95 }); }
    if (t > 14.05 && t < 17.0) { say({ s: 'وبعدها حط فلوسك', i: 29 }, 540, 300, t, { sz: 92, t1: 16.75 }); say({ s: 'على اللي يبيع.', i: 32, hi: [2] }, 540, 420, t, { sz: 92, t1: 16.75 }); }
  },
  score(k) {
    const { osc, kick, hat, snap, bass, pluck, pop, swish, thud, chime, tick, stab, RT } = k, B = 0.46;
    k.penTrack(0.09);
    for (let b = 0, t = 0; t < 3.5; b++, t += B / 2) { hat(t, 0.035); if (b % 2 === 0) kick(t, 0.32); if (b % 4 === 2) snap(t, 0.1); }
    stab(0, 'A', 0.04, 0.35); for (let i = 0; i < 5; i++) pop(0.06 + i * 0.15, 520 + i * 70, 0.07);
    for (let j = 0; j < 5; j++) { const t0 = wt(4) - 0.35 + j * 0.27; pop(t0, 900, 0.07); chime(t0 + 0.02, [1318.5, 1567.98, 1760, 1567.98, 2093][j], 0.025); }
    thud(wt(6) - 0.03, 0.4); osc('sine', 300, 140, wt(6), 0.6, 0.05, 0.004);
    for (let i = 0; i < 8; i++) tick(wt(6) + 0.2 + i * 0.25, i % 2 ? 1500 : 1900, 0.035);
    osc('sine', 420, 760, wt(10), 0.4, 0.045, 0.02);
    swish(T_E1, 0.45, 0.16);
    for (let k2 = 0; k2 < 10; k2++) { pluck(tD(k2) + 0.32, 2637 - (k2 % 5) * 120, 0.035, 0.08); tick(tD(k2) + 0.32, 3200, 0.03); }
    for (let i = 0; i < 4; i++) pop(wt(17) + i * 0.12, 700 + i * 50, 0.06);
    LOSERS.forEach((_, n) => { thud(tHole(n), 0.18); osc('sine', 700, 160, tSink(n) + 0.05, 0.5, 0.04, 0.004); });
    swish(T_E2, 0.4, 0.15);
    for (let b = 0, t = 11.0; t < T_TAMM - 1.0; b++, t += B) { kick(t, b % 2 ? 0.24 : 0.36); hat(t + B / 2, 0.04); if (b % 2) snap(t, 0.12); const ch = ['F', 'C', 'G', 'A'][Math.floor(b / 2) % 4]; bass(t, RT[ch] * 2, 0.12, 0.13); if (b % 2 === 0) pluck(t + B / 2, k.CH[ch][1] * 2, 0.03, 0.2); }
    for (let i = 0; i < 5; i++) pop(wt(22) + i * 0.2, 600 + i * 60, 0.06);
    chime(wt(28), 1567.98, 0.05); pluck(wt(28) + 0.03, 1046.5, 0.05);
    for (let k2 = 0; k2 < 10; k2++) { pluck(tHop(k2) + 0.3, 1760 + k2 * 90, 0.035, 0.08); tick(tHop(k2) + 0.3, 3400, 0.03); }
    chime(wt(33), 2093, 0.04); swish(16.85, 0.35, 0.25);
    k.close(T_TAMM, T_WIPE, T_TAMM - 1);
  },
};
