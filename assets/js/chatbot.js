/* Ask Zain AI — free, client-side. Answers ONLY from this site's professional content. */
(function(){
"use strict";
var CONTACT = "Email: zainmushtaq5439@gmail.com · GitHub: github.com/ZainMushtaq9 · LinkedIn: linkedin.com/in/muhammad-zain-mushtaq-ab54871b2 · Google Scholar: citations?user=PE3AYfQAAAAJ · WhatsApp: +92 306 9750936 · WeChat: Zainmushtaq5439";
function reply(q){
  var s = (q||"").toLowerCase();
  if(/(aiclinix)/.test(s)) return "Aiclinix is Muhammad Zain Mushtaq's BS thesis — Multi-Disease Detection using Python Flask. It screens heart, stroke, liver, pneumonia and diabetes data and returns a real-time diagnostic prediction through a Flask API, with accuracy up to 99%.";
  if(/(alzheimer|adni|brain-age|brain age)/.test(s)) return "His research interest is explainable AI in healthcare and computational neuroscience — early Alzheimer's prediction from multimodal neuroimaging and biomarker data. The ADNI brain-age study is in progress, not published.";
  if(/(gallstone)/.test(s)) return "Gallstone prediction on NHANES data: test accuracy 0.86 and AUROC 0.91. The draft manuscript is under supervisor review — not published yet.";
  if(/(zero.trust|zero trust)/.test(s)) return "Zero-trust manuscript: completed November 2026, in progress — not published yet. It is about adaptive, explainable trust scoring for zero-trust enterprise networks.";
  if(/(diabetes|modernnca)/.test(s)) return "Diabetes prediction with ModernNCA is at the design stage, with experiments pending — not published yet.";
  if(/(experience|work|job|abit|freelance)/.test(s)) return "Experience: Freelance ML Engineer (Sep 2023–Mar 2025); AI & Chatbot Developer Intern at ABIT Consulting, Multan (Mar–Aug 2025) — SQL Query Agent, University Helpdesk Bot, ERP/MRP automation improving efficiency by 20%; independent research & open-source work since Sep 2025.";
  if(/(education|degree|cgpa|bzu|university)/.test(s)) return "BS Information Technology, Bahauddin Zakariya University (BZU), Multan, 2020–2025, CGPA 3.51/4.00, University Merit Award.";
  if(/(skill|python|tensorflow|keras)/.test(s)) return "Skills: Python, Machine Learning, Deep Learning, AI, NLP, Computer Vision, Data Science, Flask, Scikit-learn, Keras, TensorFlow, Git/GitHub, Jupyter/Colab and web app development.";
  if(/(certif)/.test(s)) return "Certifications: NAVTTC Advanced Python (Sep 2024), Cisco PCAP Python (Jul 2024), Google Gemini Certified Educator (Oct 2025), OEC & ICMPD Soft Skills (Oct 2025).";
  if(/(language|english|urdu)/.test(s)) return "Languages: Urdu (mother tongue); English — Listening C1, Reading C1, Writing B2, Spoken Production B2, Spoken Interaction B1.";
  if(/(contact|email|whatsapp|wechat|linkedin|github|scholar|reach|hire)/.test(s)) return "You can reach him here: " + CONTACT;
  if(/(project|repo|github)/.test(s)) return "He has 61 public repositories on GitHub. This site shows 41 curated projects in Healthcare AI, Data Science & Business ML, Agriculture AI, Cybersecurity ML and GenAI/Chatbots/Apps. See github.com/ZainMushtaq9?tab=repositories for all of them.";
  if(/(hello|hi|hey|salam|assalam)/.test(s)) return "Hello! I am Ask Zain AI. Ask me about Aiclinix, his projects, experience, skills or research — I only answer professional questions from this site.";
  if(/(age|married|family|salary|phone|address|personal|girlfriend|where do you live|where are you)/.test(s)) return "Sorry, I only answer professional questions about Muhammad Zain Mushtaq's work, projects, research and skills. For contact details, ask 'How can I contact him?'";
  return "I can help with professional questions only — try: 'What is Aiclinix?', 'What is your experience?', 'What are his skills?', or 'How can I contact him?'";
}
window.ZainBot = { reply: reply };
var btn=document.getElementById("chatBtn"), panel=document.getElementById("chatPanel"),
    closeBtn=document.getElementById("chatClose"), form=document.getElementById("chatForm"),
    input=document.getElementById("chatInput"), log=document.getElementById("chatLog");
function addMsg(text, who){
  if(!log) return;
  var d=document.createElement("div"); d.className="msg "+who; d.textContent=text; log.appendChild(d); log.scrollTop=log.scrollHeight;
}
if(btn && panel){ btn.addEventListener("click", function(){ panel.classList.toggle("open"); if(panel.classList.contains("open") && !log.children.length) addMsg("Hello! I am Ask Zain AI. Ask me about Aiclinix, projects, experience or research.", "bot"); }); }
if(closeBtn && panel){ closeBtn.addEventListener("click", function(){ panel.classList.remove("open"); }); }
if(form){ form.addEventListener("submit", function(e){ e.preventDefault(); var v=input.value.trim(); if(!v) return; addMsg(v,"user"); input.value=""; setTimeout(function(){ addMsg(reply(v),"bot"); }, 350); }); }
})();
