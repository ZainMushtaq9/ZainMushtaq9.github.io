/* "Ask Zain AI" — free, client-side only.
   Answers ONLY from the hardcoded knowledge base below, built from
   Muhammad Zain Mushtaq's own website content (projects, education,
   experience, skills, contacts). No network calls, no API key.
   Personal / external questions are politely refused. */
(function () {
  "use strict";
  var KB = [
    { k: ["aiclinix", "thesis", "multi-disease", "multi disease"], a: "Aiclinix is Zain's BS-IT thesis project: multi-disease detection using Python and Flask — heart, stroke, liver, pneumonia and diabetes — with up to 99% accuracy (as stated on his CV), integrated into a Flask API for real-time healthcare diagnostics." },
    { k: ["alzheimer", "brain age", "adni"], a: "Zain's research interest is explainable AI for healthcare and computational neuroscience, including early Alzheimer's prediction from multimodal neuroimaging and biomarker data. His Alzheimer's projects on GitHub are alzheimer-mri-98-7 and alzheimer-stage-99-5 (repo names). An ADNI brain-age project is in progress — it is not published yet." },
    { k: ["education", "degree", "bzu", "university", "cgpa", "grade"], a: "Education: BS Information Technology, Bahauddin Zakariya University (BZU), Multan, 2020–2025, CGPA 3.51/4.00, University Merit Award. Earlier: Intermediate in Computer Science (2018–2020) and Secondary School Certificate, Science (2016–2018), BISE Multan." },
    { k: ["experience", "abit", "work", "job", "freelance"], a: "Experience: AI and Chatbot Developer (Internship) at ABIT Consulting, Multan, Mar–Aug 2025 — SQL Query Agent, University Helpdesk Bot, ERP/MRP automation improving efficiency by 20%. Freelance ML Engineer, Sep 2023–Mar 2025 — healthcare models, DDoS/SQL-injection detection, air-quality prediction, sentiment analysis. Ongoing research and projects continue to Dec 2026." },
    { k: ["skill", "python", "tensorflow", "keras", "flask"], a: "Skills: Python, AI, Machine Learning, Deep Learning, NLP, Computer Vision, Data Science, Flask, Git/GitHub, Scikit-learn, Keras, TensorFlow, Jupyter Notebook / Google Colab, and web application development." },
    { k: ["project", "github", "repo", "repos"], a: "Zain has 61 public GitHub repositories (checked 2 Dec 2026), grouped on this site under Healthcare AI, Data Science & Business ML, Agriculture AI, Cybersecurity ML, and GenAI/Chatbots. Featured: Aiclinix, Alzheimer's MRI, brain-tumour classification, gallstone prediction, customer churn, credit-card fraud, crop recommendation and intrusion detection. See the Projects sections or github.com/ZainMushtaq9 — full EDA, training and validation summaries are on the project cards." },
    { k: ["health", "healthcare", "disease", "cancer", "heart", "stroke", "diabetes"], a: "Healthcare AI is Zain's main field — 17 projects on this site, including Aiclinix, Alzheimer's MRI and stage classification, brain-tumour classification, malaria, heart, stroke, diabetes, kidney, liver, gallstone, pneumonia, chest X-ray, skin cancer and diabetic retinopathy. Gallstone prediction is his research project: test accuracy 0.86, AUROC 0.91 (draft under supervisor review)." },
    { k: ["data scientist", "data science", "churn", "fraud", "loan"], a: "As a Data Scientist, Zain's business-ML projects include customer churn, loan default, employee attrition, credit-card fraud, fake-news detection, SMS spam, diabetes prediction on 100k rows, breast-cancer diagnosis and digit recognition — see the Data Science & Business ML section." },
    { k: ["agriculture", "crop", "agri"], a: "Agriculture AI projects: crop recommendation, crop yield prediction, potato leaf disease classification and Crop-Prediction — see the Agriculture AI section." },
    { k: ["cyber", "security", "intrusion", "phishing", "ddos"], a: "Cybersecurity ML projects: intrusion detection, phishing-website detection with 8 algorithms, and NSL-KDD analysis — see the Cybersecurity ML section. His zero-trust manuscript (adaptive explainable trust scoring) was completed in Nov 2026 and is not published yet." },
    { k: ["chatbot", "chat", "genai", "llm", "rag"], a: "GenAI / chatbot projects: chatwithdocs, CodePromptX, LexAI, NearlyAI, edumind360-GenAi, Agricultural-Bot and Weather-Prediction — see the GenAI / Chatbots section. This chatbot itself is a free client-side demo that answers only from this website." },
    { k: ["paper", "manuscript", "publication", "research"], a: "Manuscripts in progress (labelled honestly, not published): zero-trust manuscript completed Nov 2026; gallstone draft under supervisor review; ADNI brain-age in progress; diabetes ModernNCA design-stage." },
    { k: ["certification", "certificate", "navttc", "cisco", "gemini"], a: "Certifications: NAVTTC Advanced Python (Sep 2024), Cisco PCAP Python (Jul 2024), Google Gemini Certified Educator (Oct 2025), OEC & ICMPD Soft Skills (Oct 2025)." },
    { k: ["language", "english", "urdu"], a: "Languages: Urdu (mother tongue). English: Listening C1, Reading C1, Writing B2, Spoken Production B2, Spoken Interaction B1." },
    { k: ["contact", "email", "linkedin", "scholar", "whatsapp", "wechat", "hire", "reach"], a: "Contact: email zainmushtaq5439@gmail.com, GitHub github.com/ZainMushtaq9, LinkedIn linkedin.com/in/muhammad-zain-mushtaq-ab54871b2, Google Scholar (citations user PE3AYfQAAAAJ), WhatsApp +92 306 9750936. WeChat ID is shared on request — please message first on WhatsApp or email." }
  ];
  var REFUSAL = "I can only answer about Zain's professional work from this website — his projects, education, experience, skills and contacts. I can't answer personal questions or anything outside this site. Try asking about Aiclinix, his experience, or his GitHub projects.";
  var FALLBACK = "I don't have that in the website's information. I can help with Zain's projects, education, experience, skills, research or contacts — for example, ask 'What is Aiclinix?' or 'What is your experience?'";

  function answer(q) {
    var s = q.toLowerCase();
    if (/\b(age|birthday|dob|married|wife|girlfriend|family|father|mother|address|home|salary|religion|politic|password|phone number)\b/.test(s)) return REFUSAL;
    for (var i = 0; i < KB.length; i++) {
      for (var j = 0; j < KB[i].k.length; j++) {
        if (s.indexOf(KB[i].k[j]) !== -1) return KB[i].a;
      }
    }
    if (/\b(hi|hello|salam|aoa|hey)\b/.test(s)) return "Hello! I'm Ask Zain AI — I answer only from this website. Ask me about Zain's projects, education, experience or skills.";
    if (s.indexOf("who") !== -1 && s.indexOf("zain") !== -1) return "Muhammad Zain Mushtaq is an AI/ML Engineer and Data Scientist from Multan, Pakistan — BS IT (BZU, 2020–2025, CGPA 3.51/4.00), working on explainable healthcare AI and early Alzheimer's prediction. His flagship project is Aiclinix.";
    return FALLBACK;
  }

  document.addEventListener("DOMContentLoaded", function () {
    var fab = document.getElementById("chatFab"), panel = document.getElementById("chatPanel"),
        closeBtn = document.getElementById("chatClose"), form = document.getElementById("chatForm"),
        input = document.getElementById("chatInput"), log = document.getElementById("chatLog");
    if (!fab || !panel) return;
    function addMsg(text, who) {
      var d = document.createElement("div");
      d.className = "msg " + who; d.textContent = text;
      log.appendChild(d); log.scrollTop = log.scrollHeight;
    }
    fab.addEventListener("click", function () {
      var open = panel.classList.toggle("open");
      fab.setAttribute("aria-expanded", open ? "true" : "false");
      if (open && log.children.length === 0) addMsg("Hello! I'm Ask Zain AI. I answer only from this website — ask about Zain's projects, education, experience or skills.", "bot");
    });
    if (closeBtn) closeBtn.addEventListener("click", function () { panel.classList.remove("open"); });
    document.querySelectorAll("[data-chat-open]").forEach(function (b) {
      b.addEventListener("click", function () { panel.classList.add("open"); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = input.value.trim(); if (!q) return;
      addMsg(q, "user"); input.value = "";
      setTimeout(function () { addMsg(answer(q), "bot"); }, 350);
    });
    document.querySelectorAll(".chat-suggest button").forEach(function (b) {
      b.addEventListener("click", function () {
        var q = b.textContent;
        addMsg(q, "user");
        setTimeout(function () { addMsg(answer(q), "bot"); }, 350);
      });
    });
  });
})();
