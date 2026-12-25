// Motion 3 «عيونك مغمّضة» (Arabic, tracking). Hook: bills pour down past a big eye; the eye shuts on «وعيونك» and the frame's own
// eyelids close on «مغمّضة؟». They open on three live ads: money drops into each, and a bag hops between them (which one sold?).
// A blindfold slides over the three: without tracking they all look the same. The camera drops: lines run from each ad to the
// pixel, the pixel to conversions; the pixel opens into an eye. Now you see it: one ad sends sales down the line, two only take
// money. Their budget bars fly into the one that sells; measure it, then scale it. No numbers anywhere. Tamm hosts.
const M3 = (() => {
  const T_TAMM = 22.5, T_WIPE = 23.75, DUR = 27.55;
  const CX = [190, 540, 890], CY = 2400, CW = 320, CH = 480, ADS = ['heart', 'star', 'bolt'], PIN = [3.9, 3.76, 3.62];
  const P = [540, 2950], Q = [540, 3280];
  const LN = [[[190, 2640], [190, 2780], [470, 2905]], [[540, 2640], [540, 2872]], [[890, 2640], [890, 2780], [610, 2905]]], LPQ = [[540, 3028], [540, 3208]], FLOW = [[540, 2620], [540, 3250]];
  const BAGS = []; for (let s = 14.25; s < T_TAMM - 0.75; s += s < 20.5 ? 0.45 : 0.24) BAGS.push(+s.toFixed(3));
  const BILLS = [0, 1, 2].map((i) => { const out = []; for (let s = 4.5 + [0, 0.21, 0.41][i]; s < T_TAMM; s += i === 1 && s > 17.2 ? 0.22 : 0.62) { if (i !== 1 && s > 16.8) break; out.push(s); } return out; });
  const HOPS = [[5.72, 880], [6.02, 200], [6.38, 540], [6.66, 880], [6.96, 200], [7.2, 540]];
  const FLY = { 0: [16.85, 0.625], 2: [17.0, 0.875] };   // a spending ad's budget bar: when it lifts, where it lands on the seller's bar
  const lin = (p) => p;
  const CAM = [[0, { x: 540, y: 960, z: 1 }], [2.9, { x: 540, y: 985, z: 1.05 }, lin], [2.95, { x: 540, y: 2250, z: 1.16 }],
    [5.3, { x: 540, y: 2260, z: 1.0 }, eo], [10.6, { x: 540, y: 2270, z: 0.98 }, lin], [11.5, { x: 540, y: 2476, z: 0.95 }], [13.1, { x: 540, y: 2480, z: 0.94 }, lin],
    [14.15, { x: 540, y: 2440, z: 1.02 }], [15.15, { x: 540, y: 2445, z: 1.03 }, lin], [15.6, { x: 540, y: 2476, z: 0.95 }], [16.7, { x: 540, y: 2480, z: 0.94 }, lin],
    [17.2, { x: 540, y: 2420, z: 1.0 }], [18.8, { x: 540, y: 2425, z: 1.0 }, lin], [19.5, { x: 540, y: 2440, z: 0.93 }], [T_TAMM, { x: 540, y: 2440, z: 0.95 }, lin]];

  function ptAt(pts, u) { const L = []; let tot = 0; for (let k = 1; k < pts.length; k++) { const d = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]); L.push(d); tot += d; }
    let left = tot * clamp(u); for (let k = 1; k < pts.length; k++) { if (left <= L[k - 1]) { const f = left / L[k - 1]; return [lerp(pts[k - 1][0], pts[k][0], f), lerp(pts[k - 1][1], pts[k][1], f)]; } left -= L[k - 1]; } return pts[pts.length - 1]; }
  // an eye: open 1..0 (closed sags into a lash line), look = [x, y] of the iris (-1..1)
  function bigEye(x, y, w, open, look = [0, 0], a = 1) {
    if (a <= 0) return; const s = w / 96, top = lerp(18, -46, open), bot = lerp(18, 46, open);
    const shape = () => { ctx.beginPath(); ctx.moveTo(-48, 0); ctx.quadraticCurveTo(0, top, 48, 0); ctx.quadraticCurveTo(0, bot, -48, 0); ctx.closePath(); };
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    shape(); ctx.fillStyle = COL.gr; ctx.fill();
    ctx.save(); shape(); ctx.clip(); circle(look[0] * 13, look[1] * 9, 19, COL.g3, COL.soft, 2.4); circle(look[0] * 15, look[1] * 10, 8, COL.soft); ctx.restore();
    shape(); ctx.strokeStyle = COL.soft; ctx.lineWidth = 3.4; ctx.stroke();
    const la = clamp(1 - open / 0.25); if (la > 0) { ctx.globalAlpha *= la; ctx.beginPath(); for (const [x0, y0, x1, y1] of [[-30, 5.5, -40, 20], [-10, 8.6, -13, 26], [10, 8.6, 13, 26], [30, 5.5, 40, 20]]) { ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); } ctx.stroke(); }
    ctx.restore();
  }
  function hookBills(t) {   // money pouring down
    for (let k = 0; k < 26; k++) { const s = -0.9 + k * 0.12, u = t - s; if (u < 0) continue; const y = 640 + u * (650 + rnd(k + 7) * 380); if (y > 2050) continue;
      icon('bill', 90 + rnd(k) * 900, y, 66 + rnd(k + 3) * 44, 1, { lw: 5, fill: COL.gr, rot: (rnd(k + 11) - 0.5) * 0.8 + u * (rnd(k + 5) - 0.5) * 2.4, a: clamp((y - 640) / 80) * 0.9 }); }
  }
  function lids(t) {   // the frame's own eyelids
    const L = t < 3.0 ? eix(seg(t, 2.6, 2.88)) : 1 - eio(seg(t, 3.4, 4.1)); if (L <= 0) return; const g = (1 - L) * 6000, cy = t < 3.0 ? 1120 : 1000;
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.moveTo(-200, cy); ctx.quadraticCurveTo(540, cy - g, 1280, cy); ctx.quadraticCurveTo(540, cy + g, -200, cy); ctx.closePath();
    ctx.fillStyle = COL.ob; ctx.fill('evenodd'); ctx.strokeStyle = COL.g4; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-200, cy); ctx.quadraticCurveTo(540, cy - g, 1280, cy);
    ctx.moveTo(-200, cy); ctx.quadraticCurveTo(540, cy + g, 1280, cy); ctx.stroke(); ctx.restore();
  }

  const spend = (t) => 0.1 + 0.4 * seg(t, 4.5, 16.6);
  function meterVal(i, t) { if (i !== 1) return t < FLY[i][0] ? spend(t) : 0; let m = spend(t); for (const k of [0, 2]) m += 0.25 * eo(seg(t, FLY[k][0] + 0.7, FLY[k][0] + 0.95)); return m; }
  function cardScale(i, t) {
    const pin = popIn(t, PIN[i], 0.5, 1.7), sync = 1 + 0.07 * Math.sin(Math.PI * seg(t, 10.23, 10.55)), d = i === 0 ? 0.1 : 0;
    const out = i === 1 ? 1 : 1 - eix(seg(t, 19.99 + d, 20.4 + d)), grow = i === 1 && t > 20.51 ? 1 + 0.28 * spring(t - 20.51, 9, 5) : 1;
    return pin * sync * out * grow;
  }
  const MX0 = -CW / 2 + 64, MX1 = CW / 2 - 20, MW = MX1 - MX0, MY = 176;   // the spend meter inside a card (fills from the right)
  function adCard(i, t) {
    const s = cardScale(i, t); if (s <= 0.001) return;
    const dim = i === 1 ? 0 : 0.5 * eo(seg(t, 15.45, 15.8)), lit = i === 1 ? eo(seg(t, 14.2, 14.5)) : 0, w = CW, h = CH, x = -w / 2, y = -h / 2;
    at(CX[i], CY, s, () => {
      shadow(x, y, w, h, 26, 0.5); card(x, y, w, h, 26, COL.gr, lit ? mix(COL.g3, COL.soft, lit) : COL.g3, 3 + 2 * lit);
      circle(w / 2 - 40, y + 44, 17, COL.g4); bar(w / 2 - 166, y + 32, 96, 12, COL.g4); T('مُموَّل', w / 2 - 70, y + 72, { sz: 19, wt: 500, col: COL.mu, align: 'right' });
      if (t > 4.49) { const ph = ((t - 4.49 + i * 0.3) % 1.2) / 1.2; circle(x + 32, y + 44, 7, lit ? COL.soft : COL.mu); ctx.save(); ctx.globalAlpha *= (1 - ph) * 0.8; circle(x + 32, y + 44, 7 + ph * 16, null, COL.mu, 2); ctx.restore(); }
      card(x + 16, y + 92, w - 32, 220, 14, COL.g2); icon(ADS[i], 0, y + 202, 124, seg(t, PIN[i] + 0.1, PIN[i] + 0.7), { lw: 6, col: lit ? COL.soft : COL.mu });
      card(x + 16, y + 328, w - 32, 48, 12, COL.g3); T('اطلب الآن', 0, y + 360, { sz: 22, wt: 600, col: lit ? COL.soft : COL.mu });
      icon('bill', x + 38, MY + 8, 34, 1, { lw: 5, col: COL.mu }); card(MX0, MY, MW, 16, 8, COL.g2);
      const m = meterVal(i, t); if (m > 0) card(MX1 - MW * Math.min(1, m), MY, MW * Math.min(1, m), 16, 8, lit ? COL.soft : COL.mu);
      if (i === 1) {   // measure it: a ruler line scans the ad
        const sa = seg(t, 18.98, 19.05) * (1 - seg(t, 19.65, 19.85)); if (sa > 0) { const ly = lerp(y + 30, -y - 30, eio(seg(t, 19.0, 19.65))); ctx.save(); ctx.globalAlpha *= sa; ctx.fillStyle = COL.soft; ctx.fillRect(x + 10, ly - 1.5, w - 20, 3); for (let k = 0; k < 11; k++) ctx.fillRect(x + 20 + k * 25, ly - (k % 2 ? 6 : 11), 3, k % 2 ? 6 : 11); ctx.restore(); }
        badge('check', w / 2 - 8, y + 8, 32, t, 14.44, { disc: COL.pu, ring: COL.pu, lw: 7, t1: 20.3 });
        badge('ruler', -w / 2 + 8, y + 8, 32, t, 18.95, { disc: COL.g2, ring: COL.g4, lw: 6, t1: 20.05 });
        badge('chart', w / 2 - 8, y + 8, 34, t, 20.58, { disc: COL.gr, ring: COL.pu, lw: 6 });
      } else badge('bill', w / 2 - 8, y + 8, 32, t, i === 0 ? 15.6 : 15.53, { disc: COL.g2, ring: COL.g4, col: COL.mu, lw: 6 });
    }, 0, 1 - dim);
  }
  function flyers(t) {   // the spending ads' budget bars lift off and land on the seller's
    for (const i of [0, 2]) { const [t0, land] = FLY[i], u = seg(t, t0, t0 + 0.7); if (u <= 0 || u >= 1) continue; const p = eio(u), m = spend(t0), wd = MW * m;
      const sx = CX[i] + MX1 - wd / 2, sy = CY + MY + 8, tx = CX[1] + MX1 - MW * land, ty = CY + MY + 8;
      at(lerp(sx, tx, p), lerp(sy, ty, p) - 230 * Math.sin(Math.PI * p), 1 + 0.25 * Math.sin(Math.PI * p), () => card(-wd / 2, -8, wd, 16, 8, COL.soft), (i === 0 ? -1 : 1) * 0.25 * Math.sin(Math.PI * p)); }
  }
  function bills(t) {   // money keeps dropping into each running ad
    for (let i = 0; i < 3; i++) { const sc = cardScale(i, t), top = CY - (CH / 2) * sc; if (sc <= 0.01) continue;
      BILLS[i].forEach((s, k) => { const u = (t - s) / 0.5; if (u < 0 || u > 1) return;
        icon('bill', CX[i] + (rnd(k * 3 + i) - 0.5) * 120, lerp(top - 300, top + 30, ei(u)), 58, 1, { lw: 5, fill: COL.gr, rot: (rnd(k + i * 7) - 0.5) * 0.9, a: clamp(u * 5) }); }); }
  }
  function lines(t) {
    const lit = eo(seg(t, 14.2, 14.5));
    for (let i = 0; i < 3; i++) { const d = [0.1, 0, 0.2][i], p = seg(t, 11.35 + d, 11.75 + d) * (i === 1 ? 1 : 1 - seg(t, 19.95, 20.3)), dead = i !== 1 && t > 15.5;
      path(LN[i], p, dead ? COL.g5 : i === 1 ? mix(COL.mu, COL.soft, lit) : COL.mu, 5, { dash: dead ? [14, 14] : null }); }
    path(LPQ, seg(t, 11.95, 12.2), mix(COL.mu, COL.soft, lit), 5);
  }
  function flow(t) {
    for (let i = 0; i < 3; i++) { const end = i === 1 ? 14.2 : 15.3; for (let s = 12.3 + i * 0.27; s < end; s += 0.8) { const u = (t - s) / 0.6; if (u < 0 || u > 1) continue; const [x, y] = ptAt(LN[i], u); circle(x, y, 9, COL.soft); } }
    for (const s of BAGS) { const u = (t - s) / 0.7; if (u < 0 || u > 1) continue; const [x, y] = ptAt(FLOW, u); icon('bag', x, y, 46, 1, { lw: 5, fill: COL.gr }); }
  }
  function pBadge(t) {   // the pixel: a target that opens into an eye
    const p = popIn(t, 11.62, 0.45, 1.8); if (p <= 0) return; const k = p * (1 + 0.15 * Math.sin(Math.PI * seg(t, 13.3, 13.65)));
    at(P[0], P[1], k, () => { circle(0, 0, 78, COL.gr, COL.pu, 5); icon('target', 0, 0, 84, seg(t, 11.7, 12.3), { lw: 6, a: 1 - seg(t, 13.1, 13.28) });
      if (t > 13.1) bigEye(0, 0, 116, eio(seg(t, 13.3, 13.6)), [0, -0.7], seg(t, 13.1, 13.28)); });
  }
  function qBadge(t) {   // conversions: a bag that bumps on every sale
    const p = popIn(t, 12.1, 0.45, 1.8); if (p <= 0) return; let b = 0; for (const s of BAGS) { const u = t - s - 0.7; if (u > 0 && u < 0.3) b = Math.max(b, Math.sin((Math.PI * u) / 0.3)); }
    at(Q[0], Q[1], p * (1 + 0.12 * b) * (1 + 0.2 * eo(seg(t, 20.51, 20.9))), () => { circle(0, 0, 72, COL.gr, mix(COL.g4, COL.soft, seg(t, 14.9, 15.2)), 4); icon('bag', 0, 4, 74, seg(t, 12.2, 12.8), { lw: 6, fill: COL.g3 }); });
  }
  function shell(t) {   // which one sold? the bag hops between the ads
    const p = popIn(t, 5.45, 0.4, 2) * (1 - eix(seg(t, 7.95, 8.25))); if (p <= 0) return; let x = 540, y = 2085, from = 540, last = 5.45;
    for (const [h, to] of HOPS) { if (t < h) break; const u = seg(t, h, h + 0.24); x = lerp(from, to, eio(u)); y = 2085 - Math.sin(Math.PI * u) * 90; from = to; last = h + 0.24; }
    const sq = squash(t, last, 0.1); atXY(x, y, p * (1 + sq), p * (1 - sq), () => { circle(0, 0, 56, COL.gr, COL.g4, 4); icon('bag', 0, 4, 60, seg(t, 5.5, 6.0), { lw: 6 }); });
    [2, 1, 0].forEach((i, k) => pill('؟', CX[i], 2340, t, 7.25 + k * 0.08, { sz: 50, align: 'center', t1: 8.1, fill: 'rgba(9,9,13,0.92)' }));
  }
  function blindfold(t) {   // without tracking: a blindfold over all three
    const pin = eox(seg(t, 8.43, 8.95)), out = eix(seg(t, 11.0, 11.4)); if (pin <= 0 || out >= 1) return; const k = 1 + 0.07 * Math.sin(Math.PI * seg(t, 10.23, 10.55));
    at(540 + (1 - pin) * 1150 - out * 1150, 2362, 1, () => { ctx.rotate(-0.03); shadow(-530, -88 * k, 1060, 176 * k, 22, 0.6); card(-530, -88 * k, 1060, 176 * k, 22, COL.ob, COL.g4, 3);
      icon('eyeShut', 0, -6, 120, seg(t, 8.6, 9.2), { lw: 7, col: COL.mu }); });
  }

  async function draw(t) {
    const [sx, sy] = shake(t, [2.6, 20.51], 16), c = { ...kf(t, CAM), sx, sy };
    grid(c, 1);
    await world(c, async () => {
      if (t < 3.0) { hookBills(t); bigEye(540, 1180, 620, 1 - eio(seg(t, 2.0, 2.32)), [Math.sin(t * 2.4) * 0.5, 0.3 + 0.25 * Math.sin(t * 1.7)]); return; }
      lines(t); flow(t); bills(t); for (const i of [0, 2, 1]) adCard(i, t); flyers(t); blindfold(t); shell(t); pBadge(t); qBadge(t);
    });
    lids(t);
    tamm(t, 540, 1880, 430, [[5.6, 'thinking']], { out: 7.95 });
    tamm(t, 880, 1890, 420, [[11.55, 'explaining']], { out: 16.4 });
    if (t < 3.4) { slam('تصرف على الإعلانات…', 540, 420, t, 0, { at: [0.18, 0.64, 0.8], sz: 96, t1: 3.05 }); slam('وعيونك مغمّضة؟', 540, 580, t, 0, { at: [2.0, 2.56], sz: 124, hi: [1], t1: 3.1 }); }
    if (t > 3.0) { const sa = seg(t, 3.0, 3.4) * (1 - seg(t, T_TAMM - 0.3, T_TAMM)); ctx.fillStyle = `rgba(9,9,13,${sa})`; ctx.fillRect(0, 0, W, 540); scrim(540, 650, sa); }
    const C = [[[{ s: 'ثلاث إعلانات شغّالة.', i: 5, hi: [2] }], 5.15], [[{ s: 'وما تدري…', i: 8 }, { s: 'أي واحد جاب البيع.', i: 10, hi: [3] }], 7.85],
      [[{ s: 'بدون تتبّع،', i: 14, hi: [1] }, { s: 'كلها شكلها واحد.', i: 16, hi: [2] }], 10.95], [[{ s: 'اربط البكسل', i: 19, hi: [1] }, { s: 'والتحويلات…', i: 21 }], 12.95],
      [[{ s: 'وتشوف: هذا يبيع…', i: 22, hi: [2] }, { s: 'وهذا يصرف بس.', i: 25, hi: [1] }], 16.5], [[{ s: 'انقل الميزانية', i: 28, hi: [1] }, { s: 'للي يبيع.', i: 30, hi: [1] }], 18.6],
      [[{ s: 'قِس أول…', i: 32, hi: [0] }, { s: 'وبعدين كبّر.', i: 34, hi: [1] }], T_TAMM - 0.3]];
    for (const [L, t1] of C) if (t > wt(L[0].i) - 0.2 && t < t1 + 0.5) caps(L, t, t1, { y: 400 });
    if (t >= T_TAMM - 0.3) { ctx.fillStyle = `rgba(9,9,13,${0.82 * eo(seg(t, T_TAMM - 0.3, T_TAMM + 0.1))})`; ctx.fillRect(0, 0, W, H); stampTamm(t, T_TAMM, 540, 880);
      tamm(t, 540, 1730, 440, [[T_TAMM + 0.15, 'gotit']]); }
  }

  function score(k) {
    const { osc, noise, stab, pad, pluck, kick, hat, clap, snap, bass, whoosh, swish, hit, thud, pop, tick, chime, RT } = k, B = 0.5, CHS = ['Am7', 'Fmaj7', 'C', 'G'];
    pad(0, 'Am7', 3.0, 0.03, 0.5); [0.18, 0.64, 0.8].forEach((t, i) => { thud(t, 0.35 + i * 0.1); tick(t, 1400, 0.05); });
    for (let j = 0; j < 12; j++) noise(0.05 + j * 0.24 + rnd(j) * 0.1, 0.06, 'highpass', 3500, 0.8, 0.05, 0.004, (rnd(j + 4) - 0.5) * 1.2);   // paper flutter
    osc('sine', 620, 180, 2.0, 0.35, 0.06); hit(2.6, 0.9, 80); thud(2.88, 0.6);
    whoosh(3.4, 0.6, 0.3, true);
    PIN.forEach((t, i) => pop(t, 520 + i * 80, 0.1, (1 - i) * 0.5)); [0, 1, 2].forEach((i) => tick(4.49 + i * 0.05, 1900 + i * 200, 0.05));
    const groove = (t0, t1, lite) => { for (let t = t0; t < t1 - 0.01; t += B) { const n = Math.round((t - t0) / B), ch = CHS[Math.floor(n / 4) % 4];
      kick(t, lite ? 0.45 : 0.75); hat(t + B / 2, 0.06); if (!lite && n % 2 === 1) clap(t, 0.15); bass(t + B / 2, RT[ch], 0.2, 0.18); if (n % 4 === 0) pad(t, ch, B * 4, 0.02, 0.5); } };
    groove(4.5, 8.0, true);
    pop(5.45, 600, 0.1); HOPS.forEach(([t], i) => { swish(t, 0.2, 0.15, i % 2 ? -0.4 : 0.4); pop(t + 0.24, 500 + (i % 3) * 120, 0.08); });
    thud(7.44, 0.4); [0, 1, 2].forEach((j) => pop(7.25 + j * 0.08, 900, 0.06, (j - 1) * 0.5));
    swish(8.43, 0.4, 0.3, 0.5); pad(8.4, 'Dm', 2.6, 0.035, 0.5); for (let t = 8.5; t < 11.0; t += B) { kick(t, 0.35); bass(t + B / 2, RT.Dm, 0.2, 0.14); }
    osc('triangle', 330, 330, 10.23, 0.3, 0.06); thud(10.23, 0.3);
    whoosh(10.6, 0.8, 0.3, false); whoosh(11.0, 0.4, 0.2, false);
    [11.35, 11.45, 11.55].forEach((t, i) => pluck(t, [392, 440, 523.25][i], 0.05, (i - 1) * 0.5)); pop(11.62, 700, 0.12); chime(11.68, 880, 0.05); pluck(11.95, 587.33, 0.05); pop(12.1, 760, 0.12); chime(12.16, 1046.5, 0.05);
    groove(12.0, 16.6, false);
    whoosh(13.15, 0.3, 0.25, true); chime(13.32, 1318.5, 0.07);
    BAGS.forEach((s, i) => pluck(s + 0.7, [523.25, 659.25, 783.99][i % 3], 0.045, 0));
    pop(14.44, 900, 0.1); osc('triangle', 220, 110, 15.45, 0.5, 0.06); [15.53, 15.6].forEach((t) => pop(t, 380, 0.08));
    swish(16.85, 0.5, 0.25, -0.5); swish(17.0, 0.5, 0.25, 0.5); pop(17.55, 800, 0.1); pop(17.7, 900, 0.1); chime(17.8, 1046.5, 0.06);
    groove(17.0, 18.9, false);
    pop(18.95, 650, 0.1); for (let t = 19.0; t < 19.65; t += 0.065) tick(t, 2600, 0.035);
    swish(19.99, 0.35, 0.2, -0.5); swish(20.09, 0.35, 0.2, 0.5); hit(20.51, 0.55, 95); stab(20.51, 'C', 0.05, 0.5); pop(20.58, 900, 0.1);
    k.close(T_TAMM, T_WIPE, 20.9);
  }
  return { DUR, T_TAMM, T_WIPE, COVER: 2.72, tag: 'التتبّع والقياس', images: ['tamm_thinking.png', 'tamm_explaining.png', 'tamm_gotit.png'], draw, score };
})();
const REEL = M3;
