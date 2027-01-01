// Motion 2 "Cover your logo" (English, brand consistency). Hook: a black bar slams over a post's logo: "Cover your logo. Would anyone
// still know it's you?" The camera pulls back: the post is one of nine, and every one looks different (typeface, layout, light or dark),
// so people meet the brand for the first time, every time ("Who's this?"). The camera drops to a brand kit: one colour, one typeface,
// one layout. Pulled back, the kit is applied and the nine posts flip, one by one, into one system. The logos are covered again, and
// the feed is still recognisable. Generic posts and a placeholder mark only: no real brands. Tamm hosts.
const M2 = (() => {
  const T_TAMM = 20.8, T_WIPE = 22.05, DUR = 25.85;
  const CELL = 300, GAP = 24, GC = [540, 1300], KIT_Y = 2500;
  const cellXY = (i) => [GC[0] + ((i % 3) - 1) * (CELL + GAP), GC[1] + (Math.floor(i / 3) - 1) * (CELL + GAP)];
  const SERIF = "'Bitstream Charter', 'Caladea', 'DejaVu Serif', serif", MONO = "'DejaVu Sans Mono', 'Courier 10 Pitch', monospace", SANS = 'Satoshi, Plex';
  // nine posts that ignore each other: [background, ink, font, weight, words, layout, logo corner]
  const BEFORE = [
    ['#F5F3FA', '#17171E', SERIF, 400, 'Fresh picks', 'circle-br', 'tr'], ['#17171E', '#F5F3FA', MONO, 400, 'NEW IN', 'img-top', 'tr'],
    ['#96939F', '#09090D', SANS, 700, 'OPEN TODAY', 'center', 'tl'], ['#09090D', '#F5F3FA', SERIF, 400, 'Thank you', 'frame', 'bc'],
    ['#F5F3FA', '#2E2D39', SANS, 700, 'Hello, Friday', 'img-left', 'tl'], ['#3A3946', '#F5F3FA', MONO, 700, 'BACK IN STOCK', 'stripes', 'tr'],
    ['#22212B', '#F5F3FA', SERIF, 700, 'The weekend', 'img-full', 'br'], ['#F5F3FA', '#09090D', MONO, 400, 'sale.', 'dot', 'tr'],
    ['#96939F', '#F5F3FA', SANS, 500, 'Meet the team', 'img-top', 'tc']];
  const WORDS = ['New in', 'Fresh picks', 'Open today', 'Thank you', 'Hello, Friday', 'Back in stock', 'The weekend', 'Last call', 'Meet the team'];
  const HOOK = 4;   // the post in the hook is the centre one

  function mark(x, y, s, ink) { ctx.save(); ctx.globalAlpha *= 0.9; circle(x, y, 13 * s, null, ink, 4 * s); bar(x + 20 * s, y - 5 * s, 46 * s, 10 * s, ink); ctx.restore(); }   // a placeholder logo
  const corner = (c, h) => ({ tl: [-h + 34, -h + 34], tr: [h - 100, -h + 34], bl: [-h + 34, h - 34], br: [h - 100, h - 34], bc: [-33, h - 34], tc: [-33, -h + 34] })[c];
  function before(i) {
    const [bg, ink, fam, wt, txt, lay, lc] = BEFORE[i], h = CELL / 2;
    card(-h, -h, CELL, CELL, 14, bg); ctx.save(); rr(-h, -h, CELL, CELL, 14); ctx.clip();
    const img = mix(bg, ink, 0.22);
    if (lay === 'circle-br') circle(h - 70, h - 70, 110, img);
    if (lay === 'img-top') { ctx.fillStyle = img; ctx.fillRect(-h, -h, CELL, CELL * 0.55); }
    if (lay === 'img-left') { ctx.fillStyle = img; ctx.fillRect(-h, -h, CELL * 0.42, CELL); }
    if (lay === 'img-full') { ctx.fillStyle = img; ctx.fillRect(-h + 18, -h + 18, CELL - 36, CELL - 36); }
    if (lay === 'frame') card(-h + 22, -h + 22, CELL - 44, CELL - 44, 6, null, ink, 3);
    if (lay === 'stripes') { ctx.strokeStyle = img; ctx.lineWidth = 16; for (let k = -6; k < 6; k++) { ctx.beginPath(); ctx.moveTo(k * 50, -h); ctx.lineTo(k * 50 + CELL, h); ctx.stroke(); } }
    if (lay === 'dot') circle(-h + 90, -20, 60, '#2E2D39');
    ctx.restore();
    ctx.save(); ctx.fillStyle = ink; ctx.textBaseline = 'alphabetic'; ctx.direction = 'ltr';
    const sz = { 'circle-br': 46, 'img-top': 40, center: 40, frame: 50, 'img-left': 40, stripes: 30, 'img-full': 44, dot: 56, 'img-top2': 30 }[lay] || 34;
    ctx.font = `${wt} ${sz}px ${fam}`; if (fam === SANS && wt === 700 && txt === txt.toUpperCase()) ctx.letterSpacing = '4px';
    const pos = { 'circle-br': ['left', -h + 30, -h + 110], 'img-top': ['left', -h + 26, h - 50], center: ['center', 0, 14], frame: ['center', 0, 16], 'img-left': ['left', -h + 140, 10],
      stripes: ['center', 0, 12], 'img-full': ['center', 0, 16], dot: ['left', -h + 40, h - 46] }[lay];
    ctx.textAlign = pos[0]; if (lay === 'stripes' || lay === 'img-full') { const w = ctx.measureText(txt).width + 30; card(-w / 2, -26, w, 52, 4, bg); ctx.fillStyle = ink; }
    if (lay === 'img-left') { const [a, b] = txt.split(' '); ctx.fillText(a, pos[1], pos[2] - 20); ctx.fillText(b, pos[1], pos[2] + 28); } else ctx.fillText(txt, pos[1], pos[2]); ctx.restore();
    const [lx, ly] = corner(lc, h); mark(lx + 13, ly, 1, ink); return [lx - 18, ly - 26, 100, 52];
  }
  function after(i) {   // one system: graphite, the image block, the purple accent, Satoshi, the mark top-left
    const h = CELL / 2; card(-h, -h, CELL, CELL, 14, COL.gr, COL.g3, 2);
    card(-h + 16, -h + 64, CELL - 32, 150, 10, COL.g3); ctx.save(); rr(-h + 16, -h + 64, CELL - 32, 150, 10); ctx.clip(); circle(-h + 16 + ((i * 53) % 220) + 30, -h + 64 + 150, 70 + (i % 3) * 14, COL.g4); ctx.restore();
    ctx.fillStyle = COL.pu; ctx.fillRect(-h + 18, h - 72, 44, 7);
    ctx.save(); ctx.font = `700 34px ${SANS}`; ctx.fillStyle = COL.soft; ctx.textAlign = 'left'; ctx.direction = 'ltr'; ctx.fillText(WORDS[i], -h + 18, h - 26); ctx.restore();
    mark(-h + 30, -h + 32, 0.9, COL.soft); return [-h + 4, -h + 8, 100, 50];
  }
  // a post: flips from its own look to the system (sys 0..1); cover 0..1 slams a bar over its logo
  function post(i, x, y, s, o = {}) {
    const sys = o.sys || 0, fl = Math.abs(Math.cos(Math.PI * sys)), sx = Math.max(0.02, fl) * s;
    atXY(x, y, sx, s, () => { shadow(-CELL / 2, -CELL / 2, CELL, CELL, 14, 0.45); const L = sys < 0.5 ? before(i) : after(i);
      const cv = o.cover || 0; if (cv > 0) { const k = lerp(1.7, 1, back(clamp(cv), 1.5)); at(L[0] + L[2] / 2, L[1] + L[3] / 2, k, () => card(-L[2] / 2 - 6, -L[3] / 2 - 4, L[2] + 12, L[3] + 8, 8, COL.ob), 0, clamp(cv * 4)); } }, o.a ?? 1);
  }
  function kit(t) {   // the brand kit: colour, typeface, layout
    const C = [[220, 9.35, 'Colour'], [540, 10.7, 'Typeface'], [860, 12.05, 'Layout']];
    C.forEach(([x, t0, lab], j) => { const fly = eix(seg(t, 13.55 + j * 0.08, 14.05 + j * 0.08)), p = popIn(t, t0, 0.5, 1.7) * (1 - fly); if (p <= 0) return;
      at(lerp(x, GC[0], fly), lerp(KIT_Y, GC[1], fly), p, () => { shadow(-140, -170, 280, 340, 30, 0.5); card(-140, -170, 280, 340, 30, COL.gr, COL.g4, 3);
        if (j === 0) { circle(0, -40, 78 * popIn(t, t0 + 0.15, 0.45, 2), COL.pu); }
        if (j === 1) { const n = Math.floor(seg(t, t0 + 0.1, t0 + 0.4) * 2.99); T('Aa'.slice(0, n), -2, 12, { sz: 140, wt: 700, dir: 'ltr' }); }
        if (j === 2) icon('layout', 0, -40, 150, seg(t, t0 + 0.1, t0 + 0.7), { lw: 7 });
        T(lab, 0, 120, { sz: 40, wt: 600, col: COL.mu, dir: 'ltr' }); }); });
  }

  const CAM = [[0, { x: 540, y: 1200, z: 2.4, r: 0 }], [3.3, { x: 540, y: 1210, z: 2.52, r: 0 }, (p) => p], [4.35, { x: 540, y: 1250, z: 1.0, r: 0 }],
    [8.55, { x: 540, y: 1270, z: 0.97, r: 0 }, (p) => p], [9.25, { x: 540, y: 2440, z: 1.0, r: 0 }], [12.95, { x: 540, y: 2460, z: 1.04, r: 0 }, (p) => p],
    [13.65, { x: 540, y: 1720, z: 0.6, r: 0 }], [14.9, { x: 540, y: 1700, z: 0.62, r: 0 }, (p) => p], [15.75, { x: 540, y: 1250, z: 1.0, r: 0 }],
    [T_TAMM, { x: 540, y: 1250, z: 1.05, r: 0 }, (p) => p]];
  const FLIP = (i) => 13.95 + [4, 1, 3, 5, 0, 7, 2, 8, 6][i] * 0.11, COVER2 = (i) => 16.5 + [0, 2, 4, 1, 3, 5, 2, 4, 6][i] * 0.05;
  const WHO = [[0, 6.05], [5, 6.81], [7, 7.01], [2, 7.81], [6, 8.05]];

  async function draw(t) {
    const hits = [0.76, 16.55, 16.75], [sx, sy] = shake(t, hits, 16), c = { ...kf(t, CAM), sx, sy };
    grid(c, eo(seg(t, 3.5, 4.4)));
    await world(c, async () => {
      for (let i = 0; i < 9; i++) { const [x, y] = cellXY(i), pin = i === HOOK ? 1 : popIn(t, 3.6 + [3, 1, 4, 0, 0, 2, 5, 6, 7][i] * 0.09, 0.5, 1.6);
        if (pin <= 0) continue; const cov = i === HOOK ? seg(t, 0.74, 0.92) : seg(t, 3.95 + i * 0.04, 4.15 + i * 0.04), off = 1 - seg(t, FLIP(i) - 0.3, FLIP(i) - 0.1);
        const cover = t < FLIP(i) ? cov * off : seg(t, COVER2(i), COVER2(i) + 0.18), bounce = 1 + 0.05 * Math.sin(Math.PI * seg(t, 18.62 + i * 0.03, 18.95 + i * 0.03));
        post(i, x, y, pin * bounce, { sys: seg(t, FLIP(i), FLIP(i) + 0.32), cover }); }
      // "Who's this?": people meet the brand for the first time, every time
      for (const [i, t0] of WHO) { const [x, y] = cellXY(i); pill("Who's this?", x, y + 40, t, t0, { sz: 30, align: 'center', t1: 8.6, fill: 'rgba(9,9,13,0.92)' }); }
      kit(t);
      // the payoff: still recognisable
      if (t > 18.5) at(GC[0], GC[1], popIn(t, 18.62, 0.45, 2.2), () => { circle(0, 0, 92, COL.pu); check(0, 4, 74, seg(t, 18.75, 19.1), COL.soft, 13); });
    });
    tamm(t, 190, 1890, 400, [[5.9, 'thinking']], { out: 8.7 });
    tamm(t, 540, 1720, 470, [[9.45, 'explaining']], { out: 13.2 });
    // captions
    if (t < 3.4) { slam('Cover your logo.', 540, 470, t, 0, { at: [0.18, 0.58, 0.74], sz: 120, hi: [2], t1: 3.2 });
      kline('Would anyone still know it\'s you?', 540, 600, t, 0, { sz: 64, at: cueAt(3, 6), hi: [5], t1: 3.2 }); }
    else { const sa = seg(t, 3.3, 3.6) * (1 - seg(t, T_TAMM - 0.3, T_TAMM)); ctx.fillStyle = `rgba(9,9,13,${sa})`; ctx.fillRect(0, 0, W, 545); scrim(545, 760, sa); }
    const C = [[[{ s: 'If every post looks different…', i: 9, hi: [4] }], 5.75], [[{ s: 'people meet you for the', i: 14 }, { s: 'first time, every time.', i: 19, hi: [0, 1] }], 8.55],
      [[{ s: 'Pick one colour.', i: 23, hi: [2] }], 10.35], [[{ s: 'One typeface.', i: 26, hi: [1] }], 11.75], [[{ s: 'One layout.', i: 28, hi: [1] }], 12.95],
      [[{ s: 'Use them on', i: 30 }, { s: 'every single post.', i: 33, hi: [1] }], 15.6], [[{ s: 'Now cover the logo again…', i: 36, hi: [1] }], 17.8],
      [[{ s: 'And they still', i: 41 }, { s: 'know it\'s you.', i: 44, hi: [2] }], T_TAMM - 0.3]];
    for (const [L, t1] of C) if (t > wt(L[0].i) - 0.2 && t < t1 + 0.5) caps(L, t, t1, { y: 400 });
    if (t >= T_TAMM - 0.3) { ctx.fillStyle = `rgba(9,9,13,${0.82 * eo(seg(t, T_TAMM - 0.3, T_TAMM + 0.1))})`; ctx.fillRect(0, 0, W, H); stampTamm(t, T_TAMM, 540, 880);
      tamm(t, 540, 1730, 440, [[T_TAMM + 0.15, 'gotit']]); }
  }

  function score(k) {
    const { osc, noise, stab, pad, pluck, kick, hat, clap, snap, bass, whoosh, swish, hit, thud, pop, tick, chime, RT } = k, B = 0.5, CHS = ['Am7', 'Fmaj7', 'C', 'G'];
    pad(0, 'Am7', 3.4, 0.03, 0.5); [0.18, 0.58].forEach((t) => { tick(t, 1500, 0.06); snap(t, 0.12); }); hit(0.76, 0.8, 90); snap(0.76, 0.25);
    [1.55, 2.11, 2.87].forEach((t, i) => pluck(t, [440, 523.25, 392][i], 0.05)); osc('triangle', 660, 520, 2.9, 0.4, 0.04);
    whoosh(3.3, 0.7, 0.35, false);
    for (let i = 0; i < 9; i++) pop(3.6 + i * 0.09, 500 + i * 60, 0.06, ((i % 3) - 1) * 0.4);
    for (let i = 0; i < 8; i++) thud(3.97 + i * 0.04, 0.12);
    const groove = (t0, t1, lite) => { for (let t = t0; t < t1 - 0.01; t += B) { const n = Math.round((t - t0) / B), ch = CHS[Math.floor(n / 4) % 4];
      kick(t, lite ? 0.45 : 0.75); hat(t + B / 2, 0.06); if (!lite && n % 2 === 1) clap(t, 0.15); bass(t + B / 2, RT[ch], 0.2, 0.18); if (n % 4 === 0) pad(t, ch, B * 4, 0.02, 0.5); } };
    groove(4.45, 8.45, true);
    WHO.forEach(([, t], i) => { pop(t, 420 + i * 30, 0.08); osc('triangle', 700, 560, t + 0.02, 0.2, 0.03); });
    whoosh(8.55, 0.7, 0.3, false);
    groove(9.0, 13.4, false);
    [[9.35, 'Am7'], [10.7, 'Fmaj7'], [12.05, 'G']].forEach(([t, ch], i) => { pop(t, 600, 0.1); chime(t + 0.12, [880, 1046.5, 1318.5][i], 0.05); stab(t, ch, 0.05, 0.35); });
    for (let i = 0; i < 2; i++) k.key(10.82 + i * 0.12, 0.16);
    whoosh(13.0, 0.65, 0.3, true); for (let j = 0; j < 3; j++) swish(13.55 + j * 0.08, 0.25, 0.15, (j - 1) * 0.5);
    for (let i = 0; i < 9; i++) { swish(FLIP(i), 0.16, 0.18, ((i % 3) - 1) * 0.5); tick(FLIP(i) + 0.16, 1800 + i * 90, 0.04); }
    groove(14.0, 15.9, false); pad(15.0, 'C', 1.4, 0.03);
    whoosh(15.2, 0.5, 0.25, false);
    for (let i = 0; i < 9; i++) thud(COVER2(i), 0.22); hit(16.55, 0.5, 90);
    pad(17.0, 'Fmaj7', 1.8, 0.03);
    pop(18.62, 700, 0.12); chime(18.7, 1318.5, 0.06); [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => pluck(18.75 + i * 0.07, f, 0.05, (i - 1.5) * 0.3));
    k.close(T_TAMM, T_WIPE, 19.4);
  }
  return { DUR, T_TAMM, T_WIPE, COVER: 2.95, tag: 'Brand identity', images: ['tamm_thinking.png', 'tamm_explaining.png', 'tamm_gotit.png'], draw, score };
})();
const REEL = M2;
