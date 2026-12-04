#!/usr/bin/env python3
"""Looks5 footage prep (reel 3, the documentary look): hands-only Pexels clips become 30 fps JPEG sequences at 1080x1920
in handover/launch-film/looks5/seq/<id>/, cropped to 9:16 and graded documentary-style: colour pulled down, blacks lifted
a little towards Graphite, highlights held. Night shots are darker and cooler. Grain, vignette and drift are added in the reel.
Download first (each into its own folder, not in git):
  https://www.pexels.com/download/video/<id>/  ->  handover/launch-film/looks5/reply/stock/P_<id>.mp4
Usage (repo root): python3 film/looks5/prep.py"""
import os, subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
H = os.path.join(ROOT, 'handover/launch-film/looks5'); SEQ = os.path.join(H, 'seq')
DAY = "hue=s=0.42,curves=all='0/0.035 0.25/0.21 0.6/0.6 1/0.93'"
NIGHT = "hue=s=0.3,curves=r='0/0.02 0.3/0.17 1/0.78':g='0/0.02 0.3/0.18 1/0.8':b='0/0.035 0.3/0.22 1/0.86'"
SHOTS = {   # id: (Pexels id, start s, length s, crop focus x 0..1, grade)
    'night':  (33942937, 0.0, 6.0, 0.2, NIGHT),   # thumb on a lit phone in the dark (hands only)
    'coffee': (27938665, 0.3, 4.0, 0.5, DAY),      # morning: coffee poured into a cup (stops before the jar's label shows)
    'reply':  (10374885, 0.0, 6.0, 0.5, DAY),      # typing on a phone at a desk (hands only)
    'buy':    (6898096, 0.0, 6.0, 0.5, NIGHT),     # paying on a phone with a card (hands only)
    'browse': (10374888, 0.0, 5.0, 0.5, DAY),      # browsing products on a phone, on a sofa (hands only)
    'typing': (39425751, 2.0, 6.0, 0.62, DAY),     # typing on a laptop keyboard (hands only)
    'pack':   (7855142, 0.0, 4.5, 0.55, DAY),      # an order boxed (hands only; ends before the shipping label shows)
}
for sid, (pid, ss, t, fx, grade) in SHOTS.items():
    src = os.path.join(H, 'reply/stock', f'P_{pid}.mp4'); d = os.path.join(SEQ, sid); os.makedirs(d, exist_ok=True)
    for f in os.listdir(d): os.remove(os.path.join(d, f))
    vf = (f"fps=30,scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,"
          f"crop=1080:1920:(in_w-1080)*{fx}:(in_h-1920)/2,{grade}")
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(ss), '-t', str(t), '-i', src, '-vf', vf, '-q:v', '3', os.path.join(d, '%03d.jpg')], check=True)
    print(sid, len(os.listdir(d)), 'frames')
