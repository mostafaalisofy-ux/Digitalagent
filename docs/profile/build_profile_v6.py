#!/usr/bin/env python3
"""SayTamm company profile v6 (English master), 2026-12-21. v6 = v5 + the owner's Tamm key visuals on the cover, the start page and the
close (cleaned by prep_v6_visuals.py: no AI text, logo or QR survive; the real symbol, live type and real QR codes are set on top).
COVER=dark (default) or COVER=light picks the cover. v5 notes follow.
SayTamm company profile v5 (English master), 2026-12-21: rebuilt as a sales tool (plan: owner go-ahead 2026-12-20, D-044).
Proof first (results on page 3, clients on page 4), real client work at original resolution (handover/profile/v5/work, picked in
phase one), one-colour client logos (handover/profile/v5/logos), case stories with the approved figures verbatim and their measurement
notes, sector pages with illustrative briefs (labelled, as in the film), a letter from the founding team (no name, no photo), and
tracked links/QR codes (utm_source=profile) to the site and WhatsApp.
Pages are 1920×1080 HTML; render with render_pdf.cjs. Image density: PROFILE_MODE=print (2× display size, JPEG 90, capped at the source)
or send (1.15×, JPEG 80) for the e-mail copy.
Usage (repo root): PROFILE_MODE=print python3 docs/profile/build_profile_v5.py <out.html>"""
import ast, base64, html, io, json, os, re, sys
from PIL import Image
import segno
Image.MAX_IMAGE_PIXELS = None

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); HERE = os.path.dirname(os.path.abspath(__file__))
V5 = os.path.join(ROOT, 'handover/profile/v5'); A = os.path.join(ROOT, 'handover/profile/assets'); SITE = os.path.join(ROOT, 'site/public')
OUT = sys.argv[1]; MODE = os.environ.get('PROFILE_MODE', 'print'); COVER = os.environ.get('COVER', 'dark')
VIS = os.path.join(ROOT, 'handover/profile/v6/visuals')
DENS, Q = (2.0, 90) if MODE == 'print' else (1.15, 80)
esc = html.escape

# ---------- approved content (one source of truth with v4 / the site) ----------
V4 = open(os.path.join(HERE, 'build_profile_v4.py'), encoding='utf-8').read(); D = {}
for node in ast.walk(ast.parse(V4)):
    if isinstance(node, ast.Assign) and len(node.targets) == 1 and isinstance(node.targets[0], ast.Name):
        try: D[node.targets[0].id] = ast.literal_eval(node.value)
        except Exception: pass
FACTS, WHY, MV, QUOTES, J, JIMG, NEXT = (D[k] for k in ('FACTS', 'WHY', 'MV', 'QUOTES', 'J', 'JIMG', 'NEXT'))
SVC = json.load(open(os.path.join(HERE, 'services_en.json'), encoding='utf-8'))
CASES = {c['slug']: c for c in json.load(open(os.path.join(HERE, 'cases_en.json'), encoding='utf-8'))}
INF = json.load(open(os.path.join(HERE, 'influencers_en.json'), encoding='utf-8'))
SEL = {x['slug']: x for x in json.load(open(os.path.join(V5, 'work/selection.json'), encoding='utf-8'))}
LOGOS = json.load(open(os.path.join(V5, 'logos/logos.json'), encoding='utf-8'))
TRACK = 'Results from projects led by members of the SayTamm team, including work delivered at other agencies.'
UTM = 'utm_source=profile&utm_medium=pdf&utm_campaign=profile_2026'
SITE_URL = f'https://www.saytamm.com/en/?{UTM}'
MOTION_URL = f'https://www.saytamm.com/en/work-in-motion/?{UTM}'
WA_URL = 'https://wa.me/201069690040?text=' + 'Hi%20SayTamm%2C%20I%20saw%20your%20company%20profile%20and%20I%E2%80%99d%20like%20to%20start%20a%20project.'

# ---------- images ----------
_cache = {}
def work(slug): return os.path.join(V5, 'work', SEL[slug]['file'])
def enc(path, w, h):
    """Data URI sized to cover w×h at the mode's density, never upscaled past the source."""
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
def P(path, x, y, w, h, r=20, pos='center', alt='', extra=''):
    return (f'<div class="ph" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;border-radius:{r}px;{extra}">'
            f'<img src="{enc(path, w, h)}" style="object-position:{pos}" alt="{esc(alt)}"></div>')
