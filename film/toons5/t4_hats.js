// Toons5 reel 4: "Too many hats" (English). The owner wears every hat (designer, copywriter, ad buyer, analyst) and still
// has a business to run. One wobble and the tower comes down. Put strategy, creative, media and performance in one team,
// judged by one number: your sales. Ink cartoon on paper; purple is the one team and the one number.
const T_TAMM = wt(37), T_WIPE = T_TAMM + 1.25;
let TT = 0;
const BOSS = { hair: 'short', beard: true, top: TN.b, bot: COL.g4 };

// ---------- hats: drawn upright with their brim at (0, 0), facing +x ----------
const HATS = {
  beret: { h: 46, draw: () => { ell(6, -16, 92, 26, -0.08); ink(COL.g4, 7); circle(10, -44, 9, COL.g4, COL.ob, 6); circle(-50, -20, 8, COL.soft, null); circle(-24, -26, 8, COL.pu, null); } },
  flat: { h: 66, draw: () => { ctx.beginPath(); ctx.moveTo(-76, 0); ctx.quadraticCurveTo(-70, -54, 0, -52); ctx.quadraticCurveTo(70, -50, 76, -6); ctx.lineTo(112, 2); ctx.quadraticCurveTo(90, 12, 60, 8); ctx.lineTo(-76, 6); ctx.closePath(); ink(TN.c, 7); rr(-90, -66, 70, 14, 6); ink(COL.soft, 5); ctx.beginPath(); ctx.moveTo(-20, -66); ctx.lineTo(-4, -59); ctx.lineTo(-20, -52); ink(COL.g4, 4); } },
  cap: { h: 78, draw: () => { ctx.beginPath(); ctx.arc(0, 0, 74, Math.PI, 0); ctx.closePath(); ink(COL.mu, 7); ctx.beginPath(); ctx.moveTo(40, -6); ctx.quadraticCurveTo(110, -12, 130, 4); ctx.lineTo(40, 6); ctx.closePath(); ink(COL.mu, 7); ctx.beginPath(); ctx.moveTo(-14, -30); ctx.lineTo(16, -46); ctx.lineTo(16, -10); ctx.lineTo(-14, -24); ctx.closePath(); ink(COL.soft, 5); } },
  hard: { h: 88, draw: () => { ctx.beginPath(); ctx.moveTo(-70, -2); ctx.quadraticCurveTo(-70, -78, 0, -80); ctx.quadraticCurveTo(70, -78, 70, -2); ctx.closePath(); ink(TN.b, 7); rr(-96, -10, 192, 18, 9); ink(TN.b, 7); [0, 1, 2].forEach((i) => { rr(-26 + i * 20, -30 - i * 12, 14, 18 + i * 12, 3); ink(COL.g4, 0); }); } },
  captain: { h: 58, draw: () => { rr(-74, -58, 148, 50, 14); ink(COL.g4, 7); rr(-80, -14, 160, 20, 8); ink(COL.ob, 0); ctx.beginPath(); ctx.moveTo(20, 2); ctx.quadraticCurveTo(90, 2, 104, 20); ctx.lineTo(24, 16); ctx.closePath(); ink(COL.ob, 5); circle(0, -34, 11, COL.soft, COL.ob, 5); } },
};
const TOWER = ['beret', 'flat', 'cap', 'hard'];
// the hat tower on a head whose top is at (cx, cy); n hats (fractional = the next one dropping in); sway (radians per hat); fall (0..1 collapse)
function tower(cx, cy, s, n, sway, fall, t, f = 1) {
  let x = cx, y = cy, a = 0;
  TOWER.forEach((k, i) => {
    const H = HATS[k], d = clamp(n - i); if (d <= 0) return;
    const drop = (1 - eo5(d)) * 900, sq = squash(t, TOWER_T[i] + 0.12, 0.25);
    a += sway * (i + 1) * 0.6;
    let px = x, py = y - drop, rot = a;
    if (fall > 0) { const u = clamp(fall * 1.4 - i * 0.12), dir = i % 2 ? -1 : 1; px = x + dir * u * (220 + i * 90); py = lerp(y, 1730 - 30 * i, ei(u)) - Math.sin(u * Math.PI) * 220; rot = a + dir * u * (2 + i); }
    at(px, py, s, () => { ctx.scale(f * (1 + sq * 0.6), 1 - sq); H.draw(); }, rot);
    x += Math.sin(a) * H.h * s; y -= Math.cos(a) * H.h * s;
  });
}
let TOWER_T = [];
const headTop = (x, y, s, f = 1) => [x + 8 * s * f, y - 340 * s - 70 * s];

