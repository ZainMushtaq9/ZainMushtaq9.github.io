/* Original JS for Portfolio v2 — written fresh. No code reused. */
const PROJECTS = [
/* ---- Healthcare AI (7) ---- */
{n:"01",t:"Aiclinix — Multi-Disease Detection",f:"health",art:"health",slug:"aiclinix-multi-disease-detection",img:"p01.jpg",tags:["Python", "Flask", "CNN"],s:"Thesis system predicting heart disease, stroke, liver disease, pneumonia and diabetes from clinical inputs. EDA-driven feature checks per disease, served through a Flask API for real-time diagnostics; its performance is not independently verified.",l:"https://github.com/ZainMushtaq9/Aiclinix"},
{n:"02",t:"Heart Disease Prediction",f:"health",art:"health",slug:"heart-disease-prediction",img:"p06.jpg",tags:["Scikit-learn", "Classification"],s:"EDA on clinical risk factors, model comparison with cross-validation, and held-out evaluation of the strongest classifier for early heart-disease risk.",l:"https://github.com/ZainMushtaq9?tab=repositories"},
{n:"03",t:"Gallstone Risk Prediction",f:"health",art:"health",slug:"gallstone-risk-prediction",img:"p04.jpg",tags:["NHANES", "XGBoost"],s:"Clinical and lab features modelled for gallstone risk; the manuscript draft reports held-out AUROC 0.76 and accuracy 83.38% at the sensitivity ≥ 0.40 threshold and is under supervisor review.",l:"https://github.com/ZainMushtaq9?tab=repositories"},
{n:"04",t:"Brain-Age Estimation (ADNI)",f:"health",art:"health",slug:"brain-age-estimation-adni",img:"brain-age-workflow-diagram.svg",tags:["ADNI", "Neuroimaging"],s:"In-progress deep-learning study estimating brain age from ADNI MRI data, exploring the brain-age gap as an early Alzheimer's signal.",l:"https://github.com/ZainMushtaq9?tab=repositories"},
{n:"05",t:"Skin Disease Classification",f:"health",art:"health",slug:"skin-disease-classification",img:"p52.jpg",tags:["Scikit-learn", "Classification"],s:"ExtraTrees on 59 hand-crafted features classifies 23 skin disease classes — test accuracy 0.3736 (n = 3,381), macro-F1 0.3351. No model reaches 90%.",l:"https://github.com/ZainMushtaq9/skin-disease-classification"},
{n:"06",t:"Facial Skin Conditions Classification",f:"health",art:"health",slug:"facial-skin-conditions-classification",img:"p53.jpg",tags:["SVM", "Healthcare"],s:"SVM (RBF, C=10) on 27 hand-crafted features classifies six facial skin conditions — test accuracy 0.8555 (n = 533), macro-F1 0.8262. No model reaches 90%.",l:"https://github.com/ZainMushtaq9/facial-skin-conditions-classification"},
{n:"07",t:"Synthetic Clinical Conversations Benchmark",f:"health",art:"art-health",slug:"tonicai-clinical-conversations",img:"tonicai-clinical-conversations.jpg",tags:["TF-IDF", "NLP"],s:"TF-IDF classifiers memorise the train renderer (train accuracy 1.0) and collapse cross-generator on synthetic clinical conversations, while a rule-based extractor reaches F1 0.6915 but misses attribute-level counterfactual flips.",l:"https://github.com/ZainMushtaq9/tonicai-clinical-conversations"},
/* ---- Data Science & Business ML (8) ---- */
{n:"08",t:"Satellite Land Cover Classification",f:"data",art:"data",slug:"satellite-land-cover-classification",img:"p54.jpg",tags:["XGBoost", "Remote Sensing"],s:"Sentinel-2 land-cover classification with regularised XGBoost — 0.9673 test accuracy on 367 grouped hold-out patches, macro-F1 0.9677.",l:"https://github.com/ZainMushtaq9/satellite-land-cover-classification"},
{n:"09",t:"Insider Trading Buy vs Sell Prediction",f:"data",art:"data",slug:"insider-trading-buy-vs-sell-prediction",img:"p55.jpg",tags:["XGBoost", "Finance"],s:"Predicting whether an insider filing is a buy or a sell — XGBoost scores 0.8419 test accuracy and ROC-AUC 0.9371 on 31,930 time-based hold-out filings.",l:"https://github.com/ZainMushtaq9/insider-trading-buy-vs-sell-prediction"},
{n:"10",t:"SEC Company Restatement Prediction",f:"data",art:"data",slug:"sec-company-restatement-prediction",img:"p56.jpg",tags:["XGBoost", "Finance"],s:"Predicting SEC company restatements from as-filed fundamentals — XGBoost scores 0.8627 test accuracy and ROC-AUC 0.9438 on 20,787 held-out company-years.",l:"https://github.com/ZainMushtaq9/sec-company-restatement-prediction"},
{n:"11",t:"3GPP Telecom Knowledge Graph",f:"data",art:"art-data",slug:"3gpp-telecom-knowledge-graph",img:"3gpp-telecom-knowledge-graph.jpg",tags:["Knowledge Graph", "TransE"],s:"First link-prediction and two-hop QA benchmark on the GSMA 3GPP Release 19 telecom knowledge graph: TransE reaches test MRR 0.0741, but relation labels add only ~0.002 MRR and a TF-IDF baseline wins the QA task.",l:"https://github.com/ZainMushtaq9/3gpp-telecom-knowledge-graph"},
{n:"12",t:"Indonesia Village Development Index (IDM)",f:"data",art:"art-data",slug:"idm-indonesia-village-development",img:"idm-indonesia-village-development.jpg",tags:["Satellite Embeddings", "XGBoost"],s:"Predicting Indonesia's village development index for 67,554 villages from satellite embeddings and geospatial covariates reaches test R² 0.4537 — but a province-only model already scores 0.3106 and embeddings add only +0.0058 R².",l:"https://github.com/ZainMushtaq9/idm-indonesia-village-development"},
{n:"13",t:"WRI Power Plant Knowledge Graph",f:"data",art:"art-data",slug:"wri-power-plant-knowledge-graph",img:"wri-power-plant-knowledge-graph.jpg",tags:["Knowledge Graph", "Classification"],s:"On 33,397 power plants, tabular HistGradientBoosting predicts 14-class primary fuel at 0.9316 test accuracy and knowledge-graph features do not help (−0.0057); the headline is largely a capacity-factor mapping.",l:"https://github.com/ZainMushtaq9/wri-power-plant-knowledge-graph"},
{n:"14",t:"UK EPC Energy Ratings Prediction",f:"data",art:"art-data",slug:"uk-epc-energy-ratings",img:"uk-epc-energy-ratings.jpg",tags:["XGBoost", "Classification"],s:"Direct 7-class EPC-band prediction on 200,000 England and Wales homes reaches 0.7296 test accuracy (XGBoost, CV-selected; LightGBM 0.7439 on test), with a measured drift penalty and a large fuel subgroup gap.",l:"https://github.com/ZainMushtaq9/uk-epc-energy-ratings"},
{n:"15",t:"Hungarian Hotel Origin–Destination Flows",f:"data",art:"art-data",slug:"hungarian-hotel-od-flow",img:"hungarian-hotel-od-flow.jpg",tags:["Random Forest", "Classification"],s:"First ML benchmark on the Hungarian KSH hotel origin–destination panel: a regularised random forest predicts high-flow years at 0.9390 held-out test accuracy (2023–2025), beating the pair-majority baseline by 2 rows.",l:"https://github.com/ZainMushtaq9/hungarian-hotel-od-flow"},
/* ---- Agriculture AI (4) ---- */
{n:"16",t:"Papaya Ripeness Classification",f:"agri",art:"agri",slug:"papaya-ripeness-classification",img:"p57.jpg",tags:["LightGBM", "Agriculture"],s:"LightGBM on 59 hand-crafted colour and texture features classifies ripe and unripe papaya photos — test accuracy 0.9597 (n = 745), ROC-AUC 0.9909, grouped split.",l:"https://github.com/ZainMushtaq9/papaya-ripeness-classification"},
{n:"17",t:"Mango Leaf Disease Classification",f:"agri",art:"agri",slug:"mango-leaf-disease-classification",img:"p58.jpg",tags:["Scikit-learn", "Agriculture"],s:"Logistic regression on 50 hand-crafted features classifies six mango leaf disease classes — test accuracy 0.7654 (n = 827), macro-F1 0.7413. 90% was not honestly reachable.",l:"https://github.com/ZainMushtaq9/mango-leaf-disease-classification"},
{n:"18",t:"Cotton Leaf Disease Classification",f:"agri",art:"agri",slug:"cotton-leaf-disease-classification",img:"p59.jpg",tags:["Random Forest", "Agriculture"],s:"Random forest on 227 hand-crafted features classifies five cotton leaf disease classes — test accuracy 0.9191 (n = 173), macro-F1 0.9203.",l:"https://github.com/ZainMushtaq9/cotton-leaf-disease-classification"},
{n:"19",t:"Morocco Drought Forecasting (SPI-12)",f:"agri",art:"art-agri",slug:"morocco-drought-forecasting",img:"morocco-drought-forecasting.jpg",tags:["SPI-12", "Forecasting"],s:"Autoregressive ridge on 8 SPI-12 lags forecasts Morocco drought one month ahead at test R² 0.8767 across 75 provinces; skill collapses by 12 months (−0.6195), and simple persistence beats every learned model on drought-event F1.",l:"https://github.com/ZainMushtaq9/morocco-drought-forecasting"},
/* ---- Cybersecurity ML (1) ---- */
{n:"20",t:"Zero-Trust Network Scoring",f:"cyber",art:"cyber",slug:"zero-trust-network-scoring",img:"p38.jpg",tags:["Security", "Zero-Trust"],s:"Network flows classified as normal or attack, with per-service and per-flow trust scores and a quarantine rule.",l:"https://github.com/ZainMushtaq9?tab=repositories"},
/* ---- GenAI / Chatbots / Apps (5) ---- */
{n:"21",t:"SQL Query Agent",f:"genai",art:"genai",slug:"sql-query-agent",img:"p35.jpg",tags:["LLM", "SQL"],s:"Natural-language-to-SQL agent built at ABIT Consulting: intent parsing, schema-aware query generation, and validation against live databases.",l:"https://github.com/ZainMushtaq9?tab=repositories"},
{n:"22",t:"University Helpdesk Bot",f:"genai",art:"genai",slug:"university-helpdesk-bot",img:"p36.jpg",tags:["Chatbot", "RAG"],s:"Chatbot answering student queries for education clients, with intent training and fallback handling tested on real question sets.",l:"https://github.com/ZainMushtaq9?tab=repositories"},
{n:"23",t:"ERP/MRP Automation Assistant",f:"genai",art:"genai",slug:"erp-mrp-automation-assistant",img:"erp-mrp-automation-assistant.jpg",tags:["Automation", "Python"],s:"Workflow automation and assistant features for ERP/MRP processes, contributing to a +20% efficiency improvement at ABIT Consulting.",l:"https://github.com/ZainMushtaq9?tab=repositories"},
{n:"24",t:"Aiclinix Web Application",f:"genai",art:"genai",slug:"aiclinix-web-application",img:"p01.jpg",tags:["Flask", "Web App"],s:"The Flask web app behind the thesis: multi-disease prediction forms, model APIs and result dashboards in one deployable system.",l:"https://github.com/ZainMushtaq9/Aiclinix"},
{n:"25",t:"AI Study Assistant Chatbot",f:"genai",art:"genai",slug:"ai-study-assistant-chatbot",img:"ai-study-assistant-chatbot.jpg",tags:["GenAI", "Gemini"],s:"Gemini-powered study assistant concept answering course questions, built and tested with educator workflows.",l:"https://github.com/ZainMushtaq9?tab=repositories"},
];
const FIELD_LABELS={health:"Healthcare AI",data:"Data Science & Business ML",agri:"Agriculture AI",cyber:"Cybersecurity ML",genai:"GenAI, Chatbots & Apps"};
const FIELD_ORDER=["health","data","agri","cyber","genai"];
const FIELD_DESC={health:"Explainable AI for diagnostics, medical imaging, clinical text and neurodegenerative disease.",data:"Knowledge graphs, satellite and geospatial ML, finance and business analytics.",agri:"AI for crops, plant health, soil, irrigation and drought forecasting.",cyber:"ML for attack detection and network defence.",genai:"LLM apps, chatbots and retrieval-grounded assistants."};
/* Project image file (IMG_MAP in index.html); one file per project. */
function imgSrc(p){
  return "https://raw.githubusercontent.com/ZainMushtaq9/ZainMushtaq9/main/assets/website-images/assets/img/projects/"+p.img;
}
/* Fallback: hide a missing img so the solid colour behind shows. */
function imgFallback(img){
  img.style.display="none";
}
function cardHTML(p,idx){
  const n=String(idx+1).padStart(2,"0");
  return `<article class="card reveal in" data-idx="${idx}"><a class="card-link" href="projects/${p.slug}.html" aria-label="View full report: ${p.t}"><div class="card-art ${p.art}"><img src="${imgSrc(p)}" alt="${p.t}, ${FIELD_LABELS[p.f]} project by Muhammad Zain Mushtaq" loading="lazy" decoding="async" onerror="imgFallback(this)"></div>
  <div class="card-body"><h4><span class="num">${p.n} / 25</span>${p.t}</h4>
  <div>${p.tags.map(t=>`<span class="pill">${t}</span>`).join("")}</div>
  <p>${p.s}</p><span class="report-link">View full report &rarr;</span></div></a><a class="gh" href="${p.l}" target="_blank" rel="noopener">View on GitHub &rarr;</a></article>`;
}
function renderProjects(){
  const host=document.getElementById("project-fields"); if(!host) return;
  /* If the page already has the static .project-cats div (see index.html body),
     use it and do not generate a second nav. Otherwise generate .cat-nav. */
  const hasStaticCats=!!document.querySelector(".project-cats");
  const nav=hasStaticCats?"":`<div class="cat-nav" role="group" aria-label="Filter projects by field">`+
    `<button type="button" class="cat-chip active" data-field="all">All &middot; 25</button>`+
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
