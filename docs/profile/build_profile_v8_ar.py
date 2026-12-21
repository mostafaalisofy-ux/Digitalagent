#!/usr/bin/env python3
"""SayTamm company profile v8, first Arabic edition (2026-12-21): the approved «Light Editorial» profile (D-048), right to left, in Cairo.

Same 32 pages, pictures, figures and client names as build_profile_v8.py. Coordinates are v8's: P(), FP() and A_() mirror them, so the two
files read side by side. Three things are never mirrored: the pictures, the logo, and the blade's 45° diagonal. The cover and hello art
has Tamm on the right, so their Arabic text stays in the open space beside him.
Arabic copy: the site's approved Arabic where it exists (services_ar.json, cases_ar.json, i18n/v1.ts, i18n/influencers.ts); the rest is
new here and waits for the owner's review (docs/profile/ARABIC_V8_REVIEW.md). Western digits, «» quotes, figures isolated left to right.

Pictures come from handover/profile; without it, run prep_v8_from_pdf.py first (site quality).
PROFILE_MODE=print, send or web, as in v8. Usage (repo root): PROFILE_MODE=web python3 docs/profile/build_profile_v8_ar.py <out.html>"""
import base64, html, io, json, os, re, subprocess, sys
from PIL import Image
import segno
Image.MAX_IMAGE_PIXELS = None

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); HERE = os.path.dirname(os.path.abspath(__file__))
V5 = os.path.join(ROOT, 'handover/profile/v5'); A = os.path.join(ROOT, 'handover/profile/assets'); SITE = os.path.join(ROOT, 'site/public')
VIS = os.path.join(ROOT, 'handover/profile/v6/visuals'); V8 = os.path.join(ROOT, 'handover/profile/v8'); os.makedirs(os.path.join(V8, 'logos_ink'), exist_ok=True)
OUT = sys.argv[1]; MODE = os.environ.get('PROFILE_MODE', 'print')
DENS, Q = {'print': (2.0, 90), 'send': (1.15, 80), 'web': (0.85, 66)}[MODE]
load = lambda *p: json.loads(open(os.path.join(*p), encoding='utf-8').read().replace(' لا على ', ' لا\u00a0على '))   # «لا» stays with its word

_W = r"[$+]?[A-Za-z0-9](?:[A-Za-z0-9.,:/&’'–-]*[A-Za-z0-9])?[×%+]*"   # one Latin word or figure
LTR = re.compile(rf'{_W}(?: → {_W}|(?: & | )(?=[A-Za-z]){_W})*')   # a run goes on over an arrow or into a Latin word, never from one date into the next
def esc(s):
    """escape, and isolate every Latin or numeric run so Arabic punctuation around it never reorders"""
    return ''.join(f'<bdi dir="ltr">{html.escape(m)}</bdi>' if i % 2 else html.escape(m) for i, m in enumerate(re.split(f'({LTR.pattern})', s)))
alt_ = html.escape

# ---------- content ----------
FACTS = [('2021', 'سنة التأسيس'), ('30', 'شخصاً في الفريق'), ('20+', 'قطاعاً في سجل الفريق'), ('5', 'أسواق: السعودية، الإمارات، الكويت، عُمان، مصر')]
WHY = 'عملنا داخل هذه الصناعة بما يكفي لنرى الفجوة نفسها تتكرر: بين ما يحتاجه العميل فعلاً وما تقدّمه له وكالته، يوسّعها بطء الرد وتسويق لا يرتبط بهدف واضح. فأسّسنا قول تم لنسدّها.'
MV = [('رسالتنا', 'أن نسدّ الفجوة بين ما يحتاجه العمل وما يقدّمه له التسويق: تواصل سريع ومباشر، وعمل يُبنى حول رقم تجاري واحد.'),
      ('رؤيتنا', 'أن تصبح «تم» هي المعيار الذي تنتظره العلامات في المنطقة من تسويقها: كل طلب يُجاب بسرعة، وكل حملة تُقاس بما تحققه.')]
VALUES = [('الوضوح', 'خطط واضحة، وتقارير واضحة، ورسالة واحدة في كل قطعة.'), ('المسؤولية', 'نتحمّل النتيجة التي اتفقنا عليها، لا المهمة وحدها.'),
          ('السرعة', 'دورات قصيرة من الفكرة إلى الاختبار إلى القرار.'), ('الدقة', 'نقرأ الأرقام كما هي: ROAS نسبة، والعميل المحتمل ليس عملية بيع.'),
          ('الأثر', 'نحكم على العمل بما يحرّكه في نشاطك.')]
JIMG = ['stk_brief', 'stk_prep', 'stk_idea', 'stk_production', 'stk_content', 'stk_media', 'stk_seo', 'stk_reporting']
J = [('البريف', 'الهدف في جملة واحدة، والأسئلة التي تقف خلفه.'), ('التحضير', 'السوق والمنافسون، والجمهور، والتموضع، والخطة.'),
     ('الفكرة', 'فكرة واحدة قوية بما يكفي لتحمل الحملة كلها.'), ('الإنتاج', 'تصوير وتنفيذ مصمَّمان للمنصة التي سيُعرضان عليها.'),
     ('المحتوى', 'لغة لكل منصة، بالعربية والإنجليزية.'), ('الإعلانات', 'نختبر المداخل، وننقل الميزانية إلى ما يحقق النتيجة.'),
     ('تحسين البحث', 'يجدك من يبحث عنك بالفعل.'), ('التقارير', 'تقارير تنتهي بالقرار التالي.')]
