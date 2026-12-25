#!/usr/bin/env python3
"""SayTamm company profile v8 (English), 2026-12-21: «Light Editorial», built from scratch on a light ground (owner's brief:
a stronger, completely different version in light colours, as if it were the first profile).

Five chapters, each with its own opener: 01 Who we are · 02 What we do · 03 The work · 04 Results · 05 Who trusts us, then the
founding team's note, the start page and the close. Real client work large, with soft shadows; Tamm (the owner's light key visuals,
cleaned by prep_v6_visuals.py: no AI text, logo or QR survives) in full on the cover, the hello page and the close; the real
symbol from brand/production/logo; client logos recoloured to one-colour Obsidian for the light pages; approved facts and the
three approved cases verbatim with their measurement notes; real, tested QR codes.

Content sources: build_profile_v4.py (facts, story, mission, values, journey, quotes, next steps), services_en.json, cases_en.json,
influencers_en.json, handover/profile/v5 (work at original resolution, logos). Pages are 1920×1080 HTML; render with render_pdf.cjs.
PROFILE_MODE=print (2× display size, JPEG 90), send (1.15×, JPEG 80) or web (0.85×, JPEG 66: the site download, site/public/media).
Usage (repo root): PROFILE_MODE=send python3 docs/profile/build_profile_v8.py <out.html>"""
import ast, base64, html, io, json, os, re, sys
from PIL import Image
import segno
Image.MAX_IMAGE_PIXELS = None

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); HERE = os.path.dirname(os.path.abspath(__file__))
V5 = os.path.join(ROOT, 'handover/profile/v5'); A = os.path.join(ROOT, 'handover/profile/assets'); SITE = os.path.join(ROOT, 'site/public')
VIS = os.path.join(ROOT, 'handover/profile/v6/visuals'); V8 = os.path.join(ROOT, 'handover/profile/v8'); os.makedirs(os.path.join(V8, 'logos_ink'), exist_ok=True)
OUT = sys.argv[1]; MODE = os.environ.get('PROFILE_MODE', 'print')
DENS, Q = {'print': (2.0, 90), 'send': (1.15, 80), 'web': (0.85, 66)}[MODE]   # web: the site download
esc = html.escape

# ---------- approved content ----------
D = {}
for node in ast.walk(ast.parse(open(os.path.join(HERE, 'build_profile_v4.py'), encoding='utf-8').read())):
    if isinstance(node, ast.Assign) and len(node.targets) == 1 and isinstance(node.targets[0], ast.Name):
        try: D[node.targets[0].id] = ast.literal_eval(node.value)
        except Exception: pass
FACTS, WHY, MV, VALUES, QUOTES, J, JIMG, NEXT = (D[k] for k in ('FACTS', 'WHY', 'MV', 'VALUES', 'QUOTES', 'J', 'JIMG', 'NEXT'))

# Testimonials: the owner's approved wording, one per language (D-057), read from the website so the two never drift.
def site_quotes(lang):
    src = open(os.path.join(ROOT, 'site/src/i18n/v1.ts'), encoding='utf-8').read()
    block = src[src.index('export const QUOTES'):]; block = block[:block.index('];')]
    out = []
    for m in re.finditer(r"who: '([^']+)', approved: (true|false), q: \{\s*en: '((?:[^'\\]|\\.)*)',\s*ar: '((?:[^'\\]|\\.)*)' \}", block):
        if m.group(2) == 'true': out.append((m.group(3 if lang == 'en' else 4).replace("\\'", "'"), m.group(1)))
    assert len(out) == 6, f'expected 6 approved testimonials, found {len(out)}'
    return out
QUOTES = site_quotes('en')

SVC = json.load(open(os.path.join(HERE, 'services_en.json'), encoding='utf-8'))
CASES = {c['slug']: c for c in json.load(open(os.path.join(HERE, 'cases_en.json'), encoding='utf-8'))}
INF = json.load(open(os.path.join(HERE, 'influencers_en.json'), encoding='utf-8'))
SEL = {x['slug']: x for x in json.load(open(os.path.join(V5, 'work/selection.json'), encoding='utf-8'))}
LOGOS = json.load(open(os.path.join(V5, 'logos/logos.json'), encoding='utf-8'))
TRACK = 'Results from projects led by members of the SayTamm team, including work delivered at other agencies.'
UTM = 'utm_source=profile&utm_medium=pdf&utm_campaign=profile_2026'
SITE_URL = f'https://www.saytamm.com/en/?{UTM}'; MOTION_URL = f'https://www.saytamm.com/en/work-in-motion/?{UTM}'
WA_URL = 'https://wa.me/201069690040?text=' + 'Hi%20SayTamm%2C%20I%20saw%20your%20company%20profile%20and%20I%E2%80%99d%20like%20to%20start%20a%20project.'

