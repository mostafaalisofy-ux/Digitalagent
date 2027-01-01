#!/usr/bin/env python3
"""«Beyond the Mark» score: synthesised from scratch (numpy/scipy; no samples, no music library, no licences), 120 BPM, on the
picture's timing (timing.json). Shares its voices and its lock with Film 01 and the sonic logo (film/logo/sound.py).
00–04 Film 01's tail (the D pad), the blade unlocks, sweeps and opens the work; a soft pulse enters.
04–10 creative rhythm: kick on 1 and 3, claps, light hats, a plucked bass; a tick for every card that opens.
10–16 stronger: four-on-the-floor, 16th hats, a driving bass; stabs on REACH / ENGAGE / PERFORM.
16–22 controlled digital: half-time kick, gated hats, a soft FM arpeggio, blips as the site is built.
22–26 convergence: everything converges into a riser and a snare roll, cut dead before the signature.
26–30 the SayTamm signature: caret tick, breath, the blade's whoosh, the lock (sub, transient, D add9, bell, metallic ping), the line.
Output: handover/launch-film/beyond/audio/beyond.wav, 48 kHz / 24-bit, -14 LUFS integrated, -1 dBTP."""
import json, os, subprocess, sys
import numpy as np
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(ROOT, 'film/logo')); import sound as V
sys.path.insert(0, os.path.join(ROOT, 'film/reveal')); import importlib.util
spec = importlib.util.spec_from_file_location('rv', os.path.join(ROOT, 'film/reveal/sound.py')); RV = importlib.util.module_from_spec(spec); spec.loader.exec_module(RV)
SR = V.SR; place, tt = V.place, V.tt
OUT = os.path.join(ROOT, 'handover/launch-film/beyond/audio'); os.makedirs(OUT, exist_ok=True)
T = json.load(open(os.path.join(HERE, 'timing.json'), encoding='utf-8'))
rng = np.random.default_rng(302)
B = 0.5                                   # one beat at 120 BPM
ROOTS = [73.42, 58.27, 87.31, 65.41]      # D – Bb – F – C, one per 2-s bar
root = lambda t: ROOTS[int(t // 2) % 4]

def kick(g=1.0):
    t = tt(0.4); f = 48 + 110 * np.exp(-t / 0.03); s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.16)
    return (np.tanh(2.2 * s) / np.tanh(2.2) + V.hp(rng.standard_normal(t.size) * np.exp(-t / 0.002), 3000) * 0.25) * g
def clap(g=1.0):
    t = tt(0.25); n = rng.standard_normal(t.size); e = sum(np.exp(-np.clip(t - d, 0, None) / 0.012) * (t >= d) for d in (0, 0.011, 0.022)) + 0.6 * np.exp(-t / 0.09)
    return V.band(n * e, 900, 5500, 2) * 0.6 * g
def hat(g=1.0, dur=0.06):
    t = tt(dur); return V.hp(rng.standard_normal(t.size), 7000, 4) * np.exp(-t / (dur / 4)) * g
def bass(f, dur=0.22, g=1.0, bright=1.0):
    t = tt(dur); ph = 2 * np.pi * f * t; s = sum(np.sin(k * ph) / k for k in range(1, 8)) * 0.6
    s = V.lp(s, 260 + 900 * bright, 2)
    return s * (1 - np.exp(-t / 0.003)) * np.exp(-t / (dur * 0.45)) * g
def pad(freqs, dur, g=1.0, att=0.8):
    t = tt(dur); e = np.clip(t / att, 0, 1) ** 2 * np.clip((dur - t) / 0.6, 0, 1)
    x = sum(np.sin(2 * np.pi * f * t + i) + 0.3 * np.sin(2 * np.pi * f * 2.003 * t) for i, f in enumerate(freqs)) / len(freqs)
    return V.lp(x, 2400, 2) * e * g

def score():
    D = T['DUR']; N = int((D + 0.2) * SR); dry, wet = np.zeros((2, N)), np.zeros((2, N))
    sw, TR, TD = T['OPEN']['sweep'], T['TRANS'], T['TDUR']
    # ---------- 00–04 ----------
    place(wet, pad([146.83, 220.0, 293.66, 369.99], 2.2, 0.05, 0.05), 0.0)                      # Film 01's resolved chord, carried in
    place(dry, V.swept_noise(0.35, 900, 3500, 0.5, env=lambda u: np.sin(np.pi * u), seed=1), T['OPEN']['detach'][0], pan=-0.2, gain=0.04)   # unlock
    for tc in [sw] + TR:                                                                         # every blade sweep: a whoosh that crosses the stereo field
        w = RV.whoosh(TD, 300, 4200, int(tc * 10), 1.6); a = (np.linspace(-0.8, 0.8, w.size) + 1) * np.pi / 4
        place(dry, np.stack([w * np.cos(a), w * np.sin(a)]), tc - TD / 2, gain=0.30)
        place(dry, RV.sub(0.18, 110, 46) * 0.22, tc); place(dry, V.transient() * 0.30, tc)
    place(wet, V.fm_ep(293.66, 1.6, 0.8, 0.8) * 0.06, sw); place(wet, V.bell(1174.66, 1.6, 0.8) * 0.03, sw + 0.01)
    for i, t0 in enumerate(np.arange(2.0, 4.0, B)): place(dry, kick(0.10 + 0.03 * i), t0)    # a soft pulse enters
    place(wet, pad([146.83, 174.61, 220.0], 2.0, 0.035, 0.6), 2.0)
    # ---------- 04–10: creative rhythm ----------
    for t0 in np.arange(4.0, 10.0, B):
        b = int(round((t0 - 4.0) / B))
        if b % 2 == 0: place(dry, kick(0.32), t0)
        if b % 2 == 1: place(dry, clap(0.16), t0, pan=0.05)
        place(dry, hat(0.035), t0 + B / 2, pan=0.3)
        for k, off in enumerate((0, 0.375)): place(dry, bass(root(t0), 0.2, 0.18 if k == 0 else 0.12, 0.6), t0 + off * (b % 2 == 1))
    for t0 in np.arange(4.0, 10.0, 2.0): place(wet, pad([root(t0) * 2, root(t0) * 3, root(t0) * 4.76], 2.0, 0.03, 0.4), t0)
    for t0 in [4.4, 6.0, 6.1, 6.2, 8.0, 8.1, 8.2]: place(dry, V.tick(0.07, 2600 + 400 * rng.random()), t0, pan=rng.uniform(-0.5, 0.5))   # cards open
    # ---------- 10–16: stronger ----------
    for t0 in np.arange(10.0, 16.0, B / 2):
        q = int(round((t0 - 10.0) / (B / 2)))
        if q % 2 == 0: place(dry, kick(0.40), t0)
        if q % 4 == 2: place(dry, clap(0.20), t0)
        place(dry, hat(0.03 if q % 2 else 0.045, 0.05), t0 + B / 4 * (q % 2 == 0) * 0, pan=0.25 if q % 2 else -0.2)
        if q % 2 == 1: place(dry, bass(root(t0), 0.2, 0.20, 0.9), t0)
    for t0 in np.arange(10.0, 16.0, 2.0): place(wet, pad([root(t0) * 2, root(t0) * 3, root(t0) * 4.76], 2.0, 0.035, 0.3), t0)
    for t0, f in [(10.35, 293.66), (12.25, 329.63), (14.25, 440.0)]:                            # stabs on the three words
        place(wet, V.fm_ep(f, 1.0, 1.0, 0.35) * 0.09, t0); place(dry, V.transient() * 0.12, t0)
    for t0 in [12.0, 12.12, 14.0, 14.1]: place(dry, V.tick(0.08, 3000), t0, pan=rng.uniform(-0.4, 0.4))
    # ---------- 16–22: controlled digital ----------
    for t0 in np.arange(16.0, 22.0, B):
        b = int(round((t0 - 16.0) / B))
        if b % 4 == 0: place(dry, kick(0.34), t0)
        if b % 4 == 2: place(dry, clap(0.12), t0)
        for s2 in range(2): place(dry, hat(0.045 * (1 + (s2 == 0)), 0.035), t0 + s2 * B / 2, pan=0.35 * (-1) ** s2)
        place(dry, bass(root(t0), 0.4, 0.17, 0.45), t0)
    arp = [293.66, 349.23, 440.0, 523.25, 587.33, 523.25, 440.0, 349.23]
    for i, t0 in enumerate(np.arange(16.0, 22.0, B / 2)): place(wet, V.bell(arp[i % 8] * 2, 0.4, 0.16) * 0.03, t0, pan=0.4 * np.sin(i))
    for i in range(24): place(dry, RV.blip(1800 + 60 * i, 0.02, 0.035), T['S4']['build'] + i * 0.035 + 0.12, pan=-0.5 + i / 24)   # the site is built cell by cell
    for t0 in [18.15, 18.3]: place(dry, V.tick(0.08, 2800), t0, pan=0.4)
    place(dry, V.swept_noise(1.8, 2000, 600, 0.5, env=lambda u: np.sin(np.pi * u) ** 2, seed=7), 20.0, pan=-0.2, gain=0.04)   # scrolling
    # ---------- 22–26: convergence ----------
    S5 = T['S5']
    for t0 in np.arange(22.0, 25.25, B): place(dry, kick(0.36 + 0.04 * (t0 - 22)), t0); place(dry, hat(0.035), t0 + B / 2)
    for i in range(12): place(dry, V.tick(0.06, 2400 + 80 * i), S5['tiles'] + (i % 4 + i // 4) * 0.06, pan=-0.6 + (i % 4) * 0.4)
    w = RV.whoosh(S5['blade'][1] - S5['blade'][0], 200, 2400, 99, 1.4); a = (np.linspace(-0.7, 0.7, w.size) + 1) * np.pi / 4
    place(dry, np.stack([w * np.cos(a), w * np.sin(a)]), S5['blade'][0], gain=0.22); place(wet, V.bell(587.33, 2.0, 1.0) * 0.05, S5['blade'][0] + 0.35)
    place(wet, V.fm_ep(293.66, 1.6, 1.0, 0.6) * 0.08, S5['text'])
    cut = S5['collapse'][1]; rd = cut - 22.4; rt = tt(rd)
    riser = V.swept_noise(rd, 300, 7000, 0.45, env=lambda u: np.clip(u, 0, 1) ** 2.2, seed=80) * 0.10 + np.sin(2 * np.pi * np.cumsum(146.83 * 2 ** (2 * rt / rd)) / SR) * (rt / rd) ** 3 * 0.03
    k = int(0.012 * SR); riser[-k:] *= np.linspace(1, 0, k); place(dry, riser, 22.4)
    tp, iv = 24.0, 0.25
    while tp < cut - 0.05: place(dry, clap(0.10 + 0.14 * (tp - 24) / (cut - 24)), tp, pan=0.0); tp += iv; iv = max(0.0625, iv * 0.86)
    # ---------- 26–30: the signature ----------
    S6 = T['S6']; HIT = S6['blade'] + S6['T1']
    place(dry, V.tick(0.16, 3000), S6['say'])
    place(dry, V.swept_noise(0.6, 500, 3200, 0.55, env=lambda u: np.sin(np.pi * np.clip(u, 0, 1)) ** 1.5, seed=11), S6['say'] - 0.02, gain=0.05)
    wd = 0.36; w = V.swept_noise(wd, 240, 2600, 0.5, env=lambda u: np.clip(u, 0, 1) ** 2.2, seed=21); w[-int(0.012 * SR):] *= np.linspace(1, 0, int(0.012 * SR))
    a = (np.linspace(-0.75, 0.05, w.size) + 1) * np.pi / 4; place(dry, np.stack([w * np.cos(a), w * np.sin(a)]), HIT - wd, gain=0.40)
    place(dry, RV.sub(0.36, 120, 42, 2.0) * 0.34, HIT); place(dry, V.transient() * 0.48, HIT)
    for f, g, p, tau in [(146.83, 1.00, -0.30, 2.4), (220.00, 0.85, 0.25, 2.2), (329.63, 0.62, -0.15, 2.0), (369.99, 0.55, 0.35, 1.8), (440.00, 0.48, -0.40, 1.6), (587.33, 0.42, 0.10, 1.4)]:
        place(wet, V.fm_ep(f * (1 + rng.uniform(-0.0012, 0.0012)), 3.3, 1.0, tau) * g * 0.24, HIT + rng.uniform(0, 0.006), pan=p)
    place(wet, V.bell(1174.66, 2.4, 1.3) * 0.08, HIT + 0.004, pan=0.2); place(wet, RV.metal() * 0.05, HIT + 0.11, pan=0.35)
    place(dry, V.tick(0.06, 2800), S6['en'], pan=-0.25); place(wet, V.bell(1318.5, 1.6, 0.9) * 0.022, S6['en'] + 0.01, pan=-0.25)
    place(dry, V.tick(0.06, 2600), S6['ar'], pan=0.25); place(wet, V.bell(1174.66, 1.8, 1.0) * 0.026, S6['ar'] + 0.01, pan=0.25)
    mix = dry + V.room(wet, rt=2.2, wet=0.32); mix = np.stack([V.hp(mix[0], 24), V.hp(mix[1], 24)])[:, :int(D * SR)]
    fl = int(0.8 * SR); mix[:, -fl:] *= np.linspace(1, 0, fl) ** 2
    return mix

if __name__ == '__main__':
    RV.OUT = OUT            # reuse Film 01's mastering (limiter + two-pass loudnorm), writing into this film's audio folder
    RV.master(score())
    os.replace(os.path.join(OUT, 'reveal.wav'), os.path.join(OUT, 'beyond.wav')); print('→', os.path.join(OUT, 'beyond.wav'))
