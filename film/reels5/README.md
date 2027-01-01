# Reels5: five 9:16 reels for SayTamm

Five short reels (25–30 s each). Each one teaches one marketing idea, then closes the same way: the Gulf «قول… تم» call, a «تمّ.» / "Done." stamp, a purple 45° wipe and the end card (symbol, www.saytamm.com, the agency line).

Every reel mixes several kinds of material:
- stock footage (hands only, no faces)
- motion graphics and kinetic type
- narration
- our own material: Tamm in reel 5

| # | Config | Language | Idea | Length |
|---|--------|----------|------|--------|
| 1 | `1` `checkout` | Arabic | The road to checkout: every extra step loses buyers | 29.0 s |
| 2 | `2` `promise` | Arabic | The ad is a promise; the page must keep it | 28.6 s |
| 3 | `3` `ai-brief` | Arabic | AI speeds up execution; the brief and the strategy decide the result | 29.5 s |
| 4 | `4` `before-signing` | English | Four questions before you hire an agency | 29.5 s |
| 4ar | `4ar` `before-signing-ar` | Arabic | The same reel in Arabic (cue sheet kept, not rendered) | 29.5 s |
| 5 | `5` `first-3-seconds` | English | The first three seconds of an ad: result, question, pattern break | 26.0 s |

Masters are written to `handover/launch-film/reels5/<slug>/`, which is not in git:
- the film: `SayTamm_Reel<N>_<slug>_<AR|EN>_9x16.mp4`
- the cover frame: `cover_reel<N>_<slug>.jpg`

## Storyboards

**1. Checkout (AR).**
1. A phone with a card is wiped by a purple band.
2. Four full carts ride a 3D corridor of checkout screens. At each screen one cart leaves for a common reason: a surprise shipping fee, a forced account, a slow page, only one way to pay. None reaches payment.
3. The film rewinds. The blade cuts each obstacle and the fix takes its place; all four carts arrive.
4. A parcel is closed and «تمّ الطلب.» lands.

**2. Promise (AR).**
1. Three ads each make a promise: free shipping, one product, a look. Each tap lands on a page that breaks it:
   - the «شحن مجاني» chip finds no place and falls
   - the mug from the ad is lost in the home-page grid
   - the page looks nothing like the ad (≠)
2. The blade cuts and every promise finds its place.
3. One line runs from the ad to payment, with the chip riding along it.
4. A real parcel opens on «تمّ.»

**3. AI brief (AR).**
1. Hands type a prompt: «اكتب إعلان لقهوتي».
2. The tool returns a generic ad, then a wall of identical ads.
3. A brief card fills in: audience, offer, proof, channel.
4. A story ad on the coffee-pour footage.
5. Four variants are dealt out under an «التنفيذ» (execution) bar.
6. The «الاستراتيجية» (strategy) card lines them up.
7. The pour and «تمّ.»

**4. Before you hire an agency (EN, mirrored from the Arabic layout).**
1. The pen freezes over a contract.
2. Four questions are listed over paper.
3. Each question gets a scene:
   - Ad account: the owner flips from "Agency" to "You" and the key moves over.
   - Likes / Customers / Sales: the bars re-rank.
   - A "GUARANTEED" stamp is cut by the blade and a plan fills in.
   - Weekly report sheets land; "Source: your account".
4. The checklist ticks.
5. The pen signs on «تم».

**5. The first 3 seconds (EN).**
1. A 3-2-1 ring counts down.
2. An ad that opens on its logo plays while a corner timer runs out.
3. Real footage of a thumb scrolling; the feed flies past.
4. The scroll stops. Three chips appear: Result, Question, Pattern break. Each is shown as a mock ad:
   - Result: "Café-quality coffee. At home." on the pour.
   - Question: "Packing every order by hand?" on the box.
   - Pattern break: Tamm runs the 45° line through a 3×3 grid of look-alike ads and scatters them.
5. The ring fills in three beats and irises open onto the thumb.
6. "Done."

The mock ads in reels 2, 3 and 5 are illustrations with a placeholder "LOGO". They are not real brands, clients or results.

## Files

- **Engine**
  - `lib.js`: the shared canvas engine. It provides footage clips, word-by-word captions, the tag pill, the blade, the wipe, the end card and the score toolkit.
  - `lib.js` reads `CFG.lang`:
    - Arabic uses IBM Plex Sans Arabic, right to left.
    - English uses Satoshi with a Plex fallback, left to right.
- **Reels:** `r1_checkout.js` … `r5_hook.js` are the timelines. Each defines `REEL = { DUR, T_TAMM, T_WIPE, tag, images?, draw(t), score(k) }`.
- **Config:** `reels.json` gives, per config:
  - slug, file and language
  - the narration take and its cue sheet. Each cue is `[start in take, end in take, place in reel]`, taken from ElevenLabs word timings.
- **Footage:**
  - `shots.json` and `prep.py` turn the stock into 30 fps JPEG sequences in `handover/launch-film/reels5/seq/`.
  - The clips are loaded on demand.
- **Rendering:**
  - `film.html` is the page template.
  - `render.mjs` renders through Playwright at 60 fps, blending 2 sub-frames per frame.
  - `render_parallel.sh` runs the score, then the picture on 4 workers with a frame-count guard and retry, then the mix.
- **Mixing:** `mix.py` does the following:
  - cuts the narration into phrases and places each on its cue
  - places SA_call so that «تم» lands on `T_TAMM`
  - ducks the score under the voice
  - masters to −14 LUFS with true peak under −1 dBTP
  - writes AAC at 320k

```bash
python3 film/reels5/prep.py
```

```bash
node film/reels5/render.mjs --reel 5 --frames 2,9.5,15.7
```

```bash
bash film/reels5/render_parallel.sh 5
```

## Stock (Pexels, hands only, checked on contact sheets)

| Clip | Pexels ID |
|------|-----------|
| Phone and card | 6898096 |
| Packing | 7855142, 7855140 |
| Phone scrolling | 10374888, 10374885 |
| Coffee | 27938665, 10571186, 39608286 |
| Box opening | 4799936 |
| Signing | 34719410, 7579664, 7735908 |
| Typing | 39425751 (from `film/journey/`) |

On a new machine, download each clip into `handover/launch-film/reels5/stock/P_<id>.mp4` from `https://www.pexels.com/download/video/<id>/`, then run `prep.py`.

## Voice

- **Arabic narration (reels 1–3, 4ar):** ElevenLabs `eleven_v4`, voice "Mansour – Saudi, Natural and Expressive", one take per reel.
- **English narration (reels 4 and 5):** ElevenLabs `eleven_v4`, voice "Noah – Confident Canadian Narrator", second take of two.
- **The close:** `handover/launch-film/infinite/vo2/SA_call.mp3` («قول… تم», Gulf).
- The takes sit in each slug's `vo/` folder in `handover/`.
- **Before publishing:** the takes were made on the free plan, so regenerate them on a paid plan for commercial use. A native speaker must listen to each one.

## Fonts

Satoshi is loaded from the local files in `site/public/fonts/satoshi/`. Those files are licensed for our own use (D-027), are never committed and are never handed to anyone else. Plex comes from `site/node_modules/@fontsource/ibm-plex-sans-arabic`.

## Not done here

Nothing has been published or posted; that waits for the owner's approval.
