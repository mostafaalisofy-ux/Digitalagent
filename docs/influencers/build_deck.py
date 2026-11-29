#!/usr/bin/env python3
"""SayTamm influencer portfolio: rebuilds the owner's « Influencer Portfolio.pptx» (Drive) in the SayTamm identity.
Reuses the original campaign media (client logos, creator videos with their poster frames, photos) from the unpacked source
deck; every slide, word and layout is new. Figures are copied as they stand in the source (see README for the ones to confirm).
Usage (repo root): python3 docs/influencers/build_deck.py
Needs handover/influencers/src/x/ (the source .pptx unzipped). Output: handover/influencers/SayTamm_Influencer_Portfolio.pptx"""
import os, re
from pptx import Presentation
from pptx.util import Emu, Pt
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
SRC = os.path.join(ROOT, 'handover/influencers/src/x/ppt')
MEDIA = os.path.join(SRC, 'media')
OUT = os.path.join(ROOT, 'handover/influencers/SayTamm_Influencer_Portfolio.pptx')
SYMBOL = os.path.join(ROOT, 'brand/production/logo/SayTamm_Symbol_Signature_White-Purple.png')

OB, GR, G2, SOFT, MU, PU = (RGBColor.from_string(c) for c in ('09090D', '17171E', '211F2A', 'F5F3FA', '96939F', '6C35FF'))
EN = 'Satoshi'
IN = 914400
W, H = int(13.333 * IN), int(7.5 * IN)
TRACK = 'Results from projects led by members of the SayTamm team, including work delivered at other agencies.'

