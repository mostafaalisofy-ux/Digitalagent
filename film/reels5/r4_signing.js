// Reel 4 «قبل ما توقّع» (choosing an agency): a pen stops over a contract; four questions, each answered on screen: whose name
// is on the ad account (the owner field flips to «أنت» and the key moves over), how success is measured (sales and customers rise
// above likes), «guaranteed results?» (the stamp is cut; a plan fills in), when reports come (on a regular beat, from your own
// account). The checklist ticks; the pen signs on «تم». Mix: stock (hands only: Pexels 34719410, 7735908, 7579664) + motion + type.
// Bilingual: reels.json "4" is English (left to right: every panel is mirrored, M = -1), "4ar" the Arabic cut.
const R4 = (() => {
  const M = EN ? -1 : 1, AL = EN ? 'left' : 'right';
  const S = (ar, en) => (EN ? en : ar);
  const T_TAMM = 24.45, T_WIPE = 25.7, DUR = 29.5;
  const QT = [4.3, 8.75, 13.75, 16.85, 21.0];   // question starts (and the close)
  const Q = S(['باسم مين الحساب الإعلاني؟', 'كيف نقيس النجاح؟', 'نتائج مضمونة؟', 'متى أشوف التقارير؟'],
    ['Whose name is on the ad account?', 'How will success be measured?', 'Guaranteed results?', 'When will I see reports?']);
  const A = S(['الحساب باسمك أنت', 'القياس بالمبيعات والعملاء', 'خطة واضحة قبل أي وعد', 'تقارير دورية من حسابك'],
    ['The account is in your name', 'Measured in sales and customers', 'A clear plan before any promise', 'Regular reports from your account']);
  const bar = (x, y, w, h, c) => card(x, y, w, h, h / 2, c);
  const hb = (x, y, w, h, c) => bar(EN ? -x - w : x, y, w, h, c);   // a bar that grows from the reading start
  function at(x, y, s, fn, rot = 0, a = 1) { if (s <= 0.001 || a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha *= a; fn(); ctx.restore(); }
  function box(x, y, p, done) { card(x - 28, y - 28, 56, 56, 12, done ? COL.soft : null, done ? null : '#5A5966', 4); if (done) check(x, y + 2, 34, p, COL.ob, 8); }
  function checklist(t, rows, tick0 = 1e9) {   // local 880 wide, 4 rows
    card(-440, -300, 880, 600, 40, 'rgba(23,23,30,0.94)', '#3A3946', 3);
    rows.forEach((s, i) => { const y = -180 + i * 125, tk = tick0 + i * 0.22, done = t >= tk, ap = eo5(seg(t, 0.05 + i * 0.12, 0.45 + i * 0.12));
      box(370 * M, y, seg(t, tk, tk + 0.25), done); ctx.save(); ctx.beginPath(); ctx.rect(EN ? -330 : -420, y - 50, 750, 90); ctx.clip();
      T(s, 310 * M, y + 14 + (1 - (tick0 < 1e9 ? 1 : ap)) * 70, { sz: EN ? 38 : 40, wt: done ? 700 : 500, col: done ? COL.soft : '#C9C6D2', align: AL }); ctx.restore();
      if (i < 3) { ctx.fillStyle = '#2E2D39'; ctx.fillRect(-400, y + 62, 800, 2); } });
  }
  function key(x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(M, 1); ctx.rotate(rot); ctx.scale(s, s); ctx.strokeStyle = COL.soft; ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(-40, 0, 24, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(56, 0); ctx.moveTo(40, 0); ctx.lineTo(40, 20); ctx.moveTo(56, 0); ctx.lineTo(56, 24); ctx.stroke(); ctx.restore(); }
  // Q1: the ad account, owner field flips from «الوكالة» to «أنت»
  function account(t) {
    card(-430, -330, 860, 660, 40, 'rgba(23,23,30,0.96)', '#3A3946', 3);
    ctx.fillStyle = '#2E2D39'; ctx.beginPath(); ctx.arc(350 * M, -240, 40, 0, 7); ctx.fill(); hb(330, -248, 40, 16, '#4A4957');
    T(S('الحساب الإعلاني', 'Ad account'), 280 * M, -222, { sz: 46, wt: 700, align: AL });
    const rows = S([['اسم الحساب', 0], ['المالك', 1], ['الصلاحيات', 0], ['الفواتير', 0]], [['Account name', 0], ['Owner', 1], ['Permissions', 0], ['Billing', 0]]);
    rows.forEach(([k, own], i) => { const y = -100 + i * 120; ctx.fillStyle = '#2E2D39'; ctx.fillRect(-390, y + 50, 780, 2); T(k, 390 * M, y + 12, { sz: 34, wt: 500, col: COL.mu, align: AL });
      if (!own) { hb(-390, y - 12, 300 - i * 40, 24, '#3A3946'); return; }
      const f1 = seg(t, 6.95, 7.1), f2 = seg(t, 7.1, 7.3), after = t >= 7.1, k2 = after ? eo(f2) : 1 - f1;
      ctx.save(); ctx.translate(-160 * M, y); ctx.scale(1, Math.max(0.02, k2)); card(EN ? -100 : -230, -42, 330, 84, 20, after ? '#2E2D39' : '#22212B', after ? COL.soft : '#3A3946', 3);
      T(after ? S('أنت', 'You') : S('الوكالة', 'Agency'), -65 * M, 15, { sz: 42, wt: 700, col: after ? COL.soft : COL.mu }); ctx.restore();
      if (after) { const L = 270 * eo(seg(t, 7.2, 7.6)); ctx.fillStyle = COL.pu; ctx.fillRect(EN ? 300 - L : -300, y + 52, L, 5); check(40 * M, y, 40, seg(t, 7.6, 7.9), COL.pi, 8); }
    });
    const kp = eio(seg(t, 7.25, 7.75)); if (t > 7.25) { ctx.save(); ctx.globalAlpha *= eo(seg(t, 7.25, 7.4)); key(lerp(-330, 140, kp) * M, lerp(-500, 20, kp), 1, lerp(-0.8, 0, kp)); ctx.restore(); }
  }
  // Q2: three numbers re-ranked — sales and customers above likes
  const MET = S([['الإعجابات', 0.95, 'heart'], ['العملاء', 0.55, 'person'], ['المبيعات', 0.7, 'bag']], [['Likes', 0.95, 'heart'], ['Customers', 0.55, 'person'], ['Sales', 0.7, 'bag']]);
  function icon(kind, x, y, col) { ctx.save(); ctx.translate(x, y); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 7; ctx.lineJoin = 'round';
    if (kind === 'heart') { ctx.beginPath(); ctx.moveTo(0, 22); ctx.bezierCurveTo(-40, -6, -24, -40, 0, -18); ctx.bezierCurveTo(24, -40, 40, -6, 0, 22); ctx.fill(); }
    if (kind === 'person') { ctx.beginPath(); ctx.arc(0, -14, 14, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 30, 28, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
    if (kind === 'bag') { card(-26, -12, 52, 44, 8, null, col, 7); ctx.beginPath(); ctx.arc(0, -12, 14, Math.PI, 0); ctx.stroke(); }
    ctx.restore(); }
  function metrics(t) {
    const rank0 = [0, 1, 2], swap = [eio(seg(t, 10.5, 11.1)), eio(seg(t, 11.0, 11.6)), eio(seg(t, 10.5, 11.6))];
    const pos = [[0, 2], [1, 1], [2, 0]], dim = seg(t, 12.0, 12.5);
    MET.forEach(([k, v, ic], i) => { const slot = lerp(pos[i][0], pos[i][1], swap[i]), y = -250 + slot * 210 + (i === 1 ? Math.sin(Math.PI * swap[1]) * -30 : 0), a = i === 0 ? 1 - 0.6 * dim : 1;
      ctx.save(); ctx.globalAlpha *= a; card(-430, y - 85, 860, 170, 30, i === 0 ? '#17171E' : '#1C1B24', i > 0 && t > 11.6 ? COL.soft : '#3A3946', i > 0 && t > 11.6 ? 4 : 3);
      icon(ic, 360 * M, y, i === 0 ? COL.mu : COL.soft); T(k, 300 * M, y + 15, { sz: 44, wt: 700, align: AL });
      const grow = i === 0 ? eo(seg(t, 8.9, 9.8)) : eo(seg(t, 10.6 + i * 0.3, 11.4 + i * 0.3)); hb(-390, y - 14, 380 * v * grow, 28, i === 0 ? COL.mu : COL.soft);
      ctx.restore(); });
  }
  // Q3: the «مضمونة» stamp, cut; a plan fills in
  const PLAN = S(['الهدف', 'الجمهور', 'الرسالة', 'الميزانية', 'القياس'], ['Goal', 'Audience', 'Message', 'Budget', 'Measurement']);
  function stamp() { ctx.save(); ctx.rotate(-0.1); ctx.setLineDash([]); card(-330, -120, 660, 240, 20, null, COL.soft, 8); card(-310, -100, 620, 200, 12, null, COL.soft, 3);
    T(S('مضمونة', 'GUARANTEED'), 0, EN ? 34 : 50, { sz: EN ? 84 : 140, wt: 700, ls: EN ? 4 : 0 }); ctx.restore(); }
  function plan(t) {
    const ttl = S('الخطة', 'The plan'), tl = tw(ttl, 50); card(-430, -380, 860, 760, 40, 'rgba(23,23,30,0.96)', '#3A3946', 3); T(ttl, 380 * M, -290, { sz: 50, wt: 700, align: AL }); ctx.fillStyle = COL.pu; ctx.fillRect(EN ? -380 : 380 - tl, -266, tl, 5);
    PLAN.forEach((k, i) => { const y = -170 + i * 120, t0 = 15.3 + i * 0.2, p = eo(seg(t, t0, t0 + 0.4)); ctx.fillStyle = '#2E2D39'; ctx.fillRect(-390, y + 50, 780, 2);
      T(k, 380 * M, y + 14, { sz: EN ? 34 : 38, wt: 600, align: AL }); hb(-390, y - 10, 440 * p * (0.7 + 0.3 * rnd(i)), 22, '#4A4957'); box((EN ? 100 : 130) * M, y, seg(t, t0 + 0.3, t0 + 0.55), t > t0 + 0.3); });
  }
  // Q4: reports on a regular beat, from your account
  function reports(t) {
    for (let w = 0; w < 4; w++) { const x = (330 - w * 220) * M, y = 0, t0 = 17.2 + w * 0.32, p = back(seg(t, t0, t0 + 0.4), 1.4);
      T(S(`الأسبوع ${w + 1}`, `Week ${w + 1}`), x, -250, { sz: 32, wt: 500, col: COL.mu }); ctx.fillStyle = '#2E2D39'; ctx.fillRect(x - 90, -215, 180, 3);
      if (p > 0) { ctx.save(); ctx.translate(x, y - (1 - p) * 300); ctx.globalAlpha *= clamp(p * 2); card(-80, -150, 160, 220, 16, COL.soft);
        for (let r = 0; r < 3; r++) bar(-56, -120 + r * 34, 112 - r * 24, 14, '#96939F'); for (let b = 0; b < 4; b++) { const h = 30 + rnd(w * 4 + b) * 60; card(-56 + b * 30, 40 - h, 20, h, 4, b === 3 ? COL.pu : '#4A4957'); } ctx.restore(); }
    }
    const lp = eo5(seg(t, 19.2, 19.7)); if (lp > 0) { ctx.save(); ctx.globalAlpha *= lp; ctx.translate(0, 230 + (1 - lp) * 60);
      card(-340, -55, 680, 110, 55, '#2E2D39', COL.soft, 3); T(S('المصدر: حسابك أنت', 'Source: your account'), 20 * M, 14, { sz: EN ? 38 : 40, wt: 700 }); key(-250 * M, 0, 0.62); check(270 * M, 0, 34, seg(t, 19.6, 19.9), COL.pi, 7); ctx.restore(); }
  }
  // ---------- captions: question at the top, the answer under it ----------
  // [text, in, out, purple word indices, y (answers sit lower, in grey)]
  const CAPS = S([['قبل ما توقّع مع أي وكالة…', 0.3, 2.35, [4]], ['اسأل أربعة أسئلة.', 2.45, 4.0, [1, 2]],
    ['الحساب الإعلاني باسم مين؟', 4.3, 8.45, [3]], ['لازم يكون باسمك أنت.', 6.75, 8.45, [3], 510],
    ['كيف نقيس النجاح؟', 8.75, 13.5, [2]], ['بالمبيعات والعملاء… قبل الإعجابات.', 10.4, 13.5, [0, 1], 510],
    ['نتائج مضمونة؟', 13.75, 16.6, [1]], ['اسأل: بأي خطة؟', 14.95, 16.6, [2], 510],
    ['متى أشوف التقارير؟', 16.85, 20.75, [2]], ['بشكل دوري… ومن حسابك أنت.', 18.4, 20.75, [3], 510],
    ['اسأل… قبل ما توقّع.', 21.0, 23.1, [2, 3]]],
   [['Before you sign', 0.3, 2.75, [2], 370], ['with any agency…', 0.45, 2.75, [2], 460], ['Ask four questions.', 2.85, 4.0, [1, 2]],
    ['Whose name is on', 4.3, 8.45, [1], 370], ['the ad account?', 4.45, 8.45, [], 460], ['It should be yours.', 6.75, 8.45, [3], 560],
    ['How will success', 8.75, 13.5, [2], 370], ['be measured?', 8.9, 13.5, [1], 460], ['In sales and customers…', 10.6, 13.5, [1, 3], 560], ['before likes.', 11.9, 13.5, [], 630],
    ['Guaranteed results?', 13.75, 16.6, [0]], ['Ask: with what plan?', 14.95, 16.6, [3], 510],
    ['When will I see reports?', 16.85, 20.75, [4]], ['Regularly…', 18.4, 20.75, [0], 510], ['and from your own account.', 19.2, 20.75, [3, 4], 580],
    ['Ask… before you sign.', 21.0, 23.1, [1, 3]]]);
  const ANS = (y) => (EN ? y >= 510 : !!y);   // answer lines are grey

  async function draw(t) {
    // the pen stops before the signature: it freezes, the colour drains
    if (t < 2.6) { const fr = seg(t, 1.7, 2.1); await full('r4_sign', t + 0.4, { hold: 2.1, zoom: lerp(1.0, 1.12, eo(seg(t, 0, 2.6))), dim: 0.25 + 0.3 * fr, filter: fr > 0 ? `grayscale(${fr})` : 'none' }); vignette(0.6);
      if (t > 1.7) { const a = eo(seg(t, 1.7, 1.9)) * (1 - seg(t, 2.35, 2.6)); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = COL.soft; card(475, 1120, 40, 130, 8, COL.soft); card(565, 1120, 40, 130, 8, COL.soft); ctx.restore(); } }
    // four questions, listed over hands on paper
    if (t > 2.4 && t < 4.6) { const a = eo(seg(t, 2.4, 2.6)) * (1 - seg(t, 4.3, 4.6)); await full('r4_docs', t - 2.4, { dim: 0.6, a, zoom: 1.05 }); ctx.save(); ctx.globalAlpha = a; vignette(0.5);
      at(540, 1200, 1, () => checklist(t - 2.5, Q)); ctx.restore(); }
    // the four questions, one scene each, with a progress row
    const qi = t < QT[0] ? -1 : t < QT[1] ? 0 : t < QT[2] ? 1 : t < QT[3] ? 2 : t < QT[4] ? 3 : 4;
    if (qi >= 0 && qi < 4) {
      const t0 = QT[qi], t1 = QT[qi + 1], ip = back(seg(t, t0 + 0.05, t0 + 0.55), 1.2), op = ei(seg(t, t1 - 0.3, t1)), x = 540 + (1 - ip) * 1100 - op * 1100;
      if (qi === 0) at(x, 1230, 1, () => account(t));
      if (qi === 1) at(x, 1230, 1, () => metrics(t));
      if (qi === 2) { if (t < 15.1) { const sp = back(seg(t, 13.8, 14.15), 2.2), cut = seg(t, 14.95, 15.3);
          at(540, 1200, lerp(1.5, 1, eo(seg(t, 13.8, 14.1))) * clamp(sp), () => { if (cut <= 0) stamp(); else split45(0, 0, eo(cut) * 300, 1 - eo(cut), stamp); });
          if (t > 14.3) T(S('؟', '?'), 900, 1080, { sz: 200, wt: 700, col: COL.pi, a: back(seg(t, 14.3, 14.6), 2) * (1 - seg(t, 14.95, 15.2)) }); bladeBar(540, 1200, 1400, 32, seg(t, 14.9, 15.1), seg(t, 15.15, 15.45)); }
        if (t > 15.0) at(x, 1260, 1, () => plan(t), 0, eo(seg(t, 15.0, 15.3))); }
      if (qi === 3) at(x, 1230, 1, () => reports(t));
      for (let k = 0; k < 4; k++) { const w = k === qi ? 90 : 36, xc = EN ? 462 + k * 96 : 618 - k * 96; card(xc - w / 2, EN ? 720 : 640, w, 14, 7, k === qi ? COL.pu : k < qi ? COL.soft : '#3A3946'); }
    }
    // the close: every question answered, then the pen signs
    if (t > 20.9 && t < 22.5) { const a = eo(seg(t, 20.9, 21.2)) * (1 - seg(t, 22.2, 22.5)); at(540, 1200, 1, () => checklist(t, A, 21.25), 0, a); }
    if (t > 22.2) { await full('r4_end', t - 22.2 + 0.3, { dim: 0.3, a: eo(seg(t, 22.2, 22.45)), zoom: lerp(1.12, 1.0, eo(seg(t, 22.2, 26))) }); vignette(0.5); }
    scrim(0, EN ? 700 : 620, 0.9);
    for (const [s, a, b, hi, y] of CAPS) if (t > a - 0.05 && t < b + 0.4) { const base = EN ? (ANS(y) ? 62 : 80) : s.length > 24 ? 60 : s.length > 16 ? 70 : 80;
      kline(s, 540, y || 410, t, a, { sz: Math.min(base, (base * 940) / tw(s, base)), t1: b, hi: hi || [], col: ANS(y) ? '#C9C6D2' : COL.soft }); }
    if (t >= T_TAMM - 0.02) { ctx.fillStyle = `rgba(9,9,13,${0.3 * eo(seg(t, T_TAMM - 0.02, T_TAMM + 0.2))})`; ctx.fillRect(0, 0, W, H); stampTamm(t, T_TAMM, 540, 1000); }
  }

  function score(k) {
    const { osc, noise, stab, pad, kick, hat, clap, bass, whoosh, hit, tick, riser, RT } = k, B = 0.5, CHS = ['D', 'F', 'C', 'A'];
    pad(0, 'D', 2.4, 0.035); noise(0.2, 1.4, 'bandpass', 2500, 0.6, 0.04, 0.6);   // pen on paper
    osc('sine', 200, 60, 1.7, 0.6, 0.45); noise(1.7, 0.4, 'lowpass', 900, 0.7, 0.2); osc('triangle', 440, 220, 1.72, 0.5, 0.05);   // freeze
    whoosh(2.3, 0.45, 0.25); [2.55, 2.67, 2.79, 2.91].forEach((t, i) => osc('sine', 600 + i * 90, 600 + i * 90, t, 0.12, 0.05));
    const groove = (t0, t1, o = {}) => { for (let t = t0; t < t1 - 0.01; t += B) { const n = Math.round((t - t0) / B), ch = CHS[Math.floor(n / 4) % 4];
      kick(t, o.k ?? 0.8); hat(t + B / 2, 0.07); if (n % 2 === 1) clap(t, 0.2); bass(t + B / 2, RT[ch], 0.18, 0.2); if (n % 4 === 0) stab(t, ch, 0.03, 0.4); } };
    groove(4.3, 20.9);
    QT.slice(0, 4).forEach((t) => { whoosh(t - 0.2, 0.4, 0.28); osc('sine', 880, 880, t + 0.1, 0.15, 0.05); });
    osc('square', 300, 300, 6.95, 0.06, 0.05, 0.002, 0, 2000); osc('square', 450, 450, 7.1, 0.06, 0.05, 0.002, 0, 2000); noise(7.3, 0.4, 'bandpass', 3500, 1, 0.12, 0.3);   // flip, key
    [7.6].forEach((t) => [523.25, 659.25, 783.99].forEach((f, i) => osc('sine', f, f, t + i * 0.05, 0.35, 0.035, 0.005, (i - 1) * 0.3, 0, 0.4)));
    whoosh(10.5, 0.6, 0.2); osc('triangle', 392, 523.25, 10.6, 0.5, 0.05); osc('triangle', 523.25, 659.25, 11.1, 0.5, 0.05); osc('sine', 300, 200, 12.0, 0.4, 0.05);
    hit(13.8, 0.7, 90); osc('triangle', 660, 880, 14.3, 0.2, 0.06); noise(14.88, 0.25, 'bandpass', 1200, 1, 0.4, 0.04, 0, 7000); osc('sine', 400, 80, 15.0, 0.5, 0.4);
    PLAN.forEach((_, i) => tick(15.6 + i * 0.2, 1800 + i * 150, 0.06));
    for (let w = 0; w < 4; w++) { osc('sine', 330 * Math.pow(1.122, w), 330 * Math.pow(1.122, w), 17.2 + w * 0.32, 0.25, 0.07); noise(17.2 + w * 0.32, 0.05, 'bandpass', 1500, 1, 0.15); }
    osc('sine', 659.25, 659.25, 19.6, 0.4, 0.05);
    pad(20.9, 'D', 2.2, 0.035); A.forEach((_, i) => { const t = 21.25 + i * 0.22; osc('sine', 523.25 * Math.pow(1.122, i), 523.25 * Math.pow(1.122, i), t, 0.3, 0.06, 0.005, (i - 1.5) * 0.3, 0, 0.4); tick(t, 2200, 0.05); });
    whoosh(22.05, 0.4, 0.3); noise(22.3, 1.9, 'bandpass', 2600, 0.6, 0.05, 0.5);   // the signature
    for (let t = 22.3; t < T_TAMM - 0.05; t += B / 4) hat(t, 0.02 + (t - 22.3) * 0.025); riser(22.6, T_TAMM - 0.02, 0.2);
    hit(T_TAMM, 1); stab(T_TAMM, 'D', 0.1, 1.4); stab(T_TAMM + 0.02, 'A', 0.04, 1.8); [146.83, 220, 293.66, 440].forEach((f, i) => osc('triangle', f, f, T_TAMM + 0.05, 2.4, 0.045, 0.02, (i - 1.5) * 0.3, 0, 0.4));
    whoosh(T_WIPE - 0.1, 0.5, 0.45); osc('sine', 90, 36, T_WIPE + 0.35, 0.9, 0.7);
    const TE = T_WIPE + 0.65; pad(TE, 'D', 3.0, 0.04); [440, 523.25, 659.25].forEach((f, i) => osc('sine', f, f, TE + 0.6 + i * 0.12, 1.6, 0.04, 0.01, (i - 1) * 0.3, 0, 0.5));
  }
  return { DUR, T_TAMM, T_WIPE, COVER: 5.2, tag: S('قبل التعاقد مع وكالة', 'Before you hire an agency'), draw, score };
})();
const REEL = R4;
