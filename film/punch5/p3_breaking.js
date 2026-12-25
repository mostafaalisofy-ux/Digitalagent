// Punch5 · 3 «عاجل» (Arabic, breaking news). A news bulletin about you: a customer searched your name and ended up at your
// competitor's, because the competitor advertises on your name and its ad shows above you. The fix: advertise on your own
// name before anyone else does, and search your name today to see who is above you.
// Footage (Pexels, hands only): a phone held up in front of a bookshelf, its green screen tracked; our search page laid in.
// A generic search page (no search engine's name or logo on screen); «اسم براندك» stands for the viewer's brand.
'use strict';
const T_TAMM = wt(38), T_WIPE = T_TAMM + 1.25;
const S1 = wt(1) - 0.25, S2 = wt(9) - 0.15, S4 = wt(17) - 0.15, S5 = wt(20) - 0.15, S6 = wt(21) - 0.1, S7 = wt(30) - 0.15, CL = wt(37) - 0.15;
const UW = 540, UH = 1170, UR = 64, US = 2, QT = 'اسم براندك';
const TY1 = [wt(2), wt(4) + 0.1], GO1 = wt(5) + 0.02, TY7 = [wt(31), wt(33) + 0.1], GO7 = wt(34) + 0.02;
let UIC, TAMM;

