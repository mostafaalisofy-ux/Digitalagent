# Production release checklist

Date: 2026-11-07. **Nothing has been deployed, published or indexed.** No DNS, hosting or account settings were changed. Legal and Arabic review completion were confirmed by the project owner on 2026-11-07. The final decision to release belongs to the owner.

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
| 5 | Privacy requirements | **Done — legal review confirmed; no cookies or tracking** | `SITE.legalReviewed = true`; missing public legal facts remain intentionally unpublished |
| 6 | Contact functionality | **Done** — mailto, tested; honest wording | Optional: backend (`CONTACT_AND_CRM_INTEGRATION.md`) |
| 7 | SEO configuration | **Done** — `seo.js` 2026-12-20: 5879 passed, 11 false positives (D-040) | Submit sitemap after launch |
| 8 | Analytics and consent | Not installed (correct) | IDs + consent mechanism before adding any tag |
| 9 | Responsive QA | **Done 2026-12-20** — 9 viewports, 162 checks, 0 problems; `func.js` 230/0 | `tools/qa` |
| 10 | Accessibility QA | **Done 2026-12-20** — axe WCAG 2.2 AA: staging 74/0, production 92/0 | `tools/qa` |
| 11 | Build success | `npm ci`, `npm run check`, both builds | See `QA_REPORT.md` |
| 12 | Final Arabic review | **Done — approved 2026-11-07** | `ARABIC_ENGLISH_QA.md` |
| 13 | Hosting configuration | **Prepared for Cloudflare Pages** (`_redirects`, `_headers`, guide; tested with `wrangler pages dev`) — not deployed | Follow `DEPLOY_CLOUDFLARE.md` after the launch instruction |
| 14 | Domain configuration | **Not done** (do not change DNS without the owner) | `saytamm.com` → `www.saytamm.com` 301; keep existing MX/SPF/DKIM records for email |
| 15 | Redirects | **Done for Pages:** `/` → `/en/` 301 in `_redirects`; 404 page served automatically | Apex → www as a Cloudflare Redirect Rule (guide §3) |
| 16 | Sitemap | **Done** — 218 URLs with hreflang (2026-12-20) | — |
| 17 | robots.txt | **Done** — by stage | Confirm production file after deploy |
| 18 | Final smoke test | After deploy | Open every page in both languages; submit the form; check `robots.txt`, `sitemap.xml`, no `noindex` on content pages |
| 19 | Launch authorisation | **Pending** | Owner's explicit instruction |

## Readiness

**Technically ready.** The completed legal and Arabic review gates are recorded above. Hosting configuration, domain configuration, the post-deploy smoke test and the owner's explicit launch instruction (items 13, 14, 18 and 19) remain before a public launch.
