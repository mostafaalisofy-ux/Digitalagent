#!/usr/bin/env python3
"""SayTamm master brand reveal: the score, synthesised from scratch (no samples, no licences), on the picture's own timing (timing.json).
01 a low ambient bed, soft clicks as the grid's intersections appear, a drafting hiss for the 45° line.
02 four rhythmic impacts, one per discipline, each with its own entrance (ticks for STRATEGY, a swirl for CREATIVE, converging echoes
   for MEDIA, digital blips for TECHNOLOGY), climbing D – F# – A – D.
03 a pulse that accelerates and a riser under the convergence, cut dead into near-silence before the reveal.
04 a caret tick, a breath as the T forms, a drafting hiss, the blade's whoosh, then the lock: a deep sub, a tight transient and a warm
   D add9 chord, and a small metallic ping just after.
05 the chord resolves under a low pad; two soft touches for the English and Arabic lines; the tail fades into the end card.
Output: handover/launch-film/reveal/audio/reveal.wav, 48 kHz / 24-bit, two-pass loudnorm to -14 LUFS integrated, -1 dBTP.
Voices are shared with the sonic logo (film/logo/sound.py) so the film and the logo sound like one brand."""
import json, os, subprocess, sys
import numpy as np
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(ROOT, 'film/logo'))
import sound as V   # tick, fm_ep, bell, sub_drop, transient, swept_noise, room, band, hp, lp, place, tt, SR
SR = V.SR; place, tt = V.place, V.tt
OUT = os.path.join(ROOT, 'handover/launch-film/reveal/audio'); os.makedirs(OUT, exist_ok=True)
T = json.load(open(os.path.join(HERE, 'timing.json'), encoding='utf-8'))
rng = np.random.default_rng(2026)
HIT = T['BLADE'] + T['T1']

def sub(tau=0.22, f0=120, f1=46, dur=1.4):
    t = tt(dur); f = f1 + (f0 - f1) * np.exp(-t / 0.055); ph = 2 * np.pi * np.cumsum(f) / SR
    s = np.sin(ph) + 0.18 * np.sin(2 * ph); s *= (1 - np.exp(-t / 0.002)) * np.exp(-t / tau)
    return np.tanh(1.6 * s) / np.tanh(1.6)

def blip(f, dur=0.03, level=0.1):
    t = tt(dur); return np.sin(2 * np.pi * f * t) * np.exp(-t / (dur / 4)) * (1 - np.exp(-t / 0.0008)) * level

def metal(f=2093.0, dur=0.6):
    """A small inharmonic metallic ping (struck plate partials)."""
    t = tt(dur); x = sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t / d) for r, a, d in [(1, 1, 0.20), (2.76, 0.55, 0.12), (5.40, 0.35, 0.07), (8.93, 0.2, 0.04)])
    return x * (1 - np.exp(-t / 0.0006))

def whoosh(d, f0, f1, seed, shape=2.0):
    return V.swept_noise(d, f0, f1, 0.5, env=lambda u: np.sin(np.pi * np.clip(u, 0, 1)) ** shape, seed=seed)

