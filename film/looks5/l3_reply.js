// Looks5 · reel 3 «الرد يجيب البيعة» (AR): observational documentary. Real hands-only footage (Pexels), graded flat and
// cool, with grain, gate weave and slow push-ins; film subtitles, a thin timeline graphic, title cards over the picture and
// a checklist lower third. Story: a message comes in at night, the reply goes out in the morning, the customer had already
// bought elsewhere; whoever asks now is ready to buy now; ready replies, a named owner and a follow-up turn messages into sales.
const T_TAMM = 21.5, T_WIPE = T_TAMM + 1.25;
const SHOTS = [   // [clip, reel in, reel out, clip offset, focus x, focus y, zoom]
  ['night', 0, 3.3, 0, 0.5, 0.5, 1.04], ['coffee', 3.85, 4.4, 0.6, 0.5, 0.5, 1.02], ['reply', 4.4, 5.28, 0.4, 0.5, 0.5, 1.04],
  ['buy', 5.28, 8.32, 0.5, 0.5, 0.45, 1.06], ['browse', 8.32, 11.96, 0.2, 0.5, 0.6, 1.08], ['typing', 11.96, 14.3, 0.5, 0.6, 0.5, 1.04],
  ['reply', 14.3, 16.72, 3.0, 0.5, 0.5, 1.12], ['pack', 16.72, 20.7, 0.0, 0.72, 0.72, 1.16],
];
// a chat bubble. mine = the store's reply (light), else the customer's (dark)
function bubble(s, x, y, t, t0, mine, o = {}) {
  const p = eox(seg(t, t0, t0 + 0.35)); if (p <= 0) return; const q = o.t1 != null ? ei(seg(t, o.t1, o.t1 + 0.25)) : 0; if (q >= 1) return;
  const sz = o.sz || 58, w = tw(s, sz, 500) + 80, h = sz * 1.9, x0 = mine ? x - w : x;
  ctx.save(); ctx.globalAlpha = p * (1 - q); ctx.translate(0, (1 - p) * 26);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12; card(x0, y - h / 2, w, h, h / 2.4, mine ? '#F5F3FA' : 'rgba(34,33,43,0.96)'); ctx.restore();
  T(s, x0 + w / 2, y + sz * 0.36, { sz, wt: 500, col: mine ? COL.ob : COL.soft }); ctx.restore();
}
function typingDots(x, y, t, t0, t1) { if (t < t0 || t > t1) return; const a = eo(seg(t, t0, t0 + 0.2)) * (1 - seg(t, t1 - 0.1, t1));
  ctx.save(); ctx.globalAlpha = a; card(x, y - 50, 150, 100, 42, 'rgba(34,33,43,0.96)'); for (let i = 0; i < 3; i++) circle(x + 45 + i * 30, y, 9 + 3 * Math.max(0, Math.sin((t - t0) * 8 - i * 0.8)), COL.mu); ctx.restore(); }
// film subtitles: a phrase at a time, on a soft dark box
function sub(s, t, t0, t1) { const a = clamp(seg(t, t0, t0 + 0.12) * (1 - seg(t, t1 - 0.12, t1))); if (a <= 0) return; const sz = 48, w = tw(s, sz, 500) + 56;
  ctx.save(); ctx.globalAlpha = a; card(540 - w / 2, 1555, w, 84, 6, 'rgba(9,9,13,0.62)'); T(s, 540, 1612, { sz, wt: 500 }); ctx.restore(); }
// a documentary place/time label: a short rule and small type, top right
function slug(s, t, t0, t1) { const p = eox(seg(t, t0, t0 + 0.5)), q = seg(t, t1 - 0.2, t1); if (p <= 0 || q >= 1) return;
  ctx.save(); ctx.globalAlpha = 1 - q; ctx.fillStyle = COL.soft; ctx.fillRect(1010 - 70 * p, 262, 70 * p, 3); T(s, 1010, 320, { sz: 40, wt: 400, align: 'right', ls: 1 }); ctx.restore(); }
