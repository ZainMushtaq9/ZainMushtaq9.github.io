# MiladiCode-Style Portfolio v2 — Muhammad Zain Mushtaq

**Live:** https://zainmushtaq9.github.io/ · **Repo:** `ZainMushtaq9/ZainMushtaq9.github.io` (main, GitHub Pages, `/` root, HTTPS)
**Full report:** [`REPORT.md`](REPORT.md) — file inventory, all 41 projects, chart, SEO, deploy history, verification.

Personal branding portfolio for Muhammad Zain Mushtaq — AI/ML Engineer & Data Scientist (BS IT, BZU Multan, 2020–2025, CGPA 3.51/4.00). 41 curated ML projects in 5 fields, honestly labelled research in progress, experience, skills, full certification names, a CV section with downloadable CV PDF, and a free client-side "Ask Zain AI" chatbot.

Original code, written 100% fresh for this build. Inspired by the MiladiCode Animated-Portfolio template *style* (modern, minimalist, responsive, sleek navbar + header, project gallery, smooth animations, flexbox/grid) — **NOT a copy**. No third-party repo code was cloned, downloaded, copied or inspected. No file was reused from the previous demos.

## Design

Light warm off-white `#faf7f2`, ink `#141414`, one accent deep indigo `#4f46e5`. Serif display headings (Georgia / Times New Roman), clean sans body. Centred hero, photo as a large rounded rectangle, sticky nav with underline hover, indigo marquee ticker, 3-column project gallery grid.

The intro effect: the photo first appears large and centred, then zooms out over ~1.8 s and settles as the small circular logo in the top-left nav (2.2 s safety timeout; skipped under `prefers-reduced-motion`).

## What is different from the previous dark-lime demo

| | Previous demo | This v2 |
|---|---|---|
| Palette | Near-black background, lime accent `#c8f542` | Light warm off-white `#faf7f2`, ink `#141414`, indigo accent `#4f46e5` |
| Typography | Huge bold tight sans headings | Serif display headings, clean sans body |
| Layout | 2-column hero, photo in lime orbit ring | Centred hero, photo as a large rounded rectangle |
| Projects | Numbered rows | 3-column gallery grid with generated illustration images |
| Nav | Dark nav | Sticky light nav, underline hover animation |
| Bands | Dark page | Light page, indigo marquee ticker + indigo contact band, dark research band only as contrast |
| Animations | Neural-network canvas, globe | Fade/slide-up on scroll, card hover lift + zoom, gradient blob, marquee ticker, Ken Burns card images |

## Files

- `index.html` — main page (self-contained: inlined CSS + JS + photo as data URI)
- `REPORT.md` — full report: inventory, all 41 projects, chart, SEO, deploy history, verification
- `SEO-NOTES.md` — SEO work log, Search Console / Bing steps, honest ranking expectations
- `design-patch.md` — design-upgrade patch (replacement `<style>` block for `index.html`), in progress
- `sitemap.xml` — homepage + `#cv` + CV PDF + 5 field anchors (8 URLs)
- `robots.txt` — allow all, points to the sitemap
- `llms.txt` — plain-text site summary for LLM/AI crawlers
- `assets/css/style.css` — fresh v2 stylesheet (off-white / indigo, serif headings, gallery grid)
- `assets/js/main.js` — 41-project data array, category filters, detail view, typewriter, counters, reveal, intro
- `assets/js/chatbot.js` — free client-side "Ask Zain AI"
- `assets/img/profile.jpg` — professional headshot (suit + tie, white background)
- `assets/img/projects/` — 54 project illustration JPGs (1920×1280) + `MANIFEST.md` (title → file map)
- `assets/img/projects-per-field.svg` — bar chart used in `REPORT.md`
- `assets/files/Muhammad_Zain_Mushtaq_CV.pdf` — fresh 2-page CV (new photo, ABIT Mar–Aug 2025)

## Features

- **5 field sections** (Healthcare AI 17, Data Science & Business ML 9, Agriculture AI 4, Cybersecurity ML 4, GenAI / Chatbots / Apps 7) with **6 filter buttons** (All + 5 fields)
- **Project images + Ken Burns animation** on all 41 cards
- **Click-to-open detail reports** on the same site — EDA / Model Training / Validation, with a "View on GitHub →" button at the very end (per-project repo for 28 projects, repositories tab for 13)
- **Ask Zain AI** chatbot (client-side, answers only from the site's professional content)
- **CV section + downloadable CV PDF**, full certification names, animated counters (61 repos · 3.51 CGPA · 99% Aiclinix · +20% ERP/MRP)
- **SEO:** meta + canonical + Open Graph + Twitter + geo tags, JSON-LD Person + WebSite + ItemList (41 items), sitemap, robots, llms.txt

## Sync note

`index.html` is self-contained/inlined, so its internal code differs in detail from `assets/` (the editable source). Edit both copies, or re-export after editing the source. The `index.html` project list (FIELDS titles) and the `main.js` PROJECTS list differ in places — the explicit `IMG_MAP` / `GH_MAP` / `DETAILS` in `index.html` are what the live site renders; keep all three in sync when adding a project.

## How to edit

- Text / projects: edit the `PROJECTS` array in `assets/js/main.js` **and** the matching `FIELDS` + `IMG_MAP` + `GH_MAP` + `DETAILS` in `index.html`.
- Colours: change `--bg`, `--ink`, `--accent` at the top of `assets/css/style.css` (and the matching inlined tokens in `index.html`).
- Photo: replace `assets/img/profile.jpg` (keep the same filename).
- CV: rebuild the PDF and replace `assets/files/Muhammad_Zain_Mushtaq_CV.pdf` (keep the same filename).
- Project images: add the JPG to `assets/img/projects/`, record it in `MANIFEST.md` and in `IMG_MAP`.

## Deploy to GitHub Pages

1. Upload `index.html`, `README.md`, `REPORT.md`, `sitemap.xml`, `robots.txt`, `llms.txt` and the whole `assets/` folder to the root of the `ZainMushtaq9.github.io` repository (main branch).
2. Settings → Pages → Deploy from a branch, main, `/ (root)`, HTTPS enforced.
3. Open https://zainmushtaq9.github.io/ — the site goes live in a few minutes. Verify the sitemap (`/sitemap.xml`), robots (`/robots.txt`) and the CV download (`/assets/files/Muhammad_Zain_Mushtaq_CV.pdf`) load.

## Status (3 Dec 2026)

Live: v2 design, 41 projects with images + detail reports, SEO files. In progress: live mobile/tablet/desktop browser test, design upgrade (mobile hero photo too big, "Ask Zain AI" button overlap, full mobile polish), CV section + CV PDF + full certification names awaiting deploy. Daily SEO check runs via cron `portfolio-daily-seo-check` (~10:52 PKT). No first-page ranking is claimed — see `SEO-NOTES.md` for honest expectations.
