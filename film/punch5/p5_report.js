// Punch5 · 5 «التقرير الشهري» (Arabic, the monthly report). A report arrives: views, reach, engagement, followers, every
// page going up. On the last page, a question with no answer: how much did we sell? Our report starts from that number,
// like the furniture store's: return on ad spend, target 7, result 10 (K.S Furniture, verbatim from site/src/data/cases.ts,
// with its measurement note and the team track-record line on screen).
// Footage (Pexels, hands only): hands turn the page of a thick report; a hand lifts the last sheet off a stack.
// The vanity pages carry no numbers at all; the only figures on screen are the case's.
'use strict';
const T_TAMM = wt(33), T_WIPE = T_TAMM + 1.25;
const PG0 = wt(3), FAST = wend(6) + 0.02, SH = wt(7), LP = wt(10) - 0.1, NEW = wt(16) - 0.3, CL = wt(32) - 0.15;
const FLIP = [wt(4) - 0.12, wt(5) - 0.12, wt(6) - 0.12], TURN = 0.32, NF = 7, FT = (SH - FAST - 0.02) / NF;
const PW = 1000, PH = 1660, PX = 540, PY = 990, ROT = -0.012;
const TXT = '#141419', TXT2 = '#5E5B66', RULE = '#D3D0DA', FILL = '#E2DFE7';
const KS = wt(31) + 0.12;   // the number that matters lands in its slot
let PAPER, PG, BK, TAMM;

// ---------- the report's pages (page units: PW x PH; the spine on the right, as in an Arabic book) ----------
const VAN = [{ s: 'مشاهدات', chart: 'line' }, { s: 'وصول', chart: 'bars' }, { s: 'تفاعل', chart: 'donut' }, { s: 'متابعين', chart: 'crowd' }];
const FILLER = ['إعجابات', 'مشاركات', 'تعليقات', 'مرات الحفظ', 'زيارات الملف', 'مشاهدات القصص', 'مرات الظهور'];
const PAGE_T0 = [PG0 - 0.1, FLIP[0] + 0.12, FLIP[1] + 0.12, FLIP[2] + 0.12];   // when each page's chart starts to draw

