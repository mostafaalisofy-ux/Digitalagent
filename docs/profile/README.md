# Company profile

## v8 (2026-12-21): «Light Editorial», built from scratch. **Approved, the profile to send (D-048)**

The owner asked for a stronger, completely different profile in light colours, built as if it were the first one. v8 is a new design system on a light ground, with the same approved content.

**Design system**
- Soft White pages and white cards.
- Obsidian type in very large Satoshi Black headlines.
- Electric Purple only as the accent.
- Soft shadows under real work.
- The logo's 45° blade as the one recurring device, a corner band on chapter openers.

**Structure: 32 pages.**

| Pages | Content |
|---|---|
| 1–3 | Cover (Tamm, light), "We're SayTamm" (Tamm at the desk) and contents |
| 4–7 | **01 Who we are:** opener, at a glance, why we started, values |
| 8–11 | **02 What we do:** opener, four disciplines (Tamm art kept whole), ten services, how we work |
| 12–20 | **03 The work:** opener, eight industries, work in motion, influencer |
| 21–26 | **04 Results:** opener, overview, K.S Furniture ×2, fashion & beauty, electronics |
| 27–29 | **05 Who trusts us:** opener, 68 logos recoloured to one-colour Obsidian, testimonials |
| 30–32 | Founding team note, start a project, close (Tamm sitting) |

**Rules this version keeps**
- **Client work is never cropped.** Every frame either matches the piece's own aspect (within 10%) or shows the whole piece on a white mat (`FP()`). Opener cards take their picture's aspect.
- **The Tamm key visuals** are the owner's light generations, cleaned by `prep_v6_visuals.py` (`cover_light`, `hello_light`, `close_light`). No AI text, logo or QR survives. The real symbol, live type and real QR codes sit beside Tamm, never inside him.
- **Facts and cases** are verbatim from `cases_en.json`, `influencers_en.json` and the v4 content, with each measurement note.
- **QR codes:** all three were decoded from both PDFs (work in motion, WhatsApp, site).

**Build (repo root)**

```bash
python3 docs/profile/prep_v6_visuals.py
```

```bash
PROFILE_MODE=send python3 docs/profile/build_profile_v8.py handover/profile/out/profile_v8_send.html
```

```bash
NODE_PATH=$(npm root -g) node docs/profile/render_pdf.cjs handover/profile/out/profile_v8_send.html handover/profile/out/SayTamm_Company_Profile_2026_EN_v8.pdf
```

Use `PROFILE_MODE=print` for the print PDF.

**Outputs** (`handover/profile/out/`): `SayTamm_Company_Profile_2026_EN_v8.pdf` (11 MB) and `_v8_print.pdf` (22 MB).

### v8 Arabic edition (2026-12-21)

`build_profile_v8_ar.py` builds the same 32 pages, with the same pictures and order, right to left.

- **Copy.** The Arabic is written natively in professional MSA, not translated line by line. It uses «» quotes, the Arabic comma and Western digits.
  - The services, the three cases, the journey, the mission, the vision, the founding story and the creator figures are the website's approved Arabic, exported to `site_data.json` from `site/src/data` and `i18n/v1.ts`.
  - The cases keep their measurement notes and the team track-record line, verbatim.
  - Client names stay as in the English v8 («K.S Furniture», «Tim Hortons»), not in Arabic letters (owner, 2026-12-21).
  - The rest is new copy in the same voice: the chapters, the values, the sector briefs, the founding note and the start page.
- **Testimonials** stay in the clients' own English words, with a line saying so, as on the Arabic website.
- **Type.** Arabic is set in Cairo, embedded as data URIs (OFL). Only the Arabic Unicode ranges are embedded, so Latin text, digits and brand names fall through to Satoshi. Figures sit in `<bdi dir="ltr">`.
- **Mirroring.** Every block and picture position is mirrored, and card tilts are reversed.
- **Never mirrored:**
  - The pictures themselves.
  - Tamm's key visuals. His T marks would read backwards, so the cover, hello and close keep the English placement. The cover text is held to the left of the dark shape behind him.
  - The symbol and the 45° blade.
