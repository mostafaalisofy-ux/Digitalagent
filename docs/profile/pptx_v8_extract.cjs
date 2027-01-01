// Company profile v8 → editable PowerPoint, step 1 of 2 (2026-12-23, owner request).
// Opens the v8 HTML (print mode, full-resolution pictures) and reads every page as the browser lays it out:
// text blocks (runs with font, size, weight, colour, letter-spacing, links), pictures (with their crop), plain shapes
// (cards, rules, mats: fill, radius, shadow, rotation), the SVG symbol and QR codes (rendered from the original SVG),
// and one transparent "decoration" layer per page for what PowerPoint cannot draw natively (the 45° blade, kicker bars).
// Step 2 (build_profile_pptx_v8.py) turns the JSON into native PowerPoint objects.
// Usage (repo root): node docs/profile/pptx_v8_extract.cjs <in.html> <out_dir>
const { chromium } = require('playwright');
const fs = require('node:fs'); const path = require('node:path');
(async () => {
  const [, , src, outDir, PW = '1920', PH = '1080'] = process.argv;   // mobile edition: 1080 1350 fs.mkdirSync(outDir, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: +PW, height: +PH }, deviceScaleFactor: 2 });
  await p.goto('file://' + path.resolve(src), { waitUntil: 'networkidle' });
  await p.addStyleTag({ content: `html,body{background:transparent!important}.deck{display:block!important;padding:0!important;gap:0!important}` });
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(800);
  const n = await p.evaluate(() => document.querySelectorAll('section.pg').length);
  const pages = [];
  for (let i = 0; i < n; i++) {
    const data = await p.evaluate((i) => {
      const pg = document.querySelectorAll('section.pg')[i]; pg.scrollIntoView(); window.scrollBy(0, 0);
      const R = pg.getBoundingClientRect(); const ox = R.left, oy = R.top;
      const items = []; let uid = 0;
      const cs = (el, ps) => getComputedStyle(el, ps || null);
      const rgba = (s) => { const m = s && s.match(/rgba?\(([^)]+)\)/); if (!m) return null; const v = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return { r: v[0], g: v[1], b: v[2], a: v.length > 3 ? v[3] : 1 }; };
      const angle = (el) => { const t = cs(el).transform; if (!t || t === 'none') return 0; const m = t.match(/matrix\(([^)]+)\)/); if (!m) return 0; const [a, bb] = m[1].split(',').map(Number); return Math.round(Math.atan2(bb, a) * 180 / Math.PI * 100) / 100; };
      const box = (el) => { // unrotated box: layout size centred on the visual box
        const r = el.getBoundingClientRect(); const w = el.offsetWidth || r.width, h = el.offsetHeight || r.height;
        const cx = r.left + r.width / 2 - ox, cy = r.top + r.height / 2 - oy; return { x: cx - w / 2, y: cy - h / 2, w, h };
      };
      const href = (el) => { const a = el.closest('a[href]'); return a ? a.href : null; };
      const visible = (el) => { const s = cs(el); return s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > 0; };
      const isInline = (d) => d === 'inline' || d === 'contents';
      const pgBg = rgba(cs(pg).backgroundColor);
      const shadow = (s) => { // first box-shadow layer that is drawn below the element
        if (!s || s === 'none') return null; const parts = s.split(/,(?![^(]*\))/).map((x) => x.trim());
        let best = null; for (const part of parts) { const c = rgba(part); const nums = part.replace(/rgba?\([^)]*\)/, '').trim().split(/\s+/).map(parseFloat);
          const [dx, dy, blur, spread] = nums; if (!c) continue; const sc = { dx, dy, blur: blur || 0, spread: spread || 0, c };
          if (!best || sc.blur > best.blur) best = sc; }
        return best;
      };
      const radius = (el) => parseFloat(cs(el).borderTopLeftRadius) || 0;
      function addShape(el, kind) {
        const s = cs(el); const fill = rgba(s.backgroundColor);
        const side = (k) => { const w = parseFloat(s[`border${k}Width`]) || 0; const c = rgba(s[`border${k}Color`]); return w > 0 && c && c.a > 0 && s[`border${k}Style`] !== 'none' ? { w, c } : null; };
        const sides = { t: side('Top'), r: side('Right'), b: side('Bottom'), l: side('Left') };
        items.push({ t: 'shape', kind, ...box(el), rot: angle(el), r: radius(el), fill: fill && fill.a > 0 ? fill : null,
          sides, sh: shadow(s.boxShadow), op: +s.opacity });
        el.dataset.pxShape = '1';
      }
      function imgItem(img, frame) {
        const s = cs(img); const fit = s.objectFit; const pos = s.objectPosition.split(' ');
        const fb = frame ? box(frame) : box(img); const ib = img.getBoundingClientRect();
        const pad = { l: parseFloat(s.paddingLeft) || 0, t: parseFloat(s.paddingTop) || 0, r: parseFloat(s.paddingRight) || 0, b: parseFloat(s.paddingBottom) || 0 };
        items.push({ t: 'img', src: img.currentSrc || img.src, nw: img.naturalWidth, nh: img.naturalHeight, fit, pos,
          frame: fb, rot: frame ? angle(frame) : angle(img), r: frame ? radius(frame) : 0,
          sh: frame ? shadow(cs(frame).boxShadow) : null, content: { x: ib.left - ox + pad.l, y: ib.top - oy + pad.t, w: ib.width - pad.l - pad.r, h: ib.height - pad.t - pad.b },
          href: href(img), alt: img.alt || '' });
      }
      function textRuns(el) { // runs from el's own text and inline descendants
        const runs = []; const rangeNodes = [];
        const style = (e) => { const s = cs(e); return { fs: parseFloat(s.fontSize), fw: +s.fontWeight, ff: s.fontFamily.split(',')[0].replace(/["']/g, '').trim(),
          c: rgba(s.color), ls: s.letterSpacing === 'normal' ? 0 : parseFloat(s.letterSpacing), tt: s.textTransform, it: s.fontStyle === 'italic',
          sw: parseFloat(s.webkitTextStrokeWidth) || 0, sc: rgba(s.webkitTextStrokeColor), u: s.textDecorationLine.includes('underline'), href: href(e), dir: s.direction }; };
        const pseudo = (e, which) => { const s = cs(e, which); const c = s.content; if (!c || c === 'none' || c === 'normal' || c === '""') return null;
          const txt = c.replace(/^["']|["']$/g, ''); if (!txt) return null; const st = style(e); const pc = rgba(s.color); return { text: txt, ...st, c: pc || st.c }; };
        const walk = (node, parentEl) => {
          for (const ch of node.childNodes) {
            if (ch.nodeType === 3) { if (ch.textContent.replace(/\s+/g, '') || runs.length) {
              // split where the browser wrapped the line, so headings can keep their exact line breaks (soft breaks)
              const st = style(parentEl); const txt = ch.textContent; const rr = document.createRange(); let cur = '', i0 = 0;
              const re = /\S+\s*/g; let m; while ((m = re.exec(txt))) { rr.setStart(ch, m.index); rr.setEnd(ch, m.index + m[0].trimEnd().length || m.index + 1);
                const q = rr.getClientRects()[0]; const top = q ? Math.round(q.top) : null;
                if (top !== null && window.__lastTop !== undefined && top > window.__lastTop + 4) { if (cur) runs.push({ text: cur, ...st }); runs.push({ br: true, soft: true }); cur = ''; }
                if (top !== null) window.__lastTop = top; cur += txt.slice(i0, m.index) + m[0]; i0 = m.index + m[0].length; }
              cur += txt.slice(i0); if (cur) runs.push({ text: cur, ...st }); rangeNodes.push(ch); } }
            else if (ch.nodeType === 1) {
              if (ch.tagName === 'BR') { runs.push({ br: true }); continue; }
              if (['IMG', 'svg', 'SVG'].includes(ch.tagName)) continue;
              const cst = cs(ch); const d = cst.display;
              // a plain inline-block (no box of its own, e.g. an isolated Latin name) reads as part of the sentence
              const plainIB = d === 'inline-block' && !(rgba(cst.backgroundColor) || { a: 0 }).a && !(parseFloat(cst.paddingLeft) || parseFloat(cst.paddingTop)) && !(parseFloat(cst.borderTopWidth))
                && ![...ch.querySelectorAll('*')].some((x) => !isInline(cs(x).display));
              if ((!isInline(d) && !plainIB) || !visible(ch)) continue;
              if (plainIB) ch.dataset.pxInText = '1';
              const b4 = pseudo(ch, '::before'); if (b4) runs.push(b4); walk(ch, ch); const af = pseudo(ch, '::after'); if (af) runs.push(af);
            }
          }
        };
        window.__lastTop = undefined;
        const b4 = pseudo(el, '::before'); if (b4) runs.push(b4);
        walk(el, el);
        const af = pseudo(el, '::after'); if (af) runs.push(af);
        return { runs, rangeNodes };
      }
      // native decorations: the 45° blade and the kicker bars (drawn as PowerPoint shapes, not pictures)
      for (const bl of pg.querySelectorAll('.blade')) items.push({ t: 'blade', ...box(bl), c: rgba(cs(bl, '::before').backgroundColor) });
      for (const k of pg.querySelectorAll('.kick')) { if (!visible(k)) continue; const ps = cs(k, '::before'); if (ps.display === 'none' || ps.content === 'none') continue;
        const w = parseFloat(ps.width) || 40, h = parseFloat(ps.height) || 4; const kr = k.getBoundingClientRect(); const rtl = cs(k).direction === 'rtl';
        items.push({ t: 'bar', x: (rtl ? kr.right - w : kr.left) - ox, y: kr.top - oy + (kr.height - h) / 2, w, h, r: parseFloat(ps.borderTopLeftRadius) || 0, c: rgba(ps.backgroundColor) }); }
      const all = [pg, ...pg.querySelectorAll('*')];
      for (const el of all) {
        if (el !== pg && !visible(el)) continue;
        if (el.closest('svg') && el.tagName.toLowerCase() !== 'svg') continue;
        const s = cs(el); const tag = el.tagName.toLowerCase();
        if (tag === 'svg') { el.dataset.pxId = `svg${i}_${uid++}`; const bx = box(el.closest('.qr') || el);
          items.push({ t: 'svg', id: el.dataset.pxId, ...bx, rot: angle(el), href: href(el), isQr: !!el.closest('.qr') }); continue; }
        if (tag === 'img') { const fr = el.parentElement.classList.contains('ph') ? el.parentElement : null; imgItem(el, fr); continue; }
        if (el !== pg) {
          const fill = rgba(s.backgroundColor); const hasBgImg = s.backgroundImage && s.backgroundImage !== 'none'; const clip = s.clipPath && s.clipPath !== 'none';
          const isPh = el.classList.contains('ph'); const coverImg = isPh && el.querySelector('img') && cs(el.querySelector('img')).objectFit === 'cover';
          const bw = ['Top', 'Right', 'Bottom', 'Left'].some((k) => (parseFloat(s[`border${k}Width`]) || 0) > 0 && s[`border${k}Style`] !== 'none');
          if (!hasBgImg && !clip && !coverImg && ((fill && fill.a > 0) || bw)) addShape(el, isPh ? 'mat' : 'box');
          if (coverImg) el.dataset.pxShape = '1';
          if (hasBgImg && /^linear-gradient/.test(s.backgroundImage) && !clip) { items.push({ t: 'grad', ...box(el), rot: angle(el), r: radius(el), bg: s.backgroundImage }); el.dataset.pxShape = '1'; }
        }
        if (isInline(s.display) || el.dataset.pxInText) continue;
        if (/flex|grid/.test(s.display)) {
          // flex/grid items: each anonymous text run is its own item, placed where the browser put it
          const styleOf = (e) => { const t = cs(e); return { fs: parseFloat(t.fontSize), fw: +t.fontWeight, ff: t.fontFamily.split(',')[0].replace(/["']/g, '').trim(),
            c: rgba(t.color), ls: t.letterSpacing === 'normal' ? 0 : parseFloat(t.letterSpacing), tt: t.textTransform, it: t.fontStyle === 'italic',
            sw: parseFloat(t.webkitTextStrokeWidth) || 0, sc: rgba(t.webkitTextStrokeColor), u: t.textDecorationLine.includes('underline'), href: href(e), dir: t.direction }; };
          const rtlF = s.direction === 'rtl'; const lhF = s.lineHeight === 'normal' ? parseFloat(s.fontSize) * 1.25 : parseFloat(s.lineHeight);
          for (const tn of el.childNodes) {
            if (tn.nodeType !== 3 || !tn.textContent.trim()) continue;
            const rg = document.createRange(); rg.selectNodeContents(tn); const q = [...rg.getClientRects()].filter((r) => r.width);
            if (!q.length) continue; const L = Math.min(...q.map((r) => r.left)), T = Math.min(...q.map((r) => r.top)), Rr = Math.max(...q.map((r) => r.right)), B = Math.max(...q.map((r) => r.bottom));
            const ts = tn.textContent.replace(/\s+/g, ' '); const lead = /^\s/.test(tn.textContent), trail = /\s$/.test(tn.textContent);
            items.push({ t: 'text', x: L - ox, y: T - oy, ct: T - oy, w: Rr - L, h: B - T, runs: [{ text: ts.trim(), ...styleOf(el) }], align: rtlF ? 'r' : 'l', rtl: rtlF, lh: lhF,
              ws: 'nowrap', nlines: new Set(q.map((r) => Math.round(r.top))).size, rot: angle(el), tag: '#text', lead, trail });
          }
          continue;
        }
        const { runs, rangeNodes } = textRuns(el);
        if (!runs.some((r) => r.text && r.text.trim())) continue;
        // where the text really is: union of the line boxes of its own text
        const rg = document.createRange(); let L = 1e9, T = 1e9, Rr = -1e9, B = -1e9; const lines = [];
        for (const tn of rangeNodes) { rg.selectNodeContents(tn); for (const q of rg.getClientRects()) { if (!q.width) continue; L = Math.min(L, q.left); T = Math.min(T, q.top); Rr = Math.max(Rr, q.right); B = Math.max(B, q.bottom); lines.push(Math.round(q.top)); } }
        const er = el.getBoundingClientRect(); const pl = parseFloat(s.paddingLeft) + parseFloat(s.borderLeftWidth), pr = parseFloat(s.paddingRight) + parseFloat(s.borderRightWidth);
        const pt = parseFloat(s.paddingTop) + parseFloat(s.borderTopWidth);
        const cL = er.left + pl, cR = er.right - pr;
        if (L > 1e8) { L = cL; Rr = cR; T = er.top + pt; B = er.bottom; }
        const al = s.textAlign; const rtl = s.direction === 'rtl';
        const align = al === 'center' ? 'c' : al === 'justify' ? 'j' : (al === 'right' || (al === 'end' && !rtl) || (al === 'start' && rtl)) ? 'r' : 'l';
        const lh = s.lineHeight === 'normal' ? parseFloat(s.fontSize) * 1.25 : parseFloat(s.lineHeight);
        let x, w; if (align === 'l') { x = L; w = Math.max(cR, Rr) - L; } else if (align === 'r') { x = Math.min(cL, L); w = Rr - x; } else { x = Math.min(cL, L); w = Math.max(cR, Rr) - x; }
        items.push({ t: 'text', x: x - ox, y: T - oy, ct: er.top + pt - oy, w, h: B - T, runs, align, rtl, lh, ws: s.whiteSpace, nlines: new Set(lines).size, rot: angle(el), tag });
      }
      const bgAll = pgBg; // page background colour becomes the slide background
      return { items, bg: bgAll, cls: pg.className, W: R.width, H: R.height };
    }, i);
    // decoration layer: hide text, pictures, svgs and native shapes, keep the rest (blade, kicker bars, outlines)
    const handle = await p.evaluateHandle((i) => document.querySelectorAll('section.pg')[i], i);
    await p.addStyleTag({ content: `.px-deco *, .px-deco *::before, .px-deco *::after{color:transparent!important;-webkit-text-stroke-color:transparent!important;text-shadow:none!important}
      .px-deco img,.px-deco svg,.px-deco .qr{visibility:hidden!important}
      .px-deco [data-px-shape]{background:transparent!important;box-shadow:none!important;border-color:transparent!important}
      .px-deco{background:transparent!important}.px-deco .blade{display:none!important}.px-deco .kick::before{visibility:hidden!important}` });
    await p.evaluate((el) => el.classList.add('px-deco'), handle);
    const deco = path.join(outDir, `deco_${String(i + 1).padStart(2, '0')}.png`);
    await handle.screenshot({ path: deco, omitBackground: true });
    await p.evaluate((el) => el.classList.remove('px-deco'), handle);
    // svgs: render each one alone at 4x from its own markup (the original logo / QR SVG)
    for (const it of data.items.filter((x) => x.t === 'svg')) {
      const sel = `[data-px-id="${it.id}"]`; const outer = await p.$eval(sel, (e) => { const c = e.cloneNode(true); c.setAttribute('width', e.getBoundingClientRect().width); c.setAttribute('height', e.getBoundingClientRect().height); return c.outerHTML; });
      const q = await b.newPage({ viewport: { width: Math.ceil(it.w) + 2, height: Math.ceil(it.h) + 2 }, deviceScaleFactor: 4 });
      await q.setContent(`<html><body style="margin:0;background:transparent">${outer}</body></html>`);
      const f = path.join(outDir, `${it.id}_p${i + 1}.png`); await (await q.$('svg')).screenshot({ path: f, omitBackground: true }); await q.close(); it.file = f;
    }
    data.deco = deco; pages.push(data);
    process.stdout.write(`page ${i + 1}/${n}: ${data.items.length} items\n`);
  }
  // pictures: write each data-URI once
  const seen = new Map(); let k = 0;
  for (const pgd of pages) for (const it of pgd.items) if (it.t === 'img') {
    if (!seen.has(it.src)) { const m = it.src.match(/^data:image\/(\w+);base64,(.*)$/); const ext = m ? (m[1] === 'jpeg' ? 'jpg' : m[1]) : 'bin';
      const f = path.join(outDir, `img_${String(k++).padStart(3, '0')}.${ext}`); if (m) fs.writeFileSync(f, Buffer.from(m[2], 'base64')); seen.set(it.src, f); }
    it.file = seen.get(it.src); delete it.src;
  }
  fs.writeFileSync(path.join(outDir, 'pages.json'), JSON.stringify(pages));
  await b.close(); console.log('wrote', path.join(outDir, 'pages.json'));
})();