def logo(slug, w, h):
    return f'<img src="{enc(os.path.join(V5, "logos", slug + ".png"), w, h)}" style="max-width:{w}px;max-height:{h}px;display:block" alt="">'
def qr(url, size, dark='#09090D', light='#F5F3FA'):
    q = segno.make(url, error='m'); b = io.BytesIO(); q.save(b, kind='svg', scale=10, border=3, dark=dark, light=light, xmldecl=False, svgns=True)
    svg = b.getvalue().decode(); w0 = re.search(r'width="(\d+)"', svg).group(1)
    svg = re.sub(r'width="\d+" height="\d+"', f'width="{size}" height="{size}" viewBox="0 0 {w0} {w0}"', svg, count=1)   # scale, not crop
    return f'<span style="display:block;width:{size}px;height:{size}px;border-radius:14px;overflow:hidden">{svg}</span>'

SYMBOL = re.sub(r'<title>.*?</title>', '', open(os.path.join(ROOT, 'brand/production/logo/SayTamm_Symbol_Signature_White-Purple.svg'), encoding='utf-8').read())
def sym(h): return SYMBOL.replace('width="600" height="721"', f'class="sym" height="{h}" width="{round(h * 600 / 721)}" role="img" aria-label="SayTamm"')
TICK = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.2 4.2L19 7"/></svg>'
def done(t='Tamm'): return f'<span class="done">{TICK}{esc(t)}</span>'
def A_(x, y, w, inner, h=None, extra=''):
    return f'<div style="position:absolute;left:{x}px;top:{y}px;width:{w}px;{f"height:{h}px;" if h else ""}{extra}">{inner}</div>'

pages = []
def page(inner, label=None, cls=''):
    n = len(pages) + 1
    foot = '' if label is None else f'<footer class="pf"><span>SayTamm · Company profile 2026</span><span class="sec">{esc(label)}</span><span>{n:02d}</span></footer>'
    pages.append(f'<section class="pg {cls}">{inner}{foot}</section>')

# ===== 1 · cover: Tamm, the owner's key visual (dark or light), with the real symbol and live type =====
SYMBOL_BK = re.sub(r'<title>.*?</title>', '', open(os.path.join(ROOT, 'brand/production/logo/SayTamm_Symbol_Signature_Black-Purple.svg'), encoding='utf-8').read())
def sym_bk(h): return SYMBOL_BK.replace('width="600" height="721"', f'class="sym" height="{h}" width="{round(h * 600 / 721)}" role="img" aria-label="SayTamm"')
if COVER == 'light':
    page(P(os.path.join(VIS, 'cover_light.png'), 0, 0, 1920, 1080, r=0) + A_(136, 110, 200, sym_bk(92))
         + A_(136, 330, 900, '<p class="kick" style="color:#5E5B68"><span style="display:inline-block;width:56px;height:6px;border-radius:3px;background:var(--pu);vertical-align:middle;margin-right:22px"></span>Company profile · 2026</p>'
              '<h1 class="disp" style="margin-top:34px;color:#09090D">Say it.<br><span class="pu">Tamm it.</span></h1>'
              '<p class="lead" style="margin-top:44px;max-width:700px;color:#2A2833">A digital marketing &amp; performance agency built to move brands forward.</p>'), cls='light')
else:
    page(P(os.path.join(VIS, 'cover_dark.png'), 0, 0, 1920, 1080, r=0) + A_(120, 96, 200, sym(96))
         + A_(120, 330, 900, '<p class="kick">Company profile · 2026</p><h1 class="disp" style="margin-top:30px">Say it.<br><span class="pu">Tamm it.</span></h1>'
              '<p class="lead" style="margin-top:44px;max-width:700px">A digital marketing &amp; performance agency built to move brands forward.</p>'))

# ===== 2 · who we are =====
facts = ''.join(f'<div style="flex:1"><div class="num" style="font-size:112px">{esc(v)}</div><div class="small" style="margin-top:14px;max-width:300px">{esc(k)}</div></div>' for v, k in FACTS)
page(A_(120, 96, 1100, '<p class="kick">Who we are</p><h2 class="h1" style="margin-top:28px">A digital marketing &amp; performance agency built to move brands forward.</h2>'
        '<p class="lead" style="margin-top:36px;max-width:900px">SayTamm brings strategy, creative, media and technology together under one connected approach to growth.</p>')
     + P(os.path.join(A, 'tamm_capcard.jpg'), 1380, 96, 420, 520, r=24, pos='50% 30%', alt='Tamm, the SayTamm character')
     + A_(1380, 632, 420, '<p class="cap">Tamm, our character. He says it; the team Tamms it.</p>')
     + A_(120, 700, 1680, f'<div class="rule"></div><div style="display:flex;gap:40px;margin-top:44px">{facts}</div>')
     + A_(120, 960, 1300, '<p class="small">Markets are where the team has delivered work, not office locations.</p>'), 'Who we are')

