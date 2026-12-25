// Looks5 · reel 1 «الجمهور مش كل الناس» (AR): newsprint. A page of Soft White paper; the photo is screened in Obsidian
// halftone dots, with a second, purple spot plate (slightly off register). Headlines and captions are set in Plex like a page.
// Story: an ad shouted at everyone reaches no one; circle one person, learn what they need, fear and where they spend time,
// write to them, and the people like them feel spoken to.
const INKC = '#09090D', PF = { x: 70, y: 640, w: 940, h: 840 }, PC = [540, 1060];
const T_TAMM = 20.55, T_WIPE = T_TAMM + 1.25;
let PAPER, STAMP;
// the crowd, in photo (world) coordinates: feet positions, 4 rows of 5, back rows smaller; some carry a bag (the trait)
const CROWD = [];
for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
  CROWD.push({ x: PF.x + 120 + c * 175 + (r % 2 ? 58 : -12) + (rnd(r * 7 + c) - 0.5) * 30, y: PF.y + 290 + r * 165 + (rnd(r * 3 + c * 5) - 0.5) * 18,
    s: 0.8 + r * 0.075, sh: 0.5 + rnd(r * 13 + c * 3) * 0.32, bag: false });
}
const ME = 12, LIKE = [12, 7, 16, 3, 19, 5];   // the chosen one, then the ones like them (nearest first)
LIKE.forEach((i) => (CROWD[i].bag = true));
const grey = (d) => { const v = Math.round(255 * (1 - clamp(d))); return `rgb(${v},${v},${v})`; };

