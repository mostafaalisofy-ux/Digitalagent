#!/usr/bin/env python3
"""SayTamm company profile v8, editable PowerPoint (16:9), 2026-12-23 (owner request: the full, uncompressed, editable file).
Step 2 of 2: reads the page JSON written by pptx_v8_extract.cjs (the v8 HTML as the browser lays it out) and builds native
PowerPoint objects at the same positions: text boxes (real text, fonts, sizes, colours, letter-spacing, links), pictures at
the print master's resolution (cropped, not flattened, so Change Picture and re-cropping work), rounded cards and mats with
soft shadows, the symbol and QR codes from the original SVGs, and one small decoration picture per slide for what PowerPoint
cannot draw natively (the 45° blade, kicker bars).
Fonts are referenced, never embedded: install Satoshi (Fontshare) and, for the Arabic edition, Cairo (Google Fonts).
Usage (repo root): python3 docs/profile/build_profile_pptx_v8.py <extract_dir> <out.pptx>"""
import json, math, os, re, sys
from PIL import Image
from lxml import etree
from pptx import Presentation
from pptx.util import Emu, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR, MSO_AUTO_SIZE
from pptx.enum.shapes import MSO_SHAPE
from pptx.oxml.ns import qn

SRC, OUT = sys.argv[1], sys.argv[2]
PAGES = json.load(open(os.path.join(SRC, 'pages.json'), encoding='utf-8'))
PX = 6350                                   # 1920 px = 13.333 in
E = lambda v: Emu(int(round(v * PX)))
prs = Presentation(); prs.slide_width, prs.slide_height = E(1920), E(1080)
BLANK = prs.slide_layouts[6]

def hexc(c): return '%02X%02X%02X' % (round(c['r']), round(c['g']), round(c['b']))
def font_for(ff, fw):
    """family name as Office lists it (static OTF/TTF), plus the bold flag"""
    if ff.lower().startswith('cairo'):
        return {400: ('Cairo', False), 500: ('Cairo Medium', False), 600: ('Cairo SemiBold', False), 700: ('Cairo', True),
                800: ('Cairo ExtraBold', False), 900: ('Cairo Black', False)}.get(min([400, 500, 600, 700, 800, 900], key=lambda w: abs(w - fw)))
    if fw >= 800: return ('Satoshi Black', False)
    if fw >= 650: return ('Satoshi', True)
    if fw >= 500: return ('Satoshi Medium', False)
    return ('Satoshi', False)
def set_fill(spPr_or_rPr, c, tag='a:solidFill'):
    sf = etree.SubElement(spPr_or_rPr, qn(tag)); clr = etree.SubElement(sf, qn('a:srgbClr'), val=hexc(c))
    if c.get('a', 1) < 1: etree.SubElement(clr, qn('a:alpha'), val=str(int(c['a'] * 100000)))
    return sf
def shadow_xml(spPr, sh, w, h):
    if not sh or sh['c']['a'] <= 0: return
    eff = spPr.find(qn('a:effectLst'))
    if eff is None: eff = etree.SubElement(spPr, qn('a:effectLst'))
    dist = math.hypot(sh['dx'], sh['dy']); d = math.degrees(math.atan2(sh['dy'], sh['dx'])) % 360
    sx = max(50, min(100, (w + 2 * sh['spread']) / max(w, 1) * 100)); sy = max(50, min(100, (h + 2 * sh['spread']) / max(h, 1) * 100))
    o = etree.SubElement(eff, qn('a:outerShdw'), blurRad=str(int(sh['blur'] * PX)), dist=str(int(dist * PX)), dir=str(int(d * 60000)),
                         sx=str(int(sx * 1000)), sy=str(int(sy * 1000)), algn='ctr', rotWithShape='0')
    clr = etree.SubElement(o, qn('a:srgbClr'), val=hexc(sh['c'])); etree.SubElement(clr, qn('a:alpha'), val=str(int(sh['c']['a'] * 100000)))
def round_geom(spPr, r, w, h):
    g = spPr.find(qn('a:prstGeom'))
    if g is None: g = etree.SubElement(spPr, qn('a:prstGeom'))
    g.set('prst', 'roundRect' if r > 0 else 'rect')
    for ch in list(g): g.remove(ch)
    av = etree.SubElement(g, qn('a:avLst'))
    if r > 0: etree.SubElement(av, qn('a:gd'), name='adj', fmla='val %d' % int(min(50000, r / max(1, min(w, h)) * 100000)))
