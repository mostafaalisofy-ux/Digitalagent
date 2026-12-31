#!/usr/bin/env python3
"""Sound: Mixkit «Motivating Mornings» (33, Stock Music Free License, 120 bpm; its drop at 12.12 s falls on the launch at 12.0), the room and
paper sound of the Gemini clips following the same time map as the picture, and synthesised folds, whooshes and hits. -14 LUFS, then joins the parts."""
import glob, os, subprocess, sys, wave
import numpy as np
H = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../handover/launch-film/paperplane')); SR = 48000; D = 32.0; rng = np.random.default_rng(27); fx = np.zeros((int(SR * (D + 2)), 2))
def add(t, a, g=1., pan=0.):
    i = int(t * SR); a = a[:len(fx) - i]; a = a if a.ndim == 2 else np.stack([a * min(1, 1 - pan), a * min(1, 1 + pan)], 1); fx[i:i + len(a)] += a * g
def band(n, lo, hi):
    X = np.fft.rfft(rng.standard_normal(n)); f = np.fft.rfftfreq(n, 1 / SR); X *= 1 / (1 + (lo / np.maximum(f, 1)) ** 4) / (1 + (f / hi) ** 4); x = np.fft.irfft(X, n); return x / np.abs(x).max()
def whoosh(dur=0.6, lo=300, hi=2600, pk=0.6):
    n = int(SR * dur); t = np.linspace(0, 1, n); e = np.where(t < pk, (t / pk) ** 2.4, ((1 - t) / (1 - pk)) ** 1.6); x = band(n, lo, hi) * e; k = np.linspace(-.5, .5, n); return np.stack([x * (1 - k) * .7, x * (1 + k) * .7], 1)
def hit(f=58, dur=1.1, tr=0.25):
    t = np.arange(int(SR * dur)) / SR; return np.sin(2 * np.pi * (f * t + 26 * (1 - np.exp(-t * 20)) / 20)) * np.exp(-t * 4.6) * .8 + band(len(t), 800, 7000) * np.exp(-t * 70) * tr
def fold():  # the slide of the crease, then its crisp edge
    n = int(SR * .5); t = np.arange(n) / SR; c = .4; s = band(n, 1500, 7500) * np.exp(-((t - c + .13) / .1) ** 2) * (.7 + .3 * np.sign(np.sin(2 * np.pi * 47 * t + 3 * np.sin(31 * t)))) * .35
    e = np.where(t >= c - .012, np.exp(-np.maximum(t - c + .012, 0) * 48), 0); return s + band(n, 900, 9000) * e * .8 + np.sin(2 * np.pi * 180 * t) * e * .28
def riser(dur=1.4):
    n = int(SR * dur); t = np.linspace(0, 1, n); return band(n, 1200, 9000) * t ** 3 * .5
for i, t in enumerate((8.75, 9.5, 10.25, 11.0)): add(t - .4, fold(), .62, (.3, -.3, 0, 0)[i])
add(10.62, riser(), .4); add(11.55, whoosh(.95, 200, 2200, .5), .9); add(12, hit(52, 1.4), .8)
for t in (13.5, 15.0, 16.5): add(t - .3, whoosh(.55), .34)
add(17.25, riser(.75), .32); add(18, hit(48, 1.6, .35), .85); add(18, whoosh(1.5, 150, 1500, .08), .5)
for t in (22, 26): add(t - .33, whoosh(.6, 250, 3200, .55), .62)
add(24.45, band(int(SR * .25), 700, 5000) * np.exp(-np.arange(int(SR * .25)) / SR * 30), .2); add(26.3, whoosh(.78, 400, 3800, .88), .75); add(27, hit(55, 1.6, .5), .95); add(28.0, hit(80, .5, .1), .3); add(28.22, hit(70, .6, .1), .4)
with wave.open(f'{H}/work/fx.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(fx, -1, 1) * 32767).astype('<i2').tobytes())
TAG = '45' if '--feed' in sys.argv else ''  # the 4:5 cut
parts = sorted(glob.glob(f'{H}/_part{TAG}_*.mp4')); open(f'{H}/parts.txt', 'w').write(''.join(f"file '{os.path.basename(p)}'\n" for p in parts))
fc = ('[1:a]atrim=0.12:32.12,asetpts=PTS-STARTPTS,volume=\'if(lt(t,8),0.62,if(lt(t,12),0.8,1))\':eval=frame,afade=t=in:d=0.25,afade=t=out:st=29.9:d=2.1[m];'
      '[2:a]asplit=3[a1][a2][a3];[a1]atrim=0.35:4.95,asetpts=PTS-STARTPTS[x1];[a2]atrim=4.95:9.96,asetpts=PTS-STARTPTS,atempo=1.47,afade=t=out:st=3:d=0.45[x2];[a3]anullsink;[x1][x2]concat=n=2:v=0:a=1,volume=1.5,apad[g1];'
      '[3:a]asplit=2[b1][b2];[b1]atrim=0.35:4.35,asetpts=PTS-STARTPTS,afade=t=in:d=0.1,afade=t=out:st=3.6:d=0.4,adelay=18000|18000[y1];[b2]atrim=5.3:9.3,asetpts=PTS-STARTPTS,afade=t=in:d=0.2,afade=t=out:st=3.5:d=0.5,adelay=22000|22000[y2];[y1][y2]amix=inputs=2:normalize=0,volume=0.6,apad[g2];'
      '[4:a]volume=0.9[f];[m][g1][g2][f]amix=inputs=4:normalize=0:duration=shortest,atrim=0:32,loudnorm=I=-15:TP=-2:LRA=14,aresample=192000,alimiter=limit=0.8:level=false,aresample=48000[a]')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{H}/parts.txt', '-i', f'{H}/src/m33.mp3', '-i', f'{H}/src/g1.mp4', '-i', f'{H}/src/g2.mp4', '-i', f'{H}/work/fx.wav', '-filter_complex', fc,
    '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-t', str(D), '-movflags', '+faststart', f'{H}/SayTamm_PaperPlane_2027_AR_{"4x5" if TAG else "9x16"}.mp4'], check=True)