QUOTES = [('ساعدتنا قول تم على بناء حضور رقمي حقيقي من الصفر. وخلال أشهر قليلة أصبحت علامتنا حاضرة على كل المنصات، وبدأت تصلنا استفسارات جادة.', 'DC BLOCK'),
          ('من الهوية إلى حملات الأداء، أدارت قول تم كل شيء بدقة. وتجاوزت النتائج توقعاتنا في الوصول والمبيعات معاً.', 'Musalli Jewelry'),
          ('منحت قول تم تسويقنا اتجاهاً واضحاً ونفّذته بدقة. لمسنا حضوراً أقوى للعلامة، واستهدافاً أفضل للجمهور، وتدفقاً مستمراً لعملاء محتملين بجودة عالية.', 'Alqimma Equipment'),
          ('ساعدنا العمل مع قول تم على تطوير حضورنا الرقمي وجذب عملاء محتملين مؤهلين باستمرار. الفريق مبادر ومبدع، ويفهم احتياجات العمل فعلاً.', 'BITUMAT'),
          ('ارتقت قول تم بتموضع علامتنا، وقدّمت محتوى عالي الجودة يعكس هويتنا تماماً.', 'ALTOPIANO'),
          ('فريق محترف وتنفيذ قوي. أصبحت حملاتنا أكثر تنظيماً، وبدأنا نرى عائداً على الاستثمار يمكن قياسه خلال وقت قصير.', 'K.S Furniture')]
NEXT = [('شاركنا البريف', 'هدفك وسوقك وجدولك الزمني، بكلماتك.'), ('استلم مقترحنا', 'كيف سنتعامل معه، وما الذي سنقيسه، وما نحتاجه منك.'),
        ('نتفق على الرقم', 'رقم تجاري واحد تخضع له الخطة والعمل وكل تقرير.')]
SVC = load(HERE, 'services_ar.json'); CASES = {c['slug']: c for c in load(HERE, 'cases_ar.json')}; INF = load(HERE, 'influencers_en.json')
SEL = {x['slug']: x for x in load(V5, 'work/selection.json')}
_logos = load(V5, 'logos/logos.json'); LOGOS = [l for l in _logos if l.get('wall', True)]
AGENCY = 'وكالة تسويق رقمي وأداء، تحوّل الأفكار إلى تأثير.'
TRACK = 'مشاريع قادها أعضاء من فريق قول تم، ومنها أعمال نُفّذت في وكالات أخرى.'
UTM = 'utm_source=profile&utm_medium=pdf&utm_campaign=profile_2026_ar'
SITE_URL = f'https://www.saytamm.com/ar/?{UTM}'; MOTION_URL = f'https://www.saytamm.com/ar/work-in-motion/?{UTM}'
from urllib.parse import quote
WA_URL = 'https://wa.me/201069690040?text=' + quote('شاهدت ملف قول تم وأريد بدء مشروع')   # short: every Arabic letter is six characters in the QR code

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
def mx(x, w): return 1920 - x - w   # v8's x, mirrored
def P(path, x, y, w, h, r=22, pos='center', sh=True, rot=0, alt=''):
    st = f'left:{mx(x, w)}px;top:{y}px;width:{w}px;height:{h}px;border-radius:{r}px;' + (f'transform:rotate({-rot}deg);' if rot else '')
    return f'<div class="ph{" sh" if sh else ""}" style="{st}"><img src="{enc(path, w, h)}" style="object-position:{pos}" alt="{alt_(alt)}"></div>'
_ar = {}
def ar(path):
    if path not in _ar: im = Image.open(path); _ar[path] = im.width / im.height
    return _ar[path]
def FP(path, x, y, w, h, r=22, alt=''):
    """a frame for client work, never cropped: cover when the aspects match within 10%, otherwise the whole piece on a white mat"""
    if abs(ar(path) / (w / h) - 1) <= 0.10: return P(path, x, y, w, h, r=r, alt=alt)
    a = ar(path); iw, ih = (w, w / a) if a > w / h else (h * a, h)
    return (f'<div class="ph sh" style="left:{mx(x, w)}px;top:{y}px;width:{w}px;height:{h}px;border-radius:{r}px;background:#fff">'
            f'<img src="{enc(path, round(iw), round(ih))}" style="object-fit:contain;padding:14px" alt="{alt_(alt)}"></div>')
def A_(x, y, w, inner, keep=False):
    return f'<div class="bx" style="position:absolute;left:{x if keep else mx(x, w)}px;top:{y}px;width:{w}px">{inner}</div>'
def ink_logo(slug):
    dst = os.path.join(V8, 'logos_ink', slug + '.png')
    if not os.path.exists(dst):
        im = Image.open(os.path.join(V5, 'logos', slug + '.png')).convert('RGBA')
        out = Image.new('RGBA', im.size, (9, 9, 13, 0)); out.putalpha(im.getchannel('A')); out.save(dst)
    return dst
def logo(slug, w, h): return f'<img src="{enc(ink_logo(slug), w, h)}" style="max-width:{w}px;max-height:{h}px;display:block" alt="">'
def qr(url, size, error='m'):
    q = segno.make(url, error=error, boost_error=False); b = io.BytesIO(); q.save(b, kind='svg', scale=10, border=3, dark='#09090D', light='#FFFFFF', xmldecl=False, svgns=True)
    svg = b.getvalue().decode(); w0 = re.search(r'width="(\d+)"', svg).group(1)
    svg = re.sub(r'width="\d+" height="\d+"', f'width="{size}" height="{size}" viewBox="0 0 {w0} {w0}"', svg, count=1)
    return f'<span class="qr sh" style="width:{size}px;height:{size}px;flex:none">{svg}</span>'
def SYM(h):
    s = re.sub(r'<title>.*?</title>', '', open(os.path.join(ROOT, 'brand/production/logo/SayTamm_Symbol_Signature_Black-Purple.svg'), encoding='utf-8').read())
    return s.replace('width="600" height="721"', f'class="sym" height="{h}" width="{round(h * 600 / 721)}" role="img" aria-label="قول تم"')

pages = []
def page(inner, label=None, blade=False):
    n = len(pages) + 1
    foot = '' if label is None else f'<footer class="pf"><span>قول تم · الملف التعريفي {esc("2026")}</span><span class="sec">{esc(label)}</span><span>{n:02d}</span></footer>'
    pages.append(f'<section class="pg">{inner}{"<div class=blade></div>" if blade else ""}{foot}</section>')

