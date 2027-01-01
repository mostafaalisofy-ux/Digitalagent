#!/usr/bin/env python3
"""SayTamm sonic logo, synthesised from scratch (no samples, no licences): cursor ticks (the brief being typed), a soft rising swell as the
T forms, a drafting hiss while the guides draw, a whoosh that travels with the blade from the lower left, then the lock — «تم»: a sub
drop, a tight transient and a warm D add9 chord with a small bell on top, in a short room. Timing comes from timing.json (same as the
picture). Output: handover/launch-film/logo/audio/<cut>.wav, 48 kHz / 24-bit, mastered to -14 LUFS integrated, -1 dBTP.
Usage (repo root): python3 film/logo/sound.py [cut ...]   (default: every cut)"""
import json, os, subprocess, sys
import numpy as np
from scipy.signal import butter, sosfilt, stft, istft, fftconvolve

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, 'handover/launch-film/logo/audio'); os.makedirs(OUT, exist_ok=True)
SR = 48000
TIM = json.load(open(os.path.join(HERE, 'timing.json'), encoding='utf-8'))
rng = np.random.default_rng(45)

def tt(d): return np.arange(int(d * SR)) / SR
def band(x, lo, hi, order=4): return sosfilt(butter(order, [lo, hi], 'bandpass', fs=SR, output='sos'), x)
def hp(x, f, order=2): return sosfilt(butter(order, f, 'highpass', fs=SR, output='sos'), x)
def lp(x, f, order=2): return sosfilt(butter(order, f, 'lowpass', fs=SR, output='sos'), x)
def place(buf, sig, t0, pan=0.0, gain=1.0):
    """Add a mono (or stereo) signal at t0 seconds, equal-power pan (-1 left … +1 right)."""
    i = int(round(t0 * SR));
    if sig.ndim == 1:
        a = (pan + 1) * np.pi / 4; sig = np.stack([sig * np.cos(a), sig * np.sin(a)])
    if i < 0: sig = sig[:, -i:]; i = 0
    n = min(sig.shape[1], buf.shape[1] - i)
    if n > 0: buf[:, i:i + n] += sig[:, :n] * gain

# ---------- voices ----------
def tick(level=0.22, pitch=3200.0):
    t = tt(0.05); n = rng.standard_normal(t.size) * np.exp(-t / 0.0016)
    ping = np.sin(2 * np.pi * pitch * t) * np.exp(-t / 0.010)
    return band(n * 0.9 + ping * 0.35, 1500, 9000, 2) * level

def fm_ep(f, dur=2.4, vel=1.0, tau=1.4):
    """A soft electric-piano voice: a 1:1 FM body plus a quick 14:1 tine."""
    t = tt(dur); att = 1 - np.exp(-t / 0.0035)
    body = np.sin(2 * np.pi * f * t + (1.6 * np.exp(-t / 0.32) + 0.22) * vel * np.sin(2 * np.pi * f * t))
    tine = np.sin(2 * np.pi * f * t + 1.1 * np.exp(-t / 0.035) * np.sin(2 * np.pi * 14 * f * t)) * np.exp(-t / 0.12)
    return (body * 0.85 + tine * 0.22 * vel) * att * np.exp(-t / tau)

def bell(f, dur=2.0, tau=1.1):
    t = tt(dur); return np.sin(2 * np.pi * f * t + 1.8 * np.exp(-t / 0.45) * np.sin(2 * np.pi * 3.5 * f * t)) * (1 - np.exp(-t / 0.002)) * np.exp(-t / tau)

def sub_drop(dur=1.2):
    t = tt(dur); f = 46 + 74 * np.exp(-t / 0.055); ph = 2 * np.pi * np.cumsum(f) / SR
    s = np.sin(ph) + 0.18 * np.sin(2 * ph); s *= (1 - np.exp(-t / 0.002)) * np.exp(-t / 0.22)
    return np.tanh(1.6 * s) / np.tanh(1.6)

def transient():
    t = tt(0.08); n = rng.standard_normal(t.size)
    click = hp(n * np.exp(-t / 0.0012), 2500) * 0.9
    thump = band(n * np.exp(-t / 0.018), 120, 420, 2) * 1.6
    return click + thump

def swept_noise(dur, f0, f1, bw=0.6, env=None, seed=0):
    """White noise shaped by a band that glides from f0 to f1 (log), via STFT."""
    r = np.random.default_rng(seed); x = r.standard_normal(int(dur * SR) + 2048)
    f, tf, Z = stft(x, SR, nperseg=1024, noverlap=768)
    fc = f0 * (f1 / f0) ** np.clip(tf / dur, 0, 1)
    lf = np.log2(np.maximum(f, 1))[:, None]; G = np.exp(-0.5 * ((lf - np.log2(fc)[None, :]) / bw) ** 2)
    _, y = istft(Z * G, SR, nperseg=1024, noverlap=768); y = y[:int(dur * SR)]
    y /= np.max(np.abs(y)) + 1e-9
    if env is not None: y *= env(tt(dur) / dur)
    return y

def room(x, rt=2.1, pre=0.018, wet=0.32, seed=3):
    """A short stereo room: decaying noise, darker as it fades."""
    r = np.random.default_rng(seed); n = int(rt * SR); t = np.arange(n) / SR
    irs = []
    for ch in range(2):
        e = r.standard_normal(n) * np.exp(-6.9 * t / rt)
        e = lp(e, 6500) * 0.7 + lp(e, 1800) * 0.3
        irs.append(np.concatenate([np.zeros(int(pre * SR)), e]) / np.sqrt(np.sum(e ** 2)))
    return np.stack([x[0] + wet * fftconvolve(x[0], irs[0])[:x.shape[1]], x[1] + wet * fftconvolve(x[1], irs[1])[:x.shape[1]]])

