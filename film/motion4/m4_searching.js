// Motion 4 "Someone is searching" (English, search). Hook: the owner's Gemini clip of a hand holding a phone with a black screen; the
// reel draws a search interface inside the tracked screen (Satoshi), the query types as the thumb moves over the keyboard, and the
// thumb taps the first suggestion on "Right now." The thumb stays in front (its own matte). The camera then flies into the screen
// and the reel continues inside it: results where your store is missing (page 2) and someone else gets the click; two slots open
// (sponsored and organic): search ads for today's search, SEO for every search after (the store climbs to the top and stays there as
// the query changes). Inside the store's page: answer the question, load fast, make buying easy. Generic names only. Tamm hosts.
const M4 = (() => {
  const T_TAMM = 20.65, T_WIPE = 21.9, DUR = 25.7;
  const BY = 250, VW = 1080, VH = (1080 * 927) / TRACK.phone[TRACK.phone.length - 1][2], QS = 'running shoes near me';
  const SUG = ['running shoes near me', 'running shoes for women', 'running shoes sale'], Q2 = [[11.45, 'running shoes'], [11.9, 'best running shoes'], [12.35, 'trail running shoes']];
  // the thumb tip on the screen (reel time, u, v as fractions of the screen), measured from the thumb matte (see README)
  const TIPS = [[0.467, 0.337, 0.615], [0.5, 0.364, 0.63], [0.533, 0.369, 0.628], [0.567, 0.388, 0.639], [0.6, 0.396, 0.632], [0.633, 0.433, 0.645], [0.667, 0.455, 0.654], [0.733, 0.478, 0.667],
    [0.767, 0.492, 0.671], [0.8, 0.492, 0.669], [0.833, 0.479, 0.667], [0.9, 0.429, 0.656], [0.933, 0.351, 0.649], [0.967, 0.329, 0.669], [1.0, 0.319, 0.667], [1.033, 0.324, 0.667], [1.067, 0.333, 0.673],
    [1.1, 0.356, 0.662], [1.133, 0.43, 0.673], [1.167, 0.48, 0.682], [1.2, 0.484, 0.682], [1.233, 0.503, 0.697], [1.267, 0.511, 0.703], [1.3, 0.52, 0.71], [1.367, 0.515, 0.712], [1.4, 0.487, 0.697],
    [1.433, 0.414, 0.675], [1.467, 0.34, 0.677], [1.5, 0.308, 0.682], [1.567, 0.319, 0.695], [1.6, 0.323, 0.697], [1.633, 0.324, 0.695], [1.667, 0.31, 0.686], [1.733, 0.291, 0.671], [1.767, 0.287, 0.662],
    [1.8, 0.306, 0.673], [1.833, 0.324, 0.68], [1.9, 0.324, 0.677], [1.933, 0.333, 0.684], [1.967, 0.328, 0.677], [2.0, 0.333, 0.667], [2.033, 0.333, 0.667], [2.067, 0.383, 0.669], [2.1, 0.457, 0.68],
    [2.133, 0.526, 0.699], [2.167, 0.557, 0.712], [2.2, 0.553, 0.71], [2.233, 0.562, 0.712], [2.267, 0.562, 0.71], [2.3, 0.539, 0.701], [2.333, 0.483, 0.68], [2.4, 0.433, 0.671], [2.433, 0.396, 0.662],
    [2.467, 0.369, 0.658], [2.5, 0.364, 0.66], [2.567, 0.351, 0.656], [2.633, 0.347, 0.654], [2.667, 0.342, 0.649], [2.833, 0.337, 0.649], [3.0, 0.336, 0.643], [3.033, 0.336, 0.641], [3.067, 0.326, 0.621],
    [3.1, 0.312, 0.585], [3.133, 0.298, 0.539], [3.367, 0.169, 0.343], [3.4, 0.151, 0.326], [3.433, 0.142, 0.321], [3.5, 0.151, 0.315], [3.567, 0.156, 0.315], [3.6, 0.169, 0.315], [3.633, 0.187, 0.311],
    [3.667, 0.219, 0.309], [3.733, 0.255, 0.315], [3.8, 0.292, 0.326], [3.9, 0.296, 0.328], [3.933, 0.278, 0.326], [3.967, 0.223, 0.311], [4.0, 0.159, 0.296]];
  const tipAt = (t) => { if (t < TIPS[0][0] || t > TIPS[TIPS.length - 1][0]) return null; let i = 1; while (TIPS[i][0] < t) i++; const a = TIPS[i - 1], b = TIPS[i], f = (t - a[0]) / (b[0] - a[0]); return [lerp(a[1], b[1], f) * VW, lerp(a[2], b[2], f) * VH]; };
  // a key goes down each time the thumb has travelled one step of its path: the query types in time with the thumb
  const TYPE = (() => { const P = TIPS.filter((p) => p[0] <= 3.04), out = []; let L = 0; for (let i = 1; i < P.length; i++) L += Math.hypot(P[i][1] - P[i - 1][1], (P[i][2] - P[i - 1][2]) * 2.1);
    const step = L / QS.length; let next = step * 0.5, run = 0;
    for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], dl = Math.hypot(b[1] - a[1], (b[2] - a[2]) * 2.1); while (next <= run + dl && out.length < QS.length) { out.push(lerp(a[0], b[0], (next - run) / dl)); next += step; } run += dl; }
    while (out.length < QS.length) out.push(3.0); return out; })();
  const KT = 1250, KEYS = []; { const rows = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']; rows.forEach((r, j) => { const x0 = (VW - (r.length * 94 + (r.length - 1) * 12)) / 2; [...r].forEach((c, i) => KEYS.push({ c, x: x0 + i * 106, y: KT + 40 + j * 160, w: 94, h: 130 })); });
    KEYS.push({ c: '⇧', x: 16, y: KT + 360, w: 134, h: 130 }, { c: '⌫', x: VW - 150, y: KT + 360, w: 134, h: 130 }, { c: '123', x: 16, y: KT + 520, w: 200, h: 130 }, { c: 'space', x: 228, y: KT + 520, w: 624, h: 130 }, { c: 'go', x: 864, y: KT + 520, w: 200, h: 130 }); }
  const keyAt = (x, y) => { let best = KEYS[0], bd = 1e9; for (const k of KEYS) { const d = Math.hypot(k.x + k.w / 2 - x, k.y + k.h / 2 - y); if (d < bd) { bd = d; best = k; } } return best; };

  function query(t) {
    if (t < 3.4) return QS.slice(0, TYPE.filter((s) => s <= t).length);
    let q = QS; for (const [s, txt] of Q2) if (t >= s && t < 17.4) q = t < s + 0.08 ? '' : txt.slice(0, Math.round(txt.length * seg(t, s + 0.08, s + 0.33)));
    return q;
  }
  function searchBar(t) {
    const q = query(t); card(50, 150, 980, 140, 70, COL.g2); icon('search', 122, 218, 58, 1, { lw: 6, col: COL.mu });
    if (q) T(q, 190, 238, { sz: 52, wt: 500, align: 'left', dir: 'ltr' }); else T('Search', 190, 238, { sz: 52, wt: 500, align: 'left', dir: 'ltr', col: COL.mu });
    const typing = t < 3.42 || Q2.some(([s]) => t > s && t < s + 0.5); if (typing && (t * 2.2) % 1 < 0.6) { ctx.fillStyle = COL.pu; ctx.fillRect(196 + (q ? tw(q, 52, 500) : 0), 196, 5, 60); }
  }
  function chips() { let x = 50; for (const s of ['Near me', 'Open now', 'Delivery']) { const w = tw(s, 34, 500) + 64; card(x, 336, w, 76, 38, null, COL.g3, 3); T(s, x + w / 2, 386, { sz: 34, wt: 500, col: COL.mu, dir: 'ltr' }); x += w + 20; } }
  function suggestions(t) {
    const a = 1 - seg(t, 3.5, 3.68), q = query(t); if (a <= 0 || q.length < 3) return; ctx.save(); ctx.globalAlpha *= a; let j = 0;
    for (const s of SUG) { if (!s.startsWith(q)) continue; const y = 670 + j * 120; if (j === 0 && t > 3.4) { ctx.save(); ctx.globalAlpha *= 1 - seg(t, 3.6, 3.75); ctx.fillStyle = COL.g2; ctx.fillRect(0, y, VW, 120); ctx.restore(); }
      icon('search', 110, y + 60, 42, 1, { lw: 6, col: COL.mu }); T(q, 170, y + 76, { sz: 44, wt: 700, align: 'left', dir: 'ltr' }); T(s.slice(q.length), 170 + tw(q, 44, 700), y + 76, { sz: 44, wt: 500, align: 'left', dir: 'ltr', col: COL.mu });
      ctx.fillStyle = COL.g2; ctx.fillRect(60, y + 119, VW - 120, 2); j++; }
    ctx.restore();
  }
  function keyboard(t) {
    const off = VH * eix(seg(t, 3.45, 3.85)); if (off >= VH - KT) return; ctx.save(); ctx.translate(0, off); ctx.fillStyle = '#121218'; ctx.fillRect(0, KT, VW, VH - KT);
    const last = TYPE.filter((s) => s <= t).pop(), tip = tipAt(t), down = last != null && t - last < 0.13 && tip ? keyAt(tip[0], tip[1]) : null;
    for (const k of KEYS) { const on = k === down; card(k.x, k.y + (on ? 4 : 0), k.w, k.h, 16, on ? COL.g5 : k.c.length > 1 || k.c === '⇧' || k.c === '⌫' ? COL.g2 : COL.g3);
      const lab = k.c === 'space' ? '' : k.c === 'go' ? 'Search' : k.c; if (lab) T(lab, k.x + k.w / 2, k.y + k.h / 2 + 16 + (on ? 4 : 0), { sz: k.c.length > 1 ? 36 : 46, wt: 500, dir: 'ltr', col: k.c.length > 1 && k.c !== '⇧' ? COL.mu : COL.soft }); }
    ctx.restore();
  }

  // ---------- results ----------
  const Y0 = 470, RH = 200, STEP = 222, ORG = ['Another store', 'A marketplace', 'A big retailer', 'Another store', 'A price site', 'Another shop'];
  function lay(t) { const a = eo(seg(t, 6.65, 6.95)) * (1 - eix(seg(t, 11.5, 11.85))), b = eo(seg(t, 17.6, 17.95)), hs = STEP * Math.max(a, b), he = STEP * eo(seg(t, 7.37, 7.67));
    return { sp: Y0, hs, seo: Y0 + hs, he, org: Y0 + hs + he, p2: Y0 + hs + he + 5 * STEP + 20 }; }
  function fav(kind, x, y, col) { circle(x, y, 32, COL.g3); if (kind === 0) circle(x, y, 13, col); else if (kind === 1) { ctx.fillStyle = col; ctx.fillRect(x - 12, y - 12, 24, 24); } else { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y - 15); ctx.lineTo(x + 14, y + 11); ctx.lineTo(x - 14, y + 11); ctx.fill(); } }
  function result(y, o = {}) {
    const x = o.x ?? 50, w = 980; if (o.dash) { ctx.save(); ctx.setLineDash([18, 14]); card(x, y, w, RH, 28, null, COL.g4, 3); ctx.restore(); if (o.ic) icon(o.ic, x + 80, y + RH / 2, 56, 1, { lw: 6, col: COL.mu }); T(o.label, x + (o.ic ? 140 : 60), y + RH / 2 + 13, { sz: 38, wt: 500, col: COL.mu, align: 'left', dir: 'ltr' }); return; }
    shadow(x, y, w, RH, 28, 0.35); card(x, y, w, RH, 28, COL.gr, o.lit ? mix(COL.g3, COL.soft, o.lit) : COL.g3, 2 + 2 * (o.lit || 0));
    if (o.mine) { circle(x + 70, y + 64, 32, COL.g3); circle(x + 62, y + 64, 11, null, COL.soft, 4); bar(x + 76, y + 59, 22, 9, COL.soft); } else fav(o.kind || 0, x + 70, y + 64, COL.g5);
    T(o.label, x + 122, y + 78, { sz: 42, wt: 700, align: 'left', dir: 'ltr', col: o.mine ? COL.soft : mix(COL.mu, COL.soft, 0.5) });
    if (o.ad) { circle(x + 130, y + 112, 7, COL.pu); T('Sponsored', x + 148, y + 122, { sz: 28, wt: 600, align: 'left', dir: 'ltr', col: COL.soft }); bar(x + 300, y + 106, 170, 14, COL.g4); } else bar(x + 122, y + 106, 220, 14, COL.g4);
    bar(x + 40, y + 148, 640, 14, COL.g3); bar(x + 40, y + 174, 460, 14, COL.g3); card(x + w - 170, y + 30, 140, 140, 18, COL.g3);
    if (o.mine) icon('bag', x + w - 100, y + 100, 64, 1, { lw: 6, col: o.lit ? COL.soft : COL.mu });
  }
  function results(t, mini = false) {
    const L = lay(t), off = Q2.filter(([s]) => t >= s && t < 17.4).length, flash = Q2.reduce((m, [s]) => Math.max(m, 1 - Math.abs(t - s - 0.2) / 0.2), 0);
    // sponsored slot
    if (L.hs > 4) { ctx.save(); ctx.beginPath(); ctx.rect(0, L.sp - 6, VW, L.hs); ctx.clip();
      if (t < 8.3 && t < 11.5) result(L.sp, { dash: true, label: 'Sponsored', ic: 'bolt' }); else at(540, L.sp + RH / 2, t > 17 ? 1 : popIn(t, 8.3, 0.5, 1.6), () => result(-RH / 2, { x: -490, mine: true, ad: true, label: 'Your store', lit: t > 17 ? 1 : eo(seg(t, 8.4, 8.7)) }), 0);
      ctx.restore(); }
    // organic slot, the climb, the list
    if (L.he > 4) { ctx.save(); ctx.beginPath(); ctx.rect(0, L.seo - 6, VW, L.he); ctx.clip(); if (t < 11.25) result(L.seo, { dash: true, label: 'Organic', ic: 'arrowUp' }); ctx.restore(); }
    for (let i = 0; i < 5; i++) { const pin = mini ? 1 : eo(seg(t, 3.62 + i * 0.07, 3.95 + i * 0.07)); if (pin <= 0) continue; const tap = i === 0 && !mini ? eo(seg(t, 5.6, 5.75)) * (1 - seg(t, 6.3, 6.6)) : 0;
      ctx.save(); ctx.globalAlpha *= pin * (1 - 0.6 * flash); result(L.org + i * STEP + (1 - pin) * 50, { label: ORG[(i + off) % ORG.length], kind: (i + off) % 3, lit: tap }); ctx.restore(); }
    if (!mini && t > 3.9 && t < 10.6) { const y = L.p2; ctx.fillStyle = COL.g3; ctx.fillRect(50, y + 26, 340, 3); ctx.fillRect(690, y + 26, 340, 3); T('Page 2', 540, y + 38, { sz: 32, wt: 600, col: COL.mu, dir: 'ltr' });
      ctx.save(); ctx.globalAlpha *= 0.6; result(y + 70, { dash: true, label: 'Your store' }); ctx.restore(); }
    if (t >= 10.6) { const u = eio(seg(t, 10.6, 11.25)), y = lerp(L.p2 + 70, L.seo, u), s = 1 + 0.05 * Math.sin(Math.PI * u); at(540, y + RH / 2, s, () => result(-RH / 2, { x: -490, mine: true, label: 'Your store', lit: mini ? 1 : eo(seg(t, 11.0, 11.3)) }), 0); }
    if (!mini) ripple(300, L.org + 100, t, 5.6, COL.soft, 20, 130);
  }
  function drawUI(t) {
    card(0, 0, VW, VH, 70, COL.ob); searchBar(t); chips(); if (t > 3.55) results(t); suggestions(t); keyboard(t);
    if (t > 3.38 && t < 3.9) ripple(163, 742, t, 3.4, COL.soft, 18, 110);
  }

  // ---------- the store's page ----------
  const PR = { x: 40, y: 580, w: 1000, h: 1290 }, PH = { x: 110, y: 620, w: 610, h: 1200 };
  const lerpR = (A, B, k) => ({ x: lerp(A.x, B.x, k), y: lerp(A.y, B.y, k), w: lerp(A.w, B.w, k), h: lerp(A.h, B.h, k) });
  function page(t, a) {   // drawn at PR's top-left in screen pixels (the rect clips it)
    if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(PR.x, PR.y);
    const lb = eo(seg(t, 14.88, 15.15)) * (1 - seg(t, 15.4, 15.6)); if (lb > 0) { ctx.fillStyle = COL.soft; ctx.fillRect(0, 0, 1000 * lb, 10); }
    circle(66, 82, 18, null, COL.soft, 5); bar(90, 76, 36, 13, COL.soft); T('Your store', 146, 98, { sz: 44, wt: 700, align: 'left', dir: 'ltr' }); icon('cart', 920, 84, 54, 1, { lw: 6, col: COL.mu });
    ctx.fillStyle = COL.g3; ctx.fillRect(40, 150, 920, 2);
    T('Questions', 40, 218, { sz: 30, wt: 600, col: COL.mu, align: 'left', dir: 'ltr' });
    const qa = eo(seg(t, 13.4, 13.7)); ctx.save(); ctx.globalAlpha *= qa; ctx.translate(0, (1 - qa) * 30); card(40, 246, 920, 116, 32, COL.g2); T('Which size should I pick?', 84, 318, { sz: 40, wt: 600, align: 'left', dir: 'ltr' }); ctx.restore();
    const A1 = 'Measure your foot, then match it', A2 = 'to the size guide on this page.', n = Math.round((A1.length + A2.length) * seg(t, 13.75, 14.45));
    if (n > 0) { card(40, 382, 920, 170, 32, null, COL.g3, 3); T(A1.slice(0, n), 84, 452, { sz: 38, wt: 500, align: 'left', dir: 'ltr', col: COL.soft }); if (n > A1.length) T(A2.slice(0, n - A1.length), 84, 506, { sz: 38, wt: 500, align: 'left', dir: 'ltr', col: COL.soft }); }
    card(40, 600, 920, 400, 32, COL.g2); card(70, 630, 340, 340, 24, COL.g3); icon('bag', 240, 800, 150, 1, { lw: 7, col: COL.mu });
    T('Running shoes', 450, 700, { sz: 44, wt: 700, align: 'left', dir: 'ltr' }); bar(450, 740, 420, 14, COL.g4); bar(450, 770, 300, 14, COL.g4);
    ['S', 'M', 'L'].forEach((s, i) => { card(450 + i * 100, 830, 84, 84, 20, i === 1 ? COL.g4 : null, COL.g4, 3); T(s, 492 + i * 100, 886, { sz: 36, wt: 600, dir: 'ltr' }); });
    const fc = eix(seg(t, 16.2, 16.55));   // the long form folds away into one button
    if (fc < 1) ['Create an account', 'Confirm your email', 'Choose delivery'].forEach((s, i) => { const y = 1040 + i * 80 - fc * (i * 80); ctx.save(); ctx.globalAlpha *= 1 - fc; card(40, y, 920, 64, 18, COL.g2, COL.g3, 2); T(s, 74, y + 43, { sz: 30, wt: 500, col: COL.mu, align: 'left', dir: 'ltr' }); ctx.restore(); });
    const bp = back(seg(t, 16.35, 16.75), 1.6), tap = Math.sin(Math.PI * seg(t, 16.92, 17.12)) * 0.04; if (bp > 0) at(500, 1115, bp * (1 - tap), () => { card(-460, -65, 920, 130, 65, COL.pu); T('Buy now', 0, 18, { sz: 50, wt: 700, dir: 'ltr' }); });
    ripple(620, 1115, t, 16.92, COL.soft, 20, 140);
    badge('bubble', 940, 246, 40, t, 13.4, { disc: COL.gr, ring: COL.g4, lw: 6 }); badge('bolt', 940, 30, 40, t, 15.33, { disc: COL.gr, ring: COL.g4, lw: 6 });
    badge('cart', 940, 1050, 40, t, 16.44, { disc: COL.gr, ring: COL.g4, lw: 6 }); badge('check', 860, 1115, 34, t, 17.0, { disc: COL.soft, ring: COL.soft, col: COL.ob, lw: 8 });
    if (t > 14.85 && t < 15.2) { const sk = 1 - seg(t, 14.95, 15.2); ctx.globalAlpha *= sk; card(0, 150, 1000, 1140, 0, COL.gr); for (const [y, w] of [[240, 920], [390, 920], [600, 920], [1040, 920]]) card(40, y, w, 110, 26, COL.g2); }
    ctx.restore();
  }
  function miniList(t, R, a) {
    if (a <= 0) return; const sc = R.w / VW; ctx.save(); ctx.globalAlpha *= a; ctx.translate(R.x, R.y); ctx.scale(sc, sc); ctx.translate(0, -110); searchBar(t); chips(); results(t, true); ctx.restore();
  }

  const lin = (p) => p, C0 = { x: 540, y: 580, z: 1 };
  const CAM = [[4.25, C0], [4.5, C0, lin], [5.1, { x: 540, y: 1150, z: 1 }], [5.22, { x: 540, y: 1150, z: 1 }, lin], [5.5, C0], [8.2, C0, lin], [8.7, { x: 540, y: 640, z: 1.06 }], [10.2, { x: 540, y: 645, z: 1.06 }, lin], [10.6, C0], [T_TAMM, C0, lin]];

  async function draw(t) {
    if (t < 4.25) {   // the phone: footage, our screen, the thumb in front; then the camera flies into the screen
      const k = Math.max(1, Math.min(TRACK.phone.length, fno(t + 0.3))), [rx, ry, rw, rh] = TRACK.phone[k - 1], Rc = { x: rx, y: ry + BY, w: rw, h: rh };
      const kz = eix(seg(t, 3.5, 4.25)), S = Math.pow(1080 / Rc.w, kz), ox = lerp(Rc.x, 0, kz), oy = lerp(Rc.y, 380, kz), va = 1 - seg(t, 3.7, 4.15), ta = 1 - seg(t, 3.55, 3.85);
      const vid = () => { ctx.translate(ox, oy); ctx.scale(S, S); ctx.translate(-Rc.x, -Rc.y + BY); };
      if (va > 0) { const im = await frameImg('phone', k); ctx.save(); vid(); ctx.globalAlpha = va; ctx.drawImage(im, 0, 0, W, H); const g = ctx.createLinearGradient(0, 0, 0, 220); g.addColorStop(0, COL.ob); g.addColorStop(1, 'rgba(9,9,13,0)'); ctx.fillStyle = g; ctx.fillRect(0, -BY - 10, W, BY + 230); ctx.restore(); }
      ctx.save(); ctx.translate(ox, oy); ctx.scale((S * Rc.w) / VW, (S * Rc.h) / VH); rr(0, 0, VW, VH, 70); ctx.clip(); drawUI(t); ctx.restore();
      if (ta > 0 && t > 0.1) { const th = await frameImg('phone_thumb', k, 'png'); ctx.save(); vid(); ctx.globalAlpha = ta; ctx.drawImage(th, 0, 0, W, H); ctx.restore(); }
    } else {
      const pk = eix(seg(t, 12.95, 13.45)), c = kf(t, CAM);
      if (pk < 1) await world(c, async () => drawUI(t));
      if (t > 12.9) {
        const L = lay(t), [sx0, sy0] = toScreen(c, 50, L.seo), src = { x: sx0, y: sy0, w: 980 * c.z, h: RH * c.z }, mk = eix(seg(t, 17.4, 17.85));
        ctx.fillStyle = `rgba(9,9,13,${pk})`; ctx.fillRect(0, 0, W, H); grid({ x: 540, y: 960, z: 1 }, seg(t, 17.3, 17.8));
        const R = mk > 0 ? lerpR(PR, PH, mk) : lerpR(src, PR, pk), rad = lerp(28, 40, pk) + 24 * mk;
        shadow(R.x, R.y, R.w, R.h, rad, 0.5); card(R.x, R.y, R.w, R.h, rad, mk > 0.5 ? COL.ob : COL.gr, mk > 0 ? mix(COL.g3, COL.g4, mk) : COL.g3, 3 + 3 * mk);
        ctx.save(); rr(R.x, R.y, R.w, R.h, rad); ctx.clip(); page(t, seg(pk, 0.55, 1) * (1 - seg(t, 17.4, 17.62))); miniList(t, R, seg(t, 17.6, 17.9)); ctx.restore();
      }
    }
    tamm(t, 880, 1880, 430, [[5.45, 'thinking']], { out: 7.6 });
    tamm(t, 905, 1840, 480, [[17.8, 'explaining']], { out: T_TAMM - 0.25 });
    // captions
    if (t < 2.9) { slam('Someone is searching', 540, 380, t, 0, { at: cueAt(0, 3), sz: 88, t1: 2.5 }); kline('for what you sell.', 540, 490, t, 0, { sz: 70, at: cueAt(3, 4), hi: [3], t1: 2.5 }); }
    if (t > 2.55 && t < 4.0) slam('Right now.', 540, 450, t, 0, { at: [2.7, 3.0], sz: 150, hi: [1], t1: 3.55 });
    if (t > 3.6) { const sa = seg(t, 3.7, 4.1) * (1 - seg(t, T_TAMM - 0.3, T_TAMM)); ctx.fillStyle = `rgba(9,9,13,${sa})`; ctx.fillRect(0, 0, W, 520); scrim(520, 600, sa); }
    const C = [[[{ s: 'Will they find you…', i: 9, hi: [3] }, { s: 'or someone else?', i: 13, hi: [1] }], 6.3], [[{ s: 'Show up two ways.', i: 16, hi: [2, 3] }], 7.95],
      [[{ s: 'Search ads,', i: 20, hi: [0, 1] }, { s: "for today's search.", i: 22, hi: [1] }], 10.2], [[{ s: 'SEO,', i: 25, hi: [0] }, { s: 'for every search after.', i: 26, hi: [1] }], 12.9],
      [[{ s: 'Answer the question.', i: 30, hi: [0] }], 14.5], [[{ s: 'Load fast.', i: 33, hi: [1] }], 15.85], [[{ s: 'Make buying easy.', i: 35, hi: [2] }], 17.45],
      [[{ s: 'Be there', i: 38 }, { s: 'when they look.', i: 40, hi: [2] }], T_TAMM - 0.3]];
    for (const [L, t1] of C) if (t > wt(L[0].i) - 0.2 && t < t1 + 0.5) caps(L, t, t1, { y: 400 });
    if (t >= T_TAMM - 0.3) { ctx.fillStyle = `rgba(9,9,13,${0.82 * eo(seg(t, T_TAMM - 0.3, T_TAMM + 0.1))})`; ctx.fillRect(0, 0, W, H); stampTamm(t, T_TAMM, 540, 880);
      tamm(t, 540, 1730, 440, [[T_TAMM + 0.15, 'gotit']]); }
  }

  function score(k) {
    const { osc, noise, stab, pad, pluck, kick, hat, clap, snap, bass, whoosh, swish, hit, thud, pop, tick, chime, riser, RT } = k, B = 0.5, CHS = ['Am7', 'Fmaj7', 'C', 'G'];
    pad(0, 'Am7', 3.4, 0.028, 0.5); TYPE.forEach((s) => k.key(s, 0.12)); [0.2, 0.6, 0.84].forEach((t) => tick(t, 1500, 0.04));
    osc('triangle', 440, 440, 2.7, 0.3, 0.05); hit(3.0, 0.6, 100); stab(3.0, 'Am7', 0.05, 0.5); pop(3.4, 800, 0.1); tick(3.4, 2400, 0.05);
    whoosh(3.45, 0.8, 0.4, true); for (let i = 0; i < 5; i++) tick(3.62 + i * 0.07, 1800 + i * 150, 0.04);
    const groove = (t0, t1, lite) => { for (let t = t0; t < t1 - 0.01; t += B) { const n = Math.round((t - t0) / B), ch = CHS[Math.floor(n / 4) % 4];
      kick(t, lite ? 0.45 : 0.75); hat(t + B / 2, 0.06); if (!lite && n % 2 === 1) clap(t, 0.15); bass(t + B / 2, RT[ch], 0.2, 0.18); if (n % 4 === 0) pad(t, ch, B * 4, 0.02, 0.5); } };
    groove(4.3, 6.4, true); whoosh(4.5, 0.6, 0.25, false); whoosh(5.22, 0.3, 0.25, true); pop(5.6, 520, 0.1); osc('triangle', 330, 165, 5.69, 0.4, 0.05);
    swish(6.65, 0.3, 0.2, -0.4); pop(6.8, 640, 0.08); swish(7.37, 0.3, 0.2, 0.4); pop(7.5, 760, 0.08);
    groove(7.5, 13.0, false);
    pop(8.3, 700, 0.12); chime(8.4, 1046.5, 0.05); [9.26, 9.5, 9.74].forEach((t, i) => tick(t, i % 2 ? 1500 : 1900, 0.05));
    riser(10.55, 11.25, 0.16); pop(11.25, 880, 0.12); chime(11.3, 1318.5, 0.06); osc('triangle', 220, 220, 11.5, 0.4, 0.04);
    Q2.forEach(([s]) => { for (let j = 0; j < 5; j++) k.key(s + 0.1 + j * 0.05, 0.1); pop(s + 0.36, 600, 0.06); });
    whoosh(12.95, 0.5, 0.3, true); pop(13.4, 700, 0.1); for (let j = 0; j < 8; j++) k.key(13.78 + j * 0.08, 0.08);
    groove(13.5, 17.4, false);
    swish(14.88, 0.25, 0.3, 0); chime(15.15, 1568, 0.05); pop(15.33, 900, 0.1);
    swish(16.2, 0.35, 0.25, 0); pop(16.44, 640, 0.1); thud(16.4, 0.3); pop(16.92, 900, 0.12); chime(17.0, 1046.5, 0.06); [523.25, 659.25, 783.99].forEach((f, i) => pluck(17.02 + i * 0.06, f, 0.05, (i - 1) * 0.3));
    whoosh(17.4, 0.5, 0.3, false); pad(17.6, 'Fmaj7', 1.6, 0.03);
    k.close(T_TAMM, T_WIPE, 18.9);
  }
  return { DUR, T_TAMM, T_WIPE, COVER: 2.85, tag: 'Search', images: ['tamm_thinking.png', 'tamm_explaining.png', 'tamm_gotit.png'], draw, score };
})();
const REEL = M4;