# ---------- images ----------
_cache = {}
def work(slug): return os.path.join(V5, 'work', SEL[slug]['file'])
def asset(n): return os.path.join(A, n + '.jpg')
def enc(path, w, h):
    key = (path, w, h)
    if key in _cache: return _cache[key]
    im = Image.open(path); alpha = im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info)
    im = im.convert('RGBA' if alpha else 'RGB')
    s = max(w * DENS / im.width, h * DENS / im.height)
    if s < 1: im = im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.LANCZOS)
    b = io.BytesIO()
    if alpha: im.save(b, 'PNG', optimize=True); mime = 'png'
    else: im.save(b, 'JPEG', quality=Q, optimize=True, progressive=True); mime = 'jpeg'
    _cache[key] = f'data:image/{mime};base64,' + base64.b64encode(b.getvalue()).decode()
    return _cache[key]
def P(path, x, y, w, h, r=22, pos='center', sh=True, rot=0, alt='', z=None):
    st = f'left:{x}px;top:{y}px;width:{w}px;height:{h}px;border-radius:{r}px;' + (f'transform:rotate({rot}deg);' if rot else '') + (f'z-index:{z};' if z else '')
    return f'<div class="ph{" sh" if sh else ""}" style="{st}"><img src="{enc(path, w, h)}" style="object-position:{pos}" alt="{esc(alt)}"></div>'
_ar = {}
def ar(path):
    if path not in _ar: im = Image.open(path); _ar[path] = im.width / im.height
    return _ar[path]
def FP(path, x, y, w, h, **kw):
    """a frame for client work: cover when the frame matches the piece's aspect (within 10%), otherwise the whole piece on a white mat"""
    if abs(ar(path) / (w / h) - 1) <= 0.10: return P(path, x, y, w, h, **kw)
    a = ar(path); iw, ih = (w, w / a) if a > w / h else (h * a, h)
    r = kw.pop('r', 22); rot = kw.pop('rot', 0); alt = kw.pop('alt', '')
    return (f'<div class="ph sh" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;border-radius:{r}px;background:#fff;{f"transform:rotate({rot}deg);" if rot else ""}">'
            f'<img src="{enc(path, round(iw), round(ih))}" style="object-fit:contain;padding:14px" alt="{esc(alt)}"></div>')
def A_(x, y, w, inner, h=None, extra=''):
    return f'<div style="position:absolute;left:{x}px;top:{y}px;width:{w}px;{f"height:{h}px;" if h else ""}{extra}">{inner}</div>'
def ink_logo(slug):
    """the client's one-colour logo (white in v5) recoloured to Obsidian for light pages, shape and alpha untouched"""
    dst = os.path.join(V8, 'logos_ink', slug + '.png')
    if not os.path.exists(dst):
        im = Image.open(os.path.join(V5, 'logos', slug + '.png')).convert('RGBA'); a = im.getchannel('A')
        out = Image.new('RGBA', im.size, (9, 9, 13, 0)); out.putalpha(a); out.save(dst)
    return dst
def logo(slug, w, h): return f'<img src="{enc(ink_logo(slug), w, h)}" style="max-width:{w}px;max-height:{h}px;display:block" alt="">'
def qr(url, size):
    q = segno.make(url, error='m'); b = io.BytesIO(); q.save(b, kind='svg', scale=10, border=3, dark='#09090D', light='#FFFFFF', xmldecl=False, svgns=True)
    svg = b.getvalue().decode(); w0 = re.search(r'width="(\d+)"', svg).group(1)
    svg = re.sub(r'width="\d+" height="\d+"', f'width="{size}" height="{size}" viewBox="0 0 {w0} {w0}"', svg, count=1)
    return f'<span class="qr sh" style="width:{size}px;height:{size}px">{svg}</span>'
def svgsym(fname, h):
    s = re.sub(r'<title>.*?</title>', '', open(os.path.join(ROOT, 'brand/production/logo', fname), encoding='utf-8').read())
    return s.replace('width="600" height="721"', f'class="sym" height="{h}" width="{round(h * 600 / 721)}" role="img" aria-label="SayTamm"')
SYM = lambda h: svgsym('SayTamm_Symbol_Signature_Black-Purple.svg', h)

pages = []
def page(inner, label=None, cls='', blade=False):
    n = len(pages) + 1
    foot = '' if label is None else f'<footer class="pf"><span>SayTamm · Company profile 2026</span><span class="sec">{esc(label)}</span><span>{n:02d}</span></footer>'
    pages.append(f'<section class="pg {cls}">{inner}{"<div class=blade></div>" if blade else ""}{foot}</section>')

CH = [('01', 'Who we are', 'The agency, the gap we were built to close, and what we hold ourselves to.'),
      ('02', 'What we do', 'Four disciplines and ten services, run as one team against one number.'),
      ('03', 'The work', 'Real work for real clients, across eight industries, in Arabic and English.'),
      ('04', 'Results', 'What the work moved, with how each figure was measured.'),
      ('05', 'Who trusts us', 'The brands behind the work, in their own words.')]