- **QR codes** carry `/ar/` URLs with `utm_campaign=profile_2026_ar`. The WhatsApp message is kept short, because Arabic percent-encodes to about 6 bytes a letter, and the code is 164 px. All three codes were checked with cv2 in both PDFs.

```bash
PROFILE_MODE=send python3 docs/profile/build_profile_v8_ar.py handover/profile/out/profile_v8_ar_send.html
```

```bash
NODE_PATH=$(npm root -g) node docs/profile/render_pdf.cjs handover/profile/out/profile_v8_ar_send.html handover/profile/out/SayTamm_Company_Profile_2026_AR_v8.pdf
```

**Outputs:** `SayTamm_Company_Profile_2026_AR_v8.pdf` (11 MB) and `_AR_v8_print.pdf` (22 MB). The Arabic copy needs the owner's review before it is sent.

### v8 mobile edition (2026-12-21)

`build_profile_v8_mobile.py` re-sets the approved v8 for phones: portrait 4:5 pages (1080 × 1350), one column, type sized to read without zooming. One builder makes both languages (`PROFILE_LANG=en` or `ar`).

- **Content.** The same chapters, pictures, facts and cases as v8. The copy is read from the desktop builders, so the editions cannot drift apart. Nothing new is claimed.
- **Order.** 32 pages: cover, hello, contents, three Who-we-are pages, four What-we-do pages (the ten services over two pages), eight sector pages, work in motion, creators, the results summary, three case pages, the logos, testimonials over two pages, the founding note, the start page, the brief checklist and the close.
- **Links are buttons.** A QR code cannot be scanned on the phone it is shown on, so WhatsApp, the website, work in motion and email are tappable buttons. All four links were checked with pypdf in both PDFs. The UTM is `profile_2026_mobile_<lang>`.
- **Tamm's visuals** are framed around him: never cut through him, never mirrored, and the window never runs past the picture's edge. A gradient in the page colour joins each visual to the text area above it.
- **Kept from v8.** Client work keeps its own aspect or sits on a white mat. The real symbol is used. Arabic is set in Cairo and Latin in Satoshi. Client names are in Latin letters in both languages.
- **Overflow check.** Every page was checked in Chromium for content running into the footer or past the side margins.

```bash
PROFILE_LANG=en python3 docs/profile/build_profile_v8_mobile.py handover/profile/out/profile_v8_mobile_en_send.html
```

```bash
NODE_PATH=$(npm root -g) node docs/profile/render_pdf.cjs handover/profile/out/profile_v8_mobile_en_send.html handover/profile/out/SayTamm_Company_Profile_2026_EN_v8_mobile.pdf 1080 1350
```

**Outputs:** `SayTamm_Company_Profile_2026_EN_v8_mobile.pdf` and `_AR_v8_mobile.pdf`, 6 MB each. `render_pdf.cjs` now takes an optional page size; the default is still 1920 × 1080.

## v7 (2026-12-21): superseded by v8

The owner judged v5 and v6 a step down: flat pages, small type, cards that cropped Tamm, and type set inside the art. v7 goes back to the v4 design the owner preferred and keeps v4's content and order: six questions, full-bleed dividers, large work per sector, the cases, the influencer pages, work in motion, the films, 36 + 32 client logos and the testimonials.