# ===== 3 · results first =====
ks, fb, el = CASES['ks-furniture'], CASES['fashion-beauty-scale'], CASES['electronics-q4']
T = INF['t']
tiles = [(ks['kpis'][0]['value'], ks['kpis'][0]['label'], ks['client'] + ' · Saudi National Day', True),
         (fb['kpis'][0]['value'], fb['kpis'][0]['label'], 'Fashion & beauty e-commerce · Egypt', False),
         (el['kpis'][0]['value'], el['kpis'][0]['label'] + ' · Meta-attributed', 'Electronics e-commerce · Q4 peak · Egypt', False),
         (f"{T['creators']:,}+", f"creators across {T['campaigns']} campaigns", 'Influencer & creator marketing', False),
         ('81', 'client videos across 10 clients', 'Work in motion', False)]
def tile(v, l, c, acc, w):
    return (f'<div class="card" style="width:{w}px;height:100%;display:flex;flex-direction:column;justify-content:space-between{";border-color:#4b2fc0" if acc else ""}">'
            f'<div class="small" style="color:#B8B5C2">{esc(c)}</div><div><div class="num{" pu" if acc else ""}" style="font-size:{118 if acc else 92}px">{esc(v)}</div>'
            f'<div class="body" style="margin-top:16px;color:#E4E1EA">{esc(l)}</div></div></div>')
row1 = f'<div style="display:flex;gap:24px;height:330px">{tile(*tiles[0], 820)}{tile(*tiles[1], 418)}{tile(*tiles[2], 418)}</div>'
row2 = f'<div style="display:flex;gap:24px;height:230px;margin-top:24px">{tile(*tiles[3], 828)}{tile(*tiles[4], 828)}</div>'
page(A_(120, 96, 1680, '<p class="kick">Results first</p><h2 class="h2" style="margin-top:22px">The work, measured.</h2>')
     + A_(120, 300, 1680, row1 + row2)
     + A_(120, 920, 1680, f'<p class="small">{esc(TRACK)} ROAS is revenue divided by ad spend, not profit. Each figure, its period and how it was measured are on the case pages.</p>'), 'Results')

# ===== 4 · clients =====
cells = ''.join(f'<div style="height:108px;border-radius:14px;background:var(--gr);display:flex;align-items:center;justify-content:center;padding:18px 22px">{logo(l["slug"], 170, 64)}</div>' for l in LOGOS)
page(A_(120, 96, 1680, '<div style="display:flex;justify-content:space-between;align-items:flex-end"><div><p class="kick">Clients who trusted the SayTamm team</p>'
        f'<h2 class="h2" style="margin-top:22px">{len(LOGOS)} brands across 20+ industries.</h2></div></div>')
     + A_(120, 286, 1680, f'<div style="display:grid;grid-template-columns:repeat(12,1fr);gap:12px">{cells}</div>'), 'Clients')

# ===== 5 · why SayTamm =====
WHYS = [('One number.', 'Every plan, every piece of work and every report answers to one agreed business number: sales, qualified leads or revenue. Not activity for its own sake.'),
        ('One connected team.', 'Strategy, creative, media and technology work as one team on your account, so nothing is lost in the hand-offs between agencies.'),
        ('Reports that end with a decision.', 'Each report closes with what to do next: what to keep, what to stop and where the next budget should go.')]
cols = ''.join(f'<div style="flex:1"><div style="height:4px;width:64px;background:{"var(--pu)" if i == 0 else "var(--ln)"};border-radius:2px"></div>'
               f'<h3 class="h3" style="font-size:44px;margin-top:34px">{esc(a)}</h3><p class="body" style="margin-top:22px">{esc(b)}</p></div>' for i, (a, b) in enumerate(WHYS))
page(A_(120, 96, 1100, '<p class="kick">Why SayTamm</p><h2 class="h1" style="margin-top:28px">Marketing should move the business forward.</h2>')
     + A_(120, 520, 1680, f'<div style="display:flex;gap:64px">{cols}</div>'), 'Why SayTamm')

