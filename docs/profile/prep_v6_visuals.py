#!/usr/bin/env python3
"""Clean the owner's AI cover / close visuals for profile v6 (2026-12-21). The generations carry baked-in text, an AI-drawn copy of the
logo and fake QR codes; none of that may ship (the logo comes only from brand/production/logo, text is set live, QR codes are real).
This removes everything left of the character (text, logo, QR, icons) by inpainting it from the surrounding background, and keeps
the character and the scene untouched. Output: handover/profile/v6/visuals/<name>.png at 1920 px wide (Lanczos).
Usage (repo root): python3 docs/profile/prep_v6_visuals.py"""
import os, cv2, numpy as np
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); D = os.path.join(ROOT, 'handover/profile/v6/visuals')
# name: (source, region to clean as fractions [x0, y0, x1, y1] of the frame, light background?)
JOBS = {'cover_dark': ('ai_1.webp', [[0.0, 0.0, 0.50, 0.84]], False),
        'close_dark': ('ai_10.webp', [[0.0, 0.0, 0.56, 0.845]], False),
        'cover_light': ('ai_11.webp', [[0.0, 0.08, 0.47, 0.71], [0.0, 0.70, 0.30, 0.81]], True),
        'start_bubble': ('ai_5.webp', [], False),
        # v8 (light profile): Tamm at the desk, and Tamm sitting. Regions with 'F' are cleared completely (a dark card over a plain wall).
        'hello_light': ('ai_12.webp', [[0.04, 0.10, 0.47, 0.71]], True),
        'close_light': ('ai_9.webp', [[0.02, 0.04, 0.14, 0.25], [0.30, 0.0, 1.0, 0.62, 'F'], [0.45, 0.62, 1.0, 0.86, 'F']], True)}
for name, (src, regions, light) in JOBS.items():
    im = cv2.imread(os.path.join(D, src)); h, w = im.shape[:2]
    mask = np.zeros((h, w), np.uint8)
    for reg in regions:
        x0, y0, x1, y1 = reg[:4]; X0, Y0, X1, Y1 = int(x0 * w), int(y0 * h), int(x1 * w), int(y1 * h)
        sub = im[Y0:Y1, X0:X1].astype(int); bg = cv2.medianBlur(im, 61)[Y0:Y1, X0:X1].astype(int)
        diff = np.abs(sub - bg).max(axis=2)                     # anything that stands out from the smooth background: type, logo, QR, icons
        m = (diff > (14 if light else 16)).astype(np.uint8) * 255
        m = cv2.dilate(m, np.ones((9, 9), np.uint8), iterations=2)
        if len(reg) > 4: m[:] = 255
        mask[Y0:Y1, X0:X1] = np.maximum(mask[Y0:Y1, X0:X1], m)
    out = im
    if mask.any():   # refill the marked pixels from a smooth 2-D fit of the clean background around them (degree 4), plus matching grain
        x1 = int(max(r[2] for r in regions) * w); ys, xs = np.mgrid[0:h, 0:x1]; clean = (mask[:, :x1] == 0)
        if light: clean &= cv2.cvtColor(im[:, :x1], cv2.COLOR_BGR2GRAY) > 195   # learn only from the light wall, never from Tamm or props
        X, Y = xs / w, ys / h; terms = [X ** i * Y ** j for i in range(5) for j in range(5 - i)]
        Amat = np.stack([t[clean] for t in terms], 1); full = np.stack([t.ravel() for t in terms], 1)
        fit = np.zeros((h, x1, 3))
        for c in range(3): coef, *_ = np.linalg.lstsq(Amat, im[:, :x1, c][clean].astype(float), rcond=None); fit[..., c] = (full @ coef).reshape(h, x1)
        grain = im[:, :x1].astype(float) - cv2.GaussianBlur(im[:, :x1], (0, 0), 3).astype(float); g = float(np.std(grain[clean]))
        fit += np.random.default_rng(3).normal(0, g, fit.shape)
        if any(len(r) > 4 for r in regions):   # fully cleared areas: each row takes the wall's own colour (median of its clean light pixels)
            g2 = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY); ok = (mask == 0) & (g2 > 195); prof = np.full((h, 3), np.nan)
            for y in range(h):
                if ok[y].sum() > 20: prof[y] = np.median(im[y][ok[y]], axis=0)
            idx = np.arange(h)
            for c in range(3): good = ~np.isnan(prof[:, c]); prof[:, c] = np.interp(idx, idx[good], prof[good, c])
            prof = cv2.GaussianBlur(prof.astype(np.float32)[:, None, :], (0, 0), 6)[:, 0, :]
            forced = np.zeros((h, w), bool)
            for r in regions:
                if len(r) > 4: forced[int(r[1] * h):int(r[3] * h), int(r[0] * w):int(r[2] * w)] = True
            rows = np.repeat(prof[:, None, :], x1, axis=1) + np.random.default_rng(5).normal(0, g, (h, x1, 3))
            fit = np.where(forced[:, :x1, None], rows, fit)
        mm = cv2.GaussianBlur(cv2.dilate(mask, np.ones((15, 15), np.uint8)), (0, 0), 7)[:, :x1, None] / 255.0
        out = im.astype(float); out[:, :x1] = out[:, :x1] * (1 - mm) + fit * mm; out = np.clip(out, 0, 255).astype(np.uint8)
    out = cv2.resize(out, (1920, round(1920 * h / w)), interpolation=cv2.INTER_LANCZOS4)
    cv2.imwrite(os.path.join(D, name + '.png'), out); cv2.imwrite(os.path.join(D, name + '_mask.png'), mask)
    print(name, out.shape, 'masked', round(mask.mean() / 2.55, 1), '%')
