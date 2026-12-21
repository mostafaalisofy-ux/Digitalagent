#!/usr/bin/env python3
"""Render every version of the SayTamm logo animation and encode the deliverables.
Each version: a lossless FFV1 master (rendered in parts on several workers), then the delivery files with the sonic logo:
H.264 MP4 (BT.709) for opaque versions; ProRes 4444 with alpha (.mov) and VP9 with alpha (.webm) for the transparent ones.
Usage (repo root): python3 film/logo/build.py [name ...]     (default: all)      → handover/launch-film/logo/deliver/"""
import os, subprocess, sys, shutil
from concurrent.futures import ThreadPoolExecutor
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
BASE = os.path.join(ROOT, 'handover/launch-film/logo'); DEL = os.path.join(BASE, 'deliver'); os.makedirs(DEL, exist_ok=True)
AUD = os.path.join(BASE, 'audio')
NODE = ['node', os.path.join(ROOT, 'film/logo/render.mjs')]
ENV = dict(os.environ, NODE_PATH=subprocess.run(['npm', 'root', '-g'], capture_output=True, text=True).stdout.strip())
# name, cut, theme, size, parts
V = [
    ('SayTamm_Logo_Animation_16x9_4K',          'full',   'dark',        '3840x2160', 4),
    ('SayTamm_Logo_Animation_16x9_1080p',       'full',   'dark',        '1920x1080', 2),
    ('SayTamm_Logo_Animation_9x16',             'full',   'dark',        '1080x1920', 2),
    ('SayTamm_Logo_Animation_1x1',              'full',   'dark',        '1080x1080', 2),
    ('SayTamm_Logo_Animation_16x9_Light',       'full',   'light',       '1920x1080', 2),
    ('SayTamm_Logo_Animation_16x9_Alpha_White', 'full',   'alpha-white', '1920x1080', 2),
    ('SayTamm_Logo_Animation_16x9_Alpha_Black', 'full',   'alpha-black', '1920x1080', 2),
    ('SayTamm_Logo_Sting_16x9',                 'sting',  'dark',        '1920x1080', 1),
    ('SayTamm_Logo_Sting_9x16',                 'sting',  'dark',        '1080x1920', 1),
    ('SayTamm_Logo_Tagline_EN_16x9',            'tag-en', 'dark',        '1920x1080', 2),
    ('SayTamm_Logo_Tagline_AR_16x9',            'tag-ar', 'dark',        '1920x1080', 2),
    ('SayTamm_Logo_Tagline_EN_9x16',            'tag-en', 'dark',        '1080x1920', 2),
    ('SayTamm_Logo_Tagline_AR_9x16',            'tag-ar', 'dark',        '1080x1920', 2),
]
def run(cmd, log=None):
    r = subprocess.run(cmd, env=ENV, capture_output=True, text=True)
    if r.returncode: raise RuntimeError(' '.join(cmd[:6]) + '\n' + r.stdout[-1500:] + r.stderr[-1500:])
    return r.stdout

def render(v):
    name, cut, theme, size, parts = v; out = os.path.join(BASE, name)
    def part(k):
        for attempt in range(3):
            try: return run(NODE + ['--cut', cut, '--theme', theme, '--size', size, '--name', name] + (['--part', str(k), '--parts', str(parts)] if parts > 1 else []))
            except RuntimeError as e:
                if attempt == 2: raise
    with ThreadPoolExecutor(parts) as ex: list(ex.map(part, range(parts)))
    files = [os.path.join(out, f'_part_{k}.mkv') for k in range(parts)] if parts > 1 else [os.path.join(out, '_part_a.mkv')]
    lst = os.path.join(out, '_parts.txt'); open(lst, 'w').write(''.join(f"file '{f}'\n" for f in files))
    master = os.path.join(out, 'master.mkv')
    run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', master])
    for f in files + [lst]: os.remove(f)
    return master

def encode(v, master):
    name, cut, theme, size, _ = v; wav = os.path.join(AUD, f'{cut}.wav'); w, h = map(int, size.split('x'))
    col = ['-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709']
    if theme.startswith('alpha'):
        run(['ffmpeg', '-y', '-loglevel', 'error', '-i', master, '-i', wav, '-map', '0:v', '-map', '1:a', '-vf', 'scale=out_color_matrix=bt709,format=yuva444p10le',
             '-c:v', 'prores_ks', '-profile:v', '4444', '-alpha_bits', '16', '-vendor', 'apl0', *col, '-c:a', 'pcm_s24le', '-shortest', os.path.join(DEL, name + '.mov')])
        run(['ffmpeg', '-y', '-loglevel', 'error', '-i', master, '-i', wav, '-map', '0:v', '-map', '1:a', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuva420p',
             '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '22', '-row-mt', '1', '-deadline', 'good', *col, '-c:a', 'libopus', '-b:a', '192k', '-shortest', os.path.join(DEL, name + '.webm')])
    else:
        crf = '16' if w >= 3840 else '14'
        run(['ffmpeg', '-y', '-loglevel', 'error', '-i', master, '-i', wav, '-map', '0:v', '-map', '1:a', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
             '-c:v', 'libx264', '-preset', 'slow', '-crf', crf, '-profile:v', 'high', *col, '-c:a', 'aac', '-b:a', '320k', '-movflags', '+faststart', '-shortest', os.path.join(DEL, name + '.mp4')])
    # cover: the last frame, lossless
    run(['ffmpeg', '-y', '-loglevel', 'error', '-sseof', '-0.05', '-i', master, '-frames:v', '1', os.path.join(DEL, name + '_cover.png')])
    return name

if __name__ == '__main__':
    pick = sys.argv[1:]; todo = [v for v in V if not pick or v[0] in pick]
    for v in todo:
        m = render(v); encode(v, m); print('done', v[0], flush=True)
    for f in ['full', 'sting', 'tag-en', 'tag-ar']: shutil.copy(os.path.join(AUD, f + '.wav'), os.path.join(DEL, f'SayTamm_Sonic_Logo_{f}.wav'))
    print('ALL_DONE')
