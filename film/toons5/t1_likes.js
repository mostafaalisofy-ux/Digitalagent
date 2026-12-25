// Toons5 reel 1: «لايكات ولا مبيعات؟» (Arabic). A shop owner tries to pay the rent in likes. A like means someone saw you;
// a sale means they trusted you. Make every post lead to a step (a question, an order, a visit) and count what reaches the till.
// Ink cartoon on paper; purple marks the path to the sale (the bag, the steps, the receipt).
const T_TAMM = wt(32), T_WIPE = T_TAMM + 1.25;
let TT = 0;
const OWNER = { hair: 'cap', capCol: COL.g4, top: TN.b, bot: COL.g4 };
const LANDLORD = { stache: true, top: COL.mu, bot: COL.gr, hair: 'short' };
const BUYER = { hair: 'scarf', hairCol: TN.c, top: COL.g4, bot: COL.gr };

// ---------- set pieces ----------
function floor(y, col = TN.a) { ctx.fillStyle = col; ctx.fillRect(0, y, W, H - y); line(0, y, W, y, 6); }
function door(x, y, w, h) { ctx.fillStyle = TN.b; ctx.fillRect(x - 24, y - 24, w + 48, h + 24); ctx.fillStyle = TN.c; ctx.fillRect(x, y, w, h); circle(x + w - 34, y + h * 0.55, 10, COL.g4); }
function bagIcon(x, y, s, col = COL.pu) { at(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-46, -30); ctx.lineTo(46, -30); ctx.lineTo(56, 52); ctx.lineTo(-56, 52); ctx.closePath(); ink(col, 7); ctx.beginPath(); ctx.arc(0, -30, 24, Math.PI, 0); ink(null, 7); }); }
function postCard(x, y, s, o = {}) {   // a social post: avatar, two bars, the picture (a bag), a heart and a comment mark
  at(x, y, s, () => {
    rr(-150, -190, 300, 380, 22); ink(COL.soft, 8);
    circle(-108, -148, 20, TN.c, COL.ob, 5); bar(-76, -158, 120, 12, TN.c); bar(-76, -136, 70, 10, TN.b);
    rr(-128, -110, 256, 210, 10); ink(TN.a, 5); bagIcon(0, -6, 1.05, TN.c);
    heart(-110, 140, 20, o.liked ? COL.soft : COL.soft, 5); ctx.beginPath(); ctx.arc(-56, 140, 17, 0.3, Math.PI * 2 - 0.1); ink(null, 5); bar(10, 132, 110, 14, TN.b);
  }, o.rot || 0, o.a ?? 1);
}
function register(x, y, s, open, o = {}) {   // a cash register seen from the front; open (0..1) slides the drawer out
  at(x, y, s, () => {
    rr(-250, -330, 500, 300, 26); ink(TN.c, 8);
    rr(-200, -440, 260, 110, 14); ink(COL.g3, 8); bar(-170, -398, 120, 14, TN.c);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { rr(-200 + c * 66, -300 + r * 78, 50, 56, 10); ink(TN.a, 5); }
    rr(80, -300, 130, 212, 14); ink(TN.b, 5);
    const k = eo(open), dy = k * 70, sc = 1 + k * 0.12;
    at(0, -30 + dy, sc, () => { if (k > 0.02) { const top = -40 - 150 * k; ctx.beginPath(); ctx.moveTo(-232, top); ctx.lineTo(232, top); ctx.lineTo(272, -30); ctx.lineTo(-272, -30); ctx.closePath(); ink(COL.g3, 7);
        for (let c = 1; c < 4; c++) line(lerp(-232, -272, 0) + c * 116, top + 8, -272 + c * 136, -36, 5, COL.g5); }
      rr(-280, -40, 560, 64, 14); ink(TN.b, 8); bar(-60, -16, 120, 16, COL.g4); });
    if (o.receipt) { const p = o.receipt; ctx.save(); rr(-60, -332 - 220 * p, 120, 220 * p, 4); ink(COL.pu, 6); ctx.restore(); }
  });
}
function moth(x, y, s, t) { const f = Math.sin(t * 40) * 0.8; at(x, y, s, () => { [-1, 1].forEach((d) => { ctx.save(); ctx.scale(d, 1); ctx.rotate(-f * 0.6); ell(26, -6, 28, 18 * (0.4 + Math.abs(f) * 0.6), -0.3); ink(TN.c, 5); ctx.restore(); }); ell(0, 0, 9, 22); ink(COL.g4, 5); line(-4, -20, -12, -36, 4); line(4, -20, 12, -36, 4); }); }
function counter(x0, x1, y, h = 420) { rr(x0, y, x1 - x0, h, 16); ink(TN.b, 8); line(x0 + 20, y + 60, x1 - 20, y + 60, 5, TN.c); }
function stationIcon(k, x, y, p) {
  if (p <= 0.001) return;
  at(x, y, back(p, 2), () => {
    if (k === 0) bubble(0, 0, 210, 160, -50, 110, 1, () => T('؟', 0, 40, { sz: 110, col: COL.ob }));
    if (k === 1) { rr(-90, -70, 180, 150, 12); ink(TN.b, 7); line(-90, -20, 90, -20, 6); check(0, 34, 80, 1, COL.pu, 14); }
    if (k === 2) { ctx.beginPath(); ctx.moveTo(-110, -40); ctx.lineTo(0, -120); ctx.lineTo(110, -40); ctx.closePath(); ink(TN.c, 7); rr(-90, -40, 180, 140, 4); ink(TN.a, 7); rr(-34, 0, 68, 100, 6); ink(COL.pu, 6); }
  });
}
function tally(x, y, n, p = 1) { for (let i = 0; i < Math.min(n, 4); i++) line(x + i * 34, y, x + i * 34, y + 110, 9, COL.soft); if (n >= 5) { const q = eo(p); line(x - 20, y + 90, lerp(x - 20, x + 128, q), lerp(y + 90, y + 18, q), 9, COL.soft); } }