function header(n, of, left = null) {
  T('التقرير الشهري', PW - 80, 112, { sz: 34, wt: 600, col: TXT2, align: 'right' });
  if (left) T(left, 80, 112, { sz: 30, wt: 500, col: TXT2, align: 'left' });
  else for (let i = 0; i < of; i++) circle(80 + (of - 1 - i) * 26, 100, 7, i === n ? TXT : null, i === n ? null : '#B9B6C2', 2.5);   // page dots, read right to left
  ctx.fillStyle = RULE; ctx.fillRect(80, 146, PW - 160, 3);
}
function textBars(y, n, seed, last = 0.55) {   // grey lines that stand for the page's prose
  for (let i = 0; i < n; i++) { const w = (i === n - 1 ? last : 0.82 + rnd(seed + i) * 0.16) * (PW - 160); bar(PW - 80 - w, y + i * 46, w, 16, FILL); }
}
function upTag(y) {   // «في ارتفاع» behind a small rising arrow
  icon('arrowUp', PW - 100, y - 14, 44, 1, { col: COL.pu, lw: 6 }); T('في ارتفاع', PW - 140, y, { sz: 40, wt: 600, col: TXT2, align: 'right' });
}
function chartBox(kind, p, seed = 3) {   // x 80..920, y 560..1290: no numbers, only the shape of "more"; time runs right to left
  const x0 = 80, x1 = PW - 80, y0 = 560, y1 = 1290;
  card(x0, y0, x1 - x0, y1 - y0, 28, '#E9E7EE'); ctx.fillStyle = '#DCD9E2';
  for (let i = 1; i < 4; i++) ctx.fillRect(x0 + 40, y0 + i * (y1 - y0) / 4, x1 - x0 - 80, 2);
  if (kind === 'line') {
    const pts = []; for (let i = 0; i <= 14; i++) { const u = i / 14; pts.push([x1 - 60 - u * (x1 - x0 - 120), y1 - 70 - (Math.pow(u, 1.5) * 0.78 + Math.sin(u * 13 + seed) * 0.05 + 0.04) * (y1 - y0 - 160)]); }
    const n = clamp(p) * (pts.length - 1), k = Math.floor(n), f = n - k, vis = pts.slice(0, k + 1); if (k < pts.length - 1) vis.push([lerp(pts[k][0], pts[k + 1][0], f), lerp(pts[k][1], pts[k + 1][1], f)]);
    if (vis.length > 1) { ctx.beginPath(); ctx.moveTo(vis[0][0], y1 - 40); vis.forEach((q) => ctx.lineTo(q[0], q[1])); ctx.lineTo(vis[vis.length - 1][0], y1 - 40); ctx.closePath(); ctx.fillStyle = 'rgba(20,20,25,0.07)'; ctx.fill(); }
    path(vis, 1, TXT, 9); const e = vis[vis.length - 1], q = vis[Math.max(0, vis.length - 2)];
    if (p > 0.02 && vis.length > 1) arrowHead(e[0], e[1], Math.atan2(e[1] - q[1], e[0] - q[0]), 30, COL.pu);   // the head says which way is up
  } else if (kind === 'bars') {
    const H8 = (i) => (0.22 + i * 0.1 + rnd(seed + i) * 0.06) * (y1 - y0 - 140), X8 = (i) => x1 - 132 - i * 92;
    for (let i = 0; i < 8; i++) { const h = H8(i) * eo(clamp(p * 1.6 - i * 0.08)); if (h > 1) card(X8(i), y1 - 50 - h, 62, h, 10, i === 7 ? COL.pu : TXT); }
    const a = [X8(0) + 31, y1 - 96 - H8(0)], b = [X8(7) + 31, y1 - 96 - H8(7)], lp = eo(seg(p, 0.55, 1));   // a trend arrow over the bars
    if (lp > 0) { const e = [lerp(a[0], b[0], lp), lerp(a[1], b[1], lp)]; path([a, e], 1, COL.pu, 7); arrowHead(e[0], e[1], Math.atan2(b[1] - a[1], b[0] - a[0]), 26, COL.pu); }
  } else if (kind === 'donut') {
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, r = 230, a0 = -Math.PI / 2;
    ctx.save(); ctx.lineWidth = 74; ctx.strokeStyle = '#D6D3DC'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = TXT; ctx.beginPath(); ctx.arc(cx, cy, r, a0, a0 + eo(p) * Math.PI * 1.62); ctx.stroke();
    if (p > 0.6) { ctx.strokeStyle = COL.pu; ctx.beginPath(); ctx.arc(cx, cy, r, a0 + Math.PI * 1.62, a0 + Math.PI * (1.62 + 0.2 * eo(seg(p, 0.6, 1)))); ctx.stroke(); } ctx.restore();
    icon('heart', cx, cy + 6, 150, seg(p, 0.1, 0.8), { col: TXT, lw: 9 });
  } else if (kind === 'crowd') {
    const cols = 11, rows = 9, N = cols * rows, n = Math.floor(clamp(p) * N);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const idx = j * cols + i; if (idx >= n) continue; const x = x1 - 90 - i * 68, y = y0 + 90 + j * 70, c = idx === n - 1 || idx === N - 1 ? COL.pu : TXT;
      circle(x, y - 12, 14, c); card(x - 21, y + 6, 42, 20, 10, c); }
  } else {   // a filler page: two small charts
    for (let i = 0; i < 6; i++) { const h = (0.25 + rnd(seed * 7 + i) * 0.6) * 280; card(x1 - 96 - i * 56, y1 - 60 - h, 36, h, 8, TXT); }
    path([[x0 + 380, y1 - 120], [x0 + 300, y1 - 180], [x0 + 220, y1 - 160], [x0 + 140, y1 - 300], [x0 + 70, y1 - 360]], 1, TXT, 8);
  }
}
// a page into the current ctx (page units). kind: 'van' (i 0..3), 'fill' (i), 'last'
function page(kind, i, t) {
  ctx.drawImage(PAPER, 0, 0);
  if (kind === 'van') {
    const v = VAN[i]; header(i, 4); T(v.s, PW - 80, 360, { sz: 170, wt: 700, col: TXT, align: 'right' }); upTag(460);
    chartBox(v.chart, eo(seg(t, PAGE_T0[i], PAGE_T0[i] + 1.0)), i + 2); textBars(1360, 3, i * 11 + 5);
  } else if (kind === 'fill') {
    header(0, 0, 'ملحق'); T(FILLER[i % FILLER.length], PW - 80, 330, { sz: 110, wt: 700, col: TXT, align: 'right' }); upTag(430);
    chartBox('fill', 1, i + 9); textBars(1360, 3, i * 13 + 2);
  } else {   // the last page: a recap of everything that went up, then a question and an empty line
    header(0, 0, 'الصفحة الأخيرة'); textBars(220, 3, 41, 0.4);
    ['eye', 'search', 'heart', 'star'].forEach((n, j) => { const x = PW - 180 - j * 213; card(x - 90, 430, 180, 180, 26, '#E9E7EE'); icon(n, x, 512, 84, 1, { col: TXT, lw: 7 }); icon('arrowUp', x + 58, 578, 34, 1, { col: COL.pu, lw: 6 }); });
    ctx.save(); ctx.setLineDash([3, 18]); ctx.lineCap = 'round'; ctx.strokeStyle = '#8F8C99'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(190, 1262); ctx.lineTo(PW - 190, 1262); ctx.stroke(); ctx.restore();
    kline('كم بعنا؟', PW / 2, 1150, t, 0, { sz: 96, col: TXT, at: [wt(14) - 0.06, wt(15) - 0.06], dur: 0.4 });
  }
}
function arrowHead(x, y, ang, sz, col) {   // a chevron at (x, y) pointing along ang
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.strokeStyle = col; ctx.lineWidth = sz * 0.3; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-sz, -sz * 0.75); ctx.lineTo(0, 0); ctx.lineTo(-sz, sz * 0.75); ctx.stroke(); ctx.restore();
}
function renderPage(cvs, kind, i, t) { const g = cvs.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, PW, PH); withCtx(g, () => page(kind, i, t)); return cvs; }

