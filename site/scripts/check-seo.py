#!/usr/bin/env python3
"""SEO / structured-data check over a production build (no network).
Usage (from site/): PUBLIC_STAGE=production npx astro build --outDir /tmp/prod && python3 scripts/check-seo.py /tmp/prod
Checks every page: title/description/h1, canonical = og:url = own URL, hreflang en/ar/x-default reciprocal and pointing to
built pages, html lang/dir, og:image file exists, every JSON-LD block parses and has the fields search engines need,
internal URLs in JSON-LD and breadcrumbs resolve, and the sitemap lists exactly the indexable pages.
Exit code 1 when anything fails."""
import sys, os, re, json, html
from urllib.parse import urlparse

D = sys.argv[1] if len(sys.argv) > 1 else 'dist'
HOST = 'www.saytamm.com'
errs, warns = [], []
def err(p, m): errs.append(f'{p}: {m}')

pages = {}
for dp, _, fs in os.walk(D):
    for f in fs:
        if f == 'index.html':
            rel = '/' + os.path.relpath(dp, D).replace(os.sep, '/') + '/'
            pages[rel.replace('/./', '/')] = open(os.path.join(dp, f), encoding='utf-8').read()

def path_of(u):
    p = urlparse(u)
    return p.path if p.netloc == HOST else None

def exists(path):
    if path in pages: return True
    return os.path.isfile(os.path.join(D, path.lstrip('/')))

def attr(t, pat):
    return [html.unescape(x) for x in re.findall(pat, t)]

indexable = set()
alts = {}
REQ = {
    'Article': ['headline', 'description', 'datePublished', 'dateModified', 'author', 'publisher', 'image', 'mainEntityOfPage', 'inLanguage'],
    'FAQPage': ['mainEntity'], 'BreadcrumbList': ['itemListElement'], 'Organization': ['name', 'url', 'logo'],
    'WebSite': ['name', 'url'], 'Service': ['name', 'provider'],
}
for p, t in sorted(pages.items()):
    if p == '/': continue  # root language entry
    noindex = 'name="robots" content="noindex' in t
    lang = p.split('/')[1]
    m = re.search(r'<html lang="([^"]+)" dir="([^"]+)"', t)
    if not m or m.group(1) != lang or m.group(2) != ('rtl' if lang == 'ar' else 'ltr'): err(p, f'html lang/dir {m.groups() if m else None}')
    if len(re.findall(r'<title>', t)) != 1: err(p, 'title count')
    if len(re.findall(r'<h1[\s>]', t)) != 1: err(p, f'h1 count {len(re.findall(r"<h1[\s>]", t))}')
    # heading lines must keep a space between them, or search results read "aboutthe project" (2026-12-31)
    for h in re.findall(r'<h[1-3][\s>].*?</h[1-3]>', t, re.S):
        if re.search(r'[^\s>](</[a-z]+>)*(<br\s*/?>|<span class="line")(<[^>]+>)*[^\s<]', h): err(p, 'glued heading: ' + re.sub('<[^>]+>', '', h)[:60])
    d = attr(t, r'<meta name="description" content="([^"]*)"')
    if len(d) != 1 or not d[0].strip(): err(p, 'description missing')
    elif len(d[0]) > 160: err(p, f'description {len(d[0])} chars')
    for im in attr(t, r'<meta property="og:image" content="([^"]*)"'):
        ip = path_of(im)
        if not ip or not exists(ip): err(p, f'og:image missing file {im}')
    if noindex: continue
    indexable.add(p)
    can = attr(t, r'<link rel="canonical" href="([^"]*)"')
    ogu = attr(t, r'<meta property="og:url" content="([^"]*)"')
    if len(can) != 1 or path_of(can[0]) != p: err(p, f'canonical {can}')
    if ogu != can: err(p, f'og:url {ogu} != canonical')
    h = dict(re.findall(r'<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"', t))
    if set(h) != {'en', 'ar', 'x-default'}: err(p, f'hreflang set {sorted(h)}')
    else:
        if path_of(h[lang]) != p: err(p, 'hreflang self mismatch')
        if h['x-default'] != h['ar']: err(p, 'x-default != ar')  # Arabic is the default since 2026-12-22
        for l in ('en', 'ar'):
            if not exists(path_of(h[l]) or '#'): err(p, f'hreflang {l} target missing {h[l]}')
        alts[p] = {l: path_of(h[l]) for l in ('en', 'ar')}
    # JSON-LD
    for raw in re.findall(r'<script type="application/ld\+json"[^>]*>(.*?)</script>', t, re.S):
        try: data = json.loads(raw)
        except Exception as e: err(p, f'JSON-LD parse: {e}'); continue
        for node in (data if isinstance(data, list) else data.get('@graph', [data])):
            ty = node.get('@type'); tys = ty if isinstance(ty, list) else [ty]
            if not ty: err(p, 'JSON-LD node without @type'); continue
            for tt in tys:
                for k in REQ.get(tt, []):
                    # case studies carry no publication date in the source data, so none is invented (dates are optional for Google)
                    if not node.get(k) and not (k.startswith('date') and '/work/' in p): err(p, f'{tt} missing {k}')
            if 'FAQPage' in tys:
                for q in node.get('mainEntity', []):
                    if not q.get('name') or not q.get('acceptedAnswer', {}).get('text'): err(p, 'FAQ item incomplete')
            if 'BreadcrumbList' in tys:
                items = node.get('itemListElement', [])
                if [i.get('position') for i in items] != list(range(1, len(items) + 1)): err(p, 'breadcrumb positions')
                for i in items:
                    ip = path_of(i.get('item', ''))
                    if not ip or not exists(ip): err(p, f'breadcrumb item missing {i.get("item")}')
            if 'Article' in tys and path_of(node.get('mainEntityOfPage', '')) != p: err(p, 'Article mainEntityOfPage != page')
        for u in re.findall(r'https://www\.saytamm\.com(/[^"#?\s]*)', raw):
            if not exists(u): err(p, f'JSON-LD URL missing {u}')

# hreflang reciprocity
for p, a in alts.items():
    for l, q in a.items():
        if q in alts and alts[q].get(p.split('/')[1]) != p: err(p, f'hreflang not reciprocal with {q}')

# sitemap
sm = open(os.path.join(D, 'sitemap.xml'), encoding='utf-8').read() if os.path.exists(os.path.join(D, 'sitemap.xml')) else ''
locs = {path_of(u) for u in re.findall(r'<loc>([^<]+)</loc>', sm)}
for p in sorted(indexable - locs): err(p, 'indexable page missing from sitemap')
for p in sorted(locs - indexable): err(p or '?', 'sitemap lists a page that is not indexable or not built')

print(f'{len(pages)} pages, {len(indexable)} indexable, {len(locs)} in sitemap')
for e in errs: print('FAIL', e)
print('OK' if not errs else f'{len(errs)} problems')
sys.exit(1 if errs else 0)
