/* Original JS for Portfolio v2 — written fresh. No code reused. */
const PROJECTS = [
/* ---- Healthcare AI (22) ---- */
{n:"01",t:"Aiclinix — Multi-Disease Detection",f:"health",art:"health",slug:"aiclinix-multi-disease-detection",img:"p01.jpg",tags:["Python", "Flask", "CNN"],s:"Thesis system predicting heart disease, stroke, liver disease, pneumonia and diabetes from clinical inputs. EDA-driven feature checks per disease, models trained and validated on held-out splits, served through a Flask API for real-time diagnostics at up to 99% accuracy.",l:"https://github.com/ZainMushtaq9/Aiclinix"},
{n:"02",t:"Heart Disease Prediction",f:"health",art:"health",slug:"heart-disease-prediction",img:"p06.jpg",tags:["Scikit-learn", "Classification"],s:"EDA on clinical risk factors, model comparison with cross-validation, and held-out evaluation of the strongest classifier for early heart-disease risk.",l:"https://github.com/ZainMushtaq9/heart-disease-prediction"},
{n:"03",t:"Stroke Risk Prediction",f:"health",art:"health",slug:"stroke-risk-prediction",img:"p07.jpg",tags:["ML", "Healthcare"],s:"Imbalanced-data handling with resampling, feature-importance analysis, and validation focused on recall so high-risk patients are not missed.",l:"https://github.com/ZainMushtaq9/stroke-prediction"},
{n:"04",t:"Liver Disease Classification",f:"health",art:"health",slug:"liver-disease-classification",img:"p08.jpg",tags:["ML", "Clinical"],s:"Laboratory-value EDA, outlier treatment, and classifier training validated on a stratified test split for liver-disorder screening.",l:"https://github.com/ZainMushtaq9/liver-disease-detection"},
{n:"05",t:"Pneumonia Detection from Chest X-rays",f:"health",art:"health",slug:"pneumonia-detection-from-chest-x-rays",img:"p09.jpg",tags:["CNN", "X-Ray"],s:"CNN trained on chest X-ray images with augmentation; validation tracked per-class performance to separate pneumonia from normal scans.",l:"https://github.com/ZainMushtaq9/pneumonia-chest-xray"},
{n:"06",t:"Diabetes Prediction",f:"health",art:"health",slug:"diabetes-prediction",img:"p05.jpg",tags:["ModernNCA", "Tabular"],s:"Clinical-feature EDA, scaling and model tuning, validated on held-out patients for diabetes risk scoring.",l:"https://github.com/ZainMushtaq9/diabetes-prediction-modernnca"},
{n:"07",t:"Gallstone Risk Prediction",f:"health",art:"health",slug:"gallstone-risk-prediction",img:"p04.jpg",tags:["NHANES", "XGBoost"],s:"Clinical and lab features modelled for gallstone risk; the manuscript draft reports held-out test accuracy 0.86 and AUROC 0.76 and is under supervisor review.",l:"https://github.com/ZainMushtaq9/gallstone-prediction"},
{n:"08",t:"Brain-Age Estimation (ADNI)",f:"health",art:"health",slug:"brain-age-estimation-adni",img:"p10.jpg",tags:["ADNI", "Neuroimaging"],s:"In-progress deep-learning study estimating brain age from ADNI MRI data, exploring the brain-age gap as an early Alzheimer's signal.",l:"https://github.com/ZainMushtaq9/adni-brain-age"},
{n:"09",t:"Brain Tumour Segmentation",f:"health",art:"health",slug:"brain-tumour-segmentation",img:"p03.jpg",tags:["PyTorch", "Segmentation"],s:"3D segmentation experiments on MRI volumes with patch-based training and Dice-score validation on held-out scans.",l:"https://github.com/ZainMushtaq9/brain-tumor-pytorch-99-7"},
{n:"10",t:"COVID-19 Chest Imaging Classifier",f:"health",art:"health",slug:"covid-19-chest-imaging-classifier",img:"p17.jpg",tags:["CNN", "X-Ray"],s:"Transfer-learning classifier on chest imaging with careful train/validation separation and confusion-matrix reporting.",l:"https://github.com/ZainMushtaq9/covid-xray-detection"},
{n:"11",t:"Breast Cancer Classification",f:"health",art:"health",slug:"breast-cancer-classification",img:"p11.jpg",tags:["ML", "Diagnostics"],s:"Feature analysis on diagnostic measurements, model comparison, and validation emphasising sensitivity for malignant cases.",l:"https://github.com/ZainMushtaq9/breast-cancer-classification"},
{n:"12",t:"Chronic Kidney Disease Prediction",f:"health",art:"health",slug:"chronic-kidney-disease-prediction",img:"p12.jpg",tags:["ML", "Clinical"],s:"Clinical-feature cleaning and imputation, classifier training, and held-out validation for CKD screening.",l:"https://github.com/ZainMushtaq9/kidney-disease-prediction"},
{n:"13",t:"Parkinson's Voice Classification",f:"health",art:"health",slug:"parkinson-s-voice-classification",img:"parkinsons-voice-classification.jpg",tags:["Scikit-learn", "Signal Features"],s:"Voice-measurement features modelled to separate Parkinson's patients from healthy controls, validated with cross-validation.",l:"https://github.com/ZainMushtaq9?tab=repositories"},
{n:"14",t:"Medical Insurance Cost Regression",f:"health",art:"health",slug:"medical-insurance-cost-regression",img:"medical-insurance-cost-regression.jpg",tags:["Regression", "EDA"],s:"EDA on demographic and lifestyle factors, regression modelling, and error analysis on a held-out split.",l:"https://github.com/ZainMushtaq9?tab=repositories"},
{n:"15",t:"Hospital Readmission Risk",f:"health",art:"health",slug:"hospital-readmission-risk",img:"hospital-readmission-risk.jpg",tags:["Scikit-learn", "Feature Engineering"],s:"Patient-history features engineered for readmission risk, trained with class weighting and validated on unseen admissions.",l:"https://github.com/ZainMushtaq9?tab=repositories"},
{n:"16",t:"Mental-Health Text Screening",f:"health",art:"health",slug:"mental-health-text-screening",img:"mental-health-text-screening.jpg",tags:["NLP", "Text Classification"],s:"NLP pipeline over text responses with lexicon and ML baselines compared on a labelled validation set.",l:"https://github.com/ZainMushtaq9?tab=repositories"},
{n:"17",t:"Drug Review Sentiment Analysis",f:"health",art:"health",slug:"drug-review-sentiment-analysis",img:"p25.jpg",tags:["NLP", "Text"],s:"Patient drug reviews cleaned and vectorised; classifiers compared on held-out reviews for satisfaction prediction.",l:"https://github.com/ZainMushtaq9/sentiment-analysis"},
{n:"18",t:"Medical Image 3D Segmentation",f:"health",art:"health",slug:"medical-image-3d-segmentation",img:"p02.jpg",tags:["MRI", "Segmentation"],s:"RandomForest voxel classifier segmenting low-grade glioma MRI volumes, validated patient by patient on held-out scans with Dice scoring.",l:"https://github.com/ZainMushtaq9/medical-image-3d-segmentation"},
{n:"19",t:"Single-Cell RNA-Seq",f:"health",art:"health",slug:"single-cell-rna-seq",img:"p13.jpg",tags:["Genomics", "Clustering"],s:"PBMC single-cell RNA data clustered with PCA and KMeans, with marker-gene analysis identifying the immune cell populations.",l:"https://github.com/ZainMushtaq9/single-cell-rna-seq"},
{n:"20",t:"Privacy-Preserving ML on Health Data",f:"health",art:"health",slug:"privacy-preserving-ml-on-health-data",img:"p14.jpg",tags:["Federated Learning", "Privacy"],s:"Federated logistic regression on heart-failure records, averaging client models without sharing patient data, with a differential-privacy trade-off.",l:"https://github.com/ZainMushtaq9/privacy-preserving-ml-health"},
{n:"52",t:"Skin Disease Classification",f:"health",art:"health",slug:"skin-disease-classification",img:"p52.jpg",tags:["Scikit-learn", "Classification"],s:"ExtraTrees on 59 hand-crafted features classifies 23 skin disease classes — test accuracy 0.3736 (n = 3,381), macro-F1 0.3351. No model reaches 90%.",l:"https://github.com/ZainMushtaq9/skin-disease-classification"},
{n:"53",t:"Facial Skin Conditions Classification",f:"health",art:"health",slug:"facial-skin-conditions-classification",img:"p53.jpg",tags:["SVM", "Healthcare"],s:"SVM (RBF, C=10) on 27 hand-crafted features classifies six facial skin conditions — test accuracy 0.8555 (n = 533), macro-F1 0.8262. No model reaches 90%.",l:"https://github.com/ZainMushtaq9/facial-skin-conditions-classification"},
/* ---- Data Science & Business ML (16) ---- */
{n:"21",t:"Customer Churn Prediction",f:"data",art:"data",slug:"customer-churn-prediction",img:"p18.jpg",tags:["Churn", "XGBoost"],s:"Behavioural EDA, feature engineering and gradient-boosted models validated on a time-based hold-out for churn risk.",l:"https://github.com/ZainMushtaq9/customer-churn-97-7"},
{n:"22",t:"Sales Forecasting",f:"data",art:"data",slug:"sales-forecasting",img:"p24.jpg",tags:["Time Series", "Forecasting"],s:"Trend and seasonality analysis with regression and tree models compared on rolling-origin validation.",l:"https://github.com/ZainMushtaq9/sales-forecasting"},
{n:"23",t:"Credit Risk Scoring",f:"data",art:"data",slug:"credit-risk-scoring",img:"p20.jpg",tags:["Finance", "Classification"],s:"Applicant-feature EDA, leakage checks, and classifier validation with AUROC reported on held-out applications.",l:"https://github.com/ZainMushtaq9/loan-default-prediction"},
{n:"24",t:"House Price Regression",f:"data",art:"data",slug:"house-price-regression",img:"p23.jpg",tags:["Regression", "EDA"],s:"Location and property-feature engineering, model comparison, and residual analysis on a test split.",l:"https://github.com/ZainMushtaq9/house-price-prediction"},
{n:"25",t:"E-commerce Recommendation",f:"data",art:"data",slug:"e-commerce-recommendation",img:"ecommerce-recommendation.jpg",tags:["Recommenders", "Pandas"],s:"User–item interaction modelling with collaborative filtering evaluated on held-out purchases.",l:"https://github.com/ZainMushtaq9?tab=repositories"},
{n:"26",t:"Stock Trend Classification",f:"data",art:"data",slug:"stock-trend-classification",img:"stock-trend-classification.jpg",tags:["Time Series", "Feature Engineering"],s:"Technical-indicator features built from price history; classifiers validated walk-forward to avoid look-ahead bias.",l:"https://github.com/ZainMushtaq9?tab=repositories"},
{n:"27",t:"Customer Segmentation",f:"data",art:"data",slug:"customer-segmentation",img:"customer-segmentation.jpg",tags:["Clustering", "EDA"],s:"RFM features and K-Means clustering with cluster profiling for marketing segments.",l:"https://github.com/ZainMushtaq9?tab=repositories"},
{n:"28",t:"Air Quality Prediction",f:"data",art:"data",slug:"air-quality-prediction",img:"air-quality-prediction.jpg",tags:["Regression", "Time Series"],s:"Pollutant and weather EDA, regression modelling, and validation across held-out time periods for AQI forecasting.",l:"https://github.com/ZainMushtaq9?tab=repositories"},
{n:"29",t:"HR Attrition Analysis",f:"data",art:"data",slug:"hr-attrition-analysis",img:"p21.jpg",tags:["HR", "ML"],s:"Workforce EDA and classification models identifying attrition drivers, validated on a stratified split.",l:"https://github.com/ZainMushtaq9/employee-attrition"},
{n:"30",t:"Bearing Fault Diagnosis",f:"data",art:"data",slug:"bearing-fault-diagnosis",img:"bearing-fault-diagnosis.jpg",tags:["Vibration", "XGBoost"],s:"Vibration-window features classified with tree ensembles to separate bearing fault types, validated on held-out windows.",l:"https://github.com/ZainMushtaq9/bearing-fault-diagnosis"},
{n:"31",t:"Time-Series Anomaly Detection",f:"data",art:"data",slug:"time-series-anomaly-detection",img:"p31.jpg",tags:["Time Series", "Anomaly"],s:"Rolling-feature detectors compared on the Numenta benchmark, scored on anomaly precision and recall rather than accuracy.",l:"https://github.com/ZainMushtaq9/time-series-anomaly-detection"},
{n:"32",t:"Financial Sentiment and Market Behaviour",f:"data",art:"data",slug:"financial-sentiment-and-market-behaviour",img:"p22.jpg",tags:["NLP", "Finance"],s:"Financial-news sentiment classified with TF-IDF models, then tested honestly against next-day market returns.",l:"https://github.com/ZainMushtaq9/financial-sentiment-market"},
{n:"33",t:"Agent-Based Energy Modelling",f:"data",art:"data",slug:"agent-based-energy-modelling",img:"p40.jpg",tags:["Simulation", "Forecasting"],s:"Household agents simulated against a real load profile, with an XGBoost forecaster for next-hour electricity demand.",l:"https://github.com/ZainMushtaq9/agent-based-energy-modelling"},
{n:"54",t:"Satellite Land Cover Classification",f:"data",art:"data",slug:"satellite-land-cover-classification",img:"p54.jpg",tags:["XGBoost", "Remote Sensing"],s:"Sentinel-2 land-cover classification with regularised XGBoost — 0.9673 test accuracy on 367 grouped hold-out patches, macro-F1 0.9677.",l:"https://github.com/ZainMushtaq9/satellite-land-cover-classification"},
{n:"55",t:"Insider Trading Buy vs Sell Prediction",f:"data",art:"data",slug:"insider-trading-buy-vs-sell-prediction",img:"p55.jpg",tags:["XGBoost", "Finance"],s:"Predicting whether an insider filing is a buy or a sell — XGBoost scores 0.8419 test accuracy and ROC-AUC 0.9371 on 31,930 time-based hold-out filings.",l:"https://github.com/ZainMushtaq9/insider-trading-buy-vs-sell-prediction"},
{n:"56",t:"SEC Company Restatement Prediction",f:"data",art:"data",slug:"sec-company-restatement-prediction",img:"p56.jpg",tags:["XGBoost", "Finance"],s:"Predicting SEC company restatements from as-filed fundamentals — XGBoost scores 0.8627 test accuracy and ROC-AUC 0.9438 on 20,787 held-out company-years.",l:"https://github.com/ZainMushtaq9/sec-company-restatement-prediction"},
/* ---- Agriculture AI (8) ---- */
{n:"34",t:"Plant Leaf Disease Classification",f:"agri",art:"agri",slug:"plant-leaf-disease-classification",img:"p28.jpg",tags:["CNN", "Leaves"],s:"Leaf-image CNN with augmentation; per-class validation on held-out images across disease categories.",l:"https://github.com/ZainMushtaq9/plant-disease-detection"},
{n:"35",t:"Crop Yield Prediction",f:"agri",art:"agri",slug:"crop-yield-prediction",img:"p27.jpg",tags:["Regression", "Agriculture"],s:"Weather and soil-feature EDA with regression models validated across held-out seasons.",l:"https://github.com/ZainMushtaq9/crop-yield-prediction"},
{n:"36",t:"Crop Recommendation System",f:"agri",art:"agri",slug:"crop-recommendation-system",img:"crop-recommendation-system.jpg",tags:["Scikit-learn", "Classification"],s:"Soil nutrient and climate features matched to suitable crops with a classifier validated on labelled farm data.",l:"https://github.com/ZainMushtaq9?tab=repositories"},
{n:"37",t:"Fruit Quality Grading",f:"agri",art:"agri",slug:"fruit-quality-grading",img:"fruit-quality-grading.jpg",tags:["Computer Vision", "CNN"],s:"Image features and a CNN grader trained to sort fruit quality, validated on unseen produce images.",l:"https://github.com/ZainMushtaq9?tab=repositories"},
{n:"38",t:"Knowledge-Graph Trust Scoring",f:"agri",art:"agri",slug:"knowledge-graph-trust-scoring",img:"p29.jpg",tags:["Knowledge Graph", "Crops"],s:"Crop-condition knowledge graph built from recommendation data, with embedding-based link prediction and trust scoring.",l:"https://github.com/ZainMushtaq9/knowledge-graph-trust-scoring"},
{n:"57",t:"Papaya Ripeness Classification",f:"agri",art:"agri",slug:"papaya-ripeness-classification",img:"p57.jpg",tags:["LightGBM", "Agriculture"],s:"LightGBM on 59 hand-crafted colour and texture features classifies ripe and unripe papaya photos — test accuracy 0.9597 (n = 745), ROC-AUC 0.9909, grouped split.",l:"https://github.com/ZainMushtaq9/papaya-ripeness-classification"},
{n:"58",t:"Mango Leaf Disease Classification",f:"agri",art:"agri",slug:"mango-leaf-disease-classification",img:"p58.jpg",tags:["Scikit-learn", "Agriculture"],s:"Logistic regression on 50 hand-crafted features classifies six mango leaf disease classes — test accuracy 0.7654 (n = 827), macro-F1 0.7413. 90% was not honestly reachable.",l:"https://github.com/ZainMushtaq9/mango-leaf-disease-classification"},
{n:"59",t:"Cotton Leaf Disease Classification",f:"agri",art:"agri",slug:"cotton-leaf-disease-classification",img:"p59.jpg",tags:["Random Forest", "Agriculture"],s:"Random forest on 227 hand-crafted features classifies five cotton leaf disease classes — test accuracy 0.9191 (n = 173), macro-F1 0.9203.",l:"https://github.com/ZainMushtaq9/cotton-leaf-disease-classification"},
/* ---- Cybersecurity ML (6) ---- */
{n:"39",t:"Network Intrusion Detection",f:"cyber",art:"cyber",slug:"network-intrusion-detection",img:"p34.jpg",tags:["Security", "IDS"],s:"Traffic-feature EDA, anomaly and classifier models compared on held-out attack traffic.",l:"https://github.com/ZainMushtaq9/network-intrusion-detection"},
{n:"40",t:"DDoS Attack Detection",f:"cyber",art:"cyber",slug:"ddos-attack-detection",img:"p31.jpg",tags:["Security", "Anomaly"],s:"Flow statistics modelled to flag denial-of-service patterns, validated on mixed benign/attack captures.",l:"https://github.com/ZainMushtaq9/ddos-detection"},
{n:"41",t:"SQL Injection Detection",f:"cyber",art:"cyber",slug:"sql-injection-detection",img:"p32.jpg",tags:["Security", "NLP"],s:"Query-pattern features and text classification to flag injection attempts, validated on labelled query sets.",l:"https://github.com/ZainMushtaq9/sql-injection-detection"},
{n:"42",t:"Phishing URL Classification",f:"cyber",art:"cyber",slug:"phishing-url-classification",img:"p33.jpg",tags:["Security", "Classification"],s:"URL lexical features engineered and modelled, with precision-focused validation to limit false alarms.",l:"https://github.com/ZainMushtaq9/phishing-url-detection"},
{n:"43",t:"Zero-Trust Network Scoring",f:"cyber",art:"cyber",slug:"zero-trust-network-scoring",img:"p38.jpg",tags:["Security", "Zero-Trust"],s:"Network flows classified as normal or attack, with per-service and per-flow trust scores and a quarantine rule.",l:"https://github.com/ZainMushtaq9/zero-trust-network-scoring"},
{n:"44",t:"Human-Factor Cyber Risk",f:"cyber",art:"cyber",slug:"human-factor-cyber-risk",img:"p19.jpg",tags:["Security", "Behaviour"],s:"Survey-based phishing-click risk modelled from behaviour and awareness scores, with the limits of the data stated plainly.",l:"https://github.com/ZainMushtaq9/human-factor-cyber-risk"},
/* ---- GenAI / Chatbots / Apps (7) ---- */
{n:"45",t:"SQL Query Agent",f:"genai",art:"genai",slug:"sql-query-agent",img:"p35.jpg",tags:["LLM", "SQL"],s:"Natural-language-to-SQL agent built at ABIT Consulting: intent parsing, schema-aware query generation, and validation against live databases.",l:"https://github.com/ZainMushtaq9/sql-query-agent"},
{n:"46",t:"University Helpdesk Bot",f:"genai",art:"genai",slug:"university-helpdesk-bot",img:"p36.jpg",tags:["Chatbot", "RAG"],s:"Chatbot answering student queries for education clients, with intent training and fallback handling tested on real question sets.",l:"https://github.com/ZainMushtaq9/university-helpdesk-bot"},
{n:"47",t:"ERP/MRP Automation Assistant",f:"genai",art:"genai",slug:"erp-mrp-automation-assistant",img:"erp-mrp-automation-assistant.jpg",tags:["Automation", "Python"],s:"Workflow automation and assistant features for ERP/MRP processes, contributing to a +20% efficiency improvement at ABIT Consulting.",l:"https://github.com/ZainMushtaq9?tab=repositories"},
{n:"48",t:"Aiclinix Web Application",f:"genai",art:"genai",slug:"aiclinix-web-application",img:"p01.jpg",tags:["Flask", "Web App"],s:"The Flask web app behind the thesis: multi-disease prediction forms, model APIs and result dashboards in one deployable system.",l:"https://github.com/ZainMushtaq9/Aiclinix"},
{n:"49",t:"Sentiment Analysis Dashboard",f:"genai",art:"genai",slug:"sentiment-analysis-dashboard",img:"p25.jpg",tags:["NLP", "Dashboard"],s:"Review-text sentiment pipeline with an interactive dashboard; models compared on held-out labelled data.",l:"https://github.com/ZainMushtaq9/sentiment-analysis"},
{n:"50",t:"Urdu Text Classification",f:"genai",art:"genai",slug:"urdu-text-classification",img:"urdu-text-classification.jpg",tags:["NLP", "Urdu"],s:"Urdu-language text preprocessing and classification experiments with tokenisation tuned for Urdu script.",l:"https://github.com/ZainMushtaq9?tab=repositories"},
{n:"51",t:"AI Study Assistant Chatbot",f:"genai",art:"genai",slug:"ai-study-assistant-chatbot",img:"ai-study-assistant-chatbot.jpg",tags:["GenAI", "Gemini"],s:"Gemini-powered study assistant concept answering course questions, built and tested with educator workflows.",l:"https://github.com/ZainMushtaq9?tab=repositories"},
];
const FIELD_LABELS={health:"Healthcare AI",data:"Data Science & Business ML",agri:"Agriculture AI",cyber:"Cybersecurity ML",genai:"GenAI, Chatbots & Apps"};
const FIELD_ORDER=["health","data","agri","cyber","genai"];
const FIELD_DESC={health:"Explainable AI for diagnostics, medical imaging and neurodegenerative disease.",data:"Business ML: churn, fraud, credit risk, forecasting and customer analytics.",agri:"AI for crops, plant health, soil and irrigation.",cyber:"ML for attack detection and network defence.",genai:"LLM apps, chatbots and retrieval-grounded assistants."};
/* Project image file (IMG_MAP in index.html); one file per project. */
function imgSrc(p){
  return "assets/img/projects/"+p.img;
}
/* Fallback: hide a missing img so the solid colour behind shows. */
function imgFallback(img){
  img.style.display="none";
}
function cardHTML(p,idx){
  const n=String(idx+1).padStart(2,"0");
  return `<article class="card reveal in" data-idx="${idx}"><a class="card-link" href="projects/${p.slug}.html" aria-label="View full report: ${p.t}"><div class="card-art ${p.art}"><img src="${imgSrc(p)}" alt="${p.t}, ${FIELD_LABELS[p.f]} project by Muhammad Zain Mushtaq" loading="lazy" decoding="async" onerror="imgFallback(this)"></div>
  <div class="card-body"><h4><span class="num">${p.n} / 59</span>${p.t}</h4>
  <div>${p.tags.map(t=>`<span class="pill">${t}</span>`).join("")}</div>
  <p>${p.s}</p><span class="report-link">View full report &rarr;</span></div></a><a class="gh" href="${p.l}" target="_blank" rel="noopener">View on GitHub &rarr;</a></article>`;
}
function renderProjects(){
  const host=document.getElementById("project-fields"); if(!host) return;
  /* If the page already has the static .project-cats div (see index.html body),
     use it and do not generate a second nav. Otherwise generate .cat-nav. */
  const hasStaticCats=!!document.querySelector(".project-cats");
  const nav=hasStaticCats?"":`<div class="cat-nav" role="group" aria-label="Filter projects by field">`+
    `<button type="button" class="cat-chip active" data-field="all">All &middot; 59</button>`+
    FIELD_ORDER.map((f,i)=>`<button type="button" class="cat-chip" data-field="${f}">${String(i+1).padStart(2,"0")} &middot; ${FIELD_LABELS[f]} &middot; ${PROJECTS.filter(p=>p.f===f).length}</button>`).join("")+
    `</div>`;
  host.innerHTML=nav+FIELD_ORDER.map((f,i)=>{
    const items=PROJECTS.filter(p=>p.f===f);
    return `<section class="field-section" id="field-${f}" data-field="${f}" aria-label="${FIELD_LABELS[f]}">
    <div class="field-head"><span class="field-num">${String(i+1).padStart(2,"0")}</span><div class="field-title"><h3>${FIELD_LABELS[f]}</h3><p>${FIELD_DESC[f]}</p></div><span class="count">${items.length} projects</span></div>
    <div class="grid">${items.map(p=>cardHTML(p,PROJECTS.indexOf(p))).join("")}</div></section>`;
  }).join("");
  /* Cards are plain links to their project pages now — no click wiring. */
}
/* Category filter: chip scrolls to its section and shows only that section; All shows all. */
let activeFilter="all";
function setFilter(f,scroll){
  activeFilter=f;
  document.querySelectorAll(".cat-chip").forEach(b=>b.classList.toggle("active",b.dataset.field===f));
  const host=document.getElementById("project-fields");
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function swap(){
    document.querySelectorAll(".field-section").forEach(s=>s.classList.toggle("hidden",!(f==="all"||s.dataset.field===f)));
    /* load newly visible card images immediately so they don't flash blank */
    document.querySelectorAll(".field-section:not(.hidden) .card img").forEach(img=>{
      img.loading="eager";
      if(!img.complete){ const s=img.getAttribute("src"); img.removeAttribute("src"); img.setAttribute("src",s); }
    });
    if(scroll&&f!=="all"){ const sec=document.getElementById("field-"+f); if(sec) sec.scrollIntoView({behavior:reduced?"auto":"smooth",block:"start"}); }
  }
  if(reduced||!host){ swap(); return; }
  /* crossfade the list: fade out 150ms, swap, fade in 150ms */
  host.style.opacity="0";
  setTimeout(()=>{ swap(); host.style.opacity="1"; },150);
}
function initCategoryFilter(){
  document.addEventListener("click",e=>{
    const btn=e.target.closest(".cat-chip"); if(!btn) return;
    if(!btn.closest(".project-cats")&&!btn.closest("#project-fields")) return;
    setFilter(btn.dataset.field,true);
  });
}

