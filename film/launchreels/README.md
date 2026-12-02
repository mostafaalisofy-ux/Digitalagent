# Launch reels: real footage + SayTamm motion (9:16, English and Arabic)

Three social reels for the launch (owner, 2026-12-02: «creative, the launch is very close»). The footage is the owner's two Gemini
(Veo) clips, generated from prompts written in this session: no people, no hands, no text or logos in the footage. Every word, the
blade transition, the steps line and the end card are drawn in `film.html`; the logo is the original SVG.

| Reel | Length | Story |
|---|---|---|
| `push` «قولها. تمّت.» / Say it. Done. | 15 s | «قولها.» is typed; the blade opens on the sphere run; brief → plan → work light up as it rolls; on the drop into the purple ring: «تمّت.» and «من البريف إلى النتيجة، بفريق واحد.»; end card |
| `ink` «فكرة. خطة. تنفيذ.» / Idea. Plan. Done. | 14 s | «عندك فكرة؟»; the ink drop lands: «فكرة.»; the drop becomes a line: «خطة.»; the line lifts into a ribbon: «تنفيذ.»; end card |
| `launch` | 22.5 s | «كل شيء يبدأ بفكرة.» → the ink (idea, plan, done) → the blade → the sphere (brief, plan, work) → «تمّت.» → end card |

- 1080×1920, 60 fps, 2 sub-frames blended; footage upscaled from 720×1280 (Lanczos, light sharpening).
- English: Satoshi (D-027). Arabic: IBM Plex Sans Arabic, layout mirrored; the logo blade is never mirrored.
- Sound: a score generated in code (no music licence) plus the clips' own foley, mastered to −14 LUFS / −1 dBTP.
- Text stays in the top 55% of the frame (clear of the Reels/TikTok interface at the bottom).
- Approved facts only; no figures. End card: symbol, «قول. تم.», Say it. Tamm it., the agency line, «ابدأ مشروعك», saytamm.com.

## Build

```bash
python3 film/launchreels/prep.py
```

```bash
RL=push SL=ar bash film/launchreels/render_parallel.sh
```

`RL` is `push`, `ink` or `launch`; `SL` is `ar` or `en`. Spot frames: `RL=ink SL=ar node film/launchreels/render.mjs --frames 1,4.5`.
Sources: `handover/launch-film/launchreels/src/gemini_ink.mp4`, `gemini_push.mp4`. Output: `handover/launch-film/launchreels/SayTamm_{SayItDone|IdeaPlanDone|Launch}_{AR|EN}_9x16.mp4` and `cover_{reel}_{lang}.jpg`.