OPN = {}
def opener(i, imgs):
    n, t, d = CH[i]; OPN[f'@CH{i}@'] = f'{len(pages) + 1:02d}'
    cards = ''
    spots = [(1040, 140, 470, -5), (1330, 290, 440, 4), (1150, 560, 380, -2)]   # x, y, height, rotation; width from the picture's aspect
    for (x, y, h, rot), (src, pos) in zip(spots, imgs):
        w = min(round(h * ar(src)), 1800 - x); cards += P(src, x, y, w, h, r=24, pos=pos, rot=rot)
    page(A_(120, 110, 900, f'<p class="kick">Chapter {n}</p>')
         + A_(108, 170, 900, f'<div class="num outline" style="font-size:420px">{n}</div>')
         + A_(120, 640, 860, f'<h2 class="h1">{esc(t)}.</h2><p class="lead" style="margin-top:30px;max-width:780px">{esc(d)}</p>') + cards, None, blade=True)

# ===== 1 · cover: Tamm, light =====
page(P(os.path.join(VIS, 'cover_light.png'), 0, 0, 1920, 1080, r=0, sh=False, alt='Tamm, the SayTamm character') + A_(136, 110, 200, SYM(92))
     + A_(136, 330, 900, '<p class="kick">Company profile · 2026</p><h1 class="disp" style="margin-top:36px">Say it.<br><span class="pu">Tamm it.</span></h1>'
          '<p class="lead" style="margin-top:44px;max-width:700px">A digital marketing &amp; performance agency built to move brands forward.</p>'))

# ===== 2 · hello =====
page(P(os.path.join(VIS, 'hello_light.png'), 0, 0, 1920, 1080, r=0, sh=False, alt='Tamm, the SayTamm character')
     + A_(150, 150, 760, '<p class="kick">Hello</p><h2 class="h1" style="margin-top:30px">We’re SayTamm.</h2>'
          '<p class="lead" style="margin-top:34px">SayTamm brings strategy, creative, media and technology together under one connected approach to growth.</p>'
          '<p class="body" style="margin-top:26px;max-width:640px">You tell us the goal. We agree the number that proves it, and hold every plan, every piece of work and every report to it. That is what “Tamm” means: said, and done.</p>'))

# ===== 3 · contents =====
rows = ''.join(f'<div style="display:grid;grid-template-columns:150px 1fr 560px 80px;align-items:baseline;padding:20px 0;border-top:2px solid var(--ln)">'
               f'<span class="num outline" style="font-size:64px;-webkit-text-stroke:2px var(--ink)">{n}</span><span class="h2" style="font-size:56px">{esc(t)}</span>'
               f'<span class="body" style="font-size:22px">{esc(d)}</span><span class="small" style="text-align:right">{p}</span></div>'
               for (n, t, d), p in zip(CH, ('@CH0@', '@CH1@', '@CH2@', '@CH3@', '@CH4@')))
page(A_(120, 96, 1680, '<p class="kick">Contents</p>') + A_(120, 170, 1680, '<h2 class="h1">Inside.</h2>')
     + A_(120, 300, 1680, rows + '<div style="display:grid;grid-template-columns:150px 1fr 560px 80px;align-items:baseline;padding:20px 0;border-top:2px solid var(--ln);border-bottom:2px solid var(--ln)">'
          '<span class="num" style="font-size:64px;color:var(--pu)">→</span><span class="h2" style="font-size:56px">Start a project</span><span class="body" style="font-size:22px">A note from the founding team, and what happens next.</span><span class="small" style="text-align:right">@START@</span></div>'))

# ===== chapter 01 · who we are =====
opener(0, [(asset('stk_brief'), '50% 50%'), (asset('stk_idea'), '50% 50%'), (asset('stk_production'), '50% 50%')])

facts = ''.join(f'<div style="flex:1;padding-top:30px;border-top:2px solid {"var(--pu)" if i == 0 else "var(--ln)"}"><div class="num{" pu" if i == 0 else ""}" style="font-size:150px">{esc(v)}</div>'
                f'<div class="body" style="margin-top:20px;max-width:330px">{esc(k)}</div></div>' for i, (v, k) in enumerate(FACTS))
page(A_(120, 96, 1680, '<p class="kick">At a glance</p><h2 class="h1" style="margin-top:30px;max-width:1500px">A digital marketing &amp; performance agency built to move brands forward.</h2>')
     + A_(120, 560, 1680, f'<div style="display:flex;gap:56px">{facts}</div>')
     + A_(120, 960, 1680, '<p class="small">Markets are where the team has delivered work, not office locations. Founded in 2021; 30 people on the team.</p>'), 'Who we are')

mv = ''.join(f'<div class="card" style="flex:1;padding:40px 44px"><p class="kick nd" style="color:var(--pu)">{esc(a)}</p><p class="lead" style="margin-top:18px;font-size:29px">{esc(b)}</p></div>' for a, b in MV)
page(A_(120, 96, 1680, '<p class="kick">Why we started</p>')
     + A_(120, 170, 1500, f'<p class="h2" style="font-size:64px;line-height:1.12;font-weight:700">{esc(WHY)}</p>')
     + A_(120, 690, 1680, f'<div style="display:flex;gap:32px">{mv}</div>'), 'Who we are')