/* role line: typewriter cycling 5 real roles, loops — type, pause, delete, next */
function typeRole(){
  const el=document.getElementById("role-text"); if(!el) return;
  const roles=["AI Engineer","ML Engineer","Data Scientist","NLP Chatbot Developer","Knowledge Graph"];
  const STATIC="ML Engineer · Data Scientist";
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){ el.textContent=STATIC; return; }
  el.textContent="";
  const typed=document.createElement("span"); el.appendChild(typed);
  const caret=document.createElement("span"); caret.className="caret"; caret.setAttribute("aria-hidden","true"); el.appendChild(caret);
  let ri=0, ci=0, deleting=false;
  function tick(){
    const role=roles[ri];
    if(!deleting){
      ci++; typed.textContent=role.slice(0,ci);
      if(ci===role.length){ deleting=true; setTimeout(tick,1600); return; }
      setTimeout(tick,45);
    } else {
      ci--; typed.textContent=role.slice(0,ci);
      if(ci===0){ deleting=false; ri=(ri+1)%roles.length; setTimeout(tick,350); return; }
      setTimeout(tick,25);
    }
  }
  setTimeout(tick,350);
}

/* mobile nav: hamburger toggle — panel opens on tap, closes on link tap / Escape */
function initNav(){
  const btn=document.querySelector(".nav-toggle");
  const nav=document.getElementById("mainNav");
  if(!btn||!nav) return;
  function closeNav(){ nav.classList.remove("open"); btn.setAttribute("aria-expanded","false"); btn.setAttribute("aria-label","Open menu"); }
  btn.addEventListener("click",()=>{
    const open=nav.classList.toggle("open");
    btn.setAttribute("aria-expanded",open?"true":"false");
    btn.setAttribute("aria-label",open?"Close menu":"Open menu");
  });
  nav.addEventListener("click",e=>{ if(e.target.closest("a")) closeNav(); });
  document.addEventListener("keydown",e=>{ if(e.key==="Escape") closeNav(); });
}

