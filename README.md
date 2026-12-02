# Muhammad Zain Mushtaq — ML Engineer & Data Scientist Portfolio

Original animated portfolio website, written from scratch in HTML, CSS and JavaScript.

**Style inspiration:** the MiladiCode Animated-Portfolio *style* — modern, minimalist, responsive, with a sleek navbar and header, a gallery for work, smooth animations and hover effects, flexbox/grid layout and media queries. This is **original code, not a copy** of that repo: no third-party repository was cloned, downloaded, copied or inspected to build this site. All HTML, CSS and JavaScript here was written for this portfolio.

## What is in this folder

| File | What it is |
|---|---|
| `index.html` | Self-contained main page — open it in a browser to view the demo |
| `assets/css/style.css` | Editable source CSS — dark lime style, all animations incl. intro |
| `assets/js/main.js` | Editable source JS — typewriter, neural-network canvas, globe, counters, reveal, 3D tilt, 41-project data array |
| `assets/js/chatbot.js` | Editable source JS — free client-side "Ask Zain AI" chatbot |
| `assets/img/profile.jpg` | Professional headshot (suit + tie, white background) |
| `README.md` | This file |

**Sync note:** `index.html` is self-contained/inlined, so its internal code differs in detail from `assets/` (for example its canvas id is not `nnCanvas`), while `assets/css/style.css` and `assets/js/main.js` / `chatbot.js` are the hand-written editable source. Edit both copies, or re-export after editing the source.

## Features

- **Intro animation:** the professional photo first appears large at the top/centre, then smoothly zooms out / shrinks over ~1.8s and settles as the small circular logo in the top-left nav. A 2.2s safety timeout always removes the intro, and under `prefers-reduced-motion` it is skipped (photo shows directly at final logo size). Mobile-safe.
- Dark near-black background, white headings, grey secondary text, one lime accent `#c8f542`, golden glow only in the hero top, large bold tight sans-serif headings, first name solid white, surname hollow/outlined, pill buttons/tags.
- Numbered project gallery: 41 curated projects in field sections — Healthcare AI 17, Data Science & Business ML 9, Agriculture AI 4, Cybersecurity ML 4, GenAI/Chatbots/Apps 7 — each with a concise EDA / training / validation summary and GitHub link, plus "View all 61 repos" → https://github.com/ZainMushtaq9?tab=repositories
- Live neural-network particle canvas, rotating dotted globe with a Multan marker, typewriter roles, animated counters (61 repos, 3.51 CGPA, 99% Aiclinix, +20% ERP/MRP), Aiclinix pipeline lighting step-by-step + animated ECG line, AI-topics ticker, scroll-reveal, animated language bars. No video files. Animations pause off-screen and respect `prefers-reduced-motion`.
- Research in progress (honestly labelled, never as published): zero-trust manuscript completed Nov 2026, gallstone draft under supervisor review (test accuracy 0.86, AUROC 0.91), ADNI brain-age in progress, diabetes ModernNCA design-stage.
- Experience Sep 2023–present, Skills, Contact ("Tell me what you need") with verified contacts only: email zainmushtaq5439@gmail.com, GitHub, LinkedIn, Google Scholar, WhatsApp +92 306 9750936, WeChat Zainmushtaq5439.
- Free client-side "Ask Zain AI" chatbot: answers only from the site's professional content and refuses personal questions.
- Dark default with a light theme toggle. Fully responsive: desktop 2-column hero, tablet breakpoints 1024px / 900px, mobile single-column, 44px touch targets, no horizontal overflow.

## How to edit

- **Text / projects:** edit the project data array in `assets/js/main.js` and the matching content in `index.html`.
- **Photo:** replace `assets/img/profile.jpg` (keep the same filename).
- **Colours:** change `--accent` (`#c8f542`) in `assets/css/style.css`.
- **Contact details:** search for `zainmushtaq5439@gmail.com` / `Zainmushtaq5439` in `index.html` and `assets/js/chatbot.js`.

## Deploy to GitHub Pages (free)

1. Create a repository named `ZainMushtaq9.github.io` on GitHub (or use an existing Pages repo).
2. Upload the contents of this folder to the repo root (`index.html` at root, `assets/` alongside it).
3. Commit to the `main` branch.
4. Repo → Settings → Pages → Source: **Deploy from a branch**, Branch: `main`, Folder: `/ (root)`, HTTPS enforced.
5. Open `https://ZainMushtaq9.github.io/` — the site goes live in a minute or two.

## Content honesty

Only two accuracies are claimed as the owner's own: Aiclinix "up to 99%" (from his CV) and gallstone test accuracy 0.86 / AUROC 0.91. All other project entries are repo work with EDA / training / validation summaries, not claimed publication results.
