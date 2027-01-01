// Toons5 reel 5: «المؤثر الغلط» (Arabic). A baby-goods shop pays the most famous influencer and gets no orders: lots of
// followers, but not its customers (they game till morning). You don't need the most famous; you need the one whose
// audience looks like your customer, and believes them. Ink cartoon on paper; purple is the match (the stroller, the orders).
const T_TAMM = wt(29), T_WIPE = T_TAMM + 1.25;
let TT = 0;
const SELLER = { hair: 'cap', capCol: COL.g4, top: COL.mu, bot: COL.gr };
const STAR = { hair: 'curly', top: COL.g4, bot: COL.gr, extraHead: () => { ell(12, -6, 19, 14); ink(COL.ob, 0); ell(46, -8, 17, 14); ink(COL.ob, 0); line(28, -8, 31, -8, 5); line(-8, -8, -40, -2, 5); } };
const MUM = { hair: 'scarf', hairCol: TN.c, top: TN.b, bot: COL.g4 };

// ---------- props ----------
function moneyBag(x, y, s, rot = 0) { at(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-30, -70); ctx.quadraticCurveTo(-110, 10, -80, 70); ctx.quadraticCurveTo(0, 100, 80, 70); ctx.quadraticCurveTo(110, 10, 30, -70); ctx.closePath(); ink(TN.c, 7); ctx.beginPath(); ctx.moveTo(-34, -70); ctx.lineTo(-50, -100); ctx.lineTo(50, -100); ctx.lineTo(34, -70); ctx.closePath(); ink(TN.c, 7); line(-40, -72, 40, -72, 8); circle(0, 20, 34, null, COL.ob, 7); circle(0, 20, 18, null, COL.ob, 5); }, rot); }
function stroller(x, y, s, col = COL.pu) { at(x, y, s, () => { line(70, -100, 130, -200, 9); line(118, -200, 160, -200, 9); ctx.beginPath(); ctx.moveTo(-110, -110); ctx.arc(-30, -110, 80, Math.PI, Math.PI * 1.6); ctx.lineTo(-30, -110); ctx.closePath(); ink(col, 7); rr(-120, -112, 200, 80, 30); ink(TN.b, 7); line(-90, -32, -70, 0, 6); line(50, -32, 30, 0, 6); circle(-70, 20, 26, TN.c, COL.ob, 7); circle(30, 20, 26, TN.c, COL.ob, 7); }); }
function bottle(x, y, s) { at(x, y, s, () => { rr(-34, -60, 68, 130, 18); ink(COL.soft, 7); rr(-26, -84, 52, 26, 8); ink(TN.c, 6); ctx.beginPath(); ctx.moveTo(-14, -84); ctx.quadraticCurveTo(0, -130, 14, -84); ink(TN.b, 6); [0, 1, 2].forEach((i) => line(-34, -20 + i * 26, -14, -20 + i * 26, 5)); }); }
function rattle(x, y, s) { at(x, y, s, () => { rr(-10, 0, 20, 110, 8); ink(TN.c, 6); circle(0, -30, 46, TN.b, COL.ob, 7); circle(-14, -40, 9, COL.soft); }, 0.3); }
// a figure from the chest up, facing the viewer (crowds)
function bust(x, y, s, o = {}) {
  at(x, y, s, () => {
    rr(-66, -30, 132, 120, 54); ink(o.top || COL.g4, LW);
    ctx.save(); ctx.translate(0, -96);
    if (o.hair === 'scarf') { ell(0, 4, 74, 78); ink(o.hairCol || TN.c, LW); ell(0, 10, 50, 56); ink(COL.soft, LW * 0.7); }
    else { circle(0, 0, 62, COL.soft, COL.ob, LW); if (o.hair !== 'none') { ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 64, 0, Math.PI * 2); ctx.clip(); ell(0, -52, 72, 36); ink(COL.ob, 0); ctx.restore(); } }
    const e = o.eyes; [-20, 20].forEach((dx) => { if (e === 'spiral') { ctx.beginPath(); for (let a = 0; a < 10; a += 0.4) ctx.lineTo(dx + Math.cos(a) * a * 0.9, 4 + Math.sin(a) * a * 0.9); ink(null, 4); } else if (e === 'happy') { ctx.beginPath(); ctx.arc(dx, 8, 8, Math.PI * 1.1, Math.PI * 1.9); ink(null, 5); } else { ell(dx, 4, 6, 9); ink(COL.ob, 0); } });
    if (o.mouth === 'o') { ell(0, 32, 8, 10); ink(COL.ob, 0); } else { ctx.beginPath(); ctx.arc(0, 22, 15, Math.PI * 0.2, Math.PI * 0.8); ink(null, 5); }
    if (o.headset) { ctx.beginPath(); ctx.arc(0, 0, 72, Math.PI * 1.08, Math.PI * 1.92); ink(null, 12); [-1, 1].forEach((d) => { rr(d * 70 - 15, -18, 30, 46, 12); ink(o.headset, 6); }); ctx.beginPath(); ctx.moveTo(-70, 20); ctx.quadraticCurveTo(-58, 50, -24, 44); ink(null, 5); }
    ctx.restore();
    if (o.pad) { rr(-56, 40, 112, 46, 22); ink(COL.g3, 6); circle(-28, 62, 7, TN.c); circle(28, 62, 7, TN.c); }
  }, o.rot || 0);
}
function cricket(x, y, s, t) { const hop = Math.abs(Math.sin(t * 5)) * 30; at(x, y - hop, s, () => { line(-30, 10, -50, 30, 5); line(20, 10, 44, 30, 5); line(30, -4, 70, 26, 5); ell(0, 0, 44, 18); ink(COL.g4, 6); circle(46, -6, 14, COL.g4, COL.ob, 5); line(54, -16, 90, -50, 3); line(50, -18, 70, -60, 3); }); }
function clock(x, y, r, a) { circle(x, y, r, COL.soft, COL.ob, 7); for (let i = 0; i < 12; i++) { const q = (i / 12) * Math.PI * 2; line(x + Math.cos(q) * r * 0.8, y + Math.sin(q) * r * 0.8, x + Math.cos(q) * r * 0.9, y + Math.sin(q) * r * 0.9, 4); } line(x, y, x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, 8); line(x, y, x + Math.cos(a * 12) * r * 0.75, y + Math.sin(a * 12) * r * 0.75, 5); }
function stage(spot = 1) { ctx.fillStyle = TN.b; ctx.fillRect(0, 1500, W, 420); line(0, 1500, W, 1500, 7); if (spot > 0) { ctx.save(); ctx.globalAlpha *= spot; ctx.beginPath(); ctx.moveTo(500, 600); ctx.lineTo(580, 600); ctx.lineTo(880, 1560); ctx.lineTo(200, 1560); ctx.closePath(); ctx.fillStyle = COL.soft; ctx.fill(); ctx.restore(); ell(540, 1560, 340, 50); ink(spot > 0.5 ? COL.soft : TN.b, 0); } rr(470, 530, 140, 80, 16); ink(COL.g5, 7); }
const orderBubble = (x, y, p, tx, ty) => bubble(x, y, 150, 120, tx, ty, p, () => { ctx.beginPath(); ctx.moveTo(-30, -16); ctx.lineTo(30, -16); ctx.lineTo(36, 34); ctx.lineTo(-36, 34); ctx.closePath(); ink(COL.pu, 6); ctx.beginPath(); ctx.arc(0, -16, 16, Math.PI, 0); ink(null, 6); });

