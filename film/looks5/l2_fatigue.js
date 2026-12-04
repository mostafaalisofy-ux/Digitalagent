// Looks5 · reel 2 "People stopped seeing it" (EN): Swiss editorial. Graphite ground, a visible 12-column grid, flush-left
// Satoshi set big and tight, hard expo snaps and no bounce. One purple square is the only accent: it is the full stop.
// Story: the ad didn't stop working, people stopped seeing it; the same ad every day until the eye skips it;
// refresh it before it wears out (a new hook, a new angle, a new first frame): same message, a new way in.
const T_TAMM = 20.6, T_WIPE = T_TAMM + 1.25, X0 = 60, CW = 80, BG = '#17171E', TILE = '#22212B';
const cx = (i) => X0 + i * CW;
function gridLines(t) {
  ctx.fillStyle = '#23222C';
  for (let i = 0; i <= 12; i++) { const h = eox(seg(t, 0.05 + i * 0.025, 0.55 + i * 0.025)) * H; ctx.fillRect(Math.round(cx(i)), 0, 1, h); }
  ctx.fillStyle = '#1C1B24'; for (let y = 160; y < H; y += 80) ctx.fillRect(0, y, W * eox(seg(t, 0.2, 0.8)), 1);
}
// the purple full stop after a word set at (x, baseline y)
function stop(x, y, sz, t, t0, t1 = 99) { const p = eox(seg(t, t0, t0 + 0.25)), q = ei(seg(t, t1, t1 + 0.25)); if (p <= 0 || q >= 1) return; const s = sz * 0.17 * p * (1 - q);
  ctx.fillStyle = COL.pu; ctx.fillRect(x + sz * 0.05, y - s, s, s); }
