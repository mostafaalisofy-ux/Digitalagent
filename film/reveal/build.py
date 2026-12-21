#!/usr/bin/env python3
"""Render and encode the SayTamm master brand reveal.
1. The 4K lossless master (FFV1, 3840×2160, 25 fps, 500 frames), rendered in 6 parts, 2 at a time (4K frames are memory-heavy), with a frame-count guard.
2. The symbol-only end card variant: frames 400–499 re-rendered without the name line, spliced onto frames 0–399 of the master.
3. Deliverables with the score, from the symbol-only master (the release cut, D-046): 4K H.264 (BT.709), 1080p (Lanczos), ProRes 422 HQ 4K,
   styleframes (one per chapter, 4K PNG from the master), the cover (last frame).
Usage (repo root): python3 film/reveal/build.py [render|encode|all]      → handover/launch-film/reveal/deliver/"""
import os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
BASE = os.path.join(ROOT, 'handover/launch-film/reveal'); DEL = os.path.join(BASE, 'deliver'); os.makedirs(DEL, exist_ok=True)
WAV = os.path.join(BASE, 'audio/reveal.wav')
NODE = ['node', os.path.join(ROOT, 'film/reveal/render.mjs')]
ENV = dict(os.environ, NODE_PATH=subprocess.run(['npm', 'root', '-g'], capture_output=True, text=True).stdout.strip())
STYLE = [(2.40, '01_Digital_Universe'), (6.50, '02_Disciplines'), (10.72, '03_Connection'), (14.80, '04_Reveal'), (19.90, '05_Introduction')]

def run(cmd):
    r = subprocess.run(cmd, env=ENV, capture_output=True, text=True)
    if r.returncode: raise RuntimeError(' '.join(cmd[:8]) + '\n' + r.stdout[-1500:] + r.stderr[-1500:])
    return r.stdout

def render(name, parts, extra=()):
    out = os.path.join(BASE, name)
    def part(k):
        for attempt in range(3):
            try: return run(NODE + ['--size', '3840x2160', '--name', name, '--part', str(k), '--parts', str(parts), *extra])
            except RuntimeError:
                if attempt == 2: raise
    with ThreadPoolExecutor(min(parts, 2)) as ex: list(ex.map(part, range(parts)))
    files = [os.path.join(out, f'_part_{k}.mkv') for k in range(parts)]
    lst = os.path.join(out, '_parts.txt'); open(lst, 'w').write(''.join(f"file '{f}'\n" for f in files))
    master = os.path.join(out, 'master.mkv')
    run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', master])
    for f in files + [lst]: os.remove(f)
    return master

def nframes(f): return int(run(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', f]).strip())

COL = ['-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709']
def mp4(master, out, scale=None, crf='16'):
    vf = (f'scale={scale}:flags=lanczos:out_color_matrix=bt709:out_range=tv' if scale else 'scale=out_color_matrix=bt709:out_range=tv') + ',format=yuv420p'
    run(['ffmpeg', '-y', '-loglevel', 'error', '-i', master, '-i', WAV, '-map', '0:v', '-map', '1:a', '-vf', vf, '-c:v', 'libx264', '-preset', 'slow', '-crf', crf,
         '-profile:v', 'high', '-r', '25', *COL, '-c:a', 'aac', '-b:a', '320k', '-movflags', '+faststart', '-shortest', out])

if __name__ == '__main__':
    what = sys.argv[1] if len(sys.argv) > 1 else 'all'
    M = os.path.join(BASE, 'reveal_4k/master.mkv'); MS = os.path.join(BASE, 'reveal_4k_symbolonly/master.mkv')
    if what in ('render', 'all'):
        M = render("reveal_4k", 6); assert nframes(M) == 500, 'master is short'
        tail = render('reveal_4k_noname_tail', 2, ['--noname', '--from', '400', '--to', '500']); assert nframes(tail) == 100
        os.makedirs(os.path.dirname(MS), exist_ok=True)
        head = os.path.join(BASE, 'reveal_4k_symbolonly/_head.mkv')
        run(['ffmpeg', '-y', '-loglevel', 'error', '-i', M, '-frames:v', '400', '-c', 'copy', head])
        lst = os.path.join(BASE, 'reveal_4k_symbolonly/_l.txt'); open(lst, 'w').write(f"file '{head}'\nfile '{tail}'\n")
        run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', MS]); os.remove(lst); os.remove(head)
        assert nframes(MS) == 500, 'symbol-only master is short'
        print('masters ok', flush=True)
    if what in ('encode', 'all'):
        # release cut = symbol-only end card (D-046); the name-line version is internal only, not for release
        mp4(MS, os.path.join(DEL, 'SayTamm_Brand_Reveal_4K.mp4'))
        mp4(MS, os.path.join(DEL, 'SayTamm_Brand_Reveal_1080p.mp4'), '1920:1080', '15')
        run(['ffmpeg', '-y', '-loglevel', 'error', '-i', MS, '-i', WAV, '-map', '0:v', '-map', '1:a', '-vf', 'scale=out_color_matrix=bt709,format=yuv422p10le',
             '-c:v', 'prores_ks', '-profile:v', '3', '-vendor', 'apl0', *COL, '-c:a', 'pcm_s24le', '-shortest', os.path.join(DEL, 'SayTamm_Brand_Reveal_4K_ProRes422HQ.mov')])
        sf = os.path.join(DEL, 'styleframes'); os.makedirs(sf, exist_ok=True)
        for t, n in STYLE:
            run(['ffmpeg', '-y', '-loglevel', 'error', '-i', MS, '-vf', f"select=eq(n\\,{round(t * 25)})", '-frames:v', '1', os.path.join(sf, f'Styleframe_{n}.png')])
        run(['ffmpeg', '-y', '-loglevel', 'error', '-i', MS, '-vf', 'select=eq(n\\,499)', '-frames:v', '1', os.path.join(DEL, 'SayTamm_Brand_Reveal_cover.png')])
        INT = os.path.join(BASE, 'internal_not_for_release'); os.makedirs(INT, exist_ok=True)
        if what == 'all' or '--internal' in sys.argv:
            mp4(M, os.path.join(INT, 'SayTamm_Brand_Reveal_NameLine_1080p_INTERNAL.mp4'), '1920:1080', '15')
        print('ALL_DONE', flush=True)