# ===== 6 · services =====
dcols = ''
for d in SVC:
    items = ''.join(f'<div style="padding:22px 0;border-top:1px solid var(--ln)"><div class="h3" style="font-size:30px">{esc(s["name"])}</div>'
                    f'<div class="small" style="margin-top:8px;color:#AEABB8">{esc(s["summary"])}</div></div>' for s in d['s'])
    dcols += f'<div style="flex:1;min-width:0"><div class="kick" style="color:var(--pu2);letter-spacing:.1em">{esc(d["name"])}</div><div style="margin-top:22px">{items}</div></div>'
page(A_(120, 96, 1680, '<p class="kick">What we do</p><h2 class="h2" style="margin-top:22px">Ten services. One objective.</h2>')
     + A_(120, 290, 1680, f'<div style="display:flex;gap:48px">{dcols}</div>'), 'Services')

# ===== 7–8 · inside each discipline (two per page) =====
DIMG = ['tamm_strategy', 'tamm_creative', 'tamm_media', 'tamm_digital']
for pi in (0, 2):
    inner = ''
    for j, d in enumerate(SVC[pi:pi + 2]):
        x = 120 + j * 864
        if len(d['s']) > 2:   # many services: names in two columns
            inc = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px 28px;margin-top:26px">' + ''.join(
                f'<div style="border-top:1px solid var(--ln);padding-top:14px"><div class="body" style="font-weight:700;color:var(--wh)">{esc(s["name"])}</div></div>' for s in d['s']) + '</div>'
        else:                 # one or two services: what is included
            inc = ''.join(f'<div style="margin-top:22px"><div class="body" style="font-weight:700;color:var(--wh)">{esc(s["name"])}</div>'
                          + ''.join(f'<div class="small" style="margin-top:6px;padding-left:22px;position:relative"><span style="position:absolute;left:0;top:13px;width:8px;height:2px;background:var(--pu2)"></span>{esc(i)}</div>' for i in s['inc'][:3 if len(d['s']) == 1 else 2])
                          + '</div>' for s in d['s'])
        inner += P(os.path.join(A, DIMG[pi + j] + '.jpg'), x, 96, 816, 290, r=22, pos='50% 45%', alt='Tamm, ' + d['name'])
        inner += A_(x, 418, 816, f'<h3 class="h2" style="font-size:52px">{esc(d["name"])}</h3><p class="body" style="margin-top:16px;color:#DCD9E4">{esc(d["value"])}</p>{inc}')
    page(inner, 'Disciplines')

# ===== 9 · from the brief to the next decision =====
steps = ''
for i, (a, b) in enumerate(J):
    c, r = i % 4, i // 4; x = 120 + c * 426; y = 280 + r * 360
    steps += P(os.path.join(A, JIMG[i] + '.jpg'), x, y, 402, 200, r=18)
    steps += A_(x, y + 220, 402, f'<div class="h3" style="font-size:30px"><span class="mu" style="font-weight:500">{i + 1}&nbsp;&nbsp;</span>{esc(a)}</div><p class="small" style="margin-top:8px;color:#B5B2BF">{esc(b)}</p>')
page(A_(120, 96, 1680, '<p class="kick">How we work</p><h2 class="h2" style="margin-top:22px">From the brief to the next decision.</h2>') + steps, 'How we work')

# ===== 10–11 · K.S Furniture =====
phones = ''.join(P(work(f'ks_ks_{i + 1}'), 1040 + i * 262, 150 + (i % 2) * 70, 250, 250, r=18, alt='K.S Furniture National Day post') for i in range(3))
page(A_(120, 96, 820, f'<p class="kick">Case · {esc(ks["sector"])} · {esc(ks["market"])}</p><h2 class="h1" style="margin-top:24px">{esc(ks["client"])}</h2>'
        f'<p class="lead" style="margin-top:22px">{esc(ks["headline"])}</p>'
        f'<div style="margin-top:44px"><div class="bub">“{esc(ks["objective"])}”</div><div class="small" style="margin-top:12px">The brief · {esc(ks["period"])}</div></div>')
     + phones
     + A_(1040, 560, 760, f'<p class="kick" style="font-size:20px">The challenge</p><p class="body" style="margin-top:10px">{esc(ks["challenge"])}</p>'
          f'<p class="kick" style="font-size:20px;margin-top:30px">What we did</p><p class="body" style="margin-top:10px">{esc(ks["strategy"])}</p>'), 'Case · K.S Furniture')