CH = [('01', 'من نحن', 'الوكالة، والفجوة التي تأسّسنا لنسدّها، وما نلتزم به.'),
      ('02', 'ماذا نقدّم', 'أربعة تخصصات وعشر خدمات، يديرها فريق واحد نحو رقم واحد.'),
      ('03', 'أعمالنا', 'أعمال حقيقية لعملاء حقيقيين، في ثمانية قطاعات، بالعربية والإنجليزية.'),
      ('04', 'النتائج', 'ما الذي حرّكه العمل، وكيف قيس كل رقم.'),
      ('05', 'من يثق بنا', 'العلامات التي تقف خلف هذه الأعمال، بكلماتها.')]
OPN = {}
def opener(i, imgs):
    n, t, d = CH[i]; OPN[f'@CH{i}@'] = f'{len(pages) + 1:02d}'
    cards = ''
    for (x, y, h, rot), (src, pos) in zip([(1040, 140, 470, -5), (1330, 290, 440, 4), (1150, 560, 380, -2)], imgs):
        w = min(round(h * ar(src)), 1800 - x); cards += P(src, x, y, w, h, r=24, pos=pos, rot=rot)
    page(A_(120, 110, 900, f'<p class="kick">الفصل {esc(n)}</p>') + A_(108, 170, 900, f'<div class="num outline" style="font-size:400px">{n}</div>')
         + A_(120, 640, 860, f'<h2 class="h1">{esc(t)}.</h2><p class="lead" style="margin-top:30px;max-width:780px">{esc(d)}</p>') + cards, blade=True)

# ===== 1 · cover =====
page(P(os.path.join(VIS, 'cover_light.png'), 0, 0, 1920, 1080, r=0, sh=False, alt='تم، شخصية قول تم') + A_(136, 110, 650, SYM(92), keep=True)
     + A_(136, 300, 650, f'<p class="kick">الملف التعريفي · {esc("2026")}</p><h1 class="disp" style="margin-top:26px">قول.<br><span class="pu">تم.</span></h1>'
          f'<p class="lead" style="margin-top:36px">{esc(AGENCY)}</p>', keep=True))
# ===== 2 · hello =====
page(P(os.path.join(VIS, 'hello_light.png'), 0, 0, 1920, 1080, r=0, sh=False, alt='تم، شخصية قول تم')
     + A_(150, 150, 760, '<p class="kick">أهلاً بك</p><h2 class="h1" style="margin-top:24px">نحن قول تم.</h2>'
          '<p class="lead" style="margin-top:28px">نجمع الاستراتيجية والإبداع والإعلانات والتقنية في منظومة واحدة هدفها النمو.</p>'
          '<p class="body" style="margin-top:24px">أخبرنا بالهدف، ونتفق معك على الرقم الذي يثبت تحقيقه، ثم نقيس به كل خطة وكل عمل وكل تقرير. وهذا معنى «تم» عندنا: قيلت، وتمّت.</p>', keep=True))
# ===== 3 · contents =====
ROW = 'display:grid;grid-template-columns:150px 1fr 640px 80px;align-items:center;padding:15px 0;border-top:2px solid var(--ln)'
rows = ''.join(f'<div style="{ROW}"><span class="num outline" style="font-size:60px;-webkit-text-stroke:2px var(--ink)">{n}</span><span class="h2" style="font-size:50px">{esc(t)}</span>'
               f'<span class="body" style="font-size:23px">{esc(d)}</span><span class="small" style="text-align:left">{p}</span></div>' for (n, t, d), p in zip(CH, ('@CH0@', '@CH1@', '@CH2@', '@CH3@', '@CH4@')))
page(A_(120, 96, 1680, '<p class="kick">المحتويات</p><h2 class="h1" style="margin-top:14px">في هذا الملف.</h2>')
     + A_(120, 320, 1680, rows + f'<div style="{ROW};border-bottom:2px solid var(--ln)"><span class="num" style="font-size:60px;color:var(--pu)">←</span><span class="h2" style="font-size:50px">ابدأ مشروعك</span>'
          '<span class="body" style="font-size:23px">كلمة من الفريق المؤسس، وما الخطوة التالية.</span><span class="small" style="text-align:left">@START@</span></div>'))

# ===== chapter 01 =====
opener(0, [(asset('stk_brief'), '50% 50%'), (asset('stk_idea'), '50% 50%'), (asset('stk_production'), '50% 50%')])
facts = ''.join(f'<div style="flex:1;padding-top:30px;border-top:2px solid {"var(--pu)" if i == 0 else "var(--ln)"}"><div class="num{" pu" if i == 0 else ""}" style="font-size:140px">{esc(v)}</div>'
                f'<div class="body" style="margin-top:20px;max-width:330px">{esc(k)}</div></div>' for i, (v, k) in enumerate(FACTS))
page(A_(120, 96, 1680, f'<p class="kick">نظرة سريعة</p><h2 class="h1" style="margin-top:26px;max-width:1500px">{esc(AGENCY)}</h2>')
     + A_(120, 560, 1680, f'<div style="display:flex;gap:56px">{facts}</div>')
     + A_(120, 950, 1680, f'<p class="small">{esc("الأسواق هي حيث نفّذ الفريق أعماله، وليست مواقع مكاتب. تأسست قول تم عام 2021، ويضم الفريق 30 شخصاً.")}</p>'), 'من نحن')
mv = ''.join(f'<div class="card" style="flex:1;padding:36px 44px"><p class="kick nd" style="color:var(--pu)">{esc(a)}</p><p class="lead" style="margin-top:12px;font-size:28px">{esc(b)}</p></div>' for a, b in MV)
page(A_(120, 96, 1680, '<p class="kick">لماذا بدأنا</p>') + A_(120, 160, 1560, f'<p class="h2" style="font-size:58px;line-height:1.5;font-weight:700">{esc(WHY)}</p>')
     + A_(120, 690, 1680, f'<div style="display:flex;gap:32px">{mv}</div>'), 'من نحن')
