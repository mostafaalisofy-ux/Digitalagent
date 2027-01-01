#!/usr/bin/env python3
"""Sound (repo root): Mixkit «Aerobic Fashion» (129, Stock Music Free License, 120.0 bpm, first beat at 0.159 s) cut on its own beats so the drop (beat 32) falls on the
first cut at 2.5 s and its second section (beat 64) on the wall at 18.5 s; half a beat of silence, then the lock at 21.0 over the track's breakdown.
On top, synthesised effects that follow the picture. Master about -14 LUFS / -1 dBTP. Joins the picture parts. --tall for 9:16."""
import glob, os, subprocess, sys, wave
import numpy as np
H = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../handover/launch-film/motionreel')); SR = 48000; D = 25.0; rng = np.random.default_rng(45); N = int(SR * (D + 2)); fx = np.zeros((N, 2)); TALL = '--tall' in sys.argv
os.makedirs(f'{H}/audio', exist_ok=True); M = f'{H}/audio/m129.mp3'
if not os.path.exists(M): subprocess.run(['curl', '-s', '-A', 'Mozilla/5.0', '-o', M, 'https://assets.mixkit.co/music/129/129.mp3'], check=True)
raw = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', M, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).reshape(-1, 2).astype(float)
beat = lambda k: .159 + k * .5
def add(t, a, g=1., pan=0.):
    i = int(round(t * SR)); j = max(0, -i); i = max(0, i); a = a[j:j + N - i]; a = a if a.ndim == 2 else np.stack([a * min(1, 1 - pan), a * min(1, 1 + pan)], 1); fx[i:i + len(a)] += a * g
def band(n, lo, hi):
    X = np.fft.rfft(rng.standard_normal(n)); f = np.fft.rfftfreq(n, 1 / SR); X *= 1 / (1 + (lo / np.maximum(f, 1)) ** 4) / (1 + (f / hi) ** 4); x = np.fft.irfft(X, n); return x / np.abs(x).max()
T = lambda d: np.arange(int(SR * d)) / SR
def whoosh(d=.6, lo=300, hi=3000, pk=.6, pan=1):
    t = np.linspace(0, 1, int(SR * d)); e = np.where(t < pk, (t / pk) ** 2.6, ((1 - t) / (1 - pk)) ** 1.8); x = band(len(t), lo, hi) * e; k = np.linspace(-.6, .6, len(t)) * pan; return np.stack([x * (1 - k) * .7, x * (1 + k) * .7], 1)
def hit(f=52, d=1.1, tr=.3): t = T(d); return np.sin(2 * np.pi * (f * t + 30 * (1 - np.exp(-t * 22)) / 22)) * np.exp(-t * 4.4) * .85 + band(len(t), 900, 8000) * np.exp(-t * 75) * tr
def thump(f=90, d=.3): t = T(d); return np.sin(2 * np.pi * (f * t + 22 * (1 - np.exp(-t * 40)) / 40)) * np.exp(-t * 16) + band(len(t), 1500, 9000) * np.exp(-t * 160) * .25
def tick(f=2100, d=.09): t = T(d); return np.sin(2 * np.pi * f * t) * np.exp(-t * 75) * .5 + band(len(t), 3000, 12000) * np.exp(-t * 220) * .6
def blip(f, d=.22): t = T(d); return (np.sin(2 * np.pi * f * t) + .35 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 20) * (1 - np.exp(-t * 900))
def slice_(d=.5): t = T(d); return band(len(t), 3500, 14000) * np.exp(-((t - .1) / .035) ** 2) + (np.sin(2 * np.pi * 3320 * t) + .6 * np.sin(2 * np.pi * 5170 * t) + .4 * np.sin(2 * np.pi * 7430 * t)) * np.where(t > .1, np.exp(-(t - .1) * 13), 0) * .16
def riser(d=1.): t = np.linspace(0, 1, int(SR * d)); return band(len(t), 1200, 10000) * t ** 3 * .6
def rattle(d, n, shape):  # the tiles: hundreds of small clicks with the density of the wave
    a = np.zeros((int(SR * (d + .1)), 2))
    for _ in range(n):
        t = np.clip(rng.beta(*shape), 0, 1) * d; c = tick(rng.uniform(1300, 3600), .035) * rng.uniform(.3, 1); i = int(t * SR); k = rng.uniform(-.8, .8); a[i:i + len(c), 0] += c * (1 - k) / 2; a[i:i + len(c), 1] += c * (1 + k) / 2
    return a
