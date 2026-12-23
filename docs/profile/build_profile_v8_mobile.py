#!/usr/bin/env python3
"""SayTamm company profile v8, mobile edition (2026-12-21): the approved v8 «Light Editorial» (D-048) re-set for phones.

Portrait 4:5 pages (1080 × 1350), one column, type sized to read on a phone without zooming, links as tappable buttons
(a QR code cannot be scanned on the phone it is shown on). Same chapters, content, pictures and facts as v8; nothing new is
claimed. One builder for both languages: PROFILE_LANG=en (default) or ar.

Content: English from build_profile_v8.py / build_profile_v4.py, services_en.json; Arabic from build_profile_v8_ar.py; cases
and creator figures from site_data.json (the website's approved bilingual data, verbatim with measurement notes). Client names
stay in Latin letters in Arabic, as in the Arabic v8 (owner, 2026-12-21).
Rules kept from v8: client work never cropped (own aspect or a white mat); Tamm's visuals never cropped through him or
mirrored (each is framed around him); the real symbol from brand/production/logo; Arabic in Cairo, Latin in Satoshi.
PROFILE_MODE=send (1.15×, JPEG 80, the default) or print (2×, JPEG 90).
Usage (repo root): PROFILE_LANG=en python3 docs/profile/build_profile_v8_mobile.py <out.html>
Render: node docs/profile/render_pdf.cjs <out.html> <out.pdf> 1080 1350"""
import ast, base64, html, io, json, os, re, sys, urllib.parse
from PIL import Image
Image.MAX_IMAGE_PIXELS = None

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); HERE = os.path.dirname(os.path.abspath(__file__))
V5 = os.path.join(ROOT, 'handover/profile/v5'); A = os.path.join(ROOT, 'handover/profile/assets'); SITE = os.path.join(ROOT, 'site/public')
VIS = os.path.join(ROOT, 'handover/profile/v6/visuals'); V8 = os.path.join(ROOT, 'handover/profile/v8'); os.makedirs(os.path.join(V8, 'logos_ink'), exist_ok=True)
OUT = sys.argv[1]; MODE = os.environ.get('PROFILE_MODE', 'send'); LANG = os.environ.get('PROFILE_LANG', 'en'); AR = LANG == 'ar'
DENS, Q = {'print': (2.0, 90), 'send': (1.15, 80), 'web': (0.85, 66)}[MODE]
esc = html.escape
W, H = 1080, 1350

# ---------- content ----------
def lits(fname):
    d = {}
    for node in ast.walk(ast.parse(open(os.path.join(HERE, fname), encoding='utf-8').read())):
        if isinstance(node, ast.Assign) and len(node.targets) == 1 and isinstance(node.targets[0], ast.Name):
            try: d[node.targets[0].id] = ast.literal_eval(node.value)
            except Exception: pass
    return d
V4, EN8, AR8 = lits('build_profile_v4.py'), lits('build_profile_v8.py'), lits('build_profile_v8_ar.py')
C = AR8 if AR else {**V4, **EN8}
FACTS, WHY, MV, VALUES, J, NEXT = (C[k] for k in ('FACTS', 'WHY', 'MV', 'VALUES', 'J', 'NEXT'))
CH, SECT, SECT2, LETTER, CHECK = (C[k] for k in ('CH', 'SECT', 'SECT2', 'LETTER', 'CHECK'))
JIMG = V4['JIMG']
# Testimonials: the owner's approved wording, one per language (D-057), read from the website so the two never drift.
def site_quotes(lang):
    src = open(os.path.join(ROOT, 'site/src/i18n/v1.ts'), encoding='utf-8').read()
    block = src[src.index('export const QUOTES'):]; block = block[:block.index('];')]
    out = []
    for m in re.finditer(r"who: '([^']+)', approved: (true|false), q: \{\s*en: '((?:[^'\\]|\\.)*)',\s*ar: '((?:[^'\\]|\\.)*)' \}", block):
        if m.group(2) == 'true': out.append((m.group(3 if lang == 'en' else 4).replace("\\'", "'"), m.group(1)))
    assert len(out) == 6, f'expected 6 approved testimonials, found {len(out)}'
    return out
QUOTES = site_quotes(LANG)                                   # the approved wording in each language (D-057)
SD = json.load(open(os.path.join(HERE, 'site_data.json'), encoding='utf-8'))
CASES = {c['slug']: c for c in SD['CASES']}; INF_T = SD['INF']['INF_TOTALS']; INF = SD['INF']['INFLUENCER_CASES']
if AR:
    SVC = [{'name': d['name']['ar'], 'value': d['value']['ar'], 's': [{'name': s['name']['ar'], 'summary': s['summary']['ar']} for s in d['services']]} for d in SD['DISCIPLINES']]
else:
    SVC = json.load(open(os.path.join(HERE, 'services_en.json'), encoding='utf-8'))
t = lambda o: o['en'] if (not AR or isinstance(o, str)) else o['ar']
NAME_EN = True   # client names in Latin letters in both languages
cname = lambda o: o['en'] if NAME_EN else t(o)
SEL = {x['slug']: x for x in json.load(open(os.path.join(V5, 'work/selection.json'), encoding='utf-8'))}
LOGOS = json.load(open(os.path.join(V5, 'logos/logos.json'), encoding='utf-8'))
UTM = f'utm_source=profile&utm_medium=pdf&utm_campaign=profile_2026_mobile_{LANG}'
SITE_URL = f'https://www.saytamm.com/{LANG}/?{UTM}'; MOTION_URL = f'https://www.saytamm.com/{LANG}/work-in-motion/?{UTM}'
WA_URL = 'https://wa.me/201069690040?text=' + urllib.parse.quote('مرحباً قول تم، أرغب في بدء مشروع.' if AR else 'Hi SayTamm, I saw your company profile and I’d like to start a project.')

