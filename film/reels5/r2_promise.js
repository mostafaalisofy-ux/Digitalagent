// Reel 2 «الوعد» (ads → landing pages): three ads make a promise (free shipping, one product, a look). Each tap lands on a page
// that breaks it: the «شحن مجاني» chip finds no place and falls, the product is lost in a home-page grid, the page looks nothing like
// the ad. The blade cuts; every promise finds its place; one line runs from the ad to payment; a real parcel opens on «تم».
// Mix: stock (hands only: Pexels 10374888 scrolling, 27938665 the mug as the product, 4799936 the parcel) + motion UI + kinetic type.
const R2 = (() => {
  const T_TAMM = 23.5, T_WIPE = 24.75, DUR = 28.6;
  const RD = [{ a: 0.5, tap: 2.45, out: 5.45 }, { a: 5.55, tap: 6.95, out: 10.45 }, { a: 10.55, tap: 12.3, out: 15.15 }];
  const AD0 = [540, 1180, 0.95], ADM = [860, 640, 0.3], PG = [470, 1250, 1.0], S3 = 0.33;
  const L2S = (P, lx, ly) => [P[0] + lx * P[2], P[1] + ly * P[2]];
  async function place(P, fn, o = {}) { ctx.save(); ctx.translate(P[0], P[1]); if (o.rot) ctx.rotate(o.rot); ctx.scale(P[2], P[2]); ctx.globalAlpha *= o.a ?? 1; await fn(); ctx.restore(); }
  const bar = (x, y, w, h, c) => card(x, y, w, h, h / 2, c);
  function chip(s, x, y, sc = 1, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(sc, sc); ctx.globalAlpha *= o.a ?? 1;
    const w = tw(s, 34, 700) + 60; card(-w / 2, -33, w, 66, 33, o.fill || COL.pu); T(s, 0, 12, { sz: 34, wt: 700, col: o.col || COL.soft }); ctx.restore();
  }
  const mug = (x, y, w, h, r = 24, o = {}) => clip('r2_mug', 0, x, y, w, h, { r, zoom: 1.25 * (o.z || 1), fx: 0, fy: 0.49, ...o });
  async function mugDot(x, y, sc, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(sc, sc); await mug(-62, -62, 124, 124, 62, { z: 1.6, fx: 0.08 }); ctx.strokeStyle = COL.soft; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, 62, 0, 7); ctx.stroke(); ctx.restore(); }

  // ---------- the ad (local 640 × 900, origin at the centre); k: 0 free shipping, 1 the product, 2 the look ----------
  async function adCard(k, o = {}) {
    card(-320, -450, 640, 900, 44, '#17171E', '#2E2D39', 3);
    ctx.fillStyle = '#2E2D39'; ctx.beginPath(); ctx.arc(262, -392, 30, 0, 7); ctx.fill(); card(40, -412, 180, 18, 9, '#3A3946');
    T('إعلان ممول', 220, -356, { sz: 24, wt: 500, col: COL.mu, align: 'right' });
    await mug(-290, -330, 580, 440, 24, k === 2 ? { dim: 0.2, z: 1.15 } : {});
    if (k === 0) { if (!o.noChip) chip('شحن مجاني', 150, -268); T('كوب سيراميك مصنوع يدوياً', 290, 190, { sz: 36, wt: 700, align: 'right' }); bar(130, 222, 160, 22, '#3A3946'); }
    if (k === 1) { T('كوب السيراميك الأزرق', 290, 196, { sz: 44, wt: 700, align: 'right' }); T('قطعة واحدة… مصنوعة يدوياً', 290, 248, { sz: 28, wt: 500, col: COL.mu, align: 'right' }); }
    if (k === 2) { T('أناقة بسيطة.', 0, 222, { sz: 66, wt: 300 }); ctx.fillStyle = COL.pu; ctx.fillRect(-40, 248, 80, 4); }
    card(-290, 300, 580, 100, 50, COL.soft); T('اطلب الآن', 0, 364, { sz: 40, wt: 700, col: COL.ob });
  }
  // ---------- the pages (same local frame) ----------
  async function pageA(fixed, fx = 1) {   // checkout: the free shipping is gone
    card(-320, -450, 640, 900, 44, '#17171E', '#2E2D39', 3); T('ملخص الطلب', 280, -360, { sz: 44, align: 'right' });
    await mug(160, -300, 120, 120, 18, { z: 1.5, fx: 0.08 }); T('كوب سيراميك', 130, -248, { sz: 32, wt: 600, align: 'right' }); bar(-30, -222, 160, 20, '#3A3946');
    ctx.fillStyle = '#2E2D39'; ctx.fillRect(-280, -140, 560, 3);
    T('المنتج', 280, -70, { sz: 32, wt: 500, col: COL.mu, align: 'right' }); bar(-280, -94, 150, 26, COL.soft);
    T('الشحن', 280, 30, { sz: 32, wt: 500, col: COL.mu, align: 'right' });
    if (fixed) { chip('شحن مجاني', -150, 18, 0.85); check(40, 18, 34, fx, COL.pi, 7); } else T('+ رسوم شحن', -280, 30, { sz: 34, wt: 700, col: COL.soft, align: 'left', dir: 'rtl' });
    ctx.fillStyle = '#2E2D39'; ctx.fillRect(-280, 110, 560, 3);
    T('المجموع', 280, 190, { sz: 40, wt: 700, align: 'right' }); bar(-280, 162, fixed ? 150 : 230, 34, COL.soft);
    card(-290, 300, 580, 100, 50, fixed ? COL.soft : '#2E2D39'); T('الدفع', 0, 364, { sz: 40, wt: 700, col: fixed ? COL.ob : COL.mu });
  }
  const TILE = [0, 1, 2, 0, 2, 1, 1, 0, 2, 2, 0, 1, 0, 1, 2, 1, 2, 0];
  async function pageB(fixed, scroll = 0) {   // home page: the product is one tile among many; fixed: its own page
    card(-320, -450, 640, 900, 44, '#17171E', '#2E2D39', 3);
    if (fixed) { await mug(-290, -400, 580, 500, 24); T('كوب السيراميك الأزرق', 280, 180, { sz: 44, wt: 700, align: 'right' }); bar(130, 214, 150, 22, '#3A3946');
      card(-290, 300, 580, 100, 50, COL.soft); T('أضف للسلة', 0, 364, { sz: 40, wt: 700, col: COL.ob }); return; }
    T('الرئيسية', 280, -370, { sz: 40, align: 'right' }); card(-280, -330, 560, 64, 32, '#22212B'); T('ابحث…', 230, -288, { sz: 26, wt: 500, col: '#5A5966', align: 'right' });
    ctx.save(); rr(-300, -240, 600, 670, 20); ctx.clip();
    for (let i = 0; i < 18; i++) { const c = i % 3, r = Math.floor(i / 3), x = 200 - c * 200, y = -220 + r * 230 - scroll;
      card(x - 85, y, 170, 205, 18, '#22212B'); ctx.fillStyle = '#2E2D39'; const s = TILE[i];
      if (s === 0) { ctx.beginPath(); ctx.arc(x, y + 80, 44, 0, 7); ctx.fill(); } else if (s === 1) card(x - 44, y + 36, 88, 88, 10, '#2E2D39'); else { ctx.beginPath(); ctx.moveTo(x, y + 30); ctx.lineTo(x + 50, y + 125); ctx.lineTo(x - 50, y + 125); ctx.closePath(); ctx.fill(); }
      bar(x - 60, y + 152, 120, 14, '#3A3946'); bar(x - 30, y + 176, 60, 12, '#2E2D39'); }
    ctx.restore();
  }
  async function pageC(fixed, tt = 0) {   // a page that looks like another brand; fixed: the ad's look carried through
    if (fixed) { card(-320, -450, 640, 900, 44, '#17171E', '#2E2D39', 3); await mug(-290, -400, 580, 520, 24, { dim: 0.2, z: 1.15 });
      T('أناقة بسيطة.', 0, 222, { sz: 66, wt: 300 }); ctx.fillStyle = COL.pu; ctx.fillRect(-40, 248, 80, 4); card(-290, 300, 580, 100, 50, COL.soft); T('اطلب الآن', 0, 364, { sz: 40, wt: 700, col: COL.ob }); return; }
    const j = (k) => Math.sin(tt * 23 + k * 2.1) * 5;
    card(-320, -450, 640, 900, 10, '#D9D6E0'); ctx.save(); rr(-320, -450, 640, 900, 10); ctx.clip();
    ctx.save(); ctx.translate(j(1), -360 + j(2)); ctx.rotate(-0.05); card(-340, -60, 680, 120, 0, '#4A4957'); T('عروض عروض عروض', 0, 20, { sz: 54, wt: 700, col: '#F5F3FA' }); ctx.restore();
    ctx.save(); ctx.translate(120 + j(3), -120 + j(4)); ctx.rotate(0.09); await mug(-130, -110, 260, 220, 0); ctx.restore();
    T('كوب!!', -170 + j(5), -140, { sz: 70, wt: 700, col: '#17171E' }); T('خصم', -150 + j(6), -40, { sz: 46, wt: 300, col: '#6A6976' });
    for (let r = 0; r < 4; r++) bar(-280 + r * 30 + j(r + 7), 70 + r * 52, 420 - r * 70, 22, r % 2 ? '#96939F' : '#5A5966');
    ctx.save(); ctx.translate(j(12), 330); ctx.rotate(0.03); card(-250, -50, 360, 96, 8, '#17171E'); T('اشتري', -70, 16, { sz: 40, wt: 700, col: '#F5F3FA' }); ctx.restore();
    ctx.restore();
  }

  // ---------- captions (follow the narration; cues in reels.json) ----------
  const CAPS = [['الإعلان وعد: شحن مجاني.', 0.3, 3.0, [2, 3]], ['والصفحة… نسيت.', 3.3, 5.4, [1]], ['وعد بمنتج واحد.', 5.7, 7.2, [1, 2]],
    ['وأرسله للصفحة الرئيسية…', 7.3, 10.45], ['يدوّر بنفسه.', 9.05, 10.45, [0], 510], ['وعد بشكل أنيق.', 10.7, 12.4, [1, 2]], ['وفتح صفحة… شكلها غريب.', 12.6, 15.1, [3]],
    ['العميل ضغط عشان وعد.', 15.4, 17.2, [3]], ['خلّيه يلاقيه.', 17.45, 18.6, [1]], ['نفس الوعد…', 18.75, 21.9, [], 380], ['من الإعلان حتى الدفع.', 19.55, 21.9, [3, 4], 480]];

  async function round(i, t) {
    const R = RD[i]; if (t < R.a || t > R.out) return;
    const ox = -1300 * ei(seg(t, R.out - 0.35, R.out)), m = eio(seg(t, R.tap + 0.2, R.tap + 0.7)), inY = (1 - back(seg(t, R.a, R.a + 0.6), 1.2)) * 1400;
    const AP = [lerp(AD0[0], ADM[0], m) + ox, lerp(AD0[1], ADM[1], m) + inY, lerp(AD0[2], ADM[2], m)];
    const pp = back(seg(t, R.tap + 0.35, R.tap + 0.9), 1.2), PP = [PG[0] + ox, PG[1] + (1 - pp) * 1500, PG[2]];
    if (pp > 0) await place(PP, () => (i === 0 ? pageA(false) : i === 1 ? pageB(false, 640 * eio(seg(t, 7.9, 9.7)) - 60 * Math.sin(Math.PI * seg(t, 9.0, 9.9))) : pageC(false, t)));
    await place(AP, () => adCard(i, { noChip: i === 0 && t > 3.45 }));
    if (t < R.tap + 0.5) { const [x, y] = L2S(AP, 0, 350); ripple(x, y, t, R.tap); }
    if (pp > 0 && m >= 1) {   // the thread from the ad to the page: it snaps
      const [ax, ay] = L2S(AP, -120, 450), [bx, by] = L2S(PP, 200, -450), br = seg(t, R.tap + 1.6, R.tap + 1.9);
      ctx.save(); ctx.strokeStyle = rgba(COL.pu, 0.9); ctx.lineWidth = 5; ctx.setLineDash([16, 12]); const mx = (ax + bx) / 2, my = (ay + by) / 2;
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(lerp(ax, mx, 1 - 0.25 * br), lerp(ay, my, 1 - 0.25 * br) + br * 40); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(lerp(bx, mx, 1 - 0.25 * br), lerp(by, my, 1 - 0.25 * br) + br * 60); ctx.stroke(); ctx.restore();
    }
    if (i === 0 && t > 3.45) {   // the chip leaves the ad, looks for its row, finds a fee there, falls
      const [sx, sy] = L2S([ADM[0], ADM[1], ADM[2]], 150, -268), [ex, ey] = L2S(PG, -150, 18), u = eio(seg(t, 3.45, 4.15));
      const sh = t > 4.15 && t < 4.6 ? Math.sin(t * 70) * 14 * (1 - seg(t, 4.15, 4.6)) : 0, f = seg(t, 4.6, 5.4);
      chip('شحن مجاني', lerp(sx, ex, u) + sh + ox - f * 120, lerp(sy, ey, u) - Math.sin(Math.PI * u) * 160 + 1700 * f * f, lerp(ADM[2], 0.85 * PG[2], u), { rot: f * 1.6, fill: f > 0 ? mix(COL.pu, '#3A3946', clamp(f * 3)) : COL.pu });
    }
    if (i === 1 && t > 7.5) {   // the product goes in with the visitor and wanders the grid
      const u = eio(seg(t, 7.5, 8.15)), [sx, sy] = L2S(ADM, 0, -110), K = [[8.15, 670, 1110], [8.6, 270, 1340], [9.0, 470, 1570], [9.4, 670, 1340], [9.8, 470, 1200]];
      let x = lerp(sx, 670, u), y = lerp(sy, 1110, u) - Math.sin(Math.PI * u) * 120;
      if (t > 8.15) for (let k = 0; k < K.length - 1; k++) if (t >= K[k][0]) { const v = eio(seg(t, K[k][0], K[k + 1][0])); x = lerp(K[k][1], K[k + 1][1], v); y = lerp(K[k][2], K[k + 1][2], v); }
      const fa = 1 - seg(t, 9.95, 10.35); await mugDot(x + ox, y, lerp(0.7, 0.9, u) * (1 - 0.4 * seg(t, 9.95, 10.35)), fa);
      if (t > 9.5) T('؟', x + ox + 80, y - 50, { sz: 90, wt: 700, col: COL.pi, a: eo(seg(t, 9.5, 9.7)) * fa });
    }
    if (i === 2 && t > 13.1) { const a = back(seg(t, 13.1, 13.5), 2) * (1 - seg(t, R.out - 0.4, R.out)); ctx.save(); ctx.translate(900 + ox, 1010); ctx.scale(a, a); T('≠', 0, 50, { sz: 190, wt: 300, col: COL.pi }); ctx.restore(); }
  }

  async function draw(t) {
    // the feed: a thumb scrolls; the first ad arrives
    if (t < 3.3) { const a = 1 - seg(t, 2.6, 3.25); await full('r2_scroll', t, { zoom: lerp(1.05, 1.15, seg(t, 0, 3.2)), dim: 0.32, a }); ctx.save(); ctx.globalAlpha = a; vignette(0.6); ctx.restore(); }
    for (let i = 0; i < 3; i++) await round(i, t);
    // every click was a promise: three ads, three broken threads
    if (t > 15.15 && t < 20.85) {
      const out = ei(seg(t, 18.55, 18.85)), xs = [880, 540, 200];
      for (let k = 0; k < 3; k++) {
        const a0 = 15.25 + k * 0.12, ip = back(seg(t, a0, a0 + 0.5), 1.3), AP = [xs[k], 940 + (1 - ip) * 1200 - out * 1600, S3];
        if (t < 18.85) { await place(AP, () => adCard(k)); ripple(xs[k], AP[1] + 350 * S3, t, 15.6 + k * 0.25); }
        const fixd = t > 17.45 + k * 0.25 + 0.15, PP = [xs[k], 1540 + (1 - ip) * 1200 - out * 1600, S3];
        if (t < 18.85) {
          ctx.save(); ctx.strokeStyle = rgba(COL.pu, 0.9); ctx.lineWidth = 5; if (!fixd) ctx.setLineDash([14, 10]);
          const y0 = AP[1] + 450 * S3 + 6, y1 = PP[1] - 450 * S3 - 6, gap = fixd ? 0 : 60 * seg(t, 16.0 + k * 0.2, 16.3 + k * 0.2);
          ctx.beginPath(); ctx.moveTo(xs[k], y0); ctx.lineTo(xs[k], (y0 + y1) / 2 - gap); ctx.moveTo(xs[k], (y0 + y1) / 2 + gap); ctx.lineTo(xs[k], y1); ctx.stroke(); ctx.restore();
          if (fixd) { const fp = back(seg(t, 17.6 + k * 0.25, 18.0 + k * 0.25), 1.6); await place([PP[0], PP[1], S3 * fp], () => (k === 0 ? pageA(true, 1) : k === 1 ? pageB(true) : pageC(true))); check(xs[k] + 2, (y0 + y1) / 2, 46, seg(t, 17.75 + k * 0.25, 18.1 + k * 0.25), COL.soft, 9); }
          else { ctx.save(); ctx.setLineDash([12, 10]); card(xs[k] - 320 * S3, PP[1] - 450 * S3, 640 * S3, 900 * S3, 14, null, '#3A3946', 3); ctx.restore(); }
        }
      }
      if (t > 17.35 && t < 17.95) bladeBar(540, 1240, 1500, 30, seg(t, 17.38, 17.55), seg(t, 17.6, 17.9));
      // one promise, one line: ad → product page → payment (right to left), the chip riding it
      if (t > 18.6) {
        const ip = eo5(seg(t, 18.6, 19.1)), xs2 = [880, 540, 200], y = 1180 + (1 - ip) * 900, fade = 1 - seg(t, 20.55, 20.85);
        ctx.save(); ctx.globalAlpha *= fade;
        const lp = eio(seg(t, 19.0, 20.2)); ctx.strokeStyle = COL.pu; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(880, y + 205); ctx.lineTo(lerp(880, 200, lp), y + 205); ctx.stroke();
        for (let k = 0; k < 3; k++) await place([xs2[k], y, 0.4], () => (k === 0 ? adCard(0, { noChip: true }) : k === 1 ? pageB(true) : pageA(true, seg(t, 20.2, 20.5))));
        chip('شحن مجاني', lerp(880, 200, lp), y + 205, 0.8); ctx.restore();
      }
    }
    // it arrives: the parcel opens
    if (t > 20.75) { await full('r2_unbox', t - 20.75, { zoom: lerp(1.12, 1.0, eo(seg(t, 20.75, 25.5))), dim: 0.42, a: eo(seg(t, 20.75, 20.95)) }); vignette(0.55); }
    scrim(0, 640, 0.9);
    for (const [s, a, b, hi, y] of CAPS) if (t > a - 0.05 && t < b + 0.4) kline(s, 540, y || 410, t, a, { sz: s.length > 17 ? 70 : 80, t1: b, hi: hi || [] });
    if (t >= T_TAMM - 0.02) { ctx.fillStyle = `rgba(9,9,13,${0.35 * eo(seg(t, T_TAMM - 0.02, T_TAMM + 0.2))})`; ctx.fillRect(0, 0, W, H); stampTamm(t, T_TAMM, 540, 1000); }
  }

  function score(k) {
    const { osc, noise, stab, pad, kick, hat, clap, bass, whoosh, hit, tick, riser, RT } = k, B = 0.5, CHS = ['D', 'F', 'C', 'G'];
    pad(0, 'D', 3, 0.03); for (let i = 0; i < 6; i++) tick(0.15 + i * 0.42, 1900, 0.03, i % 2 ? 0.3 : -0.3);   // the scroll
    const groove = (t0, t1, o = {}) => { for (let t = t0; t < t1 - 0.01; t += B) { const n = Math.round((t - t0) / B), ch = CHS[Math.floor(n / 4) % 4];
      kick(t, o.k ?? 0.8); hat(t + B / 2, 0.07); if (n % 2 === 1) clap(t, 0.2); bass(t + B / 2, RT[ch], 0.18, 0.2); if (n % 4 === 0) stab(t, ch, 0.03, 0.4); } };
    RD.forEach((R) => { whoosh(R.a - 0.1, 0.45, 0.28); osc('sine', 880, 660, R.tap, 0.08, 0.1); noise(R.tap, 0.03, 'highpass', 3000, 0.7, 0.2); whoosh(R.tap + 0.25, 0.4, 0.22, false); osc('sine', 300, 140, R.tap + 1.75, 0.25, 0.35); noise(R.tap + 1.75, 0.06, 'bandpass', 2500, 1.4, 0.3); });
    groove(0.5, 15.0);
    osc('sine', 500, 160, 4.62, 0.9, 0.18); noise(4.6, 0.7, 'bandpass', 2400, 1, 0.2, 0.05, 0.3, 300);   // the chip falls
    for (let f = 0; f < 8; f++) tick(8.2 + f * 0.22, 1300 + (f % 3) * 200, 0.05, Math.sin(f) * 0.5);   // wandering
    for (let f = 0; f < 10; f++) tick(12.7 + f * 0.17, 700 + rnd(f) * 900, 0.05, Math.cos(f) * 0.5);   // the odd page
    pad(15.1, 'E', 2.4, 0.04); osc('sine', 82, 41, 15.15, 1.6, 0.4); [15.6, 15.85, 16.1].forEach((tt) => osc('sine', 880, 660, tt, 0.08, 0.09));
    [16.0, 16.2, 16.4].forEach((tt) => { osc('sine', 260, 120, tt, 0.2, 0.25); noise(tt, 0.05, 'bandpass', 2200, 1.4, 0.2); });
    noise(17.33, 0.25, 'bandpass', 1200, 1, 0.4, 0.04, 0, 7000); hit(17.45, 0.85); groove(17.45, 20.75, { k: 0.9 });
    [17.75, 18.0, 18.25].forEach((tt, j) => [523.25, 659.25, 783.99].forEach((f, i) => osc('sine', f * (1 + j * 0.122), f * (1 + j * 0.122), tt + i * 0.04, 0.35, 0.03, 0.005, (i - 1) * 0.3, 0, 0.4)));
    osc('sawtooth', 110, 440, 19.0, 1.2, 0.03, 0.2, 0, 1800); [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => osc('sine', f, f, 20.2 + i * 0.05, 0.6, 0.04, 0.005, (i - 1.5) * 0.3, 0, 0.5));
    whoosh(20.55, 0.4, 0.35); osc('sine', 120, 50, 20.75, 0.6, 0.45); noise(20.9, 0.5, 'bandpass', 900, 0.8, 0.12, 0.2);   // the tape
    pad(20.75, 'D', 3, 0.035); for (let t = 21.0; t < 22.4; t += B) { kick(t, 0.55); hat(t + B / 2, 0.05); } for (let t = 22.4; t < T_TAMM - 0.05; t += B / 4) hat(t, 0.02 + (t - 22.4) * 0.03);
    riser(22.0, T_TAMM - 0.02, 0.2);
    hit(T_TAMM, 1); stab(T_TAMM, 'D', 0.1, 1.4); stab(T_TAMM + 0.02, 'A', 0.04, 1.8); [146.83, 220, 293.66, 440].forEach((f, i) => osc('triangle', f, f, T_TAMM + 0.05, 2.4, 0.045, 0.02, (i - 1.5) * 0.3, 0, 0.4));
    whoosh(T_WIPE - 0.1, 0.5, 0.45); osc('sine', 90, 36, T_WIPE + 0.35, 0.9, 0.7);
    const TE = T_WIPE + 0.65; pad(TE, 'D', 3, 0.04); [440, 523.25, 659.25].forEach((f, i) => osc('sine', f, f, TE + 0.6 + i * 0.12, 1.6, 0.04, 0.01, (i - 1) * 0.3, 0, 0.5));
  }
  return { DUR, T_TAMM, T_WIPE, COVER: 4.3, tag: 'للإعلانات الممولة', draw, score };
})();
const REEL = R2;
