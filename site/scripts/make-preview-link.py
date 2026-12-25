#!/usr/bin/env python3
"""Turn dist-artifact/ into a self-contained bundle for a claude.ai preview link (preview-link/).

Why a separate bundle:
- The preview host only allows fonts from Google Fonts. IBM Plex Sans Arabic (the site's Arabic face) is on Google
  Fonts; Satoshi is not, and its licence (ITF FFL) does not allow uploading it to a third-party
  platform, so the preview uses a labelled Google Fonts stand-in. The real site keeps Satoshi.
- Pages are served from a sub-path, so every root-absolute URL is rewritten to a relative one.
- The entry page is wrapped by the host, so it ships without <!doctype>/<html>/<head>/<body>.
"""
import os, re, shutil, sys

SRC = 'dist-artifact'
OUT = 'preview-link'
STANDIN = 'Figtree'
FONTS_LINK = ('<link rel="preconnect" href="https://fonts.googleapis.com">'
              '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
              '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700'
              f'&family={STANDIN.replace(" ", "+")}:wght@400;500;700&display=swap">')
OVERRIDE = ('<style>:root:root{color-scheme:dark;--font-en:"Satoshi","%s",ui-sans-serif,system-ui,sans-serif;'
            '--font-ar:"IBM Plex Sans Arabic","%s",ui-sans-serif,system-ui,sans-serif}</style>') % (STANDIN, STANDIN)
NOTE = {'en': ' · Typeface shown is a preview stand-in for Satoshi · the individual guides and the client films are on the live site only', 'ar': ' · الخط الإنجليزي هنا بديل مؤقت لخط Satoshi · الأدلة التفصيلية وأفلام العملاء على الموقع الحقيقي فقط'}

if not os.path.isdir(SRC):
    sys.exit(f'{SRC}/ missing — run with PUBLIC_DEPLOY_TARGET=artifact first')
shutil.rmtree(OUT, ignore_errors=True)
os.makedirs(OUT)

PAGES = sorted(os.path.relpath(os.path.join(r, 'index.html'), SRC).replace(os.sep, '/')
               for lang in ('en', 'ar') for r, _, fs in os.walk(f'{SRC}/{lang}') if 'index.html' in fs)
# The preview host holds at most 511 files per version. The full site is about 760 (220 pages, 540 media files),
# so the preview leaves out the individual Insights guides (the Insights index stays; the glossary joined them on 2026-12-22) and the
# films on Work in motion (their posters stay). Both are on the real site.
SKIP_PAGE = re.compile(r'^(en|ar)/insights/(?!index\.html$)')   # the glossary joined the guides (file limit, 2026-12-22)
SKIP_ASSET = re.compile(r'^media/work-motion/.*\.mp4$')
PAGES = [p for p in PAGES if not SKIP_PAGE.match(p)]
ATTR = re.compile(r'(href|src|poster|data-poster|data-src|data-src-m)="(/[^"]*)"')
ASSET_DIRS = ('media/', 'clients/', 'visuals/', 'brand/', 'work/', 'v1/', 'team/')
USED = set()

def rel(target: str, depth: int) -> str:
    """Root-absolute URL → relative to a page `depth` folders deep; folders → index.html."""
    path, sep, frag = target.partition('#')
    path = path.lstrip('/')
    if path == '' or path.endswith('/'):
        path += 'index.html'
    return ('../' * depth) + path + (sep + frag if sep else '')