// a pictogram person (no face): head and shoulders, shaded so the halftone gives it form. solid = flat fill (purple plate)
function fig(g, f, dark, solid) {
  const { x, y, s } = f, hr = 26 * s, hy = y - 130 * s;
  g.beginPath(); g.moveTo(x - 44 * s, y); g.lineTo(x - 44 * s, y - 58 * s); g.quadraticCurveTo(x - 44 * s, y - 94 * s, x, y - 94 * s);
  g.quadraticCurveTo(x + 44 * s, y - 94 * s, x + 44 * s, y - 58 * s); g.lineTo(x + 44 * s, y); g.closePath();
  if (solid) g.fillStyle = solid; else { const gr = g.createLinearGradient(x - 44 * s, 0, x + 44 * s, 0); gr.addColorStop(0, grey(dark * 0.5)); gr.addColorStop(1, grey(dark)); g.fillStyle = gr; }
  g.fill();
  if (solid) g.fillStyle = solid; else { const rg = g.createRadialGradient(x - hr * 0.4, hy - hr * 0.4, hr * 0.1, x, hy, hr * 1.05); rg.addColorStop(0, grey(dark * 0.35)); rg.addColorStop(1, grey(dark)); g.fillStyle = rg; }
  g.beginPath(); g.arc(x, hy, hr, 0, Math.PI * 2); g.fill();
  if (f.bag) { g.fillStyle = solid || grey(dark * 1.15); g.fillRect(x + 30 * s, y - 50 * s, 34 * s, 36 * s); g.strokeStyle = solid || grey(dark * 1.15); g.lineWidth = 6 * s;
    g.beginPath(); g.arc(x + 47 * s, y - 50 * s, 10 * s, Math.PI, 0); g.stroke(); }
}
// the camera inside the photo: world point (x, y) shows at the photo's centre, scaled by z
function cam(t) {
  const me = CROWD[ME], zx = me.x, zy = me.y - 72 * me.s;
  return kf(t, [[0, { x: 540, y: 1060, z: 1 }], [3.6, { x: 540, y: 1060, z: 1 }], [4.6, { x: 540, y: 1040, z: 1.12 }, eio], [9.75, { x: 540, y: 1040, z: 1.12 }],
    [10.45, { x: zx, y: zy, z: 2.9 }], [15.3, { x: zx, y: zy, z: 2.9 }], [16.1, { x: 540, y: 1060, z: 1 }], [19.1, { x: 540, y: 1060, z: 1 }], [19.6, { x: 540, y: 1060, z: 0.94 }, eio]]);
}
const toS = (c, x, y) => [(x - c.x) * c.z + PC[0], (y - c.y) * c.z + PC[1]];
// the black plate: the photo's tone, the megaphone and its sound, the crowd
function plateK(g, t) {
  const bg = g.createLinearGradient(0, PF.y, 0, PF.y + PF.h); bg.addColorStop(0, grey(0.07)); bg.addColorStop(0.55, grey(0.16)); bg.addColorStop(1, grey(0.3));
  g.fillStyle = bg; g.fillRect(PF.x - 600, PF.y - 600, PF.w + 1200, PF.h + 1200);
  const fade = eio(seg(t, 8.3, 9.2)) * (1 - eio(seg(t, 15.3, 16.0))), meg = 1 - eio(seg(t, 7.7, 8.4));
  if (meg > 0) {   // the megaphone, shouting at everyone: rings travel out and die before they reach anyone
    g.save(); g.globalAlpha = meg; const mx = 860, my = 740, ang = 2.45, mo = [mx + Math.cos(ang) * 110, my + Math.sin(ang) * 110];
    for (let k = 0; k < 5; k++) { const ph = ((t - 0.3) * 1.25 + k / 5) % 1; if (t < 0.3) continue; const R = 40 + ph * 640;
      g.save(); g.globalAlpha = meg * Math.pow(1 - ph, 1.5); g.strokeStyle = grey(0.62); g.lineWidth = 14; g.beginPath(); g.arc(mo[0], mo[1], R, ang - 0.55, ang + 0.55); g.stroke(); g.restore(); }
    g.translate(mx, my); g.rotate(ang); g.fillStyle = grey(0.9); g.beginPath(); g.moveTo(0, -24); g.lineTo(112, -64); g.lineTo(112, 64); g.lineTo(0, 24); g.closePath(); g.fill();
    g.fillStyle = grey(0.6); g.fillRect(-46, -20, 50, 40); g.fillStyle = grey(0.95); g.fillRect(12, 20, 22, 46); g.restore();
  }
  CROWD.forEach((f, i) => { let d = i === ME ? lerp(f.sh, 0.92, seg(t, 8.3, 9.2)) : f.sh; g.globalAlpha = i === ME ? 1 : lerp(1, lerp(0.3, 0.07, seg(t, 9.8, 10.4) * (1 - seg(t, 15.2, 15.6))), fade);
    const L = LIKE.indexOf(i); if (L >= 0) d *= lerp(1, 0.38, eo(seg(t, likeAt(L), likeAt(L) + 0.3)) * (1 - seg(t, 19.1, 19.4)));
    fig(g, f, d); }); g.globalAlpha = 1;
}
const likeAt = (L) => (L === 0 ? 15.75 : wt(30) + (L - 1) * 0.42);
// the purple plate: the chosen one and the people like them
function plateP(g, t) {
  LIKE.forEach((i, L) => { const p = eo(seg(t, likeAt(L), likeAt(L) + 0.3)) * (1 - seg(t, 19.1, 19.4)); if (p <= 0) return; g.save(); g.globalAlpha = p; fig(g, CROWD[i], 1, '#000'); g.restore(); });
}
// a boxed note with a leader to a point (the questions about the person), in the page's ink
function note(s, ic, bx, by, px, py, t, t0, t1) {
  const p = eo5(seg(t, t0, t0 + 0.4)), q = ei(seg(t, t1, t1 + 0.3)); if (p <= 0 || q >= 1) return; const sz = 42, w = tw(s, sz, 600) + 120, h = 92;
  ctx.save(); ctx.globalAlpha = 1 - q;
  path([[bx, by], [px, py]], eo(seg(t, t0 + 0.1, t0 + 0.45)), INKC, 4); circle(px, py, 9 * p, INKC);
  at(bx, by, lerp(0.85, 1, p), () => { card(-w / 2, -h / 2, w, h, 4, '#F5F3FA', INKC, 4); icon(ic, w / 2 - 50, 0, 50, seg(t, t0 + 0.1, t0 + 0.7), { col: INKC, lw: 5 });
    T(s, w / 2 - 92, sz * 0.36, { sz, wt: 600, col: INKC, align: 'right' }); }, 0, p);
  ctx.restore();
}
const HL = { sz: 150, col: INKC, hic: COL.pu };
const REEL = {
  DUR: T_WIPE + 3.8, T_TAMM, T_WIPE, COVER: 1.45, images: [],
  init() {
    PAPER = makePaper(W, H, '#F5F3FA', { seed: 11 });
    STAMP = makeCanvas(640, 380); const g = STAMP.getContext('2d'); g.strokeStyle = COL.pu; g.lineWidth = 16; g.lineJoin = 'round';
    g.beginPath(); g.roundRect(20, 20, 600, 340, 26); g.stroke(); g.font = '700 220px Plex'; g.direction = 'rtl'; g.textAlign = 'center'; g.fillStyle = COL.pu; g.fillText('تمّ.', 320, 268);
    g.globalCompositeOperation = 'destination-out'; const r = seeded(5);
    for (let i = 0; i < 1600; i++) { g.globalAlpha = 0.25 + r() * 0.75; g.beginPath(); g.arc(r() * 640, r() * 380, 0.6 + r() * 2.4, 0, Math.PI * 2); g.fill(); }
  },
  async draw(t) {
    const [sx, sy] = shake(t, [wt(0), wt(1), wt(35)], 9, 0.3); ctx.translate(sx, sy);
    ctx.drawImage(PAPER, -24, -24, W + 48, H + 48);   // a little bleed, so the shake never shows an edge
    // masthead
    T('ملحق التسويق', 1010, 226, { sz: 28, wt: 500, col: INKC, align: 'right' }); T('الاستهداف', 70, 226, { sz: 28, wt: 500, col: COL.mu, align: 'left' });
    ctx.fillStyle = INKC; ctx.fillRect(70, 246, 940, 4); ctx.fillRect(70, 256, 940, 1.5);
    // the photo: two plates, then its rule
    const lift = eio(seg(t, 19.05, 19.45)), c = cam(t);
    if (lift < 1) {
      const Lk = inkLayer('k', 5), Lp = inkLayer('p', 5);
      for (const L of [Lk, Lp]) { L.g.save(); L.g.beginPath(); L.g.rect(PF.x, PF.y, PF.w, PF.h); L.g.clip(); L.g.translate(PC[0], PC[1]); L.g.scale(c.z, c.z); L.g.translate(-c.x, -c.y); }
      plateK(Lk.g, t); plateP(Lp.g, t); for (const L of [Lk, Lp]) L.g.restore();
      ctx.save(); ctx.translate(0, -lift * 60);
      screenInk(Lp, 9, 0.26, COL.pu, { comp: 'multiply', dx: 3, dy: -2, a: 1 - lift });
      screenInk(Lk, 9, Math.PI / 4, INKC, { a: 0.93 * (1 - lift) });
      ctx.globalAlpha = 1 - lift; ctx.strokeStyle = INKC; ctx.lineWidth = 2; ctx.strokeRect(PF.x, PF.y, PF.w, PF.h);
      // the marker ring around the chosen one
      const me = CROWD[ME], [mx, my] = toS(c, me.x, me.y - 70 * me.s), rp = eo(seg(t, wt(15), wt(17) + 0.2)), rq = seg(t, 9.75, 10.2);
      if (rp > 0 && rq < 1) { ctx.save(); ctx.globalAlpha *= 1 - rq; ctx.strokeStyle = COL.pu; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath();
        for (let k = 0; k <= 60 * rp; k++) { const a = -1.9 + (k / 60) * Math.PI * 2.15, rr0 = 112 * c.z * (1 + 0.06 * Math.sin(k * 0.7)); const X = mx + Math.cos(a) * rr0 * 0.9, Y = my + Math.sin(a) * rr0 * 1.1; k ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }
        ctx.stroke(); ctx.restore(); }
      // the questions about them
      const [hx, hy] = toS(c, me.x, me.y - 130 * me.s), [bgx, bgy] = toS(c, me.x + 47 * me.s, me.y - 32 * me.s), [bdx, bdy] = toS(c, me.x - 20 * me.s, me.y - 40 * me.s);
      note('وش يحتاج؟', 'bag', 790, 1290, bgx, bgy, t, wt(18) - 0.05, 13.55);
      note('وش يقلقه؟', 'question', 250, 760, hx - 40, hy - 10, t, wt(20) - 0.05, 13.55);
      note('ووين يقضي وقته؟', 'clock', 300, 1370, bdx, bdy, t, wt(22) - 0.05, 13.55);
      // the ad written to them
      const ap = eo5(seg(t, wt(25) - 0.05, wt(25) + 0.4)), aq = eix(seg(t, 15.2, 15.6));
      if (ap > 0 && aq < 1) { ctx.save(); ctx.globalAlpha *= 1 - aq; ctx.translate(0, (1 - ap) * 80 + aq * 60);
        card(190, 1150, 700, 290, 2, '#F5F3FA', INKC, 5); ctx.strokeStyle = INKC; ctx.lineWidth = 1.5; ctx.strokeRect(202, 1162, 676, 266);
        T('إعلان', 860, 1206, { sz: 28, wt: 500, col: COL.mu, align: 'right' });
        kline('هذا لك.', 860, 1300, t, 0, { sz: 78, at: [wt(26), wt(27)], col: INKC, align: 'right' });
        [[860, 1350, 520], [860, 1390, 400]].forEach(([x, y, w], k) => { const p = eo(seg(t, wt(27) + 0.1 + k * 0.12, wt(27) + 0.5 + k * 0.12)); ctx.fillStyle = rgba(INKC, 0.22); ctx.fillRect(x - w * p, y, w * p, 14); });
        path([[540, 1150], [540, 1050]], eo(seg(t, wt(27), wt(27) + 0.4)), INKC, 4); ctx.restore(); }
      ctx.restore();
    }
    // headlines (the narration's key words), set like a page
    slam('إعلانك للكل؟', 540, 500, t, 0, { ...HL, at: [wt(0), wt(1)], t1: 7.85, from: 1.9 });
    kline('يعني ما هو لأحد.', 540, 598, t, 0, { sz: 62, wt: 600, at: cueAt(2, 4), t1: 7.85, col: INKC, hi: [3], hic: COL.pu });
    kline('اختر شخص واحد.', 540, 500, t, 0, { sz: 132, at: cueAt(15, 3), t1: 13.55, col: INKC });
    kline('واكتب له هو.', 540, 500, t, 0, { sz: 132, at: cueAt(25, 3), t1: 15.35, col: INKC });
    kline('اللي يشبهونه…', 540, 500, t, 0, { sz: 132, at: cueAt(30, 2), t1: 19.1, col: INKC });
    // the caption under the photo
    ctx.fillStyle = INKC; ctx.globalAlpha = 1 - lift; ctx.fillRect(70, 1508, 940, 2); ctx.globalAlpha = 1;
    kline('لما تكلّم كل الناس…', 1010, 1590, t, 0, { sz: 56, wt: 600, at: cueAt(6, 4), t1: 7.75, col: INKC, align: 'right' });
    kline('ما أحد يحس إنك تقصده.', 1010, 1668, t, 0, { sz: 56, wt: 600, at: cueAt(10, 5), t1: 7.75, col: INKC, align: 'right' });
    kline('يحسون إنك تكلّمهم.', 1010, 1590, t, 0, { sz: 56, wt: 600, at: cueAt(32, 3), t1: 19.05, col: INKC, align: 'right', hi: [2], hic: COL.pu });
    // the tagline: «قول.» set in the headline's type, «تمّ.» stamped in purple
    slam('قول.', 540, 930, t, 0, { sz: 250, col: INKC, at: [wt(35)], from: 1.6 });
    const sp = seg(t, T_TAMM - 0.04, T_TAMM + 0.1); if (sp > 0) { const k = lerp(1.45, 1, ei(sp)); at(540, 1260, k, () => { ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(STAMP, -320, -190); }, -0.11, clamp(sp * 3) * 0.95); }
  },
  score(k) {
    const { osc, noise, kick, hat, clap, bass, pad, pluck, thud, hit, pop, key, chime, swish, CH } = k, B = 0.6;
    // the press: a low thump on the beat, the clack of the platen on the off-beats, a ratchet every bar
    for (let t = 0.3; t < 19.0; t += B) { const bar = Math.floor((t - 0.3) / (B * 4)), beat = Math.round((t - 0.3) / B) % 4;
      osc('sine', 95, 45, t, 0.22, beat === 0 ? 0.42 : 0.26); noise(t + B / 2, 0.035, 'bandpass', 2300, 1.6, 0.13); noise(t, 0.02, 'highpass', 5200, 0.8, 0.05, 0.001, 0.25);
      if (beat === 3) for (let r = 0; r < 3; r++) noise(t + B / 2 + 0.07 + r * 0.05, 0.015, 'bandpass', 3400, 2, 0.06, 0.001, -0.2);
      bass(t, (bar % 8 < 4 ? [55, 55, 43.65, 43.65] : [65.41, 65.41, 49, 49])[bar % 4], 0.22, 0.12); }
    pad(0.3, 'Am7', 7.7, 0.024); pad(8.1, 'Fmaj7', 5.6, 0.024); pad(13.8, 'C', 5.4, 0.026);
    [wt(0), wt(1)].forEach((t) => { thud(t, 0.8); clap(t, 0.2); }); hit(wt(1), 0.45);
    for (let i = 2; i < 6; i++) key(wt(i), 0.12);
    for (let i = 6; i < 15; i++) key(wt(i), 0.06);
    noise(wt(15), 0.9, 'bandpass', 2600, 2.5, 0.12, 0.4, 0.1, 4200);   // the marker going round
    swish(9.75, 0.6, 0.22); [18, 20, 22].forEach((i, j) => { pop(wt(i), 620 + j * 120, 0.12); pluck(wt(i) + 0.05, [440, 523.25, 659.25][j], 0.05); });
    for (let i = 25; i < 28; i++) key(wt(i), 0.14); chime(wt(27) + 0.3, 1318.5, 0.04);
    swish(15.3, 0.6, 0.2, 0.3); LIKE.forEach((_, L) => pluck(likeAt(L), [523.25, 587.33, 659.25, 783.99, 880, 1046.5][L], 0.06, (L % 2 ? 0.3 : -0.3)));
    thud(wt(35), 0.9); clap(wt(35), 0.2);
    k.close(T_TAMM, T_WIPE, 19.3);
  },
};