def order_spPr(spPr):
    """keep spPr children in schema order: xfrm, geom, fill, ln, effectLst"""
    rank = {qn('a:xfrm'): 0, qn('a:prstGeom'): 1, qn('a:custGeom'): 1, qn('a:noFill'): 2, qn('a:solidFill'): 2, qn('a:gradFill'): 2,
            qn('a:blipFill'): 2, qn('a:ln'): 3, qn('a:effectLst'): 4}
    kids = sorted(list(spPr), key=lambda e: rank.get(e.tag, 9))
    for k in kids: spPr.remove(k)
    for k in kids: spPr.append(k)

def add_rule(sl, x, y, w, h, c):
    shp = sl.shapes.add_shape(MSO_SHAPE.RECTANGLE, E(x), E(y), E(max(w, 0.5)), E(max(h, 0.5))); shp.shadow.inherit = False
    spPr = shp._element.spPr
    for tag in ('a:solidFill', 'a:noFill', 'a:ln'):
        for e in spPr.findall(qn(tag)): spPr.remove(e)
    set_fill(spPr, c); ln = etree.SubElement(spPr, qn('a:ln')); etree.SubElement(ln, qn('a:noFill')); order_spPr(spPr)
    st = shp._element.find(qn('p:style'))
    if st is not None: shp._element.remove(st)
    shp.name = 'Rule'

def add_shape(sl, it):
    w, h = it['w'], it['h']
    if w < 0.5 or h < 0.5: return
    sd = it.get('sides') or {}; act = {k: v for k, v in sd.items() if v}
    uniform = len(act) == 4 and len({(v['w'], hexc(v['c']), v['c']['a']) for v in act.values()}) == 1
    it['line'] = act['t'] if uniform else None
    if not it['fill'] and not uniform and not it['sh']:
        # rules only: one thin rectangle per border side
        x, y = it['x'], it['y']
        if sd.get('t'): add_rule(sl, x, y, w, sd['t']['w'], sd['t']['c'])
        if sd.get('b'): add_rule(sl, x, y + h - sd['b']['w'], w, sd['b']['w'], sd['b']['c'])
        if sd.get('l'): add_rule(sl, x, y, sd['l']['w'], h, sd['l']['c'])
        if sd.get('r'): add_rule(sl, x + w - sd['r']['w'], y, sd['r']['w'], h, sd['r']['c'])
        return
    if not uniform and act:
        x, y = it['x'], it['y']   # filled card with single-side borders: card first, rules on top (added below)
        it['_rules'] = [(x, y, w, sd['t']['w'], sd['t']['c'])] if sd.get('t') else []
        if sd.get('b'): it['_rules'].append((x, y + h - sd['b']['w'], w, sd['b']['w'], sd['b']['c']))
    shp = sl.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE if it['r'] > 0 else MSO_SHAPE.RECTANGLE, E(it['x']), E(it['y']), E(w), E(h))
    shp.shadow.inherit = False
    spPr = shp._element.spPr; round_geom(spPr, it['r'], w, h)
    for tag in ('a:solidFill', 'a:noFill', 'a:ln'):
        for e in spPr.findall(qn(tag)): spPr.remove(e)
    if it['fill']: set_fill(spPr, it['fill'])
    else: etree.SubElement(spPr, qn('a:noFill'))
    ln = etree.SubElement(spPr, qn('a:ln'))
    if it['line']: ln.set('w', str(int(it['line']['w'] * PX))); set_fill(ln, it['line']['c'])
    else: etree.SubElement(ln, qn('a:noFill'))
    shadow_xml(spPr, it['sh'], w, h); order_spPr(spPr)
    if it['rot']: shp.rotation = it['rot']
    shp.text_frame.text = ''; shp.name = 'Card' if it['kind'] == 'box' else 'Mat'
    # no theme style refs: they would add an outline and text colour of their own
    st = shp._element.find(qn('p:style'))
    if st is not None: shp._element.remove(st)
    for rr in it.get('_rules', []): add_rule(sl, *rr)

def pct(v, total_over):  # object-position: '30%' → share of the overflow; '12px' → px
    v = str(v)
    if v.endswith('%'): return float(v[:-1]) / 100 * total_over
    try: return float(re.sub('[a-z]+$', '', v))
    except ValueError: return total_over / 2

