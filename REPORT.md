# Portfolio Website — REPORT

**Muhammad Zain Mushtaq — AI/ML Engineer & Data Scientist**
**Live site:** https://zainmushtaq9.github.io/
**Repository:** [ZainMushtaq9/ZainMushtaq9.github.io](https://github.com/ZainMushtaq9/ZainMushtaq9.github.io) (branch `main`, GitHub Pages, `/` root, HTTPS enforced)
**Report date:** 3 December 2026 — **updated 3 Dec 2026, 07:52 PKT, to the animation restoration + liver caption/speed fix** (hamburger menu, animated role line, 54 images resized, captions out of tables, restrained motion back)
**Local source folder:** `~/workspace/your_files/miladicode-style-portfolio-v2/`

> **Historical report (3 Dec 2026):** the counts below, including 41 projects, describe that build and are not current site counts. **Current counts (17 Dec 2026): 25 projects, 20 journal reports, 42 public GitHub repositories.** Strict-numbers update (17 Dec 2026): Aiclinix performance and its thesis figures are not independently verified; the gallstone headline is AUROC 0.7600 (internal) / 0.7071 (external) with accuracy 83.38% at the sensitivity ≥ 0.40 threshold, and the superseded operating-point figure has been removed.

> Every number in this report was counted or read from the files in the source folder on 3 Dec 2026. Nothing is estimated and nothing is invented. The only accuracy figures stated anywhere are Aiclinix performance not independently verified (BS thesis, BZU; wider claim withdrawn Dec 2026) and gallstone AUROC 0.76 / accuracy 83.38% at the sensitivity ≥ 0.40 threshold (NHANES manuscript draft under supervisor review). The earlier AUROC figure was the majority-baseline accuracy (0.9103), not the model's AUROC — corrected 3 Dec 2026 after checking the manuscript PDF and `step12_summary.md`. No first-page ranking is claimed and no ranking date is promised.

---

## 0. Professorial redesign + full-paper pages — 3 Dec 2026 (07:05 PKT)

**Why:** the owner reviewed the site on his phone (06:34 + 06:36 PKT) and ordered two things — the mobile nav menus were hidden and the Ask Zain AI button was cut off (fixed and deployed 06:43 PKT, repo at 57 commits), and project pages had too little detail ("pora paper read kry"). He then ordered the **whole website professor-style** (06:50 PKT).

**What changed:**
- **Full-paper project pages (all 41):** Abstract, Exploratory Data Analysis, Methodology (numbered pipeline steps), Model Training, Validation & Results, Limitations, References — rebuilt by `generate_pages_v2.py` from the verified notebook reports in `_report_data/`. **20 pages have real results tables + inline SVG bar charts** (every table number machine-checked against its source JSON); **21 pages are prose-only** (no matching notebook report found — honest prose, no fabricated table or chart, methodology labelled as the portfolio's standard workflow). Every affected page carries a "Read this honestly" note with caveats from its report (e.g. Heart Disease 96.64% is upsample-then-split, honest hold-out 88.41%; Stroke 97% is a CV mean on synthetic data; Liver SVM predicts liver disease for everyone; Brain Tumour 98.7%/99.7% unverified; Credit Risk 99.5% leak-driven, clean run 0.8401 tabled).
- **Gallstone correction:** the site's earlier AUROC figure (the majority-baseline value) was wrong — verified against the manuscript PDF and `step12_summary.md`, the NHANES figures are test AUROC **0.7600**, AUPRC 0.2192, accuracy 0.8338 at the headline ≥0.40 threshold. Corrected everywhere (homepage card, DETAILS, chatbot answers, `main.js`, one blog post). The gallstone page states the correction in its Caveats section; the UCI companion study is reported separately, never mixed with NHANES.
- **Professorial design (whole site):** Georgia/Times serif for headings *and* body (17px/1.7), paper `#faf7f2`, ink `#141414`, indigo `#4f46e5` used sparingly — **zero gradients, zero keyframe animations** in either CSS copy. Intro zoom animation and `#intro` overlay removed (static immediate load); academic masthead hero (250px photo left, name + affiliation + bio + flat buttons + Email · GitHub · LinkedIn · Google Scholar links); scrolling marquee ticker replaced by a static Research-interests strip; flat solid buttons; plain "At a glance" row (no gradient card, counters render final values immediately); project cards restyled as a single-column academic list (168px thumbnail left, title/description/tags/links right); sections numbered 01 Projects, 02 Research, 03 Experience, 04 CV, 05 Skills, 06 Contact; project pages have numbered sections 1–6 + 7. References, booktabs-style tables, "Figure N." captions, author byline and status badges (Gallstone "Manuscript draft — under supervisor review", ADNI "In progress", Diabetes "Design stage"). Chatbot kept, quiet and flat (no pulse animation). Blog restyled to match.
- **Verification (local, 3 Dec 2026):** HTML parse on all 46 files (index + 41 project + 4 blog) — zero unclosed tags; `node --check` passes on `main.js` and `chatbot.js`; headless renders at 390/820/1440 px — zero horizontal overflow on all 15 checks, nav shows all 7 links in two rows at 390px, fab fully inside viewport at all widths, 0 console errors, 0 broken images (44/44 homepage images load); all 41 SLUG entries resolve; the wrong AUROC pairing appears nowhere; the gallstone page caveat names the majority-baseline accuracy correctly. **Not yet deployed at the time of this report update** — deploy follows via the GitHub web UI.
- Sections 1–8 below describe the v2 state before this morning's redesign, except where updated here; the file inventory and key-numbers tables below are updated to the 07:05 PKT state.

---

## 0A. Animation restoration + liver caption/speed fix — 3 Dec 2026 (07:52 PKT)

**Why:** the owner reviewed the live site on his phone (07:29–07:34 PKT) and said the professorial redesign had made the animated site static ("Tum ny pehle wali animated sy statics bna de ha") and that the live liver-disease page was very slow and its table text was cut off on his phone. He also ordered a hamburger menu for mobile and an animated role line under the name. The professorial structure stays; motion returns in restrained indigo-on-paper forms. The Dribbble dark-navy/neon palette was NOT copied.

**What changed:**
- **Liver page caption fix (priority):** every results-table caption is now a normal `<p class="table-cap">` immediately above the `.table-scroll` div — full width, wraps at any screen size. Verified: **0 `<caption>`** elements remain in all 41 project pages; the table keeps a short `aria-label`. Mobile table compactness at ≤640px (font .82rem, tighter cell padding). A muted "Swipe →" hint appears under a table only on ≤640px and only when that table actually overflows, fading after first scroll. Bonus: with the compact CSS the liver table now fits entirely at 390px, so no scrolling is needed there at all.
- **Images resized:** all **54** project JPGs 1920×1280 → **1200×800, JPEG quality 75**, same filenames. Total **25,904,646 → 5,777,235 bytes (−77.7%)**. Liver hero `p08.jpg`: **451,631 → 105,284 bytes**. `profile.jpg` and the blog cover untouched. Project-page hero `<img>` now carries `width="1200" height="800" decoding="async" fetchpriority="high"`. **Liver page total download: 190,781 bytes** (HTML ~52 KB + profile.jpg ~33 KB + p08.jpg ~105 KB), down from ~525 KB. Homepage card thumbnails already had `loading="lazy"`; `decoding="async"` added; hero photo eager + `fetchpriority="high"`.
- **Hamburger menu on mobile:** at ≤700px the 7 nav links hide behind a 3-line ☰ button (46×44 px); tapping opens a slide-down panel with all 7 links; tapping a link or pressing Escape closes it; `aria-expanded` + `aria-label` toggle. Desktop (>700px) keeps all links inline, no hamburger. The old ≤700px two-row wrap was removed in favour of the hamburger. Applied to both CSS copies and the nav JS (index inlined, `main.js`, and project/blog pages via the generator).
- **Animated role line:** under the name, the role line typewriter-cycles and loops — "AI Engineer" → "ML Engineer" → "Data Scientist" → "NLP Chatbot Developer" (type ~45 ms/char, pause ~1.6 s, delete ~25 ms/char), blinking indigo caret, same serif italic style. Under `prefers-reduced-motion` it shows "ML Engineer · Data Scientist" statically.
- **Animation restoration (restrained, all honoured by `prefers-reduced-motion` — final state immediately):** hero fade-and-rise on load (450 ms ease-out, staggered ~80 ms, no zoom/overlay); section reveals (fade + 12px rise, 600 ms, once, 2.6 s safety timeout kept); counters count up once (~1 s) to the real values 77 / 33 / 99 / +20; project card hover lift −3px + thumbnail scale 1.03 (300 ms) + filter crossfade; chatbot 3 indigo typing dots (~600 ms) before answers; footer thin indigo SVG wave (3 lines, low opacity, no gradient) that draws itself once on scroll into view (~1.2 s) then holds still; project pages: sections fade in on scroll, SVG chart bars grow 0 → real width (~700 ms). **Deliberately NOT added:** skill-level bars / invented proficiency numbers, marquee/ticker, gradients, neon/glow, autoplay carousels, intro zoom overlay, parallax, looping ambient motion.
- **Blog pages regenerated** (they still carried the pre-hamburger header); all 4 now have the hamburger, wave and nav JS.
- **Verification (local, 3 Dec 2026):** generator's own verify 0 failures; HTML parse on index + 4 blog pages 0 errors; `node --check` passes on `main.js` + `chatbot.js`; headless CDP run **41/41 checks pass** — homepage + liver/gallstone/plant-leaf pages + 1 blog post at 390×844 / 820×1180 / 1440×1000, zero horizontal overflow everywhere, fab fully inside viewport at all widths, 0 console errors, 0 broken images; hamburger opens/closes (link tap, Escape) at 390px, hidden at 1440/820px with all 7 links inline; role line cycles all 4 roles in order; counters reach 77/33/99/20; all 41 card thumbs lazy+async; all 20 table pages' captions fully readable at 390px with no page overflow; chart bars grow 0 → real width on scroll; wave draws; reduced-motion renders everything in final state. Parent re-verified file-level claims independently (54 JPGs at 1200×800, 0 `<caption>`, hamburger markup, 4 roles in `main.js`, node checks, liver total 189,881 bytes). **Not yet deployed at the time of this report update** — deploy follows via the GitHub web UI.
- Pre-existing minor still open: counters sit 77px below the fold at exactly 1440×1000 (owner hasn't ruled on shrinking the hero photo).

---

## 1. Overview

A personal branding portfolio for Muhammad Zain Mushtaq (BS Information Technology, Bahauddin Zakariya University, Multan, 2020–2024, University Merit Award). It presents him as an AI/ML Engineer and Data Scientist working in healthcare AI and computational neuroscience — explainable AI/ML for healthcare diagnostics and neurodegenerative disease prediction, including early Alzheimer's diagnosis — with 41 curated ML projects, each with its own dedicated report page, a blog with 3 posts, honestly labelled research in progress, work experience, skills, full certification names, a CV section with a downloadable CV PDF, and a free client-side "Ask Zain AI" chatbot that answers only from the site's professional content.

**Design (professorial, 3 Dec 2026):** light warm off-white background `#faf7f2`, ink `#141414`, one accent deep indigo `#4f46e5` used sparingly (links, small-caps labels, rules) — zero gradients, zero keyframe animations. Serif headings *and* body (Georgia / Times New Roman, 17px/1.7). Academic masthead hero (photo left, name + affiliation + bio + flat buttons), static Research-interests strip (no marquee), numbered sections 01–06, single-column academic project list, "At a glance" row with hairline rules. Original code written from scratch; inspired only by the *style* of the MiladiCode Animated-Portfolio template (modern, minimalist, responsive) — no third-party repo code was cloned, downloaded, copied or inspected, and no file was reused from the earlier dark-lime demo.

### Key numbers

| Metric | Value | Source |
|---|---|---|
| Live URL | https://zainmushtaq9.github.io/ | GitHub Pages |
| Projects shown | **41** | `index.html` FIELDS data (17 + 9 + 4 + 4 + 7) |
| Project fields | **5** | Healthcare AI, Data Science & Business ML, Agriculture AI, Cybersecurity ML, GenAI / Chatbots / Apps |
| GitHub repositories (account) | **61** | Hero counter (links to repositories tab) |
| Per-project report pages | **41** | `projects/` — full-paper pages (Abstract, EDA, Methodology, Model Training, Validation & Results, Limitations, References); 20 with verified results tables + SVG charts, 21 prose-only where no notebook report exists |
| Blog posts | **3** | `blog/` — listing page + 3 posts, each with its own cover image and JSON-LD `BlogPosting` |
| Project card images | **54 JPG files** (41 titles; 2 files reused for a 2nd card each) | `assets/img/projects/` on disk — all photorealistic professional photographs since 3 Dec 2026 |
| Project images total size | **5,777,235 bytes (5.5 MB)** — 54 JPGs at 1200×800, quality 75 (was 25,904,646 bytes at 1920×1280; resized 3 Dec 2026) | Counted on disk |
| Site files total (local folder) | **9,244,943 bytes (~8.8 MB)** | `du` of source folder (at this update) |
| CV PDF | **2 pages, A4, 55,642 bytes** | `pdfinfo` on `assets/files/Muhammad_Zain_Mushtaq_CV.pdf` |
| JSON-LD structured-data items | **41** (Person + WebSite + ItemList) | Parsed from `index.html` — 28 per-project repo links, 13 repositories-tab fallback, 0 mismatches vs `GH_MAP` (verified) |
| Sitemap URLs (local file) | **53** | `sitemap.xml` — homepage + `#cv` + CV PDF + 5 field anchors + 41 project pages + blog index + 3 posts |
| Counters on hero | 42 repos · 20 journal reports · Aiclinix multi-disease system · +20% ERP/MRP | `index.html` hero |

---

## 2. File inventory

Every file in the source folder, with the size measured on disk on 3 Dec 2026.

| File | Size | Purpose |
|---|---|---|
| `index.html` | 266,960 bytes (260.7 KB), 2,178 lines | Main page — self-contained (inlined CSS + JS + photo as data URI). The live site. Professorial restyle 3 Dec 2026 (academic masthead hero, numbered sections 01–06, academic project list, flat chatbot, no gradients/animations). Cards link to `projects/<slug>.html`; the modal detail view was removed. Animation restoration 3 Dec 2026 07:52 PKT: hamburger menu (mobile), 4-role typewriter cycle, count-up counters, scroll reveals, footer wave. |
| `README.md` | 6,387 bytes | Short project readme (refreshed with this report) |
| `REPORT.md` | This file — updated 3 Dec 2026, 01:40 PKT | Full report with tables, numbers and chart |
| `SEO-NOTES.md` | 4,242 bytes | SEO work log, Search Console / Bing steps, honest ranking expectations |
| `design-patch.md` | 35,001 bytes | Design-upgrade patch (replacement `<style>` block for `index.html`) — **applied 3 Dec 2026** into the inlined `<style>` and synced to `assets/css/style.css`; kept here as a record |
| `sitemap.xml` | 10,657 bytes | Sitemap: homepage + `#cv` + CV PDF + 5 field anchors + 41 project pages + blog index + 3 posts (53 URLs) |
| `robots.txt` | 76 bytes | Allow all, points to the sitemap |
| `llms.txt` | 3,868 bytes, 92 lines | Plain-text site summary for LLM/AI crawlers, incl. a `## Blog` paragraph listing the 3 posts |
| `projects/` | 41 HTML pages | One dedicated full-paper page per project (Abstract, EDA, Methodology, Model Training, Validation & Results with tables + SVG charts on 20 pages, Limitations, References, tech stack, "View on GitHub →" at the end, "← Back to all projects"); own SEO head + JSON-LD `SoftwareSourceCode` per page. `PAGES.md` maps title → slug → image → GitHub link and notes Table+chart vs Prose-only per page. Generated by `generate_pages_v2.py` (reads `index.html` `<style>` at generation time; `generate_pages.py` v1 / `verify_pages.py` kept as older tooling, v1 extractor now broken). |
| `blog/` | 4 HTML pages | `index.html` (3-post listing) + 3 posts (see Section 5, Blog). Each post has its own cover image and JSON-LD `BlogPosting`. Restyled to the professorial look 3 Dec 2026. |
| `assets/css/style.css` | 20,657 bytes (20.2 KB), 458 lines | Professorial mirror stylesheet (serif body + headings, flat, 0 gradients, 0 animations, 0 shadows, radius 4px) — restyled 3 Dec 2026 to match `index.html` in its own selectors |
| `assets/js/main.js` | 18,971 bytes (18.5 KB), 138 lines | 41-project data array (rewritten to the canonical `index.html` titles), filters, card links to project pages, static role text (typewriter removed), counters render final values, reveal, intro is a no-op. Gallstone card corrected to AUROC 0.76 (3 Dec 2026). `imgSrc` uses the per-project `IMG_MAP` file. Note: `index.html` does not load this file (fully self-contained) — kept in sync so both copies agree. |
| `assets/js/chatbot.js` | 4,142 bytes (4.0 KB), 39 lines | Free client-side "Ask Zain AI" chatbot — QA fixes + full certification names; input placeholder shortened to "Ask about my work…" (was truncated); gallstone answer corrected to AUROC 0.76 (3 Dec 2026) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/profile.jpg` | 32,677 bytes (31.9 KB), 696×696 | Professional headshot (suit + tie, white background) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/blog/notebooks-to-production-cover.jpg` | 449,203 bytes (438.7 KB), 1920×1280 | Photorealistic cover for blog post 3 (developer desk with notebooks + laptop) — post 3 no longer reuses the Aiclinix photo |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects-per-field.svg` | 1,533 bytes | Bar chart for this report (Section 4) |
| `assets/img/projects/MANIFEST.md` | 4,336 bytes | Title → image file mapping for all 41 cards; records the 3 Dec 2026 photorealistic regeneration (54/54) |
| `assets/files/Muhammad_Zain_Mushtaq_CV.pdf` | 55,642 bytes (54.3 KB), 2 pages A4 | Fresh general-purpose CV (new photo, ABIT Mar–Aug 2025), built with WeasyPrint 70.0 — live, downloadable from the site |

### Project card images (`assets/img/projects/` — 54 JPGs, 25,904,646 bytes total, all 1920×1280)

All 54 files were **regenerated on 3 Dec 2026 as photorealistic professional photographs** (DSLR style — natural light, realistic depth of field, real-world scenes, like photos taken with a camera), replacing the previous flat scientific illustrations. 49 files were regenerated first, then the last 5 (crop-recommendation-system, fruit-quality-grading, erp-mrp-automation-assistant, urdu-text-classification, ai-study-assistant-chatbot) after an HTTP 429 rate limit cleared — MANIFEST.md records 54/54 photorealistic. Same filenames, same title → file mapping, all 1920×1280 JPG, no text overlays, no watermarks, no faces. 41 `pNN.jpg` files in `main.js` PROJECTS order (p01 = Aiclinix … p41 = AI Resume Analyzer) plus 13 slug-named files for `index.html` titles with no close `pNN` match. Two files are intentionally reused for a close-topic second card (`p01.jpg` for the Aiclinix Web Application, `p25.jpg` for Drug Review Sentiment Analysis and the Sentiment Analysis Dashboard), so the 41 titles map to **39 distinct files** (26 `pNN.jpg` files + 13 slug-named files). The other 15 `pNN.jpg` files on disk (`p02.jpg`, `p13.jpg`, `p14.jpg`, `p15.jpg`, `p16.jpg`, `p19.jpg`, `p22.jpg`, `p26.jpg`, `p29.jpg`, `p30.jpg`, `p37.jpg`, `p38.jpg`, `p39.jpg`, `p40.jpg`, `p41.jpg`) belong to the `main.js` title list and are used by the `assets/` copy of the site, not by `index.html`. All 41 mapped files were verified to exist on disk (0 missing). Total of the 54 JPGs on disk: **25,904,646 bytes (24.7 MB)**.

| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/ai-study-assistant-chatbot.jpg` | 492,724 bytes (481.2 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/air-quality-prediction.jpg` | 448,777 bytes (438.3 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/crop-recommendation-system.jpg` | 766,691 bytes (748.7 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/customer-segmentation.jpg` | 501,582 bytes (489.8 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/ecommerce-recommendation.jpg` | 461,473 bytes (450.7 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/erp-mrp-automation-assistant.jpg` | 710,759 bytes (694.1 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/fruit-quality-grading.jpg` | 510,428 bytes (498.5 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/hospital-readmission-risk.jpg` | 428,535 bytes (418.5 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/medical-insurance-cost-regression.jpg` | 410,619 bytes (401.0 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/mental-health-text-screening.jpg` | 455,907 bytes (445.2 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p01.jpg` | 460,203 bytes (449.4 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p02.jpg` | 423,408 bytes (413.5 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p03.jpg` | 342,440 bytes (334.4 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p04.jpg` | 426,373 bytes (416.4 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p05.jpg` | 432,220 bytes (422.1 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p06.jpg` | 394,921 bytes (385.7 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p07.jpg` | 374,108 bytes (365.3 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p08.jpg` | 451,631 bytes (441.0 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p09.jpg` | 427,735 bytes (417.7 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p10.jpg` | 582,543 bytes (568.9 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p11.jpg` | 398,475 bytes (389.1 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p12.jpg` | 497,585 bytes (485.9 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p13.jpg` | 417,882 bytes (408.1 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p14.jpg` | 336,328 bytes (328.4 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p15.jpg` | 443,681 bytes (433.3 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p16.jpg` | 367,186 bytes (358.6 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p17.jpg` | 483,765 bytes (472.4 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p18.jpg` | 378,049 bytes (369.2 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p19.jpg` | 362,066 bytes (353.6 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p20.jpg` | 432,068 bytes (421.9 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p21.jpg` | 499,077 bytes (487.4 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p22.jpg` | 407,707 bytes (398.2 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p23.jpg` | 764,742 bytes (746.8 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p24.jpg` | 517,524 bytes (505.4 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p25.jpg` | 405,222 bytes (395.7 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p26.jpg` | 359,714 bytes (351.3 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p27.jpg` | 1,070,228 bytes (1045.1 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p28.jpg` | 558,711 bytes (545.6 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p29.jpg` | 581,251 bytes (567.6 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p30.jpg` | 736,029 bytes (718.8 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p31.jpg` | 598,853 bytes (584.8 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p32.jpg` | 333,287 bytes (325.5 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p33.jpg` | 338,771 bytes (330.8 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p34.jpg` | 526,309 bytes (514.0 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p35.jpg` | 403,663 bytes (394.2 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p36.jpg` | 516,744 bytes (504.6 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p37.jpg` | 418,979 bytes (409.2 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p38.jpg` | 409,556 bytes (400.0 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p39.jpg` | 574,600 bytes (561.1 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p40.jpg` | 440,268 bytes (429.9 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/p41.jpg` | 417,691 bytes (407.9 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/parkinsons-voice-classification.jpg` | 363,039 bytes (354.5 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/stock-trend-classification.jpg` | 473,454 bytes (462.4 KB) | Photorealistic photograph (1920×1280 JPG) |
| `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/urdu-text-classification.jpg` | 569,065 bytes (555.7 KB) | Photorealistic photograph (1920×1280 JPG) |

---

## 3. Projects — all 41

Titles are the `index.html` FIELDS titles — the ones the live site actually renders. Image filenames come from the explicit `IMG_MAP` in `index.html` (verified against files on disk). GitHub links come from `GH_MAP` in `index.html`: **28 projects have a per-project repo link; 13 fall back to the GitHub repositories tab** (those 13 have no matching repo slug in `main.js`). Counts: Healthcare AI 17 + Data Science & Business ML 9 + Agriculture AI 4 + Cybersecurity ML 4 + GenAI / Chatbots / Apps 7 = **41**. ✓

Each project also has a **dedicated report page** under `projects/` — the full title → slug → image → GitHub mapping is in `projects/PAGES.md`. Clicking a card on the homepage opens its page — the old modal detail overlay was removed on 3 Dec 2026.

| # | Project | Field | Image | GitHub |
|---|---|---|---|---|
| 1 | Aiclinix — Multi-Disease Detection | Healthcare AI | `p01.jpg` | [https://github.com/ZainMushtaq9/Aiclinix](https://github.com/ZainMushtaq9/Aiclinix) |
| 2 | Heart Disease Prediction | Healthcare AI | `p06.jpg` | [https://github.com/ZainMushtaq9/heart-disease-prediction](https://github.com/ZainMushtaq9/heart-disease-prediction) |
| 3 | Stroke Risk Prediction | Healthcare AI | `p07.jpg` | [https://github.com/ZainMushtaq9/stroke-prediction](https://github.com/ZainMushtaq9/stroke-prediction) |
| 4 | Liver Disease Classification | Healthcare AI | `p08.jpg` | [https://github.com/ZainMushtaq9/liver-disease-detection](https://github.com/ZainMushtaq9/liver-disease-detection) |
| 5 | Pneumonia Detection from Chest X-rays | Healthcare AI | `p09.jpg` | [https://github.com/ZainMushtaq9/pneumonia-chest-xray](https://github.com/ZainMushtaq9/pneumonia-chest-xray) |
| 6 | Diabetes Prediction | Healthcare AI | `p05.jpg` | [https://github.com/ZainMushtaq9/diabetes-prediction-modernnca](https://github.com/ZainMushtaq9/diabetes-prediction-modernnca) |
| 7 | Gallstone Risk Prediction | Healthcare AI | `p04.jpg` | [https://github.com/ZainMushtaq9/gallstone-prediction](https://github.com/ZainMushtaq9/gallstone-prediction) |
| 8 | Brain-Age Estimation (ADNI) | Healthcare AI | `p10.jpg` | [https://github.com/ZainMushtaq9/adni-brain-age](https://github.com/ZainMushtaq9/adni-brain-age) |
| 9 | Brain Tumour Segmentation | Healthcare AI | `p03.jpg` | [https://github.com/ZainMushtaq9/brain-tumor-pytorch](https://github.com/ZainMushtaq9/brain-tumor-pytorch) |
| 10 | COVID-19 Chest Imaging Classifier | Healthcare AI | `p17.jpg` | [https://github.com/ZainMushtaq9/covid-xray-detection](https://github.com/ZainMushtaq9/covid-xray-detection) |
| 11 | Breast Cancer Classification | Healthcare AI | `p11.jpg` | [https://github.com/ZainMushtaq9/breast-cancer-classification](https://github.com/ZainMushtaq9/breast-cancer-classification) |
| 12 | Chronic Kidney Disease Prediction | Healthcare AI | `p12.jpg` | [https://github.com/ZainMushtaq9/kidney-disease-prediction](https://github.com/ZainMushtaq9/kidney-disease-prediction) |
| 13 | Parkinson's Voice Classification | Healthcare AI | `parkinsons-voice-classification.jpg` | [https://github.com/ZainMushtaq9?tab=repositories](https://github.com/ZainMushtaq9?tab=repositories) |
| 14 | Medical Insurance Cost Regression | Healthcare AI | `medical-insurance-cost-regression.jpg` | [https://github.com/ZainMushtaq9?tab=repositories](https://github.com/ZainMushtaq9?tab=repositories) |
| 15 | Hospital Readmission Risk | Healthcare AI | `hospital-readmission-risk.jpg` | [https://github.com/ZainMushtaq9?tab=repositories](https://github.com/ZainMushtaq9?tab=repositories) |
| 16 | Mental-Health Text Screening | Healthcare AI | `mental-health-text-screening.jpg` | [https://github.com/ZainMushtaq9?tab=repositories](https://github.com/ZainMushtaq9?tab=repositories) |
| 17 | Drug Review Sentiment Analysis | Healthcare AI | `p25.jpg` | [https://github.com/ZainMushtaq9/sentiment-analysis](https://github.com/ZainMushtaq9/sentiment-analysis) |
| 18 | Customer Churn Prediction | Data Science & Business ML | `p18.jpg` | [https://github.com/ZainMushtaq9/customer-churn-97-7](https://github.com/ZainMushtaq9/customer-churn-97-7) |
| 19 | Sales Forecasting | Data Science & Business ML | `p24.jpg` | [https://github.com/ZainMushtaq9/sales-forecasting](https://github.com/ZainMushtaq9/sales-forecasting) |
| 20 | Credit Risk Scoring | Data Science & Business ML | `p20.jpg` | [https://github.com/ZainMushtaq9/loan-default-prediction](https://github.com/ZainMushtaq9/loan-default-prediction) |
| 21 | House Price Regression | Data Science & Business ML | `p23.jpg` | [https://github.com/ZainMushtaq9/house-price-prediction](https://github.com/ZainMushtaq9/house-price-prediction) |
| 22 | E-commerce Recommendation | Data Science & Business ML | `ecommerce-recommendation.jpg` | [https://github.com/ZainMushtaq9?tab=repositories](https://github.com/ZainMushtaq9?tab=repositories) |
| 23 | Stock Trend Classification | Data Science & Business ML | `stock-trend-classification.jpg` | [https://github.com/ZainMushtaq9?tab=repositories](https://github.com/ZainMushtaq9?tab=repositories) |
| 24 | Customer Segmentation | Data Science & Business ML | `customer-segmentation.jpg` | [https://github.com/ZainMushtaq9?tab=repositories](https://github.com/ZainMushtaq9?tab=repositories) |
| 25 | Air Quality Prediction | Data Science & Business ML | `air-quality-prediction.jpg` | [https://github.com/ZainMushtaq9?tab=repositories](https://github.com/ZainMushtaq9?tab=repositories) |
| 26 | HR Attrition Analysis | Data Science & Business ML | `p21.jpg` | [https://github.com/ZainMushtaq9/employee-attrition](https://github.com/ZainMushtaq9/employee-attrition) |
| 27 | Plant Leaf Disease Classification | Agriculture AI | `p28.jpg` | [https://github.com/ZainMushtaq9/plant-disease-detection](https://github.com/ZainMushtaq9/plant-disease-detection) |
| 28 | Crop Yield Prediction | Agriculture AI | `p27.jpg` | [https://github.com/ZainMushtaq9/crop-yield-prediction](https://github.com/ZainMushtaq9/crop-yield-prediction) |
| 29 | Crop Recommendation System | Agriculture AI | `crop-recommendation-system.jpg` | [https://github.com/ZainMushtaq9?tab=repositories](https://github.com/ZainMushtaq9?tab=repositories) |
| 30 | Fruit Quality Grading | Agriculture AI | `fruit-quality-grading.jpg` | [https://github.com/ZainMushtaq9?tab=repositories](https://github.com/ZainMushtaq9?tab=repositories) |
| 31 | Network Intrusion Detection | Cybersecurity ML | `p34.jpg` | [https://github.com/ZainMushtaq9/network-intrusion-detection](https://github.com/ZainMushtaq9/network-intrusion-detection) |
| 32 | DDoS Attack Detection | Cybersecurity ML | `p31.jpg` | [https://github.com/ZainMushtaq9/ddos-detection](https://github.com/ZainMushtaq9/ddos-detection) |
| 33 | SQL Injection Detection | Cybersecurity ML | `p32.jpg` | [https://github.com/ZainMushtaq9/sql-injection-detection](https://github.com/ZainMushtaq9/sql-injection-detection) |
| 34 | Phishing URL Classification | Cybersecurity ML | `p33.jpg` | [https://github.com/ZainMushtaq9/phishing-url-detection](https://github.com/ZainMushtaq9/phishing-url-detection) |
| 35 | SQL Query Agent | GenAI / Chatbots / Apps | `p35.jpg` | [https://github.com/ZainMushtaq9/sql-query-agent](https://github.com/ZainMushtaq9/sql-query-agent) |
| 36 | University Helpdesk Bot | GenAI / Chatbots / Apps | `p36.jpg` | [https://github.com/ZainMushtaq9/university-helpdesk-bot](https://github.com/ZainMushtaq9/university-helpdesk-bot) |
| 37 | ERP/MRP Automation Assistant | GenAI / Chatbots / Apps | `erp-mrp-automation-assistant.jpg` | [https://github.com/ZainMushtaq9?tab=repositories](https://github.com/ZainMushtaq9?tab=repositories) |
| 38 | Aiclinix Web Application | GenAI / Chatbots / Apps | `p01.jpg` | [https://github.com/ZainMushtaq9/Aiclinix](https://github.com/ZainMushtaq9/Aiclinix) |
| 39 | Sentiment Analysis Dashboard | GenAI / Chatbots / Apps | `p25.jpg` | [https://github.com/ZainMushtaq9/sentiment-analysis](https://github.com/ZainMushtaq9/sentiment-analysis) |
| 40 | Urdu Text Classification | GenAI / Chatbots / Apps | `urdu-text-classification.jpg` | [https://github.com/ZainMushtaq9?tab=repositories](https://github.com/ZainMushtaq9?tab=repositories) |
| 41 | AI Study Assistant Chatbot | GenAI / Chatbots / Apps | `ai-study-assistant-chatbot.jpg` | [https://github.com/ZainMushtaq9?tab=repositories](https://github.com/ZainMushtaq9?tab=repositories) |

### Field totals (verified)

| Field | Projects | Share of 41 |
|---|---|---|
| Healthcare AI | 17 | 41.5% |
| Data Science & Business ML | 9 | 22.0% |
| Agriculture AI | 4 | 9.8% |
| Cybersecurity ML | 4 | 9.8% |
| GenAI / Chatbots / Apps | 7 | 17.1% |
| **Total** | **41** | **100%** |

---

## 4. Projects per field — chart

![Projects per field — Healthcare AI 17, Data Science & Business ML 9, Agriculture AI 4, Cybersecurity ML 4, GenAI / Chatbots / Apps 7](https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects-per-field.svg)

*Bar lengths are proportional to project count (17 = full width). Healthcare AI is the largest field at 41.5% of all projects; the two smallest fields (Agriculture AI and Cybersecurity ML) are 4 projects each.*

---

## 5. Features

| Feature | Status | Detail |
|---|---|---|
| Intro photo-zoom animation | ✅ Live | Professional photo first appears large at top/centre, then zooms out over ~1.8 s and settles as the small circular logo in the top-left nav. 2.2 s safety timeout; skipped under `prefers-reduced-motion`. |
| 5 separate field sections | ✅ Live | Healthcare AI (17), Data Science & Business ML (9), Agriculture AI (4), Cybersecurity ML (4), GenAI / Chatbots / Apps (7), each with section number 01–05, field description and count pill. |
| 6 category filter buttons | ✅ Live | Static `<div class="project-cats">` in the body above `#projectFields`: All Projects + 5 fields. Clicking filters to that section and smooth-scrolls to it; "All" restores all 5. |
| Project card images + animation | ✅ Live | Every card shows a **photorealistic professional photograph** (1920×1280 JPG, DSLR style), not initials/monograms and no longer flat illustrations (regenerated 3 Dec 2026, 54/54). Ken Burns animation (`@keyframes kenburns`, 14 s, alternate direction on alternate cards, pauses on hover, disabled under `prefers-reduced-motion`). All images carry descriptive alt text (verified: 45 rendered images, 0 without alt). |
| Per-project report pages | ✅ Live | Each of the 41 projects has its **own page** under `projects/<slug>.html` — hero photo with alt text, field, title, tags, full report (Overview + Exploratory Data Analysis (EDA) + Model Training + Validation, 2–3 sentences per section, verified: 41 `DETAILS` entries, 123 sections, all within 2–4 sentences, nothing invented), tech stack, and **"View on GitHub →"** as the last element (per-project repo for 28 projects, repositories tab for 13) + "← Back to all projects". Own SEO head (title, description, canonical, Open Graph) + JSON-LD `SoftwareSourceCode` per page. Cards on the homepage are links to these pages; the old modal detail overlay, `openDetail`/`closeDetail` and the `#projectDetail` div were removed. |
| Click a card → new page | ✅ Live | Whole card body is one link (`<a class="card-link" href="projects/<slug>.html">`); the GitHub link is a sibling, not nested (nested `<a>` is invalid HTML). 41 `SLUG` entries, 0 missing pages (verified). |
| Blog | ✅ Live | `blog/` — listing page + 3 posts (see table below), each with its own photorealistic cover image, SEO head and JSON-LD `BlogPosting`; "Blog" link in the main nav (after Research). Post 3's cover is `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/blog/notebooks-to-production-cover.jpg` (its own photo — it no longer reuses the Aiclinix image). |
| Ask Zain AI chatbot | ✅ Live | Free, client-side, answers only from the site's professional content; refuses personal questions. Answers "What is Aiclinix?" and contact questions correctly (verified in headless tests and in the final live QA). Input placeholder shortened to "Ask about my work…" (the longer text was truncated in the field). |
| Animated counters | ✅ Live | 42 GitHub repositories · 20 journal reports · Aiclinix multi-disease system · +20% ERP/MRP efficiency gain. Known minor: at exactly 1000 px viewport height the counters sit 77 px below the fold (fully visible at 1080 px+). |
| Typewriter role line | ✅ Live | Rotates whole phrases with a fade (ML Engineer → Data Scientist → Healthcare AI Researcher → Python & Flask Developer). Fixed 3 Dec 2026: the old char-by-char typing was frequently caught mid-word ("Data Scient"). |
| CV section + downloadable CV PDF | ✅ Live | Section 04 (`id="cv"`) with keyword-rich CV summary. Hero "Download CV" button + Contact-grid CV item link to `assets/files/Muhammad_Zain_Mushtaq_CV.pdf` (fresh 2-page CV: new photo, ABIT Mar–Aug 2025). Live-verified 3 Dec 2026: the PDF viewer opens showing "1 / 2" pages. |
| Full certification names | ✅ Live | Gemini Certified Educator — Google for Education (Oct 2025); Soft Skills — Overseas Employment Corporation (OEC) & International Centre for Migration Policy Development (ICMPD) (Oct 2025); Advanced Python Programming — National Vocational and Technical Training Commission (NAVTTC) (Sep 2024); PCAP — Certified Associate in Python Programming (Cisco) (Jul 2024). On the site and in the chatbot's answer. |
| Responsive design | ✅ Live (desktop verified live; mobile/tablet verified headless) | Desktop 2-column hero and multi-column grids; tablet breakpoints at 1024/900 px; mobile single-column, 44 px touch targets. QA fix round (3 Dec 2026): hero photo capped at 200 px at ≤480 px, "Ask Zain AI" button 44 px on phones and no longer overlapping hero text, filter chips wrap (4 rows at 390 px, 2 rows at 820 px, 1 row at 1440 px), sticky header fixed (`overflow-x: clip` — `hidden` was breaking sticky in Chrome), skills grids `align-items: start` (no more ~350 px empty space). **Verified headless at exact 390×844, 820×1180, 1440×1000: zero horizontal overflow at all three.** The live browser's window is fixed at 1919 px and cannot be resized, so mobile/tablet widths could **not** be re-tested live — see Section 8. |
| Light/dark | ✅ Live | Light off-white default with dark research band and indigo contact band as contrast. |

### Blog posts (all dated 3 December 2026, author Muhammad Zain Mushtaq)

| Post | Words* | Cover image |
|---|---|---|
| Aiclinix: Building a Multi-Disease Detection System with Python and Flask | 455 | Aiclinix project photo (`p01.jpg`) |
| Healthcare AI in Pakistan: What I Learned Building 17 Medical ML Projects | 475 | Brain-age project photo (`p10.jpg`) |
| From Notebooks to Production: What I Learned Shipping Real-World ML Projects | 451 | Own cover: `https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/blog/notebooks-to-production-cover.jpg` |

\* Words counted in the `<article>` paragraphs on 3 Dec 2026. All three posts use verified facts only; in-progress work (e.g. the ADNI brain-age study) is labelled as such; no results are invented.

---

## 6. SEO / GSO / AEO / LLM indexing

| Item | Status | Detail |
|---|---|---|
| `<title>` | ✅ Live | "Muhammad Zain Mushtaq — AI/ML Engineer & Data Scientist" |
| Meta description | ✅ Live | AI/ML engineer, data scientist, healthcare AI, Aiclinix, Multan Pakistan |
| Keywords / author / robots | ✅ Live | Keywords incl. name, Aiclinix, Healthcare AI; `robots: index, follow, max-image-preview:large` |
| Canonical | ✅ Live | `https://zainmushtaq9.github.io/` |
| Open Graph | ✅ Live | og:title, og:description, og:type website, og:url, og:image = profile photo |
| Twitter card | ✅ Live | `summary_large_image` |
| Geo tags | ✅ Live | Multan, Punjab, Pakistan — 30.1575, 71.5249 |
| JSON-LD `@graph` | ✅ Live | **Person** (jobTitle, email, alumniOf Bahauddin Zakariya University, address Multan, sameAs GitHub / LinkedIn / Google Scholar, knowsAbout ML / Deep Learning / Healthcare AI / NLP / Computer Vision / Data Science / Explainable AI / Flask / Python) + **WebSite** + **ItemList of 41 projects** (28 with per-project repo links, 13 pointing to the repositories tab — matches `GH_MAP` exactly, **0 mismatches**, verified 3 Dec 2026 by parsing the live `index.html`). Each project page also carries its own JSON-LD `SoftwareSourceCode` (`url` + `codeRepository`); each blog post carries JSON-LD `BlogPosting`. |
| `sitemap.xml` | ✅ Live (53 URLs) | Homepage (1.0, weekly) + `#cv` (0.9) + CV PDF (0.9) + 5 field anchors `#field-health`, `#field-data`, `#field-agri`, `#field-cyber`, `#field-genai` (0.8, monthly) + 41 project pages (0.7, monthly) + blog index (0.8) + 3 blog posts (0.7). Lastmod 2026-12-03. XML parses cleanly; all 45 new URLs present. |
| `robots.txt` | ✅ Live | Allow all; `Sitemap: https://zainmushtaq9.github.io/sitemap.xml` |
| `llms.txt` | ✅ Live | 92-line plain-text summary for LLM/AI crawlers: who he is, CV, all 41 projects by field, contact links, plus a `## Blog` paragraph listing the 3 posts. |
| Google Search Console | ⏳ User action needed | Add property `zainmushtaq9.github.io`, verify via the HTML-file method, submit `sitemap.xml`, then "Request indexing" for the homepage. Cannot be done from here. |
| Bing Webmaster Tools | ⏳ User action needed | Same steps as Search Console. Bing also feeds ChatGPT/Copilot search. |
| Backlink profiles | ⏳ Partly done | GitHub, LinkedIn, Google Scholar already exist. Still to create (priority order): ORCID → Kaggle → Hugging Face → ResearchGate → Medium/Dev.to posts linking back. See `SEO-NOTES.md`. |

### SEO inconsistency found and fixed (verified 3 Dec 2026)

An earlier draft of this report noted that `GH_MAP` in `index.html` gave per-project GitHub links for **28** titles while the JSON-LD `ItemList` gave them for only **26** ("Drug Review Sentiment Analysis" and "Credit Risk Scoring"). The QA fix round aligned the structured data: the live `index.html` now has **28 per-project links in both `GH_MAP` and the JSON-LD `ItemList`** (13 titles point to the repositories tab in both), **0 mismatches** — verified by parsing the JSON-LD and comparing every `codeRepository`/`url` against `GH_MAP`.

---

## 7. Deploy history

Commits and times below are as reported by the browser deploy tasks (not independently re-verified from the GitHub API in this report).

| When (PKT) | What | Commits / notes |
|---|---|---|
| 2 Dec 2026, 23:39 | **v2 deploy** — 100% fresh light/indigo design | Live-verified: light off-white + indigo, centred serif hero, intro photo animation, 41 projects. Repo: `ZainMushtaq9.github.io` only. |
| 3 Dec 2026, 00:09 | **Images + detail-view deploy** — 5 field sections, 6 filter buttons, 54 project images, click-to-open detail reports | `c8823f5` (index.html), `a15d8e8` (style.css), `94ce204` (main.js), `a6b3ad1` (p01–p20), `a4a9bbb` (p21–p41 + 13 slug images). Pages: last deployed 3 Dec 2026, 00:08 PKT. Live-verified: all 41 cards with real images, Aiclinix report opened with EDA / Training / Validation and GitHub button at the end, chatbot answered correctly. |
| 3 Dec 2026, 00:13 | **SEO deploy** — meta, JSON-LD, sitemap, robots, llms.txt | `95d4057` — one commit, 4 files (+775/−2). Live-verified: sitemap.xml, robots.txt and llms.txt all load; homepage renders with the new SEO title. (First sitemap load briefly 404'd, then loaded after Pages propagation — transient, not a missing file.) |
| 3 Dec 2026, 00:48–01:16 | **QA fix round + project pages + blog deploy** — mobile hero/photo fixes, sticky header, filter wrap, expanded reports, alt text, JSON-LD alignment, CV section + CV PDF + full cert names, design polish, 41 per-project pages, blog | `1cfca4e` (index.html, README, REPORT, sitemap, llms.txt), `831a2c7` (style.css), `728e03c` (main.js, chatbot.js), `a7a13e8` (CV PDF), `bcdbb1f` (projects-per-field.svg — first attempt stalled on GitHub's "Processing your files…" page; retry landed after ~2 min), `1ca0994` / `d96061d` / `371cb8b` / `41e909a` (41 project pages in 4 batches + PAGES.md), `9ce4985` (blog index + 3 posts). 2 files failed in the first attempt (grant-ID errors) and were retried: `ff1da44` (mental-health-text-screening + sentiment-analysis-dashboard pages). Live-verified: homepage, Aiclinix project page, blog listing all load; blog briefly 404'd for a few minutes during Pages propagation, then loaded. |
| 3 Dec 2026, 01:16–01:27 | **Photorealistic images deploy** — all 54 project images replaced with professional photographs | `7ffa0b3` (p01–p14), `3882ecb` (p15–p27), `8fc9c01` (p29–p41), `e603be1` (12 slug-named JPGs), `fdc80ac` (retry: p28 + stock-trend-classification — both failed first on grant-ID errors). Live-verified: homepage cards show photographs (Aiclinix lab tablet, ECG monitor, doctor viewing brain MRI); both retried images confirmed live at their URLs. Note: right after each push the Pages/CDN cache briefly served the old illustration for a few minutes — a hard refresh clears it. |
| 3 Dec 2026, 01:32–01:39 | **Small fix deploy** — blog post 3 gets its own cover image; chatbot placeholder shortened | `1824d96` (cover image), `c711a44` (blog post HTML), `b4871c0` (index.html — current HEAD). Three commits instead of one because GitHub's web upload flow commits each folder upload separately. Live-verified: post 3's hero is the developer-desk photo, not the Aiclinix lab photo. Repo total: **54 commits** on `main`. |

---

## 8. Verification & testing

### Passed (verified)

| Check | Result | How verified |
|---|---|---|
| `node --check` on `assets/js/main.js` | ✅ Pass | Run 3 Dec 2026 while writing this report; re-run after the rewrite — passes |
| `node --check` on `assets/js/chatbot.js` | ✅ Pass | Run 3 Dec 2026 while writing this report |
| HTML parse of `index.html` | ✅ Pass | `html.parser`: zero unclosed tags, zero mismatches (run 3 Dec 2026; re-checked after the card-link rewrite) |
| Project counts | ✅ Pass | FIELDS 17+9+4+4+7 = 41; `main.js` PROJECTS = 41 entries; JSON-LD ItemList = 41 items; `IMG_MAP` = 41 entries; `SLUG` = 41 entries; 41 project pages on disk |
| Image files on disk | ✅ Pass | All 41 `IMG_MAP` files exist; 54 JPGs counted on disk; all 1920×1280 JPEG (magic bytes `ffd8ff`); total 25,904,646 bytes |
| Per-project pages | ✅ Pass | `verify_pages.py`: 46 pages parse with zero unclosed tags; all 41 `SLUG`-map and `main.js` card links resolve to existing files; all 41 GitHub buttons + JSON-LD `codeRepository` values match `GH_MAP`/fallback; every `<img>` on generated pages has a non-empty descriptive alt |
| Detail reports (content) | ✅ Pass | `DETAILS`: 41 entries (`eda` / `train` / `val`), 123 sections, 2–3 sentences each — all within the 2–4 sentence rule; only allowed numbers: Aiclinix performance not independently verified, gallstone AUROC 0.76 / accuracy 83.38% at the sensitivity ≥ 0.40 threshold (corrected 3 Dec 2026 — 0.91 was the majority-baseline accuracy, not AUROC) |
| Filter buttons | ✅ Pass | Headless test: "agri" shows only `field-agri`; "All" restores all 5 sections; 6 chips present; chips wrap (4 rows at 390 px, 2 rows at 820 px, 1 row at 1440 px) |
| Chatbot | ✅ Pass | "What is Aiclinix?" answered correctly; "How can I contact him?" lists email/GitHub/LinkedIn/Scholar/WhatsApp/WeChat; personal question ("home address?") correctly refused; final live QA re-verified Aiclinix + education answers against the CV |
| Mobile overflow (headless, exact widths) | ✅ Pass | Zero horizontal overflow at **390×844, 820×1180, 1440×1000**; hero photo 200 px at 390 px; fab does not overlap the hero name at any width; header sticky (top 0 after scroll); chatbot opens cleanly at 390 px |
| Alt text | ✅ Pass | 45 rendered images, **0 without alt** (fix-round headless check); 5 static `<img>` in `index.html` source all carry alt; detail-view image alt = title + field |
| JSON-LD / GH_MAP alignment | ✅ Pass | 28 per-project links in both; 0 mismatches (verified by parsing the JSON-LD and comparing every entry) |
| CV PDF | ✅ Pass | `pdfinfo`: 2 pages, A4, 55,642 bytes; text check: zero occurrences of "Current", DOB, gender, home address, volunteer section, scholarships/funding, MOI, IELTS, or professor-specific "Proposed Research Direction"; photo is the new headshot; live-verified: PDF viewer opens "1 / 2" |
| Sitemap / robots / llms.txt live | ✅ Pass | Live browser check 3 Dec 00:12 PKT: all three load with correct contents; sitemap re-verified after the 53-URL update |
| `sitemap.xml` well-formed | ✅ Pass | XML parse OK; **53** `<url>` entries in the local file |
| Blog pages | ✅ Pass | `blog/index.html` lists all 3 posts; each post page parses, carries JSON-LD `BlogPosting`, and has its own cover image (post 3 verified live: developer-desk photo, correct alt text) |
| Final live QA (desktop 1919×998, 3 Dec 2026, 01:27–01:31 PKT) | ✅ Pass (12 areas) | Homepage loads (hero, counters, no overlap, no overflow); sticky header incl. Blog link; all 6 filters work (41 = 17+9+4+4+7); 3 cards clicked → own project pages with full reports, no 404s; "← Back to all projects" returns home (tested twice); blog lists 3 posts, one post opened fully; CV PDF opens (2 pages); chatbot answers correct; both previously missing pages load; Stock Trend card shows a photograph; alt text present everywhere checked; **0 broken images** |

### The two "illustration" flags — investigated and cleared

The final live QA flagged two card images as flat illustrations, not photographs: **Plant Leaf Disease Classification** (`p28.jpg`) and **Mental-Health Text Screening** (`mental-health-text-screening.jpg`). Both were checked by downloading the live files and comparing MD5 hashes against the local photorealistic files: **byte-for-byte identical** (`p28.jpg` cfe26d87164e9726611cce1259599aae; `mental-health-text-screening.jpg` daf5812b571b5c914772dbb5e79fa6be — both 1920×1280 JPEG). The QA browser had been served the **old illustrations from the GitHub Pages CDN cache** under the same URLs, minutes after the image push. The live files are the new photographs; a hard refresh clears any stale cached copy.

### Open (not yet done)

| Item | Status | Detail |
|---|---|---|
| Live mobile / tablet browser test | ⚠️ Not possible in the live browser | The cloud browser's window is fixed at 1919 px and cannot be resized (zoom and window-drag attempts failed). Mobile/tablet behaviour is verified **headless at exact 390/820/1440 px** (zero overflow, see above) — but that is not a live-browser pass. The owner should check the site on his own phone and report anything that looks wrong. |
| Design upgrade | ✅ Done | `design-patch.md` applied 3 Dec 2026 into `index.html` and synced to `assets/css/style.css` (gradient buttons, counters card, gradient ticker, pill section numbers, card hover lift, sticky-bar fade mask, focus outlines, mobile polish). |
| CV section + CV PDF + full cert names | ✅ Live | Deployed 3 Dec 2026 (commits `1cfca4e`, `a7a13e8`); live-verified. |
| JSON-LD / GH_MAP alignment | ✅ Fixed + verified | 0 mismatches (see Section 6). |
| Known minors (open) | ⏳ Open | (1) After a filter click, card images show gradient placeholders for ~5–6 s while the ~25 MB of photographs load. (2) On navigation to `#projects` and on fresh homepage loads, the viewport briefly shows a blank cream page (only the avatar) until the scroll-reveal animations run. (3) At exactly 1000 px viewport height the counters sit 77 px below the fold (fully visible at 1080 px+); fixing it would need the hero photo below ~200 px, a design change not made unilaterally. (4) Console errors could not be checked in the live browser (no DevTools access) — no page errors were visible and no images failed to load. |
| Daily SEO check | ✅ Scheduled, running | Cron `portfolio-daily-seo-check`, daily ~10:52 PKT: checks indexing, keyword positions for 7 target keywords, compares with the previous day, reports in Roman Urdu, prepares on-page fixes (no auto-deploy). Log: `workspace/goals/personal-portfolio-website-seo-ranking/hidden_files/seo-daily-log.md`. First run: 3 Dec 2026, 10:52:40 PKT. |
| Day-0 SEO baseline (3 Dec 2026, ~00:11 PKT) | 📊 Recorded | Site **not yet ranking** for its own name: "Muhammad Zain Mushtaq" top results are other people with the same name (a Karachi doctor, merit lists); "Muhammad Zain Mushtaq CV AI ML engineer" top results are a different Muhammad Zain (m-zain.com, Estonia) and others; "Aiclinix" top results are a different "AIclinix" Rails app and the aicliniq PyPI package. The site is 1 day old and not yet indexed — this is expected, not a failure. Realistic goal: rank for his exact name within weeks; generic terms ("AI ML engineer") are a months–years goal. |

---

## 9. Pending / next steps

1. **Owner check on a real phone** — the live browser cannot be resized, so mobile/tablet is verified headless only. The owner should open https://zainmushtaq9.github.io/ on his own phone, check the hero photo size, the "Ask Zain AI" button, filter wrapping and the chatbot dialog, and report anything that looks wrong.
2. **User actions (cannot be done from here):** Google Search Console (add property `zainmushtaq9.github.io`, HTML-file verification, submit `sitemap.xml`, request indexing) and Bing Webmaster Tools (same). Then the daily cron can measure real indexing.
3. **Create the ranking profiles** in priority order: ORCID → Kaggle → Hugging Face → ResearchGate → Medium/Dev.to posts (one short post per major project, each linking back to the portfolio).
4. **Keep the daily SEO check running** — keyword positions, indexing status, CSS/look improvements, and honest reporting (positions measured, never promised).
5. **Known minors to consider later:** gradient placeholders for ~5–6 s after a filter click (image weight ~25 MB); brief blank cream page until reveal animations run; counters 77 px below the fold at exactly 1000 px viewport height (needs a hero-photo design decision).
6. **Deploy this updated REPORT.md + README.md** to the repo in the next batch (they are currently local-only; the live repo still has the first version of REPORT.md).

---

*Report first generated 3 Dec 2026, updated 3 Dec 2026, 01:40 PKT to the final live state, from the files in `~/workspace/your_files/miladicode-style-portfolio-v2/`. Counts were computed from `index.html`, `assets/js/main.js`, `assets/img/projects/MANIFEST.md`, `projects/PAGES.md`, `sitemap.xml`, `llms.txt` and the files on disk (re-counted at update time). Deploy history and live-QA results are as reported by the browser deploy/QA tasks; the two "illustration" flags were cleared by MD5 comparison of the live files against local files. Nothing is estimated and nothing is invented.*

## Blog posts from repo reports (3 Dec 2026)

30 complete blog posts (blog/<slug>.html), one per mapped project, written from its GitHub repo REPORT.md + README.md (verbatim numbers, README graphs copied to blog/<slug>/figures/, lazy-loaded). Project pages untouched; no post links to any REPORT.md / README.md file. 208 images, 26.51 MB. Builder: build_blog_posts.py; manifest: blog_posts_manifest.json. Blog index, sitemap.xml and llms.txt list all 30 posts.

## Blog posts from repo reports (3 Dec 2026)

30 complete blog posts (blog/<slug>.html), one per mapped project, written from its GitHub repo REPORT.md + README.md (verbatim numbers, README graphs copied to blog/<slug>/figures/, lazy-loaded). Project pages untouched; no post links to any REPORT.md / README.md file. 208 images, 26.51 MB. Builder: build_blog_posts.py; manifest: blog_posts_manifest.json. Blog index, sitemap.xml and llms.txt list all 30 posts.

## Blog posts from repo reports (3 Dec 2026)

30 complete blog posts (blog/<slug>.html), one per mapped project, written from its GitHub repo REPORT.md + README.md (verbatim numbers, README graphs copied to blog/<slug>/figures/, lazy-loaded). Project pages untouched; no post links to any REPORT.md / README.md file. 208 images, 26.51 MB. Builder: build_blog_posts.py; manifest: blog_posts_manifest.json. Blog index, sitemap.xml and llms.txt list all 30 posts.

## Blog posts from repo reports (3 Dec 2026)

30 complete blog posts (blog/<slug>.html), one per mapped project, written from its GitHub repo REPORT.md + README.md (verbatim numbers, README graphs copied to blog/<slug>/figures/, lazy-loaded). Project pages untouched; no post links to any REPORT.md / README.md file. 208 images, 26.51 MB. Builder: build_blog_posts.py; manifest: blog_posts_manifest.json. Blog index, sitemap.xml and llms.txt list all 30 posts.

## Blog posts from repo reports (3 Dec 2026)

30 complete blog posts (blog/<slug>.html), one per mapped project, written from its GitHub repo REPORT.md + README.md (verbatim numbers, README graphs copied to blog/<slug>/figures/, lazy-loaded). Project pages untouched; no post links to any REPORT.md / README.md file. 208 images, 26.51 MB. Builder: build_blog_posts.py; manifest: blog_posts_manifest.json. Blog index, sitemap.xml and llms.txt list all 30 posts.


## One-image rule (17 Dec 2026)

The profile website hosts one image only: `assets/img/muhammad-zain-mushtaq-data-scientist-multan-zainmushtaq9-official-portrait.jpg`. All other website images are deployed from `ZainMushtaq9/ZainMushtaq9` under `assets/website-images/` and referenced by raw GitHub URLs.
