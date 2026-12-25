// Sketch5 reel 5: «الموسم يبدأ قبل الموسم» (Arabic). Everyone advertises on Eid night… and the customer made up their
// mind before. Start in the season and you arrive late. Start before it: introduce yourself, show the product, and in
// the season just remind them. Whiteboard: a timeline runs right to left (Arabic reading order: earlier is to the
// right). Megaphones crowd the Eid date; the camera travels back to find the customer who decided weeks before; the
// owner shouts at a customer who already has a bag. The eraser clears the date, and three stations are drawn along a
// purple line, with the customer walking it to the date.
const T_TAMM = wt(27), T_WIPE = T_TAMM + 1.25;
const TY = 1350, EX = 300, S1 = 1900, S2 = 1100, T_E1 = 7.95, D_E1 = 0.55;
const walkX = (t) => lerp(2050, EX + 170, seg(t, wt(18) - 0.1, wt(23) + 0.2));
const MEG = [[70, 800, -2.4], [300, 790, -1.57], [535, 800, -0.75], [70, 1110, 3.14], [470, 1020, -0.15]];
const Z = 1.3, CY = 944;
const CAM = [[0, { x: 300, y: CY, z: Z }], [2.45, { x: 300, y: CY, z: Z }], [3.15, { x: 1780, y: CY, z: Z }], [4.85, { x: 1780, y: CY, z: Z }], [5.4, { x: 600, y: CY, z: Z }],
  [8.45, { x: 600, y: CY, z: Z }], [9.0, { x: S1 - 20, y: CY, z: Z }], [9.95, { x: S1 - 20, y: CY, z: Z }], [10.35, { x: S2, y: CY, z: Z }], [11.05, { x: S2, y: CY, z: Z }], [11.55, { x: 440, y: CY, z: Z }],
  [13.0, { x: 440, y: CY, z: Z }], [13.35, { x: 300, y: 3100, z: 1 }]];

const megaphone = () => [poly([[0, -20], [112, -58], [112, 58], [0, 20], [0, -20]], { seed: 301, w: 7 }), L(18, 14, 4, 56, { w: 7, ov: 0, seed: 302 }), ARC(118, 0, 40, -0.7, 0.7, { w: 6, seed: 303 }), ARC(118, 0, 72, -0.6, 0.6, { w: 6, seed: 304 })];
const giftBox = (x, y, s = 1) => [R(x - 45 * s, y - 30 * s, 90 * s, 72 * s, { seed: 311, w: 7 }), L(x - 52 * s, y - 30 * s, x + 52 * s, y - 30 * s, { w: 7 }), L(x, y - 30 * s, x, y + 42 * s, { w: 6, ov: 0 }), E(x - 17 * s, y - 45 * s, 17 * s, 11 * s, { seed: 312, w: 6 }), E(x + 17 * s, y - 45 * s, 17 * s, 11 * s, { seed: 313, w: 6 })];
function bagS(x, y, s, purple) { const w = 120 * s, h = 110 * s, P = [[x - w / 2, y], [x + w / 2, y], [x + w * 0.42, y + h], [x - w * 0.42, y + h]]; const S = [poly([...P, P[0]], { seed: 321 }), ARC(x, y, w * 0.26, Math.PI, Math.PI * 2, { seed: 322 })]; if (purple) S.push(SCRIB(P, { gap: 15 * s, seed: 323 })); return S; }
function calendar(t) {
  drawn([R(EX - 85, 1000, 170, 180, { r: 14, seed: 331 }), L(EX - 85, 1050, EX + 85, 1050, { w: 7, seed: 332 }), L(EX - 40, 985, EX - 40, 1018, { w: 7, ov: 0 }), L(EX + 40, 985, EX + 40, 1018, { w: 7, ov: 0 }), L(EX, 1190, EX, 1335, { w: 6, ov: 0, seed: 333 })], t, 0.0, 0.35, { ease: eo });
  write('العيد', EX, 1135, t, wt(3) - 0.12, 0.3, { sz: 54 });
}
const bubbleAt = (cx, cy, rx, ry, tx, ty) => [E(cx, cy, rx, ry, { seed: cx + 3, w: MK }), E(tx, ty, 18, 18, { seed: cx + 4, w: 7 }), E(lerp(tx, cx, -0.35), lerp(ty, cy, -0.35), 11, 11, { seed: cx + 5, w: 6 })];
const shop = (x, y) => [R(x - 100, y - 40, 200, 130, { seed: 341 }), poly([[x - 115, y - 40], [x - 115, y - 95], [x + 115, y - 95], [x + 115, y - 40]], { seed: 342 }),
  poly(Array.from({ length: 11 }, (_, k) => [x - 115 + k * 23, y - 40 + (k % 2 ? 14 : 0)]), { seed: 343, w: 6 }), R(x - 30, y + 20, 60, 70, { seed: 344, w: 6 })];
