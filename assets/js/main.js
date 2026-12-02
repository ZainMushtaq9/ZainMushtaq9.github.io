/* Original JS for Portfolio v2 — written fresh. No code reused. */
const PROJECTS = [
/* ---- Healthcare AI (17) ---- */
{n:"01",t:"Aiclinix — Multi-Disease Detection",f:"health",art:"health",tags:["Python","Flask","CNN"],s:"EDA: clinical values and chest imaging for heart, stroke, liver, pneumonia and diabetes. Training: trained classifiers and CNNs per condition. Validation: real-time Flask API predictions; accuracy up to 99% (BS thesis, BZU).",l:"https://github.com/ZainMushtaq9/Aiclinix"},
{n:"02",t:"Alzheimer MRI Classification",f:"health",art:"health",tags:["Deep Learning","MRI"],s:"EDA: brain MRI scans grouped by dementia stage. Training: CNN classifier on imaging features. Validation: held-out test split; reported as a research project, not a published paper.",l:"https://github.com/ZainMushtaq9/alzheimer-mri-98-7"},
{n:"03",t:"Brain Tumour Segmentation (PyTorch)",f:"health",art:"health",tags:["PyTorch","Segmentation"],s:"EDA: MRI slices and tumour masks checked for size and class balance. Training: PyTorch segmentation model. Validation: mask-overlap checks on a held-out split.",l:"https://github.com/ZainMushtaq9/brain-tumor-pytorch-99-7"},
{n:"04",t:"Gallstone Prediction — NHANES",f:"health",art:"health",tags:["NHANES","XGBoost"],s:"EDA: NHANES clinical features, missing values and class balance. Training: tuned gradient-boosting models. Validation: test accuracy 0.86 and AUROC 0.91; manuscript draft under supervisor review.",l:"https://github.com/ZainMushtaq9/gallstone-prediction"},
{n:"05",t:"Diabetes Prediction — ModernNCA",f:"health",art:"health",tags:["ModernNCA","Tabular"],s:"EDA: diabetes risk factors and target distribution. Training: ModernNCA design for tabular prediction. Validation: experiments pending; design-stage work in progress.",l:"https://github.com/ZainMushtaq9/diabetes-prediction-modernnca"},
{n:"06",t:"Heart Disease Prediction",f:"health",art:"health",tags:["Scikit-learn","Classification"],s:"EDA: cardiac risk factors, correlations and missing data. Training: logistic regression and tree ensembles compared. Validation: cross-validated scores on a held-out split.",l:"https://github.com/ZainMushtaq9/heart-disease-prediction"},
{n:"07",t:"Stroke Risk Prediction",f:"health",art:"health",tags:["ML","Healthcare"],s:"EDA: age, glucose, BMI and lifestyle factors; imbalanced target handled. Training: ensemble classifiers. Validation: precision/recall checked on held-out patients.",l:"https://github.com/ZainMushtaq9/stroke-prediction"},
{n:"08",t:"Liver Disease Detection",f:"health",art:"health",tags:["ML","Clinical"],s:"EDA: liver function test values and outliers. Training: classification models on lab features. Validation: cross-validation; feature importance reviewed.",l:"https://github.com/ZainMushtaq9/liver-disease-detection"},
{n:"09",t:"Pneumonia — Chest X-Ray CNN",f:"health",art:"health",tags:["CNN","X-Ray"],s:"EDA: chest X-ray classes and image quality. Training: CNN with augmentation. Validation: held-out X-ray test set; part of the Aiclinix pipeline.",l:"https://github.com/ZainMushtaq9/pneumonia-chest-xray"},
{n:"10",t:"ADNI Brain-Age Modelling",f:"health",art:"health",tags:["ADNI","Neuroimaging"],s:"EDA: ADNI neuroimaging and biomarker variables. Training: brain-age regression models in progress. Validation: experiments in progress; connected to early Alzheimer prediction research.",l:"https://github.com/ZainMushtaq9/adni-brain-age"},
{n:"11",t:"Breast Cancer Classification",f:"health",art:"health",tags:["ML","Diagnostics"],s:"EDA: tumour feature distributions and correlations. Training: SVM and ensemble classifiers. Validation: cross-validated accuracy and confusion matrix.",l:"https://github.com/ZainMushtaq9/breast-cancer-classification"},
{n:"12",t:"Kidney Disease Prediction",f:"health",art:"health",tags:["ML","Clinical"],s:"EDA: kidney function markers and missing values. Training: tree-based classifiers. Validation: held-out split with recall prioritised for screening.",l:"https://github.com/ZainMushtaq9/kidney-disease-prediction"},
{n:"13",t:"Skin Lesion Classification",f:"health",art:"health",tags:["Computer Vision","CNN"],s:"EDA: lesion image classes and balance. Training: fine-tuned CNN. Validation: held-out image test set.",l:"https://github.com/ZainMushtaq9/skin-lesion-classification"},
{n:"14",t:"ECG Arrhythmia Detection",f:"health",art:"health",tags:["Time Series","Signal"],s:"EDA: ECG signal quality and heartbeat classes. Training: sequence classifier on ECG windows. Validation: held-out beats; confusion reviewed by class.",l:"https://github.com/ZainMushtaq9/ecg-arrhythmia-detection"},
{n:"15",t:"Lung Disease — CT Screening",f:"health",art:"health",tags:["CNN","CT"],s:"EDA: CT slices and lesion labels. Training: CNN screening model. Validation: held-out CT split.",l:"https://github.com/ZainMushtaq9/lung-disease-ct"},
{n:"16",t:"Retinal Disease Screening",f:"health",art:"health",tags:["Computer Vision","Fundus"],s:"EDA: fundus images and disease grades. Training: CNN classifier. Validation: held-out fundus test set.",l:"https://github.com/ZainMushtaq9/retinal-disease-screening"},
{n:"17",t:"COVID-19 X-Ray Detection",f:"health",art:"health",tags:["CNN","X-Ray"],s:"EDA: chest X-ray classes for COVID vs normal vs pneumonia. Training: CNN with augmentation. Validation: held-out test split.",l:"https://github.com/ZainMushtaq9/covid-xray-detection"},
/* ---- Data Science & Business ML (9) ---- */
{n:"18",t:"Customer Churn Prediction",f:"data",art:"data",tags:["Churn","XGBoost"],s:"EDA: tenure, charges and service usage; churn rate and imbalance. Training: gradient boosting. Validation: held-out customers; precision/recall for retention targeting.",l:"https://github.com/ZainMushtaq9/customer-churn-97-7"},
{n:"19",t:"Credit Card Fraud Detection",f:"data",art:"data",tags:["Fraud","Imbalanced"],s:"EDA: transaction features; fraud is a tiny minority class. Training: anomaly and supervised models with resampling. Validation: precision/recall on held-out transactions.",l:"https://github.com/ZainMushtaq9/credit-card-fraud-99-99-f1"},
{n:"20",t:"Loan Default Prediction",f:"data",art:"data",tags:["Finance","Classification"],s:"EDA: income, credit history and loan purpose. Training: ensemble classifiers. Validation: cross-validated risk scores.",l:"https://github.com/ZainMushtaq9/loan-default-prediction"},
{n:"21",t:"Employee Attrition Prediction",f:"data",art:"data",tags:["HR","ML"],s:"EDA: satisfaction, tenure and role factors. Training: classification models. Validation: held-out employees; drivers reviewed with feature importance.",l:"https://github.com/ZainMushtaq9/employee-attrition"},
{n:"22",t:"Fake News Detection",f:"data",art:"data",tags:["NLP","Text"],s:"EDA: article text length, sources and labels. Training: TF-IDF + classifier and transformer baseline. Validation: held-out articles.",l:"https://github.com/ZainMushtaq9/fake-news-detection"},
{n:"23",t:"House Price Prediction",f:"data",art:"data",tags:["Regression","EDA"],s:"EDA: price distribution, location and size effects. Training: regularised regression and gradient boosting. Validation: RMSE on held-out houses.",l:"https://github.com/ZainMushtaq9/house-price-prediction"},
{n:"24",t:"Sales Forecasting",f:"data",art:"data",tags:["Time Series","Forecasting"],s:"EDA: seasonality and trend in sales history. Training: time-series models. Validation: rolling-origin forecast error.",l:"https://github.com/ZainMushtaq9/sales-forecasting"},
{n:"25",t:"Sentiment Analysis",f:"data",art:"data",tags:["NLP","Text"],s:"EDA: review text, sentiment labels and class balance. Training: TF-IDF classifier and fine-tuned model. Validation: held-out reviews.",l:"https://github.com/ZainMushtaq9/sentiment-analysis"},
{n:"26",t:"Telecom Churn Analysis",f:"data",art:"data",tags:["EDA","Churn"],s:"EDA: plan, usage and support-call patterns. Training: churn classifier. Validation: held-out subscribers.",l:"https://github.com/ZainMushtaq9/telecom-churn-analysis"},
/* ---- Agriculture AI (4) ---- */
{n:"27",t:"Crop Yield Prediction",f:"agri",art:"agri",tags:["Regression","Agriculture"],s:"EDA: rainfall, soil and season vs yield. Training: regression ensembles. Validation: held-out seasons; error by crop reviewed.",l:"https://github.com/ZainMushtaq9/crop-yield-prediction"},
{n:"28",t:"Plant Disease Detection",f:"agri",art:"agri",tags:["CNN","Leaves"],s:"EDA: leaf image classes and balance. Training: CNN with augmentation. Validation: held-out leaf images.",l:"https://github.com/ZainMushtaq9/plant-disease-detection"},
{n:"29",t:"Wheat Rust Detection",f:"agri",art:"agri",tags:["Computer Vision","Wheat"],s:"EDA: wheat leaf images, rust severity. Training: image classifier. Validation: held-out field images.",l:"https://github.com/ZainMushtaq9/wheat-rust-detection"},
{n:"30",t:"Smart Irrigation — Soil Moisture",f:"agri",art:"agri",tags:["IoT Data","ML"],s:"EDA: soil moisture, temperature and rainfall series. Training: moisture forecasting model. Validation: held-out days; irrigation thresholds reviewed.",l:"https://github.com/ZainMushtaq9/smart-irrigation-soil-moisture"},
/* ---- Cybersecurity ML (4) ---- */
{n:"31",t:"DDoS Attack Detection",f:"cyber",art:"cyber",tags:["Security","Anomaly"],s:"EDA: network traffic features and attack ratios. Training: anomaly and supervised detectors. Validation: held-out traffic; false-positive rate checked.",l:"https://github.com/ZainMushtaq9/ddos-detection"},
{n:"32",t:"SQL Injection Detection",f:"cyber",art:"cyber",tags:["Security","NLP"],s:"EDA: benign vs malicious query patterns. Training: text classifier on query tokens. Validation: held-out queries.",l:"https://github.com/ZainMushtaq9/sql-injection-detection"},
{n:"33",t:"Phishing URL Detection",f:"cyber",art:"cyber",tags:["Security","Classification"],s:"EDA: URL lexical features and labels. Training: classifier on URL features. Validation: held-out URLs.",l:"https://github.com/ZainMushtaq9/phishing-url-detection"},
{n:"34",t:"Network Intrusion Detection",f:"cyber",art:"cyber",tags:["Security","IDS"],s:"EDA: connection records and attack types. Training: intrusion classifier. Validation: held-out connections by attack type.",l:"https://github.com/ZainMushtaq9/network-intrusion-detection"},
/* ---- GenAI / Chatbots / Apps (7) ---- */
{n:"35",t:"SQL Query Agent",f:"genai",art:"genai",tags:["LLM","SQL"],s:"EDA: database schema and example questions. Training: prompt + schema grounding for NL-to-SQL. Validation: manual checks of generated queries at ABIT Consulting.",l:"https://github.com/ZainMushtaq9/sql-query-agent"},
{n:"36",t:"University Helpdesk Bot",f:"genai",art:"genai",tags:["Chatbot","RAG"],s:"EDA: FAQs and student queries. Training: retrieval over university documents. Validation: tested on real student questions at ABIT Consulting.",l:"https://github.com/ZainMushtaq9/university-helpdesk-bot"},
{n:"37",t:"RAG Document QA",f:"genai",art:"genai",tags:["RAG","LLM"],s:"EDA: document chunks and question types. Training: embedding retrieval + grounded answering. Validation: answer accuracy checked against source documents.",l:"https://github.com/ZainMushtaq9/rag-document-qa"},
{n:"38",t:"AI Text Summarizer",f:"genai",art:"genai",tags:["NLP","Summarization"],s:"EDA: article length and summary style. Training: summarization pipeline. Validation: ROUGE-style checks on held-out articles.",l:"https://github.com/ZainMushtaq9/ai-text-summarizer"},
{n:"39",t:"Image Captioning App",f:"genai",art:"genai",tags:["Vision","Captioning"],s:"EDA: image-caption pairs. Training: vision-language captioning model. Validation: held-out images; captions reviewed manually.",l:"https://github.com/ZainMushtaq9/image-captioning-app"},
{n:"40",t:"Voice Assistant (Python)",f:"genai",art:"genai",tags:["Speech","Assistant"],s:"EDA: voice commands and intents. Training: speech-to-text + intent handling. Validation: tested on spoken commands.",l:"https://github.com/ZainMushtaq9/voice-assistant-python"},
{n:"41",t:"AI Resume Analyzer",f:"genai",art:"genai",tags:["NLP","HR Tech"],s:"EDA: resume sections and job descriptions. Training: skill extraction and matching. Validation: checked against manually reviewed resumes.",l:"https://github.com/ZainMushtaq9/ai-resume-analyzer"}
];
const FIELD_LABELS={health:"Healthcare AI",data:"Data Science & Business ML",agri:"Agriculture AI",cyber:"Cybersecurity ML",genai:"GenAI / Chatbots / Apps"};
const FIELD_ORDER=["health","data","agri","cyber","genai"];
const FIELD_DESC={health:"Explainable AI for diagnostics, medical imaging and neurodegenerative disease.",data:"Business ML: churn, fraud, credit risk, forecasting and customer analytics.",agri:"AI for crops, plant health, soil and irrigation.",cyber:"ML for attack detection and network defence.",genai:"LLM apps, chatbots and retrieval-grounded assistants."};
/* Images were generated one per PROJECTS entry, in PROJECTS order:
   pNN.jpg where NN is the project's number (p01 = Aiclinix … p41 = AI Resume Analyzer). */
