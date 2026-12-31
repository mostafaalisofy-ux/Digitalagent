# SEO & GEO review, 2026-12-31

Live site, 10 days after launch. Rankings are one-off readings (Google web results and live AI answers through a data provider), not Search Console data.

## Measured
- 200 sitemap URLs: all 200, no duplicate titles or descriptions, canonicals, hreflang, one h1, valid JSON-LD; median TTFB 0.25 s. AI crawlers (GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot and others) get 200.
- `site:` search shows at least 48 pages.
- AI, brand question («ما هي وكالة قول تم؟»): ChatGPT, Gemini and Google AI Mode all describe SayTamm correctly. ChatGPT cites our own pages; Gemini and AI Mode cite our YouTube channel.
- AI, category questions (Salla/Zid agency in Saudi Arabia, best agencies in Egypt, Snapchat ad cost): SayTamm not mentioned (5 answers of 5).
- Google, brand: "saytamm" is corrected to other names (Saytam the rapper, Saitama); "saytamm agency" to Satyam. The site is not on page 1. "saytamm.com" returns the site first. «قول تم وكالة تسويق» shows our YouTube videos and an image from the site, no web result; a different agency (tammagency.com, «قل تم») ranks 4th.
- Google, non-brand: not in the top 30 or so for «وكالة تسويق متاجر سلة وزد», «شركة تسويق مطاعم», «تكلفة إعلانات سناب شات في السعودية».
- Outside mentions found: Sortlist (5/5, 3 reviews), YouTube, one Saudi agency directory.

## Fixed on branch `claude/seo-review-fixes` (not live)
1. Two-line headings had no space between the lines, and Google shows "aboutthe project", "agencybuilt". `check-seo.py` now fails on this.
2. The home h1 did not name the brand (Google rewrote the English title without "SayTamm"): name added for search engines and screen readers.
3. Cloudflare replaced the email with "[email protected]" for readers without JavaScript: switched off around the content.
4. WebSite `alternateName` with the domain; descriptive titles for the video work page.

Layout compared with the live site on 7 pages at 1440 and 390 px: identical.

## Off-site, needs the owner
Google Business Profile reviews; Clutch profile; agency directories and "best agency" lists that AI answers cite; founder named as article author, with LinkedIn.
