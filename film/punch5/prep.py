#!/usr/bin/env python3
"""Punch5 footage prep: hands-only Pexels clips become 30 fps sequences in handover/launch-film/punch5/seq/<id>/.
Phone shots are shot on a green screen. Each frame's green is measured (green minus the larger of red and blue), and the
screen's four edges are fitted as straight lines (trimmed least squares over every row and column, so a rounded corner,
a tracking marker or a thumb over one edge does not move them). Their corners go to seq/<id>.track.json, in the frame's
own pixels, and the reel draws its UI into that quad, so the UI sticks to the screen frame by frame.
  key 'fill'  : the green is replaced with the bezel's near-black (the UI is drawn over it; nothing covers the screen)
  key 'alpha' : the green becomes transparent (WebP with alpha) and its spill is removed from the edges, so a thumb that
                crosses the screen stays in front of the UI drawn under the frame
Grades are applied after the key. Download first (each clip into its own folder; not in git):
  https://www.pexels.com/download/video/<id>/  ->  handover/launch-film/punch5/<reel>/stock/P_<id>.mp4
Usage (repo root): python3 film/punch5/prep.py [id ...]"""
import json, os, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
H5 = os.path.join(ROOT, 'handover/launch-film/punch5'); SEQ = os.path.join(H5, 'seq')

def g_cctv(a):     # surveillance: almost no colour, cool, flat blacks, a little crushed
    y = a @ np.array([0.299, 0.587, 0.114]); o = y[..., None] + (a - y[..., None]) * 0.12
    o = o * np.array([0.92, 1.0, 1.06]); o = 14 + (o - 14) * 1.12; return o
def g_night(a):    # the kitchen at night: colour pulled down, cool shadows
    y = a @ np.array([0.299, 0.587, 0.114]); o = y[..., None] + (a - y[..., None]) * 0.45
    return o * np.array([0.96, 0.98, 1.05]) * 0.92 + np.array([4, 4, 8])
def g_doc(a):      # wildlife documentary: warm, soft, a touch of fade
    y = a @ np.array([0.299, 0.587, 0.114]); o = y[..., None] + (a - y[..., None]) * 0.78
    return 10 + o * np.array([1.03, 1.0, 0.92]) * 0.94
def g_news(a):     # a news package: neutral, slightly cooler and more contrast
    y = a @ np.array([0.299, 0.587, 0.114]); o = y[..., None] + (a - y[..., None]) * 0.7
    return 6 + (o * np.array([0.97, 1.0, 1.04]) - 6) * 1.06

SHOTS = {   # id: Pexels source, start s, length s, ffmpeg crop/scale (None = native size), key, grade
    'cctv':   dict(src='crime/stock/P_852313.mp4', ss=2.4, t=5.4, vf=None, key='fill', grade=g_cctv),              # a hand holding a phone, fairy lights behind
    'sw_off': dict(src='crime/stock/P_5498990.mp4', ss=0.0, t=2.0, vf='crop=608:1080:0:0,scale=1080:1920:flags=lanczos', key=None, grade=g_night),  # the hand switches the light off
    'sw_on':  dict(src='crime/stock/P_5498990.mp4', ss=3.4, t=4.0, vf='crop=608:1080:0:0,scale=1080:1920:flags=lanczos', key=None, grade=g_night),  # …and on again
    'thumb':  dict(src='habitat/stock/P_8566854.mp4', ss=0.0, t=8.5, vf='crop=1215:2160:1400:0,scale=1080:1920:flags=lanczos', key='alpha', grade=g_doc, tip=True),  # a thumb scrolling at a café table
    'hold':   dict(src='breaking/stock/P_27380944.mp4', ss=0.0, t=14.3, vf=None, key='fill', grade=g_news),          # a phone held up in front of a bookshelf
}