// ---------- the phone's screen (UW x UH units, drawn at 2x into UIC, clipped to its rounded corners) ----------
function ui(fn) {
  const g = UIC.getContext('2d'); g.setTransform(US, 0, 0, US, 0, 0); g.clearRect(0, 0, UW, UH);
  withCtx(g, () => { ctx.save(); rr(0, 0, UW, UH, UR); ctx.clip(); fn(); ctx.restore(); });
}
function statusBar(dark) {
  const c = dark ? COL.soft : COL.ob;
  T('9:41', 76, 58, { sz: 25, wt: 700, col: c, dir: 'ltr' });
  ctx.save(); ctx.fillStyle = c; for (let i = 0; i < 4; i++) ctx.fillRect(UW - 154 + i * 9, 52 - (i + 1) * 4.6, 6, (i + 1) * 4.6);
  ctx.strokeStyle = c; ctx.lineWidth = 2.2; rr(UW - 106, 35, 44, 21, 6); ctx.stroke(); ctx.fillRect(UW - 102, 39, 30, 13); ctx.fillRect(UW - 59, 41, 3.5, 9); ctx.restore();
  ctx.fillStyle = '#000'; rr(UW / 2 - 64, 20, 128, 38, 19); ctx.fill();   // our island over the phone's own
}
function searchBar(y, t, o) {   // o.q typed to fraction o.p; o.caret, o.focus, o.ph (placeholder)
  card(26, y, UW - 52, 74, 37, '#FFFFFF', o.focus ? COL.pu : '#DAD7E0', o.focus ? 3 : 2);
  icon('search', UW - 66, y + 37, 34, 1, { col: COL.ob, lw: 3.5 });
  const s = QT.slice(0, Math.floor(QT.length * clamp(o.p ?? 1) + 0.001));
  if (s) T(s, UW - 104, y + 48, { sz: 32, wt: 600, col: COL.ob, align: 'right' });
  else if (o.ph) T('ابحث', UW - 104, y + 48, { sz: 30, wt: 500, col: '#A9A6B2', align: 'right' });
  if (o.caret && Math.floor(t * 2.4) % 2 === 0) { ctx.fillStyle = COL.pu; ctx.fillRect(UW - 110 - (s ? tw(s, 32, 600) : 0), y + 17, 3, 40); }
}
function tabs(y) {
  let x = UW - 40;
  ['الكل', 'صور', 'فيديو', 'أخبار'].forEach((s, i) => { const w = tw(s, 23, i ? 500 : 700); T(s, x, y, { sz: 23, wt: i ? 500 : 700, col: i ? '#77747F' : COL.ob, align: 'right' }); if (!i) { ctx.fillStyle = COL.ob; ctx.fillRect(x - w, y + 13, w, 4); } x -= w + 34; });
  ctx.fillStyle = '#E4E1E9'; ctx.fillRect(0, y + 17, UW, 2);
}
const AD_THEM = { site: 'منافسك', letter: 'م', ad: true, lines: ['تدوّر على اسم براندك؟', 'عندنا بسعر أقل'], desc: 'توصيل اليوم · عروض لفترة محدودة', links: ['تسوّق الآن', 'العروض'] };
const AD_YOU = { site: 'اسم براندك', letter: 'ا', ad: true, fav: COL.pu, lines: ['اسم براندك | الموقع الرسمي', 'اطلب مباشرة من المصدر'], desc: 'كل منتجاتنا في مكان واحد', links: ['تسوّق الآن', 'تواصل معنا'] };
const SITE_YOU = { site: 'اسم براندك', letter: 'ا', fav: COL.pu, sub: 'الموقع الرسمي', lines: ['اسم براندك'], desc: 'الرئيسية · المنتجات · من نحن' };
const MYST = { mystery: true };
function block(b, y, t) {   // a result in the list (an ad: about 260 units tall; a site: about 170)
  const R = UW - 34;
  if (b.mystery) {   // an ad above you, its name hidden: who is it?
    circle(R - 20, y + 24, 20, '#CFCBD8'); bar(R - 52 - 150, y + 8, 150, 20, '#CFCBD8');
    T('إعلان', R - 52, y + 49, { sz: 20, wt: 700, col: COL.ob, align: 'right' });
    bar(R - 330, y + 80, 330, 28, '#D9D6E0'); bar(R - 240, y + 122, 240, 28, '#D9D6E0'); bar(R - 380, y + 170, 380, 18, '#E4E1E9'); bar(R - 150, y + 206, 150, 40, '#E4E1E9');
    const p = popIn(t, wt(35) - 0.04, 0.45, 2.2); if (p > 0) at(104, y + 126, p, () => { circle(0, 0, 72, COL.gr); T('؟', 0, 34, { sz: 100, wt: 700 }); });
    return;
  }
  circle(R - 20, y + 24, 20, b.fav || COL.gr); T(b.letter, R - 20, y + 32, { sz: 22, wt: 700, col: COL.soft });
  T(b.site, R - 52, y + 21, { sz: 24, wt: 700, col: COL.ob, align: 'right' });
  T(b.ad ? 'إعلان' : b.sub, R - 52, y + 49, { sz: 20, wt: b.ad ? 700 : 500, col: b.ad ? COL.ob : '#77747F', align: 'right' });
  b.lines.forEach((s, i) => T(s, R, y + 102 + i * 40, { sz: 31, wt: 700, col: COL.ob, align: 'right' }));
  let yy = y + 102 + b.lines.length * 40; T(b.desc, R, yy, { sz: 22, wt: 500, col: '#5E5B66', align: 'right' }); yy += 24;
  if (b.links) { let x = R; for (const s of b.links) { const w = tw(s, 22, 600) + 36; card(x - w, yy, w, 46, 23, '#FFFFFF', '#DAD7E0', 2); T(s, x - w / 2, yy + 31, { sz: 22, wt: 600, col: COL.ob }); x -= w + 12; } }
}
function plain(y) { const R = UW - 34; circle(R - 20, y + 24, 20, '#DAD7E0'); bar(R - 200, y + 12, 150, 18, '#DAD7E0'); bar(R - 360, y + 72, 360, 24, '#E4E1E9'); bar(R - 440, y + 112, 440, 18, '#ECEAF0'); }
function skeleton(y, t) { for (let i = 0; i < 4; i++) { ctx.save(); ctx.globalAlpha = 0.55 + 0.3 * Math.sin(t * 14 - i); plain(y + i * 160); ctx.restore(); } }
// the search page: o = {p, caret, focus, ph, items: [[block, y, dx, alpha]], skel, rest (y of plain results)}
function page(t, o) {
  ctx.fillStyle = COL.soft; ctx.fillRect(0, 0, UW, UH); statusBar(false);
  searchBar(88, t, o); tabs(206);
  if (o.skel) skeleton(250, t);
  if (o.rest) for (let i = 0; i < 3; i++) plain(o.rest + i * 160);
  for (const [b, y, dx = 0, a = 1] of o.items || []) { if (a <= 0) continue; ctx.save(); ctx.globalAlpha *= a; ctx.translate(dx, 0); ctx.fillStyle = COL.soft; ctx.fillRect(0, y - 8, UW, b.links || b.mystery ? 272 : 180); block(b, y, t); ctx.restore(); }
  ctx.fillStyle = COL.ob; rr(UW / 2 - 70, UH - 24, 140, 8, 4); ctx.fill();
}
function theirSite(t, t0) {   // where the customer ended up: the competitor's order confirmation
  ctx.fillStyle = COL.soft; ctx.fillRect(0, 0, UW, UH); ctx.fillStyle = COL.gr; ctx.fillRect(0, 0, UW, 160); statusBar(true);
  T('منافسك', UW - 36, 130, { sz: 36, wt: 700, align: 'right' }); icon('cart', 62, 114, 48, 1, { col: COL.soft, lw: 3.5 });
  const p = popIn(t, t0, 0.45, 2); if (p > 0) at(UW / 2, 420, p, () => circle(0, 0, 96, COL.gr));
  check(UW / 2, 424, 76, seg(t, t0 + 0.08, t0 + 0.5), COL.soft, 12);
  const a = eo(seg(t, t0 + 0.15, t0 + 0.45));
  T('شكراً لطلبك!', UW / 2, 612, { sz: 46, wt: 700, col: COL.ob, a }); T('طلبك في الطريق إليك', UW / 2, 664, { sz: 26, wt: 500, col: '#77747F', a });
  card(34, 734, UW - 68, 240, 26, '#FFFFFF', '#E4E1E9', 2);
  for (let i = 0; i < 3; i++) { bar(UW - 64 - 180, 780 + i * 62, 180, 22, '#D9D6E0'); bar(64, 780 + i * 62, 80, 22, '#E4E1E9'); }
  ctx.fillStyle = COL.ob; rr(UW / 2 - 70, UH - 24, 140, 8, 4); ctx.fill();
}
function lockScreen() {   // your phone, meanwhile: nothing
  const g = ctx.createLinearGradient(0, 0, 0, UH); g.addColorStop(0, '#24232D'); g.addColorStop(1, '#0B0B10'); ctx.fillStyle = g; ctx.fillRect(0, 0, UW, UH);
  statusBar(true);
  T('اليوم', UW / 2, 200, { sz: 30, wt: 500, col: COL.mu }); T('9:41', UW / 2, 346, { sz: 150, wt: 600, dir: 'ltr' });
  card(40, 520, UW - 80, 120, 30, 'rgba(245,243,250,0.07)'); T('لا توجد إشعارات', UW / 2, 592, { sz: 30, wt: 500, col: COL.mu });
  circle(98, UH - 128, 42, 'rgba(245,243,250,0.1)'); circle(UW - 98, UH - 128, 42, 'rgba(245,243,250,0.1)');
  ctx.fillStyle = COL.soft; rr(UW / 2 - 70, UH - 24, 140, 8, 4); ctx.fill();
}
// the measured spot of «اسم براندك» inside the competitor's first headline line (UI units: x0, x1, baseline)
const nameInAd = (y) => { const R = UW - 34; return [R - tw('تدوّر على اسم براندك؟', 31, 700), R - tw('تدوّر على ', 31, 700), y + 102]; };