const bell = (x, y) => [poly([[x - 50, y + 40], [x - 38, y + 30], [x - 36, y - 10], [x - 20, y - 40], [x, y - 48], [x + 20, y - 40], [x + 36, y - 10], [x + 38, y + 30], [x + 50, y + 40], [x - 50, y + 40]], { smooth: true, seed: 351 }),
  E(x, y + 54, 11, 11, { seed: 352, w: 7 }), L(x, y - 48, x, y - 62, { w: 7, ov: 0 })];

const REEL = {
  DUR: T_WIPE + 3.8, T_TAMM, T_WIPE, COVER: 1.45, images: ['tamm-cut.webp'],
  init() { TAMM = makeSticker(IMG['tamm-cut.webp'], 16); },
  async draw(t) {
    const c = kf(t, CAM, eio);
    await world(c, () => {
      board();
      // ---- A: everyone shouts on Eid night ----
      if (t < T_E1 + D_E1) MEG.forEach(([x, y, a], i) => { if (i === 4 && t > 4.9) return; const t0 = 0.45 + i * 0.22, p = back(seg(t, t0, t0 + 0.2), 2); if (p > 0) at(x, y, p, () => drawn(megaphone(), t, t0, 0.18, { pen: i === 4 }), a); });
      // the customer who decided before (weeks to the right, earlier in time)
      if (t > 2.4 && t < 5.5) {
        drawn(person(1650, TY, 1.5, { f: -1, face: { eyes: 'dot', mouth: 'smile', look: [-0.2, -0.2] }, arms: [[0.2, 0.1], [0.5, -0.6]], hold: (S, h) => S.push(...bagS(h[0] - 10, h[1] + 6, 0.9, false)) }), t, wt(4) - 0.15, 0.55, { ease: eo });
        drawn(bubbleAt(1860, 690, 170, 105, 1745, 860), t, wt(5) - 0.1, 0.3);
        drawn(giftBox(1820, 700, 0.9), t, wt(6) - 0.1, 0.3); drawn(CHECK(1935, 690, 90, { w: MK * 1.4 }), t, wt(7) - 0.05, 0.2);
      }
      // ---- B: start in the season, and you're late ----
      if (t > 5.4 && t < T_E1 + D_E1) {
        const S = person(560, TY, 1.4, { f: 1, face: { eyes: 'wide', mouth: 'o', look: [0.4, 0] }, arms: [[0.3, 0.1], [1.3, -0.3]], hold: (S, h) => { S.megH = h; } });
        drawn(S, t, wt(10) - 0.1, 0.4, { ease: eo }); const h = S.megH; if (t > wt(11)) at(h[0] + 10, h[1] - 8, back(seg(t, wt(11), wt(11) + 0.2), 2), () => drawn(megaphone(), t, wt(11), 0.01, { pen: false }), 0.05);
        const [hx, hy] = S.head; drawn(poly([[hx - 70, hy - 40], [hx - 80, hy - 15], [hx - 70, hy], [hx - 60, hy - 15], [hx - 70, hy - 40]], { w: 6 }), t, wt(14), 0.15);
        const x2 = 780 + (t - wt(13)) * 150;
        if (t > wt(13) - 0.1) drawn(person(x2, TY, 1.35, { f: 1, walk: t * 9, face: { eyes: 'dot', mouth: 'smile' }, arms: [[0.3, 0.1], [0.4, -0.3]], hold: (S, h) => S.push(...bagS(h[0] - 8, h[1] + 6, 0.8, false)) }), t, wt(13) - 0.1, 0.01, { pen: false });
      }
      if (t > T_E1 - 0.05 && t < T_E1 + D_E1 + 0.05) erase(t, T_E1, D_E1, -260, 660, 1360, 620, 4);
      // ---- the timeline: drawn near the date first, then out to the right, the past ----
      drawn([L(EX + 380, TY, -380, TY, { seed: 361 }), L(-380, TY, -340, TY - 26, { ov: 0 }), L(-380, TY, -340, TY + 26, { ov: 0 })], t, 0.05, 0.35);
      drawn(L(EX + 380, TY, 2450, TY, { seed: 362 }), t, 2.45, 0.7, { pen: false });
      for (let k = 0; k < 10; k++) { const x = 500 + k * 200; drawn(L(x, TY - 16, x, TY + 16, { w: 6, ov: 0, seed: 370 + k }), t, 2.5 + k * 0.06, 0.06, { pen: false }); }
      calendar(t);
      // ---- C: start before it: three stations on a purple line, and the customer walks it ----
      if (t > 8.4) {
        drawn(L(S1, TY, EX, TY, { col: COL.pu, w: MK * 1.6, seed: 381 }), t, wt(18) - 0.05, wt(24) - wt(18) + 0.1, { pen: false });
        [[S1, wt(18)], [S2, wt(20)], [EX, wt(22)]].forEach(([x, t0]) => drawn(DOT(x, TY, { col: COL.pu, w: 34 }), t, t0 - 0.05, 0.05, { pen: false }));
        drawn(shop(S1 + 40, 760), t, wt(17) + 0.1, 0.45); drawn(bubbleAt(S1 - 190, 650, 130, 70, S1 - 90, 740), t, wt(18) - 0.05, 0.3); write('أهلًا', S1 - 190, 670, t, wt(18) + 0.2, 0.3, { sz: 56 });
        write('عرّفه عليك', S1, 1470, t, wt(18) - 0.05, 0.4, { sz: 56 });
        drawn([R(S2 - 75, 600, 150, 260, { r: 22, seed: 391 }), L(S2 - 25, 625, S2 + 25, 625, { w: 6, ov: 0 }), giftBox(S2, 740, 0.85), L(S2 - 45, 810, S2 + 45, 810, { w: 6, ov: 0 })], t, wt(20) - 0.1, 0.45);
        write('ورّه منتجك', S2, 1470, t, wt(20) - 0.05, 0.45, { sz: 56 });
        drawn(bell(EX + 300, 760), t, wt(23) - 0.05, 0.35); write('ذكّره', EX, 1470, t, wt(24) - 0.1, 0.3, { sz: 56, hi: [0] });
        if (t > wt(24)) for (let k = 0; k < 2; k++) mstroke(ARC(EX + 300, 750, 72 + k * 26, k ? -0.5 : -0.6, k ? 0.5 : 0.6, { seed: 395 + k, w: 6 }).pts, 99, COL.ob, 6);
        if (t > wt(18) - 0.15) { const x = walkX(t), arr = t > wt(23) + 0.2, S = person(x, TY - 6, 1.45, { f: -1, walk: arr ? undefined : t * 9, face: { eyes: 'dot', mouth: t > wt(24) ? 'grin' : 'smile', look: [-0.3, -0.1] },
          arms: arr ? [[0.2, 0.1], [0.6, -0.7]] : [[0.3, 0.1], [-0.3, -0.1]], hold: arr ? (S, h) => S.push(...bagS(h[0] - 8, h[1] + 6, 0.9, true)) : null });
          drawn(S, t, wt(18) - 0.15, 0.4, { ease: eo }); if (t > wt(25) - 0.05) drawn(CHECK(x + 10, TY - 640, 110, { col: COL.pu, w: MK * 1.8 }), t, wt(25) - 0.05, 0.25); }
      }
      if (t > 13.1) boardTag(t, wt(26), T_TAMM, 300, 2960);
    });
    // screen captions
    if (t < 2.5) { say({ s: 'الكل يعلن', i: 0, sz: 104 }, 540, 300, t, { t1: 2.35 }); say({ s: 'ليلة العيد…', i: 2, sz: 104, hi: [1] }, 540, 430, t, { t1: 2.35 }); }
    if (t > 2.4 && t < 5.0) { say({ s: 'والعميل حسم قراره', i: 4 }, 540, 300, t, { sz: 96, t1: 4.8 }); say({ s: 'من قبل.', i: 7, hi: [1], sz: 110 }, 540, 430, t, { t1: 4.8 }); }
    if (t > 4.95 && t < 8.1) { say({ s: 'لو بدأت في الموسم،', i: 9 }, 540, 300, t, { sz: 96, t1: 7.85 }); say({ s: 'تكون وصلت متأخر.', i: 13, hi: [2] }, 540, 420, t, { sz: 96, t1: 7.85 }); }
    if (t > 7.95 && t < 13.1) { say({ s: 'ابدأ قبله:', i: 16, hi: [1], sz: 104 }, 540, 300, t, { t1: 12.9 }); say({ s: 'عرّفه، ورّه، وذكّره بس.', i: 18, t0: wt(18) - 0.12, d: wend(25) - wt(18) }, 540, 420, t, { sz: 84, t1: 12.9 }); }
  },
  score(k) {
    const { osc, noise, kick, hat, snap, bass, pluck, pop, swish, thud, chime, tick, stab, hit, whoosh, RT } = k, B = 0.44;
    k.penTrack(0.09);
    for (let b = 0, t = 0; t < 2.4; b++, t += B / 2) { hat(t, 0.035); if (b % 2 === 0) kick(t, 0.32); if (b % 4 === 2) snap(t, 0.1); }
    stab(0, 'A', 0.04, 0.35); MEG.forEach((_, i) => { pop(0.45 + i * 0.22, 420 + i * 90, 0.08); osc('square', 600 + i * 70, 620 + i * 70, 0.5 + i * 0.22, 0.16, 0.012, 0.004, 0, 2400); });
    swish(2.45, 0.6, 0.22); pop(wt(5), 700, 0.06); chime(wt(7), 1318.5, 0.04);
    whoosh(4.85, 0.6, 0.2, false); hit(wt(11), 0.18); osc('square', 520, 540, wt(11) + 0.02, 0.4, 0.015, 0.004, 0, 2000);
    osc('sine', 600, 180, wt(15), 0.6, 0.05, 0.004); thud(wt(15) + 0.05, 0.3);
    for (let b = 0, t = 8.45; t < T_TAMM - 1.0; b++, t += B) { kick(t, b % 2 ? 0.24 : 0.36); hat(t + B / 2, 0.04); if (b % 2) snap(t, 0.12); const ch = ['F', 'C', 'G', 'A'][Math.floor(b / 2) % 4]; bass(t, RT[ch] * 2, 0.12, 0.13); if (b % 2 === 0) pluck(t + B / 2, k.CH[ch][1] * 2, 0.03, 0.2); }
    swish(8.45, 0.5, 0.2); swish(9.95, 0.4, 0.18); swish(11.05, 0.5, 0.18);
    pop(wt(18), 800, 0.07); pop(wt(20), 900, 0.07); pop(wt(22), 1000, 0.07);
    chime(wt(24), 2093, 0.05); chime(wt(24) + 0.12, 2637, 0.04); chime(wt(25), 1567.98, 0.05); pluck(wt(25) + 0.03, 1046.5, 0.05);
    swish(13.0, 0.35, 0.25);
    k.close(T_TAMM, T_WIPE, T_TAMM - 1);
  },
};
