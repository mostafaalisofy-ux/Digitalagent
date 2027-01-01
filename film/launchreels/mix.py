#!/usr/bin/env python3
"""Launch reels mix: the code-generated score plus the real foley from the Gemini clips (placed where the footage plays), mastered to
-14 LUFS integrated under -1 dBTP after AAC, muxed with the picture; writes a cover frame. Usage (repo root): RL=push SL=ar python3 film/launchreels/mix.py"""
import json, os, subprocess, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); D = os.path.join(ROOT, 'handover/launch-film/launchreels')
L = 'ar' if os.environ.get('SL') == 'ar' else 'en'; RL = os.environ.get('RL', 'push')
NAME = {'push': 'SayItDone', 'ink': 'IdeaPlanDone', 'launch': 'Launch'}[RL]; COVER = {'push': 9.4, 'ink': 7.6, 'launch': 17.2}[RL]
run = lambda *a: subprocess.run(list(a), capture_output=True, text=True)
lufs = lambda f: float([l for l in run('ffmpeg', '-hide_banner', '-i', f, '-af', 'ebur128', '-f', 'null', '-').stderr.splitlines() if l.strip().startswith('I:')][-1].split()[1])
cfg = json.load(open(os.path.join(D, f'segs_{RL}.json'))); dur = cfg['dur']
mas = os.path.join(D, f'master_{RL}.wav')
if not os.path.exists(mas):
    ins, fl, labels = ['-i', os.path.join(D, f'score_{RL}.wav')], [], []
    for i, (a, b, clip, c0) in enumerate(cfg['segs']):
        ins += ['-i', os.path.join(D, f'foley_{clip}.wav')]; n = len(labels) + 1
        fl.append(f'[{n}:a]atrim={c0}:{c0 + (b - a)},asetpts=PTS-STARTPTS,highpass=f=60,volume=11dB,afade=t=in:d=0.05,afade=t=out:st={b - a - 0.12}:d=0.12,adelay={int(a * 1000)}|{int(a * 1000)}[f{i}]')
        labels.append(f'[f{i}]')
    fl.append(f'[0:a]volume=0.85[s];[s]{"".join(labels)}amix=inputs={1 + len(labels)}:normalize=0:duration=first,atrim=0:{dur}[pre]')
    pre = os.path.join(D, f'_pre_{RL}.wav')
    r = run('ffmpeg', '-y', '-v', 'error', *ins, '-filter_complex', ';'.join(fl), '-map', '[pre]', '-ar', '48000', pre)
    if r.returncode: sys.exit(r.stderr)
    G = -14.0 - lufs(pre) + 0.4
    for _ in range(5):
        run('ffmpeg', '-y', '-v', 'error', '-i', pre, '-af', f'acompressor=threshold=-18dB:ratio=2.5:attack=5:release=120,aresample=192000,volume={G:.2f}dB,'
            'alimiter=limit=0.80:attack=2:release=60:level=false,aresample=48000', '-ar', '48000', mas)
        I = lufs(mas)
        if abs(I + 14.0) < 0.25: break
        G += -14.0 - I
    os.remove(pre)
out = os.path.join(D, f'SayTamm_{NAME}_{L.upper()}_9x16.mp4')
r = run('ffmpeg', '-y', '-v', 'error', '-i', os.path.join(D, f'picture_{RL}_{L}.mp4'), '-i', mas, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '320k', '-shortest', '-movflags', '+faststart', out)
if r.returncode: sys.exit(r.stderr)
run('ffmpeg', '-y', '-v', 'error', '-ss', str(COVER), '-i', out, '-frames:v', '1', '-q:v', '2', os.path.join(D, f'cover_{RL}_{L}.jpg'))
print('wrote', out, f'{lufs(mas):.1f} LUFS')
