#!/usr/bin/env python3
"""Rebuild the v8 picture set on a machine without handover/ (it is not in git).

Reads the approved v8 PDF in site/public/media and writes its pictures where the v8 builders expect them: client work and logos under
handover/profile/v5, stock and Tamm art under handover/profile/assets, key visuals under handover/profile/v6/visuals. When the site
holds a larger copy of the same picture, that copy is used. A file that already exists is never replaced, so the originals always win.
The PDF is the site edition (0.85x), so what this script restores suits a review or site PDF; the print PDF needs the originals.
Usage (repo root): python3 docs/profile/prep_v8_from_pdf.py"""
import glob, io, json, os
import pymupdf
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); H = os.path.join(ROOT, 'handover/profile'); SITE = os.path.join(ROOT, 'site/public')
W, A, V, L = (os.path.join(H, d) for d in ('v5/work', 'assets', 'v6/visuals', 'v5/logos'))
for d in (W, A, V, L): os.makedirs(d, exist_ok=True)

# pictures of each page in the order build_profile_v8.py draws them
w = lambda *n: [('work', x) for x in n]; a = lambda *n: [('asset', x) for x in n]; v = lambda n: [('visual', n)]
PAGES = {
    1: v('cover_light'), 2: v('hello_light'), 32: v('close_light'),
    4: a('stk_brief', 'stk_idea', 'stk_production'), 8: w('tech_tech_1', 'food_altopiano_3', 'industry_dc_2'),
    9: a('tamm_strategy', 'tamm_creative', 'tamm_media', 'tamm_digital'),
    11: a('stk_brief', 'stk_prep', 'stk_idea', 'stk_production', 'stk_content', 'stk_media', 'stk_seo', 'stk_reporting'),
    12: w('automotive_chery_1', 'food_altopiano_2', 'fashion_niimee_1'),
    13: w('automotive_chery_4', 'automotive_chery_1', 'automotive_chery_5'), 14: w('electronics_xiaomi_1', 'electronics_xiaomi_3', 'electronics_xiaomi_4'),
    15: w('appliances_zahid_2', 'appliances_zahid_1', 'appliances_zahid_4'), 16: w('food_altopiano_1', 'food_jora_2', 'food_metro_1'),
    17: w('fashion_niimee_2', 'beauty_beauty_1', 'beauty_beauty_2', 'tech_tech_1', 'tech_gig_1', 'tech_siyaq_1'),
    18: w('industry_alqimma_1', 'industry_dc_1', 'industry_bitumat_1', 'travel_exodus_1', 'travel_exodus_2', 'tech_gig_2'),
    21: a('stk_cs_unbox') + w('ks_ks_1') + a('stk_cs_shop'), 23: w('ks_ks_1', 'ks_ks_2', 'ks_ks_3'), 25: a('stk_cs_unbox'), 26: a('stk_cs_shop'),
    27: w('tech_gig_1', 'travel_exodus_1', 'beauty_beauty_2'),
}
# larger copies the site already has (docs/profile/README.md, "Pictures")
BIGGER = {**{n: f'v1/{n}.webp' for n in ('stk_brief', 'stk_prep', 'stk_idea', 'stk_production', 'stk_content', 'stk_media', 'stk_seo', 'stk_reporting', 'stk_cs_unbox', 'stk_cs_shop')},
          **{f'tamm_{n}': f'visuals/services-{n}.webp' for n in ('strategy', 'creative', 'media', 'digital')}}

doc = pymupdf.open(os.path.join(SITE, 'media/SayTamm-Company-Profile.pdf')); assert doc.page_count == 32
def pictures(n):
    out = []
    for i in doc[n - 1].get_images(full=True):
        d = doc.extract_image(i[0]); im = Image.open(io.BytesIO(d['image']))
        if i[1]:
            m = doc.extract_image(i[1]); im = im.convert('RGB'); im.putalpha(Image.open(io.BytesIO(m['image'])).convert('L').resize(im.size))
        out.append((im, d))
    return out
best = {}
for n, names in PAGES.items():
    # soft shadows are pictures in the PDF too: greyscale with a mask, or a mask only
    pics = [p for p in pictures(n) if p[0].mode in ('RGB', 'CMYK')]
    assert len(pics) == len(names), (n, len(pics), names)
    for key, (im, d) in zip(names, pics):
        if key not in best or im.width > best[key].width: best[key] = im.convert('RGB')
made = 0
sel = []
for (kind, name), im in best.items():
    if name in BIGGER:
        big = Image.open(os.path.join(SITE, BIGGER[name])).convert('RGB')
        if big.width > im.width: im = big
    path = {'work': os.path.join(W, name + '.jpg'), 'asset': os.path.join(A, name + '.jpg'), 'visual': os.path.join(V, name + '.png')}[kind]
    if kind == 'work': sel.append({'slug': name, 'file': name + '.jpg'})
    if not os.path.exists(path): im.save(path, quality=96, subsampling=0) if path.endswith('.jpg') else im.save(path); made += 1
def once(path, data):
    if not os.path.exists(path): json.dump(data, open(path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
once(os.path.join(W, 'selection.json'), sel)

# logos: page 28 holds the wall in order, page 29 the larger copies beside the testimonials
if not os.path.exists(os.path.join(L, 'logos.json')):
    wall = [p[0] for p in pictures(28)]; assert len(wall) == 68, len(wall)
    quotes = dict(zip(('dc block', 'musalli', 'alqimma', 'bitumat', 'altopiano', 'k.s furniture'), (p[0] for p in pictures(29)))); assert len(quotes) == 6
    logos = []
    for i, im in enumerate(wall, 1): slug = f'wall_{i:02d}'; im.save(os.path.join(L, slug + '.png')); logos.append({'slug': slug, 'en': slug, 'wall': True}); made += 1
    for k, im in quotes.items(): slug = 'quote_' + k.replace(' ', '_').replace('.', ''); im.save(os.path.join(L, slug + '.png')); logos.append({'slug': slug, 'en': k, 'wall': False}); made += 1
    once(os.path.join(L, 'logos.json'), logos)
print('restored', made, 'pictures into', os.path.relpath(H, ROOT))
