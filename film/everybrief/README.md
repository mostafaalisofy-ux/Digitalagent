# «Every brief. Done.» — the home showreel (16:9, 36 s, English and Arabic)

Replaces «Four briefs. Four times done.» (owner, 2026-12-01: broader, not about four clients). Eight briefs from eight sectors, each
answered by a different client's real work, then «Done». The briefs are illustrative (said on the end card); the work is real.

| Time | Scene |
|---|---|
| 0–3 | «Every project starts with one line.» Three briefs arrive as messages. «Leave the rest to us.» |
| 3–31 | Eight briefs, 3.5 s each: counter and sector, the brief typed into a bubble, the client's work in two 9:16 panels cutting on the beat (or a square for the 3D product films), «✓ Done», the service and the client |
| 31–33.5 | All eight in a row: «Every brief. Done.» and «200+ brands in the founder's track record · 20+ industries» (approved facts) |
| 33.5–36 | Symbol (original file), Say it. Tamm it., قول. تم., the line, saytamm.com, «The briefs are illustrative. The work is real.» |

| # | Client | Sector | Service | Footage |
|---|---|---|---|---|
| 1 | Altopiano | Restaurants | Production & photography | `tammreel/seq` a_* |
| 2 | Tech Hive | Electronics retail | Ads & content | `services3/seq` p_hookA, p_cool, p_bf, p_th2 |
| 3 | Niimee | Fashion | Social & motion | p_niimee, w_week |
| 4 | Jora | Street food | Branding & content | w_jora, w_jora2 |
| 5 | Kheir Zaman | Supermarkets | Content & social | w_kz, w_kz2 |
| 6 | Di Lava | Cafés | Social content | w_croissant, w_cold |
| 7 | Zahid Electra | Home appliances | 3D motion | z_wash, z_fridge |
| 8 | Clean Basket | Apps & services | 2D motion | c_app |

Build (after `film/tammreel/prep.py` and `film/services3/prep.py`, whose sequences it reads):

```bash
bash film/everybrief/render_parallel.sh
```

```bash
SL=ar bash film/everybrief/render_parallel.sh
```

Output: `handover/launch-film/everybrief/SayTamm_EveryBrief_EN_16x9.mp4` and `…_AR_16x9.mp4`, `cover_en.jpg` / `cover_ar.jpg`.
On the site: `site/public/media/showreel-{en,ar}.mp4` (+ `-m` phone versions and `.jpg` posters).
