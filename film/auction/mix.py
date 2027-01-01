# Score (Mixkit «Pop 09», m702) + synthesised effects on the picture's cues, mastered to -14 LUFS, then joined with the four picture parts. Run from repo root.
import subprocess, wave
import numpy as np
H = 'handover/launch-film/auction'; A = 'handover/launch-film/punch5/audio'; SR = 48000; D = 30; N = SR * D
def load(p, start=0.0, dur=None):
    c = ['ffmpeg', '-v', 'error', '-ss', str(start), '-i', p] + (['-t', str(dur)] if dur else []) + ['-ac', '2', '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.run(c, capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()
mix = np.zeros((N, 2), np.float32)
def put(x, t, g=1.0):
    i = int(t * SR); n = min(len(x), N - i)
    if n > 0: mix[i:i + n] += x[:n] * g
rng = np.random.default_rng(7)
def tt(d): return np.arange(int(d * SR)) / SR
def st(x): return np.repeat(x[:, None], 2, 1).astype(np.float32)
def tick(f=2200, d=.05): t = tt(d); return st(np.sin(2 * np.pi * f * t) * np.exp(-t * 90))
def coin(f): t = tt(.35); return st((np.sin(2 * np.pi * f * t) + .6 * np.sin(2 * np.pi * f * 2.76 * t)) * np.exp(-t * 16) * .6)
def whoosh(d, up=True):
    n = int(d * SR); x = rng.standard_normal(n); k = np.linspace(0, 1, n); k = k if up else k[::-1]; y = np.zeros(n); a = 0.0
    for i in range(n): a += (x[i] - a) * (.01 + .25 * k[i] ** 2); y[i] = a
    return st(y * np.sin(np.pi * np.linspace(0, 1, n)) ** 2)
def gavel():
    t = tt(.6); knock = np.sin(2 * np.pi * 190 * t) * np.exp(-t * 22) + .5 * np.sin(2 * np.pi * 520 * t) * np.exp(-t * 45) + rng.standard_normal(len(t)) * np.exp(-t * 160) * .7
    return st(knock + .8 * np.sin(2 * np.pi * 55 * t) * np.exp(-t * 8))
def tone(f, d=.5): t = tt(d); return st(np.sin(2 * np.pi * f * t) * np.exp(-t * 7) * np.minimum(1, t * 200))
# score: ducked for the freeze and before the gavel
m = load(f'{A}/m702.mp3', 0, D); env = np.ones(len(m), np.float32); t = np.arange(len(m)) / SR
for a, b, g in [(1.5, 2.9, .12), (11.2, 13.0, .35), (16.5, 17.0, .05), (21.1, 22.3, .3)]: env *= 1 - (1 - g) * np.clip((t - a) / .12, 0, 1) * np.clip((b - t) / .2, 0, 1)
env *= np.clip((D - t) / 1.8, 0, 1); m /= max(np.sqrt(np.mean(m ** 2)), 1e-6) * 7; put(m * env[:, None], 0)
for i in range(7): put(tick(1500 + 60 * i), .12 + i * .2, .18)  # scroll
put(whoosh(.5, False), 1.35, .5); put(tone(90, .9), 1.5, .6); put(whoosh(.8), 2.35, .6)
for a in (3.3, 3.55): put(tone(140, .3), a, .35)
for i in range(9): put(tick(900 + 140 * (i % 3), .07), 5.1 + i * .33, .22)  # bids
for i in range(46): put(coin(2300 + 500 * rng.random()), 9.1 + i * .038, .09)
put(tone(311, .35), 11.3, .25); put(tone(233, .7), 11.6, .3); put(whoosh(.5, False), 11.5, .35)
for i, f in enumerate((523, 659, 784)): put(tone(f, .8), 13.2 + i * .09, .22)
put(gavel(), 17.0, .95); put(load(f'{A}/s961.mp3'), 17.15, .3)
for a in (18.8, 24.8): put(whoosh(.45), a, .5)
for i, a in enumerate((20.2, 22.4, 23.6)): put(whoosh(.5), a, .3); put(tone(440 * 2 ** (i * 2 / 12), .35), a + .6, .18)
for i in range(7): put(tick(700, .04), 21.15 + i * .16, .2)  # loading
for i, f in enumerate((784, 1047)): put(tone(f, .7), 25.4 + i * .12, .3)
put(load(f'{A}/s485.mp3', 0, 2.2) * np.linspace(1, 0, int(2.2 * SR))[:, None][:int(2.2 * SR)], 25.5, .22)
put(gavel(), 27.25, .45); put(tone(392, 1.6), 27.9, .16); put(tone(587, 1.6), 27.95, .12)
with wave.open(f'{H}/work/mix.wav', 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix * .7, -1, 1) * 32767).astype('<i2').tobytes())
def loud(p):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', p, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr; s = r[r.rindex('Summary:'):]
    return float(s.split('I:')[1].split()[0]), float(s.split('Peak:')[1].split()[0])
g = -14 - loud(f'{H}/work/mix.wav')[0]
for _ in range(4):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{H}/work/mix.wav', '-af', f'volume={g:.2f}dB,aresample=192000,alimiter=limit=0.84:attack=2:release=60:level=false,aresample=48000', f'{H}/work/master.wav'], check=True)
    i1, pk = loud(f'{H}/work/master.wav'); g += -14 - i1
print('loudness', i1, 'LUFS, peak', pk, 'dBTP')
open(f'{H}/work/parts.txt', 'w').write(''.join(f"file '../_part_{k}.mp4'\n" for k in range(4)))
out = f'{H}/SayTamm_Auction_9x16.mp4'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{H}/work/parts.txt', '-i', f'{H}/work/master.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-t', str(D), '-movflags', '+faststart', out], check=True); print(out)