vals = ''.join(f'<div class="card" style="flex:1;padding:36px 34px;height:400px">'
               f'<span class="num outline" style="font-size:72px;-webkit-text-stroke:2px var(--ink);display:block;height:150px">{i + 1:02d}</span>'
               f'<div><div class="h3" style="font-size:40px">{esc(a)}</div><p class="body" style="margin-top:14px;font-size:23px">{esc(b)}</p></div></div>' for i, (a, b) in enumerate(VALUES))
page(A_(120, 96, 1680, '<p class="kick">What we hold ourselves to</p><h2 class="h1" style="margin-top:30px">Marketing should move<br>the business forward.</h2>')
     + A_(120, 520, 1680, f'<div style="display:flex;gap:24px">{vals}</div>'), 'Who we are')

# ===== chapter 02 · what we do =====
opener(1, [(work('tech_tech_1'), '50% 50%'), (work('food_altopiano_3'), '50% 50%'), (work('industry_dc_2'), '50% 50%')])

DIMG = ['tamm_strategy', 'tamm_creative', 'tamm_media', 'tamm_digital']
dcols = ''
for i, d in enumerate(SVC):
    x = 120 + i * 426
    dcols += P(asset(DIMG[i]), x, 250, 402, 222, r=20, alt='Tamm, ' + d['name'])    # 1536×850 art, kept whole
    dcols += A_(x, 494, 402, f'<span class="small" style="color:var(--pu);font-weight:700">0{i + 1}</span><h3 class="h3" style="margin-top:6px">{esc(d["name"])}</h3>'
                f'<p class="body" style="margin-top:12px;font-size:22px">{esc(d["value"])}</p>'
                + ''.join(f'<div style="margin-top:10px;padding-top:10px;border-top:2px solid var(--ln);font-size:21px;font-weight:700;color:var(--ink2)">{esc(s["name"])}</div>' for s in d['s']))
page(A_(120, 96, 1680, '<p class="kick">Four disciplines</p><h2 class="h2" style="margin-top:24px">One team. One number. Four ways to move it.</h2>') + dcols, 'What we do')

svc = [(d['name'], s) for d in SVC for s in d['s']]
cells = ''.join(f'<div style="padding:18px 0;border-top:2px solid var(--ln)"><div class="small" style="font-size:17px;color:var(--pu);font-weight:700;letter-spacing:.08em;text-transform:uppercase">{esc(dn)}</div>'
                f'<div class="h3" style="margin-top:6px;font-size:29px">{esc(s["name"])}</div><p class="body" style="margin-top:4px;font-size:21px;line-height:1.4">{esc(s["summary"])}</p></div>' for dn, s in svc)
page(A_(120, 96, 1680, '<p class="kick">Ten services</p><h2 class="h2" style="margin-top:24px">Ten services. <span class="pu">One objective.</span></h2>')
     + A_(120, 250, 1680, f'<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:72px">{cells}</div>'), 'What we do')

steps = ''
for i, (a, b) in enumerate(J):
    c, r = i % 4, i // 4; x = 120 + c * 426; y = 270 + r * 370
    steps += P(asset(JIMG[i]), x, y, 402, 210, r=20)
    steps += A_(x, y + 232, 402, f'<div class="h3" style="font-size:30px"><span class="pu">{i + 1:02d}</span>&nbsp;&nbsp;{esc(a)}</div><p class="body" style="margin-top:8px;font-size:22px">{esc(b)}</p>')
page(A_(120, 96, 1680, '<p class="kick">How we work</p><h2 class="h2" style="margin-top:24px">From the brief to the next decision.</h2>') + steps, 'What we do')

# ===== chapter 03 · the work =====
opener(2, [(work('automotive_chery_1'), '50% 40%'), (work('food_altopiano_2'), '50% 30%'), (work('fashion_niimee_1'), '50% 30%')])