function imgSrc(p){
  return "assets/img/projects/p"+p.n+".jpg";
}
/* Fallback: hide a missing img so the indigo gradient behind shows. */
function imgFallback(img){
  img.style.display="none";
}
/* Split a project's "EDA: … Training: … Validation: …" summary into its three parts. */
function splitReport(s){
  const parts={eda:"",train:"",val:""};
  const t=s.indexOf("Training:"), v=s.indexOf("Validation:");
  if(t===-1||v===-1){ parts.eda=s.replace(/^EDA:\s*/,""); return parts; }
  parts.eda=s.slice(0,t).replace(/^EDA:\s*/,"").trim();
  parts.train=s.slice(t+9,v).trim();
  parts.val=s.slice(v+11).trim();
  return parts;
}

function cardHTML(p,idx){
  const n=String(idx+1).padStart(2,"0");
  return `<article class="card reveal in" tabindex="0" role="button" data-idx="${idx}" aria-label="View full report: ${p.t}"><div class="card-art ${p.art}"><img class="kb${idx%2?" kb-alt":""}" src="${imgSrc(p)}" alt="${p.t} — project illustration" loading="lazy" onerror="imgFallback(this)"></div>
  <div class="card-body"><h4><span class="num">${p.n} / 41</span>${p.t}</h4>
  <div>${p.tags.map(t=>`<span class="pill">${t}</span>`).join("")}</div>
  <p>${p.s}</p><button type="button" class="report-link" data-idx="${idx}">View full report &rarr;</button><a href="${p.l}" target="_blank" rel="noopener">View on GitHub &rarr;</a></div></article>`;
}
function renderProjects(){
  const host=document.getElementById("project-fields"); if(!host) return;
  /* If the page already has the static .project-cats div (see index.html body),
     use it and do not generate a second nav. Otherwise generate .cat-nav. */
  const hasStaticCats=!!document.querySelector(".project-cats");
  const nav=hasStaticCats?"":`<div class="cat-nav" role="group" aria-label="Filter projects by field">`+
    `<button type="button" class="cat-chip active" data-field="all">All &middot; 41</button>`+
    FIELD_ORDER.map((f,i)=>`<button type="button" class="cat-chip" data-field="${f}">${String(i+1).padStart(2,"0")} &middot; ${FIELD_LABELS[f]} &middot; ${PROJECTS.filter(p=>p.f===f).length}</button>`).join("")+
    `</div>`;
  host.innerHTML=nav+FIELD_ORDER.map((f,i)=>{
    const items=PROJECTS.filter(p=>p.f===f);
    return `<section class="field-section" id="field-${f}" data-field="${f}" aria-label="${FIELD_LABELS[f]}">
    <div class="field-head"><span class="field-num">${String(i+1).padStart(2,"0")}</span><div class="field-title"><h3>${FIELD_LABELS[f]}</h3><p>${FIELD_DESC[f]}</p></div><span class="count">${items.length} projects</span></div>
    <div class="grid">${items.map(p=>cardHTML(p,PROJECTS.indexOf(p))).join("")}</div></section>`;
  }).join("");
  ensureDetailShell();
  /* whole-card click / keyboard opens the detail view; the GitHub link inside keeps working */
  host.addEventListener("click",e=>{
    if(e.target.closest("a")) return;
    const card=e.target.closest(".card");
    if(card) openDetail(parseInt(card.dataset.idx,10),card);
  });
  host.addEventListener("keydown",e=>{
    if(e.key!=="Enter"&&e.key!==" ") return;
    const card=e.target.closest(".card");
    if(card&&e.target===card){ e.preventDefault(); openDetail(parseInt(card.dataset.idx,10),card); }
  });
}
/* Category filter: chip scrolls to its section and shows only that section; All shows all. */
let activeFilter="all";
function setFilter(f,scroll){
  activeFilter=f;
  document.querySelectorAll(".cat-chip").forEach(b=>b.classList.toggle("active",b.dataset.field===f));
  document.querySelectorAll(".field-section").forEach(s=>s.classList.toggle("hidden",!(f==="all"||s.dataset.field===f)));
  if(scroll&&f!=="all"){ const sec=document.getElementById("field-"+f); if(sec) sec.scrollIntoView({behavior:"smooth",block:"start"}); }
}
function initCategoryFilter(){
  document.addEventListener("click",e=>{
    const btn=e.target.closest(".cat-chip"); if(!btn) return;
    if(!btn.closest(".project-cats")&&!btn.closest("#project-fields")) return;
    setFilter(btn.dataset.field,true);
  });
}

