// Sketch5 reel 2: "You paid for this click" (English). He taps the ad and waits, and waits, and leaves before the page
// loads; the page finally loads to an empty board. The ad did its job, the page didn't. Open your own page on a phone,
// on mobile data, and wait like he did. Whiteboard: a coin pays for the click, a clock spins while a spinner turns, the
// eraser clears the board for the verdict (purple tick for the ad, a cross for the page), then the test kit is drawn.
const T_TAMM = wt(44), T_WIPE = T_TAMM + 1.25;
const T_TAP = wt(4), T_LEFT = wt(13) - 0.1, T_LOAD = wt(18), T_ER = 8.9, D_ER = 0.55;
const CAM = [[0, { x: 540, y: 960, z: 1 }], [2.05, { x: 540, y: 960, z: 1 }], [2.4, { x: 540, y: 2900, z: 1 }], [11.95, { x: 540, y: 2900, z: 1 }], [12.3, { x: 1800, y: 2900, z: 1 }],
  [15.95, { x: 1800, y: 2900, z: 1 }], [16.3, { x: 1800, y: 960, z: 1 }]];

function finger(x, y, s, rot = -0.35) {   // a pointing hand, the index finger tip at (x, y)
  const S = []; ctx.save();
  const P = (dx, dy) => { const c = Math.cos(rot), n = Math.sin(rot); return [x + (dx * c - dy * n) * s, y + (dx * n + dy * c) * s]; };
  S.push(poly([P(-16, 120), P(-16, 14), P(-12, 0), P(0, -6), P(12, 0), P(16, 14), P(16, 120)], { smooth: true, seed: 3 }));
  S.push(poly([P(16, 100), P(46, 94), P(76, 100), P(86, 130), P(84, 210), P(40, 250), P(-30, 246), P(-60, 200), P(-66, 150), P(-44, 120), P(-16, 122)], { smooth: true, seed: 4 }));
  S.push(poly([P(16, 130), P(50, 130)], { seed: 5, w: 6 }), poly([P(20, 165), P(60, 165)], { seed: 6, w: 6 }));
  ctx.restore(); return S;
}
function mug(x, y, s) { return [poly([[x - 70 * s, y - 70 * s], [x - 62 * s, y + 70 * s], [x + 62 * s, y + 70 * s], [x + 70 * s, y - 70 * s]], { seed: 11 }), L(x - 74 * s, y - 70 * s, x + 74 * s, y - 70 * s, { seed: 12 }),
  ARC(x + 72 * s, y, 38 * s, -Math.PI / 2, Math.PI / 2, { seed: 13 }), poly([[x - 20 * s, y - 100 * s], [x - 6 * s, y - 125 * s], [x - 22 * s, y - 150 * s]], { smooth: true, w: 6, seed: 14 }), poly([[x + 18 * s, y - 100 * s], [x + 32 * s, y - 125 * s], [x + 16 * s, y - 150 * s]], { smooth: true, w: 6, seed: 15 })]; }
function spinner(cx, cy, r, t, col = COL.ob, w = MK * 1.3) { const a = t * 7; mstroke(ARC(cx, cy, r, a, a + 4.4, { seed: 1, a: 0.6 }).pts, 99, col, w); }
function page(x, y, w, h, t, t0, loaded) {   // a browser window; loading (a spinner) or loaded (the product, a title, a button)
  drawn([R(x, y, w, h, { r: 26, seed: x }), L(x, y + 70, x + w, y + 70, { seed: x + 1 })], t, t0, 0.4);
  drawn([DOT(x + 36, y + 36, { w: 16 }), DOT(x + 66, y + 36, { w: 16 }), R(x + 100, y + 20, w - 130, 34, { r: 17, seed: x + 2, w: 6 })], t, t0 + 0.3, 0.2);
  if (!loaded) { if (t > t0 + 0.35) spinner(x + w / 2, y + 70 + (h - 70) / 2, Math.min(w, h) * 0.16, t); return; }
  drawn([mug(x + w / 2, y + 70 + h * 0.3, w / 420), L(x + 50, y + h * 0.66, x + w - 50, y + h * 0.66, { w: 12, seed: x + 3 }), L(x + 50, y + h * 0.74, x + w * 0.6, y + h * 0.74, { w: 8, seed: x + 4 }),
    R(x + w * 0.22, y + h * 0.82, w * 0.56, h * 0.11, { r: 30, seed: x + 5 })], t, loaded, 0.5, { ease: eo });
}