SECT = [
    ('Automotive', 'Chery Saudi', 'We need families to see themselves in the car.', 'Model posts for SUVs and sedans, each built on one short Arabic line and set in Saudi streets and homes.',
     ['automotive_chery_4', 'automotive_chery_1', 'automotive_chery_5']),
    ('Consumer electronics', 'Xiaomi · Redmi · POCO', 'Launch it for Ramadan, in our customers’ language.', 'Launch posts for phones, tablets and wearables, written for Arabic feeds and built around one benefit each.',
     ['electronics_xiaomi_1', 'electronics_xiaomi_3', 'electronics_xiaomi_4']),
    ('Home appliances', 'Zahid Electra', 'Make “made in Saudi” feel premium.', 'Refrigerators and washing machines staged in Saudi heritage and modern homes, with local pride at the centre of every line.',
     ['appliances_zahid_2', 'appliances_zahid_1', 'appliances_zahid_4']),
    ('Food & hospitality', 'Altopiano · JORA · METRO', 'Fill the tables, not just the feed.', 'Visuals for an Italian restaurant, branding and packaging for a burger concept, and product posts for a food maker.',
     ['food_altopiano_1', 'food_jora_2', 'food_metro_1']),
]
SECT2 = [
    ('Fashion & beauty', 'niimee · Beauty Lab', 'One look people remember.', 'Campaign visuals for a fashion label, and product visuals for a natural-care line.', ['fashion_niimee_2', 'beauty_beauty_1', 'beauty_beauty_2']),
    ('Technology & services', 'Tech Hive · GIG · Siyaq', 'Explain it in one line people repeat.', 'Platform-native social for a PC builder, an insurer and a knowledge platform: one product or one promise per post.', ['tech_tech_1', 'tech_gig_1', 'tech_siyaq_1']),
    ('Construction & industry', 'Alqimma · DC BLOCK · BITUMAT', 'Show the product at the scale of the site.', 'Building materials and equipment shown where they are used, with one technical benefit per post.', ['industry_alqimma_1', 'industry_dc_1', 'industry_bitumat_1']),
    ('Travel', 'Exodus Travel', 'Sell the trip before the price.', 'Destination posts that lead with the place and the feeling, then the offer.', ['travel_exodus_1', 'travel_exodus_2', 'tech_gig_2']),
]
NOTE = '<p class="small" style="font-size:19px">Briefs are illustrative. The work is real.</p>'
for k, (name, cl, brief, desc, ims) in enumerate(SECT):
    hp = work(ims[0]); H = min(840, round(1052 / (ar(hp) + 0.5))); sd = (H - 28) // 2; hw = round(H * ar(hp))
    x0 = 1800 - (hw + 28 + sd); y0 = 120 + (840 - H) // 2
    page(A_(120, 120, 560, f'<p class="kick">The work · {k + 1:02d}</p><h2 class="h1" style="margin-top:30px;font-size:92px">{esc(name)}</h2>'
            f'<p class="small" style="margin-top:18px;font-weight:700;color:var(--ink2)">{esc(cl)}</p>'
            f'<p class="q" style="margin-top:56px">{esc(brief)}</p><p class="small" style="margin-top:10px">The brief</p>'
            f'<p class="body" style="margin-top:40px">{esc(desc)}</p>')
         + A_(120, 960, 560, NOTE)
         + FP(hp, x0, y0, hw, H, r=26, alt=name)
         + FP(work(ims[1]), x0 + hw + 28, y0, sd, sd, r=22, alt=name)
         + FP(work(ims[2]), x0 + hw + 28, y0 + sd + 28, sd, sd, r=22, alt=name), 'The work')
def half(x, k, s):
    name, cl, brief, desc, ims = s
    return (A_(x, 120, 816, f'<p class="kick">The work · {k:02d}</p><h2 class="h2" style="margin-top:22px;font-size:58px">{esc(name)}</h2>'
               f'<p class="small" style="margin-top:12px;font-weight:700;color:var(--ink2)">{esc(cl)}</p><p class="q" style="margin-top:26px;font-size:28px">{esc(brief)}</p>')
            + FP(work(ims[0]), x, 400, 400, 500, r=22, alt=name) + FP(work(ims[1]), x + 424, 400, 242, 242, r=20, alt=name) + FP(work(ims[2]), x + 424, 658, 242, 242, r=20, alt=name)
            + A_(x, 924, 816, f'<p class="small" style="font-size:20px">{esc(desc)}</p>'))
for i in (0, 2):
    page(half(120, 5 + i, SECT2[i]) + half(984, 6 + i, SECT2[i + 1]), 'The work')