// ---------- scenes ----------
async function sRent(lt) {   // 0: the landlord, hand out: «الإيجار؟»
  const t = TT, hit = wt(0), [sx, sy] = shake(t, [hit], 16);
  paper(); door(560, 420, 380, 1100); floor(1560);
  ctx.save(); ctx.translate(sx, sy);
  focus(400, 1200, 520, seg(t, hit - 0.04, hit + 0.04) * 0.55, 3);
  zoomAt(400, 1300, punch(t, [hit], 0.05), () => {
    const reach = eo(seg(t, 0, 0.32));
    guy(300, 2110, 2.5, { ...LANDLORD, lean: 0.06, face: { mouth: t < hit ? 'flat' : 'shout', open: 0.6 + 0.4 * Math.abs(Math.sin(t * 16)), brow: -1, look: [1, 0], blink: seg(t, 1.05, 1.1) * (1 - seg(t, 1.12, 1.17)) },
      arms: [[0.15, -0.25], [lerp(0.4, 1.55, reach), lerp(-0.6, -0.05, reach)]], hands: ['fist', 'open'], handRot: [0, -0.35] });
  });
  bubble(610, 690, 600, 330, 460, 1000, popIn(t, hit - 0.05, 0.3, 2.4), () => T('الإيجار؟', 0, 42, { sz: 128, col: COL.ob }), { shout: true });
  ctx.restore();
}
async function sOffer(lt) {   // 1: the owner offers a heart
  const t = TT, tH = wt(3) - 0.05;
  paper(); door(70, 600, 330, 1110); floor(1700);
  const huh = popIn(t, 2.28, 0.3);
  guy(270, 1760, 1.7, { ...LANDLORD, face: { mouth: 'flat', brow: t > 2.25 ? 'up' : -1, look: [1, 0.2], eyes: t > 2.25 ? 'wide' : null }, arms: [[0.1, -0.2], [1.45, -0.05]], hands: ['fist', 'open'], handRot: [0, -0.35] });
  mark('؟', 230, 860, 190, huh, COL.ob, -0.1);
  const off = eo(seg(t, tH - 0.25, tH + 0.1));
  guy(810, 1760, 1.7, { ...OWNER, f: -1, lean: 0.04 * off, face: { mouth: 'grin', brow: 1, look: [1, 0] }, arms: [[0.05, -0.2], [lerp(0.2, 1.35, off), lerp(-0.2, -0.6, off)]], hands: ['fist', 'open'],
    holdF: () => heart(10, -52, 40 * back(seg(t, tH, tH + 0.35), 2.4), COL.soft, 7) });
  sweat(900, 1010 + seg(t, 2.1, 2.7) * 70, 1.6, seg(t, 2.0, 2.15));
  says([{ s: 'تبي تدفعه لايكات؟', i: 1, hi: [2] }], t, 99, { y: 340 });
}
const HEARTS = Array.from({ length: 26 }, (_, i) => ({ t0: 3.95 + i * 0.055 + rnd(i) * 0.04, x: 540 + (rnd(i * 3.1) - 0.5) * 820, r: 34 + rnd(i * 5.7) * 40, w: rnd(i * 2.3) * 6, sp: 560 + rnd(i * 1.7) * 420 }));
async function sFly(lt) {   // 2: the post takes off; the hearts don't stop
  const t = TT, tF = wt(5);
  paper(); ctx.fillStyle = TN.a; ctx.fillRect(0, 1640, W, 280);
  const pull = eo5(seg(t, tF - 0.1, tF + 0.5));
  for (const h of HEARTS) { const u = t - h.t0; if (u < 0) continue; const y = 1000 - u * h.sp, x = h.x + Math.sin(u * 5 + h.w) * 40; if (y < -80) continue; heart(x, y, h.r * back(seg(u, 0, 0.25), 2), COL.soft, 6); }
  guy(800, 2060, 1.9, { ...OWNER, f: -1, face: { mouth: t > wt(6) ? 'grin' : 'smile', eyes: t > wt(6) ? 'heart' : null, look: [1, -0.3] }, arms: [[0.1, -0.2], [2.15, -0.85]], hands: ['fist', 'fist'],
    holdF: () => phone(0, -112, 1, () => { if (pull < 1) postCard(0, -10 + pull * 60, 0.32, { a: 1 - pull }); }) });
  if (pull > 0) { const x = lerp(470, 540, pull), y = lerp(1330, 820, pull), s = lerp(0.6, 1.15, pull); speed(x, y + 200 * s, 260, 240, -Math.PI / 2, (1 - seg(t, tF + 0.4, tF + 0.8)) * 0.9, 4, 7, 7); postCard(x, y + Math.sin(t * 3) * 10 * pull, s, { rot: (1 - pull) * 0.2 - 0.04 }); }
  veil(0, 600, 0.95); says([{ s: 'منشورك طار،', i: 4, hi: [1] }, { s: 'والقلوب ما وقفت،', i: 6 }], t, 99, { y: 300 });
}
async function sDrawer(lt) {   // 3: the till is empty; a moth flies out
  const t = TT, tO = wt(10) - 0.05, o = eo(seg(t, tO, tO + 0.22)), [sx, sy] = shake(t, [tO + 0.1], 10);
  paper(); ctx.fillStyle = TN.a; ctx.fillRect(0, 1560, W, 360);
  ctx.save(); ctx.translate(sx, sy);
  zoomAt(540, 1300, punch(t, [tO + 0.1], 0.04), () => {
    register(450, 1480, 1.55, o);
    const mu = t - (tO + 0.2); if (mu > 0) moth(450 + mu * 160 + Math.sin(mu * 9) * 60, 1300 - mu * 520, 2.1, t);
    if (mu > 0 && mu < 0.5) [0, 1, 2].forEach((i) => circle(290 + i * 160, 1330 - mu * 160, (44 + i * 10) * (1 - mu / 0.5), TN.b, COL.ob, 5));
  });
  const fp = eo(seg(t, tO + 0.35, tO + 0.6));
  guy(lerp(1300, 970, fp), 1980, 1.75, { ...OWNER, f: -1, face: { mouth: 'wavy', eyes: 'wide', look: [1, 0.5], brow: 1 }, arms: [[0.1, -0.2], [0.2, -0.2]] });
  sweat(1030, 1330, 1.8, seg(t, tO + 0.6, tO + 0.7));
  ctx.restore();
  says([{ s: 'بس الدرج فاضي.', i: 9, hi: [2] }], t, 99, { y: 340 });
}
async function sScroll(lt) {   // 4: a like means they saw you (and kept scrolling)
  const t = TT, tap = wt(13), sc = eo(seg(t, wt(14) + 0.35, wt(14) + 0.6));
  paper(); ctx.fillStyle = TN.a; ctx.fillRect(0, 1560, W, 360);
  rr(70, 1060, 940, 560, 80); ink(TN.c, 8); rr(120, 1360, 840, 240, 46); ink(TN.b, 7); rr(30, 1220, 130, 400, 60); ink(TN.c, 8); rr(920, 1220, 130, 400, 60); ink(TN.c, 8);
  const tp = (k) => Math.exp(-Math.max(0, t - k) * 14) * (t >= k ? 1 : 0), bob = tp(tap) + tp(tap + 0.16);
  guy(400, 1580, 1.8, { ...BUYER, legs: [1.42, 1.5], face: { mouth: 'flat', look: [0.7, 1], blink: 0.3 }, arms: [[0.35, -0.4], [0.3 + bob * 0.1, 1.75]], hands: ['fist', 'fist'],
    holdF: () => phone(0, 20, 0.62, () => { postCard(0, -30 - sc * 330, 0.3); postCard(0, 300 - sc * 330, 0.3); }) });
  const hp = seg(t, tap + 0.16, tap + 0.9); if (hp > 0 && hp < 1) heart(640, 920 - hp * 220, 56 * back(seg(hp, 0, 0.3), 2.4), COL.soft, 8);
  says([{ s: 'اللايك يعني شافك.', i: 12 }], t, 99, { y: 340 });
}
async function sTrust(lt) {   // 5: a sale means they trusted you: the handshake, the purple bag
  const t = TT, tS = wt(17), tB = wt(18);
  paper(); ctx.fillStyle = TN.a; ctx.fillRect(0, 1720, W, 200); ctx.fillStyle = TN.a; ctx.fillRect(640, 560, 340, 260); line(810, 560, 810, 820, 6, TN.b); line(640, 690, 980, 690, 6, TN.b);
  const shk = seg(t, tS - 0.15, tS + 0.05) * (1 - seg(t, tB - 0.12, tB + 0.12)), sh = Math.sin(Math.max(0, t - tS) * 26) * 0.08 * (1 - seg(t, tS + 0.35, tS + 0.5));
  guy(800, 1640, 1.6, { ...OWNER, f: -1, face: { mouth: t > tS ? 'grin' : 'smile', look: [1, 0], eyes: t > tB + 0.1 ? 'happy' : null }, arms: [[0.1, -0.2], [lerp(0.2, 1.35, eo(shk)) + sh, -0.15]], hands: ['fist', 'fist'] });
  counter(600, 1120, 1360, 560);
  const walk = seg(t, 8.8, wt(16)), x = lerp(-180, 290, eo(walk) * 0.25 + walk * 0.75);
  guy(x, 1760, 1.6, { ...BUYER, walk: walk < 1 ? t * 1.8 : null, face: { mouth: t > tS ? 'smile' : 'flat', look: [1, 0] }, arms: walk < 1 ? null : [[0.1, -0.2], [lerp(0.2, 1.3, eo(shk)) - sh, -0.1]] });
  bagIcon(690, 1290, 1.25 * back(seg(t, tB, tB + 0.3), 2.2));
  says([{ s: 'البيع يعني وثق فيك.', i: 15, hi: [2, 3] }], t, 99, { y: 340 });
}
async function sSign(lt) {   // 6: make every post lead to a step
  const t = TT, tH = wt(19), tL = wt(22), tS = wt(23);
  paper(); floor(1700);
  const d = seg(t, tH - 0.25, tH), drop = 1 - eo5(d), [sx, sy] = shake(t, [tH], 10);
  ctx.save(); ctx.translate(sx, sy);
  const ar = eo(seg(t, tL, tL + 0.3)), sxp = 600, syp = 900 - drop * 800;
  rr(sxp - 20, syp + 200, 40, 1720 - syp - 200, 6); ink(TN.c, 8);
  postCard(sxp, syp, 0.95, { rot: Math.sin(t * 2) * 0.01 });
  if (ar > 0) { const tip = sxp + M * (150 + 190 * ar); ctx.beginPath(); ctx.moveTo(sxp + M * 140, syp - 100); ctx.lineTo(tip, syp); ctx.lineTo(sxp + M * 140, syp + 100); ctx.closePath(); ink(COL.pu, 8); }
  for (let i = 0; i < 4; i++) { const p = seg(t, tS + i * 0.12, tS + i * 0.12 + 0.15); if (p <= 0) continue; at(sxp + M * (150 + i * 120), 1770 + (i % 2) * 50, back(p, 2), () => { ell(0, 0, 40, 22); ink(COL.pu, 0); }); }
  ctx.restore();
  const sw = Math.sin(seg(t, tH - 0.45, tH) * Math.PI) * 1.2;
  guy(900, 1760, 1.5, { ...OWNER, f: -1, face: { mouth: t > tL ? 'grin' : 'flat', brow: t < tH ? -1 : 0, look: [1, -0.3] }, arms: [[0.1, -0.2], [2.4 - sw, -0.4]], hands: ['fist', 'fist'],
    holdF: () => { if (t < tH + 0.6) { rr(-10, -110, 20, 130, 6); ink(TN.c, 6); rr(-50, -150, 100, 50, 10); ink(COL.g4, 6); } } });
  says([{ s: 'خلّ كل منشور يقود لخطوة:', i: 19, hi: [4] }], t, 99, { y: 340 });
}
async function sSteps(lt) {   // 7: a question, an order, a visit; the buyer walks the purple path
  const t = TT, ts = [wt(24), wt(25), wt(26)], X = [0, 1, 2].map((k) => 540 + (k - 1) * 320 * M), Y = 640;
  paper(); floor(1700);
  ctx.save(); ctx.setLineDash([24, 22]); ctx.lineCap = 'round'; ctx.strokeStyle = COL.pu; ctx.lineWidth = 12; ctx.beginPath(); const pp = seg(t, 13.6, ts[2] + 0.2); ctx.moveTo(X[0], 1800); ctx.lineTo(lerp(X[0], X[2], pp), 1800); ctx.stroke(); ctx.restore();
  ['سؤال،', 'طلب،', 'زيارة.'].forEach((w, k) => { const p = seg(t, ts[k] - 0.12, ts[k] + 0.25); stationIcon(k, X[k], Y, p * 1.25); if (p > 0) at(X[k], 900, back(p, 2), () => T(w, 0, 30, { sz: 92, col: k === 2 ? COL.pu : COL.ob })); });
  const wk = seg(t, 13.6, ts[2] + 0.15), bx = lerp(X[0] - 200 * M, X[2], wk);
  guy(bx, 1760, 1.35, { ...BUYER, f: M, walk: wk < 1 ? t * 2.1 : null, face: { mouth: 'smile', look: [1, 0] } });
}
async function sTill(lt) {   // 8: count what reaches the till
  const t = TT, tK = wt(30), marks = [wt(27), wt(28), wt(29) + 0.05, tK - 0.1, tK + 0.1];
  paper(); ctx.fillStyle = TN.a; ctx.fillRect(0, 1740, W, 180);
  rr(600, 520, 400, 280, 18); ink(COL.g3, 8); const n = marks.filter((m) => t >= m).length; tally(680, 600, n, seg(t, marks[4], marks[4] + 0.2));
  guy(850, 1640, 1.55, { ...OWNER, f: -1, face: { mouth: t > tK ? 'grin' : 'smile', eyes: t > tK + 0.1 ? 'happy' : null, look: [1, 0.3] }, arms: [[0.1, -0.2], t > tK + 0.2 ? [2.6, -0.2] : [1.1, -0.6]], hands: ['fist', t > tK + 0.2 ? 'thumb' : 'fist'] });
  rr(400, 1330, 680, 420, 16); ink(TN.b, 8);
  register(560, 1340, 0.75, seg(t, tK, tK + 0.2), { receipt: eo(seg(t, tK + 0.05, tK + 0.6)) });
  for (let i = 0; i < 3; i++) { const a = 15.7 + i * 0.32, w = seg(t, a, a + 0.7), x = lerp(-200, 250 - i * 170, eo(w)); guy(x, 1800, 1.3, { ...(i === 1 ? { hair: 'bun', top: TN.c, bot: COL.g4 } : i === 2 ? { hair: 'curly', top: COL.mu } : BUYER), walk: w < 1 ? t * 2 : null, face: { mouth: 'smile', look: [1, 0] } }); }
  says([{ s: 'وقيس اللي يوصل الكاشير.', i: 27, hi: [3] }], t, 99, { y: 340 });
}
async function sTag(lt) { tagline(TT, wt(31), T_TAMM); }

