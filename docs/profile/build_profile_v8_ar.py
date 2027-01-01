#!/usr/bin/env python3
"""SayTamm company profile v8, Arabic edition (2026-12-21): the approved v8 «Light Editorial» (D-048), laid out right to left.

Same 32 pages, pictures and order as build_profile_v8.py. The Arabic is written natively in professional MSA, not translated
line by line: services, cases, journey, mission, vision, the founding story and the creator figures are the website's approved
Arabic (site/src/data, i18n/v1.ts, exported to site_data.json); the rest is new copy in the same voice. «» quotes, the Arabic
comma, Western digits. Arabic is set in Cairo (D-045, embedded: OFL); Latin, digits and brand names fall through to Satoshi.

Mirroring: every block and picture position is mirrored (x → 1920 − x − w; tilts reversed). Never mirrored: the pictures
themselves, Tamm's key visuals (his T marks would read backwards; the cover, hello and close keep the English placement), the
symbol and the 45° blade. Client testimonials stay in the clients' own English words, marked as such.
PROFILE_MODE=print | send | web, as in build_profile_v8.py.
Usage (repo root): PROFILE_MODE=send python3 docs/profile/build_profile_v8_ar.py <out.html>"""
import ast, base64, html, io, json, os, re, sys, urllib.parse
from PIL import Image
import segno
Image.MAX_IMAGE_PIXELS = None

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); HERE = os.path.dirname(os.path.abspath(__file__))
V5 = os.path.join(ROOT, 'handover/profile/v5'); A = os.path.join(ROOT, 'handover/profile/assets'); SITE = os.path.join(ROOT, 'site/public')
VIS = os.path.join(ROOT, 'handover/profile/v6/visuals'); V8 = os.path.join(ROOT, 'handover/profile/v8'); os.makedirs(os.path.join(V8, 'logos_ink'), exist_ok=True)
OUT = sys.argv[1]; MODE = os.environ.get('PROFILE_MODE', 'print')
DENS, Q = {'print': (2.0, 90), 'send': (1.15, 80), 'web': (0.85, 66)}[MODE]
esc = html.escape

# ---------- approved content ----------
D = {}
for node in ast.walk(ast.parse(open(os.path.join(HERE, 'build_profile_v4.py'), encoding='utf-8').read())):
    if isinstance(node, ast.Assign) and len(node.targets) == 1 and isinstance(node.targets[0], ast.Name):
        try: D[node.targets[0].id] = ast.literal_eval(node.value)
        except Exception: pass
JIMG = D['JIMG']

# Testimonials: the owner's approved wording, one per language (D-057), read from the website so the two never drift.
def site_quotes(lang):
    src = open(os.path.join(ROOT, 'site/src/i18n/v1.ts'), encoding='utf-8').read()
    block = src[src.index('export const QUOTES'):]; block = block[:block.index('];')]
    out = []
    for m in re.finditer(r"who: '([^']+)', approved: (true|false), q: \{\s*en: '((?:[^'\\]|\\.)*)',\s*ar: '((?:[^'\\]|\\.)*)' \}", block):
        if m.group(2) == 'true': out.append((m.group(3 if lang == 'en' else 4).replace("\\'", "'"), m.group(1)))
    assert len(out) == 6, f'expected 6 approved testimonials, found {len(out)}'
    return out
QUOTES = site_quotes('ar')                                    # the approved Arabic wording (D-057)

SD = json.load(open(os.path.join(HERE, 'site_data.json'), encoding='utf-8'))   # the website's approved bilingual data
SVC = SD['DISCIPLINES']; CASES = {c['slug']: c for c in SD['CASES']}
INF_T = SD['INF']['INF_TOTALS']; INF = SD['INF']['INFLUENCER_CASES']
for c in [CASES['ks-furniture']]: c['client'] = {**c['client'], 'ar': c['client']['en']}   # client names stay as in the English v8 (owner, 2026-12-21)
for c in INF: c['name'] = {**c['name'], 'ar': c['name']['en']}
SEL = {x['slug']: x for x in json.load(open(os.path.join(V5, 'work/selection.json'), encoding='utf-8'))}
LOGOS = json.load(open(os.path.join(V5, 'logos/logos.json'), encoding='utf-8'))
TRACK = 'مشاريع قادها أعضاء من فريق قول تم، ومنها أعمال نُفّذت في وكالات أخرى.'
UTM = 'utm_source=profile&utm_medium=pdf&utm_campaign=profile_2026_ar'
SITE_URL = f'https://www.saytamm.com/ar/?{UTM}'; MOTION_URL = f'https://www.saytamm.com/ar/work-in-motion/?{UTM}'
WA_URL = 'https://wa.me/201069690040?text=' + urllib.parse.quote('مرحباً قول تم، أرغب في بدء مشروع.')   # short: Arabic percent-encodes to 6 bytes a letter, so the QR stays readable

FACTS = [('2021', 'سنة التأسيس'), ('30', 'شخصاً في الفريق'), ('20+', 'قطاعاً في سجل الفريق'), ('5', 'أسواق في سجل الفريق: السعودية والإمارات والكويت وعُمان ومصر')]
WHY = 'عملنا داخل هذه الصناعة بما يكفي لنرى الفجوة نفسها تتكرر: بين ما يحتاجه العميل فعلاً وما تقدّمه له وكالته، يوسّعها بطء الرد وتسويق لا يرتبط بهدف واضح. فأسّسنا قول تم لنسدّها.'
MV = [('رسالتنا', 'أن نسدّ الفجوة بين ما يحتاجه العمل وما يقدّمه له التسويق: تواصل سريع ومباشر، وعمل يُبنى حول رقم تجاري واحد.'),
      ('رؤيتنا', 'أن تصبح «تم» هي المعيار الذي تنتظره العلامات في المنطقة من تسويقها: كل طلب يُجاب بسرعة، وكل حملة تُقاس بما تحققه.')]