def add_img(sl, it):
    f = it['file']; nw, nh = it['nw'], it['nh']
    if not os.path.exists(f) or not nw or not nh: return
    fr, ct = it['frame'], it['content']; pos = (it.get('pos') or ['50%', '50%']) + ['50%']
    if it['fit'] == 'cover':
        x, y, w, h = fr['x'], fr['y'], fr['w'], fr['h']
        s = max(w / nw, h / nh); dw, dh = nw * s, nh * s
        offx, offy = pct(pos[0], dw - w), pct(pos[1], dh - h)
        pic = sl.shapes.add_picture(f, E(x), E(y), E(w), E(h))
        pic.crop_left = offx / dw; pic.crop_right = (dw - w - offx) / dw; pic.crop_top = offy / dh; pic.crop_bottom = (dh - h - offy) / dh
        r = it['r']
    else:
        cw, ch = ct['w'], ct['h']
        if it['fit'] == 'contain':
            s = min(cw / nw, ch / nh); w, h = nw * s, nh * s
            x, y = ct['x'] + pct(pos[0], cw - w), ct['y'] + pct(pos[1], ch - h)
        else: x, y, w, h = ct['x'], ct['y'], cw, ch
        pic = sl.shapes.add_picture(f, E(x), E(y), E(w), E(h)); r = 0
    spPr = pic._element.spPr; round_geom(spPr, r, w, h)
    if it['fit'] == 'cover': shadow_xml(spPr, it['sh'], w, h)
    order_spPr(spPr)
    if it['rot']: pic.rotation = it['rot']
    if it.get('href'): pic.click_action.hyperlink.address = it['href']
    pic.name = 'Picture' + (f": {it['alt'][:40]}" if it.get('alt') else '')

def add_svg(sl, it):
    if not os.path.exists(it.get('file', '')): return
    pic = sl.shapes.add_picture(it['file'], E(it['x']), E(it['y']), E(it['w']), E(it['h']))
    if it.get('href'): pic.click_action.hyperlink.address = it['href']
    pic.name = 'QR code' if it['isQr'] else 'SayTamm symbol'

def add_deco(sl, f):
    im = Image.open(f); bb = im.getchannel('A').point(lambda a: 255 if a > 6 else 0).getbbox()
    if not bb: return
    sc = im.width / 1920; pad = 2
    bb = (max(0, bb[0] - pad), max(0, bb[1] - pad), min(im.width, bb[2] + pad), min(im.height, bb[3] + pad))
    out = f.replace('.png', '_crop.png'); im.crop(bb).save(out, optimize=True)
    pic = sl.shapes.add_picture(out, E(bb[0] / sc), E(bb[1] / sc), E((bb[2] - bb[0]) / sc), E((bb[3] - bb[1]) / sc)); pic.name = 'Decoration (blade, rules)'

