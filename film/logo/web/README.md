# Web logo loop

The symbol as a small, silent, seamless loop (5 s) for websites and platforms. Both paths come from the original SVG; nothing is redrawn.

- **Idea:** a text caret blinks beside the T («قول»), then the blade travels up its own 45° channel and locks («تم»). The caret sits inside the blade's footprint, so the arriving blade covers it: no fade, no morph.
- **Timing:** logo at rest for the first 2 s (the first frame is the full logo, so a still fallback is correct), blade out 2.0–2.5, caret 2.5–4.0, blade in 4.0–4.75.
- **Rules kept:** one move along 45°, no bounce, no glow; reduced-motion shows the still logo.

| File (`out/`) | Use |
|---|---|
| `SayTamm_Logo_Loop_{OnDark,OnLight}.svg` | Websites, `<img>`, transparent, 6 KB |
| `SayTamm_Logo_Once_{OnDark,OnLight}.svg` | Plays once and rests: headers, loaders |
| `…_Loop_….lottie.json` | Webflow, Framer, apps |
| `…_1080.mp4` | Platforms that take video (two loops, 10 s) |
| `…_480.gif` | Platforms that take GIF, presentations, email |
| `…_Alpha.webm` | Transparent video |

Rebuild: `python3 build.py`, then `node render.mjs <work_dir>` (about 90 s). Checked against the original symbol at rest (edge anti-aliasing only) and in lottie-web.
