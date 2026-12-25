#!/usr/bin/env python3
"""QC for the brand reveal master: frame count and timing, logo geometry on held frames, palette, purple share, end-card stability.
Usage (repo root): python3 film/reveal/qc.py  → prints a report (and writes handover/launch-film/reveal/qc/*.png contact sheets)."""
import os, subprocess, json
import numpy as np
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); BASE = os.path.join(ROOT, 'handover/launch-film/reveal')
M = os.path.join(BASE, 'reveal_4k/master.mkv'); W, H = 3840, 2160; Z = 2.0
def frame(n, src=M):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-vf', f'select=eq(n\\,{n})', '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
    return np.frombuffer(r, np.uint8).reshape(H, W, 3).astype(int)
def probe(f, k): return subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-count_packets', '-show_entries', f'stream={k}', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout.strip()
print('frames', probe(M, 'nb_read_packets'), 'rate', probe(M, 'r_frame_rate'), 'size', probe(M, 'width,height'))
def geom(img, symH, top):
    """bounding boxes (mark units) of the white T and the purple blade on a held frame"""
    S = symH / 708.25 * Z; r, g, b = img[..., 0], img[..., 1], img[..., 2]
    pur = (abs(r - 108) < 30) & (abs(g - 53) < 30) & (b > 200); wht = (r > 200) & (g > 200) & (b > 200)
    y0, y1 = int(top * Z) - 10, int((top + symH) * Z) + 10; x0, x1 = int((960 - symH * 0.45) * Z), int((960 + symH * 0.45) * Z)
    out = {}
    for name, m in (('T', wht), ('blade', pur)):
        sub = np.zeros_like(m); sub[y0:y1, x0:x1] = m[y0:y1, x0:x1]; ys, xs = np.nonzero(sub)
        out[name] = [round((xs.min() / Z - 960) * Z / S + 300.1, 1), round((xs.max() + 1) / Z * Z / S - 960 * Z / S + 300.1, 1),
                     round((ys.min() - top * Z) / S + 6.25, 1), round((ys.max() + 1 - top * Z) / S + 6.25, 1)]
    return out
exp = {'T': [5.7, 594.5, 6.25, 532], 'blade': [211.5, 594.3, 250.6, 714.5]}
print('expected (mark units)', exp)
print('held reveal, frame 395 (15.80 s)', geom(frame(395), 454, 540 - 227))
fin = frame(499); print('end card, frame 499', geom(fin, 300, 285))
r, g, b = fin[..., 0], fin[..., 1], fin[..., 2]
pur = (abs(r - 108) < 30) & (abs(g - 53) < 30) & (b > 200)
print('purple share end card %.2f%%' % (100 * pur.mean()))
print('purple sample', np.median(fin[pur], axis=0), 'corner bg', fin[20, 20], 'centre-ish bg', fin[1080, 300])
for n in (470, 480, 490, 498):
    d = np.abs(frame(n) - fin).max(); print(f'frame {n} vs 499 max diff {d}')