vals = ''.join(f'<div class="card" style="flex:1;padding:36px 32px;height:400px"><span class="num outline" style="font-size:68px;-webkit-text-stroke:2px var(--ink);display:block;height:130px">{i + 1:02d}</span>'
               f'<div class="h3" style="font-size:38px">{esc(a)}</div><p class="body" style="margin-top:12px;font-size:23px">{esc(b)}</p></div>' for i, (a, b) in enumerate(VALUES))
page(A_(120, 96, 1680, '<p class="kick">ما نلتزم به</p><h2 class="h1" style="margin-top:26px">التسويق يجب أن يدفع<br>العمل إلى الأمام.</h2>')
     + A_(120, 520, 1680, f'<div style="display:flex;gap:24px">{vals}</div>'), 'من نحن')

# ===== chapter 02 =====
opener(1, [(work('tech_tech_1'), '50% 50%'), (work('food_altopiano_3'), '50% 50%'), (work('industry_dc_2'), '50% 50%')])
dcols = ''
for i, (d, im) in enumerate(zip(SVC, ('tamm_strategy', 'tamm_creative', 'tamm_media', 'tamm_digital'))):
    x = 120 + i * 426
    dcols += P(asset(im), x, 250, 402, 222, r=20, alt='تم، ' + d['name'])
    dcols += A_(x, 490, 402, f'<span class="small" style="color:var(--pu);font-weight:700">0{i + 1}</span><h3 class="h3" style="margin-top:2px;font-size:31px">{esc(d["name"])}</h3>'
                f'<p class="body" style="margin-top:8px;font-size:21px;line-height:1.6">{esc(d["value"])}</p>'
                + ''.join(f'<div style="margin-top:8px;padding-top:8px;border-top:2px solid var(--ln);font-size:20px;line-height:1.4;font-weight:700;color:var(--ink2)">{esc(s["name"])}</div>' for s in d['s']))
page(A_(120, 96, 1680, '<p class="kick">أربعة تخصصات</p><h2 class="h2" style="margin-top:8px;font-size:60px">فريق واحد. رقم واحد. أربع طرق لتحريكه.</h2>') + dcols, 'ماذا نقدّم')
cells = ''.join(f'<div style="padding:12px 0;border-top:2px solid var(--ln)"><div class="small" style="font-size:18px;color:var(--pu);font-weight:700">{esc(d["name"])}</div>'
                f'<div class="h3" style="margin-top:2px;font-size:29px">{esc(s["name"])}</div><p class="body" style="margin-top:2px;font-size:21px;line-height:1.55">{esc(s["summary"])}</p></div>' for d in SVC for s in d['s'])
page(A_(120, 96, 1680, '<p class="kick">عشر خدمات</p><h2 class="h2" style="margin-top:14px">عشر خدمات. <span class="pu">هدف واحد.</span></h2>')
     + A_(120, 260, 1680, f'<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:72px">{cells}</div>'), 'ماذا نقدّم')
steps = ''
for i, (a, b) in enumerate(J):
    x = 120 + i % 4 * 426; y = 260 + i // 4 * 375
    steps += P(asset(JIMG[i]), x, y, 402, 210, r=20)
    steps += A_(x, y + 224, 402, f'<div class="h3" style="font-size:30px"><span class="pu">{i + 1:02d}</span>&nbsp;&nbsp;{esc(a)}</div><p class="body" style="margin-top:4px;font-size:22px;line-height:1.55">{esc(b)}</p>')
page(A_(120, 96, 1680, '<p class="kick">كيف نعمل</p><h2 class="h2" style="margin-top:8px;font-size:60px">من البريف إلى القرار التالي.</h2>') + steps, 'ماذا نقدّم')

# ===== chapter 03 =====
opener(2, [(work('automotive_chery_1'), '50% 40%'), (work('food_altopiano_2'), '50% 30%'), (work('fashion_niimee_1'), '50% 30%')])
SECT = [
    ('السيارات', 'Chery Saudi', 'نريد أن ترى العائلات نفسها في السيارة.', 'منشورات لطرازات الدفع الرباعي والسيدان، يقوم كلٌّ منها على سطر عربي واحد قصير، في شوارع السعودية وبيوتها.',
     ['automotive_chery_4', 'automotive_chery_1', 'automotive_chery_5']),
    ('الإلكترونيات الاستهلاكية', 'Xiaomi · Redmi · POCO', 'أطلقوه لرمضان، بلغة عملائنا.', 'منشورات إطلاق للهواتف والأجهزة اللوحية والأجهزة القابلة للارتداء، كُتبت لجمهور عربي، ويدور كلٌّ منها حول ميزة واحدة.',
     ['electronics_xiaomi_1', 'electronics_xiaomi_3', 'electronics_xiaomi_4']),
    ('الأجهزة المنزلية', 'Zahid Electra', 'اجعلوا عبارة “صُنع في السعودية” توحي بالفخامة.', 'ثلاجات وغسالات في مشاهد من التراث السعودي والبيوت الحديثة، والفخر المحلي في قلب كل رسالة.',
     ['appliances_zahid_2', 'appliances_zahid_1', 'appliances_zahid_4']),
    ('المطاعم والضيافة', 'Altopiano · JORA · METRO', 'املأوا الطاولات، لا الحسابات فقط.', 'صور وتصاميم لمطعم إيطالي، وهوية وتغليف لمفهوم برجر، ومنشورات منتجات لشركة أغذية.',
     ['food_altopiano_1', 'food_jora_2', 'food_metro_1'])]