/* counters count up from 0 to their final values over ~1s, once, when scrolled into view */
function animateCounters(){
  const els=document.querySelectorAll("[data-count]"); if(!els.length) return;
  function setFinal(el){
    const target=parseFloat(el.dataset.count), dec=el.dataset.dec?1:0;
    el.textContent=target.toFixed(dec);
  }
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){ els.forEach(setFinal); return; }
  if(!("IntersectionObserver" in window)){ els.forEach(setFinal); return; }
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting) return;
    const el=e.target; io.unobserve(el);
    const target=parseFloat(el.dataset.count), dec=el.dataset.dec?1:0;
    let start=null; const dur=1000;
    function step(ts){
      if(!start) start=ts;
      const p=Math.min(1,(ts-start)/dur);
      const ease=1-Math.pow(1-p,3);
      el.textContent=(target*ease).toFixed(dec);
      if(p<1) requestAnimationFrame(step); else el.textContent=target.toFixed(dec);
    }
    requestAnimationFrame(step);
  }),{threshold:.4});
  els.forEach(el=>io.observe(el));
}

/* scroll reveal + language bars */
function initReveal(){
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); }
  }),{threshold:.12});
  document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
  /* safety: content must never stay hidden if the observer misses a beat */
  setTimeout(()=>document.querySelectorAll(".reveal").forEach(el=>el.classList.add("in")),2600);
  const bars=document.querySelectorAll(".bar i");
  const bo=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){ e.target.style.width=e.target.dataset.w+"%"; bo.unobserve(e.target); }
  }),{threshold:.5});
  bars.forEach(b=>bo.observe(b));
}

/* intro overlay removed from the page (professorial: static load) */
function initIntro(){ return; }

document.addEventListener("DOMContentLoaded",()=>{
  renderProjects(); initCategoryFilter(); initNav(); typeRole(); animateCounters(); initReveal(); initIntro();
});