def frames(src, ss, t, vf):
    """Yields RGB frames (uint8 HxWx3) at 30 fps."""
    W, Hh = [int(v) for v in subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', src], capture_output=True, text=True).stdout.strip().split(',')]
    chain = 'fps=30' + (',' + vf if vf else '')
    if vf:   # find the output size from the crop/scale chain
        sc = [p for p in vf.split(',') if p.startswith('scale=')]; cr = [p for p in vf.split(',') if p.startswith('crop=')]
        if sc: W, Hh = [int(v) for v in sc[-1][6:].split(':')[:2]]
        elif cr: W, Hh = [int(v) for v in cr[-1][5:].split(':')[:2]]
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-ss', str(ss), '-t', str(t), '-i', src, '-vf', chain, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    n = W * Hh * 3
    while True:
        b = p.stdout.read(n)
        if len(b) < n: break
        yield np.frombuffer(b, np.uint8).reshape(Hh, W, 3)
    p.wait()

def rfit(u, v):
    """v = a*u + b, trimmed least squares (drops corners, markers and fingers that bend the edge)."""
    keep = np.ones(len(u), bool); a = b = 0.0
    for _ in range(5):
        if keep.sum() < 8: break
        a, b = np.polyfit(u[keep], v[keep], 1); r = np.abs(v - (a * u + b))
        keep = r < max(1.2, np.percentile(r[keep], 70) * 2.0)
    return a, b

def run_of(v):
    """The longest run of indices where v is above a quarter of its peak (the phone, not a green book on the shelf)."""
    on = v > v.max() * 0.25; best, cur, s0 = (0, 0), 0, 0
    for i, x in enumerate(on):
        if x:
            if cur == 0: s0 = i
            cur += 1
            if cur > best[1] - best[0]: best = (s0, i + 1)
        else: cur = 0
    return best

def quad(core):
    """Corners [TL, TR, BR, BL] of the screen from the boolean screen mask. The mask is first turned so the screen's long
    axis is vertical (principal axis of its pixels), then each row gives a left and a right edge sample and each column a
    top and a bottom one; samples taken where the green runs off the frame are dropped (a corner cut by the crop), and the
    four lines are fitted with trimmed least squares, met at the corners and turned back."""
    r0, r1 = run_of(core.sum(1)); c0, c1 = run_of(core.sum(0)); m = np.zeros_like(core)
    m[max(0, r0 - 12):r1 + 12, max(0, c0 - 12):c1 + 12] = True; core = core & m
    Hh, W = core.shape; ys, xs = np.nonzero(core)
    if len(xs) < 2000: return None
    cx, cy = xs.mean(), ys.mean(); w, V = np.linalg.eigh(np.cov(np.vstack([xs - cx, ys - cy]))); ax = V[:, np.argmax(w)]
    if ax[1] < 0: ax = -ax
    a = np.arctan2(ax[0], ax[1]); ca, sa = np.cos(a), np.sin(a)
    X = ca * (xs - cx) - sa * (ys - cy); Y = sa * (xs - cx) + ca * (ys - cy)          # the screen upright
    F = (xs <= 1) | (xs >= W - 2) | (ys <= 1) | (ys >= Hh - 2)                         # green touching the frame's edge
    def ext(u, v):   # per bucket of v: the min and max of u, and whether each came off the frame
        b = np.round(v).astype(int); o = np.lexsort((u, b)); b, uu, ff = b[o], u[o], F[o]
        st = np.r_[True, b[1:] != b[:-1]]; en = np.r_[b[1:] != b[:-1], True]; cnt = np.diff(np.r_[np.nonzero(st)[0], len(b)])
        ok = cnt > 12; return b[st][ok] + 0.0, uu[st][ok], ff[st][ok], uu[en][ok], ff[en][ok]
    rv, lo, lf, hi, hf = ext(X, Y); cu, to, tf, bo, bf = ext(Y, X)
    if min((~lf).sum(), (~hf).sum(), (~tf).sum(), (~bf).sum()) < 10: return None
    L = rfit(rv[~lf], lo[~lf] - 0.5); R = rfit(rv[~hf], hi[~hf] + 0.5); T = rfit(cu[~tf], to[~tf] - 0.5); B = rfit(cu[~bf], bo[~bf] + 0.5)
    def meet(Vl, Hl):   # X = Vl.a*Y + Vl.b, Y = Hl.a*X + Hl.b, turned back to the frame
        x = (Vl[0] * Hl[1] + Vl[1]) / (1 - Vl[0] * Hl[0]); y = Hl[0] * x + Hl[1]
        return [round(float(ca * x + sa * y + cx), 2), round(float(-sa * x + ca * y + cy), 2)]
    return [meet(L, T), meet(R, T), meet(R, B), meet(L, B)]

def run(sid):
    S = SHOTS[sid]; d = os.path.join(SEQ, sid); os.makedirs(d, exist_ok=True)
    for f in os.listdir(d):
        if f.endswith(('.jpg', '.webp')): os.remove(os.path.join(d, f))
    track, tips = [], []
    for i, fr in enumerate(frames(os.path.join(H5, S['src']), S['ss'], S['t'], S['vf'])):
        a = fr.astype(np.float32)
        if S['key']:
            dom = a[..., 1] - np.maximum(a[..., 0], a[..., 2])          # how green: 0 on skin and wood, ~90–250 on the screen
            q = quad(dom > 60); track.append(q)
            k = np.clip((dom - 14) / 40, 0, 1)                          # 0 = keep, 1 = screen
            if q:    # only inside the screen (grown by 8 px): green elsewhere in the shot stays as it is
                c = np.mean(q, 0); poly = [tuple(c + (np.array(p) - c) * (1 + 8 / max(1, np.linalg.norm(np.array(p) - c)))) for p in q]
                im = Image.new('L', (a.shape[1], a.shape[0]), 0); ImageDraw.Draw(im).polygon(poly, fill=255); k = k * (np.asarray(im) > 0)
                if S.get('tip'):   # the thumb: what covers the screen (inside it, shrunk by 4%), its tip = the point furthest up the screen
                    inner = [tuple(c + (np.array(p) - c) * 0.96) for p in q]; im2 = Image.new('L', (a.shape[1], a.shape[0]), 0); ImageDraw.Draw(im2).polygon(inner, fill=255)
                    occ = (np.asarray(im2) > 0) & (dom < 30); ys, xs = np.nonzero(occ)
                    if len(xs) > 300:
                        up = np.array(q[0]) - np.array(q[3]); up /= np.linalg.norm(up); pr = (xs - q[3][0]) * up[0] + (ys - q[3][1]) * up[1]; j = np.argsort(pr)[-40:]
                        tips.append([round(float(xs[j].mean()), 1), round(float(ys[j].mean()), 1), round(float(xs.mean()), 1), round(float(ys.mean()), 1), int(len(xs))])
                    else: tips.append(None)
            spill = (dom > 0) & (k > 0) if q else dom > 1e9
            a[..., 1] = np.where(spill, np.maximum(a[..., 0], a[..., 2]), a[..., 1])   # despill at the screen's edge: green no higher than red/blue
            if S['key'] == 'fill':
                a = a * (1 - k[..., None]) + np.array([12, 12, 16]) * k[..., None]
        a = np.clip(S['grade'](a) if S['grade'] else a, 0, 255).astype(np.uint8)
        if S['key'] == 'alpha':
            al = (255 * (1 - k)).astype(np.uint8)
            Image.fromarray(np.dstack([a, al]), 'RGBA').save(os.path.join(d, f'{i + 1:03d}.webp'), quality=88, method=4)
        else:
            Image.fromarray(a).save(os.path.join(d, f'{i + 1:03d}.jpg'), quality=90)
    if S['key']:
        json.dump({'size': [int(fr.shape[1]), int(fr.shape[0])], 'q': track, **({'tip': tips} if S.get('tip') else {})}, open(os.path.join(SEQ, f'{sid}.track.json'), 'w'))
    print(sid, i + 1, 'frames', '(tracked)' if S['key'] else '')

if __name__ == '__main__':
    for sid in (sys.argv[1:] or SHOTS): run(sid)