const REEL = {
  DUR: T_WIPE + 3.8, T_TAMM, T_WIPE, COVER: 1.75, images: ['tamm-cut.webp'],
  init() { TAMM = makeSticker(IMG['tamm-cut.webp'], 16); },
  async draw(t) {
    const c = kf(t, CAM, eio);
    await world(c, () => {
      board();
      // ---- A: you paid for this click ----
      if (t < 2.6) {
        drawn([R(300, 560, 480, 880, { r: 56, seed: 1 }), L(480, 600, 600, 600, { seed: 2, w: 7 }), L(470, 1405, 610, 1405, { seed: 3, w: 6 })], t, 0.0, 0.45, { ease: eo });
        drawn([R(350, 660, 380, 470, { r: 22, seed: 4 }), mug(540, 860, 1.2)], t, 0.35, 0.5, { ease: eo });
        if (t > T_TAP) drawn(SCRIB(RECTP(400, 1180, 280, 100, 8), { gap: 15, seed: 7 }), t, T_TAP, 0.2, { pen: false });
        drawn(R(400, 1180, 280, 100, { r: 44, seed: 5 }), t, 0.75, 0.25); write('Shop', 540, 1248, t, 0.95, 0.25, { sz: 52 });
        // the coin goes into a slot on the phone
        drawn(L(500, 548, 580, 548, { w: 12, seed: 6 }), t, 0.5, 0.15);
        const cp = seg(t, wt(1) - 0.05, wt(1) + 0.45); if (cp > 0 && cp < 1) { const y = lerp(400, 545, ei(cp)); at(540, y, 1, () => { ctx.save(); ctx.beginPath(); ctx.rect(-200, -200, 400, 740 - y); ctx.clip(); mstroke(E(0, 0, 60, 60, { seed: 9 }).pts, 99, COL.ob, MK); mstroke(L(-20, -24, -20, 24, { seed: 10 }).pts, 99, COL.ob, 7); ctx.restore(); }, Math.sin(cp * 8) * 0.2); }
        // the finger taps the button
        const fp = eo(seg(t, T_TAP - 0.5, T_TAP)), press = Math.exp(-Math.max(0, t - T_TAP) * 6) * (t > T_TAP ? 1 : 0);
        if (t > T_TAP - 0.5) { const S = finger(lerp(980, 600, fp), lerp(1700, 1215, fp) + press * 10, 1.25 - press * 0.05); drawn(S, t, T_TAP - 0.5, 0.01, { pen: false }); }
        const rp = seg(t, T_TAP, T_TAP + 0.5); if (rp > 0 && rp < 1) { ctx.save(); ctx.globalAlpha *= 1 - rp; ctx.strokeStyle = COL.pu; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(600, 1215, 30 + rp * 120, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
      }
      // ---- B/C: he waits; he leaves; the page loads to no one ----
      if (t > 2.0 && t < T_ER + D_ER) {
        const gone = t > T_LEFT, x = gone ? 330 - Math.pow(t - T_LEFT, 1.4) * 1700 : 330, bored = t > wt(10) - 0.1;
        if (x > -320) {
          const S = person(x, 3640, 2.0, { f: gone ? -1 : 1, walk: gone ? t * 18 : undefined, lean: bored && !gone ? -0.15 : 0, legs: !gone && bored ? [0.22, -0.22 + Math.max(0, Math.sin(t * 14)) * 0.35] : undefined,
            face: { eyes: bored ? 'shut' : 'dot', mouth: bored ? 'flat' : 'smile', look: [0.6, -0.2] }, arms: gone ? [[0.5, 0.4], [-0.5, 0.4]] : [[0.2, 0.1], [0.9, -1.4]],
            hold: gone ? null : (S, h) => S.push(R(h[0] - 30, h[1] - 115, 70, 120, { r: 12, seed: 21 })) });
          drawn(S, t, 2.15, 0.7, { ease: eo });
          if (!gone && t > 2.9) spinner(S.hands[1][0] + 5, S.hands[1][1] - 55, 18, t, COL.ob, 6);
          if (bored && !gone) write('z z', x + 150, 2930 - (t % 1) * 20, t, wt(10), 0.4, { sz: 64, col: COL.mu });
          if (gone) for (let k = 0; k < 3; k++) mstroke([[x + 140 + k * 30, 3200 + k * 120], [x + 320 + k * 30, 3200 + k * 120]], 2, COL.ob, 7);
        }
        // the wall clock spins
        drawn([E(250, 2780, 120, 120, { seed: 31 }), DOT(250, 2780, { w: 18 })], t, 2.6, 0.45);
        if (t > 3.05) { const a = -Math.PI / 2 + Math.max(0, t - wt(7)) * 5.5; mstroke([[250, 2780], [250 + Math.cos(a) * 92, 2780 + Math.sin(a) * 92]], 2, COL.ob, MK); mstroke([[250, 2780], [250 + Math.cos(a / 12 - 1) * 60, 2780 + Math.sin(a / 12 - 1) * 60]], 2, COL.ob, MK); }
        // the phone's screen, enlarged: loading… then loaded, to nobody
        page(520, 2620, 500, 760, t, 3.0, t > T_LOAD - 0.05 ? T_LOAD - 0.05 : null);
        drawn([L(520, 2620, 450, 3335, { seed: 41, w: 5 }), L(520, 3380, 450, 3420, { seed: 42, w: 5 })], t, 3.3, 0.25);
        if (t > T_LOAD + 0.3) write('?', 770, 2560, t, T_LOAD + 0.3, 0.15, { sz: 130, col: COL.mu });
      }
      if (t > T_ER - 0.05 && t < T_ER + D_ER + 0.05) erase(t, T_ER, D_ER, 0, 2500, 1080, 1300, 4);
      // ---- D: the verdict ----
      if (t > T_ER + D_ER - 0.1 && t < 12.6) {
        drawn([R(110, 2680, 380, 520, { r: 24, seed: 51 }), mug(300, 2860, 0.9), R(170, 3060, 260, 80, { r: 36, seed: 52 })], t, T_ER + D_ER - 0.05, 0.5, { ease: eo });
        write('the ad', 300, 3340, t, Math.max(wt(20) - 0.1, T_ER + D_ER + 0.05), 0.3, { sz: 64 });
        drawn(CHECK(300, 2950, 230, { col: COL.pu, w: MK * 2 }), t, wt(23) - 0.05, 0.3);
        page(590, 2680, 380, 520, t, wt(24) - 0.4, null);
        write('the page', 780, 3340, t, wt(25) - 0.1, 0.35, { sz: 64 });
        drawn(CROSS(780, 2960, 230, { w: MK * 2 }), t, wt(26) - 0.05, 0.3);
      }
      // ---- E: test it like he did ----
      if (t > 11.9) {
        drawn([R(1430, 2620, 360, 660, { r: 46, seed: 61 }), L(1560, 2654, 1660, 2654, { seed: 62, w: 6 })], t, 12.2, 0.4, { ease: eo });
        write('your page', 1610, 2760, t, wt(29) - 0.1, 0.4, { sz: 46 });
        if (t > 12.7) spinner(1610, 2990, 62, t);
        const bars = [0, 1, 2, 3].map((i) => L(1480 + i * 30, 3200, 1480 + i * 30, 3200 - 24 - i * 22, { w: 10, seed: 70 + i, col: i < 2 ? COL.ob : COL.mu }));
        drawn(bars, t, wt(35) - 0.1, 0.35);
        drawn([E(2120, 3000, 150, 150, { seed: 81 }), R(2095, 2810, 50, 34, { seed: 82, w: 7 }), L(2120, 2845, 2120, 2850, { seed: 83 }), DOT(2120, 3000, { w: 18 })], t, wt(37) - 0.2, 0.45);
        if (t > wt(38)) { const a = -Math.PI / 2 + (t - wt(38)) * 3.2; mstroke([[2120, 3000], [2120 + Math.cos(a) * 118, 3000 + Math.sin(a) * 118]], 2, COL.pu, MK * 1.4); }
        drawn(person(2100, 3760, 1.2, { f: -1, face: { eyes: 'dot', mouth: 'flat', look: [-0.6, -0.3] }, arms: [[0.2, 0.1], [0.6, -0.5]] }), t, wt(39) - 0.1, 0.5, { ease: eo });
      }
      if (t > 16.0) boardTag(t, wt(42), T_TAMM, 1800, 820);
    });
    // screen captions
    if (t < 2.3) say({ s: 'You paid for this click.', i: 0, hi: [4] }, 540, 330, t, { sz: 92, t1: 2.05 });
    if (t > 2.0 && t < 6.35) { say({ s: 'He tapped… and waited.', i: 5 }, 540, 330, t, { sz: 92, t1: 6.1 }); say({ s: 'And waited.', i: 9, hi: [1] }, 540, 450, t, { sz: 92, t1: 6.1 }); }
    if (t > 6.1 && t < 9.3) { say({ s: 'Then he left,', i: 11 }, 540, 330, t, { sz: 92, t1: 9.05 }); say({ s: 'before your page even loaded.', i: 14, hi: [4] }, 540, 450, t, { sz: 92, t1: 9.05 }); }
    if (t > 9.2 && t < 12.2) { say({ s: 'The ad did its job.', i: 19 }, 540, 330, t, { sz: 92, t1: 11.95 }); say({ s: "The page didn't.", i: 24 }, 540, 450, t, { sz: 92, t1: 11.95 }); }
    if (t > 12.0 && t < 16.2) { say({ s: 'Open your own page', i: 27, hi: [2] }, 540, 300, t, { sz: 88, t1: 15.95 }); say({ s: 'on a phone, on mobile data,', i: 31 }, 540, 410, t, { sz: 88, t1: 15.95 }); say({ s: 'and wait like he did.', i: 37 }, 540, 520, t, { sz: 88, t1: 15.95 }); }
  },
  score(k) {
    const { osc, noise, kick, hat, snap, bass, pluck, pop, swish, thud, chime, tick, clap, stab, whoosh, RT } = k, B = 0.5;
    k.penTrack(0.09);
    for (let b = 0, t = 0; t < 2.0; b++, t += B / 2) { hat(t, 0.035); if (b % 2 === 0) kick(t, 0.32); if (b % 4 === 2) snap(t, 0.1); }
    stab(0, 'A', 0.04, 0.35); osc('sine', 1400, 1400, wt(1) + 0.35, 0.25, 0.05); osc('sine', 2100, 2100, wt(1) + 0.4, 0.4, 0.04); pop(T_TAP, 900, 0.14); pluck(T_TAP + 0.03, 880, 0.05);
    swish(2.05, 0.35, 0.25);
    for (let i = 0, t = 3.0; t < T_LEFT; i++, t += 0.25) tick(t, i % 2 ? 1800 : 2200, 0.04);   // the clock, and nothing else: the wait
    osc('sine', 300, 300, 3.1, 2.6, 0.012, 1.0, 0, 0, 0.3); osc('sine', 302, 302, 5.4, 1.2, 0.01, 0.5, 0, 0, 0.3);
    osc('sine', 600, 200, T_LEFT + 0.1, 0.5, 0.05, 0.004); thud(T_LEFT + 0.05, 0.3); pop(T_LOAD, 1200, 0.08); chime(T_LOAD + 0.05, 1318.5, 0.03); thud(T_LOAD + 0.35, 0.25);
    for (let b = 0, t = 9.3; t < T_TAMM - 1.0; b++, t += B) { kick(t, b % 2 ? 0.24 : 0.36); hat(t + B / 2, 0.04); if (b % 2) snap(t, 0.12); const ch = ['A', 'F', 'C', 'G'][Math.floor(b / 2) % 4]; bass(t, RT[ch] * 2, 0.12, 0.13); if (b % 2 === 0) pluck(t + B / 2, k.CH[ch][1] * 2, 0.03, 0.2); }
    chime(wt(23), 1567.98, 0.05); thud(wt(26), 0.45); osc('sine', 300, 150, wt(26) + 0.02, 0.35, 0.05);
    swish(11.95, 0.35, 0.25); for (let i = 0; i < 6; i++) tick(wt(38) + i * 0.16, 2400, 0.05); swish(15.95, 0.35, 0.25);
    k.close(T_TAMM, T_WIPE, T_TAMM - 1);
  },
};
