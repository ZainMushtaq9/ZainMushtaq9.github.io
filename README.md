# Muhammad Zain Mushtaq — AI/ML Engineer & Data Scientist Portfolio (Codebase)

Plain HTML/CSS/JS static site. No frameworks, no paid libraries, no API keys, no build step.

## Final style (confirmed by the user, 2 Dec 2026)

CodeByUmar 3D-portfolio look, with Zain's own content only — no copied
projects, clients, stats or text from Umar: predominantly black /
near-black background, white headings, grey secondary text, ONE vivid
lime/yellow-green accent (`#c8f542`) for buttons, section labels, stat
numbers and sub-headings; warm golden glow only in the hero top.
Very large bold tight sans-serif headings; hero name in two lines —
first name solid bold white, surname in large hollow/outlined white
letters, slightly offset. Pill buttons and pill tags. Numbered project
rows (01, 02, 03…). Rounded dark cards with thin grey borders and a
subtle 3D tilt/perspective (CSS only, disabled on mobile and for
`prefers-reduced-motion`). Hero photo on the right inside a thin lime
elliptical orbit ring, lime role line, lime pill button. Dark is the
default and primary; a light theme exists via the header toggle.
Sections in order: Hero, Projects (numbered, Aiclinix first),
Creator/Research Work, Experience, Skills, Contact ("Tell me what
you need" style heading).
## Files

```
ai-ml-portfolio-codebase/
├── index.html                  # Main page (self-contained export; works on its own)
├── README.md                   # This file
└── assets/
    ├── css/
    │   └── style.css           # All styling: responsive, light/dark mode
    ├── js/
    │   ├── main.js             # Neural-network canvas, globe, typewriter, counters, ECG
    │   └── chatbot.js          # "Ask Zain AI" — free, client-side only
    └── img/
        └── profile.jpg         # Professional photo (696×696, white background)
```

`index.html` was produced via the Muse artifact builder and export (the runtime
blocks writing a new `.html` file directly), so it is self-contained. The files
under `assets/` are the editable source for the styling, animations and chatbot;
edit them and the matching inline code in `index.html` together if you customise
the site. The photo is the user's professional headshot supplied 1 Dec 2026
(`user-profile-professional.jpg`); the old grey-background photo was NOT used.

## What is on the site

- Hero with animated neural-network particle canvas, rotating dotted world
  globe (Multan labelled), typewriter role line, animated stat counters
  (3.51/4.00, 61 public repos, Aiclinix up to 99% per CV)
- AI in Motion section: Aiclinix pipeline animation + ECG line
- 40 curated GitHub projects grouped by field, each with a concise
  EDA / model training / validation summary and a GitHub link:
  Healthcare AI (17), Data Science & Business ML (9), Agriculture AI (4),
  Cybersecurity ML (4), GenAI/Chatbots/Apps (7)
  — plus a link to view all 61 public repos on GitHub
- Manuscripts in progress, labelled honestly (not published): zero-trust
  manuscript completed Nov 2026, gallstone draft under supervisor review,
  ADNI brain-age in progress, diabetes ModernNCA design-stage
- Experience timeline Sep 2023 – Dec 2026: Freelance ML Engineer
  Sep 2023–Mar 2025, ABIT Consulting Mar–Aug 2025, ongoing research/projects
- Skills, certifications, languages (English C1/C1/B2/B2/B1)
- Contact: email zainmushtaq5439@gmail.com, GitHub ZainMushtaq9,
  LinkedIn, Google Scholar, WhatsApp +92 306 9750936
- "Ask Zain AI" chatbot: free, client-side only, answers ONLY from a
  hardcoded knowledge base built from this site's professional facts
  (projects, education, experience, skills, contacts); it refuses
  personal / external questions politely

## Accuracy note

Repo names are the repositories' own names; figures inside a repo name are
that notebook's reported figure, not a separately verified claim here.
The only accuracy stated as the owner's own on the site is Aiclinix
"up to 99%" (from the CV) and gallstone prediction test accuracy 0.86,
AUROC 0.91. Full validation details live in each linked repo.

## Verified (2 Dec 2026, after export)

- `index.html` parses as HTML; all 40 curated repo names are present
  (Aiclinix appears as "Aiclinix"); per-project animations use 10s/12s/14s/15s/16s loops
- `assets/js/main.js` and `assets/js/chatbot.js` pass `node --check`
- Builder's live audit passed: no console errors, no broken assets, mobile
  page-level overflow 0, Ask Zain AI answered "What is Aiclinix?" correctly,
  theme toggle dark→light works, all 41 project cards (40 curated + Aiclinix
  flagship) render with EDA/training/validation text and GitHub links
- No headless browser was available in this VM for a second local render
  check; the builder's live audit above is the render verification
- Total folder size: 174,182 bytes (index.html 101,512 bytes)

## Deploy to GitHub Pages (free)

### Option A — user site (recommended, `ZainMushtaq9.github.io`)
1. Go to https://github.com/ZainMushtaq9/ZainMushtaq9.github.io
   (create it if it does not exist: public repo named exactly
   `ZainMushtaq9.github.io`).
2. Upload the contents of this folder (index.html, README.md, assets/)
   to the repo root, e.g. via the GitHub web UI "Add file → Upload files",
   or with git:
   ```bash
   git clone https://github.com/ZainMushtaq9/ZainMushtaq9.github.io.git
   cd ZainMushtaq9.github.io
   cp -r /path/to/ai-ml-portfolio-codebase/* .
   git add . && git commit -m "Portfolio site" && git push
   ```
3. Settings → Pages → Branch: `main`, folder `/ (root)` → Save.
4. Your site is live at https://zainmushtaq9.github.io/ within a few minutes.

### Option B — project site
Push the folder contents to any public repo, then Settings → Pages →
Branch `main`, folder `/ (root)`. It will be live at
`https://zainmushtaq9.github.io/<repo-name>/`.

## Responsive

- Mobile ≤640px: single column, full-width buttons, scrollable nav
- Tablet 641–1024px: two-column grids, stacked hero with centred photo
- Desktop >1024px: full two-column hero, three-column grids
- No horizontal overflow on any width. Light/dark mode follows the
  system preference, with a manual toggle in the header.
- Animations pause under `prefers-reduced-motion`.

## Gaps / things NOT included (do not invent)

- **WeChat ID is missing.** It appears in no record (not the CV, not the
  contact file). The site says "WeChat ID shared on request — please
  message first on WhatsApp or email". Add the real ID when the user
  provides it.
- **No arXiv profile link.** No arXiv author ID was verified, so none
  is linked. Manuscripts are listed as in progress only.
- **No 16K images.** 16K images cannot load on the web; images are
  web-optimised (profile photo 696×696) and the rest of the visuals
  are CSS/SVG/canvas art.

## Original code only — no copying

CodeByUmar's source code is not public. Nothing here copies it: the
visual style (black + lime, hollow surname, numbered rows, 3D tilt)
was re-implemented from scratch in original CSS/JS in this folder.
All text, projects, stats and contacts are Zain's own verified facts.

## Per-project animations (10–20s loops, no video)

Every project card has a `.project-visual` with its own short looping
CSS/canvas animation — no heavy video files, so the site stays fast
on mobile:

- Lungs / pneumonia / chest X-ray — 15s scan animation: scan line
  sweeps the frame with a highlighted region (`.anim-lungs`)
- Brain MRI / brain tumour / Alzheimer's — 16s rotating/slicing
  animation (`.anim-brain`)
- Agriculture / crop — 18s growing-crop animation (`.anim-agri`)
- Cybersecurity / intrusion / phishing — 14s shield pulse + network
  sweep (`.anim-cyber`)
- Churn / fraud / loan / tabular data science — 12s animated chart
  bars (`.anim-chart`, five bars)
- Chatbots / GenAI — 10s typing-dots animation (`.anim-chat`)

All loops honour `prefers-reduced-motion` (animations stop) and the
3D tilt is disabled on mobile. The hero neural-network canvas, globe,
pipeline and ECG animations are in `assets/js/main.js`.

## Deployment — prepared, NOT pushed

This task only prepares the code. **Nothing has been pushed to
GitHub here.** Deployment is a separate step, done in the browser
once the user has reviewed the code: follow "Deploy to GitHub
Pages" above (upload this folder's contents to the
`ZainMushtaq9.github.io` repo, then Settings → Pages → Branch
`main`, folder `/ (root)`).