S = {  # page furniture; Arabic written natively, as in the Arabic v8
 'en': dict(foot='SayTamm · Company profile 2026', profile='Company profile · 2026', tag1='Say it.', tag2='Tamm it.',
    headline='A digital marketing &amp; performance agency built to move brands forward.', hello='Hello', hello_t='We’re SayTamm.',
    hello_l='SayTamm brings strategy, creative, media and technology together under one connected approach to growth.',
    hello_b='You tell us the goal. We agree the number that proves it, and hold every plan, every piece of work and every report to it. That is what “Tamm” means: said, and done.',
    contents='Contents', inside='Inside.', start='Start a project', start_d='A note from the founding team, and what happens next.',
    glance='At a glance', glance_note='Markets are where the team has delivered work, not office locations. Founded in 2021; 30 people on the team.',
    why='Why we started', vals='What we hold ourselves to', vals_t='Marketing should move the business forward.',
    disc='Four disciplines', disc_t='One team. One number. Four ways to move it.', svc='Ten services', svc_t='Ten services. <span class="pu">One objective.</span>',
    how='How we work', how_t='From the brief to the next decision.', work='The work', brief='The brief', note='Briefs are illustrative. The work is real.',
    motion='Work in motion', motion_t='Made to be watched.', motion_b='Films, ads, reels and motion for our clients, shot and cut for the platforms they run on.',
    videos='client videos', clients='clients', watch='Watch them all', films=[('showreel-en', 'Every brief. Done.'), ('services-en', 'Our services, in motion')],
    inf='Influencer &amp; creator marketing', inf_t='Thousands of voices.<br>One message.', results='Results', results_t='The work, measured.',
    roas='ROAS is revenue divided by ad spend, not profit. Each figure, its period and how it was measured are on the case pages that follow.',
    case='Case', result='The result', challenge='The challenge', did='What we did', measured='How it was measured:', trust='Clients who trusted the SayTamm team',
    brands='{n} brands across 20+ industries.', words='In their words', letter='A note from the founding team', sign='The founding team, SayTamm',
    start_t='Tell us the goal.', start_t2='We take it from there.', wa='Message us on WhatsApp', wa_d='Tap to open WhatsApp. The message is ready to send.',
    send='What to send us in a brief', talk='Let’s talk', close1='You say it.', close2='We Tamm it.', site='Website', email='Email',
    track='Results from projects led by members of the SayTamm team, including work delivered at other agencies.', chapter='Chapter'),
 'ar': dict(foot='قول تم · الملف التعريفي 2026', profile='الملف التعريفي · 2026', tag1='قول.', tag2='تم.',
    headline='وكالة تسويق رقمي وأداء، تحوّل الأفكار إلى تأثير.', hello='أهلاً بك', hello_t='نحن قول تم.',
    hello_l='في قول تم، نجمع الاستراتيجية والإبداع والإعلانات والتقنية في منظومة واحدة.',
    hello_b='أنت تحدد الهدف، ونتفق معك على الرقم الذي يثبت تحقيقه، ثم نحاسب عليه كل خطة وكل عمل وكل تقرير. و«قول تم» عبارة نقولها حين يكون الطلب في حكم المُنجَز.',
    contents='المحتويات', inside='في هذا الملف.', start='ابدأ مشروعك', start_d='كلمة من الفريق المؤسس، وما يحدث بعدها.',
    glance='نظرة سريعة', glance_note='الأسواق هي حيث نفّذ الفريق أعمالاً، وليست مواقع مكاتب. تأسست الوكالة عام 2021، وفي الفريق 30 شخصاً.',
    why='لماذا بدأنا', vals='ما نلتزم به', vals_t='التسويق يجب أن يدفع العمل إلى الأمام.',
    disc='أربعة تخصصات', disc_t='فريق واحد. رقم واحد. أربع طرق لتحريكه.', svc='عشر خدمات', svc_t='عشر خدمات. <span class="pu">هدف واحد.</span>',
    how='طريقة عملنا', how_t='من البريف إلى القرار التالي.', work='الأعمال', brief='البريف', note='صياغة البريفات توضيحية، والأعمال حقيقية.',
    motion='أعمال بالحركة', motion_t='صُنعت لتُشاهَد.', motion_b='أفلام وإعلانات وريلز وموشن لعملائنا، تُصوَّر وتُمنتَج للمنصات التي تُعرض عليها.',
    videos='فيديو لعملائنا', clients='عملاء', watch='شاهدها كلها', films=[('showreel-ar', 'كل بريف. تمّت.'), ('services-ar', 'خدماتنا، بالحركة')],
    inf='التسويق عبر المؤثرين وصنّاع المحتوى', inf_t='آلاف الأصوات.<br>رسالة واحدة.', results='النتائج', results_t='العمل، بالأرقام.',
    roas='العائد على الإنفاق الإعلاني (ROAS) هو الإيراد مقسوماً على الإنفاق، وليس ربحاً. كل رقم وفترته وطريقة قياسه في صفحات الحالات التالية.',
    case='دراسة حالة', result='النتيجة', challenge='التحدي', did='ما فعلناه', measured='طريقة القياس:', trust='عملاء وثقوا بفريق قول تم',
    brands='{n} علامة في أكثر من 20 قطاعاً.', words='بكلمات عملائنا', letter='كلمة من الفريق المؤسس', sign='الفريق المؤسس، قول تم',
    start_t='أخبرنا بالهدف.', start_t2='ونحن نتولّى الباقي.', wa='راسلنا على واتساب', wa_d='اضغط لفتح واتساب. الرسالة جاهزة للإرسال.',
    send='ما نحتاجه منك في البريف', talk='لنتحدث', close1='قل لنا الهدف.', close2='والباقي علينا.', site='الموقع', email='البريد',
    track='مشاريع قادها أعضاء من فريق قول تم، ومنها أعمال نُفّذت في وكالات أخرى.', chapter='الفصل'),
}[LANG]
S['quotes_note'] = 'الشهادات بلغتها الأصلية، كما كتبها العملاء.' if AR else ''