MOT = ['altopiano/fire', 'techhive/hook-a', 'niimee/week', 'jora/jora-0605', 'kheir-zaman/kz-2', 'dilava/croissant', 'altopiano/pasta', 'nana/nana-here']
mg = ''.join(P(os.path.join(SITE, 'media/work-motion', m + '.webp'), 1000 + (k % 4) * 204, 120 + (k // 4) * 372, 190, 338, r=18) for k, m in enumerate(MOT))
FILMS = [(os.path.join(SITE, 'media/showreel-en.webp'), 'Every brief. Done.', 'Eight briefs, eight sectors, real client work.'), (os.path.join(A, 'film_said_done.jpg'), 'Said. Done.', 'The ten services, each on real work.')]
fl = ''.join(P(p, 120 + k * 420, 612, 396, 222, r=18) + A_(120 + k * 420, 856, 396, f'<div class="h3" style="font-size:28px">{esc(t)}</div><p class="small" style="margin-top:4px">{esc(d)}</p>') for k, (p, t, d) in enumerate(FILMS))
page(A_(120, 120, 820, '<p class="kick">Work in motion</p><h2 class="h2" style="margin-top:24px">Made to be watched.</h2>'
        '<p class="body" style="margin-top:22px;max-width:760px">Films, ads, reels and motion for our clients, shot and cut for the platforms they run on.</p>'
        '<div style="display:flex;gap:64px;margin-top:34px;align-items:flex-end"><div><div class="num" style="font-size:96px">81</div><div class="small">client videos</div></div>'
        '<div><div class="num" style="font-size:96px">10</div><div class="small">clients</div></div>'
        f'<a href="{esc(MOTION_URL)}" style="display:flex;gap:16px;align-items:center;text-decoration:none">{qr(MOTION_URL, 110)}<span class="small" style="font-size:19px;max-width:160px">Scan to watch them all</span></a></div>')
     + mg + fl, 'The work')

T = INF['t']; fol = f"{T['followers'] / 1e6:.0f}M+"
st = [(f"{T['creators']:,}+", 'creators activated'), (str(T['campaigns']), 'campaigns'), (fol, f"combined creator followers, across the {T['followerCampaigns']} campaigns with confirmed figures"),
      ('1,000', 'creators in 2 days: Tim Hortons, relaunch in Kuwait'), ('3,000+', 'creators in one campaign: Burger Boutique')]
feat = [c for c in INF['cases'] if c.get('featured')][:4]
stills = ''.join(P(os.path.join(SITE, 'media/influencers', c['clip'] + '.webp'), 1000 + k * 204, 300, 190, 338, r=18, alt=c['name'])
                 + A_(1000 + k * 204, 660, 190, f'<div class="h3" style="font-size:28px">{c["creators"]:,}{"+" if c.get("plus") else ""}</div><div class="small" style="font-size:19px">{esc(c["name"])}</div>') for k, c in enumerate(feat))
stats = ''.join(f'<div style="padding:18px 0;border-top:2px solid var(--ln);display:flex;gap:28px;align-items:baseline"><div class="num{" pu" if i == 0 else ""}" style="font-size:{76 if i == 0 else 52}px;min-width:{300 if i == 0 else 210}px">{esc(v)}</div>'
                f'<div class="body" style="font-size:23px">{esc(k)}</div></div>' for i, (v, k) in enumerate(st))
page(A_(120, 120, 800, '<p class="kick">Influencer &amp; creator marketing</p><h2 class="h2" style="margin-top:24px">Thousands of voices.<br>One message.</h2>')
     + A_(120, 400, 800, stats) + stills
     + A_(1000, 770, 800, '<p class="body" style="font-size:23px">Creator campaigns built around one business moment (a new branch, a launch, a relaunch or a rebrand), from the first shortlist to the final report.</p>'), 'The work')

# ===== chapter 04 · results =====
ks, fb, el = CASES['ks-furniture'], CASES['fashion-beauty-scale'], CASES['electronics-q4']
opener(3, [(asset('stk_cs_unbox'), '50% 50%'), (work('ks_ks_1'), '50% 50%'), (asset('stk_cs_shop'), '50% 50%')])

tiles = [(ks['kpis'][0]['value'], ks['kpis'][0]['label'], ks['client'] + ' · Saudi National Day', True),
         (fb['kpis'][0]['value'], fb['kpis'][0]['label'], 'Fashion & beauty e-commerce · Egypt', False),
         (el['kpis'][0]['value'], el['kpis'][0]['label'] + ' · Meta-attributed', 'Electronics e-commerce · Q4 peak · Egypt', False)]
tl = ''.join(f'<div class="card" style="flex:{1.5 if acc else 1};height:430px;display:flex;flex-direction:column;justify-content:space-between{";background:var(--gr);color:#F5F3FA" if acc else ""}">'
             f'<div class="small" style="{"color:#B9B6C4" if acc else ""}">{esc(c)}</div><div><div class="num" style="font-size:{150 if acc else 110}px;{"color:#A88BFF" if acc else ""}">{esc(v)}</div>'
             f'<div class="body" style="margin-top:18px;{"color:#E4E1EA" if acc else ""}">{esc(l)}</div></div></div>' for v, l, c, acc in tiles)
page(A_(120, 96, 1680, '<p class="kick">Results</p><h2 class="h2" style="margin-top:24px">The work, measured.</h2>')
     + A_(120, 300, 1680, f'<div style="display:flex;gap:24px">{tl}</div>')
     + A_(120, 780, 1680, f'<p class="body" style="font-size:22px;max-width:1500px">{esc(TRACK)} ROAS is revenue divided by ad spend, not profit. Each figure, its period and how it was measured are on the case pages that follow.</p>'), 'Results')

page(A_(120, 120, 860, f'<p class="kick">Case · {esc(ks["sector"])} · {esc(ks["market"])}</p><h2 class="h1" style="margin-top:30px">{esc(ks["client"])}</h2>'
        f'<p class="lead" style="margin-top:24px">{esc(ks["headline"])}</p><p class="q" style="margin-top:44px">{esc(ks["objective"])}</p><p class="small" style="margin-top:10px">The brief · {esc(ks["period"])}</p>'
        f'<p class="kick nd" style="margin-top:44px;font-size:18px">The challenge</p><p class="body" style="margin-top:8px;font-size:23px">{esc(ks["challenge"])}</p>')
     + P(work('ks_ks_1'), 1060, 120, 360, 360, r=22, rot=-3) + P(work('ks_ks_2'), 1440, 200, 360, 360, r=22, rot=3) + P(work('ks_ks_3'), 1240, 520, 360, 360, r=22, rot=-1), 'Results')

bar = ks['bar']
sar = lambda v: f'SAR {v / 1e6:.2f}M' if v >= 1e6 else f'SAR {v / 1e3:.0f}K'
def bars(b, fmt):
    rows = [(b['spendLabel']['en'], b['spend'], False), (b['resultLabel']['en'], b['result'], True)]
    return ''.join(f'<div style="margin-top:{0 if i == 0 else 28}px"><div style="display:flex;justify-content:space-between" class="body"><span>{esc(l)}</span><b style="color:var(--ink)">{fmt(v)}</b></div>'
                   f'<div style="height:24px;border-radius:12px;background:#E6E3EE;margin-top:12px"><div style="height:100%;width:{max(2, v / b["result"] * 100):.1f}%;border-radius:12px;background:{"var(--pu)" if acc else "#8F8C9C"}"></div></div></div>'
                   for i, (l, v, acc) in enumerate(rows))
kp = ''.join(f'<div class="card" style="flex:1;padding:28px 28px"><div class="num" style="font-size:66px;white-space:nowrap">{esc(k["value"])}</div><div class="body" style="margin-top:10px;font-size:22px">{esc(k["label"])}</div></div>' for k in ks['kpis'][1:])
page(A_(120, 96, 1680, '<p class="kick">Case · K.S Furniture · The result</p>')
     + A_(120, 170, 940, f'<div class="num pu" style="font-size:190px;white-space:nowrap">{esc(ks["kpis"][0]["value"])}</div><p class="lead" style="margin-top:22px">{esc(ks["kpis"][0]["label"])}</p>')
     + A_(1080, 190, 720, f'<p class="kick nd" style="font-size:18px">What we did</p><p class="body" style="margin-top:10px;font-size:23px">{esc(ks["strategy"])}</p>')
     + A_(120, 560, 820, bars(bar, sar)) + A_(1020, 560, 780, f'<div style="display:flex;gap:20px">{kp}</div>')
     + A_(120, 850, 1680, f'<p class="small" style="font-size:19px">How it was measured: {esc(ks["evidence"]["measured"]["en"])} {esc(ks["note"])}</p><p class="small" style="margin-top:8px;font-size:19px">{esc(TRACK)}</p>'), 'Results')

def case_page(c, pic):
    kp = ''.join(f'<div class="card" style="padding:24px 24px"><div class="num{" pu" if k.get("accent") else ""}" style="font-size:{66 if k.get("accent") else 54}px;white-space:nowrap">{esc(k["value"])}</div>'
                 f'<div class="small" style="margin-top:8px;font-size:19px;color:var(--body)">{esc(k["label"])}</div></div>' for k in c['kpis'])
    page(P(asset(pic), 1280, 96, 520, 830, r=26, alt='Stock photography, for illustration') + A_(1280, 942, 520, '<p class="cap">Photography: stock, for illustration.</p>')
         + A_(120, 96, 1080, f'<p class="kick">Case · {esc(c["sector"])} · {esc(c["market"])}</p><h2 class="h2" style="margin-top:24px;font-size:56px">{esc(c["headline"])}</h2>'
              f'<p class="small" style="margin-top:16px">{esc(c["client"])} · {esc(c["period"])}</p>'
              f'<p class="body" style="margin-top:28px;font-size:23px"><b style="color:var(--ink)">The challenge.</b> {esc(c["challenge"])}</p>'
              f'<p class="body" style="margin-top:14px;font-size:23px"><b style="color:var(--ink)">What we did.</b> {esc(c["strategy"])}</p>')
         + A_(120, 650, 1080, f'<div style="display:grid;grid-template-columns:repeat({len(c["kpis"])},1fr);gap:16px">{kp}</div>')
         + A_(120, 850, 1080, f'<p class="small" style="font-size:19px">How it was measured: {esc(c["evidence"]["measured"]["en"])} {esc(c["note"])}</p><p class="small" style="margin-top:6px;font-size:19px">{esc(TRACK)}</p>'), 'Results')
case_page(fb, 'stk_cs_unbox'); case_page(el, 'stk_cs_shop')

# ===== chapter 05 · who trusts us =====
opener(4, [(work('tech_gig_1'), '50% 50%'), (work('travel_exodus_1'), '50% 50%'), (work('beauty_beauty_2'), '50% 30%')])

cells = ''.join(f'<div style="height:104px;border-radius:16px;background:#fff;display:flex;align-items:center;justify-content:center;padding:18px 20px;box-shadow:0 10px 26px -18px rgba(9,9,13,.25)">{logo(l["slug"], 104, 56)}</div>' for l in LOGOS)
page(A_(120, 96, 1680, f'<p class="kick">Clients who trusted the SayTamm team</p><h2 class="h2" style="margin-top:24px">{len(LOGOS)} brands across 20+ industries.</h2>')
     + A_(120, 286, 1680, f'<div style="display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:12px">{cells}</div>'), 'Who trusts us')

qmap = {l['en'].lower(): l['slug'] for l in LOGOS}
def qlogo(w):
    s = qmap.get(w.lower()) or qmap.get(w.lower().replace(' jewelry', '').replace(' equipment', ''))
    return logo(s, 200, 52) if s else f'<span class="body" style="font-weight:700;color:var(--ink)">{esc(w)}</span>'
qs = ''.join(f'<div class="card" style="display:flex;flex-direction:column;justify-content:space-between;padding:36px 38px"><p class="lead" style="font-size:25px;line-height:1.45"><span class="pu" style="font-weight:900">“</span>{esc(q)}<span class="pu" style="font-weight:900">”</span></p>'
             f'<div style="margin-top:22px;height:52px;display:flex;align-items:center">{qlogo(w)}</div></div>' for q, w in QUOTES)
page(A_(120, 96, 1680, '<p class="kick">In their words</p>') + A_(120, 170, 1680, f'<div style="display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:380px;gap:24px">{qs}</div>'), 'Who trusts us')

# ===== the founding team =====
OPN['@START@'] = f'{len(pages) + 1:02d}'
LETTER = ['We started SayTamm in 2021, after years inside this industry watching the same gap open again and again: between what a client needs and what their agency delivers, made wider by slow answers and by marketing with no clear goal.',
          'So we built a team of 30 around one habit: agree the number first, then hold everything to it: the strategy, the creative, the media and the reports.',
          'When you tell us the goal, we take responsibility for getting there. That is what “Tamm” means to us.']
page(A_(120, 96, 1680, '<p class="kick">A note from the founding team</p>')
     + A_(120, 190, 1180, ''.join(f'<p class="{"h2" if i == 0 else "lead"}" style="margin-top:{0 if i == 0 else 30}px;{"font-size:54px;line-height:1.18;font-weight:700" if i == 0 else ""}">{esc(t)}</p>' for i, t in enumerate(LETTER))
          + '<p class="h3" style="margin-top:56px">The founding team, SayTamm</p>')
     + A_(1500, 300, 300, SYM(300)), 'Start a project', blade=True)

CHECK = ['Your goal, in one sentence', 'The number you want to move: sales, leads or revenue', 'Your market and who you sell to', 'Your timeline, and any season that matters',
         'A budget range, if you have one', 'Links to your store, website and social accounts', 'What has and has not worked before']
nx = ''.join(f'<div class="card" style="flex:1;padding:32px 32px"><div class="num outline" style="font-size:60px;-webkit-text-stroke:2px var(--ink)">{i + 1:02d}</div><div class="h3" style="margin-top:18px">{esc(a)}</div>'
             f'<p class="body" style="margin-top:10px;font-size:22px">{esc(b)}</p></div>' for i, (a, b) in enumerate(NEXT))
ck = ''.join(f'<div style="display:flex;gap:16px;align-items:baseline;padding:13px 0;border-top:2px solid var(--ln)"><span style="width:14px;height:14px;border:2.5px solid var(--pu);border-radius:4px;flex:none;transform:translateY(2px)"></span><span class="body" style="font-size:22px">{esc(c)}</span></div>' for c in CHECK)
page(A_(120, 96, 1000, '<p class="kick">Start a project</p><h2 class="h1" style="margin-top:28px;font-size:96px">Tell us the goal.<br><span class="pu">We take it from there.</span></h2>')
     + A_(120, 430, 1000, f'<div style="display:flex;gap:20px">{nx}</div>')
     + A_(120, 840, 1000, f'<a href="{esc(WA_URL)}" style="display:flex;gap:28px;align-items:center;text-decoration:none">{qr(WA_URL, 140)}<span><span class="h3" style="display:block">Message us on WhatsApp</span>'
          '<span class="body" style="display:block;margin-top:6px;font-size:22px">Scan, or tap here. The message is ready to send.</span></span></a>')
     + A_(1200, 96, 600, f'<div class="card" style="padding:36px 38px"><p class="h3" style="font-size:30px">What to send us in a brief</p><div style="margin-top:20px">{ck}</div></div>'), 'Start a project')

# ===== close: Tamm, light =====
page(P(os.path.join(VIS, 'close_light.png'), 0, 0, 1920, 1080, r=0, sh=False, alt='Tamm, the SayTamm character') + A_(1000, 110, 200, SYM(84))
     + A_(1000, 300, 820, '<p class="kick">Let’s talk</p><h2 class="disp" style="margin-top:30px;font-size:140px">You say it.<br><span class="pu">We Tamm it.</span></h2>')
     + A_(1000, 740, 820, f'<div style="display:flex;gap:36px;align-items:center"><a href="{esc(SITE_URL)}">{qr(SITE_URL, 150)}</a><div style="width:2px;height:130px;background:var(--ln)"></div>'
          f'<div class="lead" style="display:flex;flex-direction:column;gap:12px;font-size:30px"><a href="mailto:info@saytamm.com" style="text-decoration:none">info@saytamm.com</a>'
          f'<a href="{esc(SITE_URL)}" style="text-decoration:none">saytamm.com</a><a href="{esc(WA_URL)}" style="text-decoration:none;color:var(--pu)">WhatsApp</a></div></div>'))

CSS = open(os.path.join(HERE, 'profile_v8.css'), encoding='utf-8').read()
body = ''.join(pages)
for k, v in OPN.items(): body = body.replace(k, v)
doc = f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=1920">
<title>SayTamm Company Profile 2026</title><link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap">
<style>{CSS}</style></head><body><main class="deck">{body}</main></body></html>'''
open(OUT, 'w', encoding='utf-8').write(doc)
print('wrote', OUT, len(pages), 'pages', round(len(doc) / 1e6, 1), 'MB', MODE)