bar = ks['bar']; mx = bar['result']
def bars(b, unit_fmt):
    rows = [(b['spendLabel']['en'], b['spend'], False), (b['resultLabel']['en'], b['result'], True)]
    return ''.join(f'<div style="margin-top:{0 if i == 0 else 26}px"><div style="display:flex;justify-content:space-between" class="body"><span>{esc(l)}</span><b style="color:var(--wh)">{unit_fmt(v)}</b></div>'
                   f'<div style="height:22px;border-radius:11px;background:#24242E;margin-top:12px"><div style="height:100%;width:{max(2, v / b["result"] * 100):.1f}%;border-radius:11px;background:{"var(--pu)" if acc else "#5A5866"}"></div></div></div>'
                   for i, (l, v, acc) in enumerate(rows))
sar = lambda v: f'SAR {v / 1e6:.2f}M' if v >= 1e6 else f'SAR {v / 1e3:.0f}K'
kp = ''.join(f'<div class="card" style="flex:1;padding:28px 28px"><div class="num" style="font-size:64px;white-space:nowrap">{esc(k["value"])}</div><div class="body" style="margin-top:10px">{esc(k["label"])}</div></div>' for k in ks['kpis'][1:])
page(A_(120, 96, 1680, '<p class="kick">Case · K.S Furniture · Result</p>')
     + A_(120, 170, 940, f'<div class="num pu" style="font-size:176px;white-space:nowrap">{esc(ks["kpis"][0]["value"])}</div><p class="lead" style="margin-top:22px">{esc(ks["kpis"][0]["label"])}</p>')
     + A_(1080, 196, 720, f'<p class="body">{esc(ks["execution"])}</p>')
     + A_(120, 560, 820, bars(bar, sar))
     + A_(1020, 560, 780, f'<div style="display:flex;gap:20px">{kp}</div>')
     + A_(120, 862, 1680, f'<p class="small">How it was measured: {esc(ks["evidence"]["measured"]["en"])} {esc(ks["note"])}</p><p class="small" style="margin-top:10px">{esc(TRACK)}</p>'), 'Case · K.S Furniture')

# ===== 12–13 · the other two cases =====
egp = lambda v: f'EGP {v / 1e6:.2f}M' if v >= 1e6 else f'EGP {v / 1e3:.0f}K'
def case_page(c, pic, extra_html):
    kp = ''.join(f'<div class="card" style="padding:24px 24px"><div class="num{" pu" if k.get("accent") else ""}" style="font-size:{64 if k.get("accent") else 54}px;white-space:nowrap">{esc(k["value"])}</div>'
                 f'<div class="small" style="margin-top:8px;color:#C9C6D2;font-size:20px">{esc(k["label"])}</div></div>' for k in c['kpis'])
    n = len(c['kpis'])
    page(P(os.path.join(A, pic + '.jpg'), 1260, 96, 540, 860, r=24, alt='Stock photography, for illustration')
         + A_(1260, 968, 540, '<p class="cap">Photography: stock, for illustration.</p>')
         + A_(120, 96, 1060, f'<p class="kick">Case · {esc(c["sector"])} · {esc(c["market"])}</p><h2 class="h2" style="margin-top:22px;font-size:54px">{esc(c["headline"])}</h2>'
              f'<p class="small" style="margin-top:16px">{esc(c["client"])} · {esc(c["period"])}</p>'
              f'<p class="body" style="margin-top:30px"><b style="color:var(--wh)">The challenge.</b> {esc(c["challenge"])}</p>'
              f'<p class="body" style="margin-top:16px"><b style="color:var(--wh)">What we did.</b> {esc(c["strategy"])}</p>')
         + A_(120, 660, 1060, f'<div style="display:grid;grid-template-columns:repeat({n},1fr);gap:16px">{kp}</div>{extra_html}')
         + A_(120, 858, 1060, f'<p class="small">How it was measured: {esc(c["evidence"]["measured"]["en"])} {esc(c["note"])}</p><p class="small" style="margin-top:6px">{esc(TRACK)}</p>'),
         'Case · ' + c['sector'].split(' · ')[-1])
case_page(fb, 'stk_cs_unbox', '')
case_page(el, 'stk_cs_shop', '')

