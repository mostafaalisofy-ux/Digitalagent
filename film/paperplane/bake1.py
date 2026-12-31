#!/usr/bin/env python3
"""Gemini clip 1: tracks the paper frame by frame (contour, four edges, corners), writes the wish on its front, «إزاي؟» on its back and
last year's wish on the sheet in the drawer, then upscales to 1080x1920. Output: work/b1/%03d.png and work/quads.json."""
import os, sys, json, cv2, numpy as np
H = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../handover/launch-film/paperplane')); W = f'{H}/work'; os.makedirs(f'{W}/b1', exist_ok=True)
cap = cv2.VideoCapture(f'{H}/src/g1.mp4'); F = []
while True:
    ok, f = cap.read()
    if not ok: break
    F.append(f)
N = len(F); S = 1.5
def contour(f, q):
    h = cv2.cvtColor(f, cv2.COLOR_BGR2HSV); m = ((h[..., 2] > 112) & (h[..., 1] < 140)).astype(np.uint8)
    near = np.zeros(m.shape, np.uint8); cv2.fillConvexPoly(near, cv2.convexHull(np.int32(q)), 1); m &= cv2.dilate(near, np.ones((61, 61)))
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((5, 5))); cs, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    if not cs: return None, None
    c = max(cs, key=cv2.contourArea); mm = np.zeros(m.shape, np.uint8); cv2.drawContours(mm, [c], -1, 255, -1); return c[:, 0].astype(float), mm
def step(f, q):
    """q: 4 corners in order; returns refined corners + edge midpoints"""
    c, m = contour(f, q)
    if c is None: return None
    hh, ww = f.shape[:2]; pts = c[(c[:, 0] > 3) & (c[:, 0] < ww - 4) & (c[:, 1] > 3) & (c[:, 1] < hh - 4)]; q = q.copy()
    for it in range(3):
        L = []; D = []
        for i in range(4):
            a, b = q[i], q[(i + 1) % 4]; v = b - a; n = np.hypot(*v); v /= n; r = pts - a; D.append(np.where((r @ v > n * .06) & (r @ v < n * .94), np.abs(r @ [-v[1], v[0]]), 1e9))
        D = np.array(D); own = D.argmin(0); best = D.min(0)
        for i in range(4):
            s = pts[(own == i) & (best < 45)]
            if len(s) < 12: a, b = q[i], q[(i + 1) % 4]; L.append((a, b - a)); continue
            vx, vy, x, y = cv2.fitLine(s.astype(np.float32), cv2.DIST_HUBER, 0, .01, .01).ravel(); L.append((np.array([x, y]), np.array([vx, vy])))
        nq = []
        for i in range(4):
            (p, u), (r, w) = L[i - 1], L[i]; A = np.array([u, -w]).T
            x = p + u * np.linalg.solve(A, r - p)[0] if abs(np.linalg.det(A)) > 1e-3 * np.hypot(*u) * np.hypot(*w) else q[i]
            if 8 < x[0] < ww - 8 and 8 < x[1] < hh - 8:
                d = np.hypot(*(c - x).T); j = d.argmin(); x = c[j] if d[j] < 30 else x
            nq.append(x)
        q = np.array(nq)
    mids = []
    for i in range(4):
        a, b = q[i], q[(i + 1) % 4]; s = pts[(own == i) & (best < 45)]; v = b - a; n = np.hypot(*v); v /= n; k = (s - a) @ v / n; s = s[(k > .4) & (k < .6)]; M = (a + b) / 2
        nrm = np.array([-v[1], v[0]]); mids.append(M + nrm * (np.median((s - a) @ nrm) if len(s) > 3 else 0))
    return q, np.array(mids), m
def coons(q, m, w, h):
    """maps every texel of a w x h sheet; corners TL TR BR BL, edge mids top right bottom left"""
    u, v = np.meshgrid(np.linspace(0, 1, 41), np.linspace(0, 1, 41)); u = u[..., None]; v = v[..., None]
    e = lambda a, mid, b, t: a * (1 - t) ** 2 + (2 * mid - (a + b) / 2) * 2 * t * (1 - t) + b * t ** 2
    TL, TR, BR, BL = q; t, r, b, l = m
    return (1 - v) * e(TL, t, TR, u) + v * e(BL, b, BR, u) + (1 - u) * e(TL, l, BL, v) + u * e(TR, r, BR, v) - ((1 - u) * (1 - v) * TL + u * (1 - v) * TR + (1 - u) * v * BL + u * v * BR)
