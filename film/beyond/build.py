#!/usr/bin/env python3
"""Render and encode «Beyond the Mark» (Brand Film 02).
Masters (lossless FFV1, 25 fps, 750 frames), rendered in parts, 2 workers at a time, with frame-count guards:
16:9 at 3840×2160, 9:16 at 1080×1920, 1:1 at 1080×1080 (each its own composition, not a crop).
Deliverables with the score: 4K H.264 (BT.709), 1080p (Lanczos from 4K), ProRes 422 HQ 4K, 9:16 and 1:1 H.264, 6 styleframes, covers.
Usage (repo root): python3 film/beyond/build.py [render|encode|all] [L P Q]   → handover/launch-film/beyond/deliver/"""
import os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
BASE = os.path.join(ROOT, 'handover/launch-film/beyond'); DEL = os.path.join(BASE, 'deliver'); os.makedirs(DEL, exist_ok=True)
WAV = os.path.join(BASE, 'audio/beyond.wav'); NODE = ['node', os.path.join(ROOT, 'film/beyond/render.mjs')]
ENV = dict(os.environ, NODE_PATH=subprocess.run(['npm', 'root', '-g'], capture_output=True, text=True).stdout.strip())
V = {'L': ('beyond_16x9_4k', '3840x2160', 8), 'P': ('beyond_9x16', '1080x1920', 4), 'Q': ('beyond_1x1', '1080x1080', 4)}
STYLE = [(2.8, '01_Beyond_the_Mark'), (7.2, '02_Strategy_Creative'), (13.2, '03_Media_Performance'), (19.2, '04_Digital_Technology'), (24.6, '05_One_Connected_System'), (29.9, '06_Signature')]
COL = ['-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709']
def run(cmd):
    r = subprocess.run(cmd, env=ENV, capture_output=True, text=True)
    if r.returncode: raise RuntimeError(' '.join(cmd[:8]) + '\n' + r.stdout[-1500:] + r.stderr[-1500:])
    return r.stdout
def nframes(f): return int(run(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', f]).strip())
def render(name, size, parts):
    out = os.path.join(BASE, name)
    def part(k):
        for attempt in range(3):
            try: return run(NODE + ['--size', size, '--name', name, '--part', str(k), '--parts', str(parts)])
            except RuntimeError:
                if attempt == 2: raise
    with ThreadPoolExecutor(2) as ex: list(ex.map(part, range(parts)))
    files = [os.path.join(out, f'_part_{k}.mkv') for k in range(parts)]; lst = os.path.join(out, '_parts.txt'); open(lst, 'w').write(''.join(f"file '{f}'\n" for f in files))
    master = os.path.join(out, 'master.mkv'); run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', master])
    for f in files + [lst]: os.remove(f)
    assert nframes(master) == 750, name + ' is short'; return master
def mp4(master, out, scale=None, crf='16'):
    vf = (f'scale={scale}:flags=lanczos:out_color_matrix=bt709:out_range=tv' if scale else 'scale=out_color_matrix=bt709:out_range=tv') + ',format=yuv420p'
    run(['ffmpeg', '-y', '-loglevel', 'error', '-i', master, '-i', WAV, '-map', '0:v', '-map', '1:a', '-vf', vf, '-c:v', 'libx264', '-preset', 'slow', '-crf', crf,
         '-profile:v', 'high', '-r', '25', *COL, '-c:a', 'aac', '-b:a', '320k', '-movflags', '+faststart', '-shortest', out])
def still(master, n, out): run(['ffmpeg', '-y', '-loglevel', 'error', '-i', master, '-vf', f'select=eq(n\\,{n})', '-frames:v', '1', out])
if __name__ == '__main__':
    what = sys.argv[1] if len(sys.argv) > 1 else 'all'; asp = sys.argv[2:] or ['L', 'P', 'Q']
    M = {a: os.path.join(BASE, V[a][0], 'master.mkv') for a in V}
    if what in ('render', 'all'):
        for a in asp: render(*V[a]); print('master', a, 'ok', flush=True)
    if what in ('encode', 'all'):
        if 'L' in asp:
            mp4(M['L'], os.path.join(DEL, 'SayTamm_Beyond_the_Mark_16x9_4K.mp4'))
            mp4(M['L'], os.path.join(DEL, 'SayTamm_Beyond_the_Mark_16x9_1080p.mp4'), '1920:1080', '15')
            run(['ffmpeg', '-y', '-loglevel', 'error', '-i', M['L'], '-i', WAV, '-map', '0:v', '-map', '1:a', '-vf', 'scale=out_color_matrix=bt709,format=yuv422p10le',
                 '-c:v', 'prores_ks', '-profile:v', '3', '-vendor', 'apl0', *COL, '-c:a', 'pcm_s24le', '-shortest', os.path.join(DEL, 'SayTamm_Beyond_the_Mark_16x9_4K_ProRes422HQ.mov')])
            sf = os.path.join(DEL, 'styleframes'); os.makedirs(sf, exist_ok=True)
            for t, n in STYLE: still(M['L'], round(t * 25), os.path.join(sf, f'Styleframe_{n}.png'))
            still(M['L'], 749, os.path.join(DEL, 'SayTamm_Beyond_the_Mark_16x9_cover.png'))
        if 'P' in asp: mp4(M['P'], os.path.join(DEL, 'SayTamm_Beyond_the_Mark_9x16.mp4'), None, '15'); still(M['P'], 749, os.path.join(DEL, 'SayTamm_Beyond_the_Mark_9x16_cover.png'))
        if 'Q' in asp: mp4(M['Q'], os.path.join(DEL, 'SayTamm_Beyond_the_Mark_1x1.mp4'), None, '15'); still(M['Q'], 749, os.path.join(DEL, 'SayTamm_Beyond_the_Mark_1x1_cover.png'))
        print('ALL_DONE', flush=True)