/* ---------- project detail view (same site, overlay) ---------- */
let detailEl=null,lastCard=null,lastScrollY=0;
function ensureDetailShell(){
  if(document.getElementById("projectDetail")) return;
  const d=document.createElement("div");
  d.id="projectDetail"; d.className="detail"; d.hidden=true;
  d.setAttribute("role","dialog"); d.setAttribute("aria-modal","true"); d.setAttribute("aria-labelledby","detailTitle");
  d.innerHTML=`<button type="button" class="detail-backdrop" aria-label="Close project report"></button>
  <div class="detail-panel">
    <button type="button" class="detail-close" id="detailClose" aria-label="Close project report">&times;</button>
    <div class="detail-art" id="detailArt"></div>
    <div class="detail-body">
      <span class="detail-field" id="detailField"></span>
      <h2 id="detailTitle"></h2>
      <p class="lede" id="detailLede"></p>
      <ul class="tags" id="detailTags"></ul>
      <div class="detail-sec"><h3>Exploratory Data Analysis (EDA)</h3><p id="detailEda"></p></div>
      <div class="detail-sec"><h3>Model Training</h3><p id="detailTrain"></p></div>
      <div class="detail-sec"><h3>Validation</h3><p id="detailVal"></p></div>
      <div class="detail-actions">
        <button type="button" class="detail-back" id="detailBack">&larr; Back to projects</button>
        <a class="btn btn-solid" id="detailGh" href="https://github.com/ZainMushtaq9?tab=repositories" target="_blank" rel="noopener">View on GitHub &rarr;</a>
      </div>
    </div>
  </div>`;
  document.body.appendChild(d);
  d.querySelector(".detail-backdrop").addEventListener("click",closeDetail);
  d.querySelector("#detailClose").addEventListener("click",closeDetail);
  d.querySelector("#detailBack").addEventListener("click",closeDetail);
}
function openDetail(idx,card){
  const p=PROJECTS[idx]; if(!p) return;
  ensureDetailShell();
  const r=splitReport(p.s);
  detailEl=document.getElementById("projectDetail");
  lastCard=card||null; lastScrollY=window.scrollY;
  document.getElementById("detailArt").innerHTML=`<img src="${imgSrc(p)}" alt="${p.t} — project illustration" onerror="this.style.display='none'">`;
  document.getElementById("detailTitle").textContent=p.t;
  document.getElementById("detailField").textContent=FIELD_LABELS[p.f];
  document.getElementById("detailLede").textContent=p.s;
  document.getElementById("detailTags").innerHTML=p.tags.map(t=>`<li>${t}</li>`).join("");
  document.getElementById("detailEda").textContent=r.eda;
  document.getElementById("detailTrain").textContent=r.train;
  document.getElementById("detailVal").textContent=r.val;
  document.getElementById("detailGh").href=p.l;
  detailEl.hidden=false;
  document.body.style.overflow="hidden";
  detailEl.scrollTop=0;
  document.getElementById("detailClose").focus();
}
function closeDetail(){
  if(!detailEl||detailEl.hidden) return;
  detailEl.hidden=true;
  document.body.style.overflow="";
  setFilter(activeFilter,false);
  window.scrollTo(0,lastScrollY);
  if(lastCard){ lastCard.focus(); lastCard=null; }
}

