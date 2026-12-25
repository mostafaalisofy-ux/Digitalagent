// Reel 3 «الأداة والبريف» (AI): a one-line prompt returns an ad in seconds, and it looks like every other ad (the camera pulls
// back on a wall of the same ad). The tool follows the brief: audience, offer, proof, channel fill in; the same tool now returns
// a sharp story ad on real footage; AI speeds up the making, strategy points it. Mix: stock (hands only: Pexels 39425751 typing,
// 10571186 the pour) + motion UI + kinetic type.
const R3 = (() => {
  const T_TAMM = 24.45, T_WIPE = 25.7, DUR = 29.5;
  const PROMPT = 'اكتب إعلان لقهوتي';
  const BRIEF = [['الجمهور', 'موظفون يبدأون يومهم بدري', 10.5], ['العرض', 'الكوب الثاني مجاناً قبل 9 صباحاً', 11.5], ['الدليل', 'حبوب محمّصة هذا الأسبوع', 12.3], ['القناة', 'ستوري إنستغرام، 7 صباحاً', 13.15]];
  const HEAD = ['قبل 9 صباحاً؟', 'الكوب الثاني علينا.', 'محمّصة هذا الأسبوع.', 'في طريقك للدوام.'];
  const bar = (x, y, w, h, c) => card(x, y, w, h, h / 2, c);
  async function at(x, y, s, fn, rot = 0, a = 1) { if (s <= 0.001 || a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha *= a; await fn(); ctx.restore(); }

  function promptBar(t, typed, sent) {   // local, centred; 880 × 120
    card(-440, -60, 880, 120, 60, 'rgba(23,23,30,0.94)', '#3A3946', 3);
    const n = Math.floor(clamp(typed) * PROMPT.length), s = PROMPT.slice(0, n);
    T(s, 370, 16, { sz: 40, wt: 500, align: 'right' }); if (typed < 1.05 && Math.floor(t * 3) % 2 === 0) { const w = tw(s, 40, 500); ctx.fillStyle = COL.soft; ctx.fillRect(370 - w - 10, -24, 4, 52); }
    ctx.fillStyle = sent ? COL.pu : '#2E2D39'; ctx.beginPath(); ctx.arc(-370, 0, 40, 0, 7); ctx.fill();
    ctx.strokeStyle = COL.soft; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-370, 18); ctx.lineTo(-370, -16); ctx.moveTo(-384, -2); ctx.lineTo(-370, -16); ctx.lineTo(-356, -2); ctx.stroke(); ctx.lineCap = 'butt';
  }
  function cup(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-60, -40); ctx.lineTo(-50, 50); ctx.lineTo(50, 50); ctx.lineTo(60, -40); ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.arc(72, 0, 24, -1.2, 1.2); ctx.stroke();
    for (const dx of [-24, 6]) { ctx.beginPath(); ctx.moveTo(dx, -60); ctx.bezierCurveTo(dx - 14, -80, dx + 14, -96, dx, -116); ctx.stroke(); } ctx.restore(); }
  function gad(hl = 0) {   // the generic ad: local 600 × 780
    card(-300, -390, 600, 780, 36, '#17171E', hl ? COL.soft : '#2E2D39', hl ? 5 : 3); card(-270, -360, 540, 400, 24, '#22212B'); cup(0, -150, 1.3, '#4A4957');
    T('قهوة لذيذة تبدأ بها يومك', 0, 120, { sz: 38, wt: 700 }); T('جرّبها الآن', 0, 172, { sz: 30, wt: 500, col: COL.mu });
    card(-240, 250, 480, 90, 45, '#2E2D39'); T('اطلب الآن', 0, 308, { sz: 36, wt: 700, col: COL.mu });
  }
  function toolNode(t, spin) {   // the same tool, before and after: local 240 × 240
    card(-120, -120, 240, 240, 48, '#17171E', '#4A4957', 4); ctx.save(); ctx.rotate(spin); ctx.fillStyle = COL.soft;
    ctx.beginPath(); for (let k = 0; k < 8; k++) { const r = k % 2 ? 18 : 62, a = (k * Math.PI) / 4; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.fill(); ctx.restore();
    T('الأداة', 0, 190, { sz: 38, wt: 600, col: COL.mu });
  }
  function briefCard(t, o = {}) {   // local 900 wide; o.n = rows shown; o.title
    const n = o.n ?? 4, h = 150 + 4 * 130;
    card(-450, -90, 900, h, 40, 'rgba(23,23,30,0.96)', '#3A3946', 3); T(o.title || 'البريف', 400, -10, { sz: 44, wt: 700, align: 'right' });
    ctx.fillStyle = COL.pu; ctx.fillRect(400 - tw(o.title || 'البريف', 44), 14, tw(o.title || 'البريف', 44), 5);
    BRIEF.forEach(([k, v, t0], i) => { const y = 90 + i * 130, p = o.all ? 1 : eo5(seg(t, t0, t0 + 0.4)), on = o.all ? 0 : Math.exp(-3 * Math.max(0, t - t0)) * (t >= t0 ? 1 : 0);
      ctx.fillStyle = '#2E2D39'; ctx.fillRect(-400, y + 46, 800, 2);
      T(k, 400, y + 10, { sz: 34, wt: 600, col: on > 0.05 ? mix(COL.mu, COL.pi, on) : COL.mu, align: 'right' });
      if (p > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-410, y - 40, 600, 80); ctx.clip(); T(v, 170, y + 10 + (1 - p) * 60, { sz: 36, wt: 600, align: 'right' }); ctx.restore(); }
      else { ctx.save(); ctx.setLineDash([10, 10]); card(-400, y - 26, 570, 50, 12, null, '#3A3946', 2); ctx.restore(); }
    });
  }
  async function story(t, lt, k = 0, o = {}) {   // the sharp ad: a story on the real pour; local 620 × 1100
    await clip('r3_pour', lt, -310, -550, 620, 1100, { r: 40, dim: 0.12, zoom: 1.05 });
    ctx.save(); rr(-310, -550, 620, 1100, 40); ctx.clip();
    const g = ctx.createLinearGradient(0, 80, 0, 550); g.addColorStop(0, 'rgba(9,9,13,0)'); g.addColorStop(1, 'rgba(9,9,13,0.92)'); ctx.fillStyle = g; ctx.fillRect(-310, 80, 620, 470);
    for (let b = 0; b < 3; b++) { bar(150 - b * 160 - 140, -526, 140, 8, 'rgba(245,243,250,0.35)'); if (b === 2) bar(150 - b * 160 - 140, -526, 140 * clamp(o.prog ?? 1), 8, COL.soft); }
    ctx.restore();
    chipS('محمّصة هذا الأسبوع', 150, -440);
    T(HEAD[k], 270, 300, { sz: k === 0 ? 76 : 58, wt: 700, align: 'right' }); if (k === 0) T('الكوب الثاني علينا.', 270, 370, { sz: 44, wt: 500, col: COL.soft, align: 'right' });
    card(-270, 420, 540, 92, 46, COL.soft); T('اطلبه في طريقك', 0, 480, { sz: 36, wt: 700, col: COL.ob });
  }
  function chipS(s, x, y) { const w = tw(s, 28, 600) + 48; card(x - w / 2, y - 28, w, 56, 28, 'rgba(9,9,13,0.75)', '#4A4957', 2); T(s, x, y + 10, { sz: 28, wt: 600 }); }

  const CAPS = [['طلبت من الذكاء الاصطناعي إعلان.', 0.25, 2.45, [3]], ['ووصلك في ثواني.', 2.55, 4.2, [1]], ['بس… يشبه كل الإعلانات.', 4.4, 7.0, [1]],
    ['الأداة سريعة…', 7.15, 10.3, []], ['لكنها تمشي ورا البريف.', 8.6, 10.3, [3], 510],
    ['نفس الأداة…', 14.3, 17.85, []], ['بريف أوضح، ونتيجة مختلفة.', 15.5, 17.85, [3], 510],
    ['الذكاء الاصطناعي يسرّع التنفيذ.', 18.05, 20.6, [3]], ['والاستراتيجية…', 20.75, 23.1, [0]], ['هي اللي توجّهه.', 21.8, 23.1, [2], 510]];

  async function draw(t) {
    // 1. hands on a keyboard; the prompt types itself and is sent
    if (t < 3.0) { const a = 1 - seg(t, 2.4, 2.9); await full('r3_type', t, { zoom: lerp(1.04, 1.14, seg(t, 0, 3)), dim: 0.4, a }); ctx.save(); ctx.globalAlpha = a; vignette(0.6); ctx.restore(); }
    if (t < 7.3) {   // the prompt, then the ad arrives in seconds, then the wall of the same ad
      const up = eio(seg(t, 2.35, 2.75)), py = lerp(1420, 700, up), pa = 1 - seg(t, 4.2, 4.6);
      await at(540, py, lerp(1, 0.8, up), () => promptBar(t, seg(t, 0.4, 1.9), t > 2.15), 0, pa); if (t < 2.7) ripple(540 - 370, 1420, t, 2.15);
      if (t > 2.55 && t < 3.0) { ctx.save(); ctx.translate(540, 1200); ctx.rotate(t * 9); ctx.strokeStyle = COL.soft; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 40, 0, 4.4); ctx.stroke(); ctx.restore(); }
      if (t > 2.95) {
        const pop = back(seg(t, 2.95, 3.35), 1.8), z = lerp(1, 0.2, eio(seg(t, 4.5, 6.6))), cy = lerp(1230, 1150, seg(t, 4.5, 6.6)), lost = seg(t, 5.6, 6.4);
        ctx.save(); ctx.translate(540, cy); ctx.scale(z * pop, z * pop);
        for (let r = -6; r <= 6; r++) for (let c = -3; c <= 3; c++) { if (!r && !c) continue; const x = c * 640, y = r * 820, sx = 540 + x * z, sy = cy + y * z;
          if (sx < -400 || sx > W + 400 || sy < -500 || sy > H + 500) continue; const ap = seg(t, 4.5 + (Math.abs(r) + Math.abs(c)) * 0.12, 4.9 + (Math.abs(r) + Math.abs(c)) * 0.12);
          if (ap > 0) { ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= ap; gad(); ctx.restore(); } }
        gad(1 - lost); ctx.restore();
        if (t < 4.2) { ctx.save(); ctx.globalAlpha = eo(seg(t, 3.0, 3.3)) * (1 - seg(t, 3.9, 4.2)); chipS('في ثوانٍ', 540, 1790); ctx.restore(); }
      }
      if (t > 6.6) { ctx.fillStyle = `rgba(9,9,13,${seg(t, 6.6, 7.3)})`; ctx.fillRect(0, 0, W, H); }
    }
    // 2. the tool follows the brief: a thin line in, a generic ad out
    if (t > 7.05 && t < 14.6) {
      const ip = eo5(seg(t, 7.1, 7.6)), ex = seg(t, 9.9, 10.5), go = ei(seg(t, 14.0, 14.5));
      const bp = [540, lerp(700, 760, ex) - go * 300], s = lerp(0.85, 1, ex);
      if (ex < 1) await at(540, 700 + (1 - ip) * -300, 0.85, () => promptBar(t, 1, false), 0, (1 - ex) * ip);
      if (ex > 0) await at(bp[0], bp[1], s, () => briefCard(t), 0, ex * (1 - go));
      const ty = lerp(1180, 1560, ex) + go * 700, oy = 1600;
      await at(540, ty, lerp(1, 0.75, ex) * ip, () => toolNode(t, t * (ex > 0 ? 1.5 : 6)), 0, 1 - go);
      if (ex < 1) {   // in → tool → out, the output mirrors the input
        const fl = seg(t, 7.7, 9.6); ctx.save(); ctx.globalAlpha *= ip * (1 - ex); ctx.strokeStyle = '#4A4957'; ctx.lineWidth = 5; ctx.setLineDash([14, 12]); ctx.lineDashOffset = -t * 80;
        ctx.beginPath(); ctx.moveTo(540, 780); ctx.lineTo(540, 1040); ctx.moveTo(540, 1320); ctx.lineTo(540, 1480); ctx.stroke(); ctx.restore();
        await at(540, oy + 150 * (1 - eo(fl)), 0.34 * eo(fl), () => gad(), 0, ip * (1 - ex));
        if (fl > 0.5) T('=', 880, 1640, { sz: 110, wt: 300, col: COL.mu, a: eo(seg(t, 8.8, 9.2)) * (1 - ex) });
      }
    }
    // 3. the same tool, a clearer brief: the story ad on the real pour
    if (t > 14.3 && t < 18.3) {
      const ip = back(seg(t, 14.45, 15.0), 1.1), out = ei(seg(t, 17.9, 18.3));
      await at(540, 1180 + (1 - ip) * 1500 - out * 0, lerp(1, 0.42, out), () => story(t, t - 14.45, 0, { prog: seg(t, 14.5, 18) }), 0, 1);
      if (t < 16.0) await at(860, 1640, 0.22, () => gad(), 0, (1 - seg(t, 15.2, 15.9)) * eo(seg(t, 14.5, 14.9)));
      if (t > 15.4 && t < 17.9) { const a = eo(seg(t, 15.4, 15.7)) * (1 - seg(t, 17.5, 17.9)); T('≠', 160, 1660, { sz: 150, wt: 300, col: COL.pi, a }); }
    }
    // 4. AI speeds up the making: variations dealt fast; 5. strategy points them one way
    if (t > 17.9 && t < 23.4) {
      const al = eio(seg(t, 21.0, 21.9)), fade = 1 - seg(t, 22.95, 23.3);
      if (t > 20.75) await at(540, 700 - (1 - eo5(seg(t, 20.75, 21.2))) * 300, 0.7, () => briefCard(t, { all: true, title: 'الاستراتيجية' }), 0, eo(seg(t, 20.75, 21.1)) * fade);
      for (let k = 3; k >= 0; k--) {
        const d0 = 18.0 + k * 0.28, dp = back(seg(t, d0, d0 + 0.45), 1.3), fanX = 540 + (k - 1.5) * 150, fanR = (k - 1.5) * 0.16, rowX = 540 + (1.5 - k) * 250;
        const x = lerp(lerp(540, fanX, dp), rowX, al), y = lerp(lerp(2300, 1260, dp), 1480, al), r = lerp(fanR, 0, al), s = lerp(0.46, 0.36, al);
        await at(x, y, s, () => story(t, 2.0 + k * 0.6 + (t - d0) * 0.5, k), r, fade);
      }
      if (t > 18.3 && t < 20.7) { const p = eo(seg(t, 18.3, 20.2)), a = 1 - seg(t, 20.3, 20.7); ctx.save(); ctx.globalAlpha = a; T('التنفيذ', 960, 1900 - 130, { sz: 34, wt: 600, col: COL.mu, align: 'right' });
        bar(120, 1800, 840, 16, '#2E2D39'); bar(120, 1800, 840 * p, 16, COL.soft); for (let i = 0; i < 6; i++) { const lx = 120 + 840 * p - 40 - i * 60; if (lx > 120) bar(lx - 30, 1760 - (i % 3) * 14, 30 + i * 6, 4, 'rgba(245,243,250,0.35)'); } ctx.restore(); }
      if (t > 21.3) { const p = eio(seg(t, 21.3, 22.0)); ctx.save(); ctx.globalAlpha *= fade; ctx.strokeStyle = COL.pu; ctx.lineWidth = 8; ctx.lineCap = 'round'; const y0 = 700 + 0.7 * 580 + 16, y1 = lerp(y0, 1232, p);
        ctx.beginPath(); ctx.moveTo(540, y0); ctx.lineTo(540, y1); ctx.stroke(); if (p > 0.95) { ctx.beginPath(); ctx.moveTo(515, 1205); ctx.lineTo(540, 1232); ctx.lineTo(565, 1205); ctx.stroke(); } ctx.restore(); }
    }
    // the payoff: the pour, full frame
    if (t > 23.1) { await full('r3_pour', 1.0 + (t - 23.1) * 0.8, { zoom: lerp(1.15, 1.0, eo(seg(t, 23.1, 26.5))), dim: 0.38, a: eo(seg(t, 23.1, 23.4)) }); vignette(0.55); }
    scrim(0, 620, 0.9);
    for (const [s, a, b, hi, y] of CAPS) if (t > a - 0.05 && t < b + 0.4) kline(s, 540, y || 410, t, a, { sz: s.length > 22 ? 62 : s.length > 16 ? 70 : 80, t1: b, hi: hi || [] });
    if (t >= T_TAMM - 0.02) { ctx.fillStyle = `rgba(9,9,13,${0.3 * eo(seg(t, T_TAMM - 0.02, T_TAMM + 0.2))})`; ctx.fillRect(0, 0, W, H); stampTamm(t, T_TAMM, 540, 1000); }
  }

  function score(k) {
    const { osc, noise, stab, pad, kick, hat, clap, bass, whoosh, hit, tick, key, riser, RT } = k, B = 0.48, CHS = ['A', 'F', 'C', 'G'];
    pad(0, 'Am7', 3, 0.03); for (let i = 0; i < PROMPT.length; i++) key(0.4 + (i * 1.5) / PROMPT.length, 0.12);
    osc('sine', 660, 990, 2.15, 0.12, 0.12); whoosh(2.3, 0.4, 0.25); for (let i = 0; i < 4; i++) tick(2.6 + i * 0.08, 2400, 0.04);
    hit(2.95, 0.6, 140); stab(2.95, 'C', 0.05, 0.5);
    for (let i = 0; i < 14; i++) { const t = 4.5 + i * 0.15; osc('square', 523.25, 523.25, t, 0.06, 0.025, 0.002, Math.sin(i) * 0.6, 2500); }   // the same ad, again and again
    pad(4.5, 'E', 2.6, 0.035); whoosh(6.5, 0.7, 0.25, false); osc('sine', 82, 41, 7.1, 1.2, 0.35);
    for (let t = 7.15; t < 10.4; t += B) { kick(t, 0.55); hat(t + B / 2, 0.05); if (Math.round((t - 7.15) / B) % 4 === 0) stab(t, 'A', 0.025, 0.35); }
    for (let i = 0; i < 12; i++) tick(7.7 + i * 0.16, 1700, 0.03, 0.2);
    whoosh(9.9, 0.5, 0.25); BRIEF.forEach(([, , t0], i) => { osc('sine', 392 * Math.pow(1.122, i), 392 * Math.pow(1.122, i), t0, 0.25, 0.08, 0.005, 0, 0, 0.3); noise(t0, 0.03, 'bandpass', 3000, 1, 0.15); kick(t0, 0.5); });
    pad(10.5, 'F', 3.8, 0.03); riser(13.5, 14.45, 0.18);
    hit(14.45, 0.9); const groove = (t0, t1) => { for (let t = t0; t < t1 - 0.01; t += B) { const n = Math.round((t - t0) / B), ch = CHS[Math.floor(n / 4) % 4];
      kick(t, 0.85); hat(t + B / 2, 0.08); hat(t, 0.03); if (n % 2 === 1) clap(t, 0.22); bass(t + B / 2, RT[ch], 0.18, 0.22); if (n % 4 === 0) stab(t, ch, 0.035, 0.45); } };
    groove(14.45, 20.7); noise(14.6, 2.5, 'bandpass', 700, 0.7, 0.05, 1.0);   // the pour
    for (let i = 0; i < 4; i++) { whoosh(17.85 + i * 0.28, 0.25, 0.2); osc('triangle', 784, 784, 18.1 + i * 0.28, 0.12, 0.06); }
    osc('sawtooth', 90, 900, 18.3, 1.9, 0.03, 0.3, 0, 2000);
    pad(20.75, 'C', 2.4, 0.035); for (let t = 20.75; t < 22.6; t += B) { kick(t, 0.55); hat(t + B / 2, 0.05); }
    [21.0, 21.25, 21.5, 21.75].forEach((t, i) => osc('sine', 523.25 * Math.pow(1.06, i), 523.25 * Math.pow(1.06, i), t, 0.3, 0.04, 0.005, (i - 1.5) * 0.3, 0, 0.4));
    whoosh(22.95, 0.4, 0.3); osc('sine', 110, 45, 23.1, 0.7, 0.4); noise(23.1, 1.4, 'bandpass', 700, 0.7, 0.05, 0.6);
    for (let t = 22.9; t < T_TAMM - 0.05; t += B / 4) hat(t, 0.02 + (t - 22.9) * 0.025); riser(23.0, T_TAMM - 0.02, 0.2);
    hit(T_TAMM, 1); stab(T_TAMM, 'A', 0.1, 1.4); stab(T_TAMM + 0.02, 'E', 0.04, 1.8); [220, 261.63, 329.63, 440].forEach((f, i) => osc('triangle', f, f, T_TAMM + 0.05, 2.4, 0.045, 0.02, (i - 1.5) * 0.3, 0, 0.4));
    whoosh(T_WIPE - 0.1, 0.5, 0.45); osc('sine', 90, 36, T_WIPE + 0.35, 0.9, 0.7);
    const TE = T_WIPE + 0.65; pad(TE, 'A', 3.0, 0.04); [440, 523.25, 659.25].forEach((f, i) => osc('sine', f, f, TE + 0.6 + i * 0.12, 1.6, 0.04, 0.01, (i - 1) * 0.3, 0, 0.5));
  }
  return { DUR, T_TAMM, T_WIPE, COVER: 5.6, tag: 'الذكاء الاصطناعي في التسويق', draw, score };
})();
const REEL = R3;
