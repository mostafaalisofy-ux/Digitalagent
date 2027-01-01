# Punch5: five genre reels on real footage (9:16)

Five short reels, 27–34 s each, three in Arabic and two in English. Each one borrows a format people already know from TV or film and uses it to land one marketing point. They are built on real stock footage (hands only, no faces), library music and sound effects, a narrated take, and screens drawn here, laid into the footage where a phone or a page needs our content.

They share the SayTamm identity:
- Obsidian, Graphite, Soft White and Muted, with Electric Purple at 10% of the frame or less
- Satoshi for English and IBM Plex Sans Arabic for Arabic (the Arabic reels use Plex only)
- no glow, neon or particles
- the shared close: «قول.» / «تمّ.» (EN "Say it." / "Tamm it.") with the purple bar and Tamm, then the purple 45° wipe and the end card with the symbol, www.saytamm.com and the agency line

| # | Slug | Language | Format | Hook | The point | Length |
|---|------|----------|--------|------|-----------|--------|
| 1 | `crime` | Arabic | True crime | «مين قتل البيعة؟» | An ad needs time to learn who buys. Don't judge it on its first two days | 27.15 s |
| 2 | `habitat` | English | Wildlife documentary | "Don't move… There it is. The customer, in its natural habitat." | The thumb never stops for you; it stops for itself. Name the customer's exact problem | 29.82 s |
| 3 | `breaking` | Arabic | Breaking news | «عاجل… عميل كتب اسمك في جوجل، ودخل عند منافسك.» | Advertise on your own name before anyone else does, and search it today to see who is above you | 27.0 s |
| 4 | `wheel` | English | TV game show | "Where's the budget going?!" | Marketing isn't a game of luck: one goal, go where your customers already are, check that one number every week | 33.63 s |
| 5 | `report` | Arabic | The monthly report | «وصل التقرير الشهري.» … «كم بعنا؟» | A report should start from the number that matters, like the furniture store's return on ad spend | 29.98 s |

Masters are written to `handover/launch-film/punch5/<slug>/`, which is not in git:
- the film: `SayTamm_Punch<N>_<slug>_<AR|EN>_9x16.mp4`
- the cover frame: `cover_punch<N>_<slug>.jpg`

## Storyboards

**1. مين قتل البيعة؟ (AR).**
1. A crime scene on the asphalt: a shopping cart outlined in chalk, evidence markers, tape, camera flashes.
2. The line-up: the ad is «المتهم الأول».
3. The evidence board: the CCTV clears it. A hand on a phone sees the ad, taps it and adds to the basket (our shop UI laid into the tracked phone screen).
4. The sales monitor flatlines when someone switches the ad off after two days. «ومين طفّاه؟» The print on the switch is yours.
5. The verdict, seven days of sales: an ad needs time to learn who buys. Tagline.

**2. Natural habitat (EN).**
1. Whispered, from the bushes: the customer in its natural habitat, a thumb scrolling a feed (our feed keyed under the real thumb; each swipe follows a stroke of the thumb in the shot).
2. Ad after ad goes past, grows wings and flies off. Bright colours, even the word "sale", ignored.
3. An ad names its exact problem (the battery has been at 9% all along) and the thumb stops: freeze.
4. "It never stops for you. It stops for itself." Tagline.