# ---------- images ----------
_cache = {}
def work(slug): return os.path.join(V5, 'work', SEL[slug]['file'])
def asset(n): return os.path.join(A, n + '.jpg')
def enc(path, w, h, crop=None):
    key = (path, w, h, crop)
    if key in _cache: return _cache[key]
    im = Image.open(path); alpha = im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info)
    im = im.convert('RGBA' if alpha else 'RGB')
    if crop: im = im.crop(crop)
    s = max(w * DENS / im.width, h * DENS / im.height)
    if s < 1: im = im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.LANCZOS)
    b = io.BytesIO()
    if alpha: im.save(b, 'PNG', optimize=True); mime = 'png'
    else: im.save(b, 'JPEG', quality=Q, optimize=True, progressive=True); mime = 'jpeg'
    _cache[key] = f'data:image/{mime};base64,' + base64.b64encode(b.getvalue()).decode()
    return _cache[key]
_ar = {}
def ar(path):
    if path not in _ar: im = Image.open(path); _ar[path] = im.width / im.height
    return _ar[path]
def IM(path, w, h, r=20, pos='center', sh=True, alt='', extra=''):
    return (f'<div class="im{" sh" if sh else ""}" style="width:{w}px;height:{h}px;border-radius:{r}px;{extra}">'
            f'<img src="{enc(path, w, h)}" style="object-position:{pos}" alt="{esc(alt)}"></div>')
def FW(path, w, h, r=20, alt=''):
    """client work: cover when the frame is within 10% of the piece's aspect, otherwise the whole piece on a white mat"""
    if abs(ar(path) / (w / h) - 1) <= 0.10: return IM(path, w, h, r=r, alt=alt)
    a = ar(path); iw, ih = (w, w / a) if a > w / h else (h * a, h)
    return (f'<div class="im sh" style="width:{w}px;height:{h}px;border-radius:{r}px;background:#fff">'
            f'<img src="{enc(path, round(iw), round(ih))}" style="object-fit:contain;padding:12px" alt="{esc(alt)}"></div>')
def N(v): return f'<bdi dir="ltr">{esc(v)}</bdi>'
def L(v): return f'<bdi dir="ltr" class="lat">{esc(v)}</bdi>'
def ink_logo(slug):
    dst = os.path.join(V8, 'logos_ink', slug + '.png')
    if not os.path.exists(dst):
        im = Image.open(os.path.join(V5, 'logos', slug + '.png')).convert('RGBA'); a = im.getchannel('A')
        out = Image.new('RGBA', im.size, (9, 9, 13, 0)); out.putalpha(a); out.save(dst)
    return dst
def logo(slug, w, h): return f'<img src="{enc(ink_logo(slug), w, h)}" style="max-width:{w}px;max-height:{h}px;display:block" alt="">'
def svgsym(h):
    s = re.sub(r'<title>.*?</title>', '', open(os.path.join(ROOT, 'brand/production/logo/SayTamm_Symbol_Signature_Black-Purple.svg'), encoding='utf-8').read())
    return s.replace('width="600" height="721"', f'class="sym" height="{h}" width="{round(h * 600 / 721)}" role="img" aria-label="SayTamm"')
def btn(href, label, ghost=False):
    return f'<a class="btn{" ghost" if ghost else ""}" href="{esc(href)}">{label}<span class="arr" aria-hidden="true">{"←" if AR else "→"}</span></a>'

pages = []; LABEL = {}
def page(inner, label=None, cls='', pad=True):
    n = len(pages) + 1
    foot = '' if label is None else f'<footer class="pf"><span>{S["foot"]}</span><span class="sec">{esc(label)}</span><span>{n:02d}</span></footer>'
    body = f'<div class="in">{inner}</div>' if pad else inner
    pages.append(f'<section class="pg {cls}">{body}{foot}</section>')
def mark(i): LABEL[f'@CH{i}@'] = f'{len(pages) + 1:02d}'
def kick(s, n=None): return f'<p class="kick">{f"<bdi>{n}</bdi> · " if n else ""}{s}</p>'

