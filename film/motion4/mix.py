#!/usr/bin/env python3
"""Mix and master one of the motion4 reels: the generated score, and the Gulf «قول… تم» made at the start
(handover/launch-film/infinite/vo2/SA_call.mp3) placed so «تم» lands on the reel's «تمّ» (T_TAMM from meta.json),
plus the reel's narration when reels.json lists one (same voice, cut into phrases, each on its cue).
Score ducked under the voice; -14 LUFS integrated, under -1 dBTP after AAC; writes the MP4 and a cover frame.
Usage (repo root): python3 film/motion4/mix.py <reel 1..4>"""
import json, os, subprocess, sys
import numpy as np
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
N = sys.argv[1]; R = json.load(open(os.path.join(ROOT, 'film/motion4/reels.json')))[N]
D = os.path.join(ROOT, 'handover/launch-film/motion4', R['slug']); M = json.load(open(os.path.join(D, 'meta.json')))
GULF = os.path.join(ROOT, 'handover/launch-film/infinite/vo2/SA_call.mp3')
DUR, T_TAMM, TAMM_IN_TAKE, A0, A1 = M['DUR'], M['T_TAMM'], 1.245, 0.06, 1.94   # «تم» starts 1.245 s into the take (silencedetect)
AT = T_TAMM - (TAMM_IN_TAKE - A0)
AR = 'highpass=f=90,equalizer=f=220:t=q:w=1.2:g=-2,deesser=i=0.35,acompressor=threshold=-24dB:ratio=3:attack=4:release=90:makeup=2,equalizer=f=3200:t=q:w=1.0:g=2'
run = lambda *a: subprocess.run(list(a), capture_output=True, text=True)
# the narration: phrases cut from one take (word timings from ElevenLabs), each placed on its cue
NV = R.get('vo', {}); CUTS = NV.get('cuts', [])
nar = []
# Split the take at the quietest 10 ms between phrases (measured in the take), not at word times plus margins: the phrases
# often run on with under 0.1 s between them, and fixed margins played the start of the next word twice (a stutter).
# Each phrase is still placed so its first word lands on its cue.
if CUTS:
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(ROOT, NV['take']), '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout
    x = np.frombuffer(raw, np.float32); nf = len(x) // 160
    E = 20 * np.log10(np.sqrt((x[:nf * 160].reshape(nf, 160) ** 2).mean(1) + 1e-12)); E = np.convolve(E, np.ones(3) / 3, 'same'); FLOOR = np.percentile(E, 10)
    quietest = lambda t0, t1: (max(0, int(t0 * 100)) + int(np.argmin(E[max(0, int(t0 * 100)):min(nf - 1, int(t1 * 100) + 1)]))) / 100
    k = int(CUTS[-1][1] * 100)
    while k < nf - 6 and E[k:k + 6].max() > FLOOR + 10: k += 1
    bounds = [quietest(max(0, CUTS[0][0] - 0.25), CUTS[0][0] + 0.02), *[quietest(a[1] - 0.08, b[0] + 0.06) for a, b in zip(CUTS, CUTS[1:])], min(k / 100 + 0.06, CUTS[-1][1] + 0.8, nf / 100)]
for i, (s0, s1, at) in enumerate(CUTS):
    a0, a1 = bounds[i], bounds[i + 1]; d = max(0, at - (s0 - a0))
    nar.append(f'[2:a]atrim={a0}:{a1},asetpts=PTS-STARTPTS,afade=t=in:d=0.008,afade=t=out:st={a1 - a0 - 0.015:.3f}:d=0.015,aresample=48000,aformat=channel_layouts=stereo,'
               f'volume=1.25,{AR},adelay={int(d * 1000)}|{int(d * 1000)},apad=whole_dur={DUR}[n{i}]')
g = [f'[1:a]atrim={A0}:{A1},asetpts=PTS-STARTPTS,afade=t=in:d=0.015,afade=t=out:st={A1 - A0 - 0.05:.3f}:d=0.05,aresample=48000,aformat=channel_layouts=stereo,'
     f'volume=1.35,{AR},adelay={int(AT * 1000)}|{int(AT * 1000)},apad=whole_dur={DUR}[call]', *nar,
     ''.join(f'[n{i}]' for i in range(len(CUTS))) + f'[call]amix=inputs={len(CUTS) + 1}:normalize=0:duration=first[vo]', '[vo]asplit=2[key][vin]',
     '[0:a]aresample=48000,volume=-2dB,equalizer=f=2500:t=q:w=1.2:g=-3[mus]', '[mus][key]sidechaincompress=threshold=0.04:ratio=5:attack=8:release=300[duck]',
     f'[duck][vin]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.84:level=false,atrim=0:{DUR}[out]']
pre, mas = os.path.join(D, 'premaster.wav'), os.path.join(D, 'master.wav')
ins = ['-i', os.path.join(D, 'score.wav'), '-i', GULF] + (['-i', os.path.join(ROOT, NV['take'])] if CUTS else [])
r = run('ffmpeg', '-y', '-v', 'error', *ins, '-filter_complex', ';'.join(g), '-map', '[out]', pre)
if r.returncode: sys.exit(r.stderr)
lufs = lambda f: float([l for l in run('ffmpeg', '-hide_banner', '-i', f, '-af', 'ebur128', '-f', 'null', '-').stderr.splitlines() if l.strip().startswith('I:')][-1].split()[1])
G = -14.0 - lufs(pre) + 0.4
for _ in range(5):
    run('ffmpeg', '-y', '-v', 'error', '-i', pre, '-af', f'acompressor=threshold=-20dB:ratio=2.5:attack=5:release=120,aresample=192000,volume={G:.2f}dB,'
        'alimiter=limit=0.80:attack=2:release=60:level=false,aresample=48000', '-ar', '48000', mas)
    I = lufs(mas)
    if abs(I + 14.0) < 0.25: break
    G += -14.0 - I
out = os.path.join(D, f"SayTamm_Motion{N}_{R['slug']}_{R.get('lang', 'ar').upper()}_9x16.mp4")
r = run('ffmpeg', '-y', '-v', 'error', '-i', os.path.join(D, 'picture.mp4'), '-i', mas, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '320k', '-shortest', '-movflags', '+faststart', out)
if r.returncode: sys.exit(r.stderr)
run('ffmpeg', '-y', '-v', 'error', '-ss', str(M.get('COVER') or 2.0), '-i', out, '-frames:v', '1', '-q:v', '2', os.path.join(D, f"cover_motion{N}_{R['slug']}.jpg"))
for f in (pre, mas): os.remove(f)
print('wrote', out, f'{I:.1f} LUFS')
