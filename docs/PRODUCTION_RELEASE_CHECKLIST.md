# Production release checklist

Date: 2026-11-07. **Nothing has been deployed, published or indexed.** No DNS, hosting or account settings were changed. Legal and Arabic review completion were confirmed by the project owner on 2026-11-07. The final decision to release belongs to the owner.

**Rerun 2026-12-21** on the site with profile v8 and the brand films: see "Rerun" below. Still nothing launched.

## Environments

| | Staging | Production |
|---|---|---|
| Build | `npm run build` (default) | `npm run build:production` (`PUBLIC_STAGE=production`) |
| Indexing | `noindex, nofollow` on every page; robots `Disallow: /` | Indexable; robots `Allow: /` + sitemap |
| Preview bar | Shown | Hidden |
| Case figures | Shown with "Pending confirmation" tag | Withheld unless the case is `approved` |
| Saudi GEA | Shown, tagged | Hidden |
| 404 and root redirect | noindex | noindex |

## Gate

| # | Item | State | Evidence / owner action |
|---|---|---|---|
| 1 | Final approved content | **Done** — owner-approved 2026-11-05 (D-019) | — |
| 2 | Case studies | **Done for presentation**; figures withheld in production | Exports needed to publish figures (OQ-32) |
| 3 | Client identities | **Done — owner holds the clients' permission (D-041, 2026-12-20)**; government bodies stay hidden in production | Copies held by the owner, not in the repository |
| 4 | Legal review | **Done — confirmed 2026-11-07** | Review completion recorded in `LEGAL_AND_PRIVACY_REVIEW.md` |
| 5 | Privacy requirements | **Owner to confirm** — legal review confirmed; the notice names Zoho Mail and Cloudflare, the cookieless visit counts and the functional `lang` cookie (2026-12-22) | The notice does not name the company's legal entity: give the name, or accept that it stays out |
| 6 | Contact functionality | **Done** — mailto, tested; honest wording | Optional: backend (`CONTACT_AND_CRM_INTEGRATION.md`) |
| 7 | SEO configuration | **Done** — `seo.js` 2026-12-20: 5879 passed, 11 false positives (D-040) | Submit sitemap after launch |
| 8 | Analytics and consent | **Live** — GA4 through Google Tag Manager, only after the visitor accepts (D-055); Cloudflare Web Analytics without cookies (D-054) | Nothing |
| 9 | Responsive QA | **Done 2026-12-21** — 9 viewports, 162 checks on each build, 0 problems; `func.js` 230/0 | `tools/qa` |
| 10 | Accessibility QA | **Done 2026-12-21** — axe WCAG 2.2 AA: staging 76/0, production 94/0 | `tools/qa` |
| 11 | Build success | `npm ci`, `npm run check`, both builds | See `QA_REPORT.md` |
| 12 | Final Arabic review | **Done — approved 2026-11-07** | `ARABIC_ENGLISH_QA.md` |
| 13 | Hosting configuration | **Live on Cloudflare Pages** since 2026-12-22 (D-050), deployed from `claude/saytamm-brand-strategy-d2shzo`. The Vercel project was found deleted the same day | Nothing |
| 14 | Domain configuration | **Not done** (do not change DNS without the owner) | `saytamm.com` → `www.saytamm.com` 301; keep existing MX/SPF/DKIM records for email |
| 15 | Redirects | **Done for Pages:** `/` → `/en/` 301 in `_redirects`; 404 page served automatically | Apex → www as a Cloudflare Redirect Rule (guide §3) |
| 16 | Sitemap | **Done** — 108 URLs with hreflang (2026-12-22) | — |
| 17 | robots.txt | **Done** — by stage | Confirm production file after deploy |
| 18 | Final smoke test | After deploy | Open every page in both languages; submit the form; check `robots.txt`, `sitemap.xml`, no `noindex` on content pages |
| 19 | Launch authorisation | **Pending** | Owner's explicit instruction |

