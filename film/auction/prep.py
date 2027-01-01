# Keys the owner's Gemini green-screen clip of Tamm into RGBA frames, cropped to one box for the whole clip. Run from repo root.
import glob, os, subprocess, shutil
import numpy as np
from PIL import Image, ImageFilter
H = 'handover/launch-film/auction'; W = f'{H}/work'; os.makedirs(f'{W}/raw', exist_ok=True); os.makedirs(f'{W}/tamm', exist_ok=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{H}/src/tamm.mp4', f'{W}/raw/%04d.png'], check=True)
fs = sorted(glob.glob(f'{W}/raw/*.png')); out = []; box = [9999, 9999, 0, 0]
for f in fs:
    a = np.asarray(Image.open(f).convert('RGB')).astype(np.float32); r, g, b = a[..., 0], a[..., 1], a[..., 2]
    d = g - np.maximum(r, b); al = np.clip(1 - (d - 8) / 30, 0, 1)
    al = np.asarray(Image.fromarray((al * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.6)))
    rgb = a.copy(); rgb[..., 1] = np.minimum(g, np.maximum(r, b) + 2)
    im = Image.fromarray(np.dstack([rgb, al]).astype(np.uint8), 'RGBA'); out.append(im)
    ys, xs = np.where(al > 40); box = [min(box[0], xs.min()), min(box[1], ys.min()), max(box[2], xs.max()), max(box[3], ys.max())]
box = [max(0, box[0] - 4), max(0, box[1] - 4), min(720, box[2] + 5), min(1280, box[3] + 5)]
for i, im in enumerate(out): im.crop(box).save(f'{W}/tamm/{i + 1:04d}.png')
shutil.rmtree(f'{W}/raw'); print(len(out), 'frames, box', box, 'size', (box[2] - box[0], box[3] - box[1]))
