// Sketch5 reel 4: "It says everything" (English). Free delivery! New colours! Gift wrap! Open late! Easy returns! Big
// sale! …and he remembered nothing. An ad that says everything says nothing. Pick the one thing your customer cares
// about most, and say it big. Whiteboard: one poster is written over, claim after claim, each smaller and more crooked;
// the camera pulls back as a passer-by walks past with an empty thought bubble; the eraser keeps one line, it is circled
// in purple and written again, big.
const T_TAMM = wt(38), T_WIPE = T_TAMM + 1.25;
const PX0 = 130, PY0 = 480, PW = 820, PH = 1100, GY = 2000;
const T_ER = wt(23) - 0.05, D_ER = 0.7, T_BIG = wt(32) - 0.05;
const cl = (s, x, y, sz, rot, i) => ({ s, x, y, sz, rot, t0: wt(i) - 0.08, d: Math.max(0.3, (wend(i + 1) - wt(i)) * 0.8) });
const CL = [cl('Free delivery!', 540, 640, 104, -0.05, 0), cl('New colours!', 425, 820, 90, 0.08, 2), cl('Gift wrap!', 650, 985, 104, -0.1, 4), cl('Open late!', 380, 1150, 90, 0.1, 6),
  cl('Easy returns!', 600, 1310, 96, -0.06, 8), cl('Big sale!', 540, 1482, 140, 0.03, 10)];
const CAM = [[0, { x: 540, y: 1030, z: 1 }], [6.9, { x: 540, y: 1030, z: 1.04 }], [7.55, { x: 560, y: 1350, z: 0.62 }], [9.35, { x: 560, y: 1350, z: 0.62 }], [9.95, { x: 540, y: 1100, z: 0.8 }],
  [16.65, { x: 540, y: 1100, z: 0.8 }], [17.0, { x: 2000, y: 960, z: 1 }]];

function star(x, y, r, seed) { return poly(Array.from({ length: 11 }, (_, k) => { const a = -Math.PI / 2 + (k * Math.PI) / 5, q = k % 2 ? r * 0.45 : r; return [x + Math.cos(a) * q, y + Math.sin(a) * q]; }), { seed, w: 6 }); }
function doodle(i, t, t0) {   // a small picture next to each claim, and more noise each time
  if (i === 1) drawn([E(790, 800, 22, 22, { seed: 201, w: 7 }), E(845, 800, 22, 22, { seed: 202, w: 7 }), E(900, 800, 22, 22, { seed: 203, w: 7 }), SCRIB(CIRP(845, 800, 17, 16), { col: COL.ob, gap: 7, w: 5, seed: 204 }),
    poly([[160, 860], [260, 872], [360, 858], [460, 874], [600, 862]], { smooth: true, w: 6, seed: 205 })], t, t0, 0.35);
  if (i === 2) drawn([R(215, 955, 90, 72, { seed: 211, w: 7 }), L(208, 955, 312, 955, { w: 7 }), L(260, 955, 260, 1027, { w: 6, ov: 0 }), E(243, 940, 17, 11, { seed: 212, w: 6 }), E(277, 940, 17, 11, { seed: 213, w: 6 }),
    ARROW(905, 1080, 860, 1020, { head: 22, w: 6, seed: 214 })], t, t0, 0.35);
  if (i === 3) { drawn([ARC(690, 1122, 36, 0.9, 5.4, { seed: 221, w: 7 }), ARC(706, 1112, 28, 1.5, 4.6, { seed: 222, w: 6 }), star(860, 1215, 26, 223)], t, t0, 0.3); write('!!!', 840, 1130, t, t0 + 0.25, 0.15, { sz: 84, pen: false }); }
  if (i === 4) drawn([ARC(215, 1300, 34, -2.5, 1.9, { seed: 231, w: 7 }), L(195, 1270, 215, 1255, { w: 7, ov: 0 }), L(195, 1270, 219, 1284, { w: 7, ov: 0 }), star(205, 1395, 22, 232)], t, t0, 0.3);
  if (i === 5) drawn(poly(Array.from({ length: 33 }, (_, k) => { const a = (k / 32) * Math.PI * 2, r = k % 2 ? 0.8 : 1; return [540 + Math.cos(a) * 375 * r, 1458 + Math.sin(a) * 108 * r]; }), { seed: 241, w: 7 }), t, t0, 0.4);
}
function truck(x, y, s, o = {}) {
  return [R(x - 150 * s, y - 90 * s, 190 * s, 120 * s, { seed: 251, ...o }), poly([[x + 40 * s, y + 30 * s], [x + 40 * s, y - 50 * s], [x + 100 * s, y - 50 * s], [x + 140 * s, y - 5 * s], [x + 140 * s, y + 30 * s], [x + 40 * s, y + 30 * s]], { seed: 252, ...o }),
    L(x + 60 * s, y - 32 * s, x + 96 * s, y - 32 * s, { ov: 0, w: 6 }), E(x - 90 * s, y + 42 * s, 24 * s, 24 * s, { seed: 253 }), E(x + 90 * s, y + 42 * s, 24 * s, 24 * s, { seed: 254 }),
    L(x - 200 * s, y - 55 * s, x - 270 * s, y - 55 * s, { w: 6, ov: 0 }), L(x - 190 * s, y - 15 * s, x - 290 * s, y - 15 * s, { w: 6, ov: 0 }), L(x - 200 * s, y + 25 * s, x - 260 * s, y + 25 * s, { w: 6, ov: 0 })];
}