// ---------- the news package ----------
function liveChip(t, place) {
  const x1 = 1012, y = 152, w = tw('مباشر', 34, 700) + 78;
  card(x1 - w, y - 31, w, 62, 31, 'rgba(23,23,30,0.94)');
  if (Math.floor(t * 1.6) % 2 === 0) circle(x1 - 30, y, 9, COL.pu);
  T('مباشر', x1 - 52, y + 12, { sz: 34, wt: 700, align: 'right' });
  T(place, x1 - w - 22, y + 12, { sz: 32, wt: 600, align: 'right' });
}
function tag(s, t, t0) {   // the purple tag on the headline box's corner
  const p = eo5(seg(t, t0, t0 + 0.32)); if (p <= 0) return; const w = Math.max(190, tw(s, 44, 700) + 64);
  ctx.save(); ctx.fillStyle = COL.pu; ctx.fillRect(1020 - w * p, 250, w * p, 68); ctx.beginPath(); ctx.rect(1020 - w * p, 250, w * p, 68); ctx.clip();
  T(s, 1020 - w / 2, 300, { sz: 44, wt: 700 }); ctx.restore();
}
function headline(t, t0, t1, L) {   // the box under the tag: the narration, word by word
  const p = eo5(seg(t, t0, t0 + 0.4)), q = ei(seg(t, t1 - 0.2, t1)); if (p <= 0 || q >= 1) return;
  const h = 46 + L.length * 98, w = 960 * p;
  ctx.save(); ctx.globalAlpha *= 1 - q; ctx.fillStyle = 'rgba(9,9,13,0.9)'; ctx.fillRect(1020 - w, 318, w, h);
  ctx.beginPath(); ctx.rect(1020 - w, 318, w, h); ctx.clip();
  caps(L, t, t1 - 0.3, { x: 988, align: 'right', y: 318 + 90, sz: 70, lh: 98, maxw: 900 }); ctx.restore();
}
const TICK = ['منافسك يعلن على اسمك', 'إعلانه يطلع فوق موقعك', 'الحل: أعلن إنت على اسمك', 'دوّر على اسمك اليوم'];
function ticker(t, a = 1) {   // reads right to left, so it crawls to the right
  if (a <= 0) return; const y0 = 1700, h = 72, LW = 170, gap = 74, ws = TICK.map((s) => tw(s, 32, 500)), tot = ws.reduce((s, w) => s + w + gap, 0), o = (t * 120) % tot;
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = 'rgba(23,23,30,0.95)'; ctx.fillRect(0, y0, W, h);
  ctx.save(); ctx.beginPath(); ctx.rect(0, y0, W - LW, h); ctx.clip();
  for (let k = 0; k < 3; k++) { let x = W - LW + o - k * tot; TICK.forEach((s, i) => { T(s, x, y0 + 47, { sz: 32, wt: 500, align: 'right' }); x -= ws[i]; ctx.fillStyle = COL.pu; ctx.fillRect(x - gap / 2 - 5, y0 + 31, 10, 10); x -= gap; }); }
  ctx.restore(); ctx.fillStyle = COL.soft; ctx.fillRect(W - LW, y0, LW, h); T('عاجل', W - LW / 2, y0 + 48, { sz: 34, wt: 700, col: COL.ob }); ctx.restore();
}
function note(s, x1, y, t, t0, o = {}) {   // a callout: a dark card, its edge on the reading side purple (or grey); x1 = right edge
  const p = eo5(seg(t, t0, t0 + 0.35)), q = o.t1 != null ? ei(seg(t, o.t1, o.t1 + 0.25)) : 0; if (p <= 0 || q >= 1) return;
  const sz = o.sz || 40, w = tw(s, sz, 700) + 64, h = sz * 1.75;
  ctx.save(); ctx.globalAlpha *= p * (1 - q); ctx.translate((p - 1) * 40, 0);
  card(x1 - w, y - h / 2, w, h, 12, 'rgba(9,9,13,0.95)'); ctx.fillStyle = o.edge || COL.pu; ctx.fillRect(x1 - 9, y - h / 2, 9, h);
  T(s, x1 - 32, y + sz * 0.36, { sz, wt: 700, align: 'right' }); ctx.restore();
}
function corners(x0, y0, x1, y1, p, L = 54, lw = 8) {   // purple corner brackets that close in
  if (p <= 0) return; const k = lerp(1.18, 1, eo5(p)), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k); ctx.translate(-cx, -cy); ctx.globalAlpha *= clamp(p * 3); ctx.strokeStyle = COL.pu; ctx.lineWidth = lw; ctx.lineCap = 'square';
  for (const [x, y, sx, sy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x1, y1, -1, -1], [x0, y1, 1, -1]]) { ctx.beginPath(); ctx.moveTo(x + sx * L, y); ctx.lineTo(x, y); ctx.lineTo(x, y + sy * L); ctx.stroke(); }
  ctx.restore();
}
const qbox = (Q, u0, v0, u1, v1) => { const P = [inQuad(Q, u0, v0), inQuad(Q, u1, v0), inQuad(Q, u1, v1), inQuad(Q, u0, v1)], xs = P.map((p) => p[0]), ys = P.map((p) => p[1]); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; };

