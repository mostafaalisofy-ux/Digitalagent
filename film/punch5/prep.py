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
def g_stage(a):    # the game-show stage: the cyan light pulled to the palette's cool grey, the haze kept, blacks a little deeper
    y = a @ np.array([0.299, 0.587, 0.114]); o = y[..., None] + (a - y[..., None]) * 0.22
    return 4 + (o * np.array([0.98, 0.99, 1.04]) - 4) * 0.94
def g_shop(a):     # the shop window: colour eased, a touch cooler
    y = a @ np.array([0.299, 0.587, 0.114]); o = y[..., None] + (a - y[..., None]) * 0.7
    return 3 + (o * np.array([0.98, 1.0, 1.03]) - 3) * 1.04
def g_report(a):   # the report on the blue desk: the blue pulled to a cool steel grey, paper kept white, blacks deeper
    y = a @ np.array([0.299, 0.587, 0.114]); o = y[..., None] + (a - y[..., None]) * 0.3
    return 2 + (o * np.array([0.97, 0.99, 1.03]) - 2) * 1.04

SHOTS = {   # id: Pexels source, start s, length s, ffmpeg crop/scale (None = native size), key, grade
    'cctv':   dict(src='crime/stock/P_852313.mp4', ss=2.4, t=5.4, vf=None, key='fill', grade=g_cctv),              # a hand holding a phone, fairy lights behind
    'sw_off': dict(src='crime/stock/P_5498990.mp4', ss=0.0, t=2.0, vf='crop=608:1080:0:0,scale=1080:1920:flags=lanczos', key=None, grade=g_night),  # the hand switches the light off
    'sw_on':  dict(src='crime/stock/P_5498990.mp4', ss=3.4, t=4.0, vf='crop=608:1080:0:0,scale=1080:1920:flags=lanczos', key=None, grade=g_night),  # …and on again
    'thumb':  dict(src='habitat/stock/P_8566854.mp4', ss=0.0, t=8.5, vf='crop=1215:2160:1400:0,scale=1080:1920:flags=lanczos', key='alpha', grade=g_doc, tip=True, despill='all'),  # a thumb scrolling at a café table (nothing green in the shot: spill is removed everywhere, the thumb's edge included)
    'hold':   dict(src='breaking/stock/P_27380944.mp4', ss=0.0, t=14.3, vf=None, key='fill', grade=g_news),          # a phone held up in front of a bookshelf
    'stage':  dict(src='wheel/stock/P_39625194.mp4', ss=0.0, t=12.7, vf='scale=1080:1920:flags=lanczos', key=None, grade=g_stage),   # an empty chair under a studio light, haze (no people)
    'sign':   dict(src='wheel/stock/P_5399637.mp4', ss=0.0, t=4.0, vf='crop=2560:1440:700:300,scale=1280:720:flags=lanczos', key=None, grade=g_shop),  # hands flip a shop sign to OPEN (fingers only)
    'book':   dict(src='report/stock/P_6143905.mp4', ss=4.4, t=4.2, vf='crop=1215:2160:1450:0,scale=1080:1920:flags=lanczos', key=None, grade=g_report),   # hands smooth a thick report open, then turn a page (no faces)
    'sheet':  dict(src='report/stock/P_6143903.mp4', ss=2.2, t=4.0, vf='crop=2160:3840:0:256,scale=1080:1920:flags=lanczos', key=None, grade=g_report),  # a hand lifts the last sheet away: the bare stack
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

def sq2quad(Q):
    """The unit square onto quad Q [TL, TR, BR, BL] as a 3x3 matrix (the same map as homog() in lib.js)."""
    (x0, y0), (x1, y1), (x2, y2), (x3, y3) = Q; sx = x0 - x1 + x2 - x3; sy = y0 - y1 + y2 - y3; g = h = 0.0
    if abs(sx) > 1e-6 or abs(sy) > 1e-6:
        dx1, dx2, dy1, dy2 = x1 - x2, x3 - x2, y1 - y2, y3 - y2; dn = dx1 * dy2 - dx2 * dy1; g = (sx * dy2 - dx2 * sy) / dn; h = (dx1 * sy - sx * dy1) / dn
    return np.array([[x1 - x0 + g * x1, x3 - x0 + h * x3, x0], [y1 - y0 + g * y1, y3 - y0 + h * y3, y0], [g, h, 1.0]])

def thumb_tip(occ, q, SW=530, SH=1290, cell=10):
    """The thumb on the screen: occluding pixels are taken to screen units (u*SW, v*SH), binned in cells, and only the dense
    cells connected to the screen's right edge (where the thumb comes in) are kept, so glare or a speck elsewhere is ignored.
    Its tip is the part furthest from where it enters. Returns [tip x, tip y, centroid x, centroid y, pixels] in the frame."""
    ys, xs = np.nonzero(occ)
    if len(xs) < 300: return None
    M = np.linalg.inv(sq2quad(q)); P = M @ np.vstack([xs, ys, np.ones(len(xs))]); U = P[0] / P[2] * SW; V = P[1] / P[2] * SH
    gi = np.clip((U // cell).astype(int), 0, SW // cell); gj = np.clip((V // cell).astype(int), 0, SH // cell)
    cnt = np.zeros((SW // cell + 1, SH // cell + 1), int); np.add.at(cnt, (gi, gj), 1); dense = cnt >= cell * cell // 4
    seen = np.zeros_like(dense); stack = [(i, j) for i in range(SW // cell - 3, SW // cell + 1) for j in range(dense.shape[1]) if dense[i, j]]
    for c in stack: seen[c] = True
    while stack:
        i, j = stack.pop()
        for di, dj in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            n = (i + di, j + dj)
            if 0 <= n[0] < dense.shape[0] and 0 <= n[1] < dense.shape[1] and dense[n] and not seen[n]: seen[n] = True; stack.append(n)
    keep = seen[gi, gj]
    if keep.sum() < 300: return None
    U, V, X, Y = U[keep], V[keep], xs[keep], ys[keep]; e = U > SW - 40
    Ue, Ve = (U[e].mean(), V[e].mean()) if e.sum() > 20 else (SW, V.mean())
    j = np.argsort(np.hypot(U - Ue, V - Ve))[-60:]
    return [round(float(X[j].mean()), 1), round(float(Y[j].mean()), 1), round(float(X.mean()), 1), round(float(Y.mean()), 1), int(keep.sum())]

def fix_track(track, win=8, tol=25):
    """A thumb lying along the screen's edge can split the green in two, and the fit then follows the thumb: those frames
    jump away from their neighbours. Corners further than tol px from the median of the frames around them (±win) are
    replaced by interpolating the good frames on either side (the phone moves smoothly)."""
    n = len(track); A = np.array([q if q else [[np.nan, np.nan]] * 4 for q in track], float); good = np.array([q is not None for q in track])
    for i in range(n):
        w = [j for j in range(max(0, i - win), min(n, i + win + 1)) if track[j] is not None]
        if track[i] is not None and np.nanmax(np.abs(A[i] - np.median(A[w], axis=0))) > tol: good[i] = False
    idx = np.nonzero(good)[0]; out = []
    for i in range(n):
        if good[i]: out.append(track[i]); continue
        a = idx[idx < i]; b = idx[idx > i]
        if len(a) and len(b): k = (i - a[-1]) / (b[0] - a[-1]); q = A[a[-1]] * (1 - k) + A[b[0]] * k
        else: q = A[a[-1] if len(a) else b[0]]
        out.append([[round(float(x), 2), round(float(y), 2)] for x, y in q])
    print('  fixed frames:', [i + 1 for i in range(n) if not good[i]])
    return out

def run(sid):
    S = SHOTS[sid]; d = os.path.join(SEQ, sid); os.makedirs(d, exist_ok=True)
    for f in os.listdir(d):
        if f.endswith(('.jpg', '.webp')): os.remove(os.path.join(d, f))
    src = (os.path.join(H5, S['src']), S['ss'], S['t'], S['vf'])
    if S['key']:   # pass 1: the screen's corners in every frame, checked against their neighbours
        track = fix_track([quad((fr[..., 1].astype(np.int16) - np.maximum(fr[..., 0], fr[..., 2]).astype(np.int16)) > 60) for fr in frames(*src)])
    tips = []
    for i, fr in enumerate(frames(*src)):   # pass 2: key, despill, grade
        a = fr.astype(np.float32)
        if S['key']:
            dom = a[..., 1] - np.maximum(a[..., 0], a[..., 2])          # how green: 0 on skin and wood, ~90–250 on the screen
            q = track[i]
            k = np.clip((dom - 14) / 40, 0, 1)                          # 0 = keep, 1 = screen
            if q:    # only inside the screen (grown by 12 px): green elsewhere in the shot stays as it is
                c = np.mean(q, 0); grow = lambda px: [tuple(c + (np.array(p) - c) * (1 + px / max(1, np.linalg.norm(np.array(p) - c)))) for p in q]
                im = Image.new('L', (a.shape[1], a.shape[0]), 0); ImageDraw.Draw(im).polygon(grow(12), fill=255); k = k * (np.asarray(im) > 0)
                im3 = Image.new('L', (a.shape[1], a.shape[0]), 0); ImageDraw.Draw(im3).polygon(grow(26), fill=255); near = np.asarray(im3) > 0   # the bezel: spill only
                if S.get('tip'):   # the thumb: what covers the screen (inside it, shrunk by 4%)
                    inner = [tuple(c + (np.array(p) - c) * 0.96) for p in q]; im2 = Image.new('L', (a.shape[1], a.shape[0]), 0); ImageDraw.Draw(im2).polygon(inner, fill=255)
                    tips.append(thumb_tip((np.asarray(im2) > 0) & (dom < 30), q))
            spill = (dom > 0) & (near | (S.get('despill') == 'all')) if q else dom > 1e9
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