## Rerun 2026-12-21

Run on commit `123f171` plus the fixes below, in a cloud container. After merging `4038c91` (Arabic profile download), the production build, `seo.js`, the links check, and the layout and accessibility checks of both home pages passed again.

| Check | Result |
|---|---|
| `astro check` | 0 errors, 0 warnings, 3 hints |
| Staging and production builds | 220 pages each |
| `seo.js` | 5879 passed, 11 known false positives (D-040), both builds |
| `qa.js sweep` | 162 checks per build, 0 problems. The two home pages and the privacy pages were rerun after the fixes |
| All 218 pages at 360, 768 and 1440 (production) | 654 checks, 0 with overflow, console errors or failed requests |
| `func.js` | 230 passed, 0 failed (49 links) |
| `a11y.js` | staging 76/0, production 94/0 |
| `figs.js` | 18 pages, 0 unapproved figures |
| Internal links and media, every page | 9,049 references, 0 broken |
| Cloudflare's local server | Redirects 301, unknown page 404, security headers served, 8 pages load under the CSP with no errors |

**Second pass the same day,** with the four ads platform pages and the SEO changes (`d96b917`): 228 pages build; `seo.js` production 6215 passed, 11 known false positives; production layout 234 checks and all 226 pages at 3 widths (678 checks), 0 problems; `func.js` 241/0; `a11y.js` staging 110/0, production 136/0; 0 broken references of 10,112. The sitemap now lists 106 URLs on purpose (60 articles are held as `noindex`). One line on the English Meta ads page was reworded for D-037.

**2026-12-22, after the owner's site audit** (`c588b9b`: Tamm Sprint page, shorter home, Arabic default, Plex Arabic, sending contact form): 230 pages build; `seo.js` production 6269 passed, 11 known false positives; all 228 pages at 3 widths (684 checks) and the ten changed pages at 9 sizes (90 checks), 0 problems; `func.js` 243/0 on staging; `a11y.js` production 142/0; 0 broken references of 10,213. The Tamm Sprint meta descriptions were shortened to fit search results. Not rerun: `a11y.js` on staging, `wrangler` and `perf.js`. The form delivers by email since the evening of 2026-12-22 (D-056).

**The site went live on 2026-12-22 (D-050).** www.saytamm.com answers in both languages, the bare domain redirects to the Arabic home, `robots.txt` allows search, and the real Satoshi files are served. The articles' published and updated dates are set to that day. Form delivery and email were tested live in another session (D-052, D-056). Performance was not checked on the live site.

**Limitation:** Fontshare was not reachable from this container, so the browser checks used Cairo's Latin letters in place of Satoshi. English line breaks need one look on a build with Satoshi.

**Fixed:**
- The public privacy notice said a retention period "will be added here after legal review", in both languages, although the review is complete. The sentence is removed; `a11y.js --production` now fails if such wording returns.
- On phones the sound button covered the picture in the showreel and the two brand films. It now sits under the film.
- `npm audit`: Astro 7.5.3 and Vite 8.4.5 clear the critical Vite advisory (development server only). Four moderate advisories remain in `svgo` / `css-what`, build-time tools that never reach visitors.

## What is deployed (checked 2026-12-21)

- The Vercel project `saytamm` deploys every push and reports success, but it **never builds the site**: it has no framework or root directory set, so it serves the repository's raw files. `saytamm.vercel.app/` returns 404, while `saytamm.vercel.app/PROJECT_HANDOVER.md` opens.
- Its production deployment is `main` at `ca31fbc`. **A merge to `main` deploys there automatically**, internal documents included.
- `saytamm.com` is not attached to that project.

## Readiness

**Technically ready.** The completed legal and Arabic review gates are recorded above. The privacy facts, hosting, domain, the post-deploy smoke test and the owner's explicit launch instruction (items 5, 13, 14, 18 and 19) remain before a public launch.
