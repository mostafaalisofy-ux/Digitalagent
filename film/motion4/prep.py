#!/usr/bin/env python3
"""Motion4 footage prep: the owner's two Gemini clips (see README) become 30 fps JPEG sequences at 1080x1920 in
handover/launch-film/motion4/seq/<id>/, graded to the brand's darks: colour pulled almost out, blacks on Obsidian #09090D.
For the phone clip it also writes, per frame:
  - seq/phone_track.json: the phone screen's rectangle in canvas pixels [x, y, w, h], found from the phone's edges and top rim,
  - phone_thumb/NNN.png: the same graded frame with an alpha matte of the thumb only, so the thumb stays in front of
    the search interface that the reel draws on the screen.
Usage (repo root): python3 film/motion4/prep.py"""
import json, os, subprocess
import numpy as np
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
H = os.path.join(ROOT, 'handover/launch-film/motion4'); SEQ = os.path.join(H, 'seq')
GRADE = ("hue=s=0.28,curves=r='0/0 0.09/0.035 0.3/0.22 1/0.95':g='0/0 0.09/0.035 0.3/0.22 1/0.95':"
         "b='0/0.012 0.09/0.051 0.3/0.235 1/0.96'")
SHOTS = {   # id: source, start (s), length (s)
    'ring': ('first-date/stock/ring_box.mp4', 0.0, 10.0),
    'phone': ('searching-now/stock/phone_search.mp4', 0.9, 4.4),   # thumb on the screen from 1.4 s; stops before the clip's own UI shows (~5.3 s)
}

def frames(src, ss, t, size, extra=''):
    w, h = size; vf = f'fps=30,scale={w}:{h}:flags=lanczos' + (',' + extra if extra else '')
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(ss), '-t', str(t), '-i', src, '-vf', vf, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(-1, h, w, 3)

for sid, (rel, ss, t) in SHOTS.items():
    src = os.path.join(H, rel); d = os.path.join(SEQ, sid); os.makedirs(d, exist_ok=True)
    for f in os.listdir(d): os.remove(os.path.join(d, f))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(ss), '-t', str(t), '-i', src, '-vf', f'fps=30,scale=1080:1920:flags=lanczos,{GRADE}',
                    '-q:v', '3', os.path.join(d, '%03d.jpg')], check=True)
    print(sid, len(os.listdir(d)), 'frames')
    if sid != 'phone': continue
    small = frames(src, ss, t, (720, 1280)).astype(np.float32) / 255; g = small.mean(3)
    rects = []
    for k in range(len(g)):
        r = g[k, 320, 180:540]
        L = 180 + next(i for i in range(len(r) - 4) if (r[i:i + 4] < 0.05).all())
        R = 180 + len(r) - 1 - next(i for i in range(len(r) - 4) if (r[::-1][i:i + 4] < 0.05).all())
        top = 230 + int(np.argmax(g[k, 230:270, 280:440].max(1)))
        rects.append((L, R, top))
    A = np.array(rects, np.float32); S = A.copy()
    for k in range(len(A)):   # median of 5, then mean of 5: steady but still follows the hand
        S[k] = np.median(A[max(0, k - 2):k + 3], 0)
    S2 = S.copy()
    for k in range(len(S)): S2[k] = S[max(0, k - 2):k + 3].mean(0)
    track = [[round(float(L + 5) * 1.5, 1), round(float(top + 7) * 1.5, 1), round(float(R - L - 10) * 1.5, 1), round(618 * 1.5, 1)] for L, R, top in S2]
    json.dump(track, open(os.path.join(SEQ, 'phone_track.json'), 'w'))
    td = os.path.join(SEQ, 'phone_thumb'); os.makedirs(td, exist_ok=True)
    for f in os.listdir(td): os.remove(os.path.join(td, f))
    graded = frames(src, ss, t, (1080, 1920), GRADE)
    for k in range(len(small)):
        fr = small[k]; lum = fr.mean(2); skin = np.clip((lum - 0.11) / 0.09, 0, 1) * np.clip((fr[..., 0] - fr[..., 2]) / 0.04, 0, 1)
        L, R, top = S2[k]; box = np.zeros_like(skin); box[int(top) - 4:int(top) + 640, int(L) - 4:int(R) + 5] = 1
        a = Image.fromarray((skin * box * 255).astype(np.uint8)).resize((1080, 1920), Image.BILINEAR)
        im = Image.fromarray(graded[k]).convert('RGBA'); im.putalpha(a); im.save(os.path.join(td, f'{k + 1:03d}.png'), optimize=False, compress_level=3)
    print('phone_thumb', len(small), 'mattes; track', len(track))