VALUES = [('الوضوح', 'خطط واضحة، وتقارير واضحة، ورسالة واحدة في كل عمل.'), ('المسؤولية', 'نتحمّل مسؤولية النتيجة التي اتفقنا عليها، لا المهمة وحدها.'),
          ('السرعة', 'دورات قصيرة من الفكرة إلى الاختبار إلى القرار.'), ('الدقة', 'أرقام تُقرأ كما هي: العائد على الإنفاق نسبة، والعميل المحتمل ليس عملية بيع.'),
          ('الأثر', 'عمل يُقاس بما يحققه للعمل التجاري.')]
J = [('البريف', 'الهدف في جملة واحدة، والأسئلة التي تقف خلفه.'), ('التحضير', 'السوق والمنافسون، والجمهور، والتموضع، والخطة.'),
     ('الفكرة', 'فكرة واحدة قوية بما يكفي لتحمل الحملة كلها.'), ('الإنتاج', 'تصوير وتنفيذ مصمَّمان للمنصة التي سيُعرضان عليها.'),
     ('المحتوى', 'لغة لكل منصة، بالعربية والإنجليزية.'), ('الإعلانات', 'نختبر المداخل، وننقل الميزانية إلى ما يحقق النتيجة.'),
     ('تحسين البحث', 'يجدك من يبحث عنك بالفعل.'), ('التقارير', 'تقارير تنتهي بالقرار التالي.')]
NEXT = [('شاركنا البريف', 'هدفك وسوقك وجدولك الزمني، بكلماتك.'), ('استلم تصوّرنا', 'كيف سنعمل عليه، وما الذي سنقيسه، وما نحتاجه منك.'),
        ('نتفق على الرقم', 'رقم تجاري واحد تُحاسَب عليه الخطة والعمل وكل تقرير.')]

# ---------- mirroring ----------
MIRROR = True
def mx(x, w): return 1920 - x - w if MIRROR else x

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
    x = mx(x, w); rot = -rot if MIRROR else rot
    st = f'left:{x}px;top:{y}px;width:{w}px;height:{h}px;border-radius:{r}px;' + (f'transform:rotate({rot}deg);' if rot else '') + (f'z-index:{z};' if z else '')
    return f'<div class="ph{" sh" if sh else ""}" style="{st}"><img src="{enc(path, w, h)}" style="object-position:{pos}" alt="{esc(alt)}"></div>'
_ar = {}
def ar(path):
    if path not in _ar: im = Image.open(path); _ar[path] = im.width / im.height
    return _ar[path]
def FP(path, x, y, w, h, **kw):
    """client work: cover when the frame matches the piece's aspect (within 10%), otherwise the whole piece on a white mat"""
    if abs(ar(path) / (w / h) - 1) <= 0.10: return P(path, x, y, w, h, **kw)
    a = ar(path); iw, ih = (w, w / a) if a > w / h else (h * a, h)
    r = kw.pop('r', 22); rot = kw.pop('rot', 0); alt = kw.pop('alt', ''); x = mx(x, w); rot = -rot if MIRROR else rot
    return (f'<div class="ph sh" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;border-radius:{r}px;background:#fff;{f"transform:rotate({rot}deg);" if rot else ""}">'
            f'<img src="{enc(path, round(iw), round(ih))}" style="object-fit:contain;padding:14px" alt="{esc(alt)}"></div>')
def A_(x, y, w, inner, h=None, extra=''):
    return f'<div style="position:absolute;left:{mx(x, w)}px;top:{y}px;width:{w}px;{f"height:{h}px;" if h else ""}{extra}">{inner}</div>'
def N(v): return f'<bdi dir="ltr">{esc(v)}</bdi>'          # figures keep their left-to-right order inside Arabic lines
def L(v): return f'<bdi dir="ltr" class="lat">{esc(v)}</bdi>'
def ink_logo(slug):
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
    return s.replace('width="600" height="721"', f'class="sym" height="{h}" width="{round(h * 600 / 721)}" role="img" aria-label="قول تم"')
SYM = lambda h: svgsym('SayTamm_Symbol_Signature_Black-Purple.svg', h)

pages = []
def page(inner, label=None, cls='', blade=False):
    n = len(pages) + 1
    foot = '' if label is None else f'<footer class="pf"><span>قول تم · الملف التعريفي 2026</span><span class="sec">{esc(label)}</span><span>{n:02d}</span></footer>'
    pages.append(f'<section class="pg {cls}">{inner}{"<div class=blade></div>" if blade else ""}{foot}</section>')

CH = [('01', 'من نحن', 'الوكالة، والفجوة التي أُسّسنا لسدّها، وما نلتزم به.'),
      ('02', 'ما نقدّمه', 'أربعة تخصصات وعشر خدمات، يديرها فريق واحد حول رقم واحد.'),
      ('03', 'الأعمال', 'أعمال حقيقية لعملاء حقيقيين، في ثمانية قطاعات، بالعربية والإنجليزية.'),
      ('04', 'النتائج', 'ما حرّكه العمل، مع طريقة قياس كل رقم.'),
      ('05', 'من وثق بنا', 'العلامات التي تقف خلف الأعمال، بكلماتها.')]
OPN = {}
def opener(i, imgs):
    n, t, d = CH[i]; OPN[f'@CH{i}@'] = f'{len(pages) + 1:02d}'
    cards = ''
    spots = [(1040, 140, 470, -5), (1330, 290, 440, 4), (1150, 560, 380, -2)]
    for (x, y, h, rot), (src, pos) in zip(spots, imgs):
        w = min(round(h * ar(src)), 1800 - x); cards += P(src, x, y, w, h, r=24, pos=pos, rot=rot)
    page(A_(120, 110, 900, f'<p class="kick">الفصل {n}</p>')
         + A_(108, 170, 900, f'<div class="num outline" style="font-size:420px">{n}</div>')
         + A_(120, 620, 860, f'<h2 class="h1">{esc(t)}.</h2><p class="lead" style="margin-top:30px;max-width:780px">{esc(d)}</p>') + cards, None, blade=True)

