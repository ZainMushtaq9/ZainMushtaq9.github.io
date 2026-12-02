# AI/ML Portfolio — Animated Demo

Original static portfolio for **Muhammad Zain Mushtaq** — AI/ML Engineer & Data Scientist.
Dark near-black + lime `#c8f542` style. Fully animated, no video files, no build step.

## What's inside

| File | What it is |
|---|---|
| `index.html` | Self-contained main page (built page; open it to view the demo) |
| `assets/css/style.css` | Editable source CSS — colours, layout, all animations incl. intro |
| `assets/js/main.js` | Editable source JS — typewriter, neural-network canvas, counters, reveal, 3D tilt, 41-project data array |
| `assets/js/chatbot.js` | Editable source JS — free client-side "Ask Zain AI" chatbot |
| `assets/img/profile.jpg` | Professional headshot (suit + tie, white background) |

**Note on keeping the two copies in sync:** `index.html` is the built, self-contained page; `assets/css/style.css` and `assets/js/main.js` / `chatbot.js` are the editable source. If you edit the source CSS/JS, make the same change in the matching inline code inside `index.html` (or re-export), and vice versa.

## Intro animation — photo → logo

On page load the professional photo first appears **large, top-centre**, then smoothly
zooms out / shrinks over ~1.8 seconds until it settles as the small circular logo in the
top-left nav (`#introOverlay` / `#introPhoto` in CSS, `finishIntro()` in `main.js`).
- Duration: ~1.5–2 s, `cubic-bezier(.4,0,.2,1)`
- A 2.2 s safety timeout always removes the intro, so the page can never get stuck behind it
- `prefers-reduced-motion`: the intro is skipped — the photo shows directly at final logo size
- Mobile: the large photo is capped at `min(280px, 72vw)`, no horizontal overflow

## Animations

- Live neural-network particle canvas in the hero (pauses off-screen)
- Rotating dotted world globe with a Multan marker, typewriter role line
- Animated counters: 61 repos, 3.51/4.00, 99%, +20%
- Aiclinix pipeline lighting step by step + animated ECG line
- Scrolling AI-topics ticker, scroll-reveal, animated language bars
- Per-field looping animations (10–20 s): lungs scan, brain MRI, agriculture, cyber defence, churn/fraud chart bars, chatbot typing
- Subtle CSS 3D tilt on cards — disabled on mobile and for `prefers-reduced-motion`
- All animations respect `prefers-reduced-motion`

## Content

- **Projects:** 41 curated, built at runtime from the JS data array in `main.js` — Healthcare AI 17, Data Science & Business ML 9, Agriculture AI 4, Cybersecurity ML 4, GenAI/Chatbots/Apps 7. Each has a concise EDA / training / validation summary and a GitHub link. "View all 61 repos" → https://github.com/ZainMushtaq9?tab=repositories
- **Research:** manuscripts honestly labelled in progress, never as published (zero-trust completed Nov 2026, gallstone under supervisor review — test acc 0.86, AUROC 0.91, ADNI brain-age in progress, diabetes ModernNCA design-stage)
- **Experience:** Sep 2023–present (freelance, ABIT Consulting, BZU)
- **Contact:** email, GitHub, LinkedIn, Google Scholar, WhatsApp +92 306 9750936, **WeChat Zainmushtaq5439** (also in the chatbot's contact answer)
- Only accuracies claimed as his own: Aiclinix "up to 99%" and gallstone 0.86/0.91

## Chatbot — "Ask Zain AI"

Free, client-side, no server. Answers only from this site's professional content
(Aiclinix, projects, experience, skills, research, contact) and refuses personal
questions. Try: *"What is Aiclinix?"*, *"What is your experience?"*, *"How can I contact him?"*

## View locally

Open `index.html` in a browser — no server needed.

## Deploy to GitHub Pages (free)

1. Create a repo on GitHub (e.g. `ZainMushtaq9.github.io` for a user site, or any repo for a project site).
2. Upload **all files in this folder to the repo root** (keep the `assets/` folder structure).
3. Repo → Settings → Pages → Source: **Deploy from a branch**, Branch: `main`, Folder: `/ (root)` → Save.
4. Wait a minute, then open the Pages URL shown there.
5. To update: edit a file, commit, push — Pages rebuilds automatically.

## Edit

- Text/content: edit `index.html` (and the project array in `assets/js/main.js` for projects).
- Colours: `--lime: #c8f542` and the other variables at the top of `assets/css/style.css`.
- Photo: replace `assets/img/profile.jpg` (keep the same filename).
- Chatbot answers: edit the `reply()` function in `assets/js/chatbot.js`.