SECT2 = [
    ('الأزياء والتجميل', 'niimee · Beauty Lab', 'إطلالة واحدة يتذكّرها الناس.', 'تصاميم حملة لعلامة أزياء، وتصاميم منتجات لخط عناية طبيعية.', ['fashion_niimee_2', 'beauty_beauty_1', 'beauty_beauty_2']),
    ('التقنية والخدمات', 'Tech Hive · GIG · Siyaq', 'اشرحوها في سطر يردّده الناس.', 'محتوى مصمَّم لكل منصة، لشركة تجميع أجهزة كمبيوتر وشركة تأمين ومنصة معرفية: منتج واحد أو وعد واحد في كل منشور.', ['tech_tech_1', 'tech_gig_1', 'tech_siyaq_1']),
    ('البناء والصناعة', 'Alqimma · DC BLOCK · BITUMAT', 'أظهروا المنتج بحجم الموقع.', 'مواد بناء ومعدات تُعرض حيث تُستخدم، مع ميزة تقنية واحدة في كل منشور.', ['industry_alqimma_1', 'industry_dc_1', 'industry_bitumat_1']),
    ('السفر', 'Exodus Travel', 'بيعوا الرحلة قبل السعر.', 'منشورات وجهات تبدأ بالمكان والإحساس، ثم العرض.', ['travel_exodus_1', 'travel_exodus_2', 'tech_gig_2'])]
for k, (name, cl, brief, desc, ims) in enumerate(SECT):
    hp = work(ims[0]); H = min(840, round(1052 / (ar(hp) + 0.5))); sd = (H - 28) // 2; hw = round(H * ar(hp))
    x0 = 1800 - (hw + 28 + sd); y0 = 120 + (840 - H) // 2
    page(A_(120, 120, 560, f'<p class="kick">أعمالنا · {esc(f"{k + 1:02d}")}</p><h2 class="h1" style="margin-top:24px;font-size:78px">{esc(name)}</h2>'
            f'<p class="small" style="margin-top:14px;font-weight:700;color:var(--ink2)">{esc(cl)}</p><p class="q" style="margin-top:46px">{esc(brief)}</p><p class="small" style="margin-top:8px">البريف</p>'
            f'<p class="body" style="margin-top:34px">{esc(desc)}</p>')
         + A_(120, 950, 560, '<p class="small" style="font-size:19px">صياغة البريفات توضيحية، والأعمال حقيقية.</p>')
         + FP(hp, x0, y0, hw, H, r=26, alt=name) + FP(work(ims[1]), x0 + hw + 28, y0, sd, sd, alt=name) + FP(work(ims[2]), x0 + hw + 28, y0 + sd + 28, sd, sd, alt=name), 'أعمالنا')
def half(x, k, s):
    name, cl, brief, desc, ims = s
    return (A_(x, 112, 816, f'<p class="kick">أعمالنا · {esc(f"{k:02d}")}</p><h2 class="h2" style="margin-top:12px;font-size:54px">{esc(name)}</h2>'
               f'<p class="small" style="margin-top:6px;font-weight:700;color:var(--ink2)">{esc(cl)}</p><p class="q" style="margin-top:16px;font-size:28px">{esc(brief)}</p>')
            + FP(work(ims[0]), x, 400, 400, 500, alt=name) + FP(work(ims[1]), x + 424, 400, 242, 242, r=20, alt=name) + FP(work(ims[2]), x + 424, 658, 242, 242, r=20, alt=name)
            + A_(x, 920, 780, f'<p class="small" style="font-size:20px;line-height:1.55">{esc(desc)}</p>'))
for i in (0, 2): page(half(120, 5 + i, SECT2[i]) + half(984, 6 + i, SECT2[i + 1]), 'أعمالنا')