# ===== 1 · cover (Tamm's visual is never mirrored, so the English placement stays) =====
MIRROR = False
page(P(os.path.join(VIS, 'cover_light.png'), 0, 0, 1920, 1080, r=0, sh=False, alt='تم، شخصية قول تم') + A_(136, 110, 700, SYM(92))
     + A_(136, 320, 700, '<p class="kick">الملف التعريفي · 2026</p><h1 class="disp" style="margin-top:36px">قول.<br><span class="pu">تم.</span></h1>'
          '<p class="lead" style="margin-top:44px">وكالة تسويق رقمي وأداء، تحوّل الأفكار إلى تأثير.</p>'))

# ===== 2 · hello =====
page(P(os.path.join(VIS, 'hello_light.png'), 0, 0, 1920, 1080, r=0, sh=False, alt='تم، شخصية قول تم')
     + A_(150, 150, 780, '<p class="kick">أهلاً بك</p><h2 class="h1" style="margin-top:30px">نحن قول تم.</h2>'
          '<p class="lead" style="margin-top:34px">في قول تم، نجمع الاستراتيجية والإبداع والإعلانات والتقنية في منظومة واحدة.</p>'
          '<p class="body" style="margin-top:26px;max-width:700px">أنت تحدد الهدف، ونتفق معك على الرقم الذي يثبت تحقيقه، ثم نحاسب عليه كل خطة وكل عمل وكل تقرير. '
          'و«قول تم» عبارة نقولها حين يكون الطلب في حكم المُنجَز.</p>'))
MIRROR = True

# ===== 3 · contents =====
rows = ''.join(f'<div style="display:grid;grid-template-columns:150px 1fr 600px 80px;align-items:baseline;padding:18px 0;border-top:2px solid var(--ln)">'
               f'<span class="num outline" style="font-size:64px;-webkit-text-stroke:2px var(--ink)">{n}</span><span class="h2" style="font-size:54px">{esc(t)}</span>'
               f'<span class="body" style="font-size:23px">{esc(d)}</span><span class="small" style="text-align:left">{p}</span></div>'
               for (n, t, d), p in zip(CH, ('@CH0@', '@CH1@', '@CH2@', '@CH3@', '@CH4@')))
page(A_(120, 96, 1680, '<p class="kick">المحتويات</p>') + A_(120, 160, 1680, '<h2 class="h1">في هذا الملف.</h2>')
     + A_(120, 300, 1680, rows + '<div style="display:grid;grid-template-columns:150px 1fr 600px 80px;align-items:baseline;padding:18px 0;border-top:2px solid var(--ln);border-bottom:2px solid var(--ln)">'
          '<span class="num" style="font-size:64px;color:var(--pu)">←</span><span class="h2" style="font-size:54px">ابدأ مشروعك</span><span class="body" style="font-size:23px">كلمة من الفريق المؤسس، وما يحدث بعدها.</span><span class="small" style="text-align:left">@START@</span></div>'))

# ===== chapter 01 · who we are =====
opener(0, [(asset('stk_brief'), '50% 50%'), (asset('stk_idea'), '50% 50%'), (asset('stk_production'), '50% 50%')])

facts = ''.join(f'<div style="flex:1;padding-top:30px;border-top:2px solid {"var(--pu)" if i == 0 else "var(--ln)"}"><div class="num{" pu" if i == 0 else ""}" style="font-size:150px">{N(v)}</div>'
                f'<div class="body" style="margin-top:22px;max-width:340px">{esc(k)}</div></div>' for i, (v, k) in enumerate(FACTS))
page(A_(120, 96, 1680, '<p class="kick">نظرة سريعة</p><h2 class="h1" style="margin-top:30px;max-width:1500px">وكالة تسويق رقمي وأداء،<br>تحوّل الأفكار إلى تأثير.</h2>')
     + A_(120, 560, 1680, f'<div style="display:flex;gap:56px">{facts}</div>')
     + A_(120, 960, 1680, '<p class="small">الأسواق هي حيث نفّذ الفريق أعمالاً، وليست مواقع مكاتب. تأسست الوكالة عام 2021، وفي الفريق 30 شخصاً.</p>'), 'من نحن')

mv = ''.join(f'<div class="card" style="flex:1;padding:40px 44px"><p class="kick nd" style="color:var(--pu)">{esc(a)}</p><p class="lead" style="margin-top:16px;font-size:29px">{esc(b)}</p></div>' for a, b in MV)
page(A_(120, 96, 1680, '<p class="kick">لماذا بدأنا</p>')
     + A_(120, 170, 1520, f'<p class="h2" style="font-size:60px;line-height:1.45;font-weight:700">{esc(WHY)}</p>')
     + A_(120, 690, 1680, f'<div style="display:flex;gap:32px">{mv}</div>'), 'من نحن')

vals = ''.join(f'<div class="card" style="flex:1;padding:36px 34px;height:400px">'
               f'<span class="num outline" style="font-size:72px;-webkit-text-stroke:2px var(--ink);display:block;height:150px">{i + 1:02d}</span>'
               f'<div><div class="h3" style="font-size:40px">{esc(a)}</div><p class="body" style="margin-top:12px;font-size:23px">{esc(b)}</p></div></div>' for i, (a, b) in enumerate(VALUES))
page(A_(120, 96, 1680, '<p class="kick">ما نلتزم به</p><h2 class="h1" style="margin-top:30px">التسويق يجب أن يدفع<br>العمل إلى الأمام.</h2>')
     + A_(120, 520, 1680, f'<div style="display:flex;gap:24px">{vals}</div>'), 'من نحن')

# ===== chapter 02 · what we do =====
opener(1, [(work('tech_tech_1'), '50% 50%'), (work('food_altopiano_3'), '50% 50%'), (work('industry_dc_2'), '50% 50%')])

