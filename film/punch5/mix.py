#!/usr/bin/env python3
"""Mix and master one of the punch5 reels: the narration, the library music, the library sound effects and the generated
score (synth hits, beeps, the shared close).
The narration is one take per reel (it ends on the tagline), cut into phrases, each placed on its cue from reels.json.
Music and sound effects come from the reel itself (REEL.music, REEL.sfx, written to meta.json by render.mjs), so picture
and sound share one timeline. Music and score are ducked under the voice; effects are not. -14 LUFS integrated, under
-1 dBTP after AAC; writes the MP4 and a cover frame.
  music: {f, ss (start in the file), at (place in the reel), dur, fi, fo (fades), db}
  music may add stop (s): its last seconds slow to a halt, like a record stopped by hand
  sfx:   [f, at, db, {ss, dur, fo, fi}]   (leading silence in the file is trimmed so the sound lands on `at`)
Usage (repo root): python3 film/punch5/mix.py <reel 1..5>"""
import json, os, subprocess, sys
import numpy as np
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
N = sys.argv[1]; R = json.load(open(os.path.join(ROOT, 'film/punch5/reels.json')))[N]
D = os.path.join(ROOT, 'handover/launch-film/punch5', R['slug']); M = json.load(open(os.path.join(D, 'meta.json')))
AUD = os.path.join(ROOT, 'handover/launch-film/punch5/audio')
DUR = M['DUR']
AR = 'highpass=f=90,equalizer=f=220:t=q:w=1.2:g=-2,deesser=i=0.35,acompressor=threshold=-24dB:ratio=3:attack=4:release=90:makeup=2,equalizer=f=3200:t=q:w=1.0:g=2'
run = lambda *a: subprocess.run(list(a), capture_output=True, text=True)
CUTS = R['vo']['cuts']
# Where to cut the take: each split goes to the quietest 10 ms between two phrases, found in the take itself, so phrase i
# ends exactly where i+1 starts (fixed margins round word times play the next word's start twice: a stutter).
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(ROOT, R['vo']['take']), '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout
x = np.frombuffer(raw, np.float32); nf = len(x) // 160
E = 20 * np.log10(np.sqrt((x[:nf * 160].reshape(nf, 160) ** 2).mean(1) + 1e-12)); E = np.convolve(E, np.ones(3) / 3, 'same'); FLOOR = np.percentile(E, 10)
def quietest(t0, t1):
    i0, i1 = max(0, int(t0 * 100)), min(nf - 1, int(t1 * 100) + 1); return (i0 + int(np.argmin(E[i0:i1]))) / 100
# Two phrases that follow each other in the take share one split. Where the cut leaves words out between them, or the pause
# is long (to be tightened), each gets its own edge: phrase i ends in the quiet after its last word (before the next word of
# the take), phrase i+1 starts in the quiet before its first word (after the previous word of the take).
TW = [(a, b) for _, a, b in R.get('words', [])]
ends, starts = [], []
for a, b in zip(CUTS, CUTS[1:]):
    nxt = min([w0 for w0, _ in TW if w0 > a[1] + 0.005] or [b[0]]); prv = max([w1 for _, w1 in TW if w1 < b[0] - 0.005] or [a[1]])
    if nxt >= b[0] - 0.005 and b[0] - a[1] < 0.9: s = quietest(a[1] - 0.08, b[0] + 0.06); ends.append(s); starts.append(s)
    else: ends.append(quietest(a[1] - 0.06, min(a[1] + 0.25, nxt + 0.03))); starts.append(quietest(max(b[0] - 0.25, prv - 0.03), b[0] + 0.02))
first = quietest(max(0, CUTS[0][0] - 0.25), CUTS[0][0] + 0.02)
k = int(CUTS[-1][1] * 100)
while k < nf - 6 and E[k:k + 6].max() > FLOOR + 10: k += 1
last = min(k / 100 + 0.06, CUTS[-1][1] + 0.8, nf / 100)
edges = list(zip([first, *starts], [*ends, last]))
ins = [os.path.join(D, 'score.wav'), os.path.join(ROOT, R['vo']['take'])]
def inp(f):
    p = os.path.join(AUD, f + '.mp3')
    if p not in ins: ins.append(p)
    return ins.index(p)
g = []
for i, (s0, s1, at) in enumerate(CUTS):
    a0, a1 = edges[i]; d = max(0, at - (s0 - a0))
    g.append(f'[1:a]atrim={a0}:{a1},asetpts=PTS-STARTPTS,afade=t=in:d=0.008,afade=t=out:st={a1 - a0 - 0.015:.3f}:d=0.015,aresample=48000,aformat=channel_layouts=stereo,'
             f'volume=1.25,{AR},adelay={int(d * 1000)}|{int(d * 1000)},apad=whole_dur={DUR}[n{i}]')
g += [''.join(f'[n{i}]' for i in range(len(CUTS))) + f'amix=inputs={len(CUTS)}:normalize=0:duration=first[vo]', '[vo]asplit=2[key][vin]',
      '[0:a]aresample=48000,aformat=channel_layouts=stereo,volume=-2dB,equalizer=f=2500:t=q:w=1.2:g=-3[syn]']
