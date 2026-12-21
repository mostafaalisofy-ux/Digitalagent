# Company profile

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