// ---------- scenes ----------
async function sPay(lt) {   // 0: you paid the most famous influencer
  const t = TT, tT = wt(0), tC = wt(2) - 0.1, fly = seg(t, tT - 0.05, tC);
  paper(); ctx.fillStyle = COL.g3; ctx.fillRect(0, 0, W, 1500); stage(1);
  const catchP = t > tC;
  guy(560, 1560, 1.55, { ...STAR, f: -1, lean: catchP ? -0.08 : 0, face: { mouth: catchP ? 'grin' : 'smile', look: [1, -0.3] }, arms: catchP ? [[2.7, -0.3], [2.2, -0.9]] : [[0.4, -0.4], [2.8, 0.3]], hands: ['fist', catchP ? 'fist' : 'thumb'],
    holdF: catchP ? () => moneyBag(-10, -60, 0.9) : null });
  if (!catchP && t > tT - 0.1) { const x = lerp(140, 380, fly), y = lerp(1500, 1000, fly) - Math.sin(fly * Math.PI) * 420; moneyBag(x, y, 1.3, fly * 6); speed(x - 40, y + 60, 200, 160, Math.atan2(-0.6, 1), 0.7, 8, 6, 6); }
  guy(150, 2080, 1.9, { ...SELLER, f: 1, lean: 0.1 * (1 - seg(t, tT + 0.1, tT + 0.4)), face: { mouth: 'smile', look: [1, -1] }, arms: [[0.2, -0.2], [lerp(3.0, 2.3, seg(t, tT - 0.2, tT + 0.1)), -0.2]], hands: ['fist', 'open'] });
  focus(560, 1100, 520, seg(t, tC, tC + 0.05) * (1 - seg(t, tC + 0.4, tC + 0.7)) * 0.4, 6);
  says([{ s: 'دفعت لأشهر مؤثر،', i: 0, hi: [1], col: COL.soft }], t, 99, { y: 340 });
}
async function sNothing(lt) {   // 1: … and not one order
  const t = TT;
  paper(); ctx.fillStyle = TN.a; ctx.fillRect(0, 1600, W, 320); rr(-40, 1360, 1160, 260, 18); ink(TN.b, 8);
  guy(700, 1700, 1.6, { ...SELLER, f: -1, face: { mouth: 'flat', look: [1, 0.6], blink: 0.4 }, arms: [[0.3, -0.3], [0.3, 1.75]], hands: ['fist', 'fist'], holdF: () => phone(0, 40, 0.85, () => { ctx.fillStyle = TN.a; ctx.fillRect(-60, -110, 120, 220); rr(-34, -30, 68, 54, 8); ink(null, 5); line(-34, -6, -10, -6, 5); line(10, -6, 34, -6, 5); }) });
  cricket(lerp(-80, 330, seg(t, 1.95, 3.0)), 1330, 1.2, t);
  mark('…', 520, 960, 140, popIn(t, wt(4), 0.3));
  says([{ s: 'ولا طلب.', i: 3, hi: [1], sz: 140 }], t, 99, { y: 380 });
}
const CROWD = Array.from({ length: 21 }, (_, i) => ({ x: 70 + (i % 7) * 158 + (Math.floor(i / 7) % 2) * 60, y: 1880 - Math.floor(i / 7) * 150, s: 0.95 - Math.floor(i / 7) * 0.12, d: rnd(i * 3.7) }));
function gamers(t, eyes, dark = false) { CROWD.slice().reverse().forEach((c, i) => bust(c.x, c.y + Math.sin(t * 9 + c.d * 6) * 4, c.s, { top: [COL.g4, COL.mu, TN.c][(i * 7) % 3], headset: COL.g5, pad: true, eyes, hair: i % 4 === 0 ? 'none' : 'short' })); }
async function sCrowd(lt) {   // 2: lots of followers, but they're not your customers
  const t = TT, tK = wt(6), tN = wt(10), z = lerp(1.6, 1, eo5(seg(t, tK - 0.3, tK + 0.3)));
  paper(); ctx.fillStyle = COL.g3; ctx.fillRect(0, 0, W, H);
  zoomAt(540, 1100, z, () => { stage(1); guy(540, 1400, 1.0, { ...STAR, f: -1, face: { mouth: 'grin', look: [1, 0] }, arms: [[2.6, 0.2], [2.7, -0.2]] }); gamers(t, null); });
  const np = back(seg(t, tN - 0.15, tN + 0.2), 2);
  if (np > 0) { at(830, 820, np, () => { rr(-150, -190, 300, 380, 24); ink(COL.soft, 8); guy(-20, 150, 0.55, { ...MUM, face: { mouth: 'smile', look: [1, 0] }, arms: [[0.2, -0.2], [1.2, -0.4]] }); stroller(80, 140, 0.6); }, 0.06); line(450, 880, 590, 880, 16, COL.soft); line(450, 940, 590, 940, 16, COL.soft); line(490, 990, 550, 830, 16, COL.soft); }
  says([{ s: 'متابعينه كثير،', i: 5, hi: [1], col: COL.soft }, { s: 'بس ما هم عملاءك.', i: 7, hi: [3], col: COL.soft }], t, 99, { y: 300, lh: 120 });
}
async function sShop(lt) {   // 3: you sell baby things
  const t = TT, ts = [wt(12), wt(13), wt(14)];
  paper(); ctx.fillStyle = TN.a; ctx.fillRect(0, 1640, W, 280); rr(40, 1060, 1000, 26, 6); ink(TN.c, 6);
  stroller(330, 1640, 2.1 * back(seg(t, ts[0] - 0.1, ts[0] + 0.25), 2));
  bottle(170, 990, 1.1 * back(seg(t, ts[1] - 0.1, ts[1] + 0.25), 2)); rattle(380, 990, 1.0 * back(seg(t, ts[1] + 0.1, ts[1] + 0.35), 2));
  guy(830, 1700, 1.6, { ...SELLER, f: -1, face: { mouth: 'grin', eyes: t > ts[2] ? 'happy' : null, look: [1, 0] }, arms: [[0.1, -0.2], [2.0, -0.6]], hands: ['fist', 'open'] });
  says([{ s: 'انت تبيع لوازم أطفال،', i: 11, hi: [2, 3] }], t, 99, { y: 340 });
}
async function sNight(lt) {   // 4: and his audience games till morning
  const t = TT, tM = wt(17), day = eo(seg(t, tM - 0.2, tM + 0.3));
  ctx.fillStyle = mix(COL.gr, TN.c, day * 0.5); ctx.fillRect(0, 0, W, H);
  rr(620, 560, 360, 330, 16); ink(mix(COL.g3, COL.soft, day), 8); line(800, 560, 800, 890, 6); line(620, 725, 980, 725, 6);
  if (day < 1) { ctx.save(); ctx.globalAlpha *= 1 - day; circle(700, 640, 40, COL.soft); circle(722, 626, 36, COL.g3); ctx.restore(); }
  if (day > 0) { const sy = lerp(900, 800, day); circle(890, sy, 46 * day, COL.soft, COL.ob, 6); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; line(890 + Math.cos(a) * 62, sy + Math.sin(a) * 62, 890 + Math.cos(a) * 82, sy + Math.sin(a) * 82, 6); } }
  clock(330, 720, 120, -Math.PI / 2 + (t - 7.8) * 3);
  CROWD.slice(0, 14).reverse().forEach((c, i) => { const x = c.x, y = c.y - 60; ctx.fillStyle = rgba(COL.soft, 0.08); bust(x, y + Math.sin(t * 14 + c.d * 6) * 5, c.s * 1.05, { top: [COL.g4, COL.mu, TN.c][(i * 7) % 3], headset: COL.g5, pad: true, eyes: day > 0.5 ? 'spiral' : null, mouth: day > 0.5 ? 'o' : null, hair: i % 4 === 0 ? 'none' : 'short' }); });
  says([{ s: 'وجمهوره يلعب للصبح.', i: 15, hi: [2], col: COL.soft }], t, 99, { y: 340 });
}
async function sNotStar(lt) {   // 5: you don't need the most famous
  const t = TT, tF = wt(20), off = seg(t, tF, tF + 0.06);
  paper(); ctx.fillStyle = mix(COL.g3, COL.gr, off); ctx.fillRect(0, 0, W, 1500); stage(1 - off);
  guy(380, 1560, 1.45, { ...STAR, f: 1, face: { mouth: off > 0 ? 'o' : 'grin', look: [1, 0] }, arms: off > 0 ? null : [[2.6, 0.2], [2.7, -0.2]] });
  mark('؟', 470, 900, 160, popIn(t, tF + 0.15, 0.3), COL.soft);
  const wag = Math.sin(t * 16) * 0.25;
  guy(880, 2000, 1.9, { ...SELLER, f: -1, face: { mouth: 'flat', brow: -1, look: [1, -0.4] }, arms: [[0.1, -0.2], [2.4, -0.9 + wag]], hands: ['fist', 'point'] });
  says([{ s: 'ما تحتاج الأشهر.', i: 18, hi: [2], col: COL.soft }], t, 99, { y: 340 });
}
const PARENTS = [[130, 1900, 'bun'], [350, 1930, 'scarf'], [580, 1900, 'short'], [800, 1930, 'scarf'], [1000, 1890, 'curly']];
async function sRight(lt) {   // 6: you need the one whose audience looks like your customer, and believes them
  const t = TT, [tL, tC, tB, tW] = [wt(24), wt(25), wt(26), wt(27)];
  paper(); ctx.fillStyle = TN.a; ctx.fillRect(0, 1480, W, 440); line(0, 1480, W, 1480, 6);
  circle(150, 700, 110, TN.a); circle(230, 640, 90, TN.a); rr(180, 760, 26, 720, 8); ink(TN.b, 0);
  const talk = 0.5 + 0.5 * Math.abs(Math.sin(t * 15));
  guy(420, 1460, 1.15, { ...MUM, face: { mouth: 'open', open: talk * 0.7, look: [1, 0], eyes: 'happy' }, arms: [[0.2, -0.2], [1.4, -1.2]], hands: ['fist', 'open'] });
  stroller(240, 1470, 0.9);
  line(700, 1460, 640, 1200, 6); line(700, 1460, 760, 1200, 6); line(700, 1460, 700, 1200, 6); phone(700, 1140, 0.55, () => { ctx.fillStyle = TN.b; ctx.fillRect(-60, -110, 120, 220); circle(0, 0, 22, COL.pu); });
  PARENTS.forEach(([x, y, h], i) => { const p = back(seg(t, 11.15 + i * 0.12, 11.45 + i * 0.12), 2); if (p <= 0) return; const nod = t > tB ? Math.max(0, Math.sin((t - tB) * 10 + i)) * 0.12 : 0;
    at(x, y, p, () => { bust(0, 0, 1.1, { top: [TN.b, COL.g4, TN.c, COL.mu, TN.b][i], hair: h === 'scarf' ? 'scarf' : 'short', hairCol: TN.c, eyes: t > tB ? 'happy' : null, rot: nod }); if (i % 2 === 0) stroller(80, 40, 0.5, i === 2 ? COL.pu : TN.c); }); });
  const cp = back(seg(t, tL - 0.15, tL + 0.2), 2);
  if (cp > 0) { at(860, 860, cp, () => { rr(-140, -170, 280, 340, 24); ink(COL.soft, 8); guy(-20, 140, 0.5, { ...MUM, face: { mouth: 'smile', look: [1, 0] }, arms: [[0.2, -0.2], [1.2, -0.4]] }); stroller(70, 130, 0.55); }, -0.05); T('=', 640, 920, { sz: 200, col: COL.ob, dir: 'ltr' }); }
  check(950, 680, 120, seg(t, tC, tC + 0.3), COL.pu, 18);
  [[130, 1900], [580, 1900], [1000, 1890]].forEach(([x, y], i) => orderBubble(Math.min(960, x + 50), y - 360, back(seg(t, tW - 0.05 + i * 0.15, tW + 0.25 + i * 0.15), 2), x, y - 230));
  veil(0, 560, 0.95); says([{ s: 'تحتاج اللي جمهوره يشبه عميلك،', i: 21, hi: [3, 4] }, { s: 'ويصدقون كلامه.', i: 26, hi: [0] }], t, 99, { y: 300, lh: 120, sz: 88 });
}
async function sTag(lt) { tagline(TT, wt(28), T_TAMM); }

