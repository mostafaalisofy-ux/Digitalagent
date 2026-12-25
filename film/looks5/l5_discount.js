// Looks5 · reel 5 «الخصم مش عرض» (AR): paper collage, shot like stop-motion. A dark Graphite board; every element is a cut or
// torn piece of paper set down by hand, moved on a 12-frames-a-second grid with a little "boil" each step. Words arrive as
// separate torn strips on the narration. Tamm joins as a die-cut sticker (the website's cut-out, never mirrored).
// Story: sales dip, so a discount; the discount teaches the customer to wait for the next one (a calendar, the same day every
// month); an offer is something else: clearer value (faster delivery, a guarantee, a gift, a bundle that solves the whole
// problem); don't cut the price (Tamm stops the scissors), raise what the customer gets.
const T_TAMM = 20.3, T_WIPE = T_TAMM + 1.25;
let BOARD, TEXW, TAMM, TS = 0;
const PX = () => [wt(8), wt(9), wt(10), 7.25];   // when each calendar page is torn off (the last one leaves with the scene)

// one piece of paper set down by hand: t0 = placed (3 steps, from a little above and larger), t1 = taken off (flies out)
function piece(id, x, y, t0, t1, fn, o = {}) {
  const p = seg(TS, t0, t0 + (o.din ?? 0.25)); if (p <= 0) return; const q = t1 == null ? 0 : seg(TS, t1, t1 + (o.dout ?? 0.34)); if (q >= 1) return;
  const pe = eo(p), qe = ei(q), b = boil(TS, id, o.amp ?? 1.4), sx = rnd(id * 1.9) > 0.5 ? 1 : -1;
  ctx.save();
  ctx.translate(x + (1 - pe) * (o.fx ?? 0) + qe * (o.ox ?? -1300 * sx) + b[0], y + (1 - pe) * (o.fy ?? -50) + qe * (o.oy ?? 260) + b[1]);
  ctx.rotate((o.rot ?? 0) + b[2] + (1 - pe) * (o.fr ?? 0.06) + qe * (o.or ?? 0.5 * sx));
  const s = lerp(o.fs ?? 1.12, 1, pe) * (o.s ?? 1); ctx.scale(s, s); fn(); ctx.restore();
}
// a cut shape: fill with a cast shadow, then the paper's own texture multiplied inside it
function cut(pathFn, col, o = {}) {
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 10; ctx.shadowOffsetX = 6; ctx.shadowOffsetY = 9; pathFn(); ctx.fillStyle = col; ctx.fill(); ctx.restore();
  if (o.tex !== false) { ctx.save(); pathFn(); ctx.clip(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha *= 0.9; ctx.drawImage(TEXW, -700, -1000); ctx.restore(); }
}
const poly = (pts) => () => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) ctx.lineTo(p[0], p[1]); ctx.closePath(); };
const disc = (r, x = 0, y = 0) => () => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); };
// a line of narration as torn strips, one per word, each set down on its word (right to left). hi = purple strips
function words(s, cx, y, i0, t1, o = {}) {
  const ws = s.split(' '), n = ws.length, fw = o.fw || 600, gap = 14, maxw = o.maxw || 980;
  const measure = (sz) => ws.map((w) => tw(w, sz, fw) + sz * 0.84);
  let sz = o.sz || 80, wd = measure(sz), tot = wd.reduce((a, b) => a + b, 0) + gap * (n - 1);
  if (tot > maxw) { sz *= maxw / tot; wd = measure(sz); tot = wd.reduce((a, b) => a + b, 0) + gap * (n - 1); }
  let x = cx + tot / 2;
  ws.forEach((w, k) => {
    const id = 300 + i0 * 7 + k, xc = x - wd[k] / 2, hi = (o.hi || []).includes(k), a = o.at ? o.at[k] : wt(i0 + k) - 0.06; x -= wd[k] + gap;
    piece(id, xc, y + (rnd(id) - 0.5) * 14, a, t1, () => {
      paperPiece(-wd[k] / 2, -sz * 0.7, wd[k], sz * 1.4, hi ? COL.pu : COL.soft, { tex: TEXW, seed: id, rough: 2.6 });
      T(w, 0, sz * 0.36, { sz, wt: fw, col: hi ? COL.soft : COL.ob });
    }, { rot: (rnd(id * 3.3) - 0.5) * 0.08, fy: -30, fs: 1.16, ox: (rnd(id * 1.7) - 0.5) * 500, oy: -1000, or: (rnd(id) - 0.5) * 1.4 });
  });
}
// a single big label on torn paper
function label(s, sz, bg, col, seed) { const w = tw(s, sz, 700) + sz * 0.95, h = sz * 1.42; paperPiece(-w / 2, -h / 2, w, h, bg, { tex: TEXW, seed, rough: 3.5 }); T(s, 0, sz * 0.36, { sz, wt: 700, col }); }