def rewrite(html: str, depth: int, lang: str) -> str:
    def note(u):
        u = u.split('#')[0].split('?')[0].lstrip('/')
        if u.startswith(ASSET_DIRS) and not SKIP_ASSET.match(u): USED.add(u)
    def attr(m):
        note(m.group(2)); return f'{m.group(1)}="{rel(m.group(2), depth)}"'
    def srcset(m):
        parts = []
        items = [x for x in m.group(1).split(',') if x.strip()]
        if len(items) > 1: items = [x for x in items if not re.search(r'(-s|-1200)\.webp$', x.strip().split(' ')[0])] or items   # file limit: drop the small phone/1200 px sizes
        for part in items:
            bits = part.strip().split(' ', 1)
            if bits[0].startswith('/'): note(bits[0]); bits[0] = rel(bits[0], depth)
            parts.append(' '.join(bits))
        return f'srcset="{", ".join(parts)}"'
    html = re.sub(r'\sdata-src-m="[^"]*"', '', html)
    html = re.sub(r'\sdata-poster-s="[^"]*"', '', html)  # same limit: phones get the regular poster (the real site keeps the small ones)   # file limit: phones play the same video file as desktop in the preview (the real site keeps the lighter -m files)
    html = ATTR.sub(attr, html)
    html = re.sub(r'srcset="([^"]*)"', srcset, html)
    html = html.replace('_astro/', 'assets/')
    html = re.sub(r'<link rel="preload"[^>]*satoshi[^>]*>', '', html)          # no Satoshi in the bundle
    html = re.sub(r'<link[^>]*fonts/(cairo|plex-arabic)[^>]*>', '', html)      # Arabic font (IBM Plex Sans Arabic) comes from Google Fonts here
    html = re.sub(r'@font-face\{[^}]*\}', '', html)                          # inline faces too: fonts come from Google Fonts here
    html = re.sub(r'<link rel="icon"[^>]*>', '', html)                         # host provides the tab icon
    html = html.replace('</title>', '</title>' + FONTS_LINK + OVERRIDE, 1)
    html = re.sub(r'(<div class="preview-bar"[^>]*>.*?)(</div>)', lambda m: m.group(1) + NOTE[lang] + m.group(2), html, count=1, flags=re.S)
    return html

# CSS: drop every @font-face (Satoshi, Cairo); fonts come from Google Fonts instead.
os.makedirs(f'{OUT}/assets')  # the host reserves names starting with '_'
for f in os.listdir(f'{SRC}/_astro'):
    if f.endswith('.css'):
        css = open(f'{SRC}/_astro/{f}', encoding='utf-8').read()
        css = re.sub(r'@font-face\{[^}]*\}', '', css)
        open(f'{OUT}/assets/{f}', 'w', encoding='utf-8').write(css)
    elif f.endswith('.js'):
        shutil.copy(f'{SRC}/_astro/{f}', f'{OUT}/assets/{f}')


for page in PAGES:
    depth = page.count('/')
    lang = page.split('/')[0]
    html = rewrite(open(f'{SRC}/{page}', encoding='utf-8').read(), depth, lang)
    os.makedirs(os.path.dirname(f'{OUT}/{page}'), exist_ok=True)
    open(f'{OUT}/{page}', 'w', encoding='utf-8').write(html)

# Entry page = English home at depth 0, without the document wrapper (the host adds it).
# entry = the Arabic home (Arabic is the default language, D-049). The host strips <html>, so dir/lang are set by a first script.
entry = rewrite(open(f'{SRC}/ar/index.html', encoding='utf-8').read(), 0, 'ar')
entry = re.sub(r'<title>[^<]*</title>', '<title>SayTamm Website</title>', entry, count=1)
entry = re.sub(r'<!doctype html>', '', entry, flags=re.I)
entry = re.sub(r'</?html[^>]*>|</?head>|</?body[^>]*>', '', entry)
entry = re.sub(r'<meta charset="[^"]*"\s*/?>|<meta name="viewport"[^>]*>', '', entry)
entry = '<script>document.documentElement.lang="ar";document.documentElement.dir="rtl"</script>' + entry
open(f'{OUT}/index.html', 'w', encoding='utf-8').write(entry)

for u in sorted(USED):   # only the media the included pages use
    if os.path.isfile(f'{SRC}/{u}'):
        os.makedirs(os.path.dirname(f'{OUT}/{u}'), exist_ok=True); shutil.copy(f'{SRC}/{u}', f'{OUT}/{u}')
        if u.endswith('.svg'):   # the preview host refuses SVG files that carry a DOCTYPE
            svg = open(f'{OUT}/{u}', encoding='utf-8').read()
            open(f'{OUT}/{u}', 'w', encoding='utf-8').write(re.sub(r'<!DOCTYPE[^>]*>', '', svg))
files = sorted(os.path.relpath(os.path.join(r, f), OUT) for r, _, fs in os.walk(OUT) for f in fs)
if len(files) > 511: sys.exit(f'{len(files)} files: over the preview host limit of 511')
print(f'[preview-link] {len(files)} files in {OUT}/')
for f in files: print('  ', f)