def score():
    D = T['DUR']; N = int((D + 0.1) * SR)
    dry, wet = np.zeros((2, N)), np.zeros((2, N))
    # ---------- 01: bed (0 – 11.85), clicks, drafting hiss ----------
    bt = tt(11.85)
    env = np.clip(bt / 1.6, 0, 1) ** 2 * (1 + 0.5 * np.clip((bt - 7.0) / 4.8, 0, 1))
    pad = (np.sin(2 * np.pi * 73.42 * bt) + 0.6 * np.sin(2 * np.pi * 110.0 * bt + 0.3) + 0.25 * np.sin(2 * np.pi * 146.83 * bt)) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.23 * bt))
    tex = V.lp(rng.standard_normal(bt.size), 380, 2) * 1.6
    bed = (pad * 0.026 + tex * 0.014) * env
    k = int(0.02 * SR); bed[-k:] *= np.linspace(1, 0, k)
    place(dry, np.stack([bed, np.roll(bed, 240)]), 0.0)
    for i in range(9): place(dry, V.tick(0.045, 2600 + 900 * rng.random()), 0.95 + 0.04 * i + rng.uniform(-0.01, 0.01), pan=rng.uniform(-0.6, 0.6))
    gd = 0.8; place(dry, V.band(rng.standard_normal(int(gd * SR)), 5000, 11000, 2) * np.sin(np.pi * np.linspace(0, 1, int(gd * SR))) * 0.03, 1.5, pan=0.3)
    place(dry, V.tick(0.10, 3000), T['NIR'][0], pan=-0.4)
    # ---------- 02: four disciplines ----------
    notes = [146.83, 185.00, 220.00, 293.66]
    for k, tS in enumerate(T['WS']):
        tL = tS + T['WLAND']; tX = tL + T['WEXIT']; n = len(T['words'][k])
        place(dry, sub(0.14, 110, 50) * 0.22, tL)
        place(dry, V.transient() * 0.34, tL, pan=[-0.2, 0.2, -0.1, 0.1][k])
        place(wet, V.fm_ep(notes[k], 1.6, 0.9, 0.7) * 0.11, tL, pan=[-0.25, 0.25, -0.15, 0.15][k])
        place(wet, V.bell(notes[k] * 4, 1.2, 0.5) * 0.025, tL + 0.004)
        if k == 0:     # plotted: a rule, then a tick as each letter lands
            place(dry, V.band(rng.standard_normal(int(0.16 * SR)), 3000, 9000, 2) * np.linspace(0.3, 1, int(0.16 * SR)) * 0.03, tS)
            for i in range(n): place(dry, V.tick(0.09, 3400), tS + 0.05 + (i / (n - 1)) * 0.10 + 0.07, pan=-0.5 + i / (n - 1))
        elif k == 1:   # composed: a swirl that pulls in
            w = whoosh(0.32, 400, 3200, 41, 1.5); pans = np.linspace(0.7, -0.1, w.size); a = (pans + 1) * np.pi / 4
            place(dry, np.stack([w * np.cos(a), w * np.sin(a)]), tS, gain=0.12)
        elif k == 2:   # reach: echoes that converge
            for j, dt in enumerate([0.0, 0.11, 0.19, 0.245, 0.28]): place(dry, V.tick(0.05 + 0.02 * j, 1800 + 200 * j), tS + dt, pan=(-1) ** j * 0.4 * (1 - j / 5))
        else:          # rendered: one blip per cell
            for i in range(n): place(dry, blip(2200 + 140 * i, 0.025, 0.05), tS + i * 0.018, pan=-0.4 + 0.8 * i / (n - 1))
        place(dry, whoosh(T['WEXD'], 1800, 500, 50 + k, 2.5), tX, pan=[-0.6, 0.6, -0.6, 0.6][k], gain=0.035)
    # ---------- 03: split, pulse, convergence, riser, cut ----------
    for k, p in enumerate([0.7, 0.3, -0.7, -0.3]): place(dry, whoosh(1.1, 300, 1200, 60 + k, 2.0), T['SPLIT'] + 0.08 * k, pan=p, gain=0.03)
    tp, iv = T['SPLIT'], 0.5
    while tp < T['RETRACT'][1] - 0.05:
        u = (tp - T['SPLIT']) / (T['RETRACT'][1] - T['SPLIT'])
        place(dry, sub(0.07, 95, 48, 0.4) * (0.06 + 0.08 * u), tp)
        place(dry, V.tick(0.03 + 0.03 * u, 1400), tp, pan=0.0)
        tp += iv; iv = max(0.11, iv * 0.9)
    place(dry, whoosh(1.5, 250, 1600, 70, 1.6), T['CONV'], gain=0.045)
    place(wet, V.bell(587.33, 2.0, 1.0) * 0.04, T['ANCHOR'][0] + 0.1, pan=0.2)
    place(dry, V.tick(0.08, 3000), T['ONE'][0], pan=0.45)
    rd = T['RETRACT'][1] - 9.0
    riser = V.swept_noise(rd, 300, 7000, 0.45, env=lambda u: np.clip(u, 0, 1) ** 2.4, seed=80)
    rt = tt(rd); tone = np.sin(2 * np.pi * np.cumsum(146.83 * 2 ** (2 * rt / rd)) / SR) * (rt / rd) ** 3
    r = riser * 0.06 + tone * 0.022; k2 = int(0.012 * SR); r[-k2:] *= np.linspace(1, 0, k2)
    place(dry, r, 9.0)
    # ---------- 04: the reveal ----------
    place(dry, V.tick(0.18, 3000), T['caret'][0], pan=-0.05)
    sw = T['dS'] + T['dB'] + 0.15
    place(dry, V.swept_noise(sw, 500, 3200, 0.55, env=lambda u: np.sin(np.pi * np.clip(u, 0, 1)) ** 1.5, seed=11), T['SAY'] - 0.05, gain=0.06)
    place(wet, V.bell(1760.0, 1.6, 0.7) * 0.045, T['SAY'] + 0.02, pan=0.1)
    place(wet, V.fm_ep(440.0, 1.4, 0.5, 0.6) * 0.05, T['SAY'] + 0.02, pan=-0.1)
    gd = T['G1'] - T['G0']; place(dry, V.band(rng.standard_normal(int(gd * SR)), 5000, 11000, 2) * np.sin(np.pi * np.linspace(0, 1, int(gd * SR))) * 0.03, T['G0'], pan=-0.25)
    wd = 0.36; w = V.swept_noise(wd, 240, 2600, 0.5, env=lambda u: np.clip(u, 0, 1) ** 2.2, seed=21); k3 = int(0.012 * SR); w[-k3:] *= np.linspace(1, 0, k3)
    pans = np.linspace(-0.75, 0.05, w.size); a = (pans + 1) * np.pi / 4
    place(dry, np.stack([w * np.cos(a), w * np.sin(a)]), HIT - wd, gain=0.40)
    place(dry, sub(0.36, 120, 42, 2.0) * 0.34, HIT)
    place(dry, V.transient() * 0.48, HIT)
    chord = [(146.83, 1.00, -0.30, 2.4), (220.00, 0.85, 0.25, 2.2), (329.63, 0.62, -0.15, 2.0), (369.99, 0.55, 0.35, 1.8), (440.00, 0.48, -0.40, 1.6), (587.33, 0.42, 0.10, 1.4)]
    for f, g, p, tau in chord: place(wet, V.fm_ep(f * (1 + rng.uniform(-0.0012, 0.0012)), 4.5, 1.0, tau) * g * 0.24, HIT + rng.uniform(0, 0.006), pan=p)
    place(wet, V.bell(1174.66, 2.4, 1.3) * 0.08, HIT + 0.004, pan=0.2)
    place(wet, metal() * 0.05, HIT + 0.11, pan=0.35)                 # the metallic detail
    place(dry, V.swept_noise(0.3, 4000, 900, 0.5, env=lambda u: (1 - u) ** 2 * np.clip(u * 8, 0, 1), seed=31), HIT + 0.03, pan=0.15, gain=0.03)
    # ---------- 05: introduction and resolution ----------
    place(dry, whoosh(0.9, 1400, 500, 90, 2.0), T['MOVE'][0], gain=0.025)
    pd = D - T['NAME'] + 0.3; pt = tt(pd)
    penv = np.clip(pt / 1.2, 0, 1) ** 2
    padf = [73.42, 146.83, 220.0, 329.63, 369.99]
    padx = sum(np.sin(2 * np.pi * f * pt + i) * (0.9 ** i) for i, f in enumerate(padf)) * penv * 0.013
    place(wet, np.stack([padx, np.roll(padx, 360)]), T['NAME'] - 0.3)
    place(wet, V.bell(880.0, 2.0, 1.0) * 0.03, T['NAME'] + 0.1, pan=-0.1)
    place(dry, V.tick(0.06, 2800), T['EN'], pan=-0.25); place(wet, V.bell(1318.5, 1.8, 0.9) * 0.022, T['EN'] + 0.01, pan=-0.25)
    place(dry, V.tick(0.06, 2600), T['AR'], pan=0.25); place(wet, V.bell(1174.66, 2.0, 1.0) * 0.026, T['AR'] + 0.01, pan=0.25)
    mix = dry + V.room(wet, rt=2.4, wet=0.34)
    mix = np.stack([V.hp(mix[0], 24), V.hp(mix[1], 24)])
    mix = mix[:, :int(D * SR)]
    fl = int(0.9 * SR); mix[:, -fl:] *= np.linspace(1, 0, fl) ** 2
    return mix