const SCENES = [[0, sPay], [1.95, sNothing, 'pop'], [3.1, sCrowd, 'whip'], [6.0, sShop, 'whip'], [7.8, sNight, 'pop'], [9.75, sNotStar, 'whip'], [11.0, sRight, 'whip'], [15.0, sTag]];

const REEL = {
  DUR: T_WIPE + 3.8, T_TAMM, T_WIPE, COVER: 1.45, images: ['tamm-cut.webp'],
  init() { TAMM = makeSticker(IMG['tamm-cut.webp'], 16); },
  async draw(t) { TT = t; await play(t, SCENES); },
  score(k) {
    const { osc, noise, kick, hat, snap, bass, pluck, pop, swish, thud, hit, chime, tick, clap, stab, whoosh, RT } = k, B = 0.48;
    const boing = (t, p = 0.1) => osc('sine', 180, 620, t, 0.28, p, 0.004), slide = (t, d, a, b, p = 0.05) => osc('sine', a, b, t, d, p, d * 0.3);
    for (let b = 0, t = 0; t < 1.95; b++, t += B / 2) { hat(t, 0.05); if (b % 2 === 0) kick(t, 0.45); if (b % 4 === 2) clap(t, 0.14); }
    stab(0, 'C', 0.05, 0.4); slide(wt(0) - 0.05, 0.6, 300, 900, 0.05); thud(wt(2) - 0.1, 0.5); chime(wt(2), 1567.98, 0.05); clap(wt(2) + 0.05, 0.2);
    for (let i = 0; i < 6; i++) { osc('sine', 4200, 4200, 2.1 + i * 0.16, 0.03, 0.02); osc('sine', 4200, 4200, 2.15 + i * 0.16, 0.03, 0.02); }
    for (let b = 0, t = 3.1; t < T_TAMM - 1.0; b++, t += B) {
      if (t > 7.8 && t < 9.75) { kick(t, 0.3); osc('square', 220 * (b % 2 ? 1.5 : 1), 220 * (b % 2 ? 1.5 : 1), t, 0.08, 0.02, 0.002, 0, 2000); osc('square', 330, 330, t + B / 2, 0.06, 0.015, 0.002, 0, 2000); continue; }
      kick(t, b % 2 === 0 ? 0.45 : 0.28); if (b % 2 === 1) snap(t, 0.15); hat(t + B / 2, 0.045);
      const ch = ['A', 'F', 'C', 'G'][Math.floor(b / 4) % 4]; bass(t, RT[ch] * 2, 0.14, 0.15); if (b % 2 === 0) pluck(t + B / 2, k.CH[ch][1] * 2, 0.03, 0.2);
    }
    [3.1, 6.0, 9.75, 11.0].forEach((t) => swish(t - 0.05, 0.2, 0.3)); [1.95, 7.8].forEach((t) => pop(t, 300, 0.08));
    whoosh(wt(6) - 0.3, 0.5, 0.3, false); pop(wt(10) - 0.1, 400, 0.12); thud(wt(10), 0.4);
    [wt(12), wt(13), wt(13) + 0.2].forEach((t, i) => { pop(t - 0.05, 600 + i * 150, 0.1); pluck(t, [659.25, 783.99, 1046.5][i], 0.05); });
    chime(wt(17) - 0.1, 2093, 0.03); osc('sine', 880, 880, wt(17), 0.3, 0.03);
    tick(wt(20), 1200, 0.1); thud(wt(20) + 0.02, 0.4); slide(wt(20) + 0.15, 0.5, 600, 250, 0.04);
    PARENTS.forEach((_, i) => pop(11.15 + i * 0.12, 500 + i * 80, 0.06)); pop(wt(24) - 0.1, 700, 0.1); pluck(wt(25), 1046.5, 0.06); chime(wt(25) + 0.1, 1567.98, 0.04);
    [0, 0.15, 0.3].forEach((d, i) => { pop(wt(27) + d, 800 + i * 150, 0.1); chime(wt(27) + d + 0.03, [1318.5, 1567.98, 2093][i], 0.035); });
    k.close(T_TAMM, T_WIPE, T_TAMM - 1);
  },
};
