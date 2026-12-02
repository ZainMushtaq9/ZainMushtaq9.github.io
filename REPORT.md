# Portfolio Website — REPORT

**Muhammad Zain Mushtaq — AI/ML Engineer & Data Scientist**
**Live site:** https://zainmushtaq9.github.io/
**Repository:** [ZainMushtaq9/ZainMushtaq9.github.io](https://github.com/ZainMushtaq9/ZainMushtaq9.github.io) (branch `main`, GitHub Pages, `/` root, HTTPS enforced)
**Report date:** 3 December 2026
**Local source folder:** `~/workspace/your_files/miladicode-style-portfolio-v2/`

> Every number in this report was counted or read from the files in the source folder on 3 Dec 2026. Nothing is estimated and nothing is invented. The only accuracy figures stated anywhere are Aiclinix "up to 99%" (BS thesis, BZU) and gallstone test accuracy 0.86 / AUROC 0.91 (manuscript draft under supervisor review). No first-page ranking is claimed and no ranking date is promised.

---

## 1. Overview

A personal branding portfolio for Muhammad Zain Mushtaq (BS Information Technology, Bahauddin Zakariya University, Multan, 2020–2025, CGPA 3.51/4.00, University Merit Award). It presents him as an AI/ML Engineer and Data Scientist working in healthcare AI and computational neuroscience — explainable AI/ML for healthcare diagnostics and neurodegenerative disease prediction, including early Alzheimer's diagnosis — with 41 curated ML projects, honestly labelled research in progress, work experience, skills, full certification names, a CV section with a downloadable CV PDF, and a free client-side "Ask Zain AI" chatbot that answers only from the site's professional content.

**Design (v2, 100% fresh build):** light warm off-white background `#faf7f2`, ink `#141414`, one accent deep indigo `#4f46e5` (no lime, no dark page — a dark research band and an indigo contact band are the only dark contrast). Serif display headings (Georgia / Times New Roman), clean sans-serif body. Centred hero with the photo as a large rounded rectangle, sticky top nav with underline hover, section numbers on the left, indigo marquee ticker, 3-column project gallery grid. Original code written from scratch; inspired only by the *style* of the MiladiCode Animated-Portfolio template (modern, minimalist, responsive) — no third-party repo code was cloned, downloaded, copied or inspected, and no file was reused from the earlier dark-lime demo.

### Key numbers

| Metric | Value | Source |
|---|---|---|
| Live URL | https://zainmushtaq9.github.io/ | GitHub Pages |
| Projects shown | **41** | `index.html` FIELDS data (17 + 9 + 4 + 4 + 7) |
| Project fields | **5** | Healthcare AI, Data Science & Business ML, Agriculture AI, Cybersecurity ML, GenAI / Chatbots / Apps |
| GitHub repositories (account) | **61** | Hero counter (links to repositories tab) |
| Project card images | **54 JPG files** (41 titles; 2 files reused for a 2nd card each) | `assets/img/projects/` on disk |
| Project images total size | **18,197,722 bytes (17.35 MB)** | Counted on disk |
| Site files total (local folder) | **~18.7 MB** | `du` of source folder (before this REPORT.md) |
| CV PDF | **2 pages, A4, 55,642 bytes** | `pdfinfo` on `assets/files/Muhammad_Zain_Mushtaq_CV.pdf` |
| JSON-LD structured-data items | **41** (Person + WebSite + ItemList) | Parsed from `index.html` |
| Sitemap URLs (local file) | **8** | `sitemap.xml` |
| Counters on hero | 61 repos · 3.51 CGPA · 99% Aiclinix · +20% ERP/MRP | `index.html` hero |

---

## 2. File inventory

Every file in the source folder, with the size measured on disk on 3 Dec 2026.

| File | Size | Purpose |
|---|---|---|
| `index.html` | 280,918 bytes (274.3 KB), 1,919 lines | Main page — self-contained (inlined CSS + JS + photo as data URI). The live site. |
| `README.md` | 6,387 bytes | Short project readme (refreshed with this report) |
| `REPORT.md` | 34,272 bytes (33.5 KB), 291 lines | Full report with tables, numbers and chart |
| `SEO-NOTES.md` | 4,242 bytes | SEO work log, Search Console / Bing steps, honest ranking expectations |
| `design-patch.md` | 35,001 bytes | Design-upgrade patch (replacement `<style>` block for `index.html`) — in progress, not yet applied |
| `sitemap.xml` | 1,524 bytes | Sitemap: homepage + `#cv` + CV PDF + 5 field anchors (8 URLs) |
| `robots.txt` | 76 bytes | Allow all, points to the sitemap |
| `llms.txt` | 3,169 bytes | Plain-text site summary for LLM/AI crawlers |
| `assets/css/style.css` | 25,824 bytes (25.2 KB), 529 lines | Fresh v2 stylesheet (off-white / indigo, serif headings, gallery grid) |
| `assets/js/main.js` | 22,035 bytes (21.5 KB), 231 lines | 41-project data array, filters, detail view, typewriter, counters, reveal, intro |
| `assets/js/chatbot.js` | 4,122 bytes (4.0 KB), 39 lines | Free client-side "Ask Zain AI" chatbot |
| `assets/img/profile.jpg` | 32,677 bytes (31.9 KB), 696×696 | Professional headshot (suit + tie, white background) |
| `assets/img/projects-per-field.svg` | 1,533 bytes | Bar chart for this report (Section 4) |
| `assets/img/projects/MANIFEST.md` | 3,457 bytes | Title → image file mapping for all 41 cards |
| `assets/files/Muhammad_Zain_Mushtaq_CV.pdf` | 55,642 bytes (54.3 KB), 2 pages A4 | Fresh general-purpose CV (new photo, ABIT Mar–Aug 2025), built with WeasyPrint 70.0 |

### Project card images (`assets/img/projects/` — 54 JPGs, 18,197,722 bytes total, all 1920×1280)

41 `pNN.jpg` files generated in `main.js` PROJECTS order (p01 = Aiclinix … p41 = AI Resume Analyzer) plus 13 slug-named files generated for `index.html` titles with no close `pNN` match. Two files are intentionally reused for a close-topic second card (`p01.jpg` for the Aiclinix Web Application, `p25.jpg` for Drug Review Sentiment Analysis and the Sentiment Analysis Dashboard), so the 41 titles map to **39 distinct files** (26 `pNN.jpg` files + 13 slug-named files). The other 15 `pNN.jpg` files on disk (`p02.jpg`, `p13.jpg`, `p14.jpg`, `p15.jpg`, `p16.jpg`, `p19.jpg`, `p22.jpg`, `p26.jpg`, `p29.jpg`, `p30.jpg`, `p37.jpg`, `p38.jpg`, `p39.jpg`, `p40.jpg`, `p41.jpg`) belong to the `main.js` title list and are used by the `assets/` copy of the site, not by `index.html`. All 41 mapped files were verified to exist on disk (0 missing).

| `assets/img/projects/ai-study-assistant-chatbot.jpg` | 354,072 bytes (345.8 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/air-quality-prediction.jpg` | 321,880 bytes (314.3 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/crop-recommendation-system.jpg` | 359,801 bytes (351.4 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/customer-segmentation.jpg` | 317,283 bytes (309.8 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/ecommerce-recommendation.jpg` | 369,108 bytes (360.5 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/erp-mrp-automation-assistant.jpg` | 351,317 bytes (343.1 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/fruit-quality-grading.jpg` | 278,069 bytes (271.6 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/hospital-readmission-risk.jpg` | 343,223 bytes (335.2 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/medical-insurance-cost-regression.jpg` | 358,404 bytes (350.0 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/mental-health-text-screening.jpg` | 372,282 bytes (363.6 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p01.jpg` | 329,014 bytes (321.3 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p02.jpg` | 522,430 bytes (510.2 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p03.jpg` | 321,477 bytes (313.9 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p04.jpg` | 262,372 bytes (256.2 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p05.jpg` | 375,559 bytes (366.8 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p06.jpg` | 321,381 bytes (313.8 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p07.jpg` | 328,412 bytes (320.7 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p08.jpg` | 283,694 bytes (277.0 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p09.jpg` | 320,817 bytes (313.3 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p10.jpg` | 371,976 bytes (363.3 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p11.jpg` | 354,458 bytes (346.2 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p12.jpg` | 286,653 bytes (279.9 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p13.jpg` | 369,156 bytes (360.5 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p14.jpg` | 402,923 bytes (393.5 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p15.jpg` | 328,952 bytes (321.2 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p16.jpg` | 390,704 bytes (381.5 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p17.jpg` | 354,805 bytes (346.5 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p18.jpg` | 256,270 bytes (250.3 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p19.jpg` | 353,498 bytes (345.2 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p20.jpg` | 279,891 bytes (273.3 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p21.jpg` | 315,357 bytes (308.0 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p22.jpg` | 357,500 bytes (349.1 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p23.jpg` | 240,053 bytes (234.4 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p24.jpg` | 270,720 bytes (264.4 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p25.jpg` | 295,296 bytes (288.4 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p26.jpg` | 334,684 bytes (326.8 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p27.jpg` | 352,921 bytes (344.6 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p28.jpg` | 315,143 bytes (307.8 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p29.jpg` | 449,426 bytes (438.9 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p30.jpg` | 351,237 bytes (343.0 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p31.jpg` | 327,509 bytes (319.8 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p32.jpg` | 372,541 bytes (363.8 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p33.jpg` | 251,416 bytes (245.5 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p34.jpg` | 293,581 bytes (286.7 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p35.jpg` | 331,853 bytes (324.1 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p36.jpg` | 242,675 bytes (237.0 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p37.jpg` | 320,393 bytes (312.9 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p38.jpg` | 418,749 bytes (408.9 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p39.jpg` | 314,954 bytes (307.6 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p40.jpg` | 368,849 bytes (360.2 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/p41.jpg` | 344,214 bytes (336.1 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/parkinsons-voice-classification.jpg` | 374,937 bytes (366.1 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/stock-trend-classification.jpg` | 341,990 bytes (334.0 KB) | Project card illustration (1920×1280 JPG) |
| `assets/img/projects/urdu-text-classification.jpg` | 371,843 bytes (363.1 KB) | Project card illustration (1920×1280 JPG) |

---

## 3. Projects — all 41

Titles are the `index.html` FIELDS titles — the ones the live site actually renders. Image filenames come from the explicit `IMG_MAP` in `index.html` (verified against files on disk). GitHub links come from `GH_MAP` in `index.html`: **28 projects have a per-project repo link; 13 fall back to the GitHub repositories tab** (those 13 have no matching repo slug in `main.js`). Counts: Healthcare AI 17 + Data Science & Business ML 9 + Agriculture AI 4 + Cybersecurity ML 4 + GenAI / Chatbots / Apps 7 = **41**. ✓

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
| 9 | Brain Tumour Segmentation | Healthcare AI | `p03.jpg` | [https://github.com/ZainMushtaq9/brain-tumor-pytorch-99-7](https://github.com/ZainMushtaq9/brain-tumor-pytorch-99-7) |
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

![Projects per field — Healthcare AI 17, Data Science & Business ML 9, Agriculture AI 4, Cybersecurity ML 4, GenAI / Chatbots / Apps 7](assets/img/projects-per-field.svg)

*Bar lengths are proportional to project count (17 = full width). Healthcare AI is the largest field at 41.5% of all projects; the two smallest fields (Agriculture AI and Cybersecurity ML) are 4 projects each.*

---

## 5. Features

| Feature | Status | Detail |
|---|---|---|
| Intro photo-zoom animation | ✅ Live | Professional photo first appears large at top/centre, then zooms out over ~1.8 s and settles as the small circular logo in the top-left nav. 2.2 s safety timeout; skipped under `prefers-reduced-motion`. |
| 5 separate field sections | ✅ Live | Healthcare AI (17), Data Science & Business ML (9), Agriculture AI (4), Cybersecurity ML (4), GenAI / Chatbots / Apps (7), each with section number 01–05, field description and count pill. |
| 6 category filter buttons | ✅ Live | Static `<div class="project-cats">` in the body above `#projectFields`: All Projects + 5 fields. Clicking filters to that section and smooth-scrolls to it; "All" restores all 5. |
| Project card images + animation | ✅ Live | Every card shows a real generated illustration (1920×1280 JPG), not initials/monograms. Ken Burns animation (`@keyframes kenburns`, 14 s, alternate direction on alternate cards, pauses on hover, disabled under `prefers-reduced-motion`). |
| Click-to-open project detail reports | ✅ Live | Whole card is clickable (keyboard-accessible). Opens an overlay on the same site (URL stays on the homepage) with large animated image, field, title, summary, tags, and three sections — Exploratory Data Analysis (EDA), Model Training, Validation — expanded honestly from each project's summary. At the **very end**: "← Back to projects" + **"View on GitHub →"** (per-project repo for 28 projects, repositories tab for 13). Esc closes, backdrop click closes, back restores the filter and scroll position. |
| Ask Zain AI chatbot | ✅ Live | Free, client-side, answers only from the site's professional content; refuses personal questions. Answers "What is Aiclinix?" and contact questions correctly (verified in headless tests). |
| Animated counters | ✅ Live | 61 GitHub repositories · 3.51 CGPA / 4.00 · 99% Aiclinix accuracy (up to) · +20% ERP/MRP efficiency gain. |
| Typewriter role line | ✅ Live | Rotates: ML Engineer → Data Scientist → Healthcare AI Researcher → Python & Flask Developer. |
| CV section + downloadable CV PDF | ⚠️ Local only, not yet deployed | Section 04 (`id="cv"`) with keyword-rich CV summary. Hero "Download CV" button + Contact-grid CV item link to `assets/files/Muhammad_Zain_Mushtaq_CV.pdf` (fresh 2-page CV: new photo, ABIT Mar–Aug 2025 — the old file wrongly said "Current"). The live site still shows the pre-CV version until the next deploy. |
| Full certification names | ⚠️ Local only, not yet deployed | Gemini Certified Educator — Google for Education (Oct 2025); Soft Skills — Overseas Employment Corporation (OEC) & International Centre for Migration Policy Development (ICMPD) (Oct 2025); Advanced Python Programming — National Vocational and Technical Training Commission (NAVTTC) (Sep 2024); PCAP — Certified Associate in Python Programming (Cisco) (Jul 2024). Updated in `index.html` and in the chatbot's answer. |
| Responsive design | ⚠️ Live, but mobile needs work | Desktop 2-column hero and multi-column grids; tablet breakpoints at 1024/900 px; mobile single-column, 44 px touch targets, no horizontal overflow (verified in headless audit). **Open issue:** on a real phone the hero photo is too big and the floating "Ask Zain AI" button overlaps the "Open to Master's Research & ML Roles" pill — a full mobile polish pass is in progress (see Section 8). |
| Light/dark | ✅ Live | Light off-white default with dark research band and indigo contact band as contrast. |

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
| JSON-LD `@graph` | ✅ Live | **Person** (jobTitle, email, alumniOf Bahauddin Zakariya University, address Multan, sameAs GitHub / LinkedIn / Google Scholar, knowsAbout ML / Deep Learning / Healthcare AI / NLP / Computer Vision / Data Science / Explainable AI / Flask / Python) + **WebSite** + **ItemList of 41 projects** (26 with per-project repo links, 15 pointing to the repositories tab) |
| `sitemap.xml` | ✅ Live (6 URLs) / local file has 8 | Deployed version: homepage (1.0, weekly) + 5 field anchors `#field-health`, `#field-data`, `#field-agri`, `#field-cyber`, `#field-genai` (0.8, monthly). Local file additionally lists `#cv` and the CV PDF (0.9) — deploys with the next batch. Lastmod 2026-12-03. No per-project URLs: reports open as a JS overlay, not separate pages. |
| `robots.txt` | ✅ Live | Allow all; `Sitemap: https://zainmushtaq9.github.io/sitemap.xml` |
| `llms.txt` | ✅ Live | 72-line plain-text summary for LLM/AI crawlers: who he is, CV, all 41 projects by field, contact links |
| Google Search Console | ⏳ User action needed | Add property `zainmushtaq9.github.io`, verify via the HTML-file method, submit `sitemap.xml`, then "Request indexing" for the homepage. Cannot be done from here. |
| Bing Webmaster Tools | ⏳ User action needed | Same steps as Search Console. Bing also feeds ChatGPT/Copilot search. |
| Backlink profiles | ⏳ Partly done | GitHub, LinkedIn, Google Scholar already exist. Still to create (priority order): ORCID → Kaggle → Hugging Face → ResearchGate → Medium/Dev.to posts linking back. See `SEO-NOTES.md`. |

### Known SEO inconsistency (to fix)

`GH_MAP` in `index.html` gives per-project GitHub links for **28** titles, but the JSON-LD `ItemList` gives per-project links for only **26** — two titles have a per-project link in the detail view but point to the repositories tab in the structured data: "Drug Review Sentiment Analysis" (detail: `github.com/ZainMushtaq9/sentiment-analysis`) and "Credit Risk Scoring" (detail: `github.com/ZainMushtaq9/loan-default-prediction`). The JSON-LD should be aligned to the same 28 links.

---

## 7. Deploy history

Commits and times below are as reported by the browser deploy tasks (not independently re-verified from the GitHub API in this report).

| When (PKT) | What | Commits / notes |
|---|---|---|
| 2 Dec 2026, 23:39 | **v2 deploy** — 100% fresh light/indigo design | Live-verified: light off-white + indigo, centred serif hero, intro photo animation, 41 projects. Repo: `ZainMushtaq9.github.io` only. |
| 3 Dec 2026, 00:09 | **Images + detail-view deploy** — 5 field sections, 6 filter buttons, 54 project images, click-to-open detail reports | `c8823f5` (index.html), `a15d8e8` (style.css), `94ce204` (main.js), `a6b3ad1` (p01–p20), `a4a9bbb` (p21–p41 + 13 slug images). Pages: last deployed 3 Dec 2026, 00:08 PKT. Live-verified: all 41 cards with real images, Aiclinix report opened with EDA / Training / Validation and GitHub button at the end, chatbot answered correctly. |
| 3 Dec 2026, 00:13 | **SEO deploy** — meta, JSON-LD, sitemap, robots, llms.txt | `95d4057` — one commit, 4 files (+775/−2). Live-verified: sitemap.xml, robots.txt and llms.txt all load; homepage renders with the new SEO title. (First sitemap load briefly 404'd, then loaded after Pages propagation — transient, not a missing file.) |
| Not yet deployed | CV section + CV PDF + full certification names + design upgrade + this REPORT.md | Local only in this folder. Deploys in the next batch after the mobile test and design work finish. |

---

## 8. Verification & testing

### Passed (verified)

| Check | Result | How verified |
|---|---|---|
| `node --check` on `assets/js/main.js` | ✅ Pass | Run 3 Dec 2026 while writing this report |
| `node --check` on `assets/js/chatbot.js` | ✅ Pass | Run 3 Dec 2026 while writing this report |
| HTML parse of `index.html` | ✅ Pass | `html.parser`: zero unclosed tags, zero mismatches (run 3 Dec 2026) |
| Project counts | ✅ Pass | FIELDS 17+9+4+4+7 = 41; `main.js` PROJECTS = 41 entries; JSON-LD ItemList = 41 items; `IMG_MAP` = 41 entries |
| Image files on disk | ✅ Pass | All 41 `IMG_MAP` files exist; 54 JPGs counted on disk; p01.jpg confirmed 1920×1280 JPEG |
| Detail view | ✅ Pass | Headless Chrome smoke test (both copies): detail opened for one card per field with EDA/Training/Validation populated and the correct GitHub button; Esc closes; filter restores on close |
| Filter buttons | ✅ Pass | Headless test: "agri" shows only `field-agri`; "All" restores all 5 sections; 6 chips present |
| Chatbot | ✅ Pass | "What is Aiclinix?" answered correctly; "How can I contact him?" lists email/GitHub/LinkedIn/Scholar/WhatsApp/WeChat; personal question ("home address?") correctly refused |
| Mobile overflow (headless) | ✅ Pass | Zero horizontal overflow at mobile width in the headless audit |
| CV PDF | ✅ Pass | `pdfinfo`: 2 pages, A4, 55,642 bytes; text check: zero occurrences of "Current", DOB, gender, home address, volunteer section, scholarships/funding, MOI, IELTS, or professor-specific "Proposed Research Direction"; photo is the new headshot |
| Sitemap / robots / llms.txt live | ✅ Pass | Live browser check 3 Dec 00:12 PKT: all three load with correct contents |
| `sitemap.xml` well-formed | ✅ Pass | XML parse OK; 8 `<url>` entries in the local file |

### Open (not yet done)

| Item | Status | Detail |
|---|---|---|
| Live mobile / tablet / desktop browser test | 🔄 Running | Live-browser task testing the deployed site at ~390 px, ~820 px and ~1440 px (hero size, nav, overflow, filters, detail view, chatbot, console errors). Report pending — fixes go in before the site is marked OK. |
| Design upgrade | 🔄 In progress | `design-patch.md` (35,001 bytes) written; not yet applied to `index.html`. Covers: smaller hero photo on mobile, "Ask Zain AI" button no longer overlapping the Master's/ML-roles pill, full mobile polish (spacing, cards, chips, contact, nav), richer shadows/hover/typography. |
| CV section + CV PDF + full cert names | ⏳ Local only | In `index.html` and `assets/files/`; deploys with the next batch (after the mobile test + design patch). |
| JSON-LD / GH_MAP alignment | ⏳ To fix | 2 titles differ (see Section 6). |
| Daily SEO check | ✅ Scheduled, running | Cron `portfolio-daily-seo-check`, daily ~10:52 PKT: checks indexing, keyword positions for 7 target keywords, compares with the previous day, reports in Roman Urdu, prepares on-page fixes (no auto-deploy). Log: `workspace/goals/personal-portfolio-website-seo-ranking/hidden_files/seo-daily-log.md`. |
| Day-0 SEO baseline (3 Dec 2026, ~00:11 PKT) | 📊 Recorded | Site **not yet ranking** for its own name: "Muhammad Zain Mushtaq" top results are other people with the same name (a Karachi doctor, merit lists); "Muhammad Zain Mushtaq CV AI ML engineer" top results are a different Muhammad Zain (m-zain.com, Estonia) and others; "Aiclinix" top results are a different "AIclinix" Rails app and the aicliniq PyPI package. The site is 1 day old and not yet indexed — this is expected, not a failure. Realistic goal: rank for his exact name within weeks; generic terms ("AI ML engineer") are a months–years goal. |

---

## 9. Pending / next steps

1. **Finish the live mobile/tablet/desktop test** — fix every issue it reports, re-test, and only then mark the site OK.
2. **Apply `design-patch.md`** to `index.html` (replace the inlined `<style>` block verbatim) and sync `assets/css/style.css`; verify the mobile hero photo is smaller and the "Ask Zain AI" button no longer overlaps anything.
3. **Deploy the next batch** to `ZainMushtaq9.github.io` only: updated `index.html` (CV section + full cert names + design patch), `assets/css/style.css`, `assets/files/Muhammad_Zain_Mushtaq_CV.pdf`, updated `sitemap.xml` (8 URLs), `llms.txt`, `README.md`, `REPORT.md`. Then live-verify the CV download works.
4. **Fix the JSON-LD / GH_MAP mismatch** for "Drug Review Sentiment Analysis" and "Credit Risk Scoring" (give both the per-project link in the structured data).
5. **User actions (cannot be done from here):** Google Search Console (add property, HTML-file verification, submit sitemap, request indexing) and Bing Webmaster Tools (same). Then the daily cron can measure real indexing.
6. **Create the ranking profiles** in priority order: ORCID → Kaggle → Hugging Face → ResearchGate → Medium/Dev.to posts (one short post per major project, each linking back to the portfolio).
7. **Keep the daily SEO check running** — keyword positions, indexing status, CSS/look improvements, and honest reporting (positions measured, never promised).

---

*Report generated 3 Dec 2026 from the files in `~/workspace/your_files/miladicode-style-portfolio-v2/`. Counts were computed from `index.html`, `assets/js/main.js`, `assets/img/projects/MANIFEST.md`, `sitemap.xml` and the files on disk. Deploy history is as reported by the browser deploy tasks.*
