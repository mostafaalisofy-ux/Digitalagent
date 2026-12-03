// Reel 1 «الطريق للدفع» (stores): four full carts ride a corridor of checkout screens. At each screen one leaves for a
// common reason (a surprise shipping fee, a forced account, a slow page, one way to pay). None reaches payment.
// The film rewinds; the blade cuts each obstacle and the fix takes its place; all four arrive; «تمّ الطلب.» lands on «تم».
// Real footage (hands only): it opens on a phone and a card (Pexels 6898096) and lands on a parcel being closed (7855142).
const R1 = (() => {
  const F = 1150, VY = 960, FLOOR = 520, GY = 30, GZ = [2500, 5100, 7700, 10300, 12900];
  const T_TAMM = 23.9, T_WIPE = 25.1, DUR = 29, TI = [3.0, 5.6, 8.2, 10.8], TB = [16.7, 17.8, 18.9, 20.0];
  const LANES = [[-345, 1100], [-115, 1100], [115, 1100], [345, 1100]];   // x, distance ahead of the camera
  const EXIT = [1, 3, 0, 2];   // which cart leaves at which screen
  let CZ = 0, CX = 0, SX = 0, SY = 0, WA = 1;
  const pj = (x, y, z) => { const d = z - CZ; if (d < 25) return null; const s = F / d; return [540 + (x - CX) * s + SX, VY + y * s + SY, s]; };
  const keys = (K, t) => { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) if (t <= K[i + 1][0]) return lerp(K[i][1], K[i + 1][1], eio(seg(t, K[i][0], K[i + 1][0]))); return K[K.length - 1][1]; };
  const KS = [[0, -320], [1.6, -220], [3.6, 1200], [5.2, 1280], [6.2, 3800], [7.8, 3880], [8.8, 6400], [10.4, 6480], [11.4, 9000], [13.0, 9080], [14.0, 11600], [15.2, 11670]];
  const c0 = keys(KS, 3.0);
  const KF = [[16.4, c0]]; GZ.slice(0, 4).forEach((z, i) => { const ta = 16.75 + i * 1.1; KF.push([ta, z - 1400], [ta + 0.5, z - 1260]); });
  KF.push([21.0, GZ[4] - 1350], [23.85, GZ[4] - 1260], [24.25, GZ[4] - 1150], [26, GZ[4] - 1100]);
  const story = (t) => (t < 15.2 ? t : t < 16.4 ? lerp(15.2, 3.0, eio(seg(t, 15.2, 16.4))) : null);
  const camAt = (t) => { const s = story(t); return s === null ? keys(KF, t) : keys(KS, s); };

  // ---------- the cart ----------
  function cart(x, y, s, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0); ctx.globalAlpha = (o.a ?? 1) * WA;
    const BX = [[-78, -218, 72, 78, '#2E2D39'], [4, -205, 64, 64, '#2E2D39'], [-44, -268, 58, 52, COL.pu]], nb = o.boxes ?? 3;
    for (let k = 0; k < nb; k++) { const b = BX[k], dy = o.drop ? o.drop[k] : 0; card(b[0], b[1] + dy, b[2], b[3], 7, b[4], COL.soft, 5); }
    ctx.beginPath(); ctx.moveTo(85, -150); ctx.lineTo(-100, -150); ctx.lineTo(-75, -60); ctx.lineTo(68, -60); ctx.closePath(); ctx.fillStyle = 'rgba(9,9,13,0.92)'; ctx.fill();
    ctx.strokeStyle = COL.mu; ctx.lineWidth = 4; for (const gx of [-50, -10, 30]) { ctx.beginPath(); ctx.moveTo(gx + 6, -150); ctx.lineTo(gx + 12, -60); ctx.stroke(); }
    ctx.strokeStyle = COL.soft; ctx.lineWidth = 11; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath();
    ctx.moveTo(124, -205); ctx.lineTo(98, -205); ctx.lineTo(85, -150); ctx.lineTo(-100, -150); ctx.lineTo(-75, -60); ctx.lineTo(68, -60); ctx.lineTo(85, -150);
    ctx.moveTo(68, -60); ctx.lineTo(76, -32); ctx.lineTo(-68, -32); ctx.stroke();
    for (const wx of [-50, 56]) { ctx.beginPath(); ctx.arc(wx, -12, 14, 0, Math.PI * 2); ctx.fillStyle = COL.ob; ctx.fill(); ctx.stroke(); }
    ctx.restore();
  }
  // ---------- the corridor ----------
  function corridor() {
    ctx.lineWidth = 3;
    for (const yy of [FLOOR, -1150]) {
      const fa = yy === FLOOR ? 1 : 0.4;
      for (let x = -1800; x <= 1800; x += 300) { const a = pj(x, yy, CZ + 60), b = pj(x, yy, CZ + 16000); if (!a || !b) continue;
        const g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); g.addColorStop(0, `rgba(74,73,90,${0.95 * fa})`); g.addColorStop(1, 'rgba(62,61,76,0)'); ctx.strokeStyle = g; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
      for (let z = Math.ceil((CZ + 80) / 400) * 400; z < CZ + 11000; z += 400) { const a = pj(-1800, yy, z), b = pj(1800, yy, z); if (!a) continue;
        ctx.strokeStyle = `rgba(74,73,90,${0.9 * fa * clamp(1 - (z - CZ) / 11000)})`; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    }
    for (const xx of [-345, -115, 115, 345]) { const a = pj(xx, FLOOR, CZ + 60), b = pj(xx, FLOOR, CZ + 14000); if (!a || !b) continue;   // the rails
      const g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); g.addColorStop(0, 'rgba(150,147,159,0.4)'); g.addColorStop(1, 'rgba(150,147,159,0)'); ctx.strokeStyle = g; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  }
  // ---------- the screens (gate-local coordinates: 760 × 980, origin at the centre) ----------
  const TITLES = ['ملخص الطلب', 'إنشاء حساب', 'صفحة الدفع', 'طريقة الدفع', 'الدفع'];
  function frame(i) {
    card(-380, -490, 760, 980, 64, 'rgba(23,23,30,0.95)', COL.soft, 4); card(-70, -468, 140, 18, 9, COL.ob);
    ctx.lineWidth = 3; ctx.strokeStyle = '#3A3946'; ctx.beginPath(); ctx.moveTo(-160, -400); ctx.lineTo(160, -400); ctx.stroke();
    for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(160 - k * 80, -400, k === i ? 13 : 9, 0, Math.PI * 2); ctx.fillStyle = k === i ? COL.pu : k < i ? COL.mu : '#3A3946'; ctx.fill(); }
    T(TITLES[i], 320, -300, { sz: 48, wt: 700, align: 'right' });
  }
  const bar = (x, y, w, h, c) => card(x, y, w, h, h / 2, c);
  function g0(fr, fx) {   // the order summary; the friction: a shipping fee drops in at the end
    for (let r = 0; r < 3; r++) { const y = -230 + r * 100; card(222, y, 96, 80, 16, '#2E2D39'); bar(-120, y + 12, 320, 20, '#3A3946'); bar(20, y + 46, 180, 14, '#2E2D39'); bar(-320, y + 12, 100, 20, COL.mu); }
    ctx.fillStyle = '#3A3946'; ctx.fillRect(-320, 92, 640, 3);
    if (fx > 0) { ctx.globalAlpha *= 1; T('الشحن', 320, 170, { sz: 38, wt: 600, col: COL.mu, align: 'right' }); T('واضح من البداية', -150, 170, { sz: 32, wt: 500, col: COL.soft, align: 'center' }); check(-300, 158, 44, seg(fx, 0.2, 0.8), COL.pi, 8); }
    const p = back(seg(fr, 0.15, 0.45), 1.6), grow = eo(seg(fr, 0.4, 0.7)), shake = fr > 0.4 && fr < 0.8 ? Math.sin(fr * 120) * 10 * (1 - seg(fr, 0.4, 0.8)) : 0;
    if (fx <= 0 && p > 0) { const y = lerp(-760, 120, p); card(-320, y, 330, 76, 38, COL.pu); T('+ رسوم شحن', -155, y + 52, { sz: 36, wt: 700 }); }
    T('المجموع', 320, 290, { sz: 42, wt: 700, align: 'right' }); bar(-320 + shake, 262, 170 * (1 + 0.85 * grow * (fx > 0 ? 0 : 1)), 34, COL.soft);
    if (fx <= 0 && grow > 0) T('؟', -320 + 170 * (1 + 0.85 * grow) + 50 + shake, 296, { sz: 50, wt: 700, col: COL.pi, a: grow });
  }
  const FIELDS = ['الاسم الكامل', 'البريد الإلكتروني', 'كلمة المرور', 'تأكيد كلمة المرور', 'رقم الجوال', 'تاريخ الميلاد', 'كيف عرفتنا؟', 'المدينة'];
  function g1(fr, fx) {   // the forced account: the form keeps growing
    if (fx > 0) { card(-300, -150, 600, 116, 58, COL.soft); T('متابعة كضيف', 0, -74, { sz: 46, wt: 700, col: COL.ob }); T('وسجّل حساباً لاحقاً إن أردت', 0, 30, { sz: 30, wt: 500, col: COL.mu }); check(0, 160, 70, seg(fx, 0.2, 0.8), COL.pi, 10); return; }
    const n = 2 + Math.floor(eo(seg(fr, 0.15, 0.85)) * 6), scroll = Math.max(0, n - 5) * 112 * eo(seg(fr, 0.5, 1));
    ctx.save(); ctx.beginPath(); ctx.rect(-370, -250, 740, 730); ctx.clip();
    for (let k = 0; k < n; k++) { const y = -220 + k * 112 - scroll, pop = k < 2 ? 1 : back(clamp((fr - (0.15 + (k - 2) * 0.1)) / 0.1), 1.8);
      ctx.save(); ctx.translate(0, (1 - pop) * 40); ctx.globalAlpha *= clamp(pop); T(FIELDS[k], 320, y, { sz: 28, wt: 500, col: COL.mu, align: 'right' }); card(-320, y + 14, 640, 62, 14, null, '#4A4957', 3); ctx.restore(); }
    ctx.restore();
  }
  function g2(fr, fx, tt) {   // the slow page: skeletons, a spinner, a bar that stops short
    const sh = ((tt * 0.9) % 1.6) - 0.3;
    card(-320, -230, 640, 300, 20, '#22212B'); bar(-320, 110, 520, 26, '#2E2D39'); bar(-320, 160, 380, 22, '#2E2D39'); bar(-320, 205, 450, 22, '#2E2D39');
    if (fx > 0) { ctx.save(); ctx.globalAlpha *= fx; card(-320, -230, 640, 300, 20, '#2E2D39'); ctx.fillStyle = COL.soft; ctx.beginPath(); ctx.arc(0, -80, 70, 0, Math.PI * 2); ctx.fill(); card(-26, -190, 52, 50, 8, COL.pu);
      bar(-320, 110, 520, 26, COL.soft); bar(-320, 160, 380, 22, COL.mu); ctx.restore(); bar(-320, 330, 640, 16, '#2E2D39'); bar(-320, 330, 640 * eo(seg(fx, 0, 0.5)), 16, COL.pi); check(0, 410, 50, seg(fx, 0.4, 0.9), COL.soft, 8); return; }
    const g = ctx.createLinearGradient(-320 + sh * 640, -230, -120 + sh * 640, 70); g.addColorStop(0, 'rgba(245,243,250,0)'); g.addColorStop(0.5, 'rgba(245,243,250,0.07)'); g.addColorStop(1, 'rgba(245,243,250,0)'); ctx.fillStyle = g; ctx.fillRect(-320, -230, 640, 300);
    const a = tt * 7; ctx.strokeStyle = COL.soft; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, -80, 46, a, a + 4.2); ctx.stroke(); ctx.lineCap = 'butt';
    bar(-320, 330, 640, 16, '#2E2D39'); bar(-320, 330, 640 * (0.35 + 0.53 * eo(seg(fr, 0, 0.5))), 16, COL.mu); T('جارٍ التحميل…', 320, 410, { sz: 30, wt: 500, col: COL.mu, align: 'right' });
  }
  const PAY = ['بطاقة بنكية', 'محفظة إلكترونية', 'الدفع عند الاستلام', 'التقسيط'];
  function g3(fr, fx) {   // one way to pay; the fix: four
    for (let r = 0; r < 4; r++) { const y = -240 + r * 128, on = r === 0 || fx > seg(r, 0, 4) * 0.7 + 0.05;
      if (on) { const pop = r === 0 ? 1 : back(seg(fx, 0.05 + r * 0.15, 0.3 + r * 0.15), 1.7); ctx.save(); ctx.translate(0, (1 - pop) * 30); ctx.globalAlpha *= clamp(pop);
        card(-320, y, 640, 100, 20, '#22212B', '#3A3946', 3); ctx.beginPath(); ctx.arc(270, y + 50, 18, 0, Math.PI * 2); ctx.strokeStyle = COL.soft; ctx.lineWidth = 4; ctx.stroke();
        if (r === 0) { ctx.beginPath(); ctx.arc(270, y + 50, 9, 0, Math.PI * 2); ctx.fillStyle = COL.pu; ctx.fill(); }
        T(PAY[r], 230, y + 62, { sz: 34, wt: 600, align: 'right' }); ctx.restore(); }
      else { const jig = fr > 0.3 && fr < 0.7 ? Math.sin(fr * 90 + r) * 6 : 0; ctx.save(); ctx.setLineDash([14, 12]); card(-320 + jig, y, 640, 100, 20, null, '#4A4957', 3); ctx.restore();
        T('غير متاح', 0 + jig, y + 62, { sz: 30, wt: 500, col: '#5A5966', a: clamp(fr * 3) }); }
    }
  }
  function g4(t, arrived) {   // payment: the button, pressed on «تم»
    for (let r = 0; r < 2; r++) bar(-320, -210 + r * 60, 640 - r * 200, 22, '#2E2D39');
    ctx.fillStyle = '#3A3946'; ctx.fillRect(-320, -60, 640, 3); T('المجموع', 320, 20, { sz: 40, wt: 700, align: 'right' }); bar(-320, -8, 170, 34, COL.soft);
    const press = seg(t, T_TAMM - 0.12, T_TAMM + 0.05), done = t >= T_TAMM, k = 1 - 0.06 * Math.sin(Math.PI * press);
    ctx.save(); ctx.translate(0, 250); ctx.scale(k, k); card(-300, -60, 600, 120, 60, done ? COL.pu : arrived ? COL.soft : '#3A3946');
    T(done ? 'تمّ الطلب' : 'إتمام الطلب', 0, 16, { sz: 46, wt: 700, col: done ? COL.soft : arrived ? COL.ob : '#6A6976' }); ctx.restore();
  }
  function gate(i, t, st) {
    const p = pj(0, GY, GZ[i]); if (!p) return; const [x, y, s] = p, d = GZ[i] - CZ, fog = clamp(1 - (d - 2600) / 9000) * clamp((d - 30) / 220); if (fog <= 0) return;
    ctx.save(); ctx.setTransform(s, 0, 0, s, x, y); ctx.globalAlpha = fog * WA;
    const body = (fr, fx) => { frame(i); [g0, g1, g2, g3][i] ? [g0, g1, g2, g3][i](fr, fx, st.tt) : g4(t, st.arrived); };
    if (i === 4) body(0, 0);
    else if (st.fixed) {   // fixed run: the obstacle, cut by the blade, then the fix
      const tb = TB[i], cut = seg(t, tb, tb + 0.4);
      if (cut < 1) { if (cut <= 0) body(1, 0); else split45(0, 0, eo(cut) * 260, 1 - eo(cut), () => body(1, 0)); }
      if (t > tb + 0.12) { ctx.save(); ctx.globalAlpha = fog * WA * eo(seg(t, tb + 0.12, tb + 0.4)); frame(i); [g0, g1, g2, g3][i](0, seg(t, tb + 0.12, tb + 0.8), st.tt); ctx.restore(); }
      bladeBar(0, 0, 1300, 34, seg(t, tb - 0.05, tb + 0.16), seg(t, tb + 0.2, tb + 0.5));
    } else body(seg(st.tau, TI[i] + 0.45, TI[i] + 1.5), 0);
    ctx.restore();
  }
  // ---------- captions ----------
  // caption times follow the narration (Mansour, phrase by phrase; cues in reels.json)
  const CAPS = [['السلة جاهزة.', 0.12, 1.45], ['باقي خطوة واحدة: الدفع.', 1.5, 3.6],
    ['رسوم شحن ظهرت فجأة.', 4.0, 5.65], ['لازم تسجّل حساب أولاً.', 6.15, 8.1], ['الصفحة تحمّل… وتحمّل.', 8.6, 11.2], ['طريقة دفع واحدة فقط.', 11.4, 13.25],
    ['ولا سلة وصلت للدفع.', 13.5, 15.1], ['نعيدها… صح.', 15.35, 16.55],
    ['الشحن واضح من البداية.', TB[0] + 0.1, TB[0] + 0.95], ['اشترِ كضيف.', TB[1] + 0.1, TB[1] + 0.95], ['صفحة أسرع.', TB[2] + 0.1, TB[2] + 0.95], ['طرق دفع أكثر.', TB[3] + 0.1, TB[3] + 0.9],
    ['سهّل الطريق للدفع.', 20.9, 23.65]];
  async function draw(t) {
    CZ = camAt(t); CX = 40 * Math.sin(t * 0.55); SX = 0; SY = 0;
    const kick = t > T_TAMM ? 18 * Math.exp(-7 * (t - T_TAMM)) : 0; SX += kick * Math.sin((t - T_TAMM) * 60); SY += kick * Math.cos((t - T_TAMM) * 47);
    const tau = story(t), fixed = tau === null; WA = clamp((t - 1.25) / 0.7);
    ctx.save(); ctx.globalAlpha = WA; corridor();
    for (let i = 4; i >= 0; i--) gate(i, t, { fixed, tau, tt: t, arrived: fixed && t > 20.9 });
    // the carts, far to near; a cart that leaves veers off along a dashed path
    const order = [0, 1, 2, 3].sort((a, b) => LANES[b][1] - LANES[a][1]);
    for (const k of order) {
      const g = EXIT.indexOf(k), ex = fixed ? 0 : eio(seg(tau, TI[g] + 1.45, TI[g] + 2.15)), side = LANES[k][0] < 0 ? -1 : 1;
      const zc = CZ + LANES[k][1] + ex * 700, xc = LANES[k][0] + side * ex * 1250, bob = Math.sin(t * 9 + k * 1.7) * 3;
      if (ex > 0 && ex < 1) { ctx.save(); ctx.setLineDash([22, 18]); ctx.strokeStyle = rgba(COL.pu, 0.8 * (1 - ex)); ctx.lineWidth = 5; ctx.beginPath();
        for (let u = 0; u <= 1.001; u += 0.05) { const q = pj(LANES[k][0] + side * eio(u) * 1250, FLOOR, CZ + LANES[k][1] + u * 700); if (q) (u ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); } ctx.stroke(); ctx.restore(); }
      if (t < 2.3 && k === 2) continue;   // the close-up cart becomes this one
      const p = pj(xc, FLOOR, zc); if (!p || ex >= 1) continue;
      const hop = fixed && t > T_TAMM ? Math.abs(Math.sin((t - T_TAMM) * 9)) * 40 * Math.exp(-3 * (t - T_TAMM)) : 0;
      cart(p[0], p[1] + bob - hop * p[2], p[2] * 0.85, { rot: side * ex * 0.5, a: 1 - ex });
    }
    ctx.restore();
    // the close-up at the start: boxes drop in, then the cart shrinks to its place in the convoy
    if (t < 2.3) {
      const z = CZ, q = pj(LANES[2][0], FLOOR, CZ + LANES[2][1]); CZ = z;
      const m = eio(seg(t, 1.35, 2.3)), x = lerp(540, q[0], m), y = lerp(1330, q[1], m), s = lerp(2.5, q[2] * 0.85, m); WA = 1;
      const drop = [0, 1, 2].map((k) => { const a = 0.15 + k * 0.32, u = seg(t, a, a + 0.32); return u >= 1 ? -Math.abs(Math.sin((t - a - 0.32) * 18)) * 14 * Math.exp(-9 * (t - a - 0.32)) : -900 * (1 - u * u) - (u <= 0 ? 2000 : 0); });
      cart(x, y, s, { drop, boxes: 3 });
    }
    // the opening shot: a phone and a card, ready to pay; a 45° blade wipes it off to the corridor
    if (t < 1.75) {
      const pos = lerp(-420, W + H + 200, eio(seg(t, 1.15, 1.7))), th = 120;
      const half = (c0) => { ctx.beginPath(); ctx.moveTo(c0, 0); ctx.lineTo(W + H + 2000, 0); ctx.lineTo(W + H + 2000, H); ctx.lineTo(c0 - H, H); ctx.closePath(); };
      ctx.save(); half(pos); ctx.clip(); await full('r1_phone', t, { zoom: lerp(1.0, 1.1, eo(seg(t, 0, 1.7))), dim: 0.18 }); vignette(0.5); ctx.restore();
      if (t > 1.15) { ctx.beginPath(); ctx.moveTo(pos - th, 0); ctx.lineTo(pos, 0); ctx.lineTo(pos - H, H); ctx.lineTo(pos - th - H, H); ctx.closePath(); ctx.fillStyle = COL.pu; ctx.fill(); }
    }
    // the payoff: a hard cut on «تم» to the parcel being closed
    if (t >= T_TAMM) await full('r1_pack', t - T_TAMM + 0.2, { zoom: lerp(1.08, 1.0, eo(seg(t, T_TAMM, T_WIPE + 0.8))), dim: 0.5 });
    // captions over a top scrim
    scrim(0, 760, 0.92); scrim(H, 1580, 0.5);
    for (const [s, a, b] of CAPS) if (t > a - 0.05 && t < b + 0.4) kline(s, 540, 410, t, a, { sz: s.length > 16 ? 70 : 80, t1: b, hi: s === 'ولا سلة وصلت للدفع.' ? [0, 1] : [] });
    if (t > 15.2 && t < 16.4) {   // rewind marks
      const a = Math.sin(Math.PI * seg(t, 15.2, 16.4)); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = COL.soft;
      for (const dx of [0, 46]) { ctx.beginPath(); ctx.moveTo(470 + dx, 560); ctx.lineTo(516 + dx, 532); ctx.lineTo(516 + dx, 588); ctx.closePath(); ctx.fill(); } ctx.restore();
      const n = 9; for (let b = 0; b < n; b++) { const y = (b + rnd(Math.floor(t * 30) + b)) * H / n, h = 14 + rnd(b * 3 + Math.floor(t * 30)) * 30, dx = (rnd(b + Math.floor(t * 30) * 7) - 0.5) * 60 * a; ctx.drawImage(cv, 0, y, W, h, dx, y, W, h); }
    }
    if (t >= T_TAMM - 0.02) { if (t < T_TAMM) { ctx.fillStyle = 'rgba(9,9,13,0.6)'; ctx.fillRect(0, 0, W, H); } vignette(0.6); stampTamm(t, T_TAMM, 540, 930, 'تمّ الطلب.', 170); }
  }
  function score(k) {
    const { osc, noise, stab, pad, kick, hat, clap, bass, whoosh, hit, tick, riser, RT } = k, B = 0.52, CHS = ['A', 'F', 'C', 'G'];
    pad(0, 'A', 3.2, 0.03); osc('sine', 55, 55, 0.1, 2.8, 0.1, 0.5);
    [0, 1, 2].forEach((i) => { const a = 0.47 + i * 0.32; osc('sine', 200, 70, a, 0.22, 0.6); noise(a, 0.05, 'bandpass', 1800, 1.2, 0.25); });   // boxes land
    whoosh(1.3, 0.6, 0.3); for (let b = 0; b < 4; b++) hat(1.82 + b * 0.26, 0.04);
    const groove = (t0, t1, o = {}) => { for (let t = t0; t < t1 - 0.01; t += B) { const n = Math.round((t - t0) / B), ch = CHS[Math.floor(n / 4) % 4];
      kick(t, o.k ?? 0.85); hat(t + B / 2, 0.08); hat(t, 0.035); if (n % 2 === 1) clap(t, 0.24); bass(t + B / 2, RT[ch], 0.2, 0.22); if (n % 4 === 0) stab(t, ch, 0.035, 0.45); } };
    groove(3.0, 14.0);
    TI.forEach((ti, i) => {
      whoosh(ti - 0.4, 0.5, 0.3);   // into the screen
      if (i === 0) { osc('sine', 300, 120, ti + 0.75, 0.3, 0.5); noise(ti + 0.75, 0.08, 'bandpass', 2200, 1.4, 0.4); }
      if (i === 1) for (let f = 0; f < 6; f++) tick(ti + 0.55 + f * 0.11, 900 + f * 120, 0.07, f % 2 ? 0.3 : -0.3);
      if (i === 2) for (let f = 0; f < 14; f++) tick(ti + 0.5 + f * 0.09, 1500, 0.035, Math.sin(f) * 0.4);
      if (i === 3) { osc('triangle', 330, 330, ti + 0.75, 0.12, 0.12); osc('triangle', 262, 262, ti + 0.9, 0.18, 0.12); }
      const side = LANES[EXIT[i]][0] < 0 ? -0.7 : 0.7; noise(ti + 1.45, 0.6, 'bandpass', 3000, 1, 0.3, 0.4, side, 300); osc('triangle', 392, 98, ti + 1.5, 0.6, 0.12, 0.01, side);
    });
    whoosh(13.0, 0.9, 0.3); osc('sine', 82, 41, 14.15, 1.4, 0.5); pad(14.1, 'E', 1.3, 0.04);
    osc('sawtooth', 120, 1400, 15.2, 1.15, 0.05, 0.1, 0, 2500); noise(15.2, 1.15, 'bandpass', 300, 0.9, 0.3, 1.0, 0, 7000);   // rewind
    for (let i = 0; i < 10; i++) tick(15.25 + i * 0.11, 2600 - i * 120, 0.04, i % 2 ? 0.5 : -0.5);
    hit(16.4, 0.9); groove(16.4, 21.08, { k: 0.95 });
    TB.forEach((tb, i) => { noise(tb - 0.05, 0.25, 'bandpass', 1200, 1, 0.4, 0.04, 0, 7000); stab(tb, CHS[i], 0.06, 0.5); [523.25, 659.25, 783.99].forEach((f, j) => osc('sine', f, f, tb + 0.15 + j * 0.06, 0.4, 0.035, 0.005, (j - 1) * 0.3, 0, 0.4)); });
    for (let t = 21.08; t < 22.6; t += B) { kick(t, 0.6); hat(t + B / 2, 0.06); } for (let t = 22.6; t < T_TAMM - 0.05; t += B / 4) hat(t, 0.02 + (t - 22.6) * 0.03);
    riser(22.2, T_TAMM - 0.02, 0.2); pad(21.08, 'F', 2.9, 0.03);
    hit(T_TAMM, 1); stab(T_TAMM, 'A', 0.1, 1.4); stab(T_TAMM + 0.02, 'E', 0.04, 1.8); [220, 261.63, 329.63, 440].forEach((f, i) => osc('triangle', f, f, T_TAMM + 0.05, 2.6, 0.045, 0.02, (i - 1.5) * 0.3, 0, 0.4));
    whoosh(T_WIPE - 0.1, 0.5, 0.45); osc('sine', 90, 36, T_WIPE + 0.35, 0.9, 0.7);
    const TE = T_WIPE + 0.65; pad(TE, 'A', 3.2, 0.04); [440, 523.25, 659.25].forEach((f, i) => osc('sine', f, f, TE + 0.6 + i * 0.12, 1.6, 0.04, 0.01, (i - 1) * 0.3, 0, 0.5));
  }
  return { DUR, T_TAMM, T_WIPE, COVER: 4.9, tag: 'للمتاجر الإلكترونية', draw, score };
})();
const REEL = R1;