DIMG = ['tamm_strategy', 'tamm_creative', 'tamm_media', 'tamm_digital']
dcols = ''
for i, d in enumerate(SVC):
    x = 120 + i * 426
    dcols += P(asset(DIMG[i]), x, 250, 402, 222, r=20, alt='تم، ' + d['name']['ar'])
    dcols += A_(x, 494, 402, f'<span class="small" style="color:var(--pu);font-weight:700">{N("0" + str(i + 1))}</span><h3 class="h3" style="margin-top:4px">{esc(d["name"]["ar"])}</h3>'
                f'<p class="body" style="margin-top:10px;font-size:22px">{esc(d["value"]["ar"])}</p>'
                + ''.join(f'<div style="margin-top:8px;padding-top:8px;border-top:2px solid var(--ln);font-size:21px;font-weight:700;color:var(--ink2)">{esc(s["name"]["ar"])}</div>' for s in d['services']))
page(A_(120, 96, 1680, '<p class="kick">أربعة تخصصات</p><h2 class="h2" style="margin-top:24px">فريق واحد. رقم واحد. أربع طرق لتحريكه.</h2>') + dcols, 'ما نقدّمه')

svc = [(d['name']['ar'], s) for d in SVC for s in d['services']]
cells = ''.join(f'<div style="padding:16px 0;border-top:2px solid var(--ln)"><div class="small" style="font-size:18px;color:var(--pu);font-weight:700">{esc(dn)}</div>'
                f'<div class="h3" style="margin-top:2px;font-size:29px">{esc(s["name"]["ar"])}</div><p class="body" style="margin-top:2px;font-size:21px;line-height:1.55">{esc(s["summary"]["ar"])}</p></div>' for dn, s in svc)
page(A_(120, 96, 1680, '<p class="kick">عشر خدمات</p><h2 class="h2" style="margin-top:24px">عشر خدمات. <span class="pu">هدف واحد.</span></h2>')
     + A_(120, 250, 1680, f'<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:72px">{cells}</div>'), 'ما نقدّمه')

steps = ''
for i, (a, b) in enumerate(J):
    c, r = i % 4, i // 4; x = 120 + c * 426; y = 270 + r * 370
    steps += P(asset(JIMG[i]), x, y, 402, 210, r=20)
    steps += A_(x, y + 228, 402, f'<div class="h3" style="font-size:30px"><span class="pu">{N(f"{i + 1:02d}")}</span>&nbsp;&nbsp;{esc(a)}</div><p class="body" style="margin-top:6px;font-size:22px">{esc(b)}</p>')
page(A_(120, 96, 1680, '<p class="kick">طريقة عملنا</p><h2 class="h2" style="margin-top:24px">من البريف إلى القرار التالي.</h2>') + steps, 'ما نقدّمه')

# ===== chapter 03 · the work =====
opener(2, [(work('automotive_chery_1'), '50% 40%'), (work('food_altopiano_2'), '50% 30%'), (work('fashion_niimee_1'), '50% 30%')])

SECT = [
    ('السيارات', 'Chery Saudi', 'نريد أن ترى العائلات نفسها في السيارة.', 'منشورات لطرازات الدفع الرباعي والسيدان، يقوم كلٌّ منها على سطر عربي واحد قصير، في شوارع وبيوت سعودية.',
     ['automotive_chery_4', 'automotive_chery_1', 'automotive_chery_5']),
    ('الإلكترونيات الاستهلاكية', 'Xiaomi · Redmi · POCO', 'أطلقوه في رمضان، وبلغة عملائنا.', 'منشورات إطلاق للهواتف والأجهزة اللوحية والأجهزة القابلة للارتداء، كُتبت لجمهور عربي، وتدور كلٌّ منها حول ميزة واحدة.',
     ['electronics_xiaomi_1', 'electronics_xiaomi_3', 'electronics_xiaomi_4']),
    ('الأجهزة المنزلية', 'Zahid Electra', 'اجعلوا «صُنع في السعودية» يبدو فاخراً.', 'ثلاجات وغسالات في بيوت سعودية تراثية وحديثة، والفخر المحلي في قلب كل رسالة.',
     ['appliances_zahid_2', 'appliances_zahid_1', 'appliances_zahid_4']),
    ('المطاعم والضيافة', 'Altopiano · JORA · METRO', 'املؤوا الطاولات، لا الصفحات فقط.', 'تصاميم لمطعم إيطالي، وهوية وتغليف لمفهوم برجر، ومنشورات منتجات لشركة أغذية.',
     ['food_altopiano_1', 'food_jora_2', 'food_metro_1']),
]
SECT2 = [
    ('الأزياء والتجميل', 'niimee · Beauty Lab', 'إطلالة واحدة يتذكرها الناس.', 'تصاميم حملات لعلامة أزياء، وتصاميم منتجات لخط عناية طبيعية.', ['fashion_niimee_2', 'beauty_beauty_1', 'beauty_beauty_2']),
    ('التقنية والخدمات', 'Tech Hive · GIG · Siyaq', 'اشرحوه في سطر واحد يردده الناس.', 'محتوى بلغة كل منصة لمتجر يجمّع أجهزة الكمبيوتر، وشركة تأمين، ومنصة معرفية: منتج واحد أو وعد واحد في كل منشور.', ['tech_tech_1', 'tech_gig_1', 'tech_siyaq_1']),
    ('البناء والصناعة', 'Alqimma · DC BLOCK · BITUMAT', 'اعرضوا المنتج بحجم موقع العمل.', 'مواد بناء ومعدات تُعرض حيث تُستخدم، مع ميزة تقنية واحدة في كل منشور.', ['industry_alqimma_1', 'industry_dc_1', 'industry_bitumat_1']),
    ('السفر والسياحة', 'Exodus Travel', 'بيعوا الرحلة قبل السعر.', 'منشورات للوجهات تبدأ بالمكان والإحساس، ثم العرض.', ['travel_exodus_1', 'travel_exodus_2', 'tech_gig_2']),
]
NOTE = '<p class="small" style="font-size:19px">صياغة البريفات توضيحية، والأعمال حقيقية.</p>'
for k, (name, cl, brief, desc, ims) in enumerate(SECT):
    hp = work(ims[0]); H = min(840, round(1052 / (ar(hp) + 0.5))); sd = (H - 28) // 2; hw = round(H * ar(hp))
    x0 = 1800 - (hw + 28 + sd); y0 = 120 + (840 - H) // 2
    page(A_(120, 120, 580, f'<p class="kick">الأعمال · {N(f"{k + 1:02d}")}</p><h2 class="h1" style="margin-top:30px;font-size:84px">{esc(name)}</h2>'
            f'<p class="small" style="margin-top:14px;font-weight:700;color:var(--ink2)">{L(cl)}</p>'
            f'<p class="q" style="margin-top:50px">{esc(brief)}</p><p class="small" style="margin-top:8px">البريف</p>'
            f'<p class="body" style="margin-top:36px">{esc(desc)}</p>')
         + A_(120, 960, 580, NOTE)
         + FP(hp, x0, y0, hw, H, r=26, alt=name)
         + FP(work(ims[1]), x0 + hw + 28, y0, sd, sd, r=22, alt=name)
         + FP(work(ims[2]), x0 + hw + 28, y0 + sd + 28, sd, sd, r=22, alt=name), 'الأعمال')
