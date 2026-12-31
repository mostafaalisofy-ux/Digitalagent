# «الأمنية مش خطة»: the paper plane (9:16, 32 s, Arabic, New Year 2027)

**Story.** Every January the same wish: «السنة دي هنبيع أكتر» on a sheet, last year's copy in the drawer. The wind turns the sheet over; its back asks «إزاي؟». Four folds answer (goal, audience, offer, a number to measure) and the sheet becomes a plane. It flies past real client work, draws a rising line (no figures), crosses the sunrise («2027، الأمنية بقت خطة.») and lands on an order: «نفس الورقة. بس اتطوت صح.» The plane then flies up the 45° channel and becomes the blade of the original logo: «قولها… تمّت.»

| Film | Beat | Source |
|---|---|---|
| 0–8 | Desk, drawer, the sheet turns | The owner's Gemini clip 1 (`src/g1.mp4`); the writing is tracked onto the paper in `bake1.py` |
| 8–12 | Four folds | three.js sheet, starting on the exact pose of clip 1's last frame |
| 12–18 | Client work, then measuring | three.js corridor; approved work from `site/public/work` and `work-motion`, whole pieces |
| 18–26 | Sunrise, doorstep | Gemini clip 2 (`src/g2.mp4`), repaired in `bake2.py` (a false band of sky over the door) |
| 26–32 | Logo, Tamm | original SVG paths |

The handwriting (Playpen Sans Arabic, OFL) is a prop; all film type is Cairo. The Gemini clips hold no people, text or logos. No voice-over.

## Build (repo root)

Sources in `handover/launch-film/paperplane/src/`: `g1.mp4`, `g2.mp4`, `m33.mp3` (Mixkit music 33, Stock Music Free License). A scratch folder `MODS` with `npm i three esbuild @fontsource/playpen-sans-arabic`; Python with numpy, scipy, opencv-python.

1. `node film/paperplane/ink.mjs $MODS/node_modules/@fontsource/playpen-sans-arabic/files/playpen-sans-arabic-arabic-600-normal.woff2`
2. `python3 film/paperplane/bake1.py`, `bake2.py`, `grain.py`, then `bash film/paperplane/interp.sh` (24 to 60 fps, about 10 minutes)
3. `MODS=… node film/paperplane/render.mjs --part k --parts 4` for k = 0..3 (`--frames 8.6,12` for spot frames)
4. `python3 film/paperplane/mix.py`

Instagram feed cut (4:5, 1080×1350): the same steps 3 and 4 with `--feed`. The picture is a moving window over the 9:16 frame; type, sheet, logo and Tamm have their own 4:5 positions (`L(tall, feed)` in `film.js`).

Output: `handover/launch-film/paperplane/`. Approved for publishing by the owner on 1 January 2027 (D-078).

## Caption (TikTok and Instagram; approved with the film, D-078)

كل يناير نفس الأمنية: «السنة دي هنبيع أكتر». بس الأمنية مش خطة تسويق.
لو عايز تزود مبيعاتك في 2027، ابدأ بأربع حاجات: هدف واضح، جمهور محدد، عرض يتفهم، ورقم تقيسه.
هدفك إيه في 2027؟ اكتبه في كومنت بالرقم.
#تسويق #تسويق_الكتروني #خطة_تسويقية #بيزنس #2027

Keywords: Google Ads volumes for Egypt (DataForSEO) and the wording of high-view TikTok videos; TikTok's own search volumes were not available.
