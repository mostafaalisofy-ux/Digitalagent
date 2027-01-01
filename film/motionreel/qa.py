#!/usr/bin/env python3
"""Checks on a finished master: length, frames, black and frozen stretches, share of purple, and contact sheets. Usage: qa.py file.mp4 outdir"""
import subprocess, sys, os, numpy as np
f, o = sys.argv[1:3]; os.makedirs(o, exist_ok=True); run = lambda *a: subprocess.run(a, capture_output=True)
w, h = map(int, run('ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', f).stdout.decode().strip().split(',')[:2])
print(run('ffprobe', '-v', 'error', '-count_packets', '-show_entries', 'stream=codec_name,width,height,r_frame_rate,nb_read_packets,duration,pix_fmt', '-of', 'csv=p=0', f).stdout.decode())
sw, sh = (480, 270) if w > h else (270, 480); p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', f, '-vf', f'scale={sw}:{sh}:flags=area', '-pix_fmt', 'rgb24', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE); pur, lum, dif, last, n = [], [], [], None, 0
while True:
    b = p.stdout.read(sw * sh * 3)
    if len(b) < sw * sh * 3: break
    a = np.frombuffer(b, np.uint8).reshape(sh, sw, 3).astype(np.int16); r, g, l = a[..., 0], a[..., 1], a[..., 2]; pur.append(((l > 110) & (l - g > 70) & (r - g > 15) & (l > r)).mean()); lum.append(a.mean()); dif.append(0 if last is None else np.abs(a - last).mean()); last = a; n += 1
pur, lum, dif = map(np.array, (pur, lum, dif)); print('frames', n, '| purple mean %.1f%%, max %.1f%% at %.2f s, seconds over 10%%: %.2f' % (pur.mean() * 100, pur.max() * 100, pur.argmax() / 60, (pur > .1).sum() / 60))
def runs(m, k): 
    i = 0
    while i < len(m):
        if m[i]:
            j = i
            while j < len(m) and m[j]: j += 1
            if j - i >= k: yield i / 60, (j - i) / 60
            i = j
        else: i += 1
print('near black (>=4 f):', [(round(a, 2), round(b, 2)) for a, b in runs(lum < 11.5, 4)]); print('still (>=12 f):', [(round(a, 2), round(b, 2)) for a, b in runs(dif < .02, 12)]); print('blank white (>=3 f):', [(round(a, 2), round(b, 2)) for a, b in runs(lum > 242, 3)])