ALIGN = {'l': PP_ALIGN.LEFT, 'r': PP_ALIGN.RIGHT, 'c': PP_ALIGN.CENTER, 'j': PP_ALIGN.JUSTIFY}
def add_text(sl, it):
    runs = it['runs']; pre = it['ws'] in ('pre', 'pre-wrap', 'pre-line')
    # paragraphs: split at <br>, collapse whitespace like the browser
    fsmax = max((r.get('fs', 0) for r in runs if not r.get('br')), default=20)
    keep = fsmax >= 34                      # headings, quotes and big figures keep the browser's line breaks
    paras = [[]]
    for r in runs:
        if r.get('br') and r.get('soft'):
            if keep and paras[-1]: paras[-1].append(('\v', r))
            continue
        if r.get('br'): paras.append([]); continue
        t = r['text'] if pre else re.sub(r'\s+', ' ', r['text'])
        if r.get('tt') == 'uppercase': t = t.upper()
        paras[-1].append((t, r))
    for p in paras:
        if p: p[0] = (p[0][0].lstrip(), p[0][1]); p[-1] = (p[-1][0].rstrip(), p[-1][1])
    if not any(t.strip() for p in paras for t, _ in p if t != '\v'): return
    fs0 = max((r['fs'] for p in paras for _, r in p if 'fs' in r), default=20); lh = it['lh']
    cairo = any(r.get('ff', '').lower().startswith('cairo') for p in paras for _, r in p)
    # where the first line starts: the block's content top, unless the text sits lower inside it (centred items)
    y = it['ct'] if it['y'] - it['ct'] < 0.6 * lh else it['y'] - max(0, (fs0 * 1.3 - lh) / 2)
    nl = max(1, it['nlines']); h = max(it['h'], lh * nl)
    # a little extra width so PowerPoint never wraps a line the browser kept whole
    x, w = it['x'], it['w']; extra = max(6, w * (0.12 if keep else 0.015))
    if it['align'] == 'l': w += extra
    elif it['align'] == 'r': x -= extra; w += extra
    else: x -= extra / 2; w += extra
    tb = sl.shapes.add_textbox(E(x), E(y), E(w), E(h)); tf = tb.text_frame
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
    tf.word_wrap = it['ws'] not in ('nowrap', 'pre'); tf.auto_size = MSO_AUTO_SIZE.NONE; tf.vertical_anchor = MSO_ANCHOR.TOP
    if it['rot']: tb.rotation = it['rot']
    AR = re.compile('[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]')
    first = True
    for p in paras:
        has_ar = any(AR.search(t) for t, _ in p if t != '\v')
        para = tf.paragraphs[0] if first else tf.add_paragraph(); first = False
        para.alignment = ALIGN[it['align']]; para.line_spacing = Pt(lh * 0.5); para.space_before = para.space_after = Pt(0)
        # Arabic paragraphs read right to left; a paragraph of figures or Latin only stays left to right (as the page isolates it)
        if it['rtl'] and has_ar: para._p.get_or_add_pPr().set('rtl', '1')
        for k, (t, r) in enumerate(p):
            if t == '\v':
                para._p.append(etree.Element(qn('a:br'))); continue
            if k + 1 < len(p) and p[k + 1][0] == '\v': t = t.rstrip()
            if k > 0 and p[k - 1][0] == '\v': t = t.lstrip()
            if not t: continue
            if it['rtl'] and has_ar and r.get('dir') == 'ltr' and not AR.search(t): t = '\u200e' + t + '\u200e'   # keep an isolated Latin span in order
            run = para.add_run(); run.text = t; f = run.font
            name, bold = font_for(r['ff'], r['fw']); scale = 0.92 if r['ff'].lower().startswith('cairo') else 1.0
            f.size = Pt(round(r['fs'] * 0.5 * scale * 2) / 2); f.bold = bold; f.italic = r.get('it', False); f.name = name
            rPr = run._r.get_or_add_rPr()
            for tag in ('a:ea', 'a:cs'): etree.SubElement(rPr, qn(tag), typeface=name)
            if r.get('ls'): rPr.set('spc', str(int(round(r['ls'] * 0.5 * 100))))
            if r.get('u'): f.underline = True
            c = r.get('c') or {'r': 9, 'g': 9, 'b': 13, 'a': 1}
            for e in rPr.findall(qn('a:solidFill')): rPr.remove(e)
            if r.get('sw', 0) > 0 and c['a'] == 0:           # outlined type (.outline)
                ln = etree.Element(qn('a:ln'), w=str(int(r['sw'] * PX))); set_fill(ln, r.get('sc') or {'r': 9, 'g': 9, 'b': 13, 'a': 1})
                rPr.insert(0, ln); etree.SubElement(rPr, qn('a:noFill'))
                rPr.insert(1, rPr[-1])
            else:
                sf = etree.Element(qn('a:solidFill')); clr = etree.SubElement(sf, qn('a:srgbClr'), val=hexc(c))
                if c['a'] < 1: etree.SubElement(clr, qn('a:alpha'), val=str(int(c['a'] * 100000)))
                rPr.insert(0, sf)
            # rPr children order: ln, fill, ..., latin, ea, cs, hlinkClick
            lat = rPr.find(qn('a:latin'))
            if lat is not None: rPr.remove(lat); rPr.insert(len([e for e in rPr if e.tag in (qn('a:ln'), qn('a:solidFill'), qn('a:noFill'))]), lat)
    href = next((r.get('href') for p in paras for _, r in p if r.get('href')), None)
    if href: tb.click_action.hyperlink.address = href   # on the box, so the text keeps its own colour (no hyperlink styling)
    tb.name = 'Text: ' + ''.join(t for p in paras for t, _ in p if t != '\v')[:40]

for i, pg in enumerate(PAGES):
    sl = prs.slides.add_slide(BLANK)
    if pg['bg']: sl.background.fill.solid(); sl.background.fill.fore_color.rgb = RGBColor.from_string(hexc(pg['bg']))
    items = pg['items']
    for it in items:
        if it['t'] == 'shape': add_shape(sl, it)
        elif it['t'] == 'img': add_img(sl, it)
        elif it['t'] == 'svg': add_svg(sl, it)
    add_deco(sl, pg['deco'])
    for it in items:
        if it['t'] == 'text': add_text(sl, it)
prs.core_properties.title = 'SayTamm Company Profile 2026'; prs.core_properties.author = 'SayTamm'
prs.save(OUT); print('wrote', OUT, len(PAGES), 'slides', round(os.path.getsize(OUT) / 1e6, 1), 'MB')