bed = ['[syn]']
def tape_stop(m, i):
    """The segment with its last m['stop'] seconds slowed to a halt (a record stopping: speed and pitch fall together)."""
    sr = 48000; raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(m.get('ss', 0)), '-t', str(m['dur']), '-i', os.path.join(AUD, m['f'] + '.mp3'), '-ac', '2', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True).stdout
    x = np.frombuffer(raw, np.float32).reshape(-1, 2); n0 = max(0, len(x) - int(m['stop'] * sr)); L = int(m['stop'] * sr * 1.6)
    r = (1 - np.linspace(0, 1, L)) ** 1.6; pos = n0 + np.cumsum(r); pos = pos[pos < len(x) - 1]
    tail = np.stack([np.interp(pos, np.arange(len(x)), x[:, c]) for c in (0, 1)], 1) * np.linspace(1, 0.2, len(pos))[:, None]
    y = np.concatenate([x[:n0], tail]).astype('<f4'); p = os.path.join(D, f'_stop{i}.f32'); w = p[:-4] + '.wav'
    y.tofile(p); subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '2', '-i', p, w], check=True); os.remove(p)
    return w, len(y) / sr
tmp = []
for i, m in enumerate(M.get('music', [])):
    fi, fo, dur = m.get('fi', 0.05), m.get('fo', 0.4), m['dur']; ms = int(m['at'] * 1000)
    if m.get('stop'):
        p, dur = tape_stop(m, i); tmp.append(p); ins.append(p); j = len(ins) - 1; src = f'[{j}:a]'; fo = 0.02
    else: j = inp(m['f']); src = f"[{j}:a]atrim={m.get('ss', 0)}:{m.get('ss', 0) + dur},asetpts=PTS-STARTPTS,"
    g.append(f"{src}aresample=48000,aformat=channel_layouts=stereo,"
             f"afade=t=in:d={fi},afade=t=out:st={max(0, dur - fo):.3f}:d={fo},volume={m.get('db', -8)}dB,adelay={ms}|{ms},apad=whole_dur={DUR}[m{i}]")
    bed.append(f'[m{i}]')
g += [''.join(bed) + f'amix=inputs={len(bed)}:normalize=0:duration=first,equalizer=f=2800:t=q:w=1.0:g=-2[bed]',
      '[bed][key]sidechaincompress=threshold=0.03:ratio=6:attack=10:release=320[duck]']
fx = []
for i, s in enumerate(M.get('sfx', [])):
    f, at, db = s[0], s[1], s[2]; o = s[3] if len(s) > 3 else {}; j = inp(f); ms = int(max(0, at) * 1000)
    trim = f"atrim=start={o.get('ss', 0)}" + (f":end={o.get('ss', 0) + o['dur'] + 0.3}" if 'dur' in o else '') + ',asetpts=PTS-STARTPTS,'
    fade = (f"afade=t=out:st={max(0, o['dur'] - o.get('fo', 0.2)):.3f}:d={o.get('fo', 0.2)}," if 'dur' in o else '') + (f"afade=t=in:d={o['fi']}," if 'fi' in o else '')
    g.append(f'[{j}:a]{trim}silenceremove=start_periods=1:start_threshold=-50dB,aresample=48000,aformat=channel_layouts=stereo,{fade}'
             f'volume={db}dB,adelay={ms}|{ms},apad=whole_dur={DUR}[s{i}]')
    fx.append(f'[s{i}]')
if fx: g.append(''.join(fx) + f'amix=inputs={len(fx)}:normalize=0:duration=first[fx]')
g.append(f"[duck][vin]{'[fx]' if fx else ''}amix=inputs={3 if fx else 2}:normalize=0:duration=first,alimiter=limit=0.84:level=false,atrim=0:{DUR}[out]")
pre, mas = os.path.join(D, 'premaster.wav'), os.path.join(D, 'master.wav')
cmd = ['ffmpeg', '-y', '-v', 'error']
for f in ins: cmd += ['-i', f]
r = run(*cmd, '-filter_complex', ';'.join(g), '-map', '[out]', pre)
if r.returncode: sys.exit(r.stderr)
lufs = lambda f: float([l for l in run('ffmpeg', '-hide_banner', '-i', f, '-af', 'ebur128', '-f', 'null', '-').stderr.splitlines() if l.strip().startswith('I:')][-1].split()[1])
G = -14.0 - lufs(pre) + 0.4
for _ in range(5):
    run('ffmpeg', '-y', '-v', 'error', '-i', pre, '-af', f'acompressor=threshold=-20dB:ratio=2.5:attack=5:release=120,aresample=192000,volume={G:.2f}dB,'
        'alimiter=limit=0.80:attack=2:release=60:level=false,aresample=48000', '-ar', '48000', mas)
    I = lufs(mas)
    if abs(I + 14.0) < 0.25: break
    G += -14.0 - I
out = os.path.join(D, f"SayTamm_Punch{N}_{R['slug']}_{R.get('lang', 'ar').upper()}_9x16.mp4")
r = run('ffmpeg', '-y', '-v', 'error', '-i', os.path.join(D, 'picture.mp4'), '-i', mas, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '320k', '-shortest', '-movflags', '+faststart', out)
if r.returncode: sys.exit(r.stderr)
run('ffmpeg', '-y', '-v', 'error', '-ss', str(M.get('COVER') or 2.0), '-i', out, '-frames:v', '1', '-q:v', '2', os.path.join(D, f"cover_punch{N}_{R['slug']}.jpg"))
for f in (pre, mas, *tmp): os.remove(f)
print('wrote', out, f'{I:.1f} LUFS')