def master(x):
    import wave
    raw = os.path.join(OUT, '_raw.wav'); out = os.path.join(OUT, 'reveal.wav')
    pk = np.max(np.abs(x)); x = x / pk * 0.5
    pcm = (np.clip(x.T, -1, 1) * 32767).astype('<i2')
    with wave.open(raw, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    lim = os.path.join(OUT, '_lim.wav')   # a gentle limiter takes ~4 dB off the few transient peaks so the loudness pass stays linear
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw, '-af', 'alimiter=limit=0.3:attack=2:release=60:level=false', '-c:a', 'pcm_s24le', lim], check=True)
    os.replace(lim, raw)
    m = subprocess.run(['ffmpeg', '-hide_banner', '-i', raw, '-af', 'loudnorm=I=-14:TP=-1:LRA=18:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    js = json.loads(m[m.rindex('{'):m.rindex('}') + 1]); print('measured', {k: js[k] for k in ('input_i', 'input_tp', 'input_lra')})
    af = (f"loudnorm=I=-14:TP=-1:LRA=18:measured_I={js['input_i']}:measured_TP={js['input_tp']}:measured_LRA={js['input_lra']}:"
          f"measured_thresh={js['input_thresh']}:offset={js['target_offset']}:linear=true,aresample=48000")
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw, '-af', af, '-c:a', 'pcm_s24le', out], check=True); os.remove(raw)
    chk = subprocess.run(['ffmpeg', '-hide_banner', '-i', out, '-af', 'loudnorm=print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    j2 = json.loads(chk[chk.rindex('{'):chk.rindex('}') + 1]); print('master LUFS', j2['input_i'], 'TP', j2['input_tp'], 'LRA', j2['input_lra'], '→', out)

if __name__ == '__main__':
    master(score())
