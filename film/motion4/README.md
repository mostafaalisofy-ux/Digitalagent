# Motion4: four 9:16 motion reels for SayTamm

Four short reels (26–28 s each), built mostly as animation and motion graphics. They are more designed than reels5: a world camera that flies between scenes, stroke icons that draw themselves, word-timed captions, and Tamm as the host. Each reel opens on a hook in its first 3 seconds and teaches one idea.

Every reel closes the same way:
- the Gulf «قول… تم» call
- a «تمّ.» / "Done." stamp
- a purple 45° wipe
- the end card: the symbol, www.saytamm.com and the agency line

| # | Slug | Language | Idea | Hook | Length |
|---|------|----------|------|------|--------|
| 1 | `first-date` | Arabic | The customer journey: an ad that says "buy now" to someone who has never seen you is a proposal at first sight | The owner's ring-box clip opens on «الزواج» | 26.9 s |
| 2 | `cover-the-logo` | English | Brand consistency: one colour, one typeface, one layout, so people know it's you without the logo | A bar slams over a post's logo | 25.85 s |
| 3 | `eyes-closed` | Arabic | Tracking: without the pixel and conversions every ad looks the same; measure, then scale the one that sells | An eye shuts as bills pour down; the frame's own eyelids close | 27.55 s |
| 4 | `searching-now` | English | Search: be there when they look (search ads for today, SEO for every search after) | The owner's phone clip; a search types on the screen in time with the thumb | 25.7 s |

Masters are written to `handover/launch-film/motion4/<slug>/`, which is not in git:
- the film: `SayTamm_Motion<N>_<slug>_<AR|EN>_9x16.mp4`
- the cover frame: `cover_motion<N>_<slug>.jpg`

## Storyboards

**1. أول نظرة (AR).**
1. Hook: the owner's ring-box clip fills the frame and the lid lifts on «الزواج». «تطلب الزواج / من أول نظرة؟» slams in above it.
2. The camera pulls back. The clip becomes the photo in a sponsored ad card with an «اشترِ الآن» button, shown to a viewer who has never seen the brand. A «؟» appears and Tamm thinks.
3. The camera drops down a path through three stations:
   - «قصتك» (they get to know you)
   - «دليلك» (they are convinced)
   - «عرضك» (they buy)
4. An overview of the whole journey, each step with its message. The ring returns as a small tile at the end and a heart lands.

**2. Cover your logo (EN).**
1. Hook: a black bar slams over the logo of a post. "Would anyone still know it's you?"
2. Pull back: the post is one of nine, and every one looks different (typeface, layout, light or dark). "Who's this?" pills pop.
3. The brand kit is built one card at a time: a colour swatch, "Aa", a layout. Tamm explains.
4. The kit flies into the grid and the nine posts flip one by one into one system.
5. The logos are covered again, the grid still reads as one brand, and a check lands.

**3. عيونك مغمّضة (AR).**
1. Hook: bills pour past a big eye. The eye shuts on «وعيونك» and the frame's eyelids close on «مغمّضة؟».
2. The lids open on three running ads. Money drops into each one and their spend bars fill.
3. A bag hops between the ads (which one sold?), then «؟» marks appear.
4. A blindfold slides over all three: without tracking they look the same.
5. The camera drops. Lines run from each ad to the pixel, and from the pixel to conversions. The pixel opens into an eye.
6. One ad sends sales down the line; the other two only take money.
7. Their budget bars lift off and land on the one that sells. A ruler scans it, the others fold away, and it scales up.

**4. Someone is searching (EN).**
1. Hook: the owner's phone clip. A dark search screen is drawn inside the tracked screen in Satoshi. The query types as the thumb moves over the keyboard, and the thumb taps the first suggestion on "Right now." The thumb stays in front of the screen.
2. The camera flies into the screen. The results have no "Your store"; it is on page 2, and someone else gets the tap.
3. Two slots open: Sponsored and Organic. "Your store" fills the sponsored slot for today's search, then climbs into the organic top spot and stays there as the query changes.
4. Inside the store's page:
   - a question gets a clear answer
   - the page loads fast
   - a long form folds into one "Buy now" button
5. The page shrinks into a phone with the store in both slots. Tamm explains.

All the cards, posts, ads and results are generic illustrations: "Your brand", "Your store", "Another store". There are no real brands, clients, prices or results, and no numbers.

## Files