def visual(name, cx, top, inner_top, inner_bottom='', y0=0):
    """a Tamm key visual framed around him (never cropped through him, never mirrored), under a text area of the page's colour.
    y0 drops empty wall above him so he reads larger; the window never runs past the picture's edges."""
    src = os.path.join(VIS, name + '.png'); im = Image.open(src).convert('RGB'); hv = H - top
    s = hv / (im.height - y0); vw = round(W / s); y1 = im.height
    if vw > im.width: vw = im.width; s = W / vw; y1 = min(im.height, y0 + round(hv / s))
    x0 = max(0, min(im.width - vw, round(cx - vw / 2))); bg = im.getpixel((x0 + 20, y0 + 20))
    col = f'rgb{bg}'
    img = (f'<div class="vis" style="top:{top}px;height:{hv}px"><img src="{enc(src, W, hv, crop=(x0, y0, x0 + vw, y1))}" alt="{"تم، شخصية قول تم" if AR else "Tamm, the SayTamm character"}">'
           f'<div class="fade" style="background:linear-gradient({col} 0,{col} 8%,rgba({bg[0]},{bg[1]},{bg[2]},0))"></div></div>')
    pages.append(f'<section class="pg" style="background:{col}">{img}<div class="in" style="position:relative">{inner_top}</div>{inner_bottom}</section>')

# ===== 1 · cover =====
visual('cover_light', 1420, 690, f'<div style="margin-bottom:44px">{svgsym(72)}</div>{kick(S["profile"])}'
       f'<h1 class="disp" style="margin-top:26px">{S["tag1"]}<br><span class="pu">{S["tag2"]}</span></h1><p class="lead" style="margin-top:30px;max-width:820px">{S["headline"]}</p>')

# ===== 2 · hello =====
visual('hello_light', 1460, 760, f'{kick(S["hello"])}<h2 class="h1" style="margin-top:22px">{S["hello_t"]}</h2><p class="lead" style="margin-top:24px">{S["hello_l"]}</p>'
       f'<p class="body" style="margin-top:18px">{S["hello_b"]}</p>')

# ===== 3 · contents =====
rows = ''.join(f'<div class="crow"><span class="num outline" style="font-size:56px;-webkit-text-stroke:2px var(--ink)">{n}</span><div><div class="h3">{esc(tt)}</div><p class="small" style="margin-top:4px">{esc(d)}</p></div><span class="small pn">@CH{i}@</span></div>'
               for i, (n, tt, d) in enumerate(CH))
rows += f'<div class="crow" style="border-bottom:2px solid var(--ln)"><span class="num" style="font-size:56px;color:var(--pu)">{"←" if AR else "→"}</span><div><div class="h3">{S["start"]}</div><p class="small" style="margin-top:4px">{S["start_d"]}</p></div><span class="small pn">@START@</span></div>'
page(f'{kick(S["contents"])}<h2 class="h1" style="margin-top:20px">{S["inside"]}</h2><div style="margin-top:44px">{rows}</div>')

# ===== 01 · who we are =====
mark(0); lab = CH[0][1]
facts = ''.join(f'<div class="fact" style="border-top-color:{"var(--pu)" if i == 0 else "var(--ln)"}"><div class="num{" pu" if i == 0 else ""}" style="font-size:116px">{N(v)}</div><div class="body" style="margin-top:10px">{esc(k)}</div></div>' for i, (v, k) in enumerate(FACTS))
page(f'{kick(S["glance"], CH[0][0])}<h2 class="h1" style="margin-top:22px">{S["headline"]}</h2>'
     f'<div style="display:grid;grid-template-columns:1fr 1fr;gap:40px 48px;margin-top:56px">{facts}</div><p class="small" style="margin-top:44px">{S["glance_note"]}</p>', lab)
mv = ''.join(f'<div class="card"><p class="kick nd" style="color:var(--pu)">{esc(a)}</p><p class="lead" style="margin-top:12px;font-size:36px">{esc(b)}</p></div>' for a, b in MV)
page(f'{kick(S["why"])}<p class="h2" style="margin-top:24px;font-size:54px">{esc(WHY)}</p><div style="display:grid;gap:24px;margin-top:44px">{mv}</div>', lab)
vals = ''.join(f'<div class="vrow"><span class="num outline" style="font-size:60px;-webkit-text-stroke:2px var(--ink)">{i + 1:02d}</span><div><div class="h3">{esc(a)}</div><p class="body" style="margin-top:4px">{esc(b)}</p></div></div>' for i, (a, b) in enumerate(VALUES))
page(f'{kick(S["vals"])}<h2 class="h1" style="margin-top:20px">{S["vals_t"]}</h2><div style="margin-top:40px">{vals}</div>', lab)

# ===== 02 · what we do =====
mark(1); lab = CH[1][1]
DIMG = ['tamm_strategy', 'tamm_creative', 'tamm_media', 'tamm_digital']
dr = ''.join(f'<div class="drow">{IM(asset(DIMG[i]), 260, 144, r=14)}<div><span class="small" style="color:var(--pu);font-weight:700">{N(f"0{i + 1}")}</span><div class="h3" style="margin-top:0">{esc(d["name"])}</div>'
             f'<p class="small" style="margin-top:6px;color:var(--ink2);font-weight:700">{" · ".join(esc(s["name"]) for s in d["s"])}</p></div></div>' for i, d in enumerate(SVC))