// ---------- scenes ----------
async function sStack(lt) {   // 0: Designer. Copywriter. Ad buyer. Analyst.
  const t = TT, n = TOWER_T.reduce((a, tt) => a + clamp((t - (tt - 0.18)) / 0.2), 0), hits = TOWER_T.map((x) => x + 0.12), [sx, sy] = shake(t, hits, 10, 0.25);
  paper(); ctx.fillStyle = TN.a; ctx.fillRect(0, 1700, W, 220); line(0, 1700, W, 1700, 6);
  ctx.save(); ctx.translate(sx, sy);
  const k = Math.min(4, Math.floor(n + 0.01)), moods = [{ mouth: 'smile' }, { mouth: 'smile', brow: 0 }, { mouth: 'flat', brow: 1 }, { mouth: 'wavy', brow: 1, eyes: 'wide' }, { mouth: 'wavy', brow: 1, eyes: 'wide' }];
  const bx = 780, by = 1780, s = 1.7, [hx, hy] = headTop(bx, by, s);
  guy(bx, by, s, { ...BOSS, sq: hits.reduce((a, h) => a + squash(t, h, 0.06), 0), face: { ...moods[k], look: [0, -1] } });
  tower(hx, hy + 6, s, n, Math.sin(t * 3) * 0.012 * n, 0, t);
  if (n > 2.5) sweat(hx + 170, hy + 160, 1.7, 1);
  ctx.restore();
  const AT = [[wt(0)], [wt(1)], [wt(2), wt(3)], [wt(4)]];
  ['Designer.', 'Copywriter.', 'Ad buyer.', 'Analyst.'].forEach((w, i) => slam(w, 70, 330 + i * 120, t, 0, { sz: 104, at: AT[i].map((x) => x - 0.06), align: 'left', col: COL.ob, from: 1.8 }));
}
async function sRun(lt) {   // 1: and you've still got a business to run
  const t = TT, tB = wt(10);
  paper(); ctx.fillStyle = TN.a; ctx.fillRect(0, 1700, W, 220); line(0, 1700, W, 1700, 6);
  rr(740, 1240, 340, 460, 14); ink(TN.b, 8); rr(780, 1150, 220, 110, 14); ink(TN.c, 7);
  rr(-20, 980, 320, 24, 6); ink(TN.c, 6); rr(30, 900, 90, 80, 10); ink(TN.b, 6); rr(150, 910, 110, 70, 10); ink(TN.b, 6);
  const run = (t - 4.3) * 1.0, x = 540 + Math.sin(run * 2.2) * 260, f = Math.cos(run * 2.2) > 0 ? 1 : -1, s = 1.35, y = 1760;
  guy(x, y, s, { ...BOSS, f, walk: t * 2.6, lean: 0.1, face: { mouth: 'wavy', eyes: 'wide', brow: 1, look: [1, -0.4] }, arms: [[2.0, -1.2], [2.1, -1.3]], hands: ['fist', 'fist'],
    holdF: () => { rr(-70, -110, 140, 100, 8); ink(TN.c, 7); line(-70, -70, 70, -70, 5); } });
  const [hx, hy] = headTop(x, y, s, f); tower(hx, hy + 6, s, 4, Math.sin(t * 6) * 0.03, 0, t, f);
  const ring = t > 5.0 && t < 5.9; if (ring) { mark('!', 880, 1080, 90, 1); [0, 1].forEach((i) => { ctx.beginPath(); ctx.arc(890, 1200, 60 + i * 26, -0.7, 0.7); ink(null, 6); }); }
  sweat(x + 120 * f, y - 620, 1.5, 1); sweat(x - 90 * f, y - 560, 1.1, seg(t, 5.2, 5.3));
  says([{ s: "And you've still got", i: 5 }, { s: 'a business to run.', i: 9, hi: [1] }], t, 99, { y: 320, lh: 110 });
}
async function sCrash(lt) {   // 2: one wobble, and it all comes down
  const t = TT, tW = wt(14), tD = wt(19), fall = seg(t, wt(17) - 0.1, tD + 0.15), [sx, sy] = shake(t, [tD + 0.1, tD + 0.2, tD + 0.3], 18, 0.35);
  paper(); ctx.fillStyle = TN.a; ctx.fillRect(0, 1700, W, 220); line(0, 1700, W, 1700, 6);
  ctx.save(); ctx.translate(sx, sy);
  const wob = seg(t, tW - 0.1, wt(17)), sway = Math.sin((t - tW) * 9) * 0.07 * wob + Math.sin(t * 3) * 0.01, down = t > tD + 0.05, s = 1.45, bx = 540, by = 1760;
  guy(bx, by, s, { ...BOSS, sq: down ? 0.22 * (1 - seg(t, tD + 0.2, tD + 0.6)) : 0, lean: -sway * 2, face: { mouth: down ? 'flat' : 'o', eyes: down ? 'spiral' : 'wide', brow: 1, look: [Math.sign(sway), -1] }, arms: down ? [[0.3, -0.2], [0.3, -0.2]] : [[2.3 + sway * 6, -0.4], [2.2 - sway * 6, -0.4]], hands: ['open', 'open'] });
  const [hx, hy] = headTop(bx, by, s); tower(hx, hy + 6, s, 4, sway, fall, t);
  if (down && t < tD + 0.7) { const u = (t - tD - 0.05) / 0.65; for (let i = 0; i < 5; i++) circle(540 + (i - 2) * 190 * (0.5 + u), 1690 - Math.abs(i - 2) * 20 - u * 60, (60 - Math.abs(i - 2) * 8) * (1 - u), TN.b, COL.ob, 6); }
  ctx.restore();
  if (down) burst(820, 960, 180, back(seg(t, tD + 0.05, tD + 0.3), 2) * (1 - seg(t, tD + 0.7, tD + 0.9)), COL.soft, { seed: 4, n: 12, rot: 0.2 });
  says([{ s: 'One wobble,', i: 13, hi: [1] }, { s: 'and it all comes down.', i: 15, hi: [4] }], t, 99, { y: 320, lh: 112 });
}
const TEAM = [
  { k: 'captain', w: 21, o: { hair: 'bun', glasses: true, top: COL.g4, bot: COL.gr } },
  { k: 'beret', w: 22, o: { hair: 'curly', top: TN.b, bot: COL.g4 } },
  { k: 'cap', w: 23, o: { hair: 'short', stache: true, top: COL.mu, bot: COL.gr } },
  { k: 'hard', w: 25, o: { hair: 'short', top: TN.c, bot: COL.g4 } },
];
function teamRow(t, y, s, huddle = 0, cheer = 0) {
  TEAM.forEach((m, i) => {
    const p = back(seg(t, wt(m.w) - 0.12, wt(m.w) + 0.25), 2.2); if (p <= 0) return; const x = 160 + i * 245 + (1.5 - i) * 45 * huddle, jump = cheer * Math.abs(Math.sin(t * 9 + i)) * 40;
    at(x, y - jump, p, () => guy(0, 0, s, { ...m.o, f: i < 2 ? 1 : -1, lean: (i < 2 ? 1 : -1) * 0.08 * huddle, face: { mouth: cheer ? 'grin' : 'smile', eyes: cheer ? 'happy' : null, look: [1, -0.2] }, arms: cheer ? [[2.6, -0.2], [2.8, 0.2]] : null,
      extraHead: () => { at(0, -64, 1, () => HATS[m.k].draw(), -0.05); } }));
  });
}
async function sTeam(lt) {   // 3: put strategy, creative, media and performance in one team
  const t = TT, tO = wt(27), tT = wt(28), hud = eo(seg(t, tO - 0.1, tT + 0.2));
  paper(); ctx.fillStyle = TN.a; ctx.fillRect(0, 1700, W, 220); line(0, 1700, W, 1700, 6);
  const fp = eo(seg(t, tO, tT + 0.3)); if (fp > 0) { ctx.save(); rr(40, 900, 1000, 900, 60); ctx.setLineDash([3900 * fp, 4000]); ink(null, 12, COL.pu); ctx.restore(); }
  teamRow(t, 1720, 1.25, hud);
  TEAM.forEach((m, i) => { const p = back(seg(t, wt(m.w), wt(m.w) + 0.3), 2); if (p > 0) at(160 + i * 245, 1030, p, () => T(['strategy', 'creative', 'media', 'performance'][i], 0, 0, { sz: 46, col: COL.ob, dir: 'ltr' })); });
  says([{ s: 'Put strategy, creative,', i: 20 }, { s: 'media and performance', i: 23 }, { s: 'in one team,', i: 26, hi: [1, 2] }], t, 99, { y: 300, lh: 112, sz: 92 });
}
async function sScore(lt) {   // 4: judged by one number: your sales
  const t = TT, tN = wt(31), tS = wt(34);
  paper(); ctx.fillStyle = TN.a; ctx.fillRect(0, 1700, W, 220); line(0, 1700, W, 1700, 6);
  const bp = back(seg(t, tN - 0.15, tN + 0.25), 1.6);
  if (bp > 0) at(540, 880, bp * 1.15, () => {
    rr(-400, -230, 800, 460, 30); ink(COL.g3, 9); line(-330, 160, 330, 160, 5, COL.g5); line(-330, -160, -330, 160, 5, COL.g5);
    T('Sales', -320, -170, { sz: 46, col: COL.soft, align: 'left', dir: 'ltr', wt: 700 });
    const k = eo(seg(t, tS - 0.4, tS + 0.4)), P = [[-330, 130], [-200, 90], [-80, 100], [40, 20], [160, -20], [300, -140]]; ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = COL.pu; ctx.lineWidth = 16; ctx.beginPath();
    const L = 0.2 + 0.8 * k; P.forEach(([x, y], i) => { const q = clamp(L * (P.length - 1) - i + 1); if (i === 0) ctx.moveTo(x, y); else if (q > 0) { const [px, py] = P[i - 1]; ctx.lineTo(lerp(px, x, q), lerp(py, y, q)); } }); ctx.stroke(); ctx.restore();
    if (k > 0.95) { ctx.beginPath(); ctx.moveTo(300, -190); ctx.lineTo(340, -120); ctx.lineTo(262, -128); ctx.closePath(); ink(COL.pu, 0); }
  });
  const cheer = t > tS ? 1 : 0;
  teamRow(t + 99, 1760, 0.95, 0, cheer);
  says([{ s: 'judged by one number:', i: 29, hi: [2, 3] }, { s: 'your sales.', i: 33, hi: [1], sz: 112 }], t, 99, { y: 300, lh: 120 });
}
async function sTag(lt) { tagline(TT, wt(35), T_TAMM); }

