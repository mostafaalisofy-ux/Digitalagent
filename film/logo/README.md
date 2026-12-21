# Logo animation: «قولها… تمّت»

The SayTamm symbol, animated on its own two original paths (`brand/production/logo`, never redrawn), with a sonic logo synthesised from scratch.

## The idea

| Time (full cut) | Picture | Sound |
|---|---|---|
| 0.30 – 1.20 | A typing caret blinks twice: the brief being said. The caret is the left edge of the T's stem. | Two soft key ticks |
| 1.20 – 1.70 | The caret widens into the stem and the crossbar extends both ways: the T is said. | A rising breath, a faint A4 and bell |
| 1.66 – 1.98 | Thin construction guides draw the blade's 45° channel and the crossbar's right edge. | A drafting hiss |
| 1.98 – 2.13 | The blade slams up its channel from the lower left (motion blur, 2 px between samples) and locks under the crossbar's edge. | A whoosh that travels from the left into the centre |
| 2.13 | Lock = «تم». The camera takes a small push that rises over 2 frames, then eases off. The guides retract into the lock point. | Sub drop, tight transient, a warm D add9 chord (FM electric piano) with a bell on top, in a short room |
| 2.13 – 3.80 | The blade settles its last 3% and the symbol holds. | The tail fades into the held frame |

The motion follows the brand guidelines (v2, Motion page):
- One purposeful move along the blade's 45°.
- Fast-out easing, no bounce and no elastic.
- No glow, light leaks or particles.
- Purple stays at about 1% of the frame.

Tagline cuts type the line under the symbol with the same caret:
- English: "Say it. Tamm it." in Satoshi 700.
- Arabic: «قول. تم.» in Cairo 800, right to left.

There is no wordmark yet, so the name is never set as a lockup (OQ-05).

## Files

| File | What it does |
|---|---|
| `timing.json` | One timing source for picture and sound. Cuts: `full` (3.8 s), `sting` (2.3 s), `tag-en` (5.0 s), `tag-ar` (4.7 s). |
| `logo.html` | Canvas engine: caret→T reveal through clips, guides, blade, camera, tagline, themes (`dark`, `light`, `alpha-white`, `alpha-black`). It works out the number of motion-blur sub-frames per frame and averages them in float. |
| `render.mjs` | Playwright renderer. `--frames t1,t2` writes spot frames; otherwise it writes a lossless FFV1 master (in parts with `--part k --parts n`). |
| `sound.py` | numpy/scipy synthesis of the sonic logo, mastered to −14 LUFS / −1 dBTP. Needs `pip install scipy`. |
| `build.py` | Renders every version and encodes the deliverables to `handover/launch-film/logo/deliver/`. |

```bash
python3 film/logo/sound.py
```

```bash
python3 film/logo/build.py
```

## Deliverables (`handover/launch-film/logo/deliver/`, not in git)

| File | Use |
|---|---|
| `SayTamm_Logo_Animation_16x9_4K.mp4` / `_1080p.mp4` | Master: YouTube, presentations, screens |
| `SayTamm_Logo_Animation_9x16.mp4` | Reels, stories, TikTok, Snapchat |
| `SayTamm_Logo_Animation_1x1.mp4` | Feed posts, LinkedIn |
| `SayTamm_Logo_Animation_16x9_Light.mp4` | Light backgrounds |
| `SayTamm_Logo_Animation_16x9_Alpha_White.mov` / `.webm` | Transparent, white T: overlay on dark footage. ProRes 4444 for editors, VP9 for the web. |
| `SayTamm_Logo_Animation_16x9_Alpha_Black.mov` / `.webm` | Transparent, obsidian T: overlay on light footage |
| `SayTamm_Logo_Sting_16x9.mp4` / `_9x16.mp4` | 2.3 s sting for the start or end of films and reels |
| `SayTamm_Logo_Tagline_EN_*.mp4` / `_AR_*.mp4` | The animation, then the typed tagline (16:9 and 9:16) |
| `SayTamm_Sonic_Logo_*.wav` | The sound alone, 48 kHz / 24-bit |
| `*_cover.png` | The last frame of each version, lossless |

Colours are checked after encoding:
- Purple decodes to (107, 52, 254), which is #6C35FF.
- The background decodes to (9, 8, 13), which is Obsidian.
- Files are tagged BT.709.

Satoshi (for the English tagline) is loaded from the local licensed files (D-027). Cairo is loaded from `site/public/fonts/cairo`.