// an ad tile. kind: ad | hook | angle | frame. o: a, worn (0..1), outline
function tile(x, y, w, h, kind, o = {}) {
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  if (o.outline) { ctx.setLineDash([12, 10]); ctx.strokeStyle = '#4A4957'; ctx.lineWidth = 2; ctx.strokeRect(x + 1, y + 1, w - 2, h - 2); ctx.restore(); return; }
  ctx.fillStyle = TILE; ctx.fillRect(x, y, w, h); const ph = h * 0.64;
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, ph); ctx.clip(); ctx.fillStyle = '#2E2D39'; ctx.fillRect(x, y, w, ph);
  const scene = (s, r) => { ctx.save(); ctx.translate(x + w / 2, y + ph / 2); ctx.rotate(r); ctx.scale(s, s); ctx.fillStyle = '#3A3946'; ctx.fillRect(-w, ph * 0.18, w * 2, ph);
    ctx.fillStyle = '#96939F'; ctx.beginPath(); ctx.arc(w * 0.16, -ph * 0.06, ph * 0.26, 0, Math.PI * 2); ctx.fill(); ctx.restore(); };
  if (kind === 'ad') scene(1, 0);
  if (kind === 'angle') scene(1.25, -0.42);
  if (kind === 'frame') { scene(2.3, 0); ctx.strokeStyle = COL.soft; ctx.lineWidth = 4; const m = 22, l = 34;
    for (const [a, b, sx, sy] of [[x + m, y + m, 1, 1], [x + w - m, y + m, -1, 1], [x + m, y + ph - m, 1, -1], [x + w - m, y + ph - m, -1, -1]]) { ctx.beginPath(); ctx.moveTo(a, b + sy * l); ctx.lineTo(a, b); ctx.lineTo(a + sx * l, b); ctx.stroke(); }
    ctx.fillStyle = COL.soft; ctx.beginPath(); ctx.moveTo(x + w / 2 - 18, y + ph / 2 - 24); ctx.lineTo(x + w / 2 + 26, y + ph / 2); ctx.lineTo(x + w / 2 - 18, y + ph / 2 + 24); ctx.closePath(); ctx.fill(); }
  if (kind === 'hook') { scene(1, 0); ctx.fillStyle = 'rgba(23,23,30,0.55)'; ctx.fillRect(x, y, w, ph); T('Wait.', x + w * 0.08, y + ph * 0.62, { sz: w * 0.3, wt: 700, align: 'left', ls: -2 }); }
  ctx.restore();
  ctx.fillStyle = COL.soft; ctx.fillRect(x + w * 0.08, y + ph + h * 0.1, w * 0.62, Math.max(6, h * 0.045)); ctx.fillStyle = '#4A4957'; ctx.fillRect(x + w * 0.08, y + ph + h * 0.19, w * 0.4, Math.max(4, h * 0.03));
  if (o.worn) { ctx.fillStyle = rgba(BG, o.worn * 0.7); ctx.fillRect(x, y, w, h); }
  ctx.restore();
}
// a flush-left label with a hairline leader that snaps out to the left
function label(s, x, y, tx, t, t0, t1, sz = 54) {
  const p = eox(seg(t, t0, t0 + 0.35)), q = eix(seg(t, t1, t1 + 0.3)); if (p <= 0 || q >= 1) return;
  ctx.save(); ctx.globalAlpha = 1 - q; ctx.fillStyle = COL.soft; ctx.fillRect(lerp(x - 14, tx, p), y - sz * 0.32, x - 14 - lerp(x - 14, tx, p), 2);
  ctx.fillStyle = COL.soft; ctx.fillRect(tx - 5, y - sz * 0.32 - 5, 10 * p, 10 * p); ctx.restore();
  kline(s, x, y, t, 0, { sz, at: s.split(' ').map((_, i) => t0 + i * 0.08), t1, align: 'left' });
}
// the feed: the same tile again and again, each one seen a little less; scroll is in px
const FEED = { x: X0, w: 440, h: 560, gap: 60 };
function feed(t) {
  const sc = 4200 * Math.pow(seg(t, 6.6, 10.6), 1.6), out = eix(seg(t, 10.35, 10.8)), skipY = 760;
  for (let k = 0; k < 14; k++) {
    const y = 420 + k * (FEED.h + FEED.gap) - sc - out * 1800; if (y > H || y < -FEED.h) continue;
    const fat = clamp(k * 0.13), skipped = t > wt(21) && y + FEED.h / 2 < skipY && k > 0;
    const pin = k === 0 ? eox(seg(t, 4.35, 4.75)) : 1;
    tile(FEED.x - (1 - pin) * 520, y, FEED.w, FEED.h, 'ad', { a: 1 - fat * 0.75, outline: skipped, worn: fat });
  }
}
// the eye that learns to skip: an almond and a pupil that jumps over each tile
function eye(t) {
  const p = eox(seg(t, wt(16) - 0.1, wt(16) + 0.3)), q = eix(seg(t, 10.3, 10.6)); if (p <= 0 || q >= 1) return;
  const x = 790, y = 760, w = 200 * p, lid = 1;
  ctx.save(); ctx.globalAlpha = 1 - q; ctx.strokeStyle = COL.soft; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x - w, y); ctx.quadraticCurveTo(x, y - w * 0.8 * lid, x + w, y); ctx.quadraticCurveTo(x, y + w * 0.8 * lid, x - w, y); ctx.stroke();
  const jump = t > wt(21) ? -Math.abs(Math.sin((t - wt(21)) * 4.2)) * 70 : 0; ctx.fillStyle = COL.soft; ctx.beginPath(); ctx.arc(x - 30 + Math.sin(t * 2) * 14, y + jump * 0.3, w * 0.3 * lid, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
const steps = (t, times, vals) => { let v = vals[0]; times.forEach((tt, i) => { if (t >= tt) v = vals[i + 1]; }); return v; };
const REEL = {
  DUR: T_WIPE + 3.8, T_TAMM, T_WIPE, COVER: 1.75, images: [],
  async draw(t) {
    ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H); gridLines(t);
    // the hook: four lines, each a word, flush left; the full stop is purple. Then they fade out of sight, step by step
    const A = 210, dim = steps(t, cueAt(5, 4), [1, 0.6, 0.36, 0.2, 0.1]), aOut = 4.2;
    [['Your ad', [0, 1], 560], ["didn't", [2], 760], ['stop', [3], 960], ['working', [4], 1160]].forEach(([s, ws, y]) =>
      kline(s, X0 - 6, y, t, 0, { sz: A, at: ws.map((i) => wt(i) - 0.04), t1: aOut, align: 'left', a: dim, dur: 0.32 }));
    ctx.save(); ctx.globalAlpha = dim; stop(X0 - 6 + tw('working', A), 1160, A, t, wt(4) + 0.35, aOut); ctx.restore();
    kline('People stopped', X0, 1370, t, 0, { sz: 104, at: cueAt(5, 2), t1: aOut, align: 'left' });
    kline('seeing it.', X0, 1480, t, 0, { sz: 104, at: cueAt(7, 2), t1: aOut, align: 'left', out: [0] });
    // the same ad, every day
    if (t > 4.3 && t < 10.9) feed(t);
    label('Same picture', cx(7), 620, FEED.x + FEED.w + 20, t, wt(9) + 0.05, 8.0);
    label('Same line', cx(7), 880, FEED.x + FEED.w + 20, t, wt(11) + 0.05, 8.0);
    label('Every single day', cx(7), 1130, cx(7) - 30, t, wt(13), 8.0, 54);
    eye(t);
    const dp = eox(seg(t, wt(16) - 0.2, wt(16) + 0.2)) * (1 - eix(seg(t, 10.3, 10.6))); if (dp > 0) { ctx.fillStyle = rgba(BG, 0.94 * dp); ctx.fillRect(0, 1360, W, 260); }
    kline('until the eye learns', X0, 1460, t, 0, { sz: 92, at: cueAt(16, 4), t1: 10.4, align: 'left' });
    kline('to skip it.', X0, 1560, t, 0, { sz: 92, at: cueAt(20, 3), t1: 10.4, align: 'left', hi: [1], hic: COL.pu });
    // refresh it before it wears out: one tile and its wear bar
    const ep = eox(seg(t, 10.7, 11.1)), eq = eix(seg(t, 12.75, 13.05));
    if (ep > 0 && eq < 1) {
      ctx.save(); ctx.globalAlpha = 1 - eq; tile(X0, 380 - (1 - ep) * 120, 960, 600, 'ad', { worn: lerp(0, 0.55, seg(t, 11.0, 12.6)) });
      const bw = 960 * lerp(1, 0.12, eio(seg(t, 11.0, 12.6))); ctx.fillStyle = '#2E2D39'; ctx.fillRect(X0, 1030, 960, 24); ctx.fillStyle = COL.pu; ctx.fillRect(X0, 1030, bw * ep, 24); ctx.restore();
    }
    kline('So refresh it', X0, 1220, t, 0, { sz: 112, at: cueAt(23, 3), t1: 12.75, align: 'left' });
    kline('before it wears out.', X0, 1340, t, 0, { sz: 92, at: cueAt(26, 4), t1: 12.75, align: 'left', col: COL.mu });
    // a new hook, a new angle, a new first frame: three columns of four
    const TL = [['hook', 'New hook', 30], ['angle', 'New angle', 33], ['frame', 'New first frame', 36]], gq = eix(seg(t, 19.2, 19.5));
    TL.forEach(([kind, s, i], j) => {
      const x = X0 + j * 330, w = 300, y = 500, h = 440, p = eox(seg(t, wt(i + 2) - 0.12, wt(i + 2) + 0.35)); if (p <= 0 || gq >= 1) return;
      ctx.save(); ctx.globalAlpha = 1 - gq; ctx.beginPath(); ctx.rect(x, y, w, h * p); ctx.clip(); tile(x, y, w, h, kind); ctx.restore();
      ctx.save(); ctx.globalAlpha = 1 - gq; T(s, x, 1010, { sz: 38, wt: 700, align: 'left', a: eox(seg(t, wt(i + 2), wt(i + 2) + 0.3)) }); ctx.restore();
      ctx.save(); ctx.globalAlpha = 1 - gq; const mp = eox(seg(t, wt(i + 2), wt(i + 2) + 0.25)) * (1 - eox(seg(t, wt(i + 2) + 0.6, wt(i + 2) + 0.9)) * (j < 2 ? 1 : 0)); ctx.fillStyle = COL.pu; ctx.fillRect(x + w - 30 * mp, y - 30 * mp - 6, 30 * mp, 30 * mp); ctx.restore();
    });
    // same message: one hairline runs through the three headlines; then a new way in
    const sm = eox(seg(t, wt(40), wt(41) + 0.3)); if (sm > 0 && gq < 1) { ctx.save(); ctx.globalAlpha = 1 - gq; ctx.fillStyle = COL.pu; ctx.fillRect(X0 - 20, 500 + 440 * 0.64 + 440 * 0.1 + 6, 1000 * sm, 4); ctx.restore(); }
    kline('Same message.', X0, 1200, t, 0, { sz: 96, at: cueAt(40, 2), t1: 19.2, align: 'left' });
    kline('A new way in.', X0, 1330, t, 0, { sz: 96, at: cueAt(42, 4), t1: 19.2, align: 'left', col: COL.mu });
    const ar = eox(seg(t, wt(45), wt(45) + 0.4)) * (1 - gq); if (ar > 0) { const ax = X0 + tw('A new way in.', 96) + 40; ctx.fillStyle = COL.soft; ctx.fillRect(ax, 1296, 120 * ar, 6); ctx.beginPath(); ctx.moveTo(ax + 120 * ar + 4, 1299); ctx.lineTo(ax + 120 * ar - 22, 1280); ctx.lineTo(ax + 120 * ar - 22, 1318); ctx.closePath(); ctx.fill(); }
    // the tagline, set like the hook; the purple square is Tamm's full stop
    kline('Say it.', X0 - 6, 860, t, 0, { sz: 250, at: [wt(46), wt(47)], align: 'left', dur: 0.3 });
    kline('Tamm it', X0 - 6, 1110, t, 0, { sz: 250, at: [T_TAMM - 0.03, wt(49) - 0.05], align: 'left', dur: 0.3 });
    stop(X0 - 6 + tw('Tamm it', 250), 1110, 250, t, wt(49) + 0.1);
  },
  score(k) {
    const { osc, noise, kick, hat, snap, bass, pad, pluck, tick, swish, whoosh, pop, thud, CH } = k, B = 0.5;
    // a tight click track at 120 bpm: the kick on the beat, closed hats in sixteenths, a snap on two and four
    for (let t = 0.3; t < 19.4; t += B / 4) { const n = Math.round((t - 0.3) / (B / 4)), beat = n % 16;
      if (n % 4 === 0) kick(t, beat === 0 ? 0.7 : 0.55);
      hat(t, n % 2 ? 0.03 : 0.05); if (beat === 4 || beat === 12) snap(t, 0.16);
      if (n % 2 === 0 && t > 4.4) { const root = [36.71, 43.65, 32.7, 49][Math.floor((t - 0.3) / (B * 8)) % 4]; bass(t, root * (n % 4 ? 2 : 1), 0.12, 0.1); } }
    pad(0.3, 'Dm', 4.2, 0.02); pad(4.6, 'F', 6, 0.02); pad(10.8, 'C', 5.8, 0.022); pad(16.9, 'Em', 2.5, 0.022);
    for (let i = 0; i < 5; i++) { thud(wt(i), 0.45); tick(wt(i), 1760, 0.05); }
    cueAt(5, 4).forEach((t, j) => osc('sine', 880 - j * 110, 880 - j * 110, t, 0.18, 0.05));   // each step of the fade lower
    [wt(9), wt(11), wt(13)].forEach((t) => { tick(t, 2200, 0.06); swish(t, 0.18, 0.12, 0.4); });
    for (let t = 6.6; t < 10.4; t += 0.62 / (1 + (t - 6.6) * 0.5)) swish(t, 0.12, 0.08, -0.3);   // the feed speeding up
    whoosh(10.35, 0.4, 0.25);
    [wt(32), wt(35), wt(39)].forEach((t, j) => { pop(t - 0.1, 700 + j * 160, 0.12); pluck(t, [587.33, 698.46, 880][j], 0.06); });
    tick(wt(40), 2600, 0.06); osc('sine', 1318.5, 1318.5, wt(41), 0.5, 0.03);
    swish(19.2, 0.3, 0.2); thud(wt(46), 0.6);
    k.close(T_TAMM, T_WIPE, 19.4);
  },
};
