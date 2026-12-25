#!/usr/bin/env python3
"""Launch reels: the owner's two Gemini (Veo) clips (2026-12-02, 720×1280, 24 fps, 10 s) → 1080×1920 JPEG sequences and foley WAVs.
Sources go in handover/launch-film/launchreels/src/ (gemini_ink.mp4, gemini_push.mp4). Usage (repo root): python3 film/launchreels/prep.py"""
import os, subprocess
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); D = os.path.join(ROOT, 'handover/launch-film/launchreels')
for k in ('ink', 'push'):
    src, seq = os.path.join(D, 'src', f'gemini_{k}.mp4'), os.path.join(D, 'seq', k); os.makedirs(seq, exist_ok=True)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', src, '-vf', 'scale=1080:1920:flags=lanczos,unsharp=5:5:0.55:5:5:0,eq=contrast=1.04:saturation=1.03',
                    '-q:v', '2', os.path.join(seq, '%04d.jpg')], check=True)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', src, '-vn', '-ac', '2', '-ar', '48000', os.path.join(D, f'foley_{k}.wav')], check=True)
    print(k, len(os.listdir(seq)), 'frames')
