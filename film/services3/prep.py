#!/usr/bin/env python3
"""«Said. Done.» v3 footage → 30 fps JPEG sequences in handover/launch-film/services3/seq/<id>/.
Modes: full = 1920×1080 crop (vertical 4K sources: a 16:9 band at `y`, 0–1); panel = 608×1080 (9:16); panel45 = 864×1080 (4:5);
small = 540×960 (site web clips, used as cards); inf = 432×768 (creator clips). Stock (`grade`) is graded a little darker and cooler.
Client footage: the owner's Drive «فيديوهات عملاء» and the site's approved clips. Stock: Pexels, hands only, no faces.
Usage (repo root): python3 film/services3/prep.py [id ...]"""
import json, os, shutil, subprocess, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
SEQ = os.path.join(ROOT, 'handover/launch-film/services3/seq')
SHOTS = json.load(open(os.path.join(os.path.dirname(__file__), 'shots.json')))
IDS = sys.argv[1:]
def size(p):
    o = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout.split('\n')[0]
    return [int(x) for x in o.split(',')]
for s in SHOTS:
    if IDS and s['id'] not in IDS: continue
    src = os.path.join(ROOT, s['src']); w, h = size(src); m = s['mode']
    if m == 'full':
        if w / h >= 16 / 9: vf = 'scale=-2:1080,crop=1920:1080'
        else: ch = int(w * 9 / 16) // 2 * 2; vf = f"crop={w}:{ch}:0:{int((h - ch) * s.get('y', 0.5))},scale=1920:1080"
    else:
        ow, oh = {'panel': (608, 1080), 'panel45': (864, 1080), 'small': (540, 960), 'inf': (432, 768)}[m]
        vf = f'scale={ow}:{oh}:force_original_aspect_ratio=increase,crop={ow}:{oh}'
    if s.get('grade'): vf += ',eq=brightness=-0.04:saturation=0.85:contrast=1.05,colorbalance=bs=0.04:bm=0.03'
    d = os.path.join(SEQ, s['id']); shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
    r = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(s['ss']), '-i', src, '-t', str(s['t']), '-vf', vf + ',fps=30', '-q:v', '3', os.path.join(d, '%04d.jpg')], capture_output=True, text=True)
    if r.returncode: sys.exit(s['id'] + ' ' + r.stderr)
    print(s['id'], len(os.listdir(d)))
