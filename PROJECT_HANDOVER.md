# SAYTAMM website: project handover

**Project:** SAYTAMM (قول تم) bilingual agency website · **State:** pre-launch, staging · **Updated:** 2026-12-20
**Source:** Git branch `claude/saytamm-brand-strategy-d2shzo` (repository `mostafaalisofy-ux/digitalagent`). Latest audit: the 2026-12-20 pre-launch review (`docs/DECISION_LOG.md` D-040 to D-042, `docs/launch/CONTENT_READINESS_2026-12-20.md`). Release gate: `docs/PRODUCTION_RELEASE_CHECKLIST.md`. Earlier sprint reports: `docs/SPRINT_3_REPORT.md`, `docs/SPRINT_2_REPORT.md` (Sprint 3 baseline: tag `sprint3-baseline`).
**Intended domain:** https://www.saytamm.com (not deployed yet; hosting is prepared for Cloudflare Pages, no DNS has been changed)

The repository is the complete, editable source. It builds with network access to the npm registry and, for the Satoshi files, Fontshare.

---

## 1. Framework and technologies

| | |
|---|---|
| Framework | **Astro 7.4.5**, static site generation (`output: static`, the default) |
| Runtime | **Node.js ≥ 22.23.4** (required by Astro 7; declared in `package.json` `engines` and `.nvmrc`) and npm ≥ 9.6.5 |
| Package manager | npm (`site/package-lock.json`) |
| Runtime dependencies | `astro`, `@fontsource/cairo` (the website's Arabic font files), `@fontsource/ibm-plex-sans-arabic` (used by the films and share-card scripts). Nothing else |
| Languages | `.astro` components; TypeScript in component frontmatter and in `src/data`, `src/i18n`, `src/config`, `src/lib` |
| Styling | Plain CSS: design tokens in `src/styles/tokens.css`, base and layout in `src/styles/global.css`, motion in `motion.css`, the Arabic font faces in `cairo.css`, and scoped `<style>` blocks in each component. **No SCSS, Tailwind or CSS framework** |
| Client JavaScript | Small inline scripts only (reveal-on-scroll, header and mobile menu, contact form, consent banner, `dataLayer` click tracking). No UI framework |
| Page transitions | Native cross-document View Transitions (`@view-transition` in `global.css`) |
| Fonts | Satoshi (EN, self-hosted WOFF2, fetched at build time) · Cairo (AR, 400-800, self-hosted in `public/fonts/cairo/` by `scripts/copy-cairo.sh`, D-043) |
| Type checking | `npm run check` (`@astrojs/check` + TypeScript, dev dependencies only; strict config in `tsconfig.json`) |
| Optional tooling | Python 3 for the export and check scripts · Playwright (+ axe-core) for `tools/qa/` and the share-card scripts · Python with Pillow, NumPy and potrace for `tools/brand/build_logo.py` |

## 2. Repository contents

```
/
├── PROJECT_HANDOVER.md        ← this document
├── CLAUDE.md                  working rules (facts, names, brand, voice, git): read first
├── README.md                  repository overview
├── site/                      ★ the website (Astro project). Run everything from here
│   ├── package.json, package-lock.json, astro.config.mjs, .gitignore, .env.example
│   ├── README.md              older site notes (v0.1-era route table; this document supersedes it)
│   ├── src/
│   │   ├── config/site.ts     business facts (emails, domain, WhatsApp wa.me number), stage flag, legalReviewed, GA4/GTM switch
│   │   ├── i18n/ui.ts         interface copy EN + AR (nav, meta titles/descriptions, forms, footer)
│   │   ├── i18n/home.ts, v1.ts  homepage, About and case-page copy EN + AR
│   │   ├── i18n/paths.ts      locale-prefixed URL helpers: href(), caseHref(), other()
│   │   ├── data/cases.ts      3 case studies (all approved): story, KPIs, visuals, measurement note
│   │   ├── data/services.ts   4 disciplines and 10 services
│   │   ├── data/serviceSeo.ts service-page copy and FAQs
│   │   ├── data/clients.ts    client tiles (40), client logo wall (40, of which 8 government bodies hidden in production), team-experience brands (7)
│   │   ├── data/work.ts       SayTamm's direct client work (28 projects), deliverable tags, cover choice
│   │   ├── data/articles*.ts, guides.ts, glossary.ts   the Insights guides (85) and the glossary
│   │   ├── data/markets.ts    Saudi Arabia and Egypt market pages
│   │   ├── lib/logo.ts        reads the official symbol paths verbatim from assets/logo/symbol.svg
│   │   ├── layouts/Base.astro <html lang/dir>, SEO head, JSON-LD, preview bar, header/footer, consent, scripts
│   │   ├── components/        Logo, Pattern, PageHero, SectionHead, Header, Footer, ContactForm, WhatsApp, Consent, Facts, ProfileCta
│   │   ├── components/v1/     the current homepage sections (Hero, Showreel, Who, Ticker, Cases, Creators, Motion, Studio, Journey, Quotes, End …)
│   │   ├── components/home/   HomeServices and Clients (used on the homepage), plus earlier sections
│   │   ├── components/seo/    MarketPage, Faq, Crumbs
│   │   ├── components/work/   CaseMedia (case visuals), WorkWall (filterable gallery + dialog viewer)
│   │   └── pages/             routes (see §5)
│   ├── public/
│   │   ├── _redirects, _headers   Cloudflare Pages rules (/ → /en/ 301, removed case pages → /work/, security headers, noindex on *.pages.dev)
│   │   ├── brand/             favicons and logo files used by the site
│   │   ├── fonts/cairo/       Cairo 400-800, Arabic / Latin / Latin-ext (OFL)
│   │   ├── fonts/satoshi/     Satoshi WOFF2: git-ignored, fetched by `npm run fonts`
│   │   ├── og/                share cards 1200×630: the two home cards, and one per page in og/p/
│   │   ├── clients/           client logos (official colours, never recoloured)
│   │   ├── visuals/           decorative AI illustrations (W-020)
│   │   └── work/, media/      portfolio images and video (WebP / MP4)
│   └── scripts/               fetch-satoshi.mjs, copy-cairo.sh, make-page-og.cjs, make-og-images.cjs, check-seo.py, make-preview-link.py, make-review-html.py
├── brand/                     official brand assets, original quality (production logo set in brand/production/logo/)
├── docs/                      strategy knowledge base, DECISION_LOG, OPEN_QUESTIONS, approval registers, release checklist, launch plans
│   └── launch/                launch playbook, 14-day content book (content/posts_v2.json), content readiness review
├── film/                      one folder per film (source, README, render and mix scripts); masters are not in git (§13)
└── tools/
    ├── brand/                 scripts that produced the production logo files
    └── qa/                    QA suite: layout sweep (9 widths), functional, accessibility (axe WCAG 2.2 AA), SEO/parity (seo.js), figure leak check
```

`handover/` (rendered masters, stock clips, voice takes) is excluded through `.git/info/exclude`; Python bytecode and logs are ignored by the root `.gitignore`.

## 3. Install, run, build

All commands run inside `site/`.

```bash
cd site
```

```bash
npm ci
```

```bash
npm run dev
```
The dev server runs at http://localhost:4321/ (the root redirects to `/en/`).

```bash
npm run build
```
This produces the **staging** build in `site/dist/`: noindex, robots `Disallow: /`, preview bar, and government bodies on the client wall shown with a "permission pending" tag.

```bash
npm run build:production
```
This produces the **production** build in `site/dist/`: indexable, no preview bar, government bodies hidden. Run it only for the authorised launch.

```bash
npm run preview
```
This serves the last build from `dist/` locally.

```bash
npm run check
```
This type-checks all `.astro` and `.ts` files in `src/`.

Notes:
- `dev`, `build` and `build:production` first run `npm run fonts`. It skips the download when the Satoshi files are already in `public/fonts/satoshi/`; otherwise it downloads them from Fontshare (needs internet). The files are never committed.
- `npm run build:preview-link` builds the private claude.ai preview bundle; `python3 scripts/make-review-html.py` (after `npm run build`) writes offline review HTML to `review-html/`. Neither is needed for normal development.
- Environment variables: see `site/.env.example`. `PUBLIC_GA4_ID` / `PUBLIC_GTM_ID` switch analytics on in a production build only.

## 4. Deployment

Prepared for **Cloudflare Pages** and not deployed: follow `docs/DEPLOY_CLOUDFLARE.md` once the owner says "launch". Settings: build command `npm run build:production`, output directory `dist`, Node 22.23.4 or later.

- `public/_redirects` sends `/` to `/en/` with a 301 and the removed case pages (QNB, Muriya, Bio Group, DAMAC) to `/work/`; `public/_headers` sets the security headers and CSP, long caching for fingerprinted assets, and `noindex` on every `*.pages.dev` copy. The root page also carries a noindex meta-refresh as a fallback.
- `404.html` is served automatically as the 404 page.
- URLs use **trailing slashes** (`trailingSlash: 'always'`, `build.format: 'directory'`).
- Apex `saytamm.com` → `www.saytamm.com` is a domain-level Cloudflare Bulk Redirect (see the guide); Pages `_redirects` cannot do it. Keep the existing MX/SPF/DKIM records for email. No DNS change without the owner's instruction.

## 5. Routing

Every page exists in both languages (`/en/…`, `/ar/…`). The production sitemap lists **218 URLs**.

| Route | Source file |
|---|---|
| `/en/` · `/ar/` | `src/pages/[lang]/index.astro`: Hero → Showreel → Who → Ticker → Services → Cases → Creators → Motion → Studio → Journey → Clients → Quotes (approved client lines, D-025) → Profile CTA → End |
| `/[lang]/work/` | `work/index.astro`: client work gallery (filters, viewer, deep links `#w-<slug>`) + case index |
| `/[lang]/work/<slug>/` | `work/[slug].astro`, one page per case in `data/cases.ts`: `fashion-beauty-scale`, `ks-furniture`, `electronics-q4` |
| `/[lang]/work-in-motion/` | `work-in-motion.astro`: client films |
| `/[lang]/services/` and `/[lang]/services/<id>/` | `services/index.astro`, `services/[id].astro` (one page per service) |
| `/[lang]/influencer-marketing/` | `influencer-marketing.astro` |
| `/[lang]/saudi-arabia/`, `/[lang]/egypt/` | market pages (experience in the market, not offices) |
| `/[lang]/insights/`, `/[lang]/insights/<slug>/`, `/[lang]/insights/glossary/` | guides and glossary |
| `/[lang]/about/`, `/[lang]/contact/`, `/[lang]/privacy/` | About; contact (`?service=<discipline-id>` preselects a discipline); privacy notice (legal review confirmed, `SITE.legalReviewed = true`) |
| `/` | `src/pages/index.astro`: noindex meta-refresh to `/en/` (the host 301 takes over) |
| `/404.html` | `src/pages/404.astro` (noindex, no canonical) |
| `/sitemap.xml`, `/robots.txt` | by stage: staging `Disallow: /`; production `Allow` + sitemap |
| `/llms.txt`, `/llms-full.txt` | plain-text summaries for AI search (approved facts only) |

Every page is generated for both locales via `getStaticPaths` (`staticLangPaths()` in `i18n/paths.ts`). Always build internal links with `href(lang, page, hash?)` or `caseHref(lang, slug)`.

## 6. Arabic / English implementation

- **URLs:** both languages are prefixed (`/en/…`, `/ar/…`); `x-default` = `/en/`.
- **Document:** `Base.astro` sets `<html lang dir>` (`ar` → `rtl`), the canonical URL, hreflang `en` / `ar` / `x-default` and `og:locale`. Pages outside the fixed page list pass `paths={{ en, ar }}` so that the canonical URL, hreflang and the language switch all point to the equivalent page.
- **Copy:** interface strings live in `src/i18n/ui.ts`; homepage, About and case pages in `src/i18n/home.ts` and `v1.ts`, under `en` and `ar` keys. Data files store bilingual fields as `{ en, ar }`. Arabic is written natively, not translated line by line.
- **CSS:** logical properties throughout (`inset-inline-*`, `padding-inline-*`, `margin-inline-*`). Arabic typography overrides live under `[dir='rtl']` in `tokens.css`.
- ⚠️ **Astro scoped-style rule:** inside a component `<style>`, write `:global([dir='rtl']) .x { … }`. A plain `[dir='rtl'] .x` compiles to a selector that never matches `<html>`.
- **Mixed direction:** figures and Latin strings inside Arabic text are wrapped in `<bdi>` or class `latin` so values like `13.84×` don't get reordered. Brand names stay in Latin script in both languages.
- **Never mirrored:** the logo, the brand diagonal and the pattern.

## 7. Where content and assets live

| What | Where |
|---|---|
| Business facts (emails, domain, WhatsApp; legal entity, CR/VAT and address stay unpublished until the owner provides them) | `src/config/site.ts` |
| WhatsApp | `components/WhatsApp.astro`: two lines (Saudi Arabia, Egypt), wa.me links only; the visitor picks and the nearest line comes first (D-070). The number is never printed, and it is not in JSON-LD or llms.txt (D-028, D-040) |
| Page copy EN/AR | `src/i18n/ui.ts`, `src/i18n/home.ts`, `src/i18n/v1.ts` |
| Case studies (text, KPIs, visuals, measurement note) | `src/data/cases.ts` |
| Services and disciplines | `src/data/services.ts`, `src/data/serviceSeo.ts` |
| Clients | `src/data/clients.ts`. `permission: 'pending'` hides an entry in production (the government bodies and Saudi GEA). Client display permission is held by the owner (D-041) |
| Client work | `src/data/work.ts` + `public/work/` |
| Logo used by the site | `src/assets/logo/symbol.svg` (read by `lib/logo.ts` → `Logo.astro`, `Pattern.astro`) and `public/brand/*` |
| Share cards | `public/og/` (home) and `public/og/p/` (one per page), built by `scripts/make-page-og.cjs` |
| Illustrative visuals (AI-generated, decorative only) | `public/visuals/*.webp`; masters in `brand/visuals-ai/`. Never used as case or client material |
| Analytics and consent | GA4/GTM and the consent banner (Consent Mode v2, default denied) are built in and **off**: they switch on only in a production build with `PUBLIC_GA4_ID` or `PUBLIC_GTM_ID` set (D-038) |
| Fonts | `public/fonts/satoshi/` (fetched); `public/fonts/cairo/` (Cairo, declared in `src/styles/cairo.css`) |

**Case figures:** the three cases are `status: 'approved'` (D-025, D-026) and their figures show in production with their measurement notes. Keep the team track-record line wherever case figures appear: "Results from projects led by members of the SayTamm team, including work delivered at other agencies." / «مشاريع قادها أعضاء من فريق قول تم، ومنها أعمال نُفّذت في وكالات أخرى.» **ROAS is not profit.** QNB, Muriya and the pre-2021 / third-party cases are removed and stay out.

## 8. Contact form

`src/components/ContactForm.astro`:
- Fields: name*, work email*, company*, role, industry, main market (select), timeline (select), needs* (4 disciplines + "not sure"), phone (placeholder `+20`), website, monthly budget, message*, consent* linked to the privacy notice (*required). A hidden honeypot field catches bots. Full spec: `docs/CONTACT_AND_CRM_INTEGRATION.md`.
- Client-side validation with an error summary, inline errors, `aria-invalid` and focus management.
- **There is no backend.** Submitting opens the visitor's email app with a pre-filled message to **info@saytamm.com** (`mailto:`), and the form says so on screen, with a **Copy message** fallback.
- `?service=strategy|creative|media|digital` preselects a discipline.
- `dataLayer` events: `form_start`, `form_error`, `form_submit`, `cta_click`, `whatsapp_open` (chooser opened), `whatsapp_click` (`cta_id`: `wa_sa` / `wa_eg`), `language_switch`, `email_click`, `case_study_view`.

To connect a real endpoint (OQ-19): choose the destination (CRM, form service or a serverless function on the host); replace the `mailto` step with a `fetch()` POST and show the real success or error; keep secrets server-side in host environment variables (names in `.env.example`); keep the honeypot and add Turnstile if spam appears; name the processor in the privacy notice before switching; update the on-page notice so it no longer mentions the email app.

## 9. External services and integrations

| Service | Status |
|---|---|
| Fontshare (Satoshi download) | Used only by `scripts/fetch-satoshi.mjs` when the font files are missing |
| npm registry | Dependencies |
| Hosting, DNS, CDN | **Cloudflare Pages prepared, not configured.** No DNS changed |
| Form backend / CRM | **None.** `mailto:` only |
| Analytics / Tag Manager | Built in, **off** until IDs are set in a production build |
| WhatsApp | wa.me links |
| Social profiles | None listed (`SITE.social` is empty until the handles are confirmed) |

No API keys, tokens, passwords or `.env` files are in the repository.

## 10. Font licences

- **Satoshi** (ITF Free Font License): confirmed for our own website (D-027). Use the files unmodified, never redistribute them, never commit them or hand them to third parties. That is why `public/fonts/satoshi/` is git-ignored and fetched at build time.
- **Cairo:** SIL Open Font License 1.1, official Google Fonts files (via @fontsource/cairo), self-hosted; licence in `public/fonts/cairo/OFL.txt`.
- **IBM Plex Sans Arabic:** SIL Open Font License 1.1, still used by the films and share-card scripts.

## 11. Status and open items

**Done:** legal review of the privacy notice and the founder/Steps checklist (2026-11-07); final Arabic review (2026-11-07); client display permission (owner, D-041); pre-launch audit and fixes (2026-12-20, D-040).

**The only release blocker:** the owner's launch instruction, then hosting and DNS (`docs/DEPLOY_CLOUDFLARE.md`).

**Not blocking, still open:** form backend/CRM; analytics IDs; social handles; display permission for the government bodies (hidden in production until documented); the company's legal details (unpublished by choice); the drawn wordmark.

**Last QA (2026-12-20, `tools/qa/`):** functional 230 passed / 0 failed; layout sweep at 9 widths 162 checks / 0 problems; accessibility (axe WCAG 2.2 AA) staging 74/0 and production 92/0; figure leak check 0 pages; SEO 5,879 passed with 11 false positives (Saudi Press Agency citations, an article title about choosing an agency, the Chery campaign's market); `npm run check` 0 errors; production build 220 pages.

## 12. Rules to keep

- Use the official logo only, via `Logo.astro` or the files in `brand/production/logo/`. Never redraw, distort, mirror or approximate it.
- Approved facts only (CLAUDE.md): founded 2021 · 30 people · 15+ years of founder leadership · 200+ brands and 20+ industries in the founder's track record · 5 markets as experience, not offices. No "first", "fastest", "leading", guarantees, offices, awards, certifications or partnerships in SayTamm's own copy. Client ad copy quoted in work descriptions stays as published (D-040).
- Never print the WhatsApp number. Never name previous agencies. Government bodies stay hidden. Never publish the 57357 targeting detail (D-004). SayTamm is "a digital marketing & performance agency", never a "Saudi agency".
- Keep staging builds noindex. Run the production build only for the authorised launch.
- Palette: Obsidian `#09090D`, Graphite `#17171E`, Soft White `#F5F3FA`, Muted `#96939F`, Electric Purple `#6C35FF` at 10% of the frame or less. Purple text under 24 px uses `#A78BFA` for contrast.

## 13. Films and launch content

- **Films:** `film/<name>/`, one folder per film with its README (story, sources and licences, render and mix commands). Masters, stock clips and voice takes live in `handover/` (not in git) and in the owner's Drive folder «ST videos».
- **Status:** `docs/launch/CONTENT_READINESS_2026-12-20.md`. The films publish with their current ElevenLabs voices (owner decision D-042, free plan). The Receipt (EN and AR), The Rally v2 and The Dot AR were re-edited on 2026-12-20; their new masters replace the old ones in «ST videos».
- **Content book:** 14 days of posts in `docs/launch/content/posts_v2.json`, built from `captions_v2.py` by `build_posts.py`.
- **Launch plan:** `docs/LAUNCH_VIDEO_PLAN.html` (12 ideas, 30-day calendar). The films with real people (The Relay, «اسأل الـ30», «وجوه تم») still need filming days and each team member's written consent.
