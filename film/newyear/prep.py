#!/usr/bin/env python3
"""New Year 2027 film: Mixkit (Free License) clips to 30 fps 9:16 JPEG sequences in handover/launch-film/newyear/seq/<name>/.
Download first into handover/launch-film/newyear/stock/: https://assets.mixkit.co/videos/<id>/<id>-1080.mp4 (as v<id>.mp4)
and https://assets.mixkit.co/music/823/823.mp3 (as m823.mp3)."""
import os, subprocess
H = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../handover/launch-film/newyear'))
# name: (id, start s, length s, horizontal crop position 0..1)
SHOTS = {'sun': ('4831', 1.0, 2.4, .26), 'coffee': ('41859', 2.0, 2.4, .42), 'write': ('50110', 0.6, 2.4, .30),
         'plant': ('43697', 1.0, 2.4, .50), 'hands': ('4624', 3.0, 2.4, .28), 'flowers': ('1168', 2.0, 2.4, .40),
         'fire': ('4064', 3.0, 2.9, .42), 'bay': ('4157', 6.0, 4.0, .60)}
for n, (i, ss, t, x) in SHOTS.items():
    d = f'{H}/seq/{n}'; os.makedirs(d, exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(ss), '-t', str(t), '-i', f'{H}/stock/v{i}.mp4', '-vf',
                    f'fps=30,scale=-2:1920:flags=lanczos,crop=1080:1920:(iw-1080)*{x}:0', '-q:v', '3', f'{d}/%04d.jpg'], check=True)
    print(n, len(os.listdir(d)))
