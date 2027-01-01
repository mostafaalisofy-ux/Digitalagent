#!/usr/bin/env python3
"""Paper texture for the 3D sheet, taken from the last frame of Gemini clip 1 (the match cut), flattened and tiled to 1000x1400."""
import cv2, numpy as np, os
H = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../handover/launch-film/paperplane')); c = cv2.VideoCapture(f'{H}/src/g1.mp4'); f = None
while True:
    ok, x = c.read()
    if not ok: break
    f = x
p = f[170:1070, 40:680].astype(np.float32); g = p.mean(2); d = g - cv2.GaussianBlur(g, (0, 0), 25); d = cv2.resize(d, None, fx=1.4, fy=1.4, interpolation=cv2.INTER_CUBIC)
d = np.block([[d, d[:, ::-1]], [d[::-1], d[::-1, ::-1]]])[:1400, :1000]; b = np.array([222, 236, 243], np.float32)  # BGR
cv2.imwrite(f'{H}/work/grain.png', np.clip(b + d[..., None] * 1.5, 0, 255).astype(np.uint8))