const SCENES = [[0, sRent], [1.25, sOffer, 'pop'], [2.72, sFly, 'whip'], [5.45, sDrawer, 'pop'], [6.88, sScroll, 'whip'], [8.8, sTrust, 'whip'], [11.15, sSign, 'whip'], [13.55, sSteps, 'pop'], [15.68, sTill, 'whip'], [17.62, sTag]];

const REEL = {
  DUR: T_WIPE + 3.8, T_TAMM, T_WIPE, COVER: 0.9, images: ['tamm-cut.webp'],
  init() { TAMM = makeSticker(IMG['tamm-cut.webp'], 16); },
  async draw(t) { TT = t; await play(t, SCENES); },
  score(k) {
    const { osc, noise, kick, hat, snap, bass, pluck, pop, swish, thud, hit, chime, tick, stab, clap, RT } = k, B = 0.48;
    const boing = (t, p = 0.1) => osc('sine', 180, 620, t, 0.28, p, 0.004), slide = (t, d, a, b, p = 0.05) => osc('sine', a, b, t, d, p, d * 0.3);
    const prog = ['C', 'G', 'A', 'F'];
    for (let b = 0, t = 1.25; t < T_TAMM - 1.0; b++, t += B) {
      kick(t, b % 4 === 0 ? 0.55 : 0.32); if (b % 2 === 1) snap(t, 0.16); hat(t + B / 2, 0.045);
      const ch = prog[Math.floor(b / 4) % 4]; bass(t, RT[ch] * 2, 0.16, 0.16); if (b % 2 === 0) bass(t + B * 0.75, RT[ch] * 3, 0.1, 0.08);
      if (b % 4 === 2) pluck(t, k.CH[ch][2] * 2, 0.035, 0.3);
    }
    hit(wt(0), 0.8); stab(wt(0), 'A', 0.07, 0.5); boing(wt(3)); pop(2.3, 500, 0.12);
    [2.72, 6.88, 8.8, 11.15, 15.68].forEach((t) => swish(t - 0.05, 0.2, 0.3)); [1.25, 5.45, 13.55].forEach((t) => pop(t, 300, 0.08));
    slide(wt(5) - 0.1, 0.5, 300, 1400, 0.06); HEARTS.forEach((h) => pop(h.t0, 900 + rnd(h.t0) * 600, 0.035, (h.x - 540) / 600));
    thud(wt(10), 0.6); noise(wt(10), 0.1, 'bandpass', 900, 2, 0.2); for (let i = 0; i < 8; i++) noise(wt(10) + 0.3 + i * 0.07, 0.03, 'bandpass', 2500, 3, 0.05);
    slide(wt(11), 0.55, 392, 196, 0.05);
    tick(wt(13), 2600, 0.06); tick(wt(13) + 0.16, 2600, 0.06); boing(wt(13) + 0.2, 0.05); swish(wt(14) + 0.35, 0.15, 0.1);
    for (let i = 0; i < 4; i++) tick(8.9 + i * 0.27, 900, 0.05); clap(wt(17), 0.2); pop(wt(18), 600, 0.12); chime(wt(18) + 0.05, 1318.5, 0.04);
    thud(wt(19), 0.7); pop(wt(22), 700, 0.1); for (let i = 0; i < 4; i++) tick(wt(23) + i * 0.12, 1200, 0.06);
    [wt(24), wt(25), wt(26)].forEach((t, i) => { pop(t - 0.05, 600 + i * 200, 0.1); pluck(t, [523.25, 659.25, 783.99][i], 0.07); });
    [wt(27), wt(28), wt(29) + 0.05, wt(30) - 0.1].forEach((t) => tick(t, 1800, 0.07)); chime(wt(30) + 0.05, 1567.98, 0.07); chime(wt(30) + 0.12, 2093, 0.04);
    k.close(T_TAMM, T_WIPE, T_TAMM - 1);
  },
};
