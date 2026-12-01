#!/usr/bin/env python3
"""Master the «Every brief. Done.» score (generated in code, no voice, no music licence) to -14 LUFS integrated, under -1 dBTP after
AAC, mux it with the picture and write a cover frame. Usage (repo root): python3 film/everybrief/mix.py   (Arabic: SL=ar ...)"""
import os, subprocess, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); D = os.path.join(ROOT, 'handover/launch-film/everybrief')
L = 'ar' if os.environ.get('SL') == 'ar' else 'en'
run = lambda *a: subprocess.run(list(a), capture_output=True, text=True)
pre, mas = os.path.join(D, 'Everybrief_Score.wav'), os.path.join(D, 'Everybrief_master.wav')
lufs = lambda f: float([l for l in run('ffmpeg', '-hide_banner', '-i', f, '-af', 'ebur128', '-f', 'null', '-').stderr.splitlines() if l.strip().startswith('I:')][-1].split()[1])
if not os.path.exists(mas):
    G = -14.0 - lufs(pre) + 0.4
    for _ in range(5):
        run('ffmpeg', '-y', '-v', 'error', '-i', pre, '-af', f'acompressor=threshold=-18dB:ratio=2.5:attack=5:release=120,aresample=192000,volume={G:.2f}dB,'
            'alimiter=limit=0.80:attack=2:release=60:level=false,aresample=48000', '-ar', '48000', mas)
        I = lufs(mas)
        if abs(I + 14.0) < 0.25: break
        G += -14.0 - I
out = os.path.join(D, f'SayTamm_EveryBrief_{L.upper()}_16x9.mp4')
r = run('ffmpeg', '-y', '-v', 'error', '-i', os.path.join(D, f'Everybrief_picture_{L}.mp4'), '-i', mas, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '320k', '-shortest', '-movflags', '+faststart', out)
if r.returncode: sys.exit(r.stderr)
run('ffmpeg', '-y', '-v', 'error', '-ss', '5.5', '-i', out, '-frames:v', '1', '-q:v', '2', os.path.join(D, f'cover_{L}.jpg'))
print('wrote', out, f'{lufs(mas):.1f} LUFS')