// ---------- the page on the desk: page units to screen ----------
let CAM = { s: 1, x: PW / 2, y: PH / 2, dx: 0, dy: 0, r: ROT };
const toS = (x, y) => { const c = Math.cos(CAM.r), s = Math.sin(CAM.r), u = (x - CAM.x) * CAM.s, v = (y - CAM.y) * CAM.s; return [PX + CAM.dx + u * c - v * s, PY + CAM.dy + u * s + v * c]; };
function onPage(fn) { ctx.save(); ctx.translate(PX + CAM.dx, PY + CAM.dy); ctx.rotate(CAM.r); ctx.scale(CAM.s, CAM.s); ctx.translate(-CAM.x, -CAM.y); fn(); ctx.restore(); }
function desk() { ctx.drawImage(BK, 0, 0, W, H); ctx.fillStyle = 'rgba(9,9,13,0.38)'; ctx.fillRect(0, 0, W, H); }
const quadPath = (Q) => { ctx.beginPath(); Q.forEach((q, k) => (k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath(); };
// a page turning over the spine (its right edge) at angle th 0..PI: its front, then its blank back once it passes upright
function turning(src, th) {
  const xl = PW - PW * Math.cos(th), e = 0.09 * PH * Math.sin(th);
  if (th < Math.PI / 2) {
    const Q = [toS(xl, -e), toS(PW, 0), toS(PW, PH), toS(xl, PH + e)];
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; ctx.shadowOffsetX = -20 * Math.sin(th); quadPath(Q); ctx.fillStyle = '#ECEAF0'; ctx.fill(); ctx.restore();
    drawInQuad(src, Q, 6, 8); quadPath(Q); ctx.fillStyle = `rgba(9,9,13,${0.42 * Math.sin(th)})`; ctx.fill();
  } else {
    const Q = [toS(PW, 0), toS(xl, -e), toS(xl, PH + e), toS(PW, PH)];
    drawInQuad(PAPER, Q, 4, 6); quadPath(Q); ctx.fillStyle = `rgba(9,9,13,${0.5 * Math.sin(th)})`; ctx.fill();
  }
}

// ---------- text helpers ----------
function arrowText(A, B, x, y, o) {   // A, a drawn arrow, B, in the direction o.dir, centred on x (the font has no arrow glyphs)
  const sz = o.sz, wt = o.wt || 600, rtl = o.dir !== 'ltr', gap = sz * 0.3, aw = sz * 0.9, wa = tw(A, sz, wt), wb = tw(B, sz, wt), tot = wa + wb + aw + gap * 2, x0 = x - tot / 2;
  T(A, rtl ? x0 + tot : x0, y, { sz, wt, col: o.col, dir: o.dir, align: rtl ? 'right' : 'left', a: o.a });
  T(B, rtl ? x0 : x0 + tot, y, { sz, wt, col: o.col, dir: o.dir, align: rtl ? 'left' : 'right', a: o.a });
  const a0 = rtl ? x0 + wb + gap + aw : x0 + wa + gap, a1 = rtl ? a0 - aw : a0 + aw, ym = y - sz * 0.33, hd = sz * 0.22, sg = rtl ? 1 : -1;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.strokeStyle = o.col; ctx.lineWidth = Math.max(2, sz * 0.075); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(a0, ym); ctx.lineTo(a1, ym); ctx.moveTo(a1 + sg * hd, ym - hd); ctx.lineTo(a1, ym); ctx.lineTo(a1 + sg * hd, ym + hd); ctx.stroke(); ctx.restore();
}
function wrapLines(s, sz, wt, maxw) { const out = []; let cur = ''; for (const w of s.split(' ')) { const nx = cur ? cur + ' ' + w : w; if (cur && tw(nx, sz, wt) > maxw) { out.push(cur); cur = w; } else cur = nx; } if (cur) out.push(cur); return out; }
function note(s, y, t, t0, sz = 27) {   // a footnote under the card, right-aligned, rising in line by line; returns the y after it
  const L = wrapLines(s, sz, 500, 930), lh = sz * 1.5;
  L.forEach((l, i) => { const p = eo5(seg(t, t0 + i * 0.08, t0 + 0.5 + i * 0.08)); if (p <= 0) return;
    ctx.save(); ctx.beginPath(); ctx.rect(0, y + i * lh - sz * 1.2, W, sz * 1.6); ctx.clip(); T(l, 1005, y + i * lh + (1 - p) * sz * 1.4, { sz, wt: 500, col: COL.mu, align: 'right' }); ctx.restore(); });
  return y + L.length * lh;
}

// ---------- scenes ----------
async function sceneBook(t) {   // 0 → PG0: hands smooth the report open and turn the first page
  await full('book', t + 0.4, { zoom: lerp(1, 1.07, eio(seg(t, 0, PG0))) });
  vignette(0.45); scrim(0, 520, 0.55);
  kline('وصل التقرير الشهري.', 540, 300, t, 0, { sz: 96, at: cueAt(0, 3), t1: PG0 - 0.32 });
}
function scenePages(t) {   // PG0 → SH: four pages of «more», then the rest of the report flies by
  const z = lerp(1.0, 1.05, eio(seg(t, PG0, SH))), set = eo5(seg(t, PG0, PG0 + 0.45)), sk = shake(t, [FAST + 0.05], 8, 0.5);
  CAM = { s: z * lerp(1.05, 1, set), x: PW / 2, y: PH / 2, dx: sk[0], dy: sk[1] + lerp(30, 0, set), r: ROT };
  desk(); onPage(() => shadow(0, 0, PW, PH, 6, 0.45));
  if (t < FAST) {
    const fi = FLIP.findIndex((f) => t >= f && t < f + TURN), cur = FLIP.filter((f) => t >= f + TURN).length;
    if (fi < 0) onPage(() => page('van', cur, t));
    else { onPage(() => page('van', fi + 1, t)); turning(renderPage(PG, 'van', fi, t), eio(seg(t, FLIP[fi], FLIP[fi] + TURN)) * Math.PI); }
  } else {   // page 4, then the fillers, each turned in FT seconds
    const j = Math.min(NF - 1, Math.floor((t - FAST) / FT)), u = seg(t, FAST + j * FT, FAST + (j + 1) * FT);
    onPage(() => page('fill', j, t)); turning(j === 0 ? renderPage(PG, 'van', 3, t) : renderPage(PG, 'fill', j - 1, t), eio(u) * Math.PI);
  }
  grain(t, 0.08);
}
async function sceneSheet(t) {   // SH → LP + 0.3: a hand lifts the last sheet; then a dive into the bare page under it
  const zin = eix(seg(t, LP, LP + 0.3));
  await full('sheet', 0.4 + (t - SH), { zoom: lerp(1, 1.06, seg(t, SH, LP)) * lerp(1, 4, zin), fx: lerp(0.5, 0.8, zin), fy: lerp(0.7, 1, zin) });
  vignette(0.3 * (1 - zin));
  kline('وفي آخر صفحة،', 540, 330, t, 0, { sz: 92, col: COL.ob, at: cueAt(7, 3), t1: LP - 0.25 });
  const a = seg(t, LP + 0.15, LP + 0.3); if (a > 0) { ctx.fillStyle = `rgba(236,234,240,${a})`; ctx.fillRect(0, 0, W, H); }
}
function lastCam(t) {
  const s = kf(t, [[LP + 0.3, 1.22], [LP + 0.75, 1.0, eo], [wt(13) + 0.55, 1.0], [wt(14) - 0.1, 1.9, eio], [NEW, 2.0, (u) => u]]);
  const cy = kf(t, [[wt(13) + 0.55, PH / 2], [wt(14) - 0.1, 1140, eio]]), fall = ei(seg(t, NEW, NEW + 0.45));
  CAM = { s, x: PW / 2, y: cy, dx: -fall * 300, dy: fall * 4300, r: ROT * (1 - eo(seg(t, LP + 0.3, LP + 0.75))) + fall * 0.22 };
  return fall;
}
function sceneLast(t, bg) {   // the last page: «سؤال ما له جواب: كم بعنا؟»; at NEW it falls away
  const fall = lastCam(t);
  if (bg) { ctx.fillStyle = COL.ob; ctx.fillRect(0, 0, W, H); const da = 1 - seg(t, wt(13) + 0.55, wt(14) - 0.2); if (da > 0) { ctx.save(); ctx.globalAlpha = da; desk(); ctx.restore(); } }
  if (fall < 1) { onPage(() => { shadow(0, 0, PW, PH, 6, 0.45); page('last', 0, t); }); }
  const a = 1 - seg(t, LP + 0.3, LP + 0.5); if (a > 0) { ctx.fillStyle = `rgba(236,234,240,${a})`; ctx.fillRect(0, 0, W, H); }
  if (bg) grain(t, 0.06);
}
const lastCap = (t) => kline('سؤال ما له جواب:', 540, 1160, t, 0, { sz: 84, col: TXT, at: cueAt(10, 4), t1: wt(14) - 0.55 });

// our report: a Graphite card, the number that matters at the top
const CX0 = 70, CX1 = 1010, CY0 = 330, CY1 = 1560, BASE = 1450, PERX = 34, BL = [230, 410], BR = [670, 850];
function sceneOurs(t) {
  ctx.fillStyle = COL.ob; ctx.fillRect(0, 0, W, H);
  const sl = eo5(seg(t, NEW + 0.2, NEW + 0.72)), z = lerp(1, 1.025, seg(t, NEW, CL));
  ctx.save(); ctx.translate(540, 945); ctx.scale(z, z); ctx.translate(-540 - (1 - sl) * 1150, -945);
  shadow(CX0, CY0, CX1 - CX0, CY1 - CY0, 36, 0.6); card(CX0, CY0, CX1 - CX0, CY1 - CY0, 36, COL.gr, COL.g3, 2);
  // header: our symbol (the brand file), «التقرير», the first page
  const sh = 58, sw = sh * SYMBOL.width / SYMBOL.height; ctx.drawImage(SYMBOL, CX1 - 50 - sw, 372, sw, sh);
  T('التقرير', CX1 - 70 - sw, 416, { sz: 42, wt: 700, align: 'right' }); T('الصفحة الأولى', CX0 + 40, 414, { sz: 30, wt: 500, col: COL.mu, align: 'left' });
  ctx.fillStyle = COL.g4; ctx.fillRect(CX0 + 40, 456, CX1 - CX0 - 80, 2);
  // the slot for the number that matters: empty, lit when it is named, filled at the end
  const lit = seg(t, wt(20) - 0.1, wt(20) + 0.25) * (1 - seg(t, wt(23) - 0.2, wt(23) + 0.3)), kp = seg(t, KS, KS + 0.24);
  T('الرقم اللي يهمّك', CX1 - 40, 528, { sz: 34, wt: 600, col: mix('#96939F', '#F5F3FA', lit), align: 'right' });
  ctx.save(); if (kp <= 0) ctx.setLineDash([14, 12]); card(CX0 + 40, 556, CX1 - CX0 - 80, 190, 26, kp > 0 ? '#1D1C25' : null, kp > 0 ? COL.g4 : mix('#4A4957', '#6C35FF', lit), 3); ctx.restore();
  if (kp > 0) at(540, 651, lerp(1.9, 1, back(kp, 1.3)), () => arrowText('4×', '10×', 0, 46, { sz: 130, wt: 700, col: COL.soft, dir: 'ltr' }), 0, clamp(kp * 4));
  if (t > KS + 0.2) { const p = eo5(seg(t, KS + 0.2, KS + 0.65)); arrowText('العائد: البداية', 'النتيجة (المستهدف ‎7×‎)', 540, 800 + (1 - p) * 20, { sz: 30, wt: 500, col: COL.mu, dir: 'rtl', a: p }); }
  // the client
  const cp = eo5(seg(t, wt(24) - 0.08, wt(24) + 0.4));
  if (cp > 0) { ctx.save(); ctx.globalAlpha = cp; ctx.translate(0, (1 - cp) * 30); T('K.S للأثاث', CX1 - 40, 890, { sz: 60, wt: 700, align: 'right' }); T('تجارة إلكترونية · أثاث وديكور', CX1 - 40, 940, { sz: 30, wt: 500, col: COL.mu, align: 'right' }); ctx.restore(); }
  // the chart: return on ad spend; the start, the target line, the result
  const tp = eo5(seg(t, wt(25) - 0.1, wt(25) + 0.3));
  if (tp > 0) { ctx.save(); ctx.globalAlpha = tp; T('العائد على الإنفاق الإعلاني', CX1 - 40, 1018, { sz: 32, wt: 600, align: 'right' }); ctx.fillStyle = COL.g4; ctx.fillRect(CX1 - 60 - (CX1 - CX0 - 120) * tp, BASE, (CX1 - CX0 - 120) * tp, 3); ctx.restore(); }
  const b1 = eo5(seg(t, wt(26) - 0.1, wt(26) + 0.45)), v2 = 10 * eio(seg(t, wt(30) + 0.06, wt(31) + 0.02)), lineP = eo(seg(t, wt(27) - 0.05, wt(29) + 0.1));
  if (b1 > 0) { const h = 4 * PERX * b1; card(BR[0], BASE - h, BR[1] - BR[0], h, 12, COL.g5); T('البداية', (BR[0] + BR[1]) / 2, BASE + 52, { sz: 30, wt: 600, col: COL.mu });
    const lp = eo5(seg(t, wt(26) + 0.25, wt(26) + 0.6)); if (lp > 0) T('4×', (BR[0] + BR[1]) / 2, BASE - h - 20 - (1 - lp) * 12, { sz: 48, wt: 700, dir: 'ltr', a: lp }); }
  if (v2 > 0.01) { const h = v2 * PERX; card(BL[0], BASE - h, BL[1] - BL[0], h, 12, COL.pu); }
  if (t > wt(30)) T('النتيجة', (BL[0] + BL[1]) / 2, BASE + 52, { sz: 30, wt: 600, col: COL.mu, a: eo5(seg(t, wt(30), wt(30) + 0.4)) });
  const vp = popIn(t, wt(31) - 0.04, 0.42, 2.2); if (vp > 0) at((BL[0] + BL[1]) / 2, BASE - 10 * PERX - 40, vp, () => T('10×', 0, 18, { sz: 56, wt: 700, dir: 'ltr' }));
  if (lineP > 0) {   // the target, 7×: a dashed line drawn across, pulsing as the result passes it
    const y7 = BASE - 7 * PERX, c0 = wt(30) + 0.06 + (wt(31) - wt(30) - 0.04) * 0.55, cr = seg(t, c0, c0 + 0.45), pul = cr > 0 && cr < 1 ? Math.sin(cr * Math.PI) : 0;
    path([[CX1 - 60, y7], [CX0 + 60, y7]], lineP, mix('#96939F', '#F5F3FA', pul), 4 + pul * 3, { dash: [16, 12] });
    const la = popIn(t, wt(29) - 0.06, 0.4, 1.8); if (la > 0) at(540, y7 - 30, la, () => T('المستهدف ‎7×‎', 0, 11, { sz: 30, wt: 600, col: COL.soft }));
  }
  ctx.restore();
  // the notes under the card: the track record, then how the return was measured
  if (sl >= 1) { const y2 = note('مشاريع قادها أعضاء من فريق قول تم، ومنها أعمال نُفّذت في وكالات أخرى.', 1625, t, wt(24) + 0.3);
    note('العائد كما ورد في دراسة الحالة (4 في البداية و10 في النهاية مقابل مستهدف 7).', y2 + 14, t, KS + 0.5); }
}
function oursCaps(t) {   // the narration, at the top
  caps([{ s: 'عندنا،', i: 16 }], t, wt(17) - 0.3, { y: 220, sz: 72 });
  caps([{ s: 'التقرير يبدأ', i: 17 }, { s: 'من الرقم اللي يهمّك.', i: 19, hi: [1, 3] }], t, wt(23) - 0.3, { y: 170, sz: 64, lh: 84 });
  caps([{ s: 'مثل متجر الأثاث هذا:', i: 23 }], t, wt(27) - 0.3, { y: 220, sz: 64 });
  caps([{ s: 'المستهدف عائد سبعة…', i: 27 }], t, wt(30) - 0.3, { y: 220, sz: 64 });
  caps([{ s: 'والنتيجة عشرة.', i: 30, hi: [1] }], t, CL - 0.2, { y: 220, sz: 72 });
}

const REEL = {
  DUR: T_WIPE + 3.8, T_TAMM, T_WIPE, COVER: wt(15) + 0.5, images: ['tamm-cut.webp'],
  music: [
    { f: 'm24', ss: 0.5, at: 0, dur: wt(14) + 0.15, fi: 0.05, stop: 0.6, db: -16 },
    { f: 'm480', ss: 11.95, at: wt(16) - 0.05, dur: CL + 0.3 - (wt(16) - 0.05), fi: 0.05, fo: 0.4, db: -15 },
  ],
  sfx: [
    ['s1105', 1.95, -10, { dur: 1.2, fo: 0.4 }],
    ...FLIP.map((f) => ['s1104', f - 0.02, -12]),
    ['s1102', FAST - 0.05, -12, { ss: 0.5, dur: SH - FAST + 0.1, fo: 0.25 }],
    ['s1104', SH + 0.55, -12],
    ['s386', NEW - 0.05, -14, { dur: 1.0, fo: 0.3 }],
    ['s1530', NEW + 0.2, -12, { dur: 0.9, fo: 0.3 }],
  ],
  async init() {
    PAPER = makePaper(PW, PH, '#ECEAF0', { seed: 11 }); PG = makeCanvas(PW, PH); TAMM = IMG['tamm-cut.webp'];
    const im = await frameImg('book', 40), sm = makeCanvas(54, 96); sm.getContext('2d').drawImage(im, 0, 0, 54, 96);
    BK = makeCanvas(270, 480); const g = BK.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(sm, 0, 0, 270, 480);
  },
  async draw(t) {
    if (t < PG0) await sceneBook(t);
    else if (t < SH) scenePages(t);
    else if (t < LP + 0.3) { await sceneSheet(t); if (t >= LP - 0.1) lastCap(t); }
    else if (t < NEW + 0.2) { sceneLast(t, true); lastCap(t); }
    else if (t < CL) { sceneOurs(t); if (t < NEW + 0.45) sceneLast(t, false); oursCaps(t); grain(t, 0.05); }
    else {
      ctx.fillStyle = COL.ob; ctx.fillRect(0, 0, W, H);
      kline('قول.', 540, 700, t, 0, { sz: 200, at: [wt(32) - 0.06] }); stampTamm(t, T_TAMM - 0.04, 540, 1010, 'تمّ.', 230);
      const p = popIn(t, T_TAMM + 0.12, 0.5, 1.6); if (p > 0) at(540, 1560, p * 0.5, () => ctx.drawImage(TAMM, -TAMM.width / 2, -TAMM.height / 2));
    }
  },
  score(k) {
    const { osc, hit, thud, whoosh, swish, pop, chime, riser, tick, stab } = k;
    // the report lands on the desk; a soft pop as each page's chart draws
    thud(0.05, 0.35); pop(wt(0) - 0.03, 520, 0.05);
    PAGE_T0.forEach((a, i) => { pop(a + 0.15, 620 + i * 90, 0.06); pop(a + 0.55, 760 + i * 90, 0.045); });
    // «كم بعنا؟»: the music stops, a drop, the clock
    hit(wt(14) - 0.02, 0.55, 70); osc('sine', 70, 38, wt(14), 1.2, 0.3);
    for (let x = wt(15) + 0.25, n = 0; x < wt(16) - 0.3; x += 0.5, n++) tick(x, n % 2 ? 1500 : 2000, 0.06);
    // «عندنا،»: our report
    hit(wt(16) - 0.04, 0.8); stab(wt(16) - 0.04, 'A', 0.05, 0.7); whoosh(NEW + 0.05, 0.35, 0.3);
    pop(wt(20) - 0.02, 880, 0.08); pop(wt(24) - 0.06, 700, 0.08); pop(wt(25) - 0.06, 600, 0.06); pop(wt(26) - 0.06, 520, 0.09);
    osc('triangle', 330, 494, wt(27) - 0.05, 1.1, 0.03, 0.4, 0, 0, 0.3); pop(wt(29) - 0.04, 760, 0.08);
    const c0 = wt(30) + 0.06 + (wt(31) - wt(30) - 0.04) * 0.55; riser(wt(30) + 0.06, wt(31) - 0.02, 0.14); pop(c0, 990, 0.08);
    chime(wt(31) - 0.02, 1318.5, 0.05); hit(wt(31) - 0.02, 0.5); thud(KS + 0.02, 0.55); swish(KS + 0.25, 0.3, 0.1);
    k.close(T_TAMM, T_WIPE, CL);
  },
};