MOT = ['altopiano/fire', 'techhive/hook-a', 'niimee/week', 'jora/jora-0605', 'kheir-zaman/kz-2', 'dilava/croissant', 'altopiano/pasta', 'nana/nana-here']
mg = ''.join(P(os.path.join(SITE, 'media/work-motion', m + '.webp'), 1000 + (k % 4) * 204, 120 + (k // 4) * 372, 190, 338, r=18) for k, m in enumerate(MOT))
FILM = os.path.join(A, 'film_what_we_do_ar.jpg')   # a clean title frame of the Arabic services film, as v8 does with the English one
if not os.path.exists(FILM): subprocess.run(['ffmpeg', '-v', 'error', '-ss', '4', '-i', os.path.join(SITE, 'media/services-ar.mp4'), '-frames:v', '1', '-q:v', '2', FILM], check=True)
FILMS = [(os.path.join(SITE, 'media/showreel-ar.webp'), 'كل بريف. تمّت.', 'ثمانية بريفات، وثمانية قطاعات، وأعمال حقيقية لعملائنا.'), (FILM, 'ماذا نفعل', 'الخدمات العشر، كلٌّ منها على عمل حقيقي.')]
fl = ''.join(P(p, 120 + k * 420, 612, 396, 222, r=18) + A_(120 + k * 420, 848, 396, f'<div class="h3" style="font-size:28px">{esc(t)}</div><p class="small" style="margin-top:2px;font-size:20px">{esc(d)}</p>') for k, (p, t, d) in enumerate(FILMS))
page(A_(120, 112, 820, '<p class="kick">أعمالنا بالفيديو</p><h2 class="h2" style="margin-top:14px">صُنعت لتُشاهَد.</h2>'
        '<p class="body" style="margin-top:12px;max-width:760px">أفلام وإعلانات وريلز وموشن لعملائنا، صُوّرت وقُطّعت للمنصات التي تُعرض عليها.</p>'
        '<div style="display:flex;gap:64px;margin-top:26px;align-items:flex-end"><div><div class="num" style="font-size:90px">81</div><div class="small">فيديو للعملاء</div></div>'
        '<div><div class="num" style="font-size:90px">10</div><div class="small">عملاء</div></div>'
        f'<a href="{alt_(MOTION_URL)}" style="display:flex;gap:16px;align-items:center;text-decoration:none">{qr(MOTION_URL, 110)}<span class="small" style="font-size:19px;max-width:170px">امسح الرمز لتشاهدها كلها</span></a></div>')
     + mg + fl, 'أعمالنا')

T = INF['t']
st = [(f"{T['creators']:,}+", 'صانع محتوى شاركوا'), (str(T['campaigns']), 'حملة'), (f"{T['followers'] / 1e6:.0f}M+", f"مجموع متابعي صنّاع المحتوى، في {T['followerCampaigns']} حملات أُكّدت أرقام متابعيها"),
      ('1,000', 'صانع محتوى في يومين: Tim Hortons، إعادة الإطلاق في الكويت'), ('3,000+', 'صانع محتوى في حملة واحدة: Burger Boutique')]
feat = [c for c in INF['cases'] if c.get('featured')][:4]
stills = ''.join(P(os.path.join(SITE, 'media/influencers', c['clip'] + '.webp'), 1000 + k * 204, 300, 190, 338, r=18, alt=c['name'])
                 + A_(1000 + k * 204, 652, 190, f'<div class="h3" style="font-size:28px">{esc(f"""{c["creators"]:,}{"+" if c.get("plus") else ""}""")}</div><div class="small" style="font-size:19px">{esc(c["name"])}</div>') for k, c in enumerate(feat))
stats = ''.join(f'<div style="padding:15px 0;border-top:2px solid var(--ln);display:flex;gap:28px;align-items:center"><div class="num{" pu" if i == 0 else ""}" style="font-size:{72 if i == 0 else 50}px;min-width:{300 if i == 0 else 210}px">{esc(v)}</div>'
                f'<div class="body" style="font-size:23px">{esc(k)}</div></div>' for i, (v, k) in enumerate(st))
page(A_(120, 112, 800, '<p class="kick">التسويق عبر المؤثرين وصنّاع المحتوى</p><h2 class="h2" style="margin-top:14px">آلاف الأصوات.<br>رسالة واحدة.</h2>')
     + A_(120, 410, 800, stats) + stills
     + A_(1000, 762, 800, '<p class="body" style="font-size:23px">حملات صنّاع محتوى تُبنى حول لحظة تجارية واحدة (فرع جديد، أو إطلاق، أو إعادة إطلاق، أو هوية جديدة)، من أول قائمة مرشحين حتى التقرير الأخير.</p>'), 'أعمالنا')

# ===== chapter 04 =====
ks, fb, el = CASES['ks-furniture'], CASES['fashion-beauty-scale'], CASES['electronics-q4']
opener(3, [(asset('stk_cs_unbox'), '50% 50%'), (work('ks_ks_1'), '50% 50%'), (asset('stk_cs_shop'), '50% 50%')])
tiles = [(ks['kpis'][0]['value'], ks['kpis'][0]['label'], ks['client'] + ' · اليوم الوطني السعودي', True),
         (fb['kpis'][0]['value'], fb['kpis'][0]['label'], 'تجارة إلكترونية للأزياء والتجميل · مصر', False),
         (el['kpis'][0]['value'], el['kpis'][0]['label'] + ' · منسوبة من Meta', 'تجارة إلكترونية للإلكترونيات · ذروة الربع الرابع\u00a0·\u00a0مصر', False)]
tl = ''.join(f'<div class="card" style="flex:{1.5 if acc else 1} 1 0;min-width:0;height:430px;display:flex;flex-direction:column;justify-content:space-between{";background:var(--gr);color:#F5F3FA" if acc else ""}">'
             f'<div class="small" style="{"color:#B9B6C4" if acc else ""}">{esc(c)}</div><div><div class="num" style="white-space:nowrap;font-size:{124 if acc else 100}px;{"color:#A88BFF" if acc else ""}">{esc(v)}</div>'
             f'<div class="body" style="margin-top:18px;{"color:#E4E1EA" if acc else ""}">{esc(l)}</div></div></div>' for v, l, c, acc in tiles)
page(A_(120, 96, 1680, '<p class="kick">النتائج</p><h2 class="h2" style="margin-top:14px">العمل، بالأرقام.</h2>') + A_(120, 300, 1680, f'<div style="display:flex;gap:24px">{tl}</div>')
     + A_(120, 780, 1680, f'<p class="body" style="font-size:22px;max-width:1500px">{esc(TRACK + " العائد على الإنفاق الإعلاني (ROAS) هو الإيراد مقسوماً على الإنفاق، وليس ربحاً. وتجد كل رقم وفترته وطريقة قياسه في صفحات الحالات التالية.")}</p>'), 'النتائج')
page(A_(120, 112, 860, f'<p class="kick">دراسة حالة · {esc(ks["sector"])} · {esc(ks["market"])}</p><h2 class="h1" style="margin-top:22px">{esc(ks["client"])}</h2>'
        f'<p class="lead" style="margin-top:20px">{esc(ks["headline"])}</p><p class="q" style="margin-top:36px">{esc(ks["objective"])}</p><p class="small" style="margin-top:8px">البريف · {esc(ks["period"])}</p>'
        f'<p class="kick nd" style="margin-top:36px">التحدي</p><p class="body" style="margin-top:6px;font-size:23px">{esc(ks["challenge"])}</p>')
     + P(work('ks_ks_1'), 1060, 120, 360, 360, rot=-3) + P(work('ks_ks_2'), 1440, 200, 360, 360, rot=3) + P(work('ks_ks_3'), 1240, 520, 360, 360, rot=-1), 'النتائج')
sar = lambda v: f'{v / 1e6:.2f} مليون ريال' if v >= 1e6 else f'{v / 1e3:.0f} ألف ريال'
b = ks['bar']
bars = ''.join(f'<div style="margin-top:{0 if i == 0 else 24}px"><div style="display:flex;justify-content:space-between" class="body"><span>{esc(l)}</span><b style="color:var(--ink)">{esc(sar(v))}</b></div>'
               f'<div style="height:24px;border-radius:12px;background:#E6E3EE;margin-top:8px"><div style="height:100%;width:{max(2, v / b["result"] * 100):.1f}%;border-radius:12px;background:{"var(--pu)" if i else "#8F8C9C"}"></div></div></div>'
               for i, (l, v) in enumerate([(b['spendLabel'], b['spend']), (b['resultLabel'], b['result'])]))
kp = ''.join(f'<div class="card" style="flex:1;padding:28px 28px"><div class="num" style="font-size:62px;white-space:nowrap">{esc(k["value"])}</div><div class="body" style="margin-top:10px;font-size:22px">{esc(k["label"])}</div></div>' for k in ks['kpis'][1:])
measured = lambda c, s: f'<p class="small" style="font-size:19px;line-height:1.6">كيف قيس الرقم: {esc(c["measured"])} {esc(c["note"])}</p><p class="small" style="margin-top:{s}px;font-size:19px">{esc(TRACK)}</p>'
page(A_(120, 96, 1680, f'<p class="kick">دراسة حالة · {esc("K.S Furniture")} · النتيجة</p>')
     + A_(120, 190, 940, f'<div class="num pu" style="font-size:176px;white-space:nowrap">{esc(ks["kpis"][0]["value"])}</div><p class="lead" style="margin-top:22px">{esc(ks["kpis"][0]["label"])}</p>')
     + A_(1080, 180, 720, f'<p class="kick nd">ما الذي فعلناه</p><p class="body" style="margin-top:8px;font-size:23px">{esc(ks["strategy"])}</p>')
     + A_(120, 560, 820, bars) + A_(1020, 560, 780, f'<div style="display:flex;gap:20px">{kp}</div>') + A_(120, 840, 1680, measured(ks, 6)), 'النتائج')
def case_page(c, pic):
    kp = ''.join(f'<div class="card" style="padding:24px 24px"><div class="num{" pu" if k.get("accent") else ""}" style="font-size:{62 if k.get("accent") else 50}px;white-space:nowrap">{esc(k["value"])}</div>'
                 f'<div class="small" style="margin-top:8px;font-size:19px;color:var(--body)">{esc(k["label"])}</div></div>' for k in c['kpis'])
    page(P(asset(pic), 1280, 96, 520, 830, r=26, alt='صورة أرشيفية للتوضيح') + A_(1280, 938, 520, '<p class="cap">الصور: صور أرشيفية للتوضيح.</p>')
         + A_(120, 96, 1080, f'<p class="kick">دراسة حالة · {esc(c["sector"])} · {esc(c["market"])}</p><h2 class="h2" style="margin-top:16px;font-size:50px;line-height:1.35">{esc(c["headline"])}</h2>'
              f'<p class="small" style="margin-top:12px">{esc(c["client"])} · {esc(c["period"])}</p>'
              f'<p class="body" style="margin-top:22px;font-size:23px"><b style="color:var(--ink)">التحدي.</b> {esc(c["challenge"])}</p>'
              f'<p class="body" style="margin-top:12px;font-size:23px"><b style="color:var(--ink)">ما الذي فعلناه.</b> {esc(c["strategy"])}</p>')
         + A_(120, 640, 1080, f'<div style="display:grid;grid-template-columns:repeat({len(c["kpis"])},1fr);gap:16px">{kp}</div>') + A_(120, 850, 1080, measured(c, 4)), 'النتائج')
case_page(fb, 'stk_cs_unbox'); case_page(el, 'stk_cs_shop')

# ===== chapter 05 =====
opener(4, [(work('tech_gig_1'), '50% 50%'), (work('travel_exodus_1'), '50% 50%'), (work('beauty_beauty_2'), '50% 30%')])
cells = ''.join(f'<div style="height:104px;border-radius:16px;background:#fff;display:flex;align-items:center;justify-content:center;padding:18px 20px;box-shadow:0 10px 26px -18px rgba(9,9,13,.25)">{logo(l["slug"], 104, 56)}</div>' for l in LOGOS)
page(A_(120, 96, 1680, f'<p class="kick">عملاء وثقوا بفريق قول تم</p><h2 class="h2" style="margin-top:14px">{esc(f"{len(LOGOS)} علامة تجارية في أكثر من 20 قطاعاً.")}</h2>')
     + A_(120, 286, 1680, f'<div style="display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:12px">{cells}</div>'), 'من يثق بنا')
qmap = {l['en'].lower(): l['slug'] for l in _logos}
def qlogo(w):
    s = qmap.get(w.lower()) or qmap.get(w.lower().replace(' jewelry', '').replace(' equipment', ''))
    return logo(s, 200, 52) if s else f'<span class="body" style="font-weight:700;color:var(--ink)">{esc(w)}</span>'
qs = ''.join(f'<div class="card" style="display:flex;flex-direction:column;justify-content:space-between;padding:32px 38px"><p class="lead" style="font-size:25px;line-height:1.65"><span class="pu" style="font-weight:800">«</span>{esc(q)}<span class="pu" style="font-weight:800">»</span></p>'
             f'<div style="margin-top:20px;height:52px;display:flex;align-items:center">{qlogo(w)}</div></div>' for q, w in QUOTES)
page(A_(120, 96, 1680, '<p class="kick">بكلمات عملائنا</p>') + A_(120, 160, 1680, f'<div style="display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:370px;gap:24px">{qs}</div>')
     + A_(120, 946, 1680, '<p class="small" style="font-size:19px">الشهادات مترجمة عن نصها الإنجليزي.</p>'), 'من يثق بنا')

# ===== the founding team, start, close =====
OPN['@START@'] = f'{len(pages) + 1:02d}'
LETTER = ['بدأنا قول تم عام 2021، بعد سنوات داخل هذه الصناعة رأينا فيها الفجوة نفسها تتكرر: بين ما يحتاجه العميل وما تقدّمه له وكالته، يوسّعها بطء الرد وتسويق بلا هدف واضح.',
          'فبنينا فريقاً من 30 شخصاً حول عادة واحدة: نتفق على الرقم أولاً، ثم نقيس به كل شيء: الاستراتيجية، والإبداع، والإعلانات، والتقارير.',
          'حين تخبرنا بالهدف، نتحمّل مسؤولية الوصول إليه. هذا ما تعنيه لنا كلمة «تم».']
page(A_(120, 96, 1680, '<p class="kick">كلمة من الفريق المؤسس</p>')
     + A_(120, 180, 1180, ''.join(f'<p class="{"h2" if i == 0 else "lead"}" style="margin-top:{0 if i == 0 else 28}px;{"font-size:50px;line-height:1.5;font-weight:700" if i == 0 else ""}">{esc(t)}</p>' for i, t in enumerate(LETTER))
          + '<p class="h3" style="margin-top:48px">الفريق المؤسس، قول تم</p>') + A_(1500, 300, 300, SYM(300)), 'ابدأ مشروعك', blade=True)
CHECK = ['هدفك في جملة واحدة', 'الرقم الذي تريد تحريكه: مبيعات أو عملاء محتملون أو إيرادات', 'سوقك، ولمن تبيع', 'جدولك الزمني، وأي موسم يهمّك',
         'نطاق الميزانية، إن وُجد', 'روابط متجرك وموقعك وحساباتك على منصات التواصل', 'ما الذي نجح من قبل، وما الذي لم ينجح']
nx = ''.join(f'<div class="card" style="flex:1;padding:28px 30px"><div class="num outline" style="font-size:56px;-webkit-text-stroke:2px var(--ink)">{i + 1:02d}</div><div class="h3" style="margin-top:14px;font-size:32px">{esc(a)}</div>'
             f'<p class="body" style="margin-top:6px;font-size:22px">{esc(b)}</p></div>' for i, (a, b) in enumerate(NEXT))
ck = ''.join(f'<div style="display:flex;gap:16px;align-items:baseline;padding:11px 0;border-top:2px solid var(--ln)"><span style="width:14px;height:14px;border:2.5px solid var(--pu);border-radius:4px;flex:none"></span><span class="body" style="font-size:22px;line-height:1.55">{esc(c)}</span></div>' for c in CHECK)
page(A_(120, 96, 1000, '<p class="kick">ابدأ مشروعك</p><h2 class="h1" style="margin-top:18px;font-size:92px">أخبرنا بالهدف.<br><span class="pu">والباقي علينا.</span></h2>')
     + A_(120, 430, 1000, f'<div style="display:flex;gap:20px">{nx}</div>')
     + A_(120, 812, 1000, f'<a href="{alt_(WA_URL)}" style="display:flex;gap:28px;align-items:center;text-decoration:none">{qr(WA_URL, 176, 'l')}<span><span class="h3" style="display:block">راسلنا على واتساب</span>'
          '<span class="body" style="display:block;margin-top:4px;font-size:22px">امسح الرمز، أو اضغط هنا. الرسالة جاهزة للإرسال.</span></span></a>')
     + A_(1200, 96, 600, f'<div class="card" style="padding:34px 38px"><p class="h3" style="font-size:30px">ماذا ترسل لنا في البريف</p><div style="margin-top:16px">{ck}</div></div>'), 'ابدأ مشروعك')
page(P(os.path.join(VIS, 'close_light.png'), 0, 0, 1920, 1080, r=0, sh=False, alt='تم، شخصية قول تم') + A_(980, 110, 820, SYM(84), keep=True)
     + A_(980, 270, 820, '<p class="kick">لنتحدث</p><h2 class="disp" style="margin-top:20px;font-size:128px">قولها أنت.<br><span class="pu">ونتمّها نحن.</span></h2>', keep=True)
     + A_(980, 750, 820, f'<div style="display:flex;gap:36px;align-items:center"><a href="{alt_(SITE_URL)}">{qr(SITE_URL, 150)}</a><div style="width:2px;height:130px;background:var(--ln)"></div>'
          f'<div class="lead" style="display:flex;flex-direction:column;gap:6px;font-size:30px"><a href="mailto:info@saytamm.com" style="text-decoration:none"><bdi dir="ltr">info@saytamm.com</bdi></a>'
          f'<a href="{alt_(SITE_URL)}" style="text-decoration:none"><bdi dir="ltr">saytamm.com</bdi></a><a href="{alt_(WA_URL)}" style="text-decoration:none;color:var(--pu)">واتساب</a></div></div>', keep=True))

def face(sub, wt, rng):
    d = base64.b64encode(open(os.path.join(SITE, f'fonts/cairo/cairo-{sub}-{wt}.woff2'), 'rb').read()).decode()
    return f"@font-face{{font-family:'Cairo';font-weight:{wt};font-display:block;src:url(data:font/woff2;base64,{d}) format('woff2');unicode-range:{rng}}}"
FONTS = ''.join(face('latin', w, 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+FEFF,U+FFFD')
                + face('arabic', w, 'U+0600-06FF,U+0750-077F,U+08A0-08FF,U+200C-200E,U+FB50-FDFF,U+FE70-FEFC') for w in (400, 500, 600, 700, 800))
CSS = ''.join(open(os.path.join(HERE, f), encoding='utf-8').read() for f in ('profile_v8.css', 'profile_v8_ar.css'))
body = ''.join(pages)
for k, v in OPN.items(): body = body.replace(k, v)
doc = f'''<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=1920">
<title>قول تم · الملف التعريفي 2026</title><style>{FONTS}{CSS}</style></head><body><main class="deck">{body}</main></body></html>'''
assert len(pages) == 32, len(pages)
open(OUT, 'w', encoding='utf-8').write(doc)
print('wrote', OUT, len(pages), 'pages', round(len(doc) / 1e6, 1), 'MB', MODE)
