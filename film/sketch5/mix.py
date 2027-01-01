#!/usr/bin/env python3
"""Mix and master one of the sketch5 reels: the generated score and the reel's narration.
The narration is one take per reel (it ends on the tagline, «قول. تم.» / "Say it. Tamm it."), cut into phrases,
each placed on its cue from reels.json. The score is ducked under the voice; -14 LUFS integrated, under -1 dBTP
after AAC; writes the MP4 and a cover frame.
Usage (repo root): python3 film/sketch5/mix.py <reel 1..5>"""
import json, os, subprocess, sys
import numpy as np
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
N = sys.argv[1]; R = json.load(open(os.path.join(ROOT, 'film/sketch5/reels.json')))[N]
D = os.path.join(ROOT, 'handover/launch-film/sketch5', R['slug']); M = json.load(open(os.path.join(D, 'meta.json')))
DUR = M['DUR']
AR = 'highpass=f=90,equalizer=f=220:t=q:w=1.2:g=-2,deesser=i=0.35,acompressor=threshold=-24dB:ratio=3:attack=4:release=90:makeup=2,equalizer=f=3200:t=q:w=1.0:g=2'
run = lambda *a: subprocess.run(list(a), capture_output=True, text=True)
CUTS = R['vo']['cuts']
# Where to cut the take. The word timings are close but not exact, and the phrases often run on with under 0.1 s between
# them, so fixed margins round a cut would play the start of the next word twice (it sounds like a stutter). Instead each
# split goes to the quietest 10 ms between the two phrases, found in the take itself: phrase i ends exactly where i+1
# starts, nothing is lost and nothing repeats. The first phrase starts in the silence before it, the last runs to the end
# of its tail. Each phrase is still placed so its first word lands on its cue.
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(ROOT, R['vo']['take']), '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout
x = np.frombuffer(raw, np.float32); nf = len(x) // 160
E = 20 * np.log10(np.sqrt((x[:nf * 160].reshape(nf, 160) ** 2).mean(1) + 1e-12)); E = np.convolve(E, np.ones(3) / 3, 'same'); FLOOR = np.percentile(E, 10)
def quietest(t0, t1):
    i0, i1 = max(0, int(t0 * 100)), min(nf - 1, int(t1 * 100) + 1); return (i0 + int(np.argmin(E[i0:i1]))) / 100
splits = [quietest(a[1] - 0.08, b[0] + 0.06) for a, b in zip(CUTS, CUTS[1:])]
first = quietest(max(0, CUTS[0][0] - 0.25), CUTS[0][0] + 0.02)
k = int(CUTS[-1][1] * 100)
while k < nf - 6 and E[k:k + 6].max() > FLOOR + 10: k += 1
last = min(k / 100 + 0.06, CUTS[-1][1] + 0.8, nf / 100)
bounds = [first, *splits, last]
nar = []
for i, (s0, s1, at) in enumerate(CUTS):
    a0, a1 = bounds[i], bounds[i + 1]; d = max(0, at - (s0 - a0))
    nar.append(f'[1:a]atrim={a0}:{a1},asetpts=PTS-STARTPTS,afade=t=in:d=0.008,afade=t=out:st={a1 - a0 - 0.015:.3f}:d=0.015,aresample=48000,aformat=channel_layouts=stereo,'
               f'volume=1.25,{AR},adelay={int(d * 1000)}|{int(d * 1000)},apad=whole_dur={DUR}[n{i}]')
g = [*nar, ''.join(f'[n{i}]' for i in range(len(CUTS))) + f'amix=inputs={len(CUTS)}:normalize=0:duration=first[vo]', '[vo]asplit=2[key][vin]',
     '[0:a]aresample=48000,volume=-2dB,equalizer=f=2500:t=q:w=1.2:g=-3[mus]', '[mus][key]sidechaincompress=threshold=0.04:ratio=5:attack=8:release=300[duck]',
     f'[duck][vin]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.84:level=false,atrim=0:{DUR}[out]']
pre, mas = os.path.join(D, 'premaster.wav'), os.path.join(D, 'master.wav')
r = run('ffmpeg', '-y', '-v', 'error', '-i', os.path.join(D, 'score.wav'), '-i', os.path.join(ROOT, R['vo']['take']), '-filter_complex', ';'.join(g), '-map', '[out]', pre)
if r.returncode: sys.exit(r.stderr)
lufs = lambda f: float([l for l in run('ffmpeg', '-hide_banner', '-i', f, '-af', 'ebur128', '-f', 'null', '-').stderr.splitlines() if l.strip().startswith('I:')][-1].split()[1])
G = -14.0 - lufs(pre) + 0.4
for _ in range(5):
    run('ffmpeg', '-y', '-v', 'error', '-i', pre, '-af', f'acompressor=threshold=-20dB:ratio=2.5:attack=5:release=120,aresample=192000,volume={G:.2f}dB,'
        'alimiter=limit=0.80:attack=2:release=60:level=false,aresample=48000', '-ar', '48000', mas)
    I = lufs(mas)
    if abs(I + 14.0) < 0.25: break
    G += -14.0 - I
out = os.path.join(D, f"SayTamm_Sketch{N}_{R['slug']}_{R.get('lang', 'ar').upper()}_9x16.mp4")
r = run('ffmpeg', '-y', '-v', 'error', '-i', os.path.join(D, 'picture.mp4'), '-i', mas, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '320k', '-shortest', '-movflags', '+faststart', out)
if r.returncode: sys.exit(r.stderr)
run('ffmpeg', '-y', '-v', 'error', '-ss', str(M.get('COVER') or 2.0), '-i', out, '-frames:v', '1', '-q:v', '2', os.path.join(D, f"cover_sketch{N}_{R['slug']}.jpg"))
for f in (pre, mas): os.remove(f)
print('wrote', out, f'{I:.1f} LUFS')