- **Engine:** `lib.js`, built from reels5 with:
  - keyframes and a world camera (`kf`, `world`, `toScreen`), hit shake and the parallax 12-column grid
  - word-timed captions (`kline`, `caps`, `cueAt`) and the hook slam (`slam`)
  - self-drawing stroke icons (`ICON_SRC`, `icon`, `badge`), `pill` and `path`
  - Tamm the host (`tamm`): poses, pop-in, squash and bob
  - footage (`frameImg`, `clip`) and the phone track (`TRACK.phone`)
  - the score toolkit and the shared close (`k.close`)
- **Reels:** `m1_first_date.js`, `m2_cover_logo.js`, `m3_eyes_closed.js` and `m4_searching.js` are the timelines.
- **Config:** `reels.json` gives, per reel:
  - slug, file and language
  - the narration take and its cue sheet. Each cue is `[start in take, end in take, place in reel]`.
  - the take's word timings, which drive the captions word by word
- **Footage:** `prep.py` turns the two clips into graded 30 fps sequences in `handover/launch-film/motion4/seq/`. For the phone clip it also writes:
  - `phone_track.json`: the screen rectangle per frame
  - `phone_thumb/`: the thumb as a cut-out (alpha matte), so it stays in front of the drawn screen
- **Render and mix:** `film.html`, `render.mjs`, `render_parallel.sh` and `mix.py` work as in reels5:
  - 60 fps, 2 blended sub-frames, 4 workers
  - the narration is cut into phrases; SA_call is placed so «تم» lands on `T_TAMM`
  - the master is −14 LUFS with true peak under −1 dBTP, AAC 320k

```bash
python3 film/motion4/prep.py
```

```bash
node film/motion4/render.mjs --reel 4 --frames 0.8,3.4,9
```

```bash
bash film/motion4/render_parallel.sh 4
```

## Hook clips (the owner's Gemini clips)

The owner supplied two clips generated with Gemini for the hooks of reels 1 and 4 (2026-12-03). They are kept in `handover/` and are not in git.

| Reel | Stored as | Uploaded as | sha256 |
|------|-----------|-------------|--------|
| 1 | `handover/launch-film/motion4/first-date/stock/ring_box.mp4` | `64a34dcf-video_______.mp4` | `d5743a894e9d5258b3f7cebc6f0a63c41eaa0a158244583b1064e97c5702040b` |
| 4 | `handover/launch-film/motion4/searching-now/stock/phone_search.mp4` | `097b701a-video_________.mp4` | `282eb7dd17cc8f3ed596b41065cb6f72b048f450e118dc0ca35c729c57a4a2a5` |

Both clips are 720×1280, 24 fps and 10 s long. Their audio is not used.

**Checks done before use (frame by frame on contact sheets):**
- no faces
- no logos
- natural hands, with no extra or distorted fingers
- text:
  - The ring clip has none.
  - The phone clip shows faint interface ghosts before about 5.3 s and a search bar with text after it. The reel uses only 0.9–5.3 s of it and covers the whole screen with its own interface, so none of the clip's own text or interface shows.

**Grade:** colour is pulled almost out (`hue=s=0.28`) and the blacks are set to Obsidian with curves (see `GRADE` in `prep.py`). There is no glow.

**How they are used:**
- **Ring (reel 1):** clip time = reel time + 0.38, so the lid opens on «الزواج». It holds the hook for about 2.7 s, then shrinks into the ad card as its photo. It returns as a small tile at the end.
- **Phone (reel 4):** reel time = clip time − 1.2.
  - The query types each time the thumb has moved one step of its path. The thumb tip was measured from the matte (`TIPS` in `m4_searching.js`).
  - The key under the thumb goes down.
  - The thumb taps the first suggestion at 3.4 s.
  - Then the camera flies into the screen and the clip fades.

## Voice

| Reels | Language | Model | Voice | Takes |
|-------|----------|-------|-------|-------|
| 1 and 3 | Arabic | ElevenLabs `eleven_v4` | "Mansour – Saudi, Natural and Expressive" | one per reel |
| 2 and 4 | English | ElevenLabs `eleven_v4` | "Noah – Confident Canadian Narrator" | one per reel |

The takes are in `handover/launch-film/motion4/<slug>/vo/`. They are free-plan drafts: before publishing, regenerate them on a paid plan and have a native speaker review them.

## Fonts

Satoshi is loaded from the local files in `site/public/fonts/satoshi/`. Those files are licensed for our own use (D-027), are never committed and are never handed to anyone else. Plex comes from `site/node_modules/@fontsource/ibm-plex-sans-arabic`. The Arabic reels use Plex only.

## Not done here

Nothing is posted or published. Publishing needs the owner's approval, plus a paid-plan voice and a native-speaker review.