// ---------- the footage ----------
function cam(s, cx, cy, X, Y) { return { s, cx: clamp(cx, X / s, 1080 - (W - X) / s), cy: clamp(cy, Y / s, 1920 - (H - Y) / s), x: X, y: Y }; }
function qcenter(k, r = 6) { let x = 0, y = 0, n = 0; for (let j = k - r; j <= k + r; j++) { const q = quadOf('hold', j); x += (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4; y += (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4; n++; } return [x / n, y / n]; }
// the phone in the hand at footage time lt; c = {s, f (how much the camera follows the phone), X, Y (where the phone's centre lands)}
async function feed(lt, c, drawUI) {
  const k = fno(lt), qc = qcenter(k), v = await view('hold', lt, cam(c.s, lerp(540, qc[0], c.f), lerp(960, qc[1], c.f), c.X ?? 540, c.Y));
  drawUI(); const Q = quadOf('hold', v.k).map(v.map); drawInQuad(UIC, Q, 8, 12); return Q;
}
function package_(t, place, tg, h0, h1, L, tag0 = h0) {
  scrim(0, 700, 0.6); scrim(H, H - 420, 0.55);
  liveChip(t, place); headline(t, h0, h1, L); tag(tg, t, tag0); ticker(t);
}

// ---------- scenes ----------
function sting(t) {   // «عاجل»: a band, then it shrinks into the tag while the dark panels open on the feed
  const m = eio(seg(t, S1 - 0.34, S1)), open = eio(seg(t, S1 - 0.3, S1 + 0.02));
  if (open < 1) { ctx.fillStyle = COL.ob; ctx.fillRect(-open * 540, 0, 540, H); ctx.fillRect(540 + open * 540, 0, 540, H); }
  if (m < 0.02) {   // furniture under the band
    const a = 1 - seg(t, S1 - 0.42, S1 - 0.32); ctx.save(); ctx.globalAlpha = a;
    pill('نشرة خاصة', 540, 1200, t, 0.42, { align: 'center', sz: 38 });
    ctx.fillStyle = COL.g3; ctx.fillRect(140, 790, 800 * eo5(seg(t, 0.1, 0.5)), 3); ctx.fillRect(940 - 800 * eo5(seg(t, 0.14, 0.54)), 1130, 800 * eo5(seg(t, 0.14, 0.54)), 3);
    ctx.restore();
  }
  const a = eo5(seg(t, 0.04, 0.3)), x1 = lerp(W, 1020, m), x0 = lerp(W - W * a, 830, m), y0 = lerp(830, 250, m), y1 = lerp(1090, 318, m);
  if (a <= 0) return;
  const [sx, sy] = shake(t, [wt(0) - 0.05], 14, 0.3);
  ctx.save(); ctx.translate(sx * (1 - m), sy * (1 - m)); ctx.fillStyle = mix(COL.soft, COL.pu, m); ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  if (m < 1) { ctx.fillStyle = COL.pu; ctx.fillRect(x1 - 26 * (1 - m), y0, 26 * (1 - m), y1 - y0); }
  ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
  const p = seg(t, wt(0) - 0.05, wt(0) + 0.17), k = lerp(1.5, 1, back(p, 1.3)), sz = lerp(240, 44, m), cx = (x0 + x1) / 2 - 13 * (1 - m), cy = (y0 + y1) / 2;
  if (p > 0) { ctx.translate(cx, cy); ctx.scale(k, k); T('عاجل', 0, sz * 0.36, { sz, wt: 700, col: mix(COL.ob, COL.soft, m), a: clamp(p * 4) }); }
  ctx.restore();
}
async function sceneOpen(t) {   // 0 → S2: the sting, then the feed: typed, searched, tapped, bought (at the competitor's)
  const tap = wt(6), slide = eio(seg(t, tap + 0.08, tap + 0.42)) - eio(seg(t, S2 - 0.05, S2 + 0.25));
  if (t > S1 - 0.35) {
    const c = kf(t, [[S1 - 0.35, { s: 1, f: 0, Y: 960 }], [S1 + 0.85, { s: 1.48, f: 1, Y: 1340 }, eio], [S2, { s: 1.55, f: 1, Y: 1365 }, (u) => u]]);
    await feed(t - (S1 - 0.35), c, () => ui(() => {
      if (slide < 1) { ctx.save(); ctx.translate(slide * UW, 0);
        const sk = t >= GO1 && t < GO1 + 0.22, res = t >= GO1 + 0.22;
        page(t, { p: seg(t, TY1[0], TY1[1]), caret: t < GO1, ph: t < TY1[0], items: res ? [[AD_THEM, 246, 0, eo(seg(t, GO1 + 0.22, GO1 + 0.4))], [SITE_YOU, 520, 0, eo(seg(t, GO1 + 0.3, GO1 + 0.48))]] : [], skel: sk, rest: res ? 720 : 0 });
        ripple(UW / 2 + 40, 350, t, tap - 0.03, COL.pu, 14, 84); ctx.restore(); }
      if (slide > 0) { ctx.save(); ctx.translate((slide - 1) * UW, 0); theirSite(t, wt(8) - 0.05); ctx.restore(); }
    }));
    package_(t, 'نتائج البحث', 'عاجل', S1 + 0.12, S2 + 0.2, [{ s: 'عميل كتب اسمك في جوجل،', i: 1 }, { s: 'ودخل عند منافسك.', i: 6, hi: [2] }], t < S1 ? 1e9 : S1 - 1);
  } else { ctx.fillStyle = COL.ob; ctx.fillRect(0, 0, W, H); }
  if (t < S1 + 0.05) { sting(t); ticker(t, eo(seg(t, 0.15, 0.5))); }
}
// the analysis board: the search page, large, annotated
const BX = 130, BY = 560, BK = 820 / UW, BV = 764;   // card origin, scale (canvas px per UI unit), visible UI height (from y 70)
const B = (ux, uy) => [BX + ux * BK, BY + (uy - 70) * BK];
async function sceneBoard(t) {   // S2 → S4: dive into the screen, then «التفاصيل»
  const push = eio(seg(t, wt(15) - 0.1, wt(15) + 0.35));
  const drawPage = () => ui(() => page(t, { p: 1, items: [[AD_THEM, 246], [SITE_YOU, 520 + 130 * push]], rest: 720 + 130 * push }));
  const fade = eo(seg(t, S2 + 0.3, S2 + 0.48));
  if (fade < 1) {   // the dive: the camera falls into the phone's screen
    const lt = t - (S1 - 0.35), k = fno(lt), qc = qcenter(k), Qi = quadOf('hold', k), P = inQuad(Qi, 0.5, 380 / UH), d = eix(seg(t, S2, S2 + 0.5));
    const s1 = 1.55, X1 = 540 + (P[0] - qc[0]) * s1, Y1 = 1365 + (P[1] - qc[1]) * s1, s = lerp(s1, 3.7, d);
    const v = await view('hold', lt, cam(s, P[0], P[1], lerp(X1, 540, d), lerp(Y1, B(270, 380)[1], d)));
    ui(() => { const sl = 1 - eio(seg(t, S2 - 0.05, S2 + 0.25)); if (sl < 1) { ctx.save(); ctx.translate(sl * UW, 0); page(t, { p: 1, items: [[AD_THEM, 246], [SITE_YOU, 520]], rest: 720 }); ctx.restore(); }
      if (sl > 0) { ctx.save(); ctx.translate((sl - 1) * UW, 0); theirSite(t, wt(8) - 0.05); ctx.restore(); } });
    drawInQuad(UIC, quadOf('hold', v.k).map(v.map), 8, 12);
    ctx.save(); ctx.globalAlpha = 1 - seg(t, S2, S2 + 0.2); package_(t, 'نتائج البحث', 'عاجل', S1 + 0.12, S2 + 0.2, [{ s: 'عميل كتب اسمك في جوجل،', i: 1 }, { s: 'ودخل عند منافسك.', i: 6, hi: [2] }], S1 - 1); ctx.restore();
    if (fade <= 0) return;
  }
  ctx.save(); ctx.globalAlpha = fade;
  ctx.fillStyle = COL.ob; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.strokeStyle = '#121218'; ctx.lineWidth = 2; ctx.beginPath(); for (let x = 0; x <= W; x += 90) { ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, H); } for (let y = 0; y <= H; y += 90) { ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); } ctx.stroke(); ctx.restore();
  drawPage();
  const z = lerp(2.4, 1, eio(seg(t, S2 + 0.3, S2 + 0.95))), F = B(270, 380), cw = UW * BK, ch = BV * BK;
  ctx.save(); ctx.translate(F[0], F[1]); ctx.scale(z, z); ctx.translate(-F[0], -F[1]);
  shadow(BX, BY, cw, ch, 36, 0.6); ctx.save(); rr(BX, BY, cw, ch, 36); ctx.clip(); ctx.drawImage(UIC, 0, 70 * US, UW * US, BV * US, BX, BY, cw, ch);
  const sp = eo(seg(t, wt(14) - 0.08, wt(14) + 0.3));   // spotlight on the competitor's ad
  if (sp > 0) { const [ax, ay] = B(16, 236), [bx, by] = B(UW - 16, 502); ctx.beginPath(); ctx.rect(BX, BY, cw, ch); ctx.rect(ax, ay, bx - ax, by - ay); ctx.fillStyle = `rgba(9,9,13,${0.6 * sp})`; ctx.fill('evenodd'); }
  ctx.restore(); ctx.restore();
  // annotations
  note('إعلان منافسك', 560, B(0, 236)[1], t, wt(10) - 0.02);
  { const lw = tw('إعلان', 20, 700), [x0, y0] = B(UW - 86 - lw, 300), [x1] = B(UW - 86, 300), u = eo5(seg(t, wt(11) - 0.03, wt(11) + 0.25)); if (u > 0) { ctx.fillStyle = COL.pu; ctx.fillRect(x1 - (x1 - x0) * u, y0 + 4, (x1 - x0) * u, 6); } }
  { const qw = tw(QT, 32, 600), [x0, y0] = B(UW - 112 - qw, 96), [x1, y1] = B(UW - 96, 156), u = seg(t, wt(13) - 0.05, wt(13) + 0.3); corners(x0, y0, x1, y1, u, 30, 6);
    const [n0, n1, nb] = nameInAd(246), [a0, ay] = B(n0, nb + 12), [a1] = B(n1, nb + 12);
    path([[(x0 + x1) / 2, y1 + 14], [(x0 + x1) / 2, (y1 + ay) / 2], [(a0 + a1) / 2, (y1 + ay) / 2], [(a0 + a1) / 2, ay - 52]], seg(t, wt(13) + 0.1, wt(13) + 0.5), COL.pu, 5, { dash: [14, 12] });
    const w2 = eo5(seg(t, wt(13) + 0.45, wt(13) + 0.75)); if (w2 > 0) { ctx.fillStyle = COL.pu; ctx.fillRect(a1 - (a1 - a0) * w2, ay, (a1 - a0) * w2, 6); }
    note('على اسمك', x0 - 16, (y0 + y1) / 2, t, wt(13) - 0.02, { sz: 36 }); }
  { const u = seg(t, wt(15) - 0.05, wt(15) + 0.4), yTop = B(0, 240)[1], yBot = B(0, 650 + 10)[1];
    if (u > 0) { path([[92, yBot], [92, yTop + 10]], eo(u), COL.pu, 10); const p = eo5(seg(t, wt(15) + 0.2, wt(15) + 0.45)); if (p > 0) at(92, yTop, p, () => { ctx.fillStyle = COL.pu; ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(26, 34); ctx.lineTo(-26, 34); ctx.closePath(); ctx.fill(); }); } }
  note('فوقك', 560, B(0, 502)[1], t, wt(16) - 0.02, { sz: 44 });
  note('إنت', 480, B(0, 650)[1], t, wt(16) + 0.2, { sz: 36, edge: COL.g4 });
  pill('تحليل', 1012, 168, t, S2 + 0.5, { sz: 34 });
  kline('التفاصيل', 540, 380, t, 0, { sz: 124, at: [wt(9) - 0.06], t1: wt(10) - 0.34 });
  caps([{ s: 'منافسك يعلن على اسمك…', i: 10, hi: [0] }, { s: 'وإعلانه يطلع فوقك.', i: 14, hi: [2] }], t, S4 - 0.3, { y: 330, sz: 80, lh: 100 });
  grain(t, 0.05); ctx.restore();
}
async function sceneNothing(t) {   // S4 → S5: your phone, meanwhile: no notification
  const c = kf(t, [[S4, { s: 1.45, f: 1, Y: 1325 }], [S5, { s: 1.55, f: 1, Y: 1365 }]], (u) => u), wake = eo(seg(t, S4 + 0.04, S4 + 0.3));
  await feed(5.4 + (t - S4), c, () => ui(() => { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, UW, UH); ctx.globalAlpha = wake; lockScreen(); }));
  const d = eo(seg(t, wt(19) - 0.05, wt(19) + 0.5));   // «تدري»: the picture goes flat and dark
  if (d > 0) { ctx.save(); ctx.globalCompositeOperation = 'saturation'; ctx.globalAlpha = 0.85 * d; ctx.fillStyle = '#808080'; ctx.fillRect(0, 0, W, H); ctx.restore(); ctx.fillStyle = `rgba(9,9,13,${0.3 * d})`; ctx.fillRect(0, 0, W, H); }
  package_(t, 'جوالك', 'عاجل', S4 + 0.05, S5 + 0.05, [{ s: 'وإنت ما تدري.', i: 17, hi: [2] }], S4 - 1);
}
function sceneSolution(t) {   // «الحل؟»
  ctx.fillStyle = COL.ob; ctx.fillRect(0, 0, W, H);
  const a = wt(20) - 0.05, hits = slam('الحل؟', 540, 0, -1, 0, { at: [a] }), [sx, sy] = shake(t, hits, 22, 0.4);
  ctx.save(); ctx.translate(sx, sy); slam('الحل؟', 540, 1040, t, 0, { sz: 300, at: [a] });
  const q = eo5(seg(t, a + 0.3, a + 0.6)); if (q > 0) { ctx.fillStyle = COL.pu; ctx.fillRect(540 - 170 * q, 1130, 340 * q, 14); }
  ctx.restore(); grain(t, 0.06);
}
async function sceneFix(t) {   // S6 → S7: your ad on your name, at the top
  const a = wt(21), out = eio(seg(t, a, a + 0.35)), inn = eo5(seg(t, a + 0.12, a + 0.5)), bk = eo(seg(t, wt(25), wt(25) + 0.4));
  const c = kf(t, [[S6, { s: 1.5, f: 1, Y: 1350 }], [S7, { s: 1.58, f: 1, Y: 1380 }]], (u) => u);
  const Q = await feed(7.8 + (t - S6), c, () => ui(() => page(t, { p: 1, items: [[AD_THEM, 246, out * UW, 1 - out], [AD_YOU, 246, (inn - 1) * UW, inn], [SITE_YOU, 520], [AD_THEM, 700, 0, bk * 0.9]], rest: 720 + 270 * bk })));
  package_(t, 'نتائج البحث', 'الحل', S6 + 0.02, S7 + 0.05, [{ s: 'أعلن إنت على اسمك،', i: 21, hi: [3] }, { s: 'قبل ما يسبقك عليه أحد.', i: 25 }], S6);
  const [x0, y0, x1, y1] = qbox(Q, 16 / UW, 236 / UH, (UW - 16) / UW, 506 / UH); corners(x0, y0, x1, y1, seg(t, wt(24) - 0.05, wt(24) + 0.3));
  note('إعلانك', x0 + 150, y0, t, wt(24) + 0.05);
  const [, z0] = qbox(Q, 16 / UW, 700 / UH, (UW - 16) / UW, 960 / UH); note('منافسك', x0 + 150, z0, t, wt(27) - 0.02, { sz: 36, edge: COL.g4 });
}
async function sceneToday(t) {   // S7 → CL: search your name today… who is above you?
  const res = t >= GO7 + 0.25, c = kf(t, [[S7, { s: 1.5, f: 1, Y: 1350 }], [CL, { s: 1.75, f: 1, Y: 1480 }]], eio);
  const Q = await feed(10.9 + (t - S7), c, () => ui(() => page(t, { p: seg(t, TY7[0], TY7[1]), caret: t < GO7, ph: t < TY7[0], focus: t > wt(30) - 0.05 && t < GO7, skel: t >= GO7 && !res,
    items: res ? [[MYST, 246, 0, eo(seg(t, GO7 + 0.25, GO7 + 0.45))], [SITE_YOU, 520, 0, eo(seg(t, GO7 + 0.33, GO7 + 0.5))]] : [], rest: res ? 720 : 0 })));
  package_(t, 'نتائج البحث', 'اليوم', S7 + 0.02, CL + 0.1, [{ s: 'ودوّر على اسمك اليوم…', i: 30 }, { s: 'وشوف مين فوقك.', i: 34, hi: [2] }], S7);
  const [x0, y0, x1, y1] = qbox(Q, 16 / UW, 236 / UH, (UW - 16) / UW, 506 / UH); corners(x0, y0, x1, y1, seg(t, wt(36) - 0.05, wt(36) + 0.3));
}

