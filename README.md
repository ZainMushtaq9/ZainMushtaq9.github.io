# MiladiCode-Style Portfolio v2 — Muhammad Zain Mushtaq

**Live:** https://zainmushtaq9.github.io/ · **Repo:** `ZainMushtaq9/ZainMushtaq9.github.io` (main, GitHub Pages, `/` root, HTTPS)
**Full report:** [`REPORT.md`](REPORT.md) — historical 3 Dec 2026 file inventory (41 projects then), chart, SEO, deploy history, verification. **Current counts (17 Dec 2026): 25 projects, 20 journal reports, 42 public GitHub repositories.**

Personal branding portfolio for Muhammad Zain Mushtaq — AI/ML Engineer & Data Scientist (BS IT, BZU through Legend College Multan, 2020–2024). The current site showcases 25 curated ML projects and 20 journal reports, with 42 public GitHub repositories, honestly labelled research in progress, experience, skills, full certification names, a CV section with downloadable CV PDF, and a free client-side "Ask Zain AI" chatbot.

> **Historical sections:** the Design, Files and Features sections below describe the 3 Dec 2026 build (41 projects at that time) and are kept as history, not as current counts. Current counts are 25 projects / 20 journal reports / 42 public GitHub repositories.

Original code, written 100% fresh for this build. Inspired by the MiladiCode Animated-Portfolio template *style* (modern, minimalist, responsive, sleek navbar + header, project gallery, smooth animations, flexbox/grid) — **NOT a copy**. No third-party repo code was cloned, downloaded, copied or inspected. No file was reused from the previous demos.

## Design — professorial (3 Dec 2026)

Light warm off-white `#faf7f2`, ink `#141414`, one accent deep indigo `#4f46e5` used sparingly (links, small-caps labels, rules). **Zero gradients, zero keyframe animations.** Serif headings *and* body (Georgia / Times New Roman, 17px/1.7). Academic masthead hero — photo left, name + affiliation + bio + flat buttons; static Research-interests strip (no marquee); numbered sections 01–06; single-column academic project list; "At a glance" row with hairline rules; flat solid buttons. Project pages look like papers: numbered sections, booktabs-style tables, "Figure N." captions, References, author byline, status badges.

The old v2 design (centred hero, photo zoom-in intro, gradient buttons, indigo marquee ticker, 3-column gallery grid, Ken Burns card images) was replaced by this professorial restyle on 3 Dec 2026 at the owner's request ("Professorial look").

## Animation — restrained, restored 3 Dec 2026 (07:52 PKT)

The owner said the professorial redesign had made the animated site static, so motion returned in restrained indigo-on-paper forms (no gradients, no neon, no marquee, no carousels, no parallax, no looping motion). Hero fade-and-rise on load (450 ms, staggered); section reveals (fade + 12px rise, 600 ms, once); counters count up once (~1 s) to the real values 77 / 33 / 99 / +20; **role line typewriter-cycles** AI Engineer → ML Engineer → Data Scientist → NLP Chatbot Developer (blinking indigo caret); card hover lift + thumbnail scale 1.03; filter crossfade; chatbot typing dots (~600 ms); footer thin indigo SVG wave that draws once on scroll; project-page chart bars grow 0 → real width on scroll. All animations honour `prefers-reduced-motion` (final state immediately). **Hamburger menu on mobile** (≤700px): 3-line ☰ button opens a slide-down panel with all 7 links; desktop keeps links inline. **Liver caption fix:** table captions now sit above the table as normal wrapping paragraphs (0 `<caption>` left anywhere); **all 54 project JPGs resized to 1200×800, quality 75** (25.9 MB → 5.8 MB; liver page total ~191 KB, was ~525 KB); card thumbnails lazy-load.

## What is different from the previous dark-lime demo

| | Previous demo | This v2 |
|---|---|---|
| Palette | Near-black background, lime accent `#c8f542` | Light warm off-white `#faf7f2`, ink `#141414`, indigo accent `#4f46e5` |
| Typography | Huge bold tight sans headings | Serif display headings, clean sans body |
| Layout | 2-column hero, photo in lime orbit ring | Centred hero, photo as a large rounded rectangle |
| Projects | Numbered rows | 3-column gallery grid with photorealistic photograph images |
| Nav | Dark nav | Sticky light nav, underline hover animation |
| Bands | Dark page | Light page, indigo marquee ticker + indigo contact band, dark research band only as contrast |
| Animations | Neural-network canvas, globe | Reveal-on-scroll only (subtle, 2.6 s safety timeout); no intro zoom, no ticker, no typewriter, no count-up, no fab pulse |

## Files

- `index.html` — main page (self-contained: inlined CSS + JS + photo as data URI)
- `REPORT.md` — full report: inventory, all 41 projects, chart, SEO, deploy history, verification
- `SEO-NOTES.md` — SEO work log, Search Console / Bing steps, honest ranking expectations
- `design-patch.md` — design-upgrade patch (replacement `<style>` block for `index.html`), applied 3 Dec 2026
- `sitemap.xml` — 53 URLs (homepage + `#cv` + CV PDF + 5 field anchors + 41 project pages + blog index + 3 posts)
- `projects/` — 41 dedicated full-paper project pages (`projects/<slug>.html`) + `PAGES.md` (title → slug map, Table+chart vs Prose-only per page); generated by `generate_pages_v2.py` from verified notebook reports
- `blog/` — blog listing (`index.html`) + 3 post pages; post covers in `assets/img/blog/`
- `robots.txt` — allow all, points to the sitemap
- `llms.txt` — plain-text site summary for LLM/AI crawlers
- `assets/css/style.css` — fresh v2 stylesheet (off-white / indigo, serif headings, gallery grid)
- `assets/js/main.js` — 41-project data array, category filters, cards linking to per-project pages, 4-role typewriter cycle, count-up counters, reveal, hamburger nav
- `assets/js/chatbot.js` — free client-side "Ask Zain AI"
- `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/profile.jpg` — professional headshot (suit + tie, white background)
- `assets/img/projects/` — 54 photorealistic photograph JPGs (1200×800, quality 75) + `MANIFEST.md` (title → file map)
- `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects-per-field.svg` — bar chart used in `REPORT.md`
- `assets/files/Muhammad_Zain_Mushtaq_CV.pdf` — fresh 2-page CV (new photo, ABIT Mar–Aug 2025)