# ===== 14–17 · work by sector (two per page) =====
SECT = [
    ('Automotive', 'Chery Saudi', 'We need families to see themselves in the car.', 'Model posts for SUVs and sedans, each built on one short Arabic line and set in Saudi streets and homes.',
     ['automotive_chery_1', 'automotive_chery_2', 'automotive_chery_5']),
    ('Consumer electronics', 'Xiaomi · Redmi · POCO', 'Launch it for Ramadan, in our customers’ language.', 'Launch posts for phones, tablets and wearables, written for Arabic feeds and built around one benefit each.',
     ['electronics_xiaomi_1', 'electronics_xiaomi_3', 'electronics_xiaomi_4']),
    ('Home appliances', 'Zahid Electra', 'Make “made in Saudi” feel premium.', 'Refrigerators and washing machines staged in Saudi heritage and modern homes, with local pride at the centre of every line.',
     ['appliances_zahid_2', 'appliances_zahid_3', 'appliances_zahid_4']),
    ('Food & hospitality', 'Altopiano · JORA · METRO', 'Fill the tables, not just the feed.', 'Visuals for an Italian restaurant, branding and packaging for a burger concept, and product posts for a food maker.',
     ['food_altopiano_1', 'food_jora_2', 'food_metro_1']),
    ('Fashion & beauty', 'niimee · Beauty Lab', 'One look people remember.', 'Campaign visuals for a fashion label, and product visuals for a natural-care line.',
     ['fashion_niimee_1', 'fashion_niimee_2', 'beauty_beauty_1']),
    ('Technology & services', 'Tech Hive · GIG · Siyaq', 'Explain it in one line people repeat.', 'Platform-native social for a PC builder, an insurer and a knowledge platform: one product or one promise per post.',
     ['tech_tech_1', 'tech_gig_1', 'tech_siyaq_1']),
    ('Construction & industry', 'Alqimma · DC BLOCK · BITUMAT', 'Show the product at the scale of the site.', 'Building materials and equipment shown where they are used, with one technical benefit per post and national moments in between.',
     ['industry_alqimma_2', 'industry_dc_1', 'industry_bitumat_1']),
    ('Travel', 'Exodus Travel', 'Sell the trip before the price.', 'Destination posts that lead with the place and the feeling, then the offer.',
     ['travel_exodus_1', 'travel_exodus_2']),
]
def sector(x, s):
    name, cl, brief, desc, ims = s
    out = A_(x, 96, 816, f'<p class="kick">{esc(name)}</p><p class="small" style="margin-top:8px;color:#B8B5C2">{esc(cl)}</p>'
             f'<div style="margin-top:22px"><div class="bub" style="font-size:28px">“{esc(brief)}”</div></div>')
    if len(ims) == 3:
        out += P(work(ims[0]), x, 330, 400, 500, r=18, alt=name)
        out += P(work(ims[1]), x + 416, 330, 400, 242, r=18, alt=name)
        out += P(work(ims[2]), x + 416, 588, 400, 242, r=18, alt=name)
    else:
        out += P(work(ims[0]), x, 330, 400, 500, r=18, alt=name) + P(work(ims[1]), x + 416, 330, 400, 500, r=18, alt=name)
    out += A_(x, 850, 816, f'<p class="small" style="color:#B5B2BF">{esc(desc)}</p>')
    return out
for i in range(0, 8, 2):
    page(sector(120, SECT[i]) + sector(984, SECT[i + 1]) + A_(120, 958, 1200, '<p class="small" style="font-size:20px;color:#6E6B78">Briefs are illustrative. The work is real.</p>'), 'Work by sector')

# ===== 18 · influencer & creator marketing =====
fol = f"{T['followers'] / 1e6:.0f}M+"
st = [(f"{T['creators']:,}+", 'creators activated'), (str(T['campaigns']), 'campaigns'), (fol, f"combined creator followers, across the {T['followerCampaigns']} campaigns with confirmed figures"),
      ('1,000', 'creators in 2 days: Tim Hortons, relaunch in Kuwait'), ('3,000+', 'creators in one campaign: Burger Boutique')]
feat = [c for c in INF['cases'] if c.get('featured')][:4]
stills = ''.join(P(os.path.join(SITE, 'media/influencers', c['clip'] + '.webp'), 1004 + k * 204, 300, 192, 340, r=16, alt=c['name'])
                 + A_(1004 + k * 204, 656, 192, f'<div class="h3" style="font-size:30px">{c["creators"]:,}{"+" if c.get("plus") else ""}</div><div class="small" style="font-size:20px">{esc(c["name"])}</div>') for k, c in enumerate(feat))
stats = ''.join(f'<div style="padding:20px 0;border-top:1px solid var(--ln);display:flex;gap:28px;align-items:baseline"><div class="num" style="font-size:{72 if i == 0 else 54}px;min-width:{300 if i == 0 else 220}px{";color:var(--pu)" if i == 0 else ""}">{esc(v)}</div>'
                f'<div class="body">{esc(k)}</div></div>' for i, (v, k) in enumerate(st))
