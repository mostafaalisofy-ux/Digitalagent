// Looks5 · reel 4 "One thing at a time" (EN): blueprint. An Obsidian drawing sheet with a fine construction grid; the ad is
// drawn as a technical drawing in Soft White hairlines, with dimension lines, callouts and a title block. The variable
// under test is the only purple. Story: change the picture, headline and price at once and you can't tell what moved sales;
// test one thing: two versions, one difference, the same audience; run, read, keep the winner, then test the next thing.
const T_TAMM = 20.5, T_WIPE = T_TAMM + 1.25, LINE = '#F5F3FA', FAINT = 'rgba(245,243,250,0.07)', MID = 'rgba(245,243,250,0.16)';
let SHEET;
// the drawing sheet: a minor grid every 20 px, a major grid every 100, crop marks in the corners
function makeSheet() {
  const c = makeCanvas(W, H), g = c.getContext('2d'); g.fillStyle = COL.ob; g.fillRect(0, 0, W, H);
  for (let x = 0; x <= W; x += 20) { g.fillStyle = x % 100 ? 'rgba(245,243,250,0.035)' : 'rgba(245,243,250,0.075)'; g.fillRect(x, 0, 1, H); }
  for (let y = 0; y <= H; y += 20) { g.fillStyle = y % 100 ? 'rgba(245,243,250,0.035)' : 'rgba(245,243,250,0.075)'; g.fillRect(0, y, W, 1); }
  g.strokeStyle = 'rgba(245,243,250,0.35)'; g.lineWidth = 2; g.strokeRect(40, 150, W - 80, H - 300);
  return c;
}
// a hairline drawn to fraction p; dashed for construction lines
const hl = (pts, p, o = {}) => path(pts, p, o.col || LINE, o.lw || 2.5, { dash: o.dash, a: o.a });
// a dimension line between two points with end ticks and a centred label
function dim(x0, y0, x1, y1, s, t, t0, o = {}) {
  const p = eo(seg(t, t0, t0 + 0.5)); if (p <= 0) return; const col = o.col || 'rgba(245,243,250,0.6)', a = o.a ?? 1;
  ctx.save(); ctx.globalAlpha *= a; hl([[x0, y0], [lerp(x0, x1, p), lerp(y0, y1, p)]], 1, { col, lw: 2 });
  const tick = (x, y) => { ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 8, y + 8); ctx.lineTo(x + 8, y - 8); ctx.stroke(); };
  tick(x0, y0); if (p >= 1) tick(x1, y1);
  if (s) T(s, (x0 + x1) / 2 + (o.dx || 0), (y0 + y1) / 2 + (o.dy ?? -14), { sz: 26, wt: 500, col, a: seg(t, t0 + 0.3, t0 + 0.6) });
  ctx.restore();
}
// the ad, as a drawing: picture box (crossed placeholder), headline, price tag. ch = which parts are marked changed
function adDrawing(x, y, s, t, t0, o = {}) {
  const w = 380 * s, h = 560 * s, p = (d) => eo(seg(t, t0 + d, t0 + d + 0.5)), C = o.ch || {}, col = (k) => (C[k] ? COL.pu : LINE), a = o.a ?? 1;
  ctx.save(); ctx.globalAlpha *= a;
  hl([[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], p(0));
  const px = x + 24 * s, py = y + 24 * s, pw = w - 48 * s, ph = 300 * s;   // picture
  hl([[px, py], [px + pw, py], [px + pw, py + ph], [px, py + ph], [px, py]], p(0.15), { col: col('pic'), lw: C.pic ? 4 : 2.5 });
  hl([[px, py], [px + pw, py + ph]], p(0.3), { col: C.pic ? COL.pu : MID, lw: 2 }); hl([[px + pw, py], [px, py + ph]], p(0.3), { col: C.pic ? COL.pu : MID, lw: 2 });
  if (o.picB) { ctx.save(); ctx.globalAlpha *= eo(seg(t, o.picB, o.picB + 0.4)); circle(px + pw * 0.5, py + ph * 0.5, 70 * s, null, COL.pu, 4); ctx.restore(); }
  const hy = py + ph + 50 * s;   // headline: two strokes, or the alternate when hb
  if (o.hb) { hl([[px, hy], [px + pw * 0.55, hy]], p(0.45), { col: COL.pu, lw: 9 * s }); hl([[px, hy + 34 * s], [px + pw * 0.85, hy + 34 * s]], p(0.5), { col: COL.pu, lw: 9 * s }); }
  else { hl([[px, hy], [px + pw * 0.85, hy]], p(0.45), { col: col('head'), lw: 9 * s }); hl([[px, hy + 34 * s], [px + pw * 0.6, hy + 34 * s]], p(0.5), { col: col('head'), lw: 9 * s }); }
  const tx = px, ty = hy + 80 * s, tw0 = 130 * s, th = 56 * s;   // price tag
  hl([[tx, ty], [tx + tw0, ty], [tx + tw0 + 26 * s, ty + th / 2], [tx + tw0, ty + th], [tx, ty + th], [tx, ty]], p(0.6), { col: col('price'), lw: C.price ? 4 : 2.5 });
  circle(tx + tw0 - 4 * s, ty + th / 2, 6 * s * p(0.7), null, col('price'), 2);
  ctx.restore();
  return { x, y, w, h, pic: [px + pw, py + ph * 0.3], head: [px + pw * 0.85, hy + 10 * s], price: [tx + tw0 + 26 * s, ty + th / 2] };
}
// a callout: a circle tag with a symbol, a leader and a label
function callout(s, sym, x, y, lx, ly, t, t0, o = {}) {
  const p = eo(seg(t, t0, t0 + 0.4)), q = o.t1 != null ? ei(seg(t, o.t1, o.t1 + 0.3)) : 0; if (p <= 0 || q >= 1) return; const col = o.col || LINE;
  ctx.save(); ctx.globalAlpha *= 1 - q; hl([[x, y], [lx, ly]], p, { col, lw: 2 }); circle(lx, ly, 30 * p, COL.ob, col, 3); T(sym, lx, ly + 11, { sz: 32, wt: 700, col, a: p });
  T(s, lx + (o.left ? -46 : 46), ly + 12, { sz: 36, wt: 500, col, align: o.left ? 'right' : 'left', a: seg(t, t0 + 0.2, t0 + 0.5) }); ctx.restore();
}
// the title block, bottom right of the sheet
function titleBlock(t, rows) {
  const x = 560, y = 1630, w = 480, h = 120, p = eo(seg(t, 0.3, 0.9)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.strokeStyle = 'rgba(245,243,250,0.45)'; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h); ctx.beginPath(); ctx.moveTo(x, y + 44); ctx.lineTo(x + w, y + 44); ctx.moveTo(x + 150, y); ctx.lineTo(x + 150, y + 44); ctx.stroke();
  T('Sheet', x + 16, y + 30, { sz: 22, wt: 500, col: COL.mu, align: 'left' }); T(rows[0], x + 166, y + 30, { sz: 22, wt: 500, col: COL.mu, align: 'left' });
  T(rows[1], x + 16, y + 94, { sz: 34, wt: 700, col: LINE, align: 'left' }); ctx.restore();
}
const REEL = {
  DUR: T_WIPE + 3.8, T_TAMM, T_WIPE, COVER: 3.9, images: [],
  init() { SHEET = makeSheet(); },
  async draw(t) {
    ctx.drawImage(SHEET, 0, 0);
    const A = eix(seg(t, 7.7, 8.1)), B = 1 - eix(seg(t, 19.2, 19.5));
    // 1. three changes at once
    if (A < 1) { ctx.save(); ctx.globalAlpha = 1 - A; ctx.translate(-A * 200, 0);
      const ch = { pic: t > wt(1) - 0.05, head: t > wt(3) - 0.05, price: t > wt(5) - 0.05 }, d = adDrawing(120, 380, 1, t, 0.05, { ch });
      callout('Picture', 'Δ', d.pic[0], d.pic[1], 700, 470, t, wt(1) - 0.05, { col: COL.pu });
      callout('Headline', 'Δ', d.head[0], d.head[1], 700, 760, t, wt(3) - 0.05, { col: COL.pu });
      callout('Price', 'Δ', d.price[0], d.price[1], 700, 900, t, wt(5) - 0.05, { col: COL.pu });
      dim(120, 975, 500, 975, 'one ad', t, 0.4, { dy: 34 });
      // the result: sales moved, and three arrows all claim it
      const gx = 120, gy = 1080, gp = eo(seg(t, wt(9) - 0.1, wt(10) + 0.3));
      if (gp > 0) { hl([[gx, gy], [gx, gy + 300], [gx + 860, gy + 300]], gp, { col: 'rgba(245,243,250,0.6)', lw: 2 });
        hl([[gx, gy + 260], [gx + 300, gy + 250], [gx + 480, gy + 230], [gx + 600, gy + 120], [gx + 820, gy + 60]], eo(seg(t, wt(10), wt(10) + 0.6)), { lw: 4 });
        T('Sales', gx + 16, gy + 20, { sz: 26, wt: 500, col: COL.mu, align: 'left' });
        [[700, 470], [700, 760], [700, 900]].forEach(([x, y], j) => { const q = eo(seg(t, wt(11) + j * 0.15, wt(11) + j * 0.15 + 0.5)); hl([[x + 30, y + 20], [lerp(x + 30, gx + 700, q), lerp(y + 20, gy + 100, q)]], 1, { col: 'rgba(108,53,255,0.7)', lw: 2, dash: [8, 8] }); });
        const qm = back(seg(t, wt(14), wt(14) + 0.4), 2); if (qm > 0) at(gx + 700, gy + 100, qm, () => { circle(0, 0, 44, COL.ob, LINE, 3); T('?', 0, 16, { sz: 48, wt: 700 }); }); }
      ctx.restore(); }
    kline('New picture, new headline,', 70, 252, t, 0, { sz: 48, at: cueAt(0, 4), t1: 7.6, align: 'left' });
    kline('new price… all at once?', 70, 316, t, 0, { sz: 48, at: cueAt(4, 5), t1: 7.6, align: 'left', hi: [2, 3, 4], hic: COL.pi });
    kline('Sales moved,', 70, 1470, t, 0, { sz: 52, at: cueAt(9, 2), t1: 7.6, align: 'left' });
    kline('and now you’ll never know why.', 70, 1540, t, 0, { sz: 52, at: cueAt(11, 6), t1: 7.6, align: 'left', col: COL.mu });
    // 2. one variable: two versions, one difference, the same audience
    const S = 0.78, ax = 110, bx = 640, ay = 430;
    if (A > 0 && B > 0) { ctx.save(); ctx.globalAlpha = B;
      const one = seg(t, 8.05, 8.4), dup = eo(seg(t, wt(23) - 0.1, wt(24) + 0.3)), win = seg(t, wt(36), wt(38) + 0.2), next = seg(t, wt(39), wt(41));
      const da = adDrawing(lerp(300, ax, dup), ay, S, t, 8.05, { a: lerp(1, 0.35, win) });
      if (dup > 0) adDrawing(bx, ay, S, t, wt(23), { hb: true, picB: next > 0 ? wt(40) : null });
      // the variable bracket on the headline
      const hy = ay + 24 * S + 300 * S + 50 * S, bp = eo(seg(t, wt(17), wt(18) + 0.2));
      if (bp > 0) { const x0 = lerp(300, ax, dup) - 26, y0 = hy - 22, y1 = hy + 56; hl([[x0 + 14, y0], [x0, y0], [x0, y1], [x0 + 14, y1]], bp, { col: COL.pu, lw: 3 });
        if (dup > 0) hl([[bx + 380 * S + 26 - 14, y0], [bx + 380 * S + 26, y0], [bx + 380 * S + 26, y1], [bx + 380 * S + 26 - 14, y1]], dup, { col: COL.pu, lw: 3 }); }
      T('A', lerp(300, ax, dup) + 190 * S, ay - 26, { sz: 44, wt: 700, a: dup }); T('B', bx + 190 * S, ay - 26, { sz: 44, wt: 700, a: dup });
      dim(ax + 380 * S + 14, hy + 14, bx - 14, hy + 14, 'one difference', t, wt(25), { col: COL.pu, dy: -24 });
      // the same audience: one group of dots, split evenly down the middle
      const gp = eo(seg(t, wt(27), wt(29) + 0.3)); if (gp > 0) { const cx0 = 540, cy0 = 1070;
        for (let i = 0; i < 32; i++) { const c = i % 8, r = Math.floor(i / 8), x = cx0 - 245 + c * 70 + (c >= 4 ? 70 : 0), y = cy0 + r * 44; circle(x, y, 10 * eo(seg(gp, c * 0.05, c * 0.05 + 0.5)), 'rgba(245,243,250,0.8)'); }
        hl([[cx0, cy0 - 40], [cx0, cy0 + 170]], gp, { col: LINE, lw: 2, dash: [6, 8] }); T('Same audience', cx0, cy0 - 90, { sz: 30, wt: 500, col: COL.mu, a: gp });
        hl([[cx0 - 140, cy0 - 40], [ax + 190 * S, ay + 560 * S + 20]], gp, { col: MID, lw: 2 }); hl([[cx0 + 140, cy0 - 40], [bx + 190 * S, ay + 560 * S + 20]], gp, { col: MID, lw: 2 }); }
      // run, read, keep: a time axis with ticks, two readings, the winner
      const rp = eo(seg(t, wt(30), wt(32) + 0.4)); if (rp > 0) { const y = 1300; hl([[110, y], [110 + 860 * rp, y]], 1, { lw: 2 }); for (let k = 0; k <= 10; k++) if (k / 10 <= rp) hl([[110 + k * 86, y - 10], [110 + k * 86, y + 10]], 1, { lw: 2 });
        T('Run', 110, y + 46, { sz: 28, wt: 500, col: COL.mu, align: 'left', a: rp }); }
      const readP = eo(seg(t, wt(33), wt(35) + 0.3)); if (readP > 0) { const y = 1380;
        T('A', 110, y + 20, { sz: 30, wt: 700, align: 'left', a: readP }); hl([[160, y + 10], [160 + 420 * readP, y + 10]], 1, { col: 'rgba(245,243,250,0.5)', lw: 14 });
        T('B', 110, y + 80, { sz: 30, wt: 700, align: 'left', a: readP }); hl([[160, y + 70], [160 + 620 * readP, y + 70]], 1, { col: COL.pu, lw: 14 }); }
      const wp = eo(seg(t, wt(36), wt(36) + 0.5)); if (wp > 0) { at(bx + 190 * S, ay + 560 * S + 2, wp, () => { card(-90, -26, 180, 52, 26, COL.ob, COL.pu, 3); T('Winner', 0, 11, { sz: 30, wt: 700 }); }); check(870, 1450, 40, seg(t, wt(37), wt(38)), LINE, 6); }
      // then test the next thing: the bracket moves to the picture
      if (next > 0) { const p = eo(next), x0 = bx - 18, y0 = ay + 24 * S - 4, y1 = ay + 24 * S + 300 * S + 4; hl([[x0 + 14, y0], [x0, y0], [x0, y1], [x0 + 14, y1]], p, { col: COL.pu, lw: 3 });
        T('Next', x0 - 16, (y0 + y1) / 2 + 10, { sz: 30, wt: 700, col: LINE, align: 'right', a: p }); }
      ctx.restore(); }
    kline('Test one thing at a time.', 70, 285, t, 0, { sz: 58, at: cueAt(17, 6), t1: 19.2, align: 'left' });
    titleBlock(t, [t < 7.9 ? 'Before' : 'Test plan', t < 7.9 ? 'Three changes' : (t < wt(39) ? 'One variable' : 'Next variable')]);
    // the tagline as a dimensioned drawing
    kline('Say it.', 70, 820, t, 0, { sz: 200, at: [wt(44), wt(45)], align: 'left' });
    kline('Tamm it.', 70, 1060, t, 0, { sz: 200, at: [T_TAMM - 0.03, wt(47) - 0.05], align: 'left' });
    const tp = eo(seg(t, T_TAMM + 0.15, T_TAMM + 0.6)); if (tp > 0) { const wT = tw('Tamm it.', 200); ctx.fillStyle = COL.pu; ctx.fillRect(70, 1110, wT * tp, 12); dim(70, 1170, 70 + wT, 1170, 'done', t, T_TAMM + 0.3); }
  },
  score(k) {
    const { osc, noise, pluck, kick, hat, bass, pad, tick, pop, swish, thud, chime } = k, B = 0.5;
    // a plucked sixteenth-note arpeggio, a soft kick, ticks as the lines are drawn
    const arp = [[329.63, 392, 493.88, 659.25], [261.63, 329.63, 392, 523.25], [293.66, 369.99, 440, 587.33], [329.63, 392, 493.88, 659.25]];
    for (let t = 0.05; t < 19.3; t += B / 4) { const n = Math.round((t - 0.05) / (B / 4)), bar = Math.floor(n / 16) % 4, ch = arp[bar];
      pluck(t, ch[[0, 1, 2, 3, 2, 1][n % 6]] * (n % 8 < 4 ? 1 : 2), 0.022 + (t > 8 ? 0.008 : 0), (n % 2 ? 0.25 : -0.25));
      if (n % 4 === 0 && t > 0.5) kick(t, 0.35); if (n % 4 === 2) hat(t, 0.03);
      if (n % 8 === 0) bass(t, [41.2, 32.7, 36.71, 41.2][bar] * 2, 0.4, 0.1); }
    pad(0.05, 'Em', 7.7, 0.02); pad(8.05, 'C', 5.5, 0.02); pad(13.6, 'G', 5.6, 0.022);
    for (let t = 0.1; t < 1.6; t += 0.11) tick(t, 3000 + rnd(t * 9) * 800, 0.025);
    [wt(1), wt(3), wt(5)].forEach((t, j) => { pop(t, 600 + j * 150, 0.12); });
    osc('sawtooth', 220, 233, wt(6), 0.9, 0.03, 0.05, 0, 900); osc('sawtooth', 311, 296, wt(6), 0.9, 0.03, 0.05, 0, 900);   // three at once: a clash
    thud(wt(14), 0.5); swish(7.75, 0.4, 0.2);
    pop(wt(17), 880, 0.1); pop(wt(23), 700, 0.1); pop(wt(24), 900, 0.1); tick(wt(25), 2600, 0.06);
    chime(wt(36), 1318.5, 0.05); pop(wt(39), 760, 0.1);
    k.close(T_TAMM, T_WIPE, 19.4);
  },
};