**3. عاجل (AR).**
1. A news bulletin about you: a customer searched your name and ended up at your competitor's.
2. The details on the board: the competitor advertises on your name, and its ad shows above you (a generic search page; no search engine's name or logo on screen).
3. Meanwhile, the clock ticks. «الحل؟» Advertise on your own name before anyone else does.
4. Today: search your name and see who is above you. Tagline.

**4. Where's the budget going?! (EN).**
1. The stage before the show: the light comes on, then the title. Our contestant runs a shop (hands flip a sign to OPEN).
2. Spin the wheel: a viral dance, a brand-new logo, a giveaway. The budget on the scoreboard drains with every prize.
3. And the sales? Same as last month (the buzzer).
4. The lights go out: marketing isn't a game of luck. The wheel comes back stopped on its one purple slice, the goal it never landed on; the light swings onto where the customers already are; one number, every week. Tagline.

**5. التقرير الشهري (AR).**
1. Hands smooth a thick report open and turn the page.
2. Four pages of «more»: views, reach, engagement, followers, each «في ارتفاع» with a chart that rises (no numbers anywhere). Pages turn like an Arabic book, over a spine on the right; the charts run right to left and their arrows point up.
3. The rest of the report flies by. A hand lifts the last sheet.
4. The last page: a recap of everything that went up, «سؤال ما له جواب:», then «كم بعنا؟» over an empty answer line. The music stops; the clock ticks.
5. The page drops away. «عندنا، التقرير يبدأ من الرقم اللي يهمّك.» Our report slides in: its first slot, «الرقم اللي يهمّك», is empty.
6. «مثل متجر الأثاث هذا:» K.S Furniture's return on ad spend: the start (4×), the target line (7×), and the result bar rising past it to 10×. Then the number fills the slot.
7. Tagline.

### The figures in reel 5

Reel 5 shows one case, K.S Furniture, copied verbatim from `site/src/data/cases.ts` (status `approved`):
- the client «K.S للأثاث» and the sector «تجارة إلكترونية · أثاث وديكور»
- the KPI `4× → 10×` with its label «العائد: البداية ← النتيجة (المستهدف ‎7×‎)». The arrows are drawn as lines because the Plex font files have no arrow glyphs; the text around them is unchanged.
- the chart title in the objective's own words, «العائد على الإنفاق الإعلاني»
- under the card, the team track-record line «مشاريع قادها أعضاء من فريق قول تم، ومنها أعمال نُفّذت في وكالات أخرى.» and the first sentence of the measurement note, the one about the return shown: «العائد كما ورد في دراسة الحالة (4 في البداية و10 في النهاية مقابل مستهدف 7).»

Store sales, orders and new customers are not shown, so the store-sales note isn't needed. The return is called «العائد» (return on ad spend), never profit. The vanity pages carry no numbers at all.

## Sources and licences

**Footage (Pexels, Pexels License: free to use, no attribution required).** Hands only, no faces, no brands.

| Reel | Shot | Pexels ID | What it shows |
|------|------|-----------|---------------|
| 1 | `cctv` | 852313 | A phone on a green screen in a dark room (screen tracked, our UI laid in) |
| 1 | `sw_off`, `sw_on` | 5498990 | A light switch |
| 2 | `thumb` | 8566854 | A phone on a green screen at a café table, a thumb scrolling (keyed and tracked) |
| 3 | `hold` | 27380944 | A phone held up in front of a bookshelf (green screen tracked) |
| 4 | `stage` | 39625194 | An empty chair under a studio light (no people) |
| 4 | `sign` | 5399637 | Hands flip a shop sign to OPEN (fingers only) |
| 5 | `book` | 6143905 | Hands smooth a thick report open and turn a page |
| 5 | `sheet` | 6143903 | A hand lifts the last sheet off a stack |

**Music and sound effects (Mixkit, Mixkit Stock Music Free License and Sound Effects Free License).** The files are not in git (the licences allow them in our videos, not redistribution on their own); `audio.py` fetches any that are missing into `handover/launch-film/punch5/audio/`.

| Reel | Music | Sound effects |
|------|-------|---------------|
| 1 | Delirium (m605) | Reporters crowd and camera flashes (s432), Camera shutter hard click (s1430), Camera shutter click (s1133), paper slide (s1530), light switch (s2579), On or off light switch tap (s2585) |
| 2 | Secret Garden (m595), stopped like a record at the freeze | Forest birds ambience (s1210), Morning birds (s2472), Restaurant crowd talking ambience (s444), Camera shutter hard click (s1430) |
| 3 | Pop 09 (m702) | light switch (s2579) |
| 4 | Game show intro (s943) as the show's theme, stopped like a record | light switch (s2579), Medium size crowd applause (s485), Musical reveal (s961), Crowd laugh (s424), Small crowd ovation (s437), Wrong long buzzer (s954), People moaning sadly (s469) |
| 5 | Smooth Like Jazz (m24), stopped like a record on «كم»; Curiosity (m480) for our report | big page turn (s1105), page turn (s1104), fast paging (s1102), newspaper falling (s386), paper slide (s1530) |

Storyblocks is not on the current plan, so nothing here comes from it.

## Files

- **Engine:** `lib.js` holds the shared kit: footage sequences (`clip`, `full`, `view`, `frameImg`), screen tracking and perspective (`quadOf`, `drawInQuad`), word-timed type (`kline`, `slam`, `caps`), shapes and stroke icons, paper and grain textures, the close (`stampTamm`, `wipe`, `endCard`) and the score toolkit (`renderAudio`).
- **Reels:** `p1_crime.js` … `p5_report.js`, each defining `REEL` (`DUR`, `T_TAMM`, `T_WIPE` = `T_TAMM + 1.25`, `COVER`, `images`, `music`, `sfx`, `init`, `draw`, `score`).
- **Footage:** `prep.py` turns each Pexels clip into a 30 fps JPEG sequence with its grade (and, for the phones, a tracked screen quad and a key). The vf chain must end with `scale` (crop first, then scale), because the output size is read from the last `scale`.
- **Config:** `words_src.py` holds each take's word timings from the ElevenLabs results; `build_reels.py` writes `reels.json` with each reel's cue sheet: the take is cut into phrases, and each phrase is placed in the reel to open room for the picture.
- **Render:** `film.html`, `render.mjs` and `render_parallel.sh`: 60 fps, 2 blended sub-frames, 4 workers, with a frame-count guard. `render.mjs --reel N --frames a,b` writes spot frames for checking.
- **Mix:** `mix.py` cuts the take into its phrases at the quietest point between them, places the library music (with an optional record stop) and the sound effects, ducks the bed under the voice, and masters to −14 LUFS with true peak under −1 dBTP.

```bash
python3 film/punch5/audio.py
```

```bash
python3 film/punch5/prep.py
```

```bash
python3 film/punch5/build_reels.py
```

```bash
node film/punch5/render.mjs --reel 5 --frames 2.6,11.9,22.5
```

```bash
bash film/punch5/render_parallel.sh 5
```

On a new machine, re-download the Pexels clips into `handover/launch-film/punch5/<slug>/stock/P_<id>.mp4` and copy the VO takes into `handover/launch-film/punch5/<slug>/vo/` before re-rendering.

## Voice

| Reel | Language | Model | Voice |
|------|----------|-------|-------|
| 1 | Arabic | ElevenLabs `eleven_v4` | Nasser AlJubaily |
| 2 | English | ElevenLabs `eleven_v4` | Cedric M |
| 3 | Arabic | ElevenLabs `eleven_v4` | Mansour |
| 4 | English | ElevenLabs `eleven_v4` | Alex |
| 5 | Arabic | ElevenLabs `eleven_v4` | Nasser AlJubaily |

The takes are in `handover/launch-film/punch5/<slug>/vo/`. They are drafts: before publishing, regenerate them on a paid plan and have a native speaker review them.

Nothing here has been posted or published.