page(A_(120, 96, 820, '<p class="kick">Influencer &amp; creator marketing</p><h2 class="h2" style="margin-top:22px">Thousands of voices. One message.</h2>')
     + A_(120, 300, 820, stats) + stills
     + A_(1004, 760, 800, '<p class="body">We run creator campaigns around one business moment — a new branch, a launch, a relaunch or a rebrand — from the first shortlist to the final report.</p>'), 'Influencer marketing')

# ===== 19 · work in motion and the films =====
MOT = ['altopiano/fire', 'techhive/hook-a', 'niimee/week', 'jora/jora-0605', 'kheir-zaman/kz-2', 'dilava/croissant', 'altopiano/pasta', 'nana/nana-here']
mg = ''.join(P(os.path.join(SITE, 'media/work-motion', m + '.webp'), 1004 + (k % 4) * 202, 96 + (k // 4) * 352, 190, 338, r=16) for k, m in enumerate(MOT))
FILMS = [(os.path.join(SITE, 'media/showreel-en.webp'), 'Every brief. Done.'), (os.path.join(A, 'film_said_done.jpg'), 'Said. Done.')]
fl = ''.join(P(p, 120 + k * 404, 640, 388, 218, r=16) + A_(120 + k * 404, 872, 388, f'<div class="body" style="font-weight:700;color:var(--wh)">{esc(t)}</div>') for k, (p, t) in enumerate(FILMS))
page(A_(120, 96, 820, '<p class="kick">Work in motion</p><h2 class="h2" style="margin-top:22px">Made to be watched.</h2>'
        '<p class="body" style="margin-top:24px">Films, ads, reels and motion for our clients, shot and cut for the platforms they run on.</p>'
        '<div style="display:flex;gap:56px;margin-top:34px"><div><div class="num" style="font-size:88px">81</div><div class="small">videos</div></div><div><div class="num" style="font-size:88px">10</div><div class="small">clients</div></div></div>')
     + A_(640, 330, 260, f'<a href="{esc(MOTION_URL)}">{qr(MOTION_URL, 200)}</a><p class="small" style="font-size:20px;margin-top:12px">Scan to watch them all</p>')
     + mg + fl, 'Work in motion')

# ===== 20 · testimonials =====
qmap = {l['en'].lower(): l['slug'] for l in LOGOS}
def qlogo(w):
    s = qmap.get(w.lower()) or qmap.get(w.lower().replace(' jewelry', '').replace(' equipment', ''))
    return logo(s, 220, 56) if s else f'<span class="body" style="font-weight:700">{esc(w)}</span>'
qs = ''.join(f'<div class="card" style="display:flex;flex-direction:column;justify-content:space-between;padding:34px 36px"><p class="body" style="color:#E6E3EC;font-size:25px">“{esc(q)}”</p>'
             f'<div style="margin-top:26px;height:56px;display:flex;align-items:center">{qlogo(w)}</div></div>' for q, w in QUOTES)
page(A_(120, 96, 1680, '<p class="kick">In their words</p>') + A_(120, 170, 1680, f'<div style="display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:370px;gap:24px">{qs}</div>'), 'Testimonials')

# ===== 21 · a note from the founding team =====
LETTER = ['We started SayTamm in 2021, after years inside this industry watching the same gap open again and again: between what a client needs and what their agency delivers, made wider by slow answers and by marketing with no clear goal.',
          'So we built a team of 30 around one habit: agree the number first, then hold everything to it — the strategy, the creative, the media and the reports.',
          'When you tell us the goal, we take responsibility for getting there. That is what “Tamm” means to us.']
page(A_(120, 96, 300, sym(120)) + A_(520, 150, 1180, '<p class="kick">A note from the founding team</p>'
        + ''.join(f'<p class="lead" style="margin-top:{34 if i == 0 else 26}px;font-size:{40 if i == 0 else 34}px;color:{"var(--wh)" if i == 0 else "#DCD9E4"};line-height:1.38">{esc(t)}</p>' for i, t in enumerate(LETTER))
        + '<p class="h3" style="margin-top:52px">The founding team, SayTamm</p>'), 'From the founding team')

# ===== 22 · start a project =====
CHECK = ['Your goal, in one sentence', 'The number you want to move: sales, leads or revenue', 'Your market and who you sell to', 'Your timeline, and any season that matters',
         'A budget range, if you have one', 'Links to your store, website and social accounts', 'What has and has not worked before']
nx = ''.join(f'<div style="flex:1"><div class="num" style="font-size:40px;color:var(--mu)">{i + 1}</div><div class="h3" style="margin-top:14px">{esc(a)}</div><p class="body" style="margin-top:12px">{esc(b)}</p></div>' for i, (a, b) in enumerate(NEXT))
ck = ''.join(f'<div style="display:flex;gap:18px;align-items:baseline;padding:14px 0;border-top:1px solid var(--ln)"><span style="width:14px;height:14px;border:2px solid var(--pu2);border-radius:4px;flex:none;transform:translateY(2px)"></span><span class="body">{esc(c)}</span></div>' for c in CHECK)
nx = ''.join(f'<div style="flex:1"><div class="num" style="font-size:34px;color:var(--mu)">{i + 1}</div><div class="h3" style="margin-top:10px;font-size:28px">{esc(a)}</div><p class="body" style="margin-top:8px;font-size:22px">{esc(b)}</p></div>' for i, (a, b) in enumerate(NEXT))
ck = ''.join(f'<div style="display:flex;gap:14px;align-items:baseline;padding:6px 0;border-top:1px solid var(--ln);break-inside:avoid"><span style="width:12px;height:12px;border:2px solid var(--pu2);border-radius:3px;flex:none;transform:translateY(1px)"></span><span class="body" style="font-size:21px;line-height:1.3">{esc(c)}</span></div>' for c in CHECK)
page(P(os.path.join(VIS, 'start_bubble.png'), 0, 0, 1920, 1080, r=0)
     + A_(1040, 470, 350, '<p style="font-size:50px;font-weight:900;line-height:1.05;letter-spacing:-.02em;color:#09090D;text-align:center">Tell us<br>the goal.</p>')
     + A_(120, 96, 860, '<p class="kick">Start a project</p><h2 class="h1" style="margin-top:24px;font-size:80px">Tell us the goal.<br><span class="pu">We take it from there.</span></h2>')
     + A_(120, 345, 860, f'<div style="display:flex;gap:36px">{nx}</div>')
     + A_(120, 600, 860, f'<p class="h3" style="font-size:26px;margin-bottom:8px">What to send us in a brief</p><div style="display:grid;grid-template-columns:1fr 1fr;column-gap:36px">{ck}</div>')
     + A_(120, 880, 900, f'<div style="display:flex;gap:28px;align-items:center"><a href="{esc(WA_URL)}">{qr(WA_URL, 160)}</a><div><p class="h3" style="font-size:28px">Message us on WhatsApp</p>'
          f'<p class="body" style="margin-top:6px;font-size:22px">Scan, or <a href="{esc(WA_URL)}" style="color:var(--pu2)">tap here</a>. The message is ready to send.</p></div></div>'))   # no footer: it would sit on Tamm

# ===== 23 · close: Tamm walking forward =====
page(P(os.path.join(VIS, 'close_dark.png'), 0, 0, 1920, 1080, r=0) + A_(120, 96, 200, sym(96))
     + A_(120, 300, 960, '<p class="kick">Let\'s talk</p><h1 class="disp" style="font-size:132px;margin-top:28px">You say it.<br><span class="pu">We Tamm it.</span></h1>'
          '<p class="lead" style="margin-top:34px;max-width:720px">A digital marketing &amp; performance agency built to move brands forward.</p>')
     + A_(120, 790, 1000, f'<div style="display:flex;gap:40px;align-items:center"><a href="{esc(SITE_URL)}">{qr(SITE_URL, 150)}</a><div style="width:1px;height:130px;background:var(--ln)"></div>'
          f'<div class="lead" style="display:flex;flex-direction:column;gap:14px"><a href="mailto:info@saytamm.com" style="color:var(--wh);text-decoration:none">info@saytamm.com</a>'
          f'<a href="{esc(SITE_URL)}" style="color:var(--wh);text-decoration:none">saytamm.com</a><a href="{esc(WA_URL)}" style="color:var(--pu2);text-decoration:none">WhatsApp</a></div></div>'))

CSS = open(os.path.join(HERE, 'profile_v6.css'), encoding='utf-8').read()
doc = f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=1920">
<title>SayTamm Company Profile 2026</title><link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap">
<style>{CSS}</style></head><body><main class="deck">{"".join(pages)}</main></body></html>'''
open(OUT, 'w', encoding='utf-8').write(doc)
print('wrote', OUT, len(pages), 'pages', round(len(doc) / 1e6, 1), 'MB', MODE)
