#!/usr/bin/env python3
"""Prepare the real portfolio assets for «Beyond the Mark» (Brand Film 02).
Stills: copied from handover/profile/v5/work (the owner-approved profile selection, set "sel") unchanged except a size cap of 2400 px
(no crop, no colour change). Video: frame sequences at 25 fps from site/public/media/work-motion (client video approved for the website,
consents confirmed by the owner 2026-11-29), native 540 px width, cut to the window the film uses. Website: shots.mjs (site/dist).
Writes handover/launch-film/beyond/assets/ and assets.json (dimensions the engine needs). Usage (repo root): python3 film/beyond/prep.py"""
import json, os, subprocess
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
OUT = os.path.join(ROOT, 'handover/launch-film/beyond/assets'); os.makedirs(OUT, exist_ok=True)
WORK = os.path.join(ROOT, 'handover/profile/v5/work'); MOT = os.path.join(ROOT, 'site/public/media/work-motion')
STILLS = ['food_altopiano_2', 'automotive_chery_4', 'electronics_xiaomi_3', 'food_jora_2', 'beauty_beauty_2', 'beauty_beauty_1', 'appliances_zahid_1',
          'appliances_zahid_2', 'fashion_niimee_1', 'automotive_chery_1', 'automotive_chery_5', 'electronics_xiaomi_4', 'electronics_xiaomi_2', 'tech_gig_1',
          'tech_gig_2', 'food_metro_1', 'tech_tech_1', 'travel_exodus_1', 'travel_exodus_2', 'fashion_niimee_2', 'tech_siyaq_1', 'food_altopiano_1',
          'electronics_xiaomi_1', 'food_altopiano_3']
# name: (client folder/slug, source start s, length s)
VIDEOS = {'momentus': ('logos/momentus', 0.8, 2.6), 'thedot': ('niimee/the-dot', 3.0, 2.6), 'week': ('niimee/week', 1.5, 2.6),
          'hooka': ('techhive/hook-a', 0.2, 2.6), 'hookb': ('techhive/hook-b', 0.2, 2.6), 'upgrade': ('techhive/mission-upgrade-ar', 1.0, 6.6),
          'cherya': ('chery/chery-a', 1.0, 6.6), 'fire': ('altopiano/fire', 1.0, 6.6), 'jora': ('jora/jora-9198', 2.0, 6.6)}
sel = {x['file'].rsplit('.', 1)[0]: x for x in json.load(open(os.path.join(WORK, 'selection.json'), encoding='utf-8'))}
man = {'stills': {}, 'videos': {}, 'site': {}}
for s in STILLS:
    x = sel[s]; assert x['set'] == 'sel', s
    im = Image.open(os.path.join(WORK, x['file'])); im = im.convert('RGBA') if im.mode in ('P', 'LA') else im
    if max(im.size) > 2400: im.thumbnail((2400, 2400), Image.LANCZOS)
    ext = 'png' if im.mode == 'RGBA' else 'jpg'; dst = os.path.join(OUT, f'{s}.{ext}')
    (im.save(dst) if ext == 'png' else im.convert('RGB').save(dst, quality=93))
    man['stills'][s] = {'file': f'{s}.{ext}', 'w': im.width, 'h': im.height, 'client': x['client'], 'source': f"handover/profile/v5/work/{x['file']}", 'origin': x['src']}
for n, (src, ss, du) in VIDEOS.items():
    d = os.path.join(OUT, 'v_' + n); os.makedirs(d, exist_ok=True)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', str(ss), '-t', str(du), '-i', os.path.join(MOT, src + '.mp4'), '-vf', 'fps=25', '-q:v', '3', os.path.join(d, '%04d.jpg')], check=True)
    fr = sorted(os.listdir(d)); w, h = Image.open(os.path.join(d, fr[0])).size
    man['videos'][n] = {'dir': 'v_' + n, 'n': len(fr), 'w': w, 'h': h, 'source': f'site/public/media/work-motion/{src}.mp4', 'start': ss}
for f in ('site_en_desktop_top', 'site_ar_desktop_top', 'site_en_mobile_top'):
    w, h = Image.open(os.path.join(OUT, f + '.jpg')).size; man['site'][f] = {'file': f + '.jpg', 'w': w, 'h': h}
json.dump(man, open(os.path.join(OUT, 'assets.json'), 'w'), indent=1, ensure_ascii=False)
print(len(man['stills']), 'stills,', len(man['videos']), 'videos,', len(man['site']), 'site shots')
