#!/usr/bin/env python3
"""Gemini clip 2, 720p to 1080x1920. Shot A: the plane's mask, so «2027» can stand behind it. Shot B: from frame ~166 the generated clip has a false
band of sky across the top; it is rebuilt from the clean frame 164, registered to every later frame. Output: work/b2/%03d.png, work/m2/%03d.png."""
import os, sys, cv2, numpy as np
from scipy.signal import savgol_filter
H = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../handover/launch-film/paperplane')); W = f'{H}/work'
for d in ('b2', 'm2'): os.makedirs(f'{W}/{d}', exist_ok=True)
cap = cv2.VideoCapture(f'{H}/src/g2.mp4'); F = []
while True:
    ok, f = cap.read()
    if not ok: break
    F.append(f)
S = 1.5; cut = next(k for k in range(100, 140) if np.abs(F[k].astype(int) - F[k - 1]).mean() > 25); print('cut', cut, 'n', len(F))
REF = 164; ref = F[REF]; band = 312; g = lambda x: cv2.cvtColor(x, cv2.COLOR_BGR2GRAY)
sift = cv2.SIFT_create(4000); BF = cv2.BFMatcher()
def feats(im):
    m = np.zeros(im.shape[:2], np.uint8); m[330:1240] = 255; m[540:1000, 60:600] = 0; return sift.detectAndCompute(g(im), m)
kr, dr = feats(ref); Ms = {}
for k in range(REF, len(F)):
    kk, dd = feats(F[k]); mt = [a for a, b in BF.knnMatch(dr, dd, 2) if a.distance < .7 * b.distance]
    A, inl = cv2.estimateAffinePartial2D(np.float32([kr[m.queryIdx].pt for m in mt]), np.float32([kk[m.trainIdx].pt for m in mt]), ransacReprojThreshold=2); Ms[k] = A
ks = sorted(Ms); arr = np.array([Ms[k].ravel() for k in ks]); sm = savgol_filter(arr, 15, 2, axis=0); print('fit residual px', np.abs(arr - sm)[:, [2, 5]].max(0), 'scale end', arr[-1][0])
want = [int(x) for x in sys.argv[1].split(',')] if len(sys.argv) > 1 else range(len(F)); up = lambda im: cv2.resize(im, None, fx=S, fy=S, interpolation=cv2.INTER_LANCZOS4)
for k in want:
    im = F[k].astype(np.float32)
    if k >= REF:
        w = cv2.warpAffine(ref, sm[k - REF].reshape(2, 3), (720, 1280), flags=cv2.INTER_LANCZOS4, borderMode=cv2.BORDER_REFLECT).astype(np.float32)
        a = np.clip((band - np.arange(1280)) / 26, 0, 1)[:, None, None] * min(1, (k - REF + 1) / 2)
        ys = slice(band - 20, band + 30); w *= cv2.GaussianBlur((cv2.GaussianBlur(im, (0, 0), 14)[ys].mean(0) + 4) / (cv2.GaussianBlur(w, (0, 0), 14)[ys].mean(0) + 4), (1, 61), 0)[None]; im = w * a + im * (1 - a)
    if k < cut:  # plane mask: GrabCut seeded from the plane's box, refined with the previous mask
        sm2 = cv2.resize(F[k], (360, 640)); b = np.zeros((1, 65)); f2 = np.zeros((1, 65)); y = np.interp(k, [0, 72, 118], [365, 375, 295]); m = np.full((640, 360), 0, np.uint8); m[int(y - 100):int(y + 110), 12:352] = 3
        hsv = cv2.cvtColor(sm2, cv2.COLOR_BGR2HSV); cv2.grabCut(sm2, m, (12, int(y - 100), 340, 210), b, f2, 6, cv2.GC_INIT_WITH_RECT)
        m = ((m == 1) | (m == 3)).astype(np.uint8); n, l, st, _ = cv2.connectedComponentsWithStats(m); m = (l == 1 + st[1:, 4].argmax()).astype(np.uint8) if n > 1 else m
        a = cv2.GaussianBlur(cv2.resize(m * 255, (1080, 1920), interpolation=cv2.INTER_CUBIC), (0, 0), 2); cv2.imwrite(f'{W}/m2/{k + 1:03d}.png', np.dstack([a * 0, a * 0, a * 0, a]))
    im = up(np.clip(im, 0, 255).astype(np.uint8)).astype(np.float32); im = np.clip(im + .45 * (im - cv2.GaussianBlur(im, (0, 0), 1.6)), 0, 255); cv2.imwrite(f'{W}/b2/{k + 1:03d}.png', im.astype(np.uint8))
