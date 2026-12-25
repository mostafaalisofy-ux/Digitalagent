#!/usr/bin/env python3
"""Reels5 footage → 30 fps JPEG sequences in handover/launch-film/reels5/seq/<id> (1080 wide; landscape is cropped to 9:16 at `cx`).
Stock (hands only, checked on contact sheets): Pexels 6898096 phone + card, 7855142 / 7855140 packing, 10374888 / 10374885 phone,
27938665 / 10571186 / 39608286 coffee, 4799936 box opening, 34719410 / 7579664 / 7735908 signing; 39425751 typing (journey).
Download: https://www.pexels.com/download/video/<id>/ into handover/launch-film/reels5/stock/P_<id>.mp4 (journey's into its own stock).
Usage (repo root): python3 film/reels5/prep.py [id ...]"""
import os, subprocess, json, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '../..'))
BASE = os.path.join(ROOT, 'handover/launch-film/reels5'); SEQ = os.path.join(BASE, 'seq')
for s in json.load(open(os.path.join(HERE, 'shots.json'))):
    if sys.argv[1:] and s['id'] not in sys.argv[1:]: continue
    d = os.path.join(SEQ, s['id']); os.makedirs(d, exist_ok=True)
    for f in os.listdir(d): os.remove(os.path.join(d, f))
    vf = 'fps=30,scale=1080:-2' if 'cx' not in s else f"fps=30,scale=-2:1920,crop=1080:1920:(iw-1080)*{s['cx']}:0"
    vf += ',eq=contrast=1.05:saturation=0.92'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(s['in']), '-t', str(s['len'] + 0.1), '-i', os.path.normpath(os.path.join(BASE, s['file'])),
                    '-vf', vf, '-q:v', '4', os.path.join(d, '%03d.jpg')], check=True)
    print(s['id'], len(os.listdir(d)))