/* typewriter roles */
const ROLES=["ML Engineer","Data Scientist","Healthcare AI Researcher","Python & Flask Developer"];
let ri=0,ci=0,del=false;
function typeRole(){
  const el=document.getElementById("role-text"); if(!el) return;
  const word=ROLES[ri];
  el.textContent=word.slice(0,ci);
  if(!del){ ci++; if(ci>word.length){ del=true; setTimeout(typeRole,1600); return; } }
  else { ci--; if(ci===0){ del=false; ri=(ri+1)%ROLES.length; } }
  setTimeout(typeRole, del?32:70);
}

/* counters */
function animateCounters(){
  document.querySelectorAll("[data-count]").forEach(el=>{
    const target=parseFloat(el.dataset.count), dec=el.dataset.dec?1:0, suffix=el.dataset.suffix||"";
    let start=null;
    function step(ts){ if(!start) start=ts; const p=Math.min((ts-start)/1400,1);
      el.textContent=(target*p).toFixed(dec)+suffix; if(p<1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  });
}

/* scroll reveal + language bars */
function initReveal(){
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); }
  }),{threshold:.12});
  document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
  const bars=document.querySelectorAll(".bar i");
  const bo=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){ e.target.style.width=e.target.dataset.w+"%"; bo.unobserve(e.target); }
  }),{threshold:.5});
  bars.forEach(b=>bo.observe(b));
}

/* intro: big photo -> nav logo */
function initIntro(){
  const intro=document.getElementById("intro");
  if(!intro) return;
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){ intro.remove(); return; }
  setTimeout(()=>intro.classList.add("done"),1800);
  setTimeout(()=>intro.remove(),2400);
}

document.addEventListener("DOMContentLoaded",()=>{
  renderProjects(); initCategoryFilter(); typeRole(); animateCounters(); initReveal(); initIntro();
  document.addEventListener("keydown",e=>{ if(e.key==="Escape") closeDetail(); });
});