page(f'{kick(S["disc"], CH[1][0])}<h2 class="h2" style="margin-top:20px">{S["disc_t"]}</h2><div style="margin-top:40px">{dr}</div>', lab)
svc = [(d['name'], s) for d in SVC for s in d['s']]
for part in (svc[:5], svc[5:]):
    cells = ''.join(f'<div class="srow"><div class="small" style="color:var(--pu);font-weight:700">{esc(dn)}</div><div class="h3" style="margin-top:2px">{esc(s["name"])}</div><p class="body" style="margin-top:4px;font-size:29px">{esc(s["summary"])}</p></div>' for dn, s in part)
    page(f'{kick(S["svc"])}<h2 class="h2" style="margin-top:20px">{S["svc_t"]}</h2><div style="margin-top:36px">{cells}</div>', lab)
steps = ''.join(f'<div class="jcell"><div style="display:flex;gap:18px;align-items:center">{IM(asset(JIMG[i]), 96, 96, r=14)}<div class="h3" style="font-size:36px"><span class="pu">{N(f"{i + 1:02d}")}</span>&nbsp; {esc(a)}</div></div><p class="body" style="margin-top:12px;font-size:28px">{esc(b)}</p></div>' for i, (a, b) in enumerate(J))
page(f'{kick(S["how"])}<h2 class="h2" style="margin-top:20px">{S["how_t"]}</h2><div style="display:grid;grid-template-columns:1fr 1fr;column-gap:40px;margin-top:30px">{steps}</div>', lab)

# ===== 03 · the work =====
mark(2); lab = CH[2][1]
for k, (name, cl, brief, desc, ims) in enumerate(SECT + SECT2):
    hp = work(ims[0]); HH = min(520, round(884 / (ar(hp) + 0.5))); sd = (HH - 20) // 2; hw = round(HH * ar(hp))
    gal = f'<div style="display:flex;gap:20px;margin-top:40px">{FW(hp, hw, HH, r=22, alt=name)}<div style="display:flex;flex-direction:column;gap:20px">{FW(work(ims[1]), sd, sd, alt=name)}{FW(work(ims[2]), sd, sd, alt=name)}</div></div>'
    page(f'{kick(S["work"], f"{k + 1:02d}")}<h2 class="h1" style="margin-top:18px;font-size:88px">{esc(name)}</h2>'
         f'<p class="small" style="margin-top:8px;font-weight:700;color:var(--ink2)">{L(cl)}</p><p class="q" style="margin-top:30px">{esc(brief)}</p>'
         f'{gal}<p class="body" style="margin-top:24px">{esc(desc)}</p><p class="small" style="margin-top:14px">{S["note"]}</p>', lab)
MOT = ['altopiano/fire', 'techhive/hook-a', 'niimee/week', 'jora/jora-0605']
mg = ''.join(IM(os.path.join(SITE, 'media/work-motion', m + '.webp'), 196, 348, r=16) for m in MOT)
fl = ''.join(f'<div>{IM(os.path.join(SITE, "media", p + ".webp"), 442, 249, r=16)}<div class="h3" style="margin-top:12px;font-size:34px">{esc(tt)}</div></div>' for p, tt in S['films'])
page(f'{kick(S["motion"])}<h2 class="h2" style="margin-top:18px">{S["motion_t"]}</h2><p class="body" style="margin-top:14px">{S["motion_b"]}</p>'
     f'<div style="display:flex;gap:56px;align-items:flex-end;margin-top:22px"><div><div class="num" style="font-size:90px">81</div><div class="small">{S["videos"]}</div></div>'
     f'<div><div class="num" style="font-size:90px">10</div><div class="small">{S["clients"]}</div></div><div style="margin-inline-start:auto">{btn(MOTION_URL, S["watch"], True)}</div></div>'
     f'<div style="display:flex;gap:16px;margin-top:32px">{mg}</div><div style="display:flex;gap:20px;margin-top:24px">{fl}</div>', lab)
fol = f"{INF_T['followers'] // 1_000_000} مليون+" if AR else f"{INF_T['followers'] / 1e6:.0f}M+"
tim = next(c for c in INF if c['slug'] == 'tim-hortons'); bb = next(c for c in INF if c['slug'] == 'burger-boutique')
if AR:
    st = [(N(f"{INF_T['creators']:,}+"), 'صانع محتوى شاركوا في الحملات'), (N(str(INF_T['campaigns'])), 'حملة'), (esc(fol), f"إجمالي متابعي صنّاع المحتوى، في {INF_T['followerCampaigns']} حملات بأرقام مؤكدة"),
          (N(f"{tim['creators']:,}"), f"صانع محتوى في يومين: {cname(tim['name'])}، {tim['goal']['ar']}"), (N(f"{bb['creators']:,}+"), f"صانع محتوى في حملة واحدة: {cname(bb['name'])}")]
else:
    st = [(N(f"{INF_T['creators']:,}+"), 'creators activated'), (N(str(INF_T['campaigns'])), 'campaigns'), (esc(fol), f"combined creator followers, across the {INF_T['followerCampaigns']} campaigns with confirmed figures"),
          (N(f"{tim['creators']:,}"), 'creators in 2 days: Tim Hortons, relaunch in Kuwait'), (N(f"{bb['creators']:,}+"), 'creators in one campaign: Burger Boutique')]