# ---------- the campaigns (copy rewritten for SayTamm; figures as in the source deck) ----------
CASES = [
    dict(src=3, gal=[4], name='½M', logo='image3.png', goal='New branch opening, KSA', dur='3 days', inf='500', fol='10,881,780',
         text='For the brand’s launch, creators carried the news and widened its reach. The first step was finding influencers whose reach and engagement matched the brand’s target audience.'),
    dict(src=5, gal=[6, 7], name='Brands For Less', logo='image7.png', goal='New branches and lasting buzz', dur='Ongoing campaigns', inf='2,000+', fol='800,559,98',
         text='Creator-led activity that raised visibility for Brands For Less, supported clothing sales and amplified new branch openings across GCC markets.'),
    dict(src=8, gal=[9, 10], name='Talabat', logo='image14.png', goal='Awareness', dur='One year and ongoing', inf='1,000+', fol='100,449,48',
         text='Creator sourcing, briefing, coordination and reporting across Talabat’s activations: Talabat Pro with Costa, Talabat Padel and restaurant promotions.'),
    dict(src=11, gal=[12], name='Burger Boutique', logo='image20.png', goal='Keeping the momentum', dur='2 weeks', inf='3,000+', fol='99,66,71,126',
         text='Creator invitations, restaurant visits, content coordination and reporting for Burger Boutique’s food-led creator campaign.'),
    dict(src=13, gal=[14], name='Dabdoob', logo='image24.png', goal='Awareness and buzz', dur='4 days', inf='750', fol='99,722,13', msg='Dabdoob is now in KSA.',
         text='When Dabdoob opened its first branch in KSA, 750 influencers mentioned the brand within four days, so the new name for children’s toys reached homes across the Kingdom.'),
    dict(src=15, gal=[16], name='Domino’s Pizza', logo='image28.png', goal='Buzz', dur='12 days', inf='1,900', fol='100,888,88',
         text='Almost everyone knows Domino’s, and the brand still invests in creators. Micro-creators’ own voices connected Domino’s with local communities more naturally than traditional advertising.'),
    dict(src=17, gal=[18, 19], name='McDonald’s', logo='image32.png', goal='Buzz', dur='One month', inf='450', fol='60,787,998', msg='It’s not about the location. It’s about the brand.',
         text='Creator invitations, on-site coordination, content follow-up and reporting for a drive-thru activation: creators visited the location and filmed while ordering from the drive-thru.'),
    dict(src=20, gal=[21], name='Mycolors', logo='image39.png', goal='Rebrand: from Jothen to Mycolors', dur='5 days', inf='500', fol='50,670,44',
         text='An awareness campaign for the rebrand: 500 influencers told their audiences that Jothen is now Mycolors, to fix the new name in people’s minds and bring in new customers.'),
    dict(src=22, gal=[23, 24], name='Tim Hortons', logo='image43.png', goal='Relaunch in Kuwait', dur='2 days', inf='1,000', fol='29,545,229',
         msg='The first 50 customers to visit get a free coffee every day for a year.',
         text='The Kuwait relaunch, from creator selection and briefing to content follow-up and reporting. Creators posted in their own natural style for their smaller, more personal followings.'),
    dict(src=25, gal=[26], name='Solia', logo='image49.png', goal='Brand awareness', dur='6 months', inf='1,500', fol='80,444,315', msg='All the way from Kuwait to Riyadh.',
         text='The Riyadh launch: food and lifestyle creators invited their audiences to visit the new branch, and their posts led other Instagram users to share their own visits.'),
    dict(src=27, gal=[28, 29], name='Bath & Body Works', logo='image53.png', goal='New line launch and awareness', dur='One month', inf='1,000', fol='77,888,819',
         text='A month of creator outreach: 400 personalities focused on engaging content, and more than 600 influencers promoted the new “Red Velvet Oud” line.'),
    dict(src=30, gal=[31], name='R&B', logo='image60.png', goal='New branch opening', dur='One day, two-hour activation', inf='500', fol='60,991,717',
         text='Awareness and buzz for the new store: creators shared their visits, and the activation produced a large volume of user-generated content that kept circulating organically.'),
    dict(src=32, gal=[33], name='Health House', logo='image65.png', goal='New branch opening', dur='One day, two-hour activation', inf='300', fol='60,737,32',
         text='Creators from the health, healthy food and fitness niches, chosen to match the image Health House is building, supported the new branch opening.'),
    dict(src=34, gal=[35], name='West Elm', logo='image3.jpeg', goal='New branch opening, KSA', dur='One day, three-hour activation', inf='300', fol='33,123,44',
         text='Creators brought attention to the brand’s Instagram account and showed different products from the new store.'),
    dict(src=36, gal=[37], name='Pottery Barn', logo='image72.png', goal='New branch opening, KSA', dur='One day, three-hour activation', inf='500', fol='10,666,899',
         text='Interior design creators led the opening, joined by fashion and beauty voices; their content gave the brand material it can keep using in its own marketing.'),
    dict(src=38, gal=[39], name='Mishmash', logo='image76.png', goal='Event', dur='One day, three-hour activation', inf='300', fol='40,773,22',
         text='An event activation with creators across categories, from families to foodies.'),
    dict(src=40, gal=[41], name='Izil', logo='image80.png', goal='Awareness, Dubai', dur='One month', inf='300', fol='70,891,99',
         text='End to end: a targeted Dubai creator network aligned with Izil’s brand vision. 300 creators sourced, briefed and coordinated, with product seeding, quality control and content followed through to delivery.'),
    dict(src=42, gal=[43], name='Debenhams', logo='image84.png', goal='Awareness', dur='5 days', inf='100', fol='98,723,99',
         text='End to end: makeup artists and beauty micro-creators showed Dior’s new collection in a relatable way. Creator selection, product seeding, briefing and follow-up; top performers then featured the full range in video and photo.'),
    dict(src=44, gal=[45], name='Nessa Beauty', logo='image88.png', goal='Awareness', dur='One week', inf='100', fol='28,881,66',
         text='A gifting campaign to build awareness and goodwill for the products. Many of the creators who joined now love the brand and have become long-term customers.'),
    dict(src=46, gal=[47], name='Mazaya', logo='image92.png', goal='Awareness', dur='5 days', inf='50', fol='35,992,12',
         text='Influencers’ reach and credibility carried the features and benefits of Mazaya’s products to their audiences.'),
    dict(src=48, gal=[49], name='Nomad', logo='image96.png', goal='New location', dur='3 days', inf='200', fol='9,682,98',
         text='A micro-influencer campaign for the brand’s new location: more than 200 creators visited over three days, filmed, tried the food and invited their followers to come.'),
]


