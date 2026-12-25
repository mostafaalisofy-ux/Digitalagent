// Motion 1 «أول نظرة» (Arabic, the customer journey). Hook: a ring box snaps open while «تطلب الزواج… من أول نظرة؟» slams in.
// The camera pulls back: the box is the photo in an ad that shouts «اشترِ الآن» at someone who has never seen the brand; they leave.
// Then one continuous camera move down a path of three stations: يتعرّف (eye, «قصتك») → يقتنع (check, «دليلك») → يشتري (bag, «عرضك»).
// Overview: every step has its message. The path fills in order; at the last station the ring box opens again and this time
// the answer is a heart. Tamm hosts (thinking, explaining, thumbs up). The ring box is the owner's Gemini clip (hands only, graded
// to the brand's darks, see README); everything else is drawn.
const M1 = (() => {
  const T_TAMM = 21.85, T_WIPE = 23.1, DUR = 26.9;
  const AD = { x: 260, y: 640, w: 560, h: 880 }, CTA = { x: 300, y: 1322, w: 480, h: 100 };
  const Y = [2300, 2900, 3500], CS = [1, -1, 1], NR = 110;   // stations: y, which side the card sits on, node radius
  const STN = [{ ic: 'eye', lab: 'قصتك', t: 10.6 }, { ic: 'check', lab: 'دليلك', t: 12.05 }, { ic: 'bag', lab: 'عرضك', t: 14.46 }];
  const PATH = [[540, AD.y + AD.h], [540, Y[0] - NR], [540, Y[0] + NR], [540, Y[1] - NR], [540, Y[1] + NR], [540, Y[2] - NR]];

  const CAM = [[0, { x: 540, y: 945, z: 2.0, r: 0 }], [2.6, { x: 540, y: 950, z: 2.1, r: 0 }, (p) => p], [3.75, { x: 660, y: 1040, z: 0.9, r: 0 }],
    [7.8, { x: 670, y: 1050, z: 0.87, r: 0 }, (p) => p], [9.05, { x: 540, y: 2850, z: 0.5, r: 0 }], [10.0, { x: 540, y: 2890, z: 0.52, r: 0 }, (p) => p],
    [10.8, { x: 540, y: Y[0], z: 0.95, r: -0.02 }], [11.85, { x: 540, y: Y[0] + 25, z: 0.99, r: -0.02 }, (p) => p],
    [12.45, { x: 540, y: Y[1], z: 0.95, r: 0.02 }], [13.35, { x: 540, y: Y[1] + 25, z: 0.99, r: 0.02 }, (p) => p],
    [13.95, { x: 540, y: Y[2], z: 0.95, r: -0.015 }], [15.3, { x: 540, y: Y[2] + 25, z: 1.0, r: -0.015 }, (p) => p],
    [16.1, { x: 540, y: 2960, z: 0.56, r: 0 }], [18.7, { x: 540, y: 2990, z: 0.58, r: 0 }, (p) => p],
    [19.45, { x: 540, y: Y[2] + 30, z: 1.12, r: 0 }], [T_TAMM, { x: 540, y: Y[2] + 30, z: 1.2, r: 0 }, (p) => p]];
  // the person: feet position over time (world), with the times they walk
  const WALK = [[3.3, { x: 1350, y: 1520 }], [3.9, { x: 1010, y: 1520 }, eo], [7.15, { x: 1010, y: 1520 }], [7.7, { x: 1450, y: 1520 }, ei],
    [8.0, { x: 1450, y: 1650 }], [10.55, { x: 240, y: Y[0] + 150 }, eio], [11.7, { x: 240, y: Y[0] + 150 }], [12.4, { x: 840, y: Y[1] + 150 }, eio],
    [13.2, { x: 840, y: Y[1] + 150 }], [13.95, { x: 240, y: Y[2] + 150 }, eio]];
  const MOVING = [[3.3, 3.9], [7.15, 7.7], [8.0, 10.55], [11.7, 12.4], [13.2, 13.95]];

  // the ring box is the owner's clip (prep.py 'ring'): the lid lifts 1.0 s into it, on «الزواج» (0.62 s in the reel)
  const FOCUS = [0.486, 0.664], MEDIA = { x: AD.x, y: AD.y + 125, w: AD.w, h: 520 };   // the box as a fraction of the frame; the ad's photo
  const ringLt = (t) => (t < 6.75 ? t + 0.38 : t < 7.6 ? lerp(4.8, 0.98, eio(seg(t, 6.75, 7.6))) : 0.98);   // once the person leaves, a hand snaps it shut
  function placeOf(R, zoom) { const s = Math.max(R.w / W, R.h / H) * zoom, w = W * s, h = H * s; return { x: R.x + R.w / 2 - FOCUS[0] * w, y: R.y + R.h / 2 - FOCUS[1] * h, w, h }; }
  const lerpR = (a, b, k) => ({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), w: lerp(a.w, b.w, k), h: lerp(a.h, b.h, k) });
  // full frame in the hook, then (camera pulling back) it shrinks into the ad's photo; drawn in world units
  async function ringVideo(t, c) {
    const k = eix(seg(t, 2.75, 3.6)), push = lerp(1.06, 1.12, seg(t, 0, 2.75)), fw = W / c.z, fh = H / c.z, x0 = c.x - fw / 2, y0 = c.y - fh / 2;
    const R0 = { x: x0 + (fw * (1 - push)) / 2, y: y0 + (fh * (1 - push)) / 2 + 95 / c.z, w: fw * push, h: fh * push }, R = lerpR(R0, MEDIA, k), P = lerpR(R0, placeOf(MEDIA, 1.3), k);
    const im = await frameImg('ring', fno(ringLt(t)));
    ctx.save(); rr(R.x, R.y, R.w, R.h, lerp(0, 2, k)); ctx.clip(); if (t > 7.4) ctx.filter = `brightness(${lerp(1, 0.55, seg(t, 7.4, 7.9))})`;
    ctx.drawImage(im, P.x, P.y, P.w, P.h); ctx.filter = 'none'; ctx.restore();
  }
  // the second time, at the last station: the same box in a tile, and this time it is welcome
  async function ringTile(t) {
    const p = popIn(t, 19.05, 0.45, 1.9); if (p <= 0) return; const S = { x: -150, y: -150, w: 300, h: 300 }, P = placeOf(S, 1.7);
    const im = await frameImg('ring', fno(Math.max(0.7, 1.0 + (t - 19.35) * 0.9)));
    ctx.save(); ctx.translate(515, Y[2] + 10); ctx.scale(p, p); shadow(S.x, S.y, S.w, S.h, 44, 0.5);
    ctx.save(); rr(S.x, S.y, S.w, S.h, 44); ctx.clip(); ctx.drawImage(im, P.x, P.y, P.w, P.h); ctx.restore(); card(S.x, S.y, S.w, S.h, 44, null, COL.g4, 3); ctx.restore();
  }
  // a geometric person (not a real one): torso, head, eyes. o: sq (squash), look (-1..1), eye (scale), happy, a
  function person(x, y, s, o = {}) {
    const sq = o.sq || 0; atXY(x, y, s * (1 + sq), s * (1 - sq), () => {
      card(-74, -205, 148, 205, 62, COL.g3, COL.g5, 4); circle(0, -268, 66, COL.g4, COL.g5, 4);
      const lx = (o.look || 0) * 16, ey = -274;
      if (o.happy) [-22, 22].forEach((dx) => { ctx.save(); ctx.strokeStyle = COL.soft; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(dx + lx, ey + 6, 12, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); ctx.restore(); });
      else [-22, 22].forEach((dx) => { ctx.save(); ctx.translate(dx + lx, ey); ctx.scale(o.eye || 1, (o.eye || 1) * (o.blink ?? 1)); circle(0, 0, 10, COL.soft); ctx.restore(); });
    }, o.a ?? 1);
  }
  const blink = (t) => { for (const b of [1.1, 4.3, 6.2, 9.4, 11.3, 13.0, 16.8, 18.2]) { const u = t - b; if (u > 0 && u < 0.16) return Math.abs(Math.cos((u / 0.16) * Math.PI)); } return 1; };
  function adCard(t, a) {
    shadow(AD.x, AD.y, AD.w, AD.h, 42, 0.6 * a); ctx.save(); ctx.globalAlpha *= a; card(AD.x, AD.y, AD.w, AD.h, 42, COL.gr, COL.g3, 3);
    circle(AD.x + AD.w - 64, AD.y + 62, 30, COL.g3); bar(AD.x + AD.w - 300, AD.y + 44, 200, 18, COL.g5); T('مُموَّل', AD.x + AD.w - 110, AD.y + 98, { sz: 26, wt: 500, col: COL.mu, align: 'right' });
    ctx.fillStyle = COL.g2; ctx.fillRect(AD.x, AD.y + 125, AD.w, 520); bar(AD.x + AD.w - 420, AD.y + AD.h - 56, 380, 16, COL.g3);
    ctx.restore();
  }
  function ctaBtn(t, x, y, w, h, s = 1, a = 1) {
    at(x + w / 2, y + h / 2, s, () => { card(-w / 2, -h / 2, w, h, h / 2, COL.pu); T('اشترِ الآن', 0, 17, { sz: 46, wt: 700 }); }, 0, a);
  }
  function stationCard(i, t, a) {
    const cx = 540 + CS[i] * 330, cy = Y[i], w = 400, h = 250, p = popIn(t, STN[i].t + 0.25, 0.5, 1.6);
    if (p <= 0) return; const hl = [15.6, 16.05, 16.55][i], k = 1 + 0.08 * Math.sin(Math.PI * seg(t, hl, hl + 0.35));
    at(cx, cy, p * k, () => { shadow(-w / 2, -h / 2, w, h, 34, 0.5); card(-w / 2, -h / 2, w, h, 34, COL.gr, COL.g4, 3);
      if (i === 0) icon('play', 0, -38, 96, seg(t, STN[0].t + 0.45, STN[0].t + 1.0));
      if (i === 1) for (let j = 0; j < 3; j++) icon('star', (j - 1) * 82, -40, 66, seg(t, STN[1].t + 0.45 + j * 0.12, STN[1].t + 0.95 + j * 0.12), { lw: 5 });
      if (i === 2) { const tap = 15.0; at(0, -40, 1 - 0.08 * Math.sin(Math.PI * seg(t, tap, tap + 0.2)), () => { card(-140, -34, 280, 68, 34, COL.pu); T('اشترِ الآن', 0, 13, { sz: 34, wt: 700 }); }); ripple(0, -40, t, tap, COL.soft); }
      T(STN[i].lab, 0, 92, { sz: 58, wt: 700 }); }, 0, a);
  }
  function node(i, t, lit) {
    const p = popIn(t, [9.1, 9.4, 9.7][i], 0.45, 2) * (i === 2 ? 1 - eio(seg(t, 18.9, 19.2)) : 1); lit = clamp(lit); if (p <= 0) return; const [x, y] = [540, Y[i]];
    at(x, y, p, () => { circle(0, 0, NR, COL.gr, lit > 0 ? mix(COL.g4, COL.pu, lit) : COL.g4, 6);
      icon(STN[i].ic, 0, 0, 118, seg(t, STN[i].t - 0.1, STN[i].t + 0.6), { lw: 8, cols: i === 0 ? [COL.soft, COL.pi] : null, fill: i === 2 && t > 15.05 ? COL.pu : null, fillA: 0.9 }); });
  }

  async function draw(t) {
    const hookHits = [0.22, 0.62, 1.66, 1.9, 2.22], [sx, sy] = shake(t, [...hookHits, 4.49, 5.05], 14), c = { ...kf(t, CAM), sx, sy };
    grid(c, eo(seg(t, 2.9, 3.8)));
    await world(c, async () => {
      // the ad
      const adA = eo(seg(t, 2.85, 3.35)); if (adA > 0 && t < 10.5) adCard(t, adA);
      if (t < 10.5) { await ringVideo(t, c);
        const ca = eo(seg(t, 3.0, 3.5)), punch = 1 + 0.14 * Math.sin(Math.PI * seg(t, 4.49, 4.75)) + 0.18 * Math.sin(Math.PI * seg(t, 5.05, 5.35)) + 0.03 * Math.sin(t * 9) * seg(t, 5.3, 5.5) * (1 - seg(t, 7.0, 7.3));
        if (ca > 0) ctaBtn(t, CTA.x, CTA.y, CTA.w, CTA.h, punch, ca); }
      // the journey: a path from the ad down to three stations
      if (t > 8.6) { path(PATH, eio(seg(t, 8.75, 9.95)), COL.g4, 8); path(PATH, eio(seg(t, 17.65, 18.75)), COL.pu, 8); }
      for (let i = 0; i < 3; i++) node(i, t, Math.sin(Math.PI * seg(t, 17.8 + i * 0.32, 18.25 + i * 0.32)) + (i === 2 ? seg(t, 18.6, 18.9) : 0));
      for (let i = 0; i < 3; i++) stationCard(i, t, 1);
      // the offer, the second time: the ring box at the last station
      if (t > 19.05) await ringTile(t);
      // the person
      const P = t < 3.3 ? null : kf(t, WALK, eio), mv = MOVING.some(([a, b]) => t > a && t < b), step = mv ? Math.abs(Math.sin(t * 13)) * 16 : 0;
      if (P) { const look = t < 7.15 ? -1 : t < 10.55 ? 0 : t < 11.7 ? 1 : t < 12.4 ? 0 : t < 13.2 ? -1 : 1, wide = 1 + 0.4 * Math.sin(Math.PI * seg(t, 4.5, 5.3));
        const happy = t > 12.35 && t < 13.1 || t > 19.85, sq = squash(t, 3.9) + squash(t, 10.55) + squash(t, 12.4, 0.1) + squash(t, 13.95, 0.1) + squash(t, 19.85, 0.14);
        person(P.x, P.y - step, 1, { look, eye: wide, blink: blink(t), happy, sq, a: t < 3.4 ? seg(t, 3.3, 3.4) : 1 });
        // a «؟» over the head while the ad shouts; a heart the second time
        const qa = popIn(t, 5.75, 0.4, 2.2) * (1 - seg(t, 7.0, 7.2)); if (qa > 0) at(P.x + 70, P.y - 420, qa, () => { circle(0, 0, 52, COL.gr, COL.g4, 4); T('؟', 0, 22, { sz: 70, wt: 700 }); });
        if (t > 19.8) at(P.x + 40, P.y - 420, popIn(t, 19.85, 0.5, 2.4), () => icon('heart', 0, 0, 120, seg(t, 19.9, 20.5), { col: COL.pi, lw: 9, fill: COL.pu, fillA: 0.85 })); }
    });
    // Tamm hosts, in the frame: thinking while the ad shouts, explaining over the map, thumbs up on «تمّ»
    tamm(t, 200, 1885, 470, [[5.55, 'thinking']], { out: 7.75 });
    tamm(t, 205, 1850, 500, [[15.45, 'explaining']], { out: 17.5 });
    // captions
    if (t < 3.2) { const h1 = slam('تطلب الزواج', 540, 540, t, 0, { at: [0.22, 0.62], sz: 150, hi: [1], t1: 2.8 }); slam('من أول نظرة؟', 540, 705, t, 0, { at: [1.66, 1.9, 2.22], sz: 120, t1: 2.85 }); }
    else { const sa = 0.94 * seg(t, 2.9, 3.3) * (1 - seg(t, T_TAMM - 0.3, T_TAMM)); ctx.fillStyle = `rgba(9,9,13,${sa})`; ctx.fillRect(0, 0, W, 545); scrim(545, 760, sa); }
    const C = [[[{ s: 'هذا بالضبط إعلان «اشترِ الآن»', i: 5, hi: [3, 4] }, { s: 'لواحد أول مرة يشوفك.', i: 10, hi: [1, 2] }], 7.85],
      [[{ s: 'العميل يمشي ثلاث خطوات:', i: 14, hi: [2, 3] }], 10.35], [[{ s: 'يتعرّف عليك.', i: 18, sz: 104 }], 11.85], [[{ s: 'يقتنع فيك.', i: 20, sz: 104 }], 13.3],
      [[{ s: 'وبعدها… يشتري.', i: 22, hi: [1], sz: 104 }], 15.2], [[{ s: 'كل خطوة لها رسالتها.', i: 24, hi: [3] }], 17.4],
      [[{ s: 'رتّب الرحلة…', i: 28 }, { s: 'والبيع يجي بعدها.', i: 30, hi: [0] }], T_TAMM - 0.3]];
    for (const [L, t1] of C) if (t > wt(L[0].i) - 0.2 && t < t1 + 0.5) caps(L, t, t1, { y: 400 });
    if (t >= T_TAMM - 0.3) { ctx.fillStyle = `rgba(9,9,13,${0.82 * eo(seg(t, T_TAMM - 0.3, T_TAMM + 0.1))})`; ctx.fillRect(0, 0, W, H); stampTamm(t, T_TAMM, 540, 880);
      tamm(t, 540, 1730, 440, [[T_TAMM + 0.15, 'gotit']]); }
  }

  function score(k) {
    const { osc, noise, stab, pad, pluck, kick, hat, clap, snap, bass, whoosh, swish, hit, thud, pop, tick, chime, RT } = k, B = 0.5, CHS = ['Am7', 'F', 'C', 'G'];
    pad(0, 'Am7', 2.8, 0.035, 0.5);
    [0.22, 0.62].forEach((t, i) => { thud(t, 0.75); snap(t, 0.18); if (i === 1) { pop(t + 0.02, 900, 0.12); chime(t + 0.12, 1318.5, 0.06); } });
    [1.66, 1.9, 2.22].forEach((t, i) => { thud(t, 0.45 + i * 0.12); tick(t, 1600 + i * 300, 0.05); });
    whoosh(2.7, 0.6, 0.35, false); osc('sine', 220, 110, 2.95, 0.5, 0.08);
    const groove = (t0, t1, full = true) => { for (let t = t0; t < t1 - 0.01; t += B) { const n = Math.round((t - t0) / B), ch = CHS[Math.floor(n / 4) % 4];
      kick(t, full ? 0.75 : 0.45); hat(t + B / 2, 0.06); if (full && n % 2 === 1) clap(t, 0.16); bass(t + B / 2, RT[ch], 0.2, 0.18); if (n % 4 === 0) pad(t, ch, B * 4, 0.022, 0.5); } };
    groove(3.05, 7.05, false);
    [4.49, 5.05].forEach((t) => { stab(t, 'G', 0.06, 0.3); pop(t, 600, 0.1); kick(t, 0.6); });
    pop(5.75, 500, 0.09); osc('triangle', 660, 440, 5.8, 0.4, 0.05);
    swish(7.15, 0.35, 0.3, 0.5); swish(6.75, 0.3, 0.2, 0.4); thud(7.55, 0.35); [523.25, 440, 349.23].forEach((f, i) => pluck(7.3 + i * 0.14, f, 0.05));
    whoosh(8.1, 0.8, 0.35, false);
    for (let i = 0; i < 10; i++) tick(8.8 + i * 0.11, 900 + i * 90, 0.035);
    [9.1, 9.4, 9.7].forEach((t, i) => pop(t, 520 + i * 160, 0.09));
    groove(10.1, 17.6);
    STN.forEach((s, i) => { swish(s.t - 0.35, 0.3, 0.22); chime(s.t, [880, 1046.5, 1318.5][i], 0.05); stab(s.t, ['F', 'C', 'G'][i], 0.05, 0.35); });
    pop(15.0, 1000, 0.12); chime(15.05, 1568, 0.05);
    whoosh(15.5, 0.6, 0.3, false); [15.6, 16.05, 16.55].forEach((t, i) => pluck(t, [659.25, 783.99, 987.77][i], 0.07));
    pad(17.6, 'F', 1.4, 0.03); for (let i = 0; i < 12; i++) tick(17.7 + i * 0.09, 700 + i * 70, 0.035);
    [17.8, 18.12, 18.44].forEach((t, i) => pluck(t, [523.25, 659.25, 783.99][i], 0.06));
    whoosh(18.85, 0.55, 0.3); pop(19.05, 600, 0.1); chime(19.6, 1318.5, 0.05);
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => pluck(19.85 + i * 0.08, f, 0.06, (i - 1.5) * 0.3)); pad(19.85, 'C', 2.2, 0.03);
    k.close(T_TAMM, T_WIPE, 20.5);
  }
  return { DUR, T_TAMM, T_WIPE, COVER: 2.45, tag: 'رحلة العميل', images: ['tamm_thinking.png', 'tamm_explaining.png', 'tamm_gotit.png'], draw, score };
})();
const REEL = M1;