stats = ''.join(f'<div class="strow"><div class="num{" pu" if i == 0 else ""}" style="white-space:nowrap;font-size:{70 if i == 0 else 52}px">{v}</div><div class="body" style="font-size:28px;line-height:1.38">{esc(k)}</div></div>' for i, (v, k) in enumerate(st))
feat = [c for c in INF if c.get('featured')][:4]
stills = ''.join(f'<div>{IM(os.path.join(SITE, "media/influencers", c["clip"] + ".webp"), 170, 302, r=16, alt=cname(c["name"]))}<div class="h3" style="margin-top:10px;font-size:32px">{N(format(c["creators"], ",") + ("+" if c.get("plus") else ""))}</div><div class="small" style="font-size:24px">{L(cname(c["name"]))}</div></div>' for c in feat)
page(f'{kick(S["inf"])}<h2 class="h2" style="margin-top:18px">{S["inf_t"]}</h2><div style="margin-top:26px">{stats}</div><div style="display:flex;gap:16px;margin-top:30px">{stills}</div>', lab)

# ===== 04 · results =====
mark(3); lab = CH[3][1]
ks, fb, el = CASES['ks-furniture'], CASES['fashion-beauty-scale'], CASES['electronics-q4']
tiles = [(ks['kpis'][0]['value'], t(ks['kpis'][0]['label']), cname(ks['client']) + (' · اليوم الوطني السعودي' if AR else ' · Saudi National Day'), True),
         (fb['kpis'][0]['value'], t(fb['kpis'][0]['label']), 'تجارة إلكترونية للأزياء والتجميل · مصر' if AR else 'Fashion & beauty e-commerce · Egypt', False),
         (el['kpis'][0]['value'], t(el['kpis'][0]['label']) + (' · منسوبة من Meta' if AR else ' · Meta-attributed'), 'تجارة إلكترونية للإلكترونيات · ذروة الربع الرابع · مصر' if AR else 'Electronics e-commerce · Q4 peak · Egypt', False)]
tl = ''.join(f'<div class="card tile{" acc" if acc else ""}"><div class="small">{esc(c)}</div><div class="num" style="font-size:{100 if acc else 80}px;white-space:nowrap;margin-top:8px">{N(v)}</div><div class="body" style="margin-top:8px">{esc(l)}</div></div>' for v, l, c, acc in tiles)
page(f'{kick(S["results"], CH[3][0])}<h2 class="h2" style="margin-top:18px">{S["results_t"]}</h2><div style="display:grid;gap:20px;margin-top:34px">{tl}</div>'
     f'<p class="small" style="margin-top:30px">{S["track"]} {S["roas"]}</p>', lab)
ksq = ''.join(IM(work(f'ks_ks_{i}'), 260, 260, r=18) for i in (1, 2, 3))
page(f'{kick(S["case"] + " · " + esc(t(ks["sector"])) + " · " + esc(t(ks["market"])))}<h2 class="h1" style="margin-top:20px">{L(cname(ks["client"]))}</h2>'
     f'<p class="lead" style="margin-top:18px">{esc(t(ks["headline"]))}</p><div style="display:flex;gap:20px;margin-top:34px">{ksq}</div>'
     f'<p class="q" style="margin-top:36px;font-size:40px">{esc(t(ks["objective"]))}</p><p class="small" style="margin-top:8px">{S["brief"]} · {esc(t(ks["period"]))}</p>'
     f'<p class="kick nd" style="margin-top:30px">{S["challenge"]}</p><p class="body" style="margin-top:6px">{esc(t(ks["challenge"]))}</p>', lab)
bar = ks['bar']
money = (lambda v: f'{v / 1e6:.2f} مليون ريال' if v >= 1e6 else f'{v / 1e3:.0f} ألف ريال') if AR else (lambda v: f'SAR {v / 1e6:.2f}M' if v >= 1e6 else f'SAR {v / 1e3:.0f}K')
bars = ''.join(f'<div style="margin-top:{0 if i == 0 else 22}px"><div style="display:flex;justify-content:space-between" class="body"><span>{esc(l)}</span><b style="color:var(--ink)">{esc(money(v))}</b></div>'
               f'<div style="height:22px;border-radius:11px;background:#E6E3EE;margin-top:10px"><div style="height:100%;width:{max(2, v / bar["result"] * 100):.1f}%;border-radius:11px;background:{"var(--pu)" if acc else "#8F8C9C"}"></div></div></div>'
               for i, (l, v, acc) in enumerate([(t(bar['spendLabel']), bar['spend'], False), (t(bar['resultLabel']), bar['result'], True)]))
kp = ''.join(f'<div class="card" style="padding:22px 24px"><div class="num" style="font-size:56px;white-space:nowrap">{N(k["value"])}</div><div class="small" style="margin-top:6px;color:var(--body)">{esc(t(k["label"]))}</div></div>' for k in ks['kpis'][1:])
page(f'{kick(S["case"] + " · " + L(cname(ks["client"])) + " · " + S["result"])}<div class="num pu" style="font-size:128px;white-space:nowrap;margin-top:18px">{N(ks["kpis"][0]["value"])}</div>'
     f'<p class="lead" style="margin-top:14px">{esc(t(ks["kpis"][0]["label"]))}</p><div style="margin-top:34px">{bars}</div>'
     f'<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:30px">{kp}</div>'
     f'<p class="kick nd" style="margin-top:30px">{S["did"]}</p><p class="body" style="margin-top:6px;font-size:28px">{esc(t(ks["strategy"]))}</p>'
     f'<p class="small" style="margin-top:22px;font-size:24px">{S["measured"]} {esc(t(ks["evidence"]["measured"]))} {esc(t(ks["note"]))} {S["track"]}</p>', lab)
