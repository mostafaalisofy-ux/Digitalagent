# «Said. Done.» v3 — the ten SayTamm services (16:9, 44 s, English and Arabic)

The services film rebuilt with real material (owner, 2026-12-01: «a much stronger version, backed by real footage and images; a mix of
motion, animation and real pictures is fine»). Every service lands on something real: the team's client footage, client images,
and hands-only stock. Scenes change through the 45° blade of the SayTamm symbol, with a purple edge.

- 1920×1080, 60 fps, 2 sub-frames blended. 120 BPM; each service gets a bar and a half (3 s).
- English: Satoshi (licence confirmed for our own use, D-027). Arabic: IBM Plex Sans Arabic, the layout mirrored.
- The score is generated in code (Web Audio): no music licence.

| Time | Scene | Real material |
|---|---|---|
| 0–3 | Hook: «Grow our sales.» is typed; the cursor tilts 45°, grows into the blade and cuts the line | — |
| 3–6 | 01 Digital marketing strategy: Research → Position → Plan joins on the beats | story cards on a table (stock) |
| 6–9 | 02 Branding & identity: identity cards land, the palette, «Aa» | Jora identity, Metro packaging, Beauty Lab; stylus (stock) |
| 9–12 | 03 Social media marketing: a phone feed scrolls, a like, the platforms | client posts (Altopiano, Jora, Havenue, Niimee, Fatora, DC Block, Alqimma, Zahid Electra) |
| 12–15 | 04 Influencer & creator marketing: a tilted wall of creator clips; 16,250+ creators across 21 campaigns | the influencer portfolio clips (site figures) |
| 15–18 | 05 Content marketing: a turning carousel of reels | Altopiano, Kheir Zaman, Di Lava, Tech Hive, Jora |
| 18–21 | 06 Media production: REC viewfinder over three cuts on the beat | camera hands (stock), Altopiano dough and dining room (4K) |
| 21–24 | 07 Performance marketing: two real ads as A and B; cost per acquisition ↓, return on ad spend ↑ (directions only) | Tech Hive hooks A/B |
| 24–27 | 08 SEO: a search is typed; «Your brand» climbs to 1 | keyboard (stock) |
| 27–30 | 09 Website development & CRO: a store page builds; «Buy now» → «Done ✓» | Tech Hive product video in the page |
| 30–33 | 10 Analytics & growth: Measure → Learn → Improve → Repeat; a line climbs | laptop (stock) |
| 33–36 | 10 services. 30 people. One goal: yours. | hands together (stock) |
| 36–39 | Real clients. Real work.: eight client clips, one every 0.375 s, named | Altopiano, Tech Hive, Niimee, Jora, Kheir Zaman, Di Lava, Nana, Botella |
| 39–41 | The blade opens Soft White: «Say it.» / «Tamm it.» («قول.» / «تم.») | — |
| 41–44 | Symbol (original file), Say it. Tamm it., قول. تم., the line, saytamm.com | — |

**Rules kept:** only approved facts (30 people; the influencer figures shown on the site); no case figures; stock is hands only, no
faces; no manufacturers' own videos; client footage approved by the owner (2026-11-29).

## Build

```bash
python3 film/services3/prep.py
```

```bash
bash film/services3/render_parallel.sh
```

```bash
SL=ar bash film/services3/render_parallel.sh
```

`prep.py` cuts the shots in `shots.json` into 30 fps JPEG sequences in `handover/launch-film/services3/seq/` (sources: the owner's
Drive clips in `handover/launch-film/clientreel/src`, stock in `handover/launch-film/journey/stock` and `rally2/orig`, and the site's
web clips). `node film/services3/render.mjs --frames 1,4.5` writes review frames.

Output: `handover/launch-film/services3/SayTamm_SaidDone_v3_EN_16x9.mp4` and `…_AR_16x9.mp4`, plus `cover_en.jpg` / `cover_ar.jpg`.
