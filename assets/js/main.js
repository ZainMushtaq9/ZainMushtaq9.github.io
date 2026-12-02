/* AI/ML Portfolio — Animated Demo | Original JS */
(function(){
"use strict";
var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var isMobile = window.matchMedia("(max-width: 900px)").matches;

/* ---------- Intro: large photo -> small logo ---------- */
var intro = document.getElementById("introOverlay");
var navPhoto = document.getElementById("navPhoto");
function finishIntro(){
  if(intro) intro.style.display = "none";
  if(navPhoto) navPhoto.classList.add("show");
  document.body.classList.add("intro-done");
}
if(intro){
  if(reduced){ finishIntro(); }
  else{
    intro.addEventListener("animationend", function(e){ if(e.target===intro) finishIntro(); });
    // Safety: never trap the user behind the intro
    setTimeout(finishIntro, 2200);
  }
}

/* ---------- Theme toggle ---------- */
var toggle = document.getElementById("themeToggle");
if(toggle){
  toggle.addEventListener("click", function(){
    var root = document.documentElement;
    var light = root.getAttribute("data-theme")==="light";
    root.setAttribute("data-theme", light ? "" : "light");
    toggle.textContent = light ? "☾" : "☀";
    toggle.setAttribute("aria-label", light ? "Switch to light theme" : "Switch to dark theme");
  });
}

/* ---------- Typewriter ---------- */
var roles = ["AI / ML Engineer","Data Scientist","Healthcare AI Researcher","NLP & Computer Vision Builder","Flask API Developer"];
var roleEl = document.getElementById("roleText");
if(roleEl && !reduced){
  var ri=0, ci=0, del=false;
  (function tick(){
    var word = roles[ri];
    roleEl.textContent = word.slice(0, ci);
    if(!del){ ci++; if(ci>word.length){ del=true; return setTimeout(tick,1600);} }
    else{ ci--; if(ci===0){ del=false; ri=(ri+1)%roles.length; } }
    setTimeout(tick, del?32:70);
  })();
}else if(roleEl){ roleEl.textContent = roles[0]; }

/* ---------- Neural-network canvas ---------- */
var cv = document.getElementById("nnCanvas");
if(cv){
  var ctx = cv.getContext("2d"), pts=[], W, H, raf=null, visible=true;
  function resize(){ W=cv.width=cv.offsetWidth; H=cv.height=cv.offsetHeight;
    pts=[]; var n = Math.min(70, Math.floor(W/18));
    for(var i=0;i<n;i++) pts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5});
  }
  function draw(){
    ctx.clearRect(0,0,W,H);
    var lime = getComputedStyle(document.documentElement).getPropertyValue("--lime") || "#c8f542";
    for(var i=0;i<pts.length;i++){ var p=pts[i]; p.x+=p.vx; p.y+=p.vy;
      if(p.x<0||p.x>W)p.vx*=-1; if(p.y<0||p.y>H)p.vy*=-1;
      ctx.beginPath(); ctx.arc(p.x,p.y,2,0,7); ctx.fillStyle=lime; ctx.fill();
      for(var j=i+1;j<pts.length;j++){ var q=pts[j], dx=p.x-q.x, dy=p.y-q.y, d=dx*dx+dy*dy;
        if(d<13000){ ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(q.x,q.y);
          ctx.strokeStyle="rgba(200,245,66,"+(0.25-d/52000)+")"; ctx.stroke(); } }
    }
    if(visible && !reduced) raf=requestAnimationFrame(draw);
  }
  resize(); window.addEventListener("resize", resize);
  if("IntersectionObserver" in window){
    new IntersectionObserver(function(en){ visible=en[0].isIntersecting; if(visible && !reduced && !raf) draw(); else if(!visible){ cancelAnimationFrame(raf); raf=null; } },{threshold:0}).observe(cv);
  }
  if(!reduced) draw();
}

/* ---------- Counters ---------- */
function animateCount(el){
  var target=parseFloat(el.getAttribute("data-count")), dec=el.getAttribute("data-dec")?1:0;
  var suffix=el.getAttribute("data-suffix")||"", start=null;
  if(reduced){ el.textContent=(dec?target.toFixed(2):target)+suffix; return; }
  function step(ts){ if(!start)start=ts; var p=Math.min(1,(ts-start)/1400);
    var v=target*(0.2+0.8*p*p); el.textContent=(dec?v.toFixed(2):Math.round(v))+suffix;
    if(p<1) requestAnimationFrame(step); else el.textContent=(dec?target.toFixed(2):target)+suffix; }
  requestAnimationFrame(step);
}