def case_page(c):
    kp = ''.join(f'<div class="card" style="padding:22px 24px"><div class="num{" pu" if k.get("accent") else ""}" style="font-size:{64 if k.get("accent") else 54}px;white-space:nowrap">{N(k["value"])}</div>'
                 f'<div class="small" style="margin-top:6px;color:var(--body)">{esc(t(k["label"]))}</div></div>' for k in c['kpis'])
    cols = 2 if len(c['kpis']) == 4 else len(c['kpis'])
    page(f'{kick(S["case"] + " · " + esc(t(c["sector"])) + " · " + esc(t(c["market"])))}<h2 class="h2" style="margin-top:20px;font-size:60px">{esc(t(c["headline"]))}</h2>'
         f'<p class="small" style="margin-top:12px">{esc(t(c["client"]))} · {esc(t(c["period"]))}</p>'
         f'<p class="body" style="margin-top:26px"><b style="color:var(--ink)">{S["challenge"]}.</b> {esc(t(c["challenge"]))}</p>'
         f'<p class="body" style="margin-top:14px"><b style="color:var(--ink)">{S["did"]}.</b> {esc(t(c["strategy"]))}</p>'
         f'<div style="display:grid;grid-template-columns:repeat({cols},1fr);gap:16px;margin-top:34px">{kp}</div>'
         f'<p class="small" style="margin-top:26px;font-size:24px">{S["measured"]} {esc(t(c["evidence"]["measured"]))} {esc(t(c["note"]))} {S["track"]}</p>', lab)
case_page(fb); case_page(el)

# ===== 05 · who trusts us =====
mark(4); lab = CH[4][1]
cells = ''.join(f'<div class="lg">{logo(l["slug"], 112, 48)}</div>' for l in LOGOS)
page(f'{kick(S["trust"], CH[4][0])}<h2 class="h2" style="margin-top:18px">{S["brands"].format(n=N(str(len(LOGOS))))}</h2><div style="display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:10px;margin-top:34px">{cells}</div>', lab)
qmap = {l['en'].lower(): l['slug'] for l in LOGOS}
def qlogo(w):
    s = qmap.get(w.lower()) or qmap.get(w.lower().replace(' jewelry', '').replace(' equipment', ''))
    return logo(s, 220, 52) if s else f'<span class="body lat" style="font-weight:700;color:var(--ink)">{esc(w)}</span>'
QN = ''
OQ, CQ = ('«', '»') if AR else ('“', '”')
for part in (QUOTES[:3], QUOTES[3:]):
    qs = ''.join(f'<div class="card"><p class="lead" style="font-size:33px;line-height:{1.6 if AR else 1.42}"><span class="pu" style="font-weight:900">{OQ}</span>{esc(q)}<span class="pu" style="font-weight:900">{CQ}</span></p>'
                 f'<div style="margin-top:18px;height:52px;display:flex;align-items:center">{qlogo(w)}</div></div>' for q, w in part)
    page(f'{kick(S["words"])}{QN}<div style="display:grid;gap:22px;margin-top:30px">{qs}</div>', lab)

# ===== start a project =====
LABEL['@START@'] = f'{len(pages) + 1:02d}'; lab = S['start']
page(f'{kick(S["letter"])}<p class="h2" style="margin-top:26px;font-size:54px">{esc(LETTER[0])}</p>' + ''.join(f'<p class="lead" style="margin-top:24px">{esc(x)}</p>' for x in LETTER[1:])
     + f'<div style="display:flex;align-items:center;gap:28px;margin-top:48px">{svgsym(110)}<p class="h3">{S["sign"]}</p></div>', lab)
nx = ''.join(f'<div class="card nrow"><span class="num outline" style="font-size:60px;-webkit-text-stroke:2px var(--ink)">{i + 1:02d}</span><div><div class="h3">{esc(a)}</div><p class="body" style="margin-top:4px">{esc(b)}</p></div></div>' for i, (a, b) in enumerate(NEXT))
page(f'{kick(S["start"])}<h2 class="h1" style="margin-top:20px">{S["start_t"]}<br><span class="pu">{S["start_t2"]}</span></h2><div style="display:grid;gap:18px;margin-top:40px">{nx}</div>'
     f'<div style="margin-top:40px">{btn(WA_URL, S["wa"])}</div><p class="small" style="margin-top:14px">{S["wa_d"]}</p>', lab)
ck = ''.join(f'<div class="ck"><span class="box"></span><span class="body">{esc(c)}</span></div>' for c in CHECK)
page(f'{kick(S["start"])}<h2 class="h2" style="margin-top:20px">{S["send"]}</h2><div style="margin-top:30px">{ck}</div><div style="margin-top:44px;display:flex;flex-wrap:wrap;gap:18px">{btn(WA_URL, S["wa"])}{btn("mailto:info@saytamm.com", L("info@saytamm.com"), True)}</div>', lab)

# ===== close =====
visual('close_light', 330, 640, f'{kick(S["talk"])}<h2 class="disp" style="margin-top:22px;font-size:124px">{S["close1"]}<br><span class="pu">{S["close2"]}</span></h2>'
       f'<div style="display:flex;flex-wrap:wrap;gap:16px;margin-top:40px">{btn(WA_URL, S["wa"])}{btn(SITE_URL, L("saytamm.com"), True)}{btn("mailto:info@saytamm.com", L("info@saytamm.com"), True)}</div>', y0=330)