# 1 Say it
for i in range(5): add(i * .2, thump(110 + 14 * i), .62, (-.4, -.2, 0, .2, .4)[i]); add(i * .2, tick(1500 + 260 * i), .3)
for t in (1.0, 1.25): add(t, thump(84, .35), .6)
add(1.45, whoosh(.5, 300, 3500, .75), .5); add(1.5, riser(1.0), .34); add(2.02, whoosh(.3, 500, 4000, .5, -1), .4); add(2.33, slice_(), .75); add(2.5, hit(48, 1.3, .5), .95); add(2.5, whoosh(.7, 200, 2600, .15), .6)
# 2 Shape it: the ball, the pops, the extrusion
for t, f in ((3.0, 150), (3.5, 170), (4.0, 190)): add(t, thump(f, .22), .6)
for i in range(7): add(3.02 + abs(i - 3) * .028 + .006 * i, blip([523, 587, 659, 784, 880, 988, 1175][i]), .13, (i - 3) * .2)
add(3.44, whoosh(.3, 700, 4200), .26); add(3.94, whoosh(.4, 600, 4800), .34); add(4.5, blip(1319, .4), .2); add(4.5, hit(56, 1.0, .3), .75)
for i in range(7): add(4.5 + i * .035, thump(70 + 9 * i, .25), .3, (i - 3) * .2)
add(4.5, whoosh(.9, 200, 2000, .3), .45); add(5.0, thump(80), .4); add(5.5, thump(76), .4); add(5.95, whoosh(.6, 150, 2400, .9), .85); add(6.5, hit(40, 1.2, .1), .55)
# 3 Build it
add(6.5, whoosh(1.9, 250, 1800, .35), .36); add(7.5, riser(1.0), .3)
for i in range(18): add(7.55 + .9 * (i / 18) ** .7, tick(rng.uniform(1700, 3200)), .2 + .02 * i, rng.uniform(-.7, .7))
add(8.5, hit(50, 1.2, .5), .95); add(8.5, tick(900, .2), .6)
for t in (9.25, 9.5, 9.75): add(t, slice_(.3), .3, .4 if t != 9.5 else -.4); add(t, thump(95, .2), .45)
add(9.9, whoosh(.62, 250, 3600, .88), .85); add(10.25, slice_(.4), .35)
# 4 Launch it
add(10.5, hit(50, 1.3, .5), .95); add(10.45, whoosh(.9, 300, 4200, .2, -1), .55)
for i in range(14): add(10.5 + i * .03, tick(1400 + 90 * i, .05), .16, rng.uniform(-.8, .8))
add(12.5, hit(58, .8, .3), .55); add(12.4, whoosh(1.1, 200, 2400, .4), .42); add(13.5, riser(1.0), .3); add(13.75, whoosh(1.1, 250, 5200, .68), 1.0)
# 5 Measure it: the bars, then the climb
add(14.55, hit(54, .9, .3), .6)
for j, t in enumerate((15, 15.5, 16)):
    for i in range(6): add(t + i * .018, thump(120 + 24 * ((i * 3 + j * 2) % 6), .16), .2, (i - 2.5) * .25)