const REEL = {
  DUR: T_WIPE + 3.8, T_TAMM, T_WIPE, COVER: 0.9, images: ['tamm-cut.webp'],
  music: [{ f: 'm702', ss: 0, at: S1 - 0.3, dur: S4 + 0.06 - (S1 - 0.3), fi: 0.3, fo: 0.08, db: -12 }, { f: 'm702', ss: 24, at: S6 - 0.2, dur: CL + 0.25 - (S6 - 0.2), fi: 0.15, fo: 0.35, db: -12 }],
  sfx: [['s2579', S4 + 0.02, -8]],
  init() { UIC = makeCanvas(UW * US, UH * US); TAMM = IMG['tamm-cut.webp']; },
  async draw(t) {
    if (t < S2) await sceneOpen(t);
    else if (t < S4) await sceneBoard(t);
    else if (t < S5) await sceneNothing(t);
    else if (t < S6) sceneSolution(t);
    else if (t < S7) await sceneFix(t);
    else if (t < CL) await sceneToday(t);
    else {
      ctx.fillStyle = COL.ob; ctx.fillRect(0, 0, W, H);
      kline('قول.', 540, 700, t, 0, { sz: 200, at: [wt(37) - 0.06] }); stampTamm(t, T_TAMM - 0.04, 540, 1010, 'تمّ.', 230);
      const p = popIn(t, T_TAMM + 0.12, 0.5, 1.6); if (p > 0) at(540, 1560, p * 0.5, () => ctx.drawImage(TAMM, -TAMM.width / 2, -TAMM.height / 2));
    }
  },
  score(k) {
    const { osc, noise, hit, thud, whoosh, swish, pop, chime, riser, tick, key, stab, pad } = k;
    // the ident: three rising notes and the hit on «عاجل»
    swish(0.02, 0.3, 0.3); thud(0.04, 0.5); [[440, 0.05], [659.25, 0.2], [880, wt(0) - 0.05]].forEach(([f, t0], i) => { osc('sawtooth', f, f, t0, i < 2 ? 0.22 : 0.9, 0.05, 0.004, 0, 2400, 0.3); osc('triangle', f / 2, f / 2, t0, i < 2 ? 0.25 : 1.0, 0.07); });
    hit(wt(0) - 0.05, 0.9); stab(wt(0) - 0.05, 'A', 0.06, 0.9); riser(0.75, S1 - 0.05, 0.12); whoosh(S1 - 0.34, 0.4, 0.35);
    // the search: keys, enter, results, the tap, the order at the competitor's
    for (const [a, b] of [TY1, TY7]) for (let i = 1; i <= QT.length; i++) key(lerp(a, b, i / QT.length), 0.12);
    for (const g of [GO1, GO7]) { pop(g, 600, 0.08); pop(g + 0.24, 760, 0.06); pop(g + 0.32, 860, 0.05); }
    pop(wt(6) - 0.03, 900, 0.12); swish(wt(6) + 0.08, 0.3, 0.2); chime(wt(8) - 0.04, 1318.5, 0.045); chime(wt(8) + 0.1, 1760, 0.035);
    // the dive and the board
    whoosh(S2 - 0.05, 0.5, 0.45); thud(S2 + 0.46, 0.6); hit(wt(9) - 0.05, 0.5);
    pop(wt(10) - 0.02, 700, 0.09); tick(wt(11), 2400, 0.05); pop(wt(13) - 0.04, 760, 0.09); swish(wt(13) + 0.1, 0.4, 0.12);
    thud(wt(14) - 0.08, 0.4); noise(wt(14) - 0.08, 0.5, 'lowpass', 600, 0.7, 0.15); riser(wt(15) - 0.1, wt(15) + 0.35, 0.1); pop(wt(16) - 0.02, 820, 0.1); pop(wt(16) + 0.2, 520, 0.07);
    // meanwhile: the music stops, the clock ticks
    thud(S4, 0.7); noise(S4, 0.4, 'lowpass', 700, 0.7, 0.2); pad(S4 + 0.1, 'Em', S5 - S4 + 0.3, 0.022, 0.25);
    for (let x = S4 + 0.25, n = 0; x < S5 - 0.05; x += 0.5, n++) tick(x, n % 2 ? 1500 : 2000, 0.06);
    osc('sine', 82, 48, wt(19) - 0.03, 0.9, 0.35);
    // «الحل؟» and the fix
    hit(wt(20) - 0.05, 1); noise(wt(20) - 0.05, 0.5, 'lowpass', 900, 0.7, 0.3); whoosh(S6 - 0.22, 0.3, 0.3);
    swish(wt(21), 0.3, 0.22); pop(wt(21) + 0.3, 880, 0.1); pop(wt(24) - 0.04, 760, 0.1); tick(wt(25) + 0.05, 1800, 0.04); pop(wt(27) - 0.02, 520, 0.07);
    // today: who is above you?
    tick(wt(30) - 0.05, 2400, 0.05); pop(wt(35) - 0.04, 500, 0.12); thud(wt(36) - 0.04, 0.5); stab(wt(36) - 0.04, 'Em', 0.04, 0.8);
    k.close(T_TAMM, T_WIPE, CL);
  },
};