# ---------- style ----------
CSS = open(os.path.join(HERE, 'profile_v8.css'), encoding='utf-8').read()
M_CSS = """
.pg{width:1080px;height:1350px}
.in{position:absolute;inset:0;padding:96px 88px 120px}
.kick{font-size:26px} .disp{font-size:146px} .h1{font-size:88px} .h2{font-size:66px} .h3{font-size:40px}
.lead{font-size:38px;line-height:1.36} .body{font-size:32px;line-height:1.46} .small{font-size:26px;line-height:1.42} .q{font-size:42px}
.pf{left:88px;right:88px;bottom:48px;font-size:24px} .pf .sec{text-align:center;margin:0 24px}
.im{position:relative;overflow:hidden;background:#E9E6EF;flex:none} .im img{width:100%;height:100%;object-fit:cover;display:block}
.vis{position:absolute;left:0;width:1080px;overflow:hidden} .vis img{width:100%;height:100%;object-fit:cover;display:block}
.vis .fade{position:absolute;left:0;right:0;top:-2px;height:230px}
.crow{display:grid;grid-template-columns:110px 1fr 64px;gap:18px;align-items:baseline;padding:14px 0;border-top:2px solid var(--ln)} .crow .pn{text-align:end}
.fact{padding-top:24px;border-top:2px solid var(--ln)}
.card{padding:30px 34px}
.vrow,.nrow{display:grid;grid-template-columns:110px 1fr;gap:20px;align-items:baseline;padding:14px 0;border-top:2px solid var(--ln)}
.nrow{border-top:0;padding:20px 28px}
.drow{display:grid;grid-template-columns:260px 1fr;gap:28px;align-items:center;padding:16px 0;border-top:2px solid var(--ln)}
.srow{padding:13px 0;border-top:2px solid var(--ln)}
.jcell{padding:20px 0;border-top:2px solid var(--ln)}
.strow{display:grid;grid-template-columns:300px 1fr;gap:20px;align-items:baseline;padding:8px 0;border-top:2px solid var(--ln)}
.tile{display:flex;flex-direction:column} .tile.acc{background:var(--gr);color:#F5F3FA} .tile.acc .small{color:#B9B6C4} .tile.acc .num{color:#A88BFF} .tile.acc .body{color:#E4E1EA}
.lg{height:64px;border-radius:14px;background:#fff;display:flex;align-items:center;justify-content:center;padding:12px 14px;box-shadow:0 8px 22px -16px rgba(9,9,13,.25)}
.ck{display:flex;gap:18px;align-items:baseline;padding:13px 0;border-top:2px solid var(--ln)} .ck .box{width:20px;height:20px;border:3px solid var(--pu);border-radius:5px;flex:none;transform:translateY(3px)}
.btn{display:inline-flex;align-items:center;gap:16px;min-height:88px;padding:0 36px;border-radius:999px;background:var(--pu);color:#fff;font-size:32px;font-weight:700;text-decoration:none}
.btn.ghost{background:#fff;color:var(--ink);box-shadow:inset 0 0 0 2px var(--ln)} .btn .arr{font-size:30px}
.sym{display:block}
"""
AR_CSS = ''
FACES = ''
if AR:
    AR_RANGE = 'U+0600-06FF,U+0750-077F,U+0870-088E,U+0890-0891,U+0897-08E1,U+08E3-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC'
    def face(wt, css_wt):
        b = open(os.path.join(SITE, f'fonts/cairo/cairo-arabic-{wt}.woff2'), 'rb').read()
        return (f"@font-face{{font-family:'Cairo';font-style:normal;font-weight:{css_wt};font-display:block;size-adjust:92%;"
                f"src:url(data:font/woff2;base64,{base64.b64encode(b).decode()}) format('woff2');unicode-range:{AR_RANGE}}}")
    FACES = ''.join(face(w, c) for w, c in ((400, '400'), (500, '500'), (600, '600'), (700, '700'), (800, '800 900')))
    AR_CSS = """
:root{--f:'Cairo','Satoshi',ui-sans-serif,system-ui,sans-serif;--lat:'Satoshi','Cairo',ui-sans-serif,system-ui,sans-serif}
html,body{font-family:var(--f)}
.kick{letter-spacing:0;text-transform:none;font-size:28px}
.disp{letter-spacing:0;line-height:1.16;font-weight:800} .h1{letter-spacing:0;line-height:1.2;font-weight:800} .h2{letter-spacing:0;line-height:1.28;font-weight:800}
.h3{letter-spacing:0;line-height:1.36} .lead{letter-spacing:0;line-height:1.52} .body{line-height:1.58} .small{line-height:1.5} .q{letter-spacing:0;line-height:1.45}
.q::before{content:"«"} .q::after{content:"»"} .num,.lat{font-family:var(--lat)} .pf{direction:rtl}
"""
body = ''.join(pages)
for k, v in LABEL.items(): body = body.replace(k, v)
title = 'قول تم · الملف التعريفي 2026 · للجوال' if AR else 'SayTamm Company Profile 2026 · Mobile'
doc = f'''<!doctype html><html lang="{LANG}" dir="{"rtl" if AR else "ltr"}"><head><meta charset="utf-8"><meta name="viewport" content="width=1080">
<title>{title}</title><link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap">
<style>{FACES}{CSS}{M_CSS}{AR_CSS}</style></head><body><main class="deck">{body}</main></body></html>'''
open(OUT, 'w', encoding='utf-8').write(doc)
print('wrote', OUT, len(pages), 'pages', round(len(doc) / 1e6, 1), 'MB', MODE, LANG)
