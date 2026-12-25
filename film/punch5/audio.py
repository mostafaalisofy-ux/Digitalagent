#!/usr/bin/env python3
"""Punch5 music and sound effects: royalty-free files from the Mixkit library, kept out of git (the licences allow them in
our videos, not redistribution on their own). Fetches any that are missing into handover/launch-film/punch5/audio/.
  music  m<id>.mp3  https://assets.mixkit.co/music/<id>/<id>.mp3                     Mixkit Stock Music Free License
  sfx    s<id>.mp3  https://assets.mixkit.co/active_storage/sfx/<id>/<id>-preview.mp3   Mixkit Sound Effects Free License
The reels name what they use (REEL.music, REEL.sfx); README.md lists each file's title.
Usage (repo root): python3 film/punch5/audio.py"""
import os, re, subprocess
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); D = os.path.join(ROOT, 'handover/launch-film/punch5/audio')
os.makedirs(D, exist_ok=True)
used = set()
for f in os.listdir(os.path.dirname(os.path.abspath(__file__))):
    if f.endswith('.js'): used |= set(re.findall(r"'([ms]\d+)'", open(os.path.join(os.path.dirname(os.path.abspath(__file__)), f)).read()))
for n in sorted(used):
    out = os.path.join(D, n + '.mp3')
    if os.path.exists(out): continue
    i = n[1:]; url = f'https://assets.mixkit.co/music/{i}/{i}.mp3' if n[0] == 'm' else f'https://assets.mixkit.co/active_storage/sfx/{i}/{i}-preview.mp3'
    subprocess.run(['curl', '-sSL', '--fail', '-o', out, url], check=True); print('fetched', n)
print(len(used), 'files in use')