// ---------- the pieces ----------
const drawArrowDown = () => cut(poly([[-34, -230], [34, -230], [34, 60], [100, 60], [0, 200], [-100, 60], [-34, 60]]), COL.mu);
const drawArrowUp = () => cut(poly([[-34, 150], [34, 150], [34, -60], [92, -60], [0, -175], [-92, -60], [-34, -60]]), COL.pu);
function drawTag() {
  ctx.save(); ctx.strokeStyle = COL.mu; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-195, 0); ctx.bezierCurveTo(-262, -40, -300, -160, -372, -252); ctx.stroke(); ctx.restore();
  cut(poly([[-170, -150], [262, -150], [262, 150], [-170, 150], [-262, 0]]), COL.soft);
  circle(-195, 0, 19, COL.gr); circle(-195, 0, 19, null, COL.mu, 3);
  ctx.save(); ctx.setLineDash([10, 10]); ctx.strokeStyle = 'rgba(9,9,13,0.3)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-122, -126); ctx.lineTo(-122, 126); ctx.stroke(); ctx.restore();
  T('السعر', 70, 38, { sz: 112, wt: 700, col: COL.ob });
}
function sticker(s, r) { cut(disc(r), COL.pu); T(s, 0, r * 0.19, { sz: r * 0.52, wt: 700, col: COL.soft }); }
function drawPage(k) {
  paperPiece(-360, -340, 720, 680, COL.soft, { tex: TEXW, seed: 30 + k, rough: 2 });
  ctx.fillStyle = COL.ob; ctx.fillRect(-338, -320, 676, 92); circle(-220, -296, 13, COL.gr); circle(220, -296, 13, COL.gr);
  ctx.strokeStyle = 'rgba(9,9,13,0.2)'; ctx.lineWidth = 2;
  for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) { const d = r * 7 + c + 1; if (d > 31) continue; const x = 288 - c * 96, y = -158 + r * 96;
    ctx.strokeRect(x - 42, y - 42, 84, 84); T(String(d), x + 24, y - 14, { sz: 22, wt: 500, col: COL.mu, dir: 'ltr' }); }
  // the discount day: the same day, every month
  const sp = k === 0 ? seg(TS, wt(5) - 0.06, wt(5) + 0.2) : 1;
  if (sp > 0) at(0, 130, lerp(1.9, 1, eo(sp)), () => { cut(disc(38), COL.pu); T('خصم', 0, 7, { sz: 21, wt: 700, col: COL.soft }); }, 0.12);
}
function drawPerson() {   // a cut-out bust, no face
  cut(() => { ctx.beginPath(); ctx.moveTo(-44, 0); ctx.lineTo(-44, -58); ctx.quadraticCurveTo(-44, -94, 0, -94); ctx.quadraticCurveTo(44, -94, 44, -58); ctx.lineTo(44, 0); ctx.closePath(); ctx.moveTo(26, -130); ctx.arc(0, -130, 26, 0, Math.PI * 2); }, COL.mu);
}
function drawBubble() {
  cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 122, 80, 0, 0, Math.PI * 2); ctx.moveTo(-82, 92); ctx.arc(-100, 92, 18, 0, Math.PI * 2); ctx.moveTo(-126, 128); ctx.arc(-136, 128, 10, 0, Math.PI * 2); }, COL.soft);
  const n = 1 + (Math.floor(Math.max(0, TS - wt(8)) * 6) % 3); for (let j = 0; j < n; j++) circle(40 - j * 40, 2, 11, COL.ob);
}
function drawTray() {
  cut(poly([[-220, -110], [220, -110], [194, 90], [-194, 90]]), COL.soft);
  paperPiece(-234, -130, 468, 26, COL.mu, { seed: 51, rough: 1.5 });
  T('القيمة', 0, 30, { sz: 72, wt: 700, col: COL.ob });
  const u = seg(TS, wt(15) - 0.06, wt(15) + 0.2); if (u > 0) paperPiece(-118, 52, 236 * eo(u), 16, COL.pu, { seed: 52, rough: 1.5, shadow: false });
}
function drawTruck() {
  [-12, 30, 72].forEach((y, i) => paperPiece(200, y - 36 - 4, 70 - i * 14, 10, COL.soft, { seed: 60 + i, rough: 1.2, shadow: false }));   // speed strips
  paperPiece(-60, -86, 244, 152, COL.soft, { tex: TEXW, seed: 63, rough: 2 });
  cut(poly([[-56, -42], [-128, -42], [-176, 8], [-176, 66], [-56, 66]]), COL.mu);
  cut(poly([[-70, -30], [-122, -30], [-158, 8], [-70, 8]]), COL.soft, { tex: false });
  [[-112, 72], [112, 72]].forEach(([x, y]) => { cut(disc(32, x, y), COL.ob, { tex: false }); circle(x, y, 11, COL.mu); });
}
function drawShield() {
  cut(() => { ctx.beginPath(); ctx.moveTo(0, -122); ctx.lineTo(112, -80); ctx.lineTo(102, 30); ctx.quadraticCurveTo(84, 102, 0, 140); ctx.quadraticCurveTo(-84, 102, -102, 30); ctx.lineTo(-112, -80); ctx.closePath(); }, COL.mu);
  ctx.save(); ctx.strokeStyle = COL.soft; ctx.lineWidth = 20; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-44, 6); ctx.lineTo(-10, 40); ctx.lineTo(50, -30); ctx.stroke(); ctx.restore();
}
function drawGift() {
  paperPiece(-120, -88, 240, 180, COL.soft, { tex: TEXW, seed: 70, rough: 2 });
  paperPiece(-138, -120, 276, 52, COL.soft, { tex: TEXW, seed: 71, rough: 2 });
  ctx.fillStyle = COL.pu; ctx.fillRect(-17, -120, 34, 212);
  cut(poly([[0, -122], [-58, -166], [-62, -118]]), COL.pu, { tex: false }); cut(poly([[0, -122], [58, -166], [62, -118]]), COL.pu, { tex: false });
}
function drawRibbon() {   // the bundle: one band round the lot, a bow on top
  paperPiece(-20, -300, 40, 600, COL.pu, { seed: 80, rough: 1.5 });
  cut(poly([[0, -300], [-74, -352], [-80, -286]]), COL.pu, { tex: false }); cut(poly([[0, -300], [74, -352], [80, -286]]), COL.pu, { tex: false }); cut(disc(16, 0, -300), COL.pu, { tex: false });
}
function drawCheck() {
  cut(disc(56), COL.soft);
  ctx.save(); ctx.strokeStyle = COL.ob; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-26, 2); ctx.lineTo(-6, 22); ctx.lineTo(28, -20); ctx.stroke(); ctx.restore();
}
function drawScissors(op) {
  [-1, 1].forEach((sg) => {
    ctx.save(); ctx.rotate(-sg * op);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 10; ctx.shadowOffsetX = 6; ctx.shadowOffsetY = 9; ctx.strokeStyle = COL.soft; ctx.lineWidth = 16; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(20, 0); ctx.lineTo(66, -sg * 22); ctx.stroke(); ctx.beginPath(); ctx.arc(108, -sg * 36, 38, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    cut(poly([[26, sg * -26], [-266, sg * -8], [-286, sg * 4], [26, sg * 22]]), COL.mu);
    ctx.restore();
  });
  circle(0, 0, 9, COL.ob);
}

const REEL = {
  DUR: T_WIPE + 3.8, T_TAMM, T_WIPE, COVER: 2.95, images: ['tamm-cut.webp'],
  init() {
    BOARD = makePaper(W + 80, H + 80, COL.gr, { fibres: 4200, flecks: 15000, fibreCol: 'rgba(245,243,250,0.035)', fleckCol: 'rgba(245,243,250,0.045)', seed: 31 });
    TEXW = makePaper(1500, 2100, '#FFFFFF', { seed: 9, fibreCol: 'rgba(9,9,13,0.05)', fleckCol: 'rgba(9,9,13,0.06)' });
    TAMM = makeSticker(IMG['tamm-cut.webp'], 16);
  },
  async draw(t) {
    TS = stepT(t, 12);
    ctx.drawImage(BOARD, -40, -40);
    const P = PX(), LIFT = 110 * eo(seg(TS, wt(28) - 0.05, wt(28) + 0.55));

    // 1 · sales dip: four paper bars set down one by one, a grey arrow laid across them
    const BASE = 1300;
    piece(9, 540, BASE + 10, 0.2, 2.15, () => paperPiece(-420, -6, 840, 12, COL.mu, { seed: 9, rough: 1.5, shadow: false }), { fy: 0, ox: -1300 });
    [[250, 520], [430, 420], [610, 300], [790, 190]].forEach(([x, h], i) =>
      piece(10 + i, x, BASE, 0.3 + i * 0.14, 2.15 + i * 0.03, () => paperPiece(-62, -h, 124, h, COL.soft, { tex: TEXW, seed: 10 + i, rough: 3 }), { ox: -1300, oy: 300, or: -0.6 }));
    piece(15, 540, 960, wt(3) - 0.06, 2.2, drawArrowDown, { rot: -0.55, fy: -90, ox: -1300, oy: 200, or: -0.8 });
    words('كل ما خفّت المبيعات…', 540, 430, 0, 2.15, { sz: 80 });

    // 2 · «خصم؟»: a price tag, and a purple sticker slapped on it
    piece(20, 540, 1010, wt(4) - 0.14, 3.3, drawTag, { rot: -0.1, fy: -120, fs: 1.18, ox: 1400, oy: -120, or: 0.5 });
    piece(21, 748, 868, wt(4) + 0.02, 3.3, () => sticker('خصم؟', 126), { rot: 0.16, fs: 1.7, fy: 0, ox: 1400, oy: -120, or: 0.5 });

    // 3 · the discount teaches the customer to wait: a calendar, the sticker on the same day every month; pages torn off
    for (let k = 3; k >= 0; k--) piece(40 + k, 540 + k * 4, 1090 + k * 5, 3.32, P[k], () => drawPage(k),
      k < 3 ? { fy: -60, ox: -900, oy: -800, or: -0.9, dout: 0.3, amp: k === 0 ? 1.4 : 0.6 } : { fy: -60, ox: -1300, oy: 300, amp: 0.6 });
    piece(45, 210, 1700, wt(7) - 0.06, 7.25, drawPerson, { s: 1.6, fy: 0, fx: -260, ox: -900, oy: 0 });
    piece(46, 420, 1380, wt(8) - 0.06, 7.25, drawBubble, { ox: -900, oy: 0 });
    words('الخصم يعلّم عميلك', 540, 430, 5, 7.25, { sz: 82 });
    words('يستنى الخصم الجاي.', 540, 548, 8, 7.25, { sz: 82 });

    // 4 · an offer is something else: the price stays, the value gets clearer
    words('العرض شي ثاني:', 540, 430, 11, 10.35, { sz: 86 });
    words('قيمة أوضح.', 540, 548, 14, 10.35, { sz: 86, hi: [1] });
    piece(50, 830, 1010, wt(11) - 0.06, 19.1, drawTag, { s: 0.6, rot: 0.08, fx: 500, fy: 0, ox: 900, oy: 0, or: 0.4 });

    // 5 · what goes in: faster delivery, a guarantee, a gift; then one band round the lot (the bundle), and a tick
    if (LIFT > 0) piece(52, 330, 1630, 0, 19.1, () => paperPiece(-200, -LIFT, 400, LIFT + 40, COL.mu, { tex: TEXW, seed: 52, rough: 2.5 }), { din: 0.01, fy: 0, fs: 1, ox: -1300, oy: 200 });
    piece(53, 330, 1340 - LIFT, wt(16) - 0.06, 19.1, drawTruck, { s: 0.85, fy: -320, fs: 1, ox: -1300, oy: 200 });
    piece(54, 330, 1145 - LIFT, wt(18) - 0.06, 19.1, drawShield, { fy: -320, fs: 1, ox: -1300, oy: 200 });
    piece(55, 330, 945 - LIFT, wt(19) - 0.06, 19.1, drawGift, { fy: -320, fs: 1, ox: -1300, oy: 200 });
    piece(51, 330, 1540 - LIFT, wt(14) - 0.06, 19.1, drawTray, { ox: -1300, oy: 200 });
    piece(57, 330, 1130 - LIFT, wt(21) - 0.06, 19.1, drawRibbon, { fs: 1.06, fy: 0, ox: -1300, oy: 200, amp: 0.8 });
    piece(58, 505, 840 - LIFT, wt(24) - 0.06, 19.1, drawCheck, { fs: 1.6, fy: 0, rot: 0.1, ox: -1300, oy: 200 });
    words('توصيل أسرع، ضمان، هدية،', 540, 430, 16, 15.5, { sz: 76 });
    words('أو باقة تحل المشكلة كلها.', 540, 548, 20, 15.52, { sz: 76, hi: [4] });

    // 6 · don't cut the price: scissors come for the tag, Tamm (arms crossed) lands, the scissors back off
    const op = [0.3, 0.17, 0.05, 0.17][Math.floor(TS * 12 + 1e-6) % 4];
    piece(60, 935, 650, 15.5, wt(26) + 0.1, () => drawScissors(op), { rot: -Math.PI / 2 + 0.07, fx: 0, fy: -520, fs: 1, din: 0.45, ox: 120, oy: -1000, or: 0 });
    piece(61, 852, 1540, wt(25) - 0.05, null, () => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 14; ctx.shadowOffsetX = 8; ctx.shadowOffsetY = 12; ctx.drawImage(TAMM, -TAMM.width / 2, -TAMM.height / 2); ctx.restore(); },
      { s: 0.5, fs: 1.3, fy: 0, rot: 0.04, amp: 0.8 });
    words('لا تنزّل سعرك…', 540, 430, 25, 19.1, { sz: 86 });

    // 7 · raise what the customer gets: the pile goes up on a paper plinth, a purple arrow beside it
    piece(62, 600, 1170, wt(28) - 0.06, 19.1, drawArrowUp, { fy: 70, ox: -1300, oy: 200 });
    words('ارفع اللي ياخذه العميل.', 540, 548, 28, 19.1, { sz: 86, hi: [0] });

    // 8 · the line: «قول.» on white, «تمّ.» on purple paper
    piece(70, 450, 770, wt(32) - 0.05, null, () => label('قول.', 190, COL.soft, COL.ob, 70), { fs: 1.5, fy: 0, rot: -0.04 });
    piece(71, 450, 1075, T_TAMM - 0.05, null, () => label('تمّ.', 200, COL.pu, COL.soft, 71), { fs: 1.75, fy: 0, rot: 0.05 });

    vignette(0.32); grain(t, 0.07);
  },
  score(k) {
    const { osc, noise, pad, pluck, thud, clap, pop, swish, snap, chime } = k, B = 0.6;
    // a light paper groove: a soft kick on the beat, a paper brush on the off-beat, a marimba line in A minor
    const NOTES = [440, 523.25, 587.33, 659.25, 783.99, 880], PAT = [0, -1, 2, 1, -1, 3, 2, -1];
    for (let t = 0.3, n = 0; t < 19.2; t += B / 2, n++) {
      if (n % 2 === 0) osc('sine', 120, 48, t, 0.2, n % 8 === 0 ? 0.34 : 0.2); else noise(t, 0.05, 'bandpass', 3200, 0.8, 0.06, 0.004, 0.2);
      const bar = Math.floor(n / 8), pi = PAT[n % 8];
      if (pi >= 0 && !(t > 15.5 && t < 16.4)) pluck(t, NOTES[(pi + (bar % 4 === 3 ? 1 : 0)) % NOTES.length] * 0.5, 0.045, n % 2 ? 0.25 : -0.25);
    }
    pad(0.3, 'Am7', 7.0, 0.022); pad(7.6, 'Fmaj7', 5.8, 0.022); pad(13.4, 'C', 2.6, 0.024); pad(16.0, 'G', 3.2, 0.024);
    // foley: paper set down, the sticker, the tears, the items landing, the scissors, Tamm
    const tap = (t, p = 0.12) => { noise(t, 0.045, 'bandpass', 1700, 1.1, p); osc('sine', 170, 80, t, 0.07, p * 0.8); };
    [0.3, 0.44, 0.58, 0.72].forEach((t) => tap(t, 0.1)); tap(wt(3) - 0.06, 0.12);
    for (const i of [0, 1, 2, 5, 6, 7, 11, 12, 13, 14, 15, 20, 21, 22, 23, 26, 27, 29, 30, 31]) tap(wt(i) - 0.06, 0.06);
    thud(wt(4) - 0.14, 0.5); thud(wt(4) + 0.02, 0.7); clap(wt(4) + 0.02, 0.18);
    swish(2.15, 0.35, 0.2, -0.3); tap(3.32, 0.14); pop(wt(5) - 0.04, 520, 0.12);
    [wt(8), wt(9), wt(10)].forEach((t) => noise(t - 0.02, 0.22, 'bandpass', 900, 0.9, 0.22, 0.01, 0, 4200));
    swish(7.25, 0.4, 0.22, 0.3); tap(wt(11) - 0.06, 0.12); tap(wt(14) - 0.06, 0.12);
    [16, 18, 19].forEach((i, j) => { thud(wt(i) + 0.08, 0.45); pluck(wt(i) + 0.08, [523.25, 659.25, 783.99][j], 0.05); });
    noise(wt(21) - 0.05, 0.4, 'bandpass', 2400, 1.2, 0.12, 0.05, 0, 900); pop(wt(24) - 0.05, 880, 0.12); chime(wt(24) + 0.05, 1318.5, 0.035);
    for (let t = 15.55; t < 16.2; t += 1 / 6) snap(t, 0.12);
    thud(wt(25) - 0.04, 0.6); clap(wt(25) - 0.04, 0.14); swish(wt(26) + 0.1, 0.3, 0.2, 0.4);
    [440, 523.25, 659.25, 880].forEach((f, j) => pluck(wt(28) + j * 0.12, f, 0.06));
    swish(19.1, 0.4, 0.25, 0); thud(wt(32) - 0.04, 0.8); clap(wt(32) - 0.04, 0.18);
    k.close(T_TAMM, T_WIPE, 19.2);
  },
};