# ---------- the score of one cut ----------
def score(cut):
    T = TIM[cut]; D = T['DUR']; N = int((D + 0.05) * SR)
    dry, wetbus = np.zeros((2, N)), np.zeros((2, N))
    HIT = T['BLADE'] + T['T1']
    for on, _ in T['caret']: place(dry, tick(0.20, 3000), on, pan=-0.05)
    # the T forms: a soft breath that rises with the crossbar, and a faint high shimmer
    sw_d = T['dS'] + T['dB'] + 0.15
    place(dry, swept_noise(sw_d, 500, 3200, 0.55, env=lambda u: np.sin(np.pi * np.clip(u, 0, 1)) ** 1.5, seed=11), T['SAY'] - 0.05, gain=0.07)
    place(wetbus, bell(1760.0, 1.6, 0.7) * 0.05, T['SAY'] + 0.02, pan=0.1)
    place(wetbus, fm_ep(440.0, 1.4, 0.5, 0.6) * 0.06, T['SAY'] + 0.02, pan=-0.1)
    # the guides draw: a drafting hiss
    gd = T['G1'] - T['G0']
    place(dry, band(rng.standard_normal(int(gd * SR)), 5000, 11000, 2) * np.sin(np.pi * np.linspace(0, 1, int(gd * SR))) * 0.035, T['G0'], pan=-0.25)
    # the blade: a whoosh that travels from the lower left into the centre and stops dead on the lock
    wd = 0.32; w = swept_noise(wd, 260, 2600, 0.5, env=lambda u: np.clip(u, 0, 1) ** 2.2, seed=21)
    k = int(0.012 * SR); w[-k:] *= np.linspace(1, 0, k)
    pans = np.linspace(-0.75, 0.05, w.size); a = (pans + 1) * np.pi / 4
    place(dry, np.stack([w * np.cos(a), w * np.sin(a)]), HIT - wd, gain=0.42)
    # «تم»: the lock
    place(dry, sub_drop() * 0.30, HIT)
    place(dry, transient() * 0.46, HIT)
    chord = [(146.83, 1.00, -0.30, 1.9), (220.00, 0.85, 0.25, 1.7), (329.63, 0.62, -0.15, 1.5), (369.99, 0.55, 0.35, 1.4), (440.00, 0.48, -0.40, 1.3), (587.33, 0.42, 0.10, 1.1)]
    for f, g, p, tau in chord:
        det = 1 + rng.uniform(-0.0012, 0.0012)
        place(wetbus, fm_ep(f * det, 2.6, 1.0, tau) * g * 0.25, HIT + rng.uniform(0, 0.006), pan=p)
    place(wetbus, bell(1174.66, 2.2, 1.2) * 0.10, HIT + 0.004, pan=0.2)
    place(wetbus, bell(1760.0, 2.0, 0.9) * 0.05, HIT + 0.008, pan=-0.2)
    # the guides retract into the lock: a short soft zip down
    place(dry, swept_noise(0.3, 4000, 900, 0.5, env=lambda u: (1 - u) ** 2 * np.clip(u * 8, 0, 1), seed=31), HIT + 0.03, pan=0.15, gain=0.03)
    # the tagline is typed
    if T.get('TAG'):
        segs = T['segs']; chars = [(ch, si) for si, (txt, _) in enumerate(segs) for ch in txt]
        for i, (ch, si) in enumerate(chars):
            if ch == ' ': continue
            place(dry, tick(0.13, 2800 + 380 * rng.standard_normal() * 0.3), T['TAG'] + i * T['DT'] + (T['GAP'] if si > 0 else 0), pan=rng.uniform(-0.15, 0.15))
    mix = dry + room(wetbus)
    mix = np.stack([hp(mix[0], 24), hp(mix[1], 24)])
    fl = int(0.35 * SR); mix[:, -fl:] *= np.linspace(1, 0, fl) ** 2       # the tail fades into the last held frame
    return mix[:, :int(D * SR)]

def write_master(cut, x):
    raw = os.path.join(OUT, f'_{cut}_raw.wav'); out = os.path.join(OUT, f'{cut}.wav')
    import wave
    pk = np.max(np.abs(x)); x = x / pk * 0.5 if pk > 0 else x
    pcm = (np.clip(x.T, -1, 1) * 32767).astype('<i2')
    with wave.open(raw, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    # two-pass loudness: -14 LUFS integrated, -1 dBTP
    m = subprocess.run(['ffmpeg', '-hide_banner', '-i', raw, '-af', 'loudnorm=I=-14:TP=-1:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    js = json.loads(m[m.rindex('{'):m.rindex('}') + 1])
    af = (f"loudnorm=I=-14:TP=-1:LRA=11:measured_I={js['input_i']}:measured_TP={js['input_tp']}:measured_LRA={js['input_lra']}:"
          f"measured_thresh={js['input_thresh']}:offset={js['target_offset']}:linear=true,aresample=48000")
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw, '-af', af, '-c:a', 'pcm_s24le', out], check=True); os.remove(raw)
    chk = subprocess.run(['ffmpeg', '-hide_banner', '-i', out, '-af', 'loudnorm=print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    j2 = json.loads(chk[chk.rindex('{'):chk.rindex('}') + 1]); print(cut, 'LUFS', j2['input_i'], 'TP', j2['input_tp'], '→', out)

if __name__ == '__main__':
    for cut in (sys.argv[1:] or [k for k in TIM if not k.startswith('_')]): write_master(cut, score(cut))
