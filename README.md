# MiladiCode-Style Portfolio v2 — Muhammad Zain Mushtaq

Original code, written 100% fresh for this build. Inspired by the MiladiCode
Animated-Portfolio template *style* (modern, minimalist, responsive, sleek
navbar + header, project gallery, smooth animations, flexbox/grid) — **NOT a
copy**. No third-party repo code was cloned, downloaded, copied or inspected.
No file was reused from the previous demos.

## What is different from the previous dark-lime demo

| | Previous demo | This v2 |
|---|---|---|
| Palette | Near-black background, lime accent `#c8f542` | Light warm off-white `#faf7f2`, ink `#141414`, indigo accent `#4f46e5` |
| Typography | Huge bold tight sans headings | Serif display headings (Georgia / Times New Roman), clean sans body |
| Layout | 2-column hero, photo in lime orbit ring | Centred hero, photo as a large rounded rectangle |
| Projects | Numbered rows | 3-column gallery grid, CSS gradient art cards per field |
| Nav | Dark nav | Sticky light nav, underline hover animation |
| Bands | Dark page | Light page, indigo marquee ticker + indigo contact band, dark research band only as contrast |
| Animations | Neural-network canvas, globe | Fade/slide-up on scroll, card hover lift + zoom, gradient blob, marquee ticker |

The intro effect is kept, restyled: the photo first appears large and centred,
then zooms out over ~1.8 s and settles as the small circular logo in the
top-left nav (2.2 s safety timeout; skipped under `prefers-reduced-motion`).

## Files

- `index.html` — main page (exported from the built page; self-contained)
- `assets/css/style.css` — **fresh CSS, written for v2** (off-white / indigo,
  serif headings, gallery grid — no `#c8f542`, no dark hero)
- `assets/js/main.js` — fresh JS: 41-project data array, typewriter roles,
  animated counters, scroll reveal, language bars, intro timing
- `assets/js/chatbot.js` — fresh JS: free client-side "Ask Zain AI"
- `assets/img/profile.jpg` — professional headshot (suit + tie, white background)

## Sync note

`index.html` is self-contained/inlined, so its internal code differs in detail
from `assets/` (the editable source). Edit both copies, or re-export after
editing the source.

## How to edit

- Text / projects: edit the `PROJECTS` array in `assets/js/main.js` and the
  matching copy in `index.html`.
- Colours: change `--bg`, `--ink`, `--accent` at the top of
  `assets/css/style.css`.
- Photo: replace `assets/img/profile.jpg` (keep the same filename).

## Deploy to GitHub Pages

1. Upload `index.html`, `README.md` and the whole `assets/` folder to the
   root of the `ZainMushtaq9.github.io` repository (main branch).
2. Settings → Pages → Deploy from a branch, main, `/ (root)`, HTTPS enforced.
3. Open https://zainmushtaq9.github.io/ — the site goes live in a few minutes.