def gallery(n):
    """The source slide's pictures and videos, left to right: (kind, file, poster)."""
    x = open(f'{SRC}/slides/slide{n}.xml', encoding='utf8').read()
    rel = open(f'{SRC}/slides/_rels/slide{n}.xml.rels', encoding='utf8').read()
    R = dict(re.findall(r'Id="(rId\d+)"[^>]*Target="\.\./media/([^"]+)"', rel))
    items = []
    for pic in re.findall(r'<p:pic>.*?</p:pic>', x, re.S):
        off = re.search(r'<a:off x="(-?\d+)" y="(-?\d+)"/>', pic)
        if not off: continue
        vid = re.findall(r'r:link="(rId\d+)"', pic); emb = [R[e] for e in re.findall(r'r:embed="(rId\d+)"', pic) if e in R]
        poster = next((e for e in emb if not e.endswith('.mp4')), None)
        if not vid and poster in ('image1.jpeg', 'image2.jpeg'): continue   # the old slide background (it carries the old branding)
        items.append((int(off.group(1)), int(off.group(2)), ('video', R[vid[0]], poster) if vid else ('image', poster, None)))
    items.sort(key=lambda a: (a[0], a[1]))
    return [i[2] for i in items]


# ---------- drawing helpers ----------
prs = Presentation(); prs.slide_width, prs.slide_height = W, H
BLANK = prs.slide_layouts[6]


def new_slide():
    s = prs.slides.add_slide(BLANK); bg = s.background.fill; bg.solid(); bg.fore_color.rgb = OB; return s


def box(s, x, y, w, h, fill, shape=MSO_SHAPE.RECTANGLE, radius=None):
    r = s.shapes.add_shape(shape, Emu(x), Emu(y), Emu(w), Emu(h)); r.fill.solid(); r.fill.fore_color.rgb = fill; r.line.fill.background(); r.shadow.inherit = False
    if radius is not None and shape == MSO_SHAPE.ROUNDED_RECTANGLE: r.adjustments[0] = radius
    return r


def text(s, x, y, w, h, runs, size=14, color=SOFT, bold=False, align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.TOP, spacing=None, line=None, font=EN):
    """runs: a string, or a list of paragraphs, each a string or a list of (text, {size, color, bold}) pieces."""
    tb = s.shapes.add_textbox(Emu(x), Emu(y), Emu(w), Emu(h)); tf = tb.text_frame; tf.word_wrap = True
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0; tf.vertical_anchor = anchor
    paras = runs if isinstance(runs, list) else [runs]
    for i, para in enumerate(paras):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph(); p.alignment = align
        if line: p.line_spacing = line
        if spacing is not None and i: p.space_before = Pt(spacing)
        for t, o in ([(para, {})] if isinstance(para, str) else para):
            r = p.add_run(); r.text = t; f = r.font; f.name = o.get('font', font); f.size = Pt(o.get('size', size)); f.bold = o.get('bold', bold)
            f.color.rgb = o.get('color', color)
    return tb