const SCENES = [[0, sStack], [4.3, sRun, 'whip'], [6.6, sCrash, 'pop'], [8.95, sTeam, 'whip'], [13.3, sScore, 'whip'], [16.3, sTag]];

const REEL = {
  DUR: T_WIPE + 3.8, T_TAMM, T_WIPE, COVER: 3.6, images: ['tamm-cut.webp'],
  init() { TAMM = makeSticker(IMG['tamm-cut.webp'], 16); TOWER_T = [wt(0), wt(1), wt(2), wt(4)]; },
  async draw(t) { TT = t; await play(t, SCENES); },
  score(k) {
    const { osc, noise, kick, hat, snap, bass, pluck, pop, swish, thud, hit, chime, tick, clap, stab, whoosh, RT } = k, B = 0.46;
    const boing = (t, p = 0.1) => osc('sine', 180, 620, t, 0.28, p, 0.004), slide = (t, d, a, b, p = 0.05) => osc('sine', a, b, t, d, p, d * 0.3);
    TOWER_T.forEach((t, i) => { osc('sine', 900 - i * 80, 300, t - 0.18, 0.2, 0.04); thud(t + 0.1, 0.45); pop(t + 0.1, 500 + i * 120, 0.1); });
    for (let b = 0, t = 4.3; t < 6.6; b++, t += B / 2) { hat(t, 0.05); if (b % 2 === 0) kick(t, 0.4); bass(t, [110, 130.81, 146.83, 164.81][b % 4], 0.1, 0.12); }
    swish(4.25, 0.2, 0.3); [5.0, 5.2, 5.4].forEach((t) => osc('square', 1300, 1300, t, 0.05, 0.02, 0.002, 0, 3000));
    for (let i = 0; i < 8; i++) slide(wt(14) - 0.1 + i * 0.12, 0.12, i % 2 ? 600 : 420, i % 2 ? 420 : 600, 0.04);
    slide(wt(17) - 0.1, 0.5, 1200, 200, 0.06); hit(wt(19) + 0.1, 0.9); [0.15, 0.25, 0.32, 0.4].forEach((d, i) => { thud(wt(19) + d, 0.4); pop(wt(19) + d, 300 + i * 90, 0.08); }); noise(wt(19) + 0.1, 0.5, 'lowpass', 900, 0.7, 0.3);
    for (let b = 0, t = 8.95; t < T_TAMM - 1.0; b++, t += B) {
      kick(t, b % 2 === 0 ? 0.45 : 0.3); if (b % 2 === 1) clap(t, 0.12); hat(t + B / 2, 0.045);
      const ch = ['C', 'G', 'A', 'F'][Math.floor(b / 4) % 4]; bass(t, RT[ch] * 2, 0.14, 0.16); if (b % 2 === 0) pluck(t + B / 2, k.CH[ch][2] * 2, 0.03, -0.2);
    }
    swish(8.9, 0.2, 0.3); swish(13.25, 0.2, 0.3);
    TEAM.forEach((m, i) => { pop(wt(m.w) - 0.05, 500 + i * 140, 0.1); pluck(wt(m.w), [523.25, 659.25, 783.99, 1046.5][i], 0.06); });
    stab(wt(28), 'C', 0.06, 0.6); chime(wt(28) + 0.05, 1046.5, 0.04);
    pop(wt(31) - 0.1, 400, 0.1); slide(wt(34) - 0.4, 0.8, 300, 1200, 0.04); chime(wt(34) + 0.3, 1567.98, 0.06); clap(wt(34) + 0.35, 0.18);
    k.close(T_TAMM, T_WIPE, T_TAMM - 1);
  },
};