## Features

- **5 field sections** (Healthcare AI 17, Data Science & Business ML 9, Agriculture AI 4, Cybersecurity ML 4, GenAI / Chatbots / Apps 7) with **6 filter buttons** (All + 5 fields)
- **Project images, no Ken Burns** — all 41 cards use the photorealistic photographs; numbered sections 01–06; Gallstone corrected to AUROC 0.76 / accuracy 83.38% at the sensitivity ≥ 0.40 threshold (the old 0.91 was the majority-baseline accuracy)
- **41 dedicated full-paper project pages** (`projects/<slug>.html`) — Abstract, EDA, Methodology, Model Training, Validation & Results (tables + SVG charts on 20 pages), Limitations, References; 21 pages prose-only where no notebook report exists (no fabricated numbers); "Read this honestly" caveats from each report; cards link to them, no modal
- **Blog** — listing page + 3 posts (Aiclinix, Healthcare AI in Pakistan, Notebooks to Production), each with its own cover photo, SEO head and JSON-LD BlogPosting; linked from the main nav
- **Ask Zain AI** chatbot (client-side, answers only from the site's professional content)
- **CV section + downloadable CV PDF**, full certification names, "At a glance" row (42 repos · 20 journal reports · Aiclinix multi-disease system · +20% ERP/MRP)
- **SEO:** meta + canonical + Open Graph + Twitter + geo tags, JSON-LD Person + WebSite + ItemList (41 items), sitemap, robots, llms.txt

## Sync note

`index.html` is self-contained/inlined, so its internal code differs in detail from `assets/` (the editable source). Edit both copies, or re-export after editing the source. The `index.html` project list (FIELDS titles) and the `main.js` PROJECTS list differ in places — the explicit `IMG_MAP` / `GH_MAP` / `DETAILS` in `index.html` are what the live site renders; keep all three in sync when adding a project.

## How to edit

- Text / projects: edit the `PROJECTS` array in `assets/js/main.js` **and** the matching `FIELDS` + `IMG_MAP` + `GH_MAP` + `DETAILS` in `index.html`.
- Colours: change `--bg`, `--ink`, `--accent` at the top of `assets/css/style.css` (and the matching inlined tokens in `index.html`).
- Photo: replace `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/profile.jpg` (keep the same filename).
- CV: rebuild the PDF and replace `assets/files/Muhammad_Zain_Mushtaq_CV.pdf` (keep the same filename).
- Project images: add the JPG to `assets/img/projects/`, record it in `MANIFEST.md` and in `IMG_MAP`.

## Deploy to GitHub Pages

1. Upload `index.html`, `README.md`, `REPORT.md`, `sitemap.xml`, `robots.txt`, `llms.txt` and the whole `assets/` folder to the root of the `ZainMushtaq9.github.io` repository (main branch).
2. Settings → Pages → Deploy from a branch, main, `/ (root)`, HTTPS enforced.
3. Open https://zainmushtaq9.github.io/ — the site goes live in a few minutes. Verify the sitemap (`/sitemap.xml`), robots (`/robots.txt`) and the CV download (`/assets/files/Muhammad_Zain_Mushtaq_CV.pdf`) load.

## Status (3 Dec 2026, 07:52 PKT — animation restoration + liver fix ready, not yet deployed)

Animation restoration complete locally: hamburger menu on mobile, 4-role typewriter cycle, count-up counters, scroll reveals, footer wave, chatbot typing dots, chart-bar animation; liver table captions moved out of tables (fully readable at 390px), all 54 project JPGs resized to 1200×800 (liver page ~191 KB total, was ~525 KB), card thumbnails lazy-load. Local verification passed: generator verify 0 failures, HTML parse 0 errors, `node --check` on both JS files, headless CDP 41/41 checks pass at 390/820/1440 px (zero horizontal overflow, hamburger opens/closes at 390px, role line cycles all 4 roles, counters reach real values, 0 console errors, 0 broken images). Deploy to GitHub Pages follows via the browser; the owner checks on his own phone afterwards. Daily SEO check runs via cron `portfolio-daily-seo-check` (~10:52 PKT). No first-page ranking is claimed — see `SEO-NOTES.md` for honest expectations. Google Search Console / Bing submission still needs the owner.

---

**Free tools:** [CreatorToolbox](https://zainmushtaq9.github.io/creator-toolbox/) — 60 free online tools for creators, no sign-up


## One-image rule (17 Dec 2026)

The profile website hosts one image only: `assets/img/muhammad-zain-mushtaq-data-scientist-multan-zainmushtaq9-official-portrait.jpg`. All other website images are deployed from `ZainMushtaq9/ZainMushtaq9` under `assets/website-images/` and referenced by raw GitHub URLs.