def half(x, k, s):
    name, cl, brief, desc, ims = s
    return (A_(x, 120, 816, f'<p class="kick">الأعمال · {N(f"{k:02d}")}</p><h2 class="h2" style="margin-top:20px;font-size:56px">{esc(name)}</h2>'
               f'<p class="small" style="margin-top:8px;font-weight:700;color:var(--ink2)">{L(cl)}</p><p class="q" style="margin-top:20px;font-size:28px">{esc(brief)}</p>')
            + FP(work(ims[0]), x, 400, 400, 500, r=22, alt=name) + FP(work(ims[1]), x + 424, 400, 242, 242, r=20, alt=name) + FP(work(ims[2]), x + 424, 658, 242, 242, r=20, alt=name)
            + A_(x, 922, 816, f'<p class="small" style="font-size:20px">{esc(desc)}</p>'))
for i in (0, 2):
    page(half(120, 5 + i, SECT2[i]) + half(984, 6 + i, SECT2[i + 1]), 'الأعمال')

MOT = ['altopiano/fire', 'techhive/hook-a', 'niimee/week', 'jora/jora-0605', 'kheir-zaman/kz-2', 'dilava/croissant', 'altopiano/pasta', 'nana/nana-here']
mg = ''.join(P(os.path.join(SITE, 'media/work-motion', m + '.webp'), 1000 + (k % 4) * 204, 120 + (k // 4) * 372, 190, 338, r=18) for k, m in enumerate(MOT))
FILMS = [(os.path.join(SITE, 'media/showreel-ar.webp'), 'كل بريف. تمّت.', 'ثمانية بريفات، ثمانية قطاعات، أعمال حقيقية لعملائنا.'),
         (os.path.join(SITE, 'media/services-ar.webp'), 'خدماتنا، بالحركة', 'خدماتنا العشر في فيلم قصير، على أعمال حقيقية.')]
fl = ''.join(P(p, 120 + k * 420, 612, 396, 222, r=18) + A_(120 + k * 420, 852, 396, f'<div class="h3" style="font-size:28px">{esc(t)}</div><p class="small" style="margin-top:2px">{esc(d)}</p>') for k, (p, t, d) in enumerate(FILMS))
page(A_(120, 120, 820, '<p class="kick">أعمال بالحركة</p><h2 class="h2" style="margin-top:24px">صُنعت لتُشاهَد.</h2>'
        '<p class="body" style="margin-top:20px;max-width:760px">أفلام وإعلانات وريلز وموشن لعملائنا، تُصوَّر وتُمنتَج للمنصات التي تُعرض عليها.</p>'
        '<div style="display:flex;gap:64px;margin-top:30px;align-items:flex-end"><div><div class="num" style="font-size:96px">81</div><div class="small">فيديو لعملائنا</div></div>'
        '<div><div class="num" style="font-size:96px">10</div><div class="small">عملاء</div></div>'
        f'<a href="{esc(MOTION_URL)}" style="display:flex;gap:16px;align-items:center;text-decoration:none">{qr(MOTION_URL, 110)}<span class="small" style="font-size:19px;max-width:170px">امسح الرمز لمشاهدتها كلها</span></a></div>')
     + mg + fl, 'الأعمال')

fol = f"{INF_T['followers'] // 1_000_000} مليون+"
tim = next(c for c in INF if c['slug'] == 'tim-hortons'); bb = next(c for c in INF if c['slug'] == 'burger-boutique')
st = [(N(f"{INF_T['creators']:,}+"), 'صانع محتوى شاركوا في الحملات'), (N(str(INF_T['campaigns'])), 'حملة'),
      (esc(fol), f"إجمالي متابعي صنّاع المحتوى، في {INF_T['followerCampaigns']} حملات بأرقام مؤكدة"),
      (N(f"{tim['creators']:,}"), f"صانع محتوى في يومين: {tim['name']['ar']}، {tim['goal']['ar']}"),
      (N(f"{bb['creators']:,}+"), f"صانع محتوى في حملة واحدة: {bb['name']['ar']}")]
feat = [c for c in INF if c.get('featured')][:4]
stills = ''.join(P(os.path.join(SITE, 'media/influencers', c['clip'] + '.webp'), 1000 + k * 204, 300, 190, 338, r=18, alt=c['name']['ar'])
                 + A_(1000 + k * 204, 656, 190, f'<div class="h3" style="font-size:28px">{N(format(c['creators'], ',') + ('+' if c.get('plus') else ''))}</div><div class="small" style="font-size:19px">{esc(c["name"]["ar"])}</div>') for k, c in enumerate(feat))
stats = ''.join(f'<div style="padding:16px 0;border-top:2px solid var(--ln);display:flex;gap:28px;align-items:baseline"><div class="num{" pu" if i == 0 else ""}" style="font-size:{76 if i == 0 else 52}px;min-width:{300 if i == 0 else 230}px">{v}</div>'
                f'<div class="body" style="font-size:23px">{esc(k)}</div></div>' for i, (v, k) in enumerate(st))
page(A_(120, 120, 800, '<p class="kick">التسويق عبر المؤثرين وصنّاع المحتوى</p><h2 class="h2" style="margin-top:24px">آلاف الأصوات.<br>رسالة واحدة.</h2>')
     + A_(120, 410, 800, stats) + stills
     + A_(1000, 770, 800, '<p class="body" style="font-size:23px">حملات صنّاع محتوى تُبنى حول لحظة تجارية واحدة (فرع جديد، أو إطلاق، أو إعادة إطلاق، أو هوية جديدة)، من أول قائمة مرشحين حتى التقرير النهائي.</p>'), 'الأعمال')

# ===== chapter 04 · results (cases verbatim from the website's approved Arabic, with their notes) =====
ks, fb, el = CASES['ks-furniture'], CASES['fashion-beauty-scale'], CASES['electronics-q4']
a = lambda o: o['ar']
opener(3, [(asset('stk_cs_unbox'), '50% 50%'), (work('ks_ks_1'), '50% 50%'), (asset('stk_cs_shop'), '50% 50%')])

tiles = [(ks['kpis'][0]['value'], a(ks['kpis'][0]['label']), a(ks['client']) + ' · اليوم الوطني السعودي', True),
         (fb['kpis'][0]['value'], a(fb['kpis'][0]['label']), 'تجارة إلكترونية للأزياء والتجميل · مصر', False),
         (el['kpis'][0]['value'], a(el['kpis'][0]['label']) + ' · منسوبة من Meta', 'تجارة إلكترونية للإلكترونيات · ذروة الربع الرابع · مصر', False)]
tl = ''.join(f'<div class="card" style="flex:{1.5 if acc else 1};height:430px;display:flex;flex-direction:column;justify-content:space-between{";background:var(--gr);color:#F5F3FA" if acc else ""}">'
             f'<div class="small" style="{"color:#B9B6C4" if acc else ""}">{esc(c)}</div><div><div class="num" style="white-space:nowrap;font-size:{124 if acc else 110}px;{"color:#A88BFF" if acc else ""}">{N(v)}</div>'
             f'<div class="body" style="margin-top:18px;{"color:#E4E1EA" if acc else ""}">{esc(l)}</div></div></div>' for v, l, c, acc in tiles)
page(A_(120, 96, 1680, '<p class="kick">النتائج</p><h2 class="h2" style="margin-top:24px">العمل، بالأرقام.</h2>')
     + A_(120, 300, 1680, f'<div style="display:flex;gap:24px">{tl}</div>')
     + A_(120, 780, 1680, f'<p class="body" style="font-size:22px;max-width:1560px">{esc(TRACK)} العائد على الإنفاق الإعلاني (ROAS) هو الإيراد مقسوماً على الإنفاق، وليس ربحاً. كل رقم وفترته وطريقة قياسه في صفحات الحالات التالية.</p>'), 'النتائج')

page(A_(120, 120, 880, f'<p class="kick">دراسة حالة · {esc(a(ks["sector"]))} · {esc(a(ks["market"]))}</p><h2 class="h1" style="margin-top:28px">{esc(a(ks["client"]))}</h2>'
        f'<p class="lead" style="margin-top:22px">{esc(a(ks["headline"]))}</p><p class="q" style="margin-top:40px">{esc(a(ks["objective"]))}</p><p class="small" style="margin-top:8px">البريف · {esc(a(ks["period"]))}</p>'
        f'<p class="kick nd" style="margin-top:40px">التحدي</p><p class="body" style="margin-top:6px;font-size:23px">{esc(a(ks["challenge"]))}</p>')
     + P(work('ks_ks_1'), 1060, 120, 360, 360, r=22, rot=-3) + P(work('ks_ks_2'), 1440, 200, 360, 360, r=22, rot=3) + P(work('ks_ks_3'), 1240, 520, 360, 360, r=22, rot=-1), 'النتائج')

bar = ks['bar']
sar = lambda v: f'{v / 1e6:.2f} مليون ريال' if v >= 1e6 else f'{v / 1e3:.0f} ألف ريال'
def bars(b, fmt):
    rows = [(a(b['spendLabel']), b['spend'], False), (a(b['resultLabel']), b['result'], True)]
    return ''.join(f'<div style="margin-top:{0 if i == 0 else 28}px"><div style="display:flex;justify-content:space-between" class="body"><span>{esc(l)}</span><b style="color:var(--ink)">{esc(fmt(v))}</b></div>'
                   f'<div style="height:24px;border-radius:12px;background:#E6E3EE;margin-top:12px"><div style="height:100%;width:{max(2, v / b["result"] * 100):.1f}%;border-radius:12px;background:{"var(--pu)" if acc else "#8F8C9C"}"></div></div></div>'
                   for i, (l, v, acc) in enumerate(rows))
kp = ''.join(f'<div class="card" style="flex:1;padding:28px 28px"><div class="num" style="font-size:66px;white-space:nowrap">{N(k["value"])}</div><div class="body" style="margin-top:10px;font-size:22px">{esc(a(k["label"]))}</div></div>' for k in ks['kpis'][1:])
page(A_(120, 96, 1680, f'<p class="kick">دراسة حالة · {esc(a(ks["client"]))} · النتيجة</p>')
     + A_(120, 170, 940, f'<div class="num pu" style="font-size:190px;white-space:nowrap">{N(ks["kpis"][0]["value"])}</div><p class="lead" style="margin-top:22px">{esc(a(ks["kpis"][0]["label"]))}</p>')
     + A_(1080, 190, 720, f'<p class="kick nd">ما فعلناه</p><p class="body" style="margin-top:8px;font-size:23px">{esc(a(ks["strategy"]))}</p>')
     + A_(120, 580, 820, bars(bar, sar)) + A_(1020, 580, 780, f'<div style="display:flex;gap:20px">{kp}</div>')
     + A_(120, 850, 1680, f'<p class="small" style="font-size:19px">طريقة القياس: {esc(a(ks["evidence"]["measured"]))} {esc(a(ks["note"]))}</p><p class="small" style="margin-top:6px;font-size:19px">{esc(TRACK)}</p>'), 'النتائج')

def case_page(c, pic):
    kp = ''.join(f'<div class="card" style="padding:24px 24px"><div class="num{" pu" if k.get("accent") else ""}" style="font-size:{66 if k.get("accent") else 54}px;white-space:nowrap">{N(k["value"])}</div>'
                 f'<div class="small" style="margin-top:8px;font-size:19px;color:var(--body)">{esc(a(k["label"]))}</div></div>' for k in c['kpis'])
    page(P(asset(pic), 1280, 96, 520, 830, r=26, alt='صورة أرشيفية للتوضيح') + A_(1280, 942, 520, '<p class="cap">الصور: صور أرشيفية للتوضيح.</p>')
         + A_(120, 96, 1100, f'<p class="kick">دراسة حالة · {esc(a(c["sector"]))} · {esc(a(c["market"]))}</p><h2 class="h2" style="margin-top:22px;font-size:52px">{esc(a(c["headline"]))}</h2>'
              f'<p class="small" style="margin-top:14px">{esc(a(c["client"]))} · {esc(a(c["period"]))}</p>'
              f'<p class="body" style="margin-top:24px;font-size:23px"><b style="color:var(--ink)">التحدي.</b> {esc(a(c["challenge"]))}</p>'
              f'<p class="body" style="margin-top:12px;font-size:23px"><b style="color:var(--ink)">ما فعلناه.</b> {esc(a(c["strategy"]))}</p>')
         + A_(120, 650, 1100, f'<div style="display:grid;grid-template-columns:repeat({len(c["kpis"])},1fr);gap:16px">{kp}</div>')
         + A_(120, 850, 1100, f'<p class="small" style="font-size:19px">طريقة القياس: {esc(a(c["evidence"]["measured"]))} {esc(a(c["note"]))}</p><p class="small" style="margin-top:6px;font-size:19px">{esc(TRACK)}</p>'), 'النتائج')
case_page(fb, 'stk_cs_unbox'); case_page(el, 'stk_cs_shop')

# ===== chapter 05 · who trusts us =====
opener(4, [(work('tech_gig_1'), '50% 50%'), (work('travel_exodus_1'), '50% 50%'), (work('beauty_beauty_2'), '50% 30%')])

cells = ''.join(f'<div style="height:104px;border-radius:16px;background:#fff;display:flex;align-items:center;justify-content:center;padding:18px 20px;box-shadow:0 10px 26px -18px rgba(9,9,13,.25)">{logo(l["slug"], 104, 56)}</div>' for l in LOGOS)
page(A_(120, 96, 1680, f'<p class="kick">عملاء وثقوا بفريق قول تم</p><h2 class="h2" style="margin-top:24px">{N(str(len(LOGOS)))} علامة في أكثر من 20 قطاعاً.</h2>')
     + A_(120, 286, 1680, f'<div style="display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:12px">{cells}</div>'), 'من وثق بنا')

qmap = {l['en'].lower(): l['slug'] for l in LOGOS}
def qlogo(w):
    s = qmap.get(w.lower()) or qmap.get(w.lower().replace(' jewelry', '').replace(' equipment', ''))
    return logo(s, 200, 52) if s else f'<span class="body lat" style="font-weight:700;color:var(--ink)">{esc(w)}</span>'
qs = ''.join(f'<div class="card" style="display:flex;flex-direction:column;justify-content:space-between;padding:36px 38px"><p class="lead" style="font-size:25px;line-height:1.6"><span class="pu" style="font-weight:900">«</span>{esc(q)}<span class="pu" style="font-weight:900">»</span></p>'
             f'<div style="margin-top:22px;height:52px;display:flex;align-items:center">{qlogo(w)}</div></div>' for q, w in QUOTES)
page(A_(120, 96, 1680, '<p class="kick">بكلمات عملائنا</p>') + A_(120, 170, 1680, f'<div style="display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:380px;gap:24px">{qs}</div>'), 'من وثق بنا')

# ===== the founding team =====
OPN['@START@'] = f'{len(pages) + 1:02d}'
LETTER = ['أسّسنا قول تم عام 2021، بعد سنوات داخل هذه الصناعة رأينا فيها الفجوة نفسها تتكرر: بين ما يحتاجه العميل وما تقدّمه له وكالته، يوسّعها بطء الرد وتسويق بلا هدف واضح.',
          'فبنينا فريقاً من 30 شخصاً حول عادة واحدة: نتفق على الرقم أولاً، ثم نحاسب عليه كل شيء: الاستراتيجية والإبداع والإعلانات والتقارير.',
          'حين تخبرنا بالهدف، نتحمّل مسؤولية الوصول إليه. هذا ما تعنيه «تم» لنا.']
page(A_(120, 96, 1680, '<p class="kick">كلمة من الفريق المؤسس</p>')
     + A_(120, 180, 1200, ''.join(f'<p class="{"h2" if i == 0 else "lead"}" style="margin-top:{0 if i == 0 else 28}px;{"font-size:50px;line-height:1.5;font-weight:700" if i == 0 else ""}">{esc(t)}</p>' for i, t in enumerate(LETTER))
          + '<p class="h3" style="margin-top:50px">الفريق المؤسس، قول تم</p>')
     + A_(1500, 300, 300, SYM(300)), 'ابدأ مشروعك', blade=True)

CHECK = ['هدفك في جملة واحدة', 'الرقم الذي تريد تحريكه: المبيعات أو العملاء المحتملون أو الإيرادات', 'سوقك ومن تبيع لهم', 'جدولك الزمني، وأي موسم يهمّك',
         'نطاق الميزانية، إن وُجد', 'روابط متجرك وموقعك وحساباتك على منصات التواصل', 'ما نجح سابقاً وما لم ينجح']
nx = ''.join(f'<div class="card" style="flex:1;padding:32px 32px"><div class="num outline" style="font-size:60px;-webkit-text-stroke:2px var(--ink)">{i + 1:02d}</div><div class="h3" style="margin-top:16px">{esc(a_)}</div>'
             f'<p class="body" style="margin-top:8px;font-size:22px">{esc(b)}</p></div>' for i, (a_, b) in enumerate(NEXT))
ck = ''.join(f'<div style="display:flex;gap:16px;align-items:baseline;padding:11px 0;border-top:2px solid var(--ln)"><span style="width:14px;height:14px;border:2.5px solid var(--pu);border-radius:4px;flex:none;transform:translateY(2px)"></span><span class="body" style="font-size:22px">{esc(c)}</span></div>' for c in CHECK)
page(A_(120, 96, 1000, '<p class="kick">ابدأ مشروعك</p><h2 class="h1" style="margin-top:24px;font-size:88px">أخبرنا بالهدف.<br><span class="pu">ونحن نتولّى الباقي.</span></h2>')
     + A_(120, 440, 1000, f'<div style="display:flex;gap:20px">{nx}</div>')
     + A_(120, 826, 1000, f'<a href="{esc(WA_URL)}" style="display:flex;gap:28px;align-items:center;text-decoration:none">{qr(WA_URL, 164)}<span><span class="h3" style="display:block">راسلنا على واتساب</span>'
          '<span class="body" style="display:block;margin-top:4px;font-size:22px">امسح الرمز أو اضغط هنا. الرسالة جاهزة للإرسال.</span></span></a>')
     + A_(1200, 96, 600, f'<div class="card" style="padding:36px 38px"><p class="h3" style="font-size:30px">ما نحتاجه منك في البريف</p><div style="margin-top:18px">{ck}</div></div>'), 'ابدأ مشروعك')

# ===== close (Tamm's visual: English placement, text already on the right) =====
MIRROR = False
page(P(os.path.join(VIS, 'close_light.png'), 0, 0, 1920, 1080, r=0, sh=False, alt='تم، شخصية قول تم') + A_(1000, 110, 820, SYM(84))
     + A_(1000, 290, 820, '<p class="kick">لنتحدث</p><h2 class="disp" style="margin-top:30px;font-size:124px">قل لنا الهدف.<br><span class="pu">والباقي علينا.</span></h2>')
     + A_(1000, 740, 820, f'<div style="display:flex;gap:36px;align-items:center"><a href="{esc(SITE_URL)}">{qr(SITE_URL, 150)}</a><div style="width:2px;height:130px;background:var(--ln)"></div>'
          f'<div class="lead" style="display:flex;flex-direction:column;gap:10px;font-size:30px"><a href="mailto:info@saytamm.com" class="lat" style="text-decoration:none">info@saytamm.com</a>'
          f'<a href="{esc(SITE_URL)}" class="lat" style="text-decoration:none">saytamm.com</a><a href="{esc(WA_URL)}" style="text-decoration:none;color:var(--pu)">واتساب</a></div></div>'))
MIRROR = True

# ---------- type: Cairo (Arabic ranges only, so Latin and digits fall through to Satoshi) ----------
AR_RANGE = 'U+0600-06FF,U+0750-077F,U+0870-088E,U+0890-0891,U+0897-08E1,U+08E3-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC'
def face(wt, css_wt):
    b = open(os.path.join(SITE, f'fonts/cairo/cairo-arabic-{wt}.woff2'), 'rb').read()
    return (f"@font-face{{font-family:'Cairo';font-style:normal;font-weight:{css_wt};font-display:block;size-adjust:92%;"
            f"src:url(data:font/woff2;base64,{base64.b64encode(b).decode()}) format('woff2');unicode-range:{AR_RANGE}}}")
FACES = ''.join(face(w, c) for w, c in ((400, '400'), (500, '500'), (600, '600'), (700, '700'), (800, '800 900')))
AR_CSS = """
:root{--f:'Cairo','Satoshi',ui-sans-serif,system-ui,sans-serif;--lat:'Satoshi','Cairo',ui-sans-serif,system-ui,sans-serif}
html,body{font-family:var(--f)}
.kick{letter-spacing:0;text-transform:none;font-size:22px}
.disp{letter-spacing:0;line-height:1.18;font-weight:800}
.h1{letter-spacing:0;line-height:1.22;font-weight:800}
.h2{letter-spacing:0;line-height:1.3;font-weight:800}
.h3{letter-spacing:0;line-height:1.4}
.lead{letter-spacing:0;line-height:1.6}
.body{line-height:1.7}
.small{line-height:1.6}
.q{letter-spacing:0;line-height:1.5}
.q::before{content:"«"} .q::after{content:"»"}
.num{font-family:var(--lat);direction:rtl}
.lat{font-family:var(--lat)}
.pf{direction:rtl} .pf .sec{text-align:left;margin-right:0;margin-left:36px}
"""

CSS = open(os.path.join(HERE, 'profile_v8.css'), encoding='utf-8').read()
body = ''.join(pages)
for k, v in OPN.items(): body = body.replace(k, v)
doc = f'''<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=1920">
<title>قول تم · الملف التعريفي 2026</title><link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap">
<style>{FACES}{CSS}{AR_CSS}</style></head><body><main class="deck">{body}</main></body></html>'''
open(OUT, 'w', encoding='utf-8').write(doc)
print('wrote', OUT, len(pages), 'pages', round(len(doc) / 1e6, 1), 'MB', MODE)