const REEL = {
  DUR: T_WIPE + 3.8, T_TAMM, T_WIPE, COVER: 1.2, images: ['tamm-cut.webp'],
  init() { TAMM = makeSticker(IMG['tamm-cut.webp'], 16); },
  async draw(t) {
    const c = kf(t, CAM, eio);
    await world(c, () => {
      board();
      // ---- A: the poster, written over claim after claim (all but the first are erased later) ----
      const fade = lerp(1, 0.35, seg(t, wt(22) - 0.1, wt(22) + 0.3));
      if (t < T_ER + D_ER) for (let i = 1; i < 6; i++) { const C = CL[i]; ctx.save(); ctx.globalAlpha *= fade; at(C.x, C.y, 1, () => write(C.s, 0, 0, t, C.t0, C.d, { sz: C.sz }), C.rot); doodle(i, t, C.t0 + C.d * 0.7); ctx.restore(); }
      if (t > T_ER - 0.05 && t < T_ER + D_ER + 0.05) erase(t, T_ER, D_ER, 150, 770, 780, 800, 4);
      // the poster, its stand and the street
      drawn(R(PX0, PY0, PW, PH, { seed: 261 }), t, 0.0, 0.3, { ease: eo });
      drawn([L(PX0 + 110, PY0 + PH, PX0 + 90, GY, { seed: 262 }), L(PX0 + PW - 110, PY0 + PH, PX0 + PW - 90, GY, { seed: 263 }), L(-700, GY, 1800, GY, { seed: 264, w: MK * 0.8 })], t, 7.05, 0.45);
      // the first claim: kept, circled, then said big
      const C = CL[0], big = seg(t, T_BIG, T_BIG + 0.2);
      if (big < 1) { ctx.save(); ctx.globalAlpha *= (t < T_ER ? fade : 1) * (1 - big); at(C.x, C.y, 1, () => write(C.s, 0, 0, t, C.t0, C.d, { sz: C.sz }), C.rot); drawn(E(540, 628, 400, 100, { col: COL.pu, w: MK * 1.4, seed: 271, a0: -2.6 }), t, wt(28) - 0.12, 0.45); ctx.restore(); }
      if (t > T_BIG) {
        write('Free', 540, 860, t, T_BIG + 0.05, 0.25, { sz: 230 });
        const w2 = write('delivery.', 540, 1090, t, T_BIG + 0.3, 0.4, { sz: 200 });
        drawn(SCRIB([[540 - w2 / 2, 1120], [540 + w2 / 2, 1110], [540 + w2 / 2, 1150], [540 - w2 / 2, 1160]], { gap: 13, ang: -0.03, seed: 281 }), t, wt(35) - 0.05, 0.25);
        drawn(truck(590, 1395, 1.3), t, wt(35) + 0.15, 0.45, { ease: eo });
      }
      // ---- B: a passer-by, and an empty thought bubble ----
      if (t > 7.0 && t < 9.6) {
        const x = -330 + (t - 7.05) * 700, ph = t * 11, S = person(x, GY, 2.0, { f: 1, walk: ph, face: { eyes: 'dot', mouth: 'flat', look: [-0.6, -0.45] }, arms: [[0.3 + Math.sin(ph) * 0.35, 0.1], [-0.3 - Math.sin(ph) * 0.35, -0.1]] });
        drawn(S, t, 7.05, 0.3, { pen: false });
        const pb = back(seg(t, wt(14) - 0.1, wt(14) + 0.25), 1.6), hx = S.head[0], hy = S.head[1];
        if (pb > 0) at(hx + 230, hy - 300, pb, () => {
          ctx.save(); ctx.fillStyle = BOARDPAT; ctx.beginPath(); ctx.ellipse(0, 0, 220, 135, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
          drawn([E(0, 0, 220, 135, { seed: 291, w: MK * 1.3 }), E(-190, 185, 28, 28, { seed: 292 }), E(-240, 250, 16, 16, { seed: 293 })], t, 0, 0.01, { pen: false });
          write('…', 0, 24, t, wt(15), 0.2, { sz: 140, col: COL.mu, pen: false });
        });
      }
      if (t > 16.7) boardTag(t, wt(36), T_TAMM, 2000, 820);
    });
    // screen captions (in A the poster is the caption)
    if (t > 7.0 && t < 9.5) say({ s: '…and he remembered nothing.', i: 12, hi: [3] }, 540, 330, t, { sz: 92, t1: 9.25 });
    if (t > 9.4 && t < 12.7) { say({ s: 'An ad that says everything', i: 16, hi: [4] }, 540, 300, t, { sz: 88, t1: 12.45 }); say({ s: 'says nothing.', i: 21, hi: [1] }, 540, 420, t, { sz: 88, t1: 12.45 }); }
    if (t > 12.6 && t < 15.6) { say({ s: 'Pick the one thing', i: 23, hi: [2] }, 540, 300, t, { sz: 88, t1: 15.35 }); say({ s: 'your customer cares about most,', i: 27 }, 540, 420, t, { sz: 88, t1: 15.35 }); }
    if (t > 15.4 && t < 16.8) say({ s: 'and say it big.', i: 32, hi: [3] }, 540, 360, t, { sz: 110, t1: 16.6 });
  },
  score(k) {
    const { osc, kick, hat, snap, bass, pluck, pop, swish, thud, chime, tick, stab, hit, whoosh, riser, RT } = k, B = 0.44;
    k.penTrack(0.09);
    // A: busier and busier, a stab on every claim
    for (let b = 0, t = 0; t < 7.0; b++, t += B / 2) { hat(t, 0.03 + Math.min(0.03, t * 0.005)); if (b % 2 === 0) kick(t, 0.3); if (b % 4 === 2) snap(t, 0.1); if (t > 3.5 && b % 2) hat(t + B / 4, 0.025); }
    CL.forEach((C, i) => { stab(C.t0 + 0.05, ['A', 'F', 'C', 'G', 'E', 'A'][i], 0.035 + i * 0.004, 0.3); pop(C.t0 + 0.05, 600 + i * 120, 0.06); });
    riser(4.6, 2.4, 0.05); hit(wt(10), 0.2);
    // B: the music drops out; footsteps; an empty beat on "nothing"
    whoosh(7.0, 0.6, 0.2, false); for (let i = 0; i < 8; i++) tick(7.2 + i * 0.29, 700, 0.03);
    pop(wt(14), 500, 0.07); thud(wt(15), 0.3); osc('sine', 330, 330, wt(15) + 0.05, 1.2, 0.02, 0.05);
    // C, D: a steady groove; the circle and the big line land on it
    swish(9.4, 0.5, 0.2);
    for (let b = 0, t = 9.6; t < T_TAMM - 1.0; b++, t += B) { kick(t, b % 2 ? 0.22 : 0.34); hat(t + B / 2, 0.035); if (b % 2) snap(t, 0.11); const ch = ['C', 'G', 'A', 'F'][Math.floor(b / 2) % 4]; bass(t, RT[ch] * 2, 0.12, 0.12); if (b > 6 && b % 2 === 0) pluck(t + B / 2, k.CH[ch][1] * 2, 0.03, 0.2); }
    thud(wt(22), 0.3); chime(wt(28), 1567.98, 0.05);
    hit(T_BIG + 0.05, 0.25); thud(T_BIG + 0.05, 0.4); chime(wt(35), 2093, 0.05); pluck(wt(35) + 0.03, 1046.5, 0.05);
    swish(16.65, 0.35, 0.25);
    k.close(T_TAMM, T_WIPE, T_TAMM - 1);
  },
};