// the timeline: message, purchase (elsewhere), reply; time runs right to left
function timeline(t) {
  const p = eox(seg(t, 5.35, 5.95)), q = eix(seg(t, 8.05, 8.3)); if (p <= 0 || q >= 1) return; const y = 400, xR = 950, xL = 130;
  ctx.save(); ctx.globalAlpha = 1 - q; card(70, 250, 940, 250, 8, 'rgba(9,9,13,0.6)');
  ctx.fillStyle = COL.g5; ctx.fillRect(lerp(xR, xL, p), y - 1, xR - lerp(xR, xL, p), 3);
  T('بالليل', xR, 296, { sz: 30, wt: 400, col: COL.mu, align: 'right', a: p }); T('الصبح', xL, 296, { sz: 30, wt: 400, col: COL.mu, align: 'left', a: seg(t, 5.8, 6.0) });
  const mk = (x, s, t0, col, up) => { const k = back(seg(t, t0, t0 + 0.35), 2); if (k <= 0) return; circle(x, y, 13 * k, col); T(s, x, up ? 350 : 455, { sz: 34, wt: 600, col: COL.soft, a: clamp(k) }); };
  mk(880, 'الرسالة', 5.45, COL.soft, true); mk(200, 'ردّك', 5.95, COL.mu, true);
  mk(760, 'اشترى من غيرك', wt(10) + 0.05, COL.pu, false);
  ctx.restore();
}
// a title card over the picture (the footage is dimmed under it)
function title(lines, t, t1) { lines.forEach(([s, y, i0, o], j) => kline(s, 540, y, t, 0, { sz: o.sz || 88, wt: o.wt || 600, at: cueAt(i0, s.split(' ').length), t1, hi: o.hi, hic: COL.pi, col: o.col })); }
// the checklist lower third
function checklist(t) {
  const L = [['جهّز ردود سريعة', 20], ['حدّد مين يرد', 23], ['تابع اللي ما كمّل', 26]], p = eox(seg(t, 11.95, 12.35)), q = eix(seg(t, 16.55, 16.85)); if (p <= 0 || q >= 1) return;
  ctx.save(); ctx.globalAlpha = 1 - q; card(150, 1190, 860 * p + 0.01, 400, 10, 'rgba(9,9,13,0.66)'); ctx.fillStyle = COL.pu; ctx.fillRect(1010 - 6, 1190, 6, 400 * p);
  L.forEach(([s, i], j) => { const y = 1290 + j * 120, a = eo(seg(t, wt(i) - 0.05, wt(i) + 0.3));
    circle(930, y - 16, 34, a > 0 ? 'rgba(245,243,250,0.08)' : null, COL.g5, 3); check(930, y - 14, 34, seg(t, wt(i) + 0.15, wt(i) + 0.55), COL.soft, 7);
    kline(s, 870, y, t, 0, { sz: 56, wt: 600, at: cueAt(i, s.split(' ').length), align: 'right' }); });
  ctx.restore();
}
const REEL = {
  DUR: T_WIPE + 3.8, T_TAMM, T_WIPE, COVER: 2.6, images: [],
  async draw(t) {
    // the picture: one shot at a time, a slow push-in, a little gate weave
    const sh = SHOTS.find(([, a, b]) => t >= a && t < b);
    if (sh) { const [id, a, b, off, fx, fy, z] = sh, lt = t - a + off, f = Math.floor(t * 24), wx = (rnd(f * 1.7) - 0.5) * 2.4, wy = (rnd(f * 2.3) - 0.5) * 2.4;
      const night = id === 'night' || id === 'buy', dim = (t > 8.45 && t < 11.96) || (t > 16.85 && t < 20.7) ? 0.5 : 0;
      await clip(id, lt, wx - 8, wy - 8, W + 16, H + 16, { zoom: z + (t - a) * 0.014, fx, fy, dim, filter: id === 'night' ? 'brightness(1.7) contrast(1.08)' : 'none' }); }
    vignette(0.6); grain(t, 0.16);
    // the chapter card between night and morning, and the closing card
    const card1 = t >= 3.3 && t < 3.85, endc = t >= 20.7;
    if (card1 || endc) { ctx.fillStyle = COL.ob; ctx.fillRect(0, 0, W, H); grain(t, 0.12); }
    if (card1) { const p = eox(seg(t, 3.36, 3.7)); ctx.fillStyle = COL.soft; ctx.fillRect(540 - 50 * p, 1000, 100 * p, 3); T('الصبح', 540, 960, { sz: 84, wt: 300, a: p }); }
    // night: a message comes in
    if (t < 3.3) { slug('بالليل', t, 0.35, 3.25); typingDots(400, 860, t, 0.75, wt(3) - 0.02); bubble('بكم؟', 400, 860, t, wt(3) - 0.02, false, { sz: 110 }); }
    // morning: the reply goes out (too late)
    if (t >= 3.85 && t < 5.28) { slug('الصبح', t, 3.9, 5.26); if (t >= 4.4) { bubble('بكم؟', 300, 760, t, 4.4, false, { sz: 56 }); bubble('أهلًا، متوفر.', 800, 920, t, 4.5, true, { sz: 56 }); } }
    timeline(t);
    sub('وصلتك رسالة بالليل: «بكم؟»…', t, 0.4, 3.25); sub('وردّيت الصبح.', t, 3.9, 5.25); sub('بس هو ما انتظر، اشترى من غيرك بالليل.', t, 5.3, 8.25);
    // whoever asks now is ready now
    title([['اللي يسأل الحين…', 880, 14, { col: COL.soft, hi: [2] }], ['جاهز يشتري الحين.', 1000, 17, { hi: [2] }]], t, 11.8);
    checklist(t);
    title([['الإعلان يجيب الرسالة…', 860, 30, { sz: 80, col: COL.mu }], ['والرد يجيب البيعة.', 980, 33, { sz: 88, hi: [2] }]], t, 20.5);
    // the closing card: «قول.» light, «تمّ.» bold, and the purple rule
    if (endc) { kline('قول.', 540, 880, t, 0, { sz: 150, wt: 300, at: [wt(36)] }); stampTamm(t, T_TAMM, 540, 1130, 'تمّ.', 210); }
  },
  score(k) {
    const { osc, noise, pad, pluck, kick, hat, bass, pop, swish, chime, thud, CH } = k;
    // room tone and a low drone under everything
    for (let t = 0; t < 20.7; t += 2.5) noise(t, 2.6, 'lowpass', 500, 0.7, 0.035, 1.0);
    pad(0, 'Am7', 3.4, 0.03, 0.25); pad(3.85, 'Fmaj7', 4.5, 0.026, 0.5); pad(8.32, 'Am7', 3.7, 0.026, 0.5); pad(11.96, 'C', 4.8, 0.03, 0.5); pad(16.72, 'G', 4.0, 0.03, 0.5);
    // the phone: a vibration, then the message lands
    for (const t0 of [0.95, 2.15]) for (let i = 0; i < 3; i++) osc('square', 150, 150, t0 + i * 0.11, 0.07, 0.035, 0.005, 0, 600);
    pop(wt(3), 880, 0.1); chime(wt(3) + 0.02, 1567.98, 0.03);
    noise(3.28, 0.5, 'lowpass', 900, 0.7, 0.18, 0.003); swish(3.8, 0.3, 0.15);   // the cut to morning
    pluck(3.9, 659.25, 0.05); pluck(4.15, 783.99, 0.04); pop(4.5, 1046.5, 0.08);
    [[5.45, 523.25], [5.95, 392], [wt(10), 311.13]].forEach(([t, f]) => pluck(t, f, 0.055));
    osc('sine', 110, 55, 8.3, 1.2, 0.3);
    // the fix: a soft pulse comes in
    for (let t = 11.96; t < 20.6; t += 0.6667) { kick(t, 0.32); hat(t + 0.333, 0.03); }
    for (let t = 11.96; t < 20.6; t += 1.3333) bass(t, [65.41, 65.41, 49, 49, 55, 55, 49][Math.floor((t - 11.96) / 1.3333) % 7], 0.5, 0.11);
    [20, 23, 26].forEach((i, j) => { pop(wt(i), 700 + j * 140, 0.1); pluck(wt(i) + 0.15, [523.25, 659.25, 783.99][j], 0.06); });
    chime(wt(35), 1046.5, 0.05);
    noise(20.68, 0.4, 'lowpass', 900, 0.7, 0.16, 0.003);
    k.close(T_TAMM, T_WIPE, 20.9);
  },
};