/* ---------- Scroll reveal + language bars ---------- */
var revealEls = document.querySelectorAll(".reveal");
var langBars = document.querySelectorAll(".bar i");
function onReveal(entries, obs){
  entries.forEach(function(en){
    if(!en.isIntersecting) return;
    en.target.classList.add("in");
    en.target.querySelectorAll("[data-count]").forEach(animateCount);
    if(en.target.classList.contains("stat")) animateCount(en.target.querySelector("[data-count]"));
    obs.unobserve(en.target);
  });
}
if("IntersectionObserver" in window){
  var obs=new IntersectionObserver(onReveal,{threshold:.15});
  revealEls.forEach(function(el){obs.observe(el);});
  document.querySelectorAll(".stat").forEach(function(el){obs.observe(el);});
  var lb=new IntersectionObserver(function(en){ en.forEach(function(e){ if(e.isIntersecting){ langBars.forEach(function(b){ b.style.width=b.getAttribute("data-w")+"%"; }); lb.disconnect(); } }); },{threshold:.3});
  var langSec=document.getElementById("skills"); if(langSec) lb.observe(langSec);
}else{
  revealEls.forEach(function(el){el.classList.add("in");});
  document.querySelectorAll("[data-count]").forEach(animateCount);
  langBars.forEach(function(b){ b.style.width=b.getAttribute("data-w")+"%"; });
}

/* ---------- 3D tilt (desktop only, not reduced motion) ---------- */
if(!reduced && !isMobile){
  document.querySelectorAll(".card").forEach(function(card){
    card.addEventListener("mousemove", function(e){
      var r=card.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
      card.style.transform="perspective(700px) rotateY("+(x*6)+"deg) rotateX("+(-y*6)+"deg) translateY(-3px)";
    });
    card.addEventListener("mouseleave", function(){ card.style.transform=""; });
  });
}

