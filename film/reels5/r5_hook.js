// Reel 5 "The first 3 seconds" (English, ad creative): a 3-second ring counts down; an ad that opens on its logo loses the viewer
// to the scroll (real footage of a thumb scrolling); the scroll stops and three ways to win the opening appear, each shown on a
// mock ad: lead with the result (coffee pour), ask their question (packing by hand), break the pattern (a grid of look-alike
// ads; Tamm runs the 45° line through them). The ring fills; «قول… تم» closes. Stock, hands only: Pexels 39608286, 10374885, 7855140.
const R5 = (() => {
  const T_TAMM = 20.95, T_WIPE = 22.2, DUR = 26.0;
  const AD = { x: 160, y: 820, w: 760, h: 900 }, MH = 620;   // the mock ad card; media band height
  const ring = (cx, cy, r, frac, col, lw, track = '#2E2D39', a0 = -Math.PI / 2) => { ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = lw;
    if (track) { ctx.strokeStyle = track; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke(); }
    if (frac > 0.002) { ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(cx, cy, r, a0, a0 + frac * Math.PI * 2); ctx.stroke(); } ctx.restore(); };
  const bar = (x, y, w, h, c) => card(x, y, w, h, h / 2, c);
  function at(x, y, s, fn, rot = 0, a = 1) { if (s <= 0.001 || a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha *= a; return fn(), ctx.restore(); }
  function logoMark(cx, cy, s, a) {   // a generic placeholder logo (no real brand)
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(cx, cy); ctx.scale(s, s); card(-110, -110, 220, 220, 48, null, '#5A5966', 6);
    T('LOGO', 0, 18, { sz: 52, wt: 700, col: '#7A7886', ls: 6 }); ctx.restore();
  }
  // the mock ad: header, media band (fn draws into it), footer with a CTA
  async function adCard(x, y, o = {}) {
    const { w, h } = AD; card(x, y, w, h, 40, '#17171E', '#2E2D39', 3);
    ctx.fillStyle = '#2E2D39'; ctx.beginPath(); ctx.arc(x + 70, y + 56, 30, 0, 7); ctx.fill(); bar(x + 118, y + 34, 190, 18, '#4A4957');
    T('Sponsored', x + 118, y + 88, { sz: 24, wt: 500, col: COL.mu, align: 'left' });
    ctx.save(); ctx.beginPath(); ctx.rect(x, y + 110, w, MH); ctx.clip(); ctx.fillStyle = '#22212B'; ctx.fillRect(x, y + 110, w, MH);
    if (o.media) await o.media(x, y + 110, w, MH); ctx.restore();
    bar(x + 40, y + 110 + MH + 44, 380, 18, '#3A3946'); bar(x + 40, y + 110 + MH + 82, 260, 16, '#2E2D39');
    const cta = o.cta || 'Learn more', cw = tw(cta, 30, 700) + 60; card(x + w - 40 - cw, y + 110 + MH + 34, cw, 70, 35, o.ctaFill || '#2E2D39');
    T(cta, x + w - 40 - cw / 2, y + 110 + MH + 80, { sz: 30, wt: 700, col: o.ctaFill ? COL.ob : '#C9C6D2' });
  }
  // a hook written on the ad's first frame
  function hook(x, y, t, t0, lines) { const g = ctx.createLinearGradient(0, y + MH - 300, 0, y + MH); g.addColorStop(0, 'rgba(9,9,13,0)'); g.addColorStop(1, 'rgba(9,9,13,0.85)');
    ctx.fillStyle = g; ctx.fillRect(x, y + MH - 300, AD.w, 300); lines.forEach((l, i) => kline(l.s, x + 44, y + MH - 120 + i * 74, t, t0 + i * 0.16, { sz: 64, align: 'left', hi: l.hi || [] })); }
  function stopBadge(x, y, t, t0) {   // the ring on the ad's corner: full, checked, the scroll stopped
    const p = back(seg(t, t0, t0 + 0.35), 2); if (p <= 0) return; at(x, y, p, () => { ctx.fillStyle = 'rgba(9,9,13,0.85)'; ctx.beginPath(); ctx.arc(0, 0, 66, 0, 7); ctx.fill();
      ring(0, 0, 52, eo(seg(t, t0 + 0.1, t0 + 0.45)), COL.pi, 9); check(0, 2, 40, seg(t, t0 + 0.35, t0 + 0.6), COL.soft, 8); });
  }
  // a grey feed card that flies past while people scroll
  function ghost(cx, cy, logo) { card(cx - 300, cy - 380, 600, 760, 34, 'rgba(23,23,30,0.92)', '#2E2D39', 3); ctx.fillStyle = '#2E2D39'; ctx.beginPath(); ctx.arc(cx - 240, cy - 330, 24, 0, 7); ctx.fill();
    bar(cx - 200, cy - 342, 150, 16, '#3A3946'); ctx.fillStyle = '#22212B'; ctx.fillRect(cx - 300, cy - 280, 600, 470); if (logo) logoMark(cx, cy - 45, 0.8, 1);
    bar(cx - 260, cy + 230, 320, 16, '#3A3946'); bar(cx - 260, cy + 266, 220, 14, '#2E2D39'); }
  // three ways: chips
  const CHIPS = [['Result', 'check'], ['Question', 'q'], ['Pattern break', 'blade']];
  const chipRect = (i) => ({ x: 220, y: 980 + i * 150, w: 640, h: 120 });
  function chip(i, a) { const r = chipRect(i), cy = r.y + r.h / 2; ctx.save(); ctx.globalAlpha *= a; card(r.x, r.y, r.w, r.h, 60, 'rgba(23,23,30,0.94)', '#3A3946', 3);
    ctx.strokeStyle = COL.soft; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(r.x + 70, cy, 34, 0, 7); ctx.stroke();
    if (CHIPS[i][1] === 'check') check(r.x + 70, cy + 2, 32, 1, COL.soft, 6);
    if (CHIPS[i][1] === 'q') T('?', r.x + 70, cy + 17, { sz: 46, wt: 700 });
    if (CHIPS[i][1] === 'blade') { ctx.strokeStyle = COL.pu; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(r.x + 56, cy + 14); ctx.lineTo(r.x + 84, cy - 14); ctx.stroke(); }
    T(CHIPS[i][0], r.x + 130, cy + 16, { sz: 46, wt: 700, align: 'left' }); ctx.restore(); }
  // break the pattern: a 3×3 grid of look-alike ads, Tamm runs the "/" diagonal through it
  const GC = [540, 1200], STEP = 276, D = [Math.SQRT1_2, -Math.SQRT1_2], N = [Math.SQRT1_2, Math.SQRT1_2], RUN = [15.15, 16.15], SPAN = 1250;
  const TILES = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const dx = (c - 1) * STEP, dy = (r - 1) * STEP, i = r * 3 + c;
    const u = (dx * D[0] + dy * D[1]), d = dx * N[0] + dy * N[1], side = Math.abs(d) > 1 ? Math.sign(d) : (c === 1 ? 1 : -1);
    TILES.push({ i, x: GC[0] + dx, y: GC[1] + dy, th: RUN[0] + ((u + SPAN) / (2 * SPAN)) * (RUN[1] - RUN[0]) - 0.04, side, spd: 1100 + 500 * rnd(i + 3), spin: (1.5 + 2.5 * rnd(i + 9)) * side }); }
  function tile() { card(-125, -125, 250, 250, 26, '#17171E', '#2E2D39', 3); card(-40, -88, 80, 80, 18, null, '#4A4957', 5); bar(-85, 22, 170, 18, '#3A3946'); bar(-62, 58, 124, 14, '#2E2D39'); }
  function pattern(t) {
    TILES.forEach((k) => { const ip = eo5(seg(t, 14.55 + k.i * 0.035, 14.95 + k.i * 0.035)); if (ip <= 0) return; const tau = t - k.th;
      if (tau <= 0) return at(k.x, k.y - (1 - ip) * 260, 1, tile, 0, ip);
      const vx = N[0] * k.side * k.spd + D[0] * 520, vy = N[1] * k.side * k.spd + D[1] * 520, x = k.x + vx * tau, y = k.y + vy * tau + 0.5 * 2800 * tau * tau;
      at(x, y, 1 - 0.15 * clamp(tau), tile, k.spin * tau, 1 - seg(tau, 0.5, 0.9)); });
    const s = lerp(-SPAN, SPAN, seg(t, RUN[0], RUN[1])), tail = lerp(-SPAN, SPAN, eio(seg(t, 16.25, 16.85)));
    if (t > RUN[0] && s > tail) { ctx.save(); ctx.strokeStyle = COL.pu; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.beginPath();
      ctx.moveTo(GC[0] + D[0] * tail, GC[1] + D[1] * tail); ctx.lineTo(GC[0] + D[0] * (s - 160), GC[1] + D[1] * (s - 160)); ctx.stroke(); ctx.restore(); }
    if (t > RUN[0] && t < RUN[1] + 0.1) { const im = IMG['tamm_letsgo.png'], sc = 0.85, w = im.width * sc, h = im.height * sc, bob = Math.sin((t - RUN[0]) * 26) * 10;
      at(GC[0] + D[0] * s, GC[1] + D[1] * s + bob, 1, () => ctx.drawImage(im, -w / 2, -h / 2, w, h), -0.12); }
  }

  const CAPS = [['Your ad has', 0.35, 2.6, [], 370], ['three seconds.', 0.5, 2.6, [0, 1], 460],
    ['If it opens on your logo…', 2.75, 5.95, [4], 410], ['people keep scrolling.', 4.7, 5.95, [2], 510],
    ['Three ways to', 6.75, 8.95, [0], 370], ['stop the scroll:', 6.9, 8.95, [0], 460],
    ['Lead with the result.', 9.3, 11.75, [3], 410], ['Ask their question.', 12.0, 14.45, [2], 410], ['Break the pattern.', 14.7, 17.25, [2], 410],
    ['Win the first', 17.7, 20.5, [], 370], ['three seconds.', 17.85, 20.5, [0, 1], 460]];

  async function draw(t) {
    // C (under everything): people keep scrolling, a real thumb; it stops on "stop" and the colour drains
    if (t > 4.75 && t < 9.3) { await full('r5_desk', t - 4.75 + 0.5, { hold: 3.3, a: eo(seg(t, 4.75, 5.0)) * (1 - seg(t, 9.0, 9.3)), dim: lerp(0.45, 0.72, seg(t, 6.6, 7.4)), zoom: 1.08,
      filter: t > 7.55 ? `grayscale(${seg(t, 7.55, 7.9)})` : 'none' }); vignette(0.55); }
    // A: the 3-second ring counts down, then shrinks to a badge in the corner and starts again over the ad
    if (t < 6.6) {
      const k = eio(seg(t, 2.5, 2.9)), cx = lerp(540, 860, k), cy = lerp(1120, 860, k), r = lerp(300, 46, k), lw = lerp(18, 8, k);
      const frac = t < 2.55 ? 1 - seg(t, 0.35, 2.55) : t < 2.9 ? eo(seg(t, 2.6, 2.9)) : 1 - seg(t, 2.9, 5.9);
      const a = eo(seg(t, 0.05, 0.35)) * (1 - seg(t, 6.2, 6.5)), drawRing = () => { ctx.save(); ctx.globalAlpha *= a;
        if (k > 0.5) { ctx.fillStyle = 'rgba(9,9,13,0.85)'; ctx.beginPath(); ctx.arc(cx, cy, r + 16, 0, 7); ctx.fill(); }
        ring(cx, cy, r, frac, t > 5.9 ? '#4A4957' : COL.soft, lw);
        if (k > 0.5) T(String(Math.ceil(frac * 3 - 0.001)) + 's', cx, cy + 13, { sz: 36, wt: 700, col: frac > 0 ? COL.soft : COL.mu }); ctx.restore(); };
      if (t < 2.9) { drawRing();
        for (let i = 0; i < 3; i++) { const ti = 0.35 + i * 0.733, p = back(seg(t, ti, ti + 0.3), 2), q = seg(t, ti + 0.62, ti + 0.8);
          if (p > 0 && q < 1) at(540, 1120 + q * -90, p, () => T(String(3 - i), 0, 135, { sz: 380, wt: 700 }), 0, 1 - q); }
      }
      // B: an ad that opens on its logo
      if (t > 2.65 && t < 5.2) { const y = AD.y + (1 - eo5(seg(t, 2.7, 3.15))) * 1200 - ei(seg(t, 4.75, 5.1)) * 2700;
        await adCard(AD.x, y, { media: (x, my, w, h) => { logoMark(x + w / 2, my + h / 2, lerp(0.85, 1, eo(seg(t, 3.1, 4.4))), eo(seg(t, 3.1, 4.3)));
          ctx.fillStyle = '#3A3946'; ctx.fillRect(x, my + h - 8, w, 8); ctx.fillStyle = COL.mu; ctx.fillRect(x, my + h - 8, w * seg(t, 2.9, 14), 8); } }); }
      // the feed flies past
      for (let i = 0; i < 4; i++) { const t0 = 4.85 + i * 0.3, p = seg(t, t0, t0 + 0.55); if (p > 0 && p < 1) ghost(540, lerp(2000, -820, p), i === 1); }
      if (t > 2.9) drawRing();
    }
    // D: three ways to stop the scroll
    if (t > 7.5 && t < 9.5) {
      for (let i = 0; i < 3; i++) { const p = back(seg(t, 7.6 + i * 0.25, 7.95 + i * 0.25), 1.6), out = i > 0 ? seg(t, 9.0, 9.3) : 0;
        if (p > 0 && i > 0) at(0, (1 - p) * 220 + out * 260, 1, () => chip(i, clamp(p * 1.5) * (1 - out)));
        if (p > 0 && i === 0 && t < 9.1) at(0, (1 - p) * 220, 1, () => chip(0, clamp(p * 1.5))); } }
    // E: lead with the result: the first chip opens into an ad whose first frame says the outcome
    const swapE = eio(seg(t, 11.85, 12.2)), swapF = eio(seg(t, 14.45, 14.8));
    if (t > 9.0 && t < 12.25) { const k = eio(seg(t, 9.05, 9.5)), c0 = chipRect(0);
      if (k < 1) { ctx.save(); card(lerp(c0.x, AD.x, k), lerp(c0.y, AD.y, k), lerp(c0.w, AD.w, k), lerp(c0.h, AD.h, k), lerp(60, 40, k), '#17171E', '#3A3946', 3); ctx.restore(); }
      if (k > 0.6) { const x = AD.x - swapE * 1150; ctx.save(); ctx.globalAlpha = seg(k, 0.6, 1);
        await adCard(x, AD.y, { cta: 'Shop now', ctaFill: COL.soft, media: async (mx, my, w, h) => { await clip('r5_pour', (t - 9.0) * 0.95 + 0.3, mx, my, w, h, { zoom: 1.05 });
          hook(mx, my, t, 9.55, [{ s: 'Café-quality coffee.' }, { s: 'At home.' }]); } });
        stopBadge(x + AD.w - 60, AD.y + 60, t, 9.75); ctx.restore(); } }
    // F: ask their question
    if (t > 11.85 && t < 14.85) { const x = AD.x + (1 - swapE) * 1150 - swapF * 1150;
      await adCard(x, AD.y, { media: async (mx, my, w, h) => { await clip('r5_pack', t - 11.85 + 0.4, mx, my, w, h, { zoom: 1.1, fx: 0.45 });
        hook(mx, my, t, 12.3, [{ s: 'Packing every order' }, { s: 'by hand?', hi: [1] }]); } });
      stopBadge(x + AD.w - 60, AD.y + 60, t, 12.55); }
    // G: break the pattern
    if (t > 14.5 && t < 17.4) pattern(t);
    // H: win the first three seconds: the ring fills in three beats, then opens onto the thumb that stopped
    if (t > 17.35) { const ap = back(seg(t, 17.4, 17.8), 1.4), iris = eio(seg(t, 19.75, 20.5)), RC = [540, 1150];
      if (t > 19.75) { const rad = lerp(280, 1300, iris); ctx.save(); ctx.beginPath(); ctx.arc(RC[0], RC[1], rad, 0, 7); ctx.clip();
        await full('r5_desk', 2.2 + (t - 19.75) * 0.5, { hold: 3.0, dim: 0.35, zoom: lerp(1.25, 1.05, iris) }); ctx.restore(); if (iris > 0.5) vignette(0.5); }
      const ra = 1 - seg(t, 20.0, 20.4);
      if (ra > 0) at(RC[0], RC[1], ap, () => { const lit = [18.2, 18.52, 18.8].map((x) => eo(seg(t, x, x + 0.25)));
        for (let i = 0; i < 3; i++) { const a0 = -Math.PI / 2 + i * (Math.PI * 2 / 3) + 0.09; ring(0, 0, 300, 0.333 - 0.06, '#2E2D39', 22, null, a0); if (lit[i] > 0) ring(0, 0, 300, (0.333 - 0.06) * lit[i], COL.pu, 22, null, a0); }
        const n = t < 18.2 ? 0 : t < 18.52 ? 1 : t < 18.8 ? 2 : 3; if (n > 0) { const pp = back(seg(t, [18.2, 18.52, 18.8][n - 1], [18.2, 18.52, 18.8][n - 1] + 0.25), 2); at(0, 0, pp, () => T(String(n), 0, 125, { sz: 340, wt: 700 })); }
      }, 0, ra);
    }
    scrim(0, 700, 0.9);
    for (const [s, a, b, hi, y] of CAPS) if (t > a - 0.05 && t < b + 0.4) { const base = y === 510 ? 62 : 80; kline(s, 540, y, t, a, { sz: Math.min(base, (base * 940) / tw(s, base)), t1: b, hi, col: y === 510 ? '#C9C6D2' : COL.soft }); }
    if (t >= T_TAMM - 0.02) { ctx.fillStyle = `rgba(9,9,13,${0.3 * eo(seg(t, T_TAMM - 0.02, T_TAMM + 0.2))})`; ctx.fillRect(0, 0, W, H); stampTamm(t, T_TAMM, 540, 1000); }
  }

  function score(k) {
    const { osc, noise, stab, pad, kick, hat, clap, bass, whoosh, hit, tick, riser, RT } = k, B = 0.48, CHS = ['A', 'F', 'C', 'G'];
    [0.35, 1.083, 1.817].forEach((t, i) => { osc('sine', 880 + i * 220, 880 + i * 220, t, 0.18, 0.09); kick(t, 0.5); });   // 3, 2, 1
    for (let t = 0.35; t < 2.55; t += 0.183) tick(t, 1800, 0.035);
    hit(2.55, 0.45, 80); whoosh(2.5, 0.4, 0.25);
    pad(2.8, 'D', 2.2, 0.03, 0.5); for (let t = 2.9; t < 5.9; t += 1) tick(t, 1400, 0.05);   // the logo ad: slow, flat
    [4.75, 5.0, 5.15, 5.45, 5.75, 6.05].forEach((t, i) => whoosh(t, 0.28, 0.2 + i * 0.02, i % 2 === 0));   // the scroll
    osc('sine', 300, 90, 5.9, 0.5, 0.12);   // the ring runs out
    osc('sawtooth', 520, 60, 7.5, 0.45, 0.1, 0.005, 0, 1500); noise(7.5, 0.3, 'lowpass', 900, 0.7, 0.25); kick(7.55, 0.9);   // the scroll stops
    [7.6, 7.85, 8.1].forEach((t, i) => { osc('triangle', 523.25 * Math.pow(1.122, i), 523.25 * Math.pow(1.122, i), t, 0.25, 0.07); tick(t, 2400, 0.05); });
    const groove = (t0, t1) => { for (let t = t0; t < t1 - 0.01; t += B) { const n = Math.round((t - t0) / B), ch = CHS[Math.floor(n / 4) % 4];
      kick(t, 0.8); hat(t + B / 2, 0.07); if (n % 2 === 1) clap(t, 0.2); bass(t + B / 2, RT[ch], 0.18, 0.2); if (n % 4 === 0) stab(t, ch, 0.03, 0.4); } };
    groove(9.05, 17.3);
    whoosh(8.95, 0.4, 0.3); [9.75, 12.55].forEach((t) => [659.25, 783.99, 987.77].forEach((f, i) => osc('sine', f, f, t + 0.1 + i * 0.06, 0.3, 0.04, 0.005, (i - 1) * 0.3)));
    whoosh(11.8, 0.45, 0.3); whoosh(14.4, 0.45, 0.3);
    for (let i = 0; i < 9; i++) tick(14.55 + i * 0.035, 1200 + i * 80, 0.04);   // tiles land
    noise(15.1, 1.1, 'bandpass', 700, 0.8, 0.3, 0.9, 0, 5000); osc('sawtooth', 110, 220, 15.15, 1.0, 0.04, 0.8, 0, 900);   // Tamm runs
    TILES.forEach((tl) => { noise(tl.th, 0.06, 'bandpass', 1800 + rnd(tl.i) * 1500, 1.2, 0.22, 0.001, tl.side * 0.5); osc('sine', 300, 120, tl.th, 0.12, 0.08); });
    hit(16.2, 0.5, 100); osc('sine', 120, 50, 17.25, 0.5, 0.2);
    pad(17.4, 'A', 3.4, 0.035);
    [18.2, 18.52, 18.8].forEach((t, i) => { stab(t, ['A', 'C', 'G'][i], 0.05, 0.5); kick(t, 0.6); });
    for (let t = 19.0; t < T_TAMM - 0.05; t += B / 4) hat(t, 0.02 + (t - 19.0) * 0.03); riser(19.3, T_TAMM - 0.02, 0.2); whoosh(19.7, 0.6, 0.3);
    hit(T_TAMM, 1); stab(T_TAMM, 'A', 0.1, 1.4); stab(T_TAMM + 0.02, 'E', 0.04, 1.8); [110, 164.81, 220, 329.63].forEach((f, i) => osc('triangle', f, f, T_TAMM + 0.05, 2.4, 0.045, 0.02, (i - 1.5) * 0.3, 0, 0.4));
    whoosh(T_WIPE - 0.1, 0.5, 0.45); osc('sine', 90, 36, T_WIPE + 0.35, 0.9, 0.7);
    const TE = T_WIPE + 0.65; pad(TE, 'A', 3.0, 0.04); [440, 523.25, 659.25].forEach((f, i) => osc('sine', f, f, TE + 0.6 + i * 0.12, 1.6, 0.04, 0.01, (i - 1) * 0.3, 0, 0.5));
  }
  return { DUR, T_TAMM, T_WIPE, COVER: 15.75, tag: 'Ad creative', images: ['tamm_letsgo.png'], draw, score };
})();
const REEL = R5;