def stamp(img, ink, grid, gain=.9, clip=None):
    h, w = ink.shape[:2]; n = 40; acc = np.zeros(img.shape[:2], np.float32); g = grid * S
    # cell by cell perspective warp of the alpha
    al = ink[..., 3].astype(np.float32) / 255
    for j in range(n):
        for i in range(n):
            x0, x1, y0, y1 = i * w / n, (i + 1) * w / n, j * h / n, (j + 1) * h / n
            if al[int(y0):int(y1) + 1, int(x0):int(x1) + 1].max() < .02: continue
            d = np.float32([g[j, i], g[j, i + 1], g[j + 1, i + 1], g[j + 1, i]]); bx, by = np.floor(d.min(0)).astype(int) - 1; ex, ey = np.ceil(d.max(0)).astype(int) + 2
            bx, by = max(bx, 0), max(by, 0); ex, ey = min(ex, img.shape[1]), min(ey, img.shape[0])
            if ex <= bx or ey <= by: continue
            M = cv2.getPerspectiveTransform(np.float32([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]), np.float32(d - [bx, by])) if cv2.contourArea(d) > .5 else None
            if M is None: continue
            p = cv2.warpPerspective(al, M, (ex - bx, ey - by), flags=cv2.INTER_AREA); k = np.zeros(p.shape, np.uint8); cv2.fillConvexPoly(k, np.round((d - [bx, by]) * 16).astype(np.int32), 1, cv2.LINE_8, 4)
            acc[by:ey, bx:ex] = np.maximum(acc[by:ey, bx:ex], p * k)
    acc = cv2.GaussianBlur(acc, (0, 0), .8)
    if clip is not None: acc = acc * clip
    c = np.array([43, 26, 28], np.float32) / 255; a = (acc * gain)[..., None]; return (img * (1 - a) + img * c * a)
Q = {}
q = np.array([[90, 797], [285, 747], [537, 822], [341, 892]], float)  # L T R B, frame 5
for k in range(4, -1, -1):
    r = step(F[k], q); Q[k] = r
for k in range(4, 160):
    r = step(F[k], q)
    if r is None: break
    q, *_ = r; Q[k] = r
q = np.array([[-12, 142], [705, 99], [724, 1108], [25, 1160]], float)  # TL TR BR BL, last frame
for k in range(N - 1, 163, -1):
    r = step(F[k], q)
    if r is None: break
    q, *_ = r; Q[k] = r
json.dump({k: [r[0].tolist(), r[1].tolist()] for k, r in Q.items()}, open(f'{W}/quads.json', 'w'))
wish, how, y26 = (cv2.imread(f'{H}/ink/{n}.png', -1) for n in ('wish', 'how', 'y26'))
dq = np.array([[185, 1062], [420, 968], [562, 1048], [372, 1172]], float)  # sheet in the drawer L T R B
want = [int(x) for x in sys.argv[1].split(',')] if len(sys.argv) > 1 else range(N)
for k in want:
    im = cv2.resize(F[k], None, fx=S, fy=S, interpolation=cv2.INTER_LANCZOS4).astype(np.float32); im = np.clip(im + .45 * (im - cv2.GaussianBlur(im, (0, 0), 1.6)), 0, 255)
    pm = np.zeros(im.shape[:2], np.float32) if k not in Q else cv2.GaussianBlur(cv2.resize(Q[k][2], (im.shape[1], im.shape[0])).astype(np.float32) / 255, (0, 0), 1.2)
    # drawer: baseline runs L -> B, up towards T
    L, T, R, B = dq; g = coons(np.array([T, R, B, L]), np.array([(T + R) / 2, (R + B) / 2, (B + L) / 2, (L + T) / 2]), 1200, 900)
    im = stamp(im, y26, g, .62, 1 - pm)
    if k in Q:
        q, m, _ = Q[k]
        if k < 159:  # front, sheet seen as T R B L with the text reading along L -> B
            im = stamp(im, wish, coons(q[[1, 2, 3, 0]], m[[1, 2, 3, 0]], 1400, 1000), .9)
        elif k >= 167: im = stamp(im, how, coons(q, m, 1000, 1400), .9 * min(1, (k - 166) / 4))
    cv2.imwrite(f'{W}/b1/{k + 1:03d}.png', np.clip(im, 0, 255).astype(np.uint8))