for i in range(10): add(16.5 + i * .035, blip(330 * 2 ** ([0, 2, 4, 5, 7, 9, 11, 12, 14, 16][i] / 12), .3), .17, (i - 4.5) * .14)
t = T(.95); add(16.93, np.sin(2 * np.pi * np.cumsum(330 * 2 ** (1.6 * (t / .95) ** 1.5)) / SR) * np.sin(np.pi * np.clip(t / .95, 0, 1)) ** .6, .1); add(17.8, blip(1319, .5), .26); add(17.9, riser(.6), .28)
# 6 the wall
for t, d, n, s in ((18.5, .42, 260, (1.4, 1.6)), (19.0, .42, 260, (1.6, 1.3)), (19.75, .5, 260, (1.3, 1.9))): add(t, rattle(d, n, s), .32); add(t, whoosh(d + .12, 500, 5000, .5, 1 if t != 19 else -1), .36)
add(18.5, hit(50, 1.0, .5), .85); add(19.0, thump(80), .5); add(19.75, thump(74), .5)
# 7 Tamm it: silence, a breath, the lock
add(20.5, blip(440, .5), .16); add(20.5, whoosh(.5, 200, 1300, .8, -1), .3); add(20.86, whoosh(.16, 600, 6000, .9), .7)
t = T(2.6); ch = sum(np.sin(2 * np.pi * f * t + i) * np.exp(-t * (1.5 + .25 * i)) for i, f in enumerate((146.8, 220, 293.7, 370, 440, 659.3))) * (1 - np.exp(-t * 400)); add(21, hit(44, 2.0, .7), 1.25); add(21, ch, .11); add(21, slice_(.9), .5); add(21, thump(60, .5), .7)
add(21.9, whoosh(.6, 300, 2400, .5), .22); add(22.0, tick(1500), .26); add(22.0, thump(100), .34); add(22.5, tick(1900), .28); add(22.5, hit(62, .9, .2), .5); add(23.0, tick(2300), .16); add(23.22, tick(2500), .14)
# music
mus = np.zeros((N, 2))
def put(t, a, b, g=1., fi=.004, fo=.01):
    i0 = int(round(a * SR)); x = raw[i0:int(round(b * SR))].copy() * g; n = len(x); f = int(fi * SR); q = int(fo * SR); x[:f] *= np.linspace(0, 1, f)[:, None]; x[n - q:] *= np.linspace(1, 0, q)[:, None] ** 1.5; i = int(round(t * SR)); mus[i:i + n] += x[:N - i]
put(0, beat(27), beat(32), 1.25); put(2.5, beat(32), beat(68), .92, .002, .05); put(21.0, beat(96), beat(104), .8, .002, 1.1)
duck = np.ones(N)
for t, k in ((2.5, .35), (8.5, .3), (10.5, .3), (18.5, .3)): i = int(t * SR); n = int(.16 * SR); duck[i:i + n] *= 1 - k * np.exp(-np.arange(n) / SR * 22)
mix = mus * duck[:, None] + fx * .5; mix = mix[:int(D * SR)]; f = int(.5 * SR); mix[-f:] *= np.linspace(1, 0, f)[:, None]; mix = np.tanh(mix * .92) / .92
with wave.open(f'{H}/work/mix.wav', 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix * .7, -1, 1) * 32767).astype('<i2').tobytes())
def loud(p, extra=''): r = subprocess.run(['ffmpeg', '-hide_banner', '-i', p, '-af', f'{extra}ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr; s = r[r.rindex('Summary:'):]; return float(s.split('I:')[1].split()[0]), float(s.split('Peak:')[1].split()[0])
i0, _ = loud(f'{H}/work/mix.wav'); g = -14 - i0
for _ in range(4):
    af = f'volume={g:.2f}dB,aresample=192000,alimiter=limit=0.84:attack=2:release=60:level=false,aresample=48000'; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{H}/work/mix.wav', '-af', af, f'{H}/work/master.wav'], check=True); i1, pk = loud(f'{H}/work/master.wav'); g += (-14 - i1)
print('loudness', i1, 'LUFS, peak', pk, 'dBTP')
if '--sound' in sys.argv: sys.exit()
tag = '916' if TALL else ''; parts = sorted(glob.glob(f'{H}/_part{tag}_*.mp4')); assert len(parts) == 25, len(parts); open(f'{H}/parts.txt', 'w').write(''.join(f"file '{os.path.basename(p)}'\n" for p in parts))
out = f'{H}/SayTamm_Motion_Showreel_{"9x16" if TALL else "16x9"}.mp4'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{H}/parts.txt', '-i', f'{H}/work/master.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '320k', '-t', str(D), '-movflags', '+faststart', out], check=True); print(out)
