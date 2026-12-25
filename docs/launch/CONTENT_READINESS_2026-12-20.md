# Content readiness review (2026-12-20)

Pre-launch review of every film made so far: what can be published, what blocks it, and what fixes it. Sources: the repo (`film/<name>/` sources and READMEs), the masters in `handover/`, the Drive folder «ST videos» (index of 100 videos, 2026-12-05) and the 14-day content book (`docs/launch/content/posts_v2.json`). Nothing has been published.

> **Owner decision (D-042, 2026-12-20):** the films publish with the existing ElevenLabs free-tier voices; the plan stays free. Section 1 is kept as the record of the risk. What still blocks publishing is section 2: The Receipt (Muriya) must be re-edited first; the other three items are quick fixes.
>
> **Fixed 2026-12-20:** The Receipt EN (44.5 s, three receipts) and AR (69.5 s) without Muriya; The Rally v2 with the full track-record line (9:16 and 1:1); The Dot AR in IBM Plex only. New masters in `handover/launch-film/{receipt,rally2,the-dot}/` with covers for The Receipt and The Dot AR; they replace the old files in «ST videos». The content-book wording now credits the 15+ years, 200+ brands and 20+ industries to the founder (Instagram and X, day 09).

## 1. The blocker that applies to almost everything: the voices

- The ElevenLabs account is on the **free tier** (checked 2026-12-20: tier `free`, 10,000 characters a month). Free-tier audio may not be used commercially, so **every ElevenLabs take in our films is a draft** (CLAUDE.md, Voice rule).
- Films with ElevenLabs voice-over: reels5, motion4, looks5, toons5, sketch5, punch5, money2, roas (The Ratio), services, receipt (hook), reel / reel2 (Showreel), the-dot, one-push, wordcity, intro; infinite-tamm and launch-45s use voice stems too.
- Many films without a voice-over still close on the Gulf «قول… تم» line from the same free plan.
- Fix, two routes (owner decision):
  - **A. ElevenLabs paid plan** (commercial licence). Regenerate each take with the same voice and script, re-time the cue sheet from the new take's word timings, re-mix and re-render. Then a native speaker reviews each language before publishing.
  - **B. Human voices** (team or hired voice). Record from the existing scripts; same re-time, re-mix, re-render. This also serves the plan's "real people" direction.
  - In both routes the shared «قول… تم» close is regenerated once and swapped into every film.
- Recommendation: fix the voices only for the films chosen for the first 30 days, not the whole library at once.

## 2. Film-specific issues

| Film | Issue | Fix |
|---|---|---|
| **The Receipt** (EN 52 s, AR store owners 69 s) | Line 02 is the **Muriya** case (real estate, Oman, ad spend $18.2K). Muriya is one of the removed cases. | Remove line 02 (`film/receipt/film.html` and `film_ar.html`), keep K.S Furniture, fashion & beauty and electronics verbatim, re-render. **Do not publish the current masters.** |
| **The Rally v2** (EN 9:16 + 1:1) | Case card shows 13.84× and 27,703 (fashion & beauty, approved) with the measurement note, but says only "From the team's track record". | Add the full line "Results from projects led by members of the SayTamm team, including work delivered at other agencies." Re-render. |
| **The Dot** (AR) | Latin text and digits on screen use Satoshi; Arabic films use IBM Plex Sans Arabic only. | Switch those labels to Plex (Latin subset), re-render the Arabic cut. |
| **Content book** (Instagram AR, X AR/EN, day of the founding story) | «+200 علامة تجارية» / "200+ brands" listed without saying they are in the founder's track record. | Attach them to the founder, as the LinkedIn version already does. |

Checked and clean across `film/`: no phone or WhatsApp numbers, no 57357 detail, no previous agency names, no government bodies, no QNB or other removed cases except Muriya above, no "Saudi agency" positioning. Case figures that appear (K.S Furniture, fashion & beauty, electronics Q4) match `site/src/data/cases.ts`. Stock: Pexels (hands only) and Mixkit, licences listed in each README. The owner's Gemini clips carry no people.

## 3. Library status by series

| Series | Drive files | Voice | Other | Status |
|---|---|---|---|---|
| Teasers «قولها» 1–3 (AR) | 3 + covers | not in repo | source not in repo | Check audio before use |
| The Dot (AR + EN) | Day14 AR | ElevenLabs | Satoshi in AR | Voice + font fix |
| One Push (EN) | 1 | ElevenLabs | — | Voice |
| Infinite Tamm loop | 1 | voice stems | no README | Check audio |
| Showreel v2 | 1 (+1 duplicate) | Gulf voice, ElevenLabs | client quotes approved (D-025) | Voice |
| Services (EN 9:16 + 16:9) | 2 | ElevenLabs | — | Voice |
| Said. Done. v3 (AR + EN 16:9) | 2 (+ older Services 16:9) | close line | client lines | Voice (close) |
| قولتوها وتمت (AR + EN, 9:16 + 16:9) | 4 | check | — | Check audio |
| The Rally v2 (EN) | 2 (+ v1) | no VO | track-record line | Re-render |
| قاموس الفلوس v2 (AR, ROAS, CPA, AOV, CR) | 4 (+ 2 duplicates, v1 archive) | ElevenLabs | — | Voice |
| قالولك 01–04 (AR + EN) | 8 | check | — | Check audio |
| The Ratio v3–v5 | 4 (v1–v2 archive) | ElevenLabs | v4 EN only, v5 AR only | Voice |
| Sectors × 5 (AR + EN) | 10 | check | no covers | Check audio, covers |
| Teaching reels 1–5 | 5 + covers | ElevenLabs draft | — | Voice |
| Looks 1–5 | 5 (+ 2 duplicates) | ElevenLabs draft | covers for 1–3 missing | Voice, covers |
| Sketch 1–5 | 5 + covers | ElevenLabs draft | — | Voice |
| Toons 1–5 | 5 + covers | ElevenLabs draft | — | Voice |
| Motion 1–4 | 4 + covers | ElevenLabs draft | — | Voice |
| Punch 1–5 | 5 + covers | ElevenLabs draft | — | Voice |
| The Receipt (EN, AR) | 2 | ElevenLabs hook | **Muriya** | Re-edit + voice |
| Client work / journey (AR) | 3 | check | client permission confirmed (D-041) | Check audio |
| Word City (AR 9:16 + 16:9) | 2 | ElevenLabs | — | Voice |

"Check audio" means the film's audio source is not documented in its README; listen to the master before choosing it.

## 4. Library housekeeping (from the Drive index)

- 5 duplicates to delete after the owner confirms (Looks3 ×2, Showreel ×1, قاموس الفلوس v2_01 ×2).
- 13 older versions to archive (قاموس الفلوس v1, The Ratio v1–v2, The Rally v1).
- 41 videos without a cover in the folder (Sectors, Services, Showreel, Receipt, Looks 1–3, Infinite, One Push, The Dot, The Ratio v3–v5 and others).
- The Drive connector cannot move or rename these files; the owner moves them, or grants edit access.

## 5. Gaps against the launch plan (`docs/LAUNCH_VIDEO_PLAN.html`)

The plan's launch rests on films with real people (The Relay with the 30, the «اسأل الـ30» live, «وجوه تم»), which need filming days and written consent from each team member. None of them exist yet. Everything in the library is motion or stock, so it works as support posts, ads and profile pins.

## 6. Owner decisions

1. Voice route: ElevenLabs paid plan, or human voices.
2. The launch set: which films carry the first 30 days (then only those get the voice fix).
3. Filming days for the people films, or a launch without them.
4. Confirm deleting the 5 duplicates and archiving the 13 old versions.
