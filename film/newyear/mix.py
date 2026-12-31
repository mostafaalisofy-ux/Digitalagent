#!/usr/bin/env python3
"""Score: Mixkit «Be Happy 2» (823, Stock Music Free License, 120 bpm, first beat 0.08 s: cuts fall on beats) plus
synthesised whooshes on the blade wipes and two soft hits; master -14 LUFS / -1 dBTP; joins the rendered parts."""
import os, subprocess, wave
import numpy as np
H = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../handover/launch-film/newyear')); SR = 48000; D = 21.0
rng = np.random.default_rng(7); fx = np.zeros(int(SR * D))
def add(t, a):
    i = int(t * SR); fx[i:i + len(a)] += a[:len(fx) - i]
def whoosh(dur=.45):
    n = int(SR * dur); x = rng.standard_normal(n); k = 14
    x = np.convolve(x, np.ones(k) / k, 'same') - np.convolve(x, np.ones(90) / 90, 'same')
    e = np.sin(np.linspace(0, np.pi, n)) ** 3
    return x * e * .34
def hit(f=70, dur=.7):
    t = np.arange(int(SR * dur)) / SR
    return (np.sin(2 * np.pi * (f * t + 30 * (1 - np.exp(-t * 18)) / 18)) * np.exp(-t * 7) + rng.standard_normal(len(t)) * np.exp(-t * 60) * .25) * .5
for t in (3, 5, 7, 9, 11, 13, 15, 17.5): add(t - .22, whoosh())
add(1.05, hit(90, .5)); add(1.55, hit()); add(16.35, hit(60, 1.0)); add(17.8, hit(80, .6) * .6)
with wave.open(f'{H}/fx.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(fx, -1, 1) * 32767).astype(np.int16).tobytes())
open(f'{H}/parts.txt', 'w').write(''.join(f"file '_part_{i}.mp4'\n" for i in range(4)))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{H}/parts.txt', '-i', f'{H}/stock/m823.mp3', '-i', f'{H}/fx.wav',
    '-filter_complex', f'[1:a]atrim=0.08:{D + .08},asetpts=PTS-STARTPTS,afade=t=out:st={D - 1.2}:d=1.2,volume=0.9[m];[2:a]aformat=channel_layouts=stereo[f];'
    '[m][f]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-2:LRA=11,aresample=192000,alimiter=limit=0.79:level=false,aresample=48000[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k',
    '-t', str(D), '-movflags', '+faststart', f'{H}/SayTamm_NewYear_2027_AR_9x16.mp4'], check=True)