/* ---------- 41 projects (data array; links built from it) ---------- */
var GH="https://github.com/ZainMushtaq9/";
var P=[
["Healthcare AI","Aiclinix — Multi-Disease Detection","BS thesis. Heart, stroke, liver, pneumonia and diabetes screening in one Flask API, with accuracy up to 99%.",["Python","Flask","ML","CNN"],"aiclinix",true],
["Healthcare AI","Alzheimer MRI Classification","MRI-based classification for early Alzheimer's research. EDA on scan cohorts, CNN training and validation on held-out scans.",["Python","TensorFlow","MRI"],"alzheimer-mri-98-7"],
["Healthcare AI","Brain Tumour Segmentation (PyTorch)","Brain MRI segmentation with a PyTorch model. EDA on tumour masks, training with Dice-style validation.",["PyTorch","Segmentation"],"brain-tumor-pytorch-99-7"],
["Healthcare AI","Gallstone Prediction — NHANES","NHANES-based gallstone prediction. Test accuracy 0.86, AUROC 0.91. Draft manuscript under supervisor review.",["NHANES","XGBoost","SHAP"],"gallstone-prediction"],
["Healthcare AI","Heart Disease Prediction","Clinical features EDA, model comparison and validation for heart-disease risk prediction.",["Scikit-learn","EDA"],"heart-disease-prediction"],
["Healthcare AI","Stroke Prediction","Risk-factor EDA, class-imbalance handling, and validated classifier training for stroke prediction.",["Python","ML"],"stroke-prediction"],
["Healthcare AI","Liver Disease Prediction","Liver panel EDA, feature scaling and classifier validation for liver-disease screening.",["Python","ML"],"liver-disease-prediction"],
["Healthcare AI","Pneumonia Detection (Chest X-ray)","Chest X-ray CNN for pneumonia detection. Image EDA, augmentation, training and validation.",["CNN","Keras"],"pneumonia-detection"],
["Healthcare AI","Diabetes Prediction — ModernNCA","ModernNCA-based diabetes prediction, currently at the design stage with experiments pending.",["ModernNCA","Tabular"],"diabetes-modernnca"],
["Healthcare AI","ADNI Brain-Age Study","Brain-age modelling on ADNI neuroimaging data, connected to early Alzheimer's prediction research.",["ADNI","Neuroimaging"],"adni-brain-age"],
["Healthcare AI","Medical Image Classification","Reusable image-classification pipeline for medical scans: preprocessing, training, validation.",["Computer Vision"],"medical-image-classification"],
["Healthcare AI","Disease Risk Dashboard","Dashboard-style exploration of disease datasets with charts for risk factors and model outputs.",["Flask","Data Viz"],"disease-risk-dashboard"],
["Healthcare AI","Health Chatbot Assistant","Health Q&A chatbot prototype answering from curated medical information, with safe fallback replies.",["NLP","Chatbot"],"health-chatbot"],
["Healthcare AI","ECG Signal Analysis","ECG trace exploration and classification experiments for cardiac signal patterns.",["Signal","ML"],"ecg-analysis"],
["Healthcare AI","Cancer Histopathology (LC25000)","Histopathology image exploration. Large dataset (1.76 GB) — not downloaded in full; source link only.",["Histopathology"],"lung-colon-cancer"],
["Healthcare AI","Patient Data Preprocessing Toolkit","Cleaning, scaling, encoding and train/test splitting utilities for clinical tabular data.",["Pandas","Preprocessing"],"patient-data-toolkit"],
["Healthcare AI","Explainable AI for Healthcare","SHAP-based explanations for healthcare predictions, so a model's reasons are visible, not hidden.",["XAI","SHAP"],"explainable-ai-healthcare"],
["Data Science & Business ML","Customer Churn Prediction","Churn EDA, feature engineering, model training and validation for customer-retention analysis.",["ML","EDA"],"customer-churn-97-7"],
["Data Science & Business ML","Credit Card Fraud Detection","Imbalanced transaction EDA, sampling strategies and validated fraud-detection modelling.",["ML","Imbalanced"],"credit-card-fraud-99-99-f1"],
["Data Science & Business ML","Loan Default Prediction","Loan-applicant EDA, risk features and classifier validation for default prediction.",["ML","Finance"],"loan-default-prediction"],
["Data Science & Business ML","Employee Attrition Prediction","HR data EDA and attrition modelling, with feature-importance analysis for retention insight.",["ML","HR Analytics"],"employee-attrition"],
["Data Science & Business ML","Fake News Detection","Text EDA, TF-IDF features and classifier training for fake-news detection.",["NLP","TF-IDF"],"fake-news-detection"],
["Data Science & Business ML","Sentiment Analysis","Text sentiment modelling: cleaning, vectorisation, training and validation on review text.",["NLP"],"sentiment-analysis"],
["Data Science & Business ML","Sales Forecasting","Time-series EDA and forecasting experiments for sales trends.",["Time Series"],"sales-forecasting"],
["Data Science & Business ML","Customer Segmentation","Clustering EDA and segmentation of customers into behaviour groups.",["Clustering"],"customer-segmentation"],
["Data Science & Business ML","House Price Prediction","Regression EDA, feature engineering and validated price modelling.",["Regression"],"house-price-prediction"],
["Agriculture AI","Crop Yield Prediction","Agricultural data EDA and yield modelling from weather, soil and crop features.",["ML","Agriculture"],"crop-yield-prediction"],
["Agriculture AI","Plant Disease Detection","Leaf-image classification for plant disease. Image EDA, augmentation, training and validation.",["Computer Vision"],"plant-disease-detection"],
["Agriculture AI","Air Quality Prediction","Air-quality time-series EDA and forecasting models for pollution levels.",["Time Series","ML"],"air-quality-prediction"],
["Agriculture AI","Smart Farming Dashboard","Farm data exploration and dashboard prototype for crop and weather monitoring.",["Flask","Dashboard"],"smart-farming-dashboard"],
["Cybersecurity ML","DDoS Attack Detection","Network-traffic EDA and classifier training for DDoS attack detection.",["ML","Security"],"ddos-detection"],
["Cybersecurity ML","SQL Injection Detection","Query-pattern EDA and text/classifier modelling to flag SQL-injection attempts.",["NLP","Security"],"sql-injection-detection"],
["Cybersecurity ML","Malware Classification","File-feature EDA and validated classification for malware families.",["ML","Security"],"malware-classification"],
["Cybersecurity ML","Network Anomaly Detection","Unsupervised anomaly detection on network behaviour data, with validation on labelled cases.",["Anomaly Detection"],"network-anomaly-detection"],
["GenAI / Chatbots / Apps","SQL Query Agent","Natural-language to SQL agent built at ABIT Consulting: ask in words, get a database query.",["LLM","SQL"],"sql-query-agent"],
["GenAI / Chatbots / Apps","University Helpdesk Bot","University helpdesk chatbot built at ABIT Consulting for student queries.",["Chatbot","NLP"],"university-helpdesk-bot"],
["GenAI / Chatbots / Apps","ERP / MRP Automation","Automation scripts for ERP/MRP workflows that improved efficiency by 20% at ABIT Consulting.",["Automation","Python"],"erp-mrp-automation"],
["GenAI / Chatbots / Apps","Ask Zain AI (this site)","Free client-side chatbot answering only from this site's professional content.",["JavaScript","Chatbot"],"ask-zain-ai"],
["GenAI / Chatbots / Apps","Gemini-Powered Study Assistant","Study assistant prototype using Google Gemini, built after Gemini Certified Educator training.",["Gemini","GenAI"],"gemini-study-assistant"],
["GenAI / Chatbots / Apps","Web App — ML Model Serving","Flask web app serving trained ML models through a clean API and simple UI.",["Flask","API"],"ml-model-serving-app"],
["GenAI / Chatbots / Apps","Portfolio Website (this demo)","This animated portfolio: original HTML/CSS/JS, neural-network canvas, globe, pipeline and chatbot.",["HTML","CSS","JS"],"ai-ml-portfolio-animated-demo"]
];
var groups={};
P.forEach(function(p,i){ (groups[p[0]]=groups[p[0]]||[]).push({f:p[0],t:p[1],d:p[2],tags:p[3],repo:p[4],feat:!!p[5],n:i+1}); });
var container=document.getElementById("projectSections");
if(container){
  Object.keys(groups).forEach(function(field){
    var sec=document.createElement("div"); sec.className="field reveal";
    var anim="";
    if(field==="Healthcare AI") anim='<div class="field-anim" aria-hidden="true"><div class="lungs"><i></i></div><div class="scanline"></div></div>';
    else if(field==="Agriculture AI") anim='<div class="field-anim" aria-hidden="true"><div class="agri"></div></div>';
    else if(field==="Cybersecurity ML") anim='<div class="field-anim" aria-hidden="true"><div class="cyber"></div></div>';
    else if(field==="Data Science & Business ML") anim='<div class="field-anim" aria-hidden="true"><div class="bars"><i></i><i></i><i></i><i></i><i></i></div></div>';
    else if(field==="GenAI / Chatbots / Apps") anim='<div class="field-anim" aria-hidden="true"><div class="typing"><b>Ask Zain AI ›</b><span class="line">What is Aiclinix? — typing…</span></div></div>';
    sec.innerHTML="<h3>"+field+" — "+groups[field].length+" projects</h3><p>Concise EDA, training and validation summary for each project.</p>"+anim+'<div class="grid"></div>';
    var grid=sec.querySelector(".grid");
    groups[field].forEach(function(pr){
      var c=document.createElement("article"); c.className="card"+(pr.feat?" featured":"");
      c.innerHTML='<span class="num">'+String(pr.n).padStart(2,"0")+'</span><h4></h4><p></p><div class="tags"></div><a class="link" target="_blank" rel="noopener">View on GitHub →</a>';
      c.querySelector("h4").textContent=pr.t; c.querySelector("p").textContent=pr.d;
      pr.tags.forEach(function(t){ var s=document.createElement("span"); s.className="tag"; s.textContent=t; c.querySelector(".tags").appendChild(s); });
      c.querySelector("a.link").href=GH+pr.repo;
      grid.appendChild(c);
    });
    container.appendChild(sec);
    if("IntersectionObserver" in window){ new IntersectionObserver(function(en,ob){ en.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("in"); ob.unobserve(e.target);} }); },{threshold:.1}).observe(sec); }
    else sec.classList.add("in");
  });
  // Re-apply tilt to dynamically added cards
  if(!reduced && !isMobile){
    container.querySelectorAll(".card").forEach(function(card){
      card.addEventListener("mousemove", function(e){ var r=card.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5; card.style.transform="perspective(700px) rotateY("+(x*6)+"deg) rotateX("+(-y*6)+"deg) translateY(-3px)"; });
      card.addEventListener("mouseleave", function(){ card.style.transform=""; });
    });
  }
}
})();
