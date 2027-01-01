#!/usr/bin/env python3
"""QC for «Beyond the Mark»: frame counts of the three masters, the end card against Film 01's end card, end-card stillness,
purple share on every 5th frame, and the impact onsets in the score. Usage (repo root): python3 film/beyond/qc.py"""
import os, subprocess, json
import numpy as np
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); BASE = os.path.join(ROOT, 'handover/launch-film/beyond')
M = {'16x9 4K': ('beyond_16x9_4k', 3840, 2160), '9x16': ('beyond_9x16', 1080, 1920), '1x1': ('beyond_1x1', 1080, 1080)}
def probe(f, k): return subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-count_packets', '-show_entries', f'stream={k}', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout.strip()
def frames(src, w, h, sel, scale=None):
    """stream the selected frames one at a time (uint8), so 4K checks stay within memory"""
    vf = f"select='{sel}'" + (f',scale={scale}' if scale else ''); W, H = (w, h) if not scale else map(int, scale.split(':'))
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', src, '-vf', vf, '-vsync', '0', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE); n = W * H * 3
    while True:
        b = p.stdout.read(n)
        if len(b) < n: break
        yield np.frombuffer(b, np.uint8).reshape(H, W, 3)
    p.wait()
rep = {}
for name, (d, w, h) in M.items():
    src = os.path.join(BASE, d, 'master.mkv'); n = probe(src, 'nb_read_packets'); rep[name] = {'frames': n, 'rate': probe(src, 'r_frame_rate')}
    last = next(frames(src, w, h, 'eq(n\\,749)')).astype(np.int16); md = 0
    for f in frames(src, w, h, 'gte(n\\,705)'): md = max(md, int(np.abs(f.astype(np.int16) - last).max()))
    rep[name]['end_static_705_749_maxdiff'] = md
    sw, sh = (480, 270) if w > h else (270, 480) if h > w else (360, 360)
    fr = np.stack(list(frames(src, w, h, 'not(mod(n\\,5))', f'{sw}:{sh}'))).astype(int); r, g, b = fr[..., 0], fr[..., 1], fr[..., 2]
    pur = ((abs(r - 108) < 34) & (abs(g - 53) < 34) & (b > 190)).mean(axis=(1, 2)) * 100
    rep[name]['purple_max_pct'] = round(float(pur.max()), 2); rep[name]['purple_max_at_s'] = round(float(np.argmax(pur) * 5 / 25), 2); rep[name]['purple_mean_pct'] = round(float(pur.mean()), 2)
f01 = os.path.join(ROOT, 'handover/launch-film/reveal/deliver/SayTamm_Brand_Reveal_cover.png')
if os.path.exists(f01):
    a = next(frames(os.path.join(BASE, 'beyond_16x9_4k/master.mkv'), 3840, 2160, 'eq(n\\,749)')).astype(int)
    b = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f01, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout, np.uint8).reshape(2160, 3840, 3).astype(int)
    dd = np.abs(a - b); rep['end_card_vs_film01'] = {'max': int(dd.max()), 'pixels_over_8': int((dd.max(axis=2) > 8).sum())}
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(BASE, 'audio/beyond.wav'), '-f', 'f32le', '-ac', '1', '-'], capture_output=True).stdout, np.float32)
T = json.load(open(os.path.join(ROOT, 'film/beyond/timing.json'))); sr = 48000; d = np.abs(np.diff(x))
rep['onsets'] = {}
for nm, t in [('sweep_open', T['OPEN']['sweep'])] + [(f'sweep_{tc}', tc) for tc in T['TRANS']] + [('lock', T['S6']['blade'] + T['S6']['T1'])]:
    w = d[int((t - 0.06) * sr):int((t + 0.06) * sr)]; rep['onsets'][nm] = round(t - 0.06 + int(np.argmax(w)) / sr, 3)
print(json.dumps(rep, indent=1))