def picture_fit(s, path, x, y, w, h):
    iw, ih = Image.open(path).size; k = min(w / iw, h / ih); pw, ph = int(iw * k), int(ih * k)
    return s.shapes.add_picture(path, Emu(x + (w - pw) // 2), Emu(y + (h - ph) // 2), Emu(pw), Emu(ph))


def brand_head(s, label, right=None):
    """Top strip: the symbol, «Say Tamm», a label; the page marker on the right."""
    m = int(0.6 * IN); picture_fit(s, SYMBOL, m, int(0.42 * IN), int(0.32 * IN), int(0.38 * IN))
    text(s, m + int(0.45 * IN), int(0.44 * IN), int(4 * IN), int(0.35 * IN), [[('Say Tamm', {'bold': True, 'size': 13}), ('   ' + label, {'color': MU, 'size': 11})]])
    if right: text(s, W - m - int(3 * IN), int(0.46 * IN), int(3 * IN), int(0.35 * IN), right, size=11, color=MU, align=PP_ALIGN.RIGHT)


def logo_card(s, path, x, y, size):
    box(s, x, y, size, size, SOFT, MSO_SHAPE.ROUNDED_RECTANGLE, 0.12)
    pad = int(size * 0.13); picture_fit(s, os.path.join(MEDIA, path), x + pad, y + pad, size - 2 * pad, size - 2 * pad)


# ---------- 1. cover ----------
s = new_slide()
box(s, 0, 0, int(0.09 * IN), H, PU)                                                         # the accent: a thin purple edge
picture_fit(s, SYMBOL, int(0.9 * IN), int(0.85 * IN), int(0.9 * IN), int(1.08 * IN))
text(s, int(0.9 * IN), int(2.55 * IN), int(9 * IN), int(0.4 * IN), 'SAY TAMM  ·  PORTFOLIO', size=13, color=MU, bold=True)
text(s, int(0.9 * IN), int(3.0 * IN), int(11 * IN), int(2.2 * IN), ['Influencer', 'marketing.'], size=72, bold=True, line=0.92)
text(s, int(0.9 * IN), int(5.35 * IN), int(8.5 * IN), int(0.6 * IN),
     'Selected creator campaigns: launches, openings, rebrands and buzz, from a handful of voices to thousands.', size=16, color=MU)
text(s, int(0.9 * IN), int(6.55 * IN), int(9 * IN), int(0.4 * IN), TRACK, size=10, color=MU)
text(s, W - int(3.4 * IN), int(6.55 * IN), int(2.5 * IN), int(0.4 * IN), 'saytamm.com', size=12, bold=True, align=PP_ALIGN.RIGHT)

# ---------- 2. how we run a creator campaign ----------
s = new_slide(); brand_head(s, 'Influencer marketing', '02')
text(s, int(0.6 * IN), int(1.35 * IN), int(7.5 * IN), int(1.8 * IN), ['Creators who move', 'people to act.'], size=46, bold=True, line=0.95)
text(s, int(0.6 * IN), int(3.2 * IN), int(5.6 * IN), int(1.4 * IN),
     'We plan creator campaigns around a business moment: a new branch, a launch, a relaunch or a rebrand. Then we run them end to end, and report on what was delivered.',
     size=15, color=MU, line=1.15)
steps = [('Select', 'Creators whose reach, niche and audience fit the brand.'), ('Brief', 'One clear message, and the freedom to say it in their own voice.'),
         ('Coordinate', 'Invitations, visits, on-site activations and product seeding.'), ('Follow up', 'Content checked and followed through to delivery.'),
         ('Report', 'What went live, who it reached, what comes next.')]
x0, y0, cw, ch, gap = int(6.75 * IN), int(1.4 * IN), int(5.95 * IN), int(0.98 * IN), int(0.1 * IN)
for i, (h1, d) in enumerate(steps):
    y = y0 + i * (ch + gap); box(s, x0, y, cw, ch, GR, MSO_SHAPE.ROUNDED_RECTANGLE, 0.08)
    text(s, x0 + int(0.3 * IN), y + int(0.17 * IN), int(0.6 * IN), int(0.4 * IN), f'0{i + 1}', size=12, color=PU, bold=True)
    text(s, x0 + int(0.95 * IN), y + int(0.13 * IN), cw - int(1.2 * IN), int(0.8 * IN), [[(h1, {'bold': True, 'size': 16})], [(d, {'size': 12, 'color': MU})]], spacing=2)
text(s, int(0.6 * IN), int(6.55 * IN), int(5.8 * IN), int(0.5 * IN), TRACK, size=10, color=MU)

# ---------- 3. the brands in this portfolio ----------
s = new_slide(); brand_head(s, 'Influencer marketing', '03')
text(s, int(0.6 * IN), int(1.3 * IN), int(9 * IN), int(0.8 * IN), f'{len(CASES)} campaigns in this portfolio.', size=34, bold=True)
cols, cs, gx, gy = 7, int(1.45 * IN), int(0.29 * IN), int(0.3 * IN)
gx0 = (W - (cols * cs + (cols - 1) * gx)) // 2
for i, c in enumerate(CASES):
    logo_card(s, c['logo'], gx0 + (i % cols) * (cs + gx), int(2.35 * IN) + (i // cols) * (cs + gy), cs)

# ---------- the campaigns ----------
page = 4
for k, c in enumerate(CASES, 1):
    s = new_slide(); brand_head(s, 'Influencer marketing', f'{k:02d} / {len(CASES)}')
    m = int(0.6 * IN)
    logo_card(s, c['logo'], m, int(1.45 * IN), int(2.2 * IN))
    text(s, m, int(3.95 * IN), int(5.2 * IN), int(0.4 * IN), 'GOAL', size=11, color=PU, bold=True)
    text(s, m, int(4.25 * IN), int(5.6 * IN), int(0.9 * IN), c['goal'], size=22, bold=True, line=1.0)
    text(s, m, int(5.0 * IN), int(5.6 * IN), int(2.0 * IN), c['text'], size=14, color=MU, line=1.15)
    # the client's name and the figures
    rx = int(6.75 * IN); rw = W - rx - m
    text(s, rx, int(1.4 * IN), rw, int(1.0 * IN), c['name'], size=48, bold=True)
    stats = [(c['inf'], 'Influencers'), (c['fol'], 'Influencers’ combined followers'), (c['dur'], 'Duration')]
    sy = int(2.75 * IN)
    for i, (v, lab) in enumerate(stats):
        y = sy + i * int(1.05 * IN); box(s, rx, y, rw, int(0.03 * IN), G2)
        text(s, rx, y + int(0.2 * IN), int(3.2 * IN), int(0.4 * IN), lab, size=13, color=MU)
        text(s, rx + int(2.6 * IN), y + int(0.08 * IN), rw - int(2.6 * IN), int(0.7 * IN), v, size=26 if len(v) < 16 else 20, bold=True, align=PP_ALIGN.RIGHT)
    if c.get('msg'):
        y = sy + 3 * int(1.05 * IN) + int(0.15 * IN); box(s, rx, y, int(0.06 * IN), int(0.9 * IN), PU)
        text(s, rx + int(0.25 * IN), y, rw - int(0.25 * IN), int(0.3 * IN), 'CAMPAIGN MESSAGE', size=10, color=MU, bold=True)
        text(s, rx + int(0.25 * IN), y + int(0.3 * IN), rw - int(0.25 * IN), int(0.7 * IN), f'“{c["msg"]}”', size=16, bold=True)
    page += 1
    # the creators' content, as it ran
    for g, n in enumerate(c['gal']):
        s = new_slide(); brand_head(s, f'{c["name"]}  ·  Creator content', f'{k:02d} / {len(CASES)}')
        items = gallery(n); top, hgt = int(1.15 * IN), int(5.85 * IN); gap = int(0.3 * IN)
        sizes = []
        for kind, f, poster in items:
            iw, ih = Image.open(os.path.join(MEDIA, poster if kind == 'video' else f)).size; sizes.append(ih and iw / ih)
        widths = [int(hgt * a) for a in sizes]; total = sum(widths) + gap * (len(widths) - 1)
        if total > W - 2 * m:                                   # too wide: scale the row down to fit
            kf = (W - 2 * m - gap * (len(widths) - 1)) / sum(widths); widths = [int(w * kf) for w in widths]; hgt = int(hgt * kf); total = W - 2 * m
        x = (W - total) // 2; yy = top + (int(5.85 * IN) - hgt) // 2
        for (kind, f, poster), w in zip(items, widths):
            if kind == 'video':
                s.shapes.add_movie(os.path.join(MEDIA, f), Emu(x), Emu(yy), Emu(w), Emu(hgt), poster_frame_image=os.path.join(MEDIA, poster), mime_type='video/mp4')
            else:
                s.shapes.add_picture(os.path.join(MEDIA, f), Emu(x), Emu(yy), Emu(w), Emu(hgt))
            x += w + gap
        page += 1

# ---------- closing ----------
s = new_slide()
box(s, W - int(0.09 * IN), 0, int(0.09 * IN), H, PU)
picture_fit(s, SYMBOL, (W - int(1.1 * IN)) // 2, int(1.05 * IN), int(1.1 * IN), int(1.32 * IN))
text(s, 0, int(2.75 * IN), W, int(1.0 * IN), 'Say it. Tamm it.', size=54, bold=True, align=PP_ALIGN.CENTER)
ar = text(s, 0, int(3.75 * IN), W, int(0.7 * IN), 'قول. تم.', size=34, bold=True, align=PP_ALIGN.CENTER, font='IBM Plex Sans Arabic')
ar.text_frame.paragraphs[0]._p.get_or_add_pPr().set('rtl', '1')   # right-to-left, so the full stops sit where Arabic puts them
text(s, 0, int(4.75 * IN), W, int(0.5 * IN), 'A digital marketing & performance agency', size=16, color=MU, align=PP_ALIGN.CENTER)
text(s, 0, int(5.3 * IN), W, int(0.5 * IN), [[('saytamm.com', {'bold': True}), ('    ·    ', {'color': MU}), ('info@saytamm.com', {'bold': True})]], size=16, align=PP_ALIGN.CENTER)
text(s, 0, int(6.55 * IN), W, int(0.4 * IN), TRACK, size=10, color=MU, align=PP_ALIGN.CENTER)

prs.core_properties.title = 'SayTamm · Influencer marketing portfolio'; prs.core_properties.author = 'SayTamm'
prs.save(OUT); print('wrote', OUT, len(prs.slides.__iter__.__self__._sldIdLst), 'slides')