It adds:
- **Cover and close.** The owner's Tamm key visuals (cleaned plates from `prep_v6_visuals.py`), full figure and never cropped. No type sits inside the art. The real symbol, live type and a real QR code sit on the clean side.
- **Contents page.** It now shows the wall of work (v4's cover mosaic), so Tamm does not repeat.
- **A note from the founding team.** No name, no photo (D-044).
- **WhatsApp QR** on the start page.
- **Discipline frames.** They take the Tamm art's own aspect, so the whole figure stays in frame.

Build: `build_profile_v7.py` with `profile_v2.css`, `profile_v3.css` and `profile_v7.css`. For the print master, set `PROFILE_PRINT=1`. Render with `render_pdf.cjs`.

Outputs, in `handover/profile/out/`: `SayTamm_Company_Profile_2026_EN_v7.pdf` (38 pages, 12.6 MB) and `_v7_print.pdf` (18.8 MB). Both QR codes were decoded from both PDFs.

v5 and v6 are kept for reference only.

## v6 (2026-12-21): v5 with the Tamm key visuals

v6 is the v5 English master (23 pages, same content and facts) with the owner's Tamm visuals (AI-generated, made from the prompts in this folder) on three pages:

| Page | Visual |
|---|---|
| 1, cover | Tamm giving a thumbs-up against the blade, dark (`COVER=dark`, the default). A light alternative cover (Tamm with arms crossed) is built with `COVER=light`. |
| 22, start a project | Tamm leaning on a blank speech bubble, which now reads "Tell us the goal." |
| 23, close | Tamm walking forward |

The generations came with baked-in text, an AI-drawn copy of the logo and fake QR codes. `prep_v6_visuals.py` removes everything left of the character by refilling the background from a smooth fit of the clean pixels plus matching grain; the character and scene are untouched. The live page then sets the real symbol (`brand/production/logo`), Satoshi type and real QR codes on top.

Sources: `handover/profile/v6/visuals/ai_1…12.webp`. Cleaned plates: `cover_dark.png`, `cover_light.png`, `start_bubble.png`, `close_dark.png`.

Build (repo root):

```bash
python3 docs/profile/prep_v6_visuals.py
```

```bash
PROFILE_MODE=send python3 docs/profile/build_profile_v6.py handover/profile/out/profile_v6_send.html
```

```bash
NODE_PATH=$(npm root -g) node docs/profile/render_pdf.cjs handover/profile/out/profile_v6_send.html handover/profile/out/SayTamm_Company_Profile_2026_EN_v6.pdf
```

Use `PROFILE_MODE=print` for the print PDF, and `COVER=light` for the light cover.

The QR codes on pages 22 (WhatsApp) and 23 (site) were decoded from all three PDFs. The links were checked with pypdf.

## v5 (2026-12-21, in progress): the rebuilt profile

The plan behind it: proof first, real work at original resolution, AR + EN, a mobile edition and sector inserts (owner go-ahead 2026-12-20, D-044).

**Phase one (done).**
- 40 pieces of client work were picked from the owner's Drive folders. They are at original resolution (1024–2880 px) and come only from clients already on the website. The files are in `handover/profile/v5/work/`, and `selection.json` lists each one's Drive source.
- 68 client logos were made one-colour Soft White, in `handover/profile/v5/logos/`.
  - Xiaomi, BITUMAT, illy, wtrBoost and Beans Hub were adjusted by hand so their letters still show.

**Phase two (English master, 23 pages).** Built by `build_profile_v5.py` with `profile_v5.css`.

| Output | Command | Size |
|---|---|---|
| Print / presentation PDF | `PROFILE_MODE=print python3 docs/profile/build_profile_v5.py handover/profile/out/profile_v5_print.html`, then `render_pdf.cjs` | ~16 MB, pictures at 2× their display size |
| Send PDF (e-mail / WhatsApp) | `PROFILE_MODE=send …` | ~6.5 MB |

**Content.** The content comes from the same approved sources: `cases_en.json`, `influencers_en.json`, `services_en.json`, and the v4 lists (FACTS, WHY, QUOTES, the journey).
- Case figures are verbatim, each with its measurement note and the team track-record line.
- Sector briefs are illustrative and say so on the page.
- The founding-team letter carries no name or photo.

**Links and QR codes.** Every link and QR code carries `utm_source=profile`. The WhatsApp link opens with a message ready to send, and the number is never printed. The QR codes were checked by decoding them.

**Next.** The Arabic master (written natively), the mobile 4:5 edition, the editable PowerPoint, sector inserts and an A4 credentials sheet.

---

Current version: **v4 (2026-12-20)**, English, 37 pages, 16:9.

| File | Built by | Output |
|---|---|---|
| Print PDF (1920×1080 pages, vector text, print-resolution pictures) | `PROFILE_PRINT=1 python3 docs/profile/build_profile_v4.py handover/profile/out/profile_v4_print.html` then `node docs/profile/render_pdf.cjs handover/profile/out/profile_v4_print.html handover/profile/out/SayTamm_Company_Profile_2026_EN.pdf` | `handover/profile/out/` |
| Editable PowerPoint (native text, shapes, croppable pictures, theme colours and fonts, editable skyline) | `python3 docs/profile/build_profile_pptx_v4.py handover/profile/out/SayTamm_Company_Profile_2026_EN.pptx` | `handover/profile/out/` |
| **v8 editable PowerPoint, EN + AR (2026-12-23)**: the approved v8 pages as native PowerPoint objects at the same positions (real text boxes with fonts, sizes, colours and letter-spacing; pictures at print resolution, cropped not flattened; cards, mats and rules as shapes with soft shadows; symbol and QR codes from the original SVGs; one small decoration picture per slide for the 45° blade and kicker bars). Install Satoshi (Fontshare) and Cairo (Google Fonts) before editing; outlined chapter numbers show in PowerPoint, not in LibreOffice | `PROFILE_MODE=print python3 docs/profile/build_profile_v8.py handover/profile/out/profile_v8_print.html` (and `build_profile_v8_ar.py`), then `node docs/profile/pptx_v8_extract.cjs handover/profile/out/profile_v8_print.html <dir>` and `python3 docs/profile/build_profile_pptx_v8.py <dir> handover/profile/out/SayTamm_Company_Profile_2026_EN_v8.pptx` | `handover/profile/out/` |
| **Profile master (D-065, 2026-12-23): PowerPoint, EN + AR, 16:9 + 4:5 mobile, PDFs exported from it** (theme colours and fonts, all-native shapes, no decoration pictures, testimonials from the website) | `bash docs/profile/build_profile_master.sh` | `handover/profile/final/` |
| Website download (lighter pictures, same pages) | `PROFILE_WEB=1 python3 docs/profile/build_profile_v4.py <web.html>` then `render_pdf.cjs <web.html> site/public/media/SayTamm-Company-Profile.pdf` | `site/public/media/` |

Run everything from the repo root. `render_pdf.cjs` needs Playwright (`NODE_PATH=$(npm root -g)` in the cloud box).

## What v4 changed from v3

- Arabic («قول تم») is set in Cairo, as on the website (D-043). The Cairo file is embedded in the HTML (OFL). The PowerPoint theme uses Satoshi for Latin and Cairo for Arabic.
- Client logos come from today's `site/src/data/clients.ts`: 36 direct clients and 32 on the wall. Government bodies (`permission: 'pending'`) and 57357 stay off.
- The film stills are the website's posters, plus a clean title frame of «Said. Done.» taken from `site/public/media/services-en.mp4` at 4 s.
- `cases_en.json` keeps only the three approved cases (K.S Furniture, fashion & beauty, electronics Q4).
- The PowerPoint places pictures at full source resolution (up to 2400 px, JPEG quality 95).
- Everything else is the same content as v3, which the owner approved on 2026-12-01.

## Pictures: `handover/profile/assets/` (not in git)

The builders read pictures from `handover/profile/assets/<name>.jpg|png`. That folder is not in git. On 2026-12-20 it was rebuilt from these sources, best resolution first:

1. `site/public/v1/<name>.webp` (58 pictures)
2. The earlier print PDF and PowerPoint on the owner's Drive (`SayTamm_Company_Profile_EN.pdf` / `.pptx`, 2026-11-25). Pictures were extracted with `pdfimages -j` and matched to names by visual signature against the current web PDF.
3. Site visuals:

   | Asset | Source |
   |---|---|
   | `tamm_strategy`, `tamm_creative`, `tamm_media`, `tamm_digital` | `site/public/visuals/services-*.webp` |
   | `tamm_gallery` | `visuals/work-hero.webp` |
   | `tamm_key_ar` | `v1/hero_tamm_ar.webp` |
   | `sp_021` | `work/cleanbasket-1.webp` |

`build_profile_v4.py` handles 22 divider tiles recovered from the old print PDF differently. They already carry the divider's 0.6 saturation, so the builder lists them in `PRE_DESAT` and does not desaturate them again.

`stk_ks_lamp` exists only at 401×540. It is the K.S Furniture case picture, shown small.

## Fonts

- **Satoshi** loads from Fontshare when the HTML renders, and the PDF embeds a subset. The licence covers our own use (D-027). Never send the font files to a third party.
- **Cairo** is OFL.
- Anyone editing the PowerPoint needs **Satoshi** and **Cairo** installed. The deck references them; it does not embed them.
