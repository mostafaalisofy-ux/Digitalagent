#!/usr/bin/env python3
"""«من فكرة لبيعة» film: Mixkit (Free License) clips to 30 fps 9:16 JPEG sequences in handover/launch-film/idea2sale/seq/<name>/.
Download first into .../stock/: https://assets.mixkit.co/videos/<id>/<id>-1080.mp4 (as v<id>.mp4) and music 823 (m823.mp3)."""
import os, subprocess
H = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../handover/launch-film/idea2sale'))
# name: (id, start s, length s, horizontal crop position 0..1)
SHOTS = {'idea': ('2569', 3.0, 2.4, .30), 'plan': ('50110', 0.6, 2.4, .30), 'design': ('921', 0.5, 2.4, .44),
         'shoot': ('41282', 2.0, 2.4, .34), 'post': ('144', 3.0, 2.4, .27), 'measure': ('308', 3.0, 2.4, .34),
         'order': ('42137', 1.5, 2.9, .40)}
for n, (i, ss, t, x) in SHOTS.items():
    d = f'{H}/seq/{n}'; os.makedirs(d, exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(ss), '-t', str(t), '-i', f'{H}/stock/v{i}.mp4', '-vf',
                    f'fps=30,scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920:(iw-1080)*{x}:0', '-q:v', '3', f'{d}/%04d.jpg'], check=True)
    print(n, len(os.listdir(d)))
