/* Original Ask Zain AI chatbot — client-side only, fresh code. */
const CONTACT_ANSWER = "You can reach Muhammad Zain Mushtaq at zainmushtaq5439@gmail.com, on GitHub github.com/ZainMushtaq9, LinkedIn linkedin.com/in/muhammad-zain-mushtaq-ab54871b2, Google Scholar (citations?user=PE3AYfQAAAAJ), Kaggle kaggle.com/zainmushtaq, ORCID orcid.org/0009-0001-1725-5881, Facebook facebook.com/zainmushtaq5439, WhatsApp +92 306 9750936, and WeChat: Zainmushtaq5439.";
const ANSWERS = [
  {k:["aiclinix"], a:"Aiclinix is Zain's BS thesis — Multi-Disease Detection using Python Flask. It screens heart, stroke, liver, pneumonia and diabetes data and returns a real-time diagnostic prediction through a Flask API. Its performance is not independently verified."},
  {k:["alzheimer","brain-age","adni"], a:"Zain's research interest is explainable AI in healthcare and computational neuroscience — early Alzheimer prediction from multimodal neuroimaging and biomarker data. His ADNI brain-age study is in progress, not published."},
  {k:["gallstone"], a:"The gallstone prediction study uses NHANES data. The model reports AUROC 0.76 and accuracy 83.38% at the sensitivity ≥ 0.40 threshold. The manuscript draft is under supervisor review — not published yet."},
  {k:["zero-trust","zero trust"], a:"The zero-trust manuscript (adaptive explainable trust scoring for enterprise networks) was completed in November 2026. It is a manuscript in progress, not yet published."},
  {k:["diabetes","modernnca"], a:"The diabetes ModernNCA project is at the design stage, with experiments pending. It is work in progress."},
  {k:["experience","work","job","abit"], a:"Zain was a Freelance ML Engineer (Sep 2023–Mar 2025) and an AI & Chatbot Developer Intern at ABIT Consulting, Multan (Mar–Aug 2025), where he built a SQL Query Agent and a University Helpdesk Bot and automated ERP/MRP, improving efficiency by 20%."},
  {k:["education","degree","cgpa","bzu"], a:"BS Information Technology, Bahauddin Zakariya University (BZU) through Legend College Multan, 2020–2024, University Merit Award."},
  {k:["skill"], a:"Skills: Python, Machine Learning, Deep Learning, AI, NLP, Computer Vision, Data Science, Flask, Scikit-learn, Keras, TensorFlow, Git/GitHub, Jupyter/Colab and web app development."},
  {k:["contact","email","reach","whatsapp","wechat","linkedin","github"], a:CONTACT_ANSWER},
  {k:["project","repo","github"], a:"Zain has 42 public GitHub repositories, and this site showcases 25 projects and 20 journal reports across Healthcare AI, Data Science & Business ML, Agriculture AI, Cybersecurity ML and GenAI/Chatbots/Apps. See github.com/ZainMushtaq9?tab=repositories for all of them."},
  {k:["certif"], a:"Certifications: NAVTTC Advanced Python (Sep 2024), Cisco PCAP Python (Jul 2024), Google Gemini Certified Educator (Oct 2025), OEC & ICMPD Soft Skills (Oct 2025)."},
  {k:["hello","salam"], a:"Hello! I am Ask Zain AI. Ask me about Zain's projects, research, experience, skills or how to contact him."}
];
function chatbotAnswer(q){
  const s=(q||"").toLowerCase();
  for(const item of ANSWERS){ if(item.k.some(k=>s.includes(k))) return item.a; }
  return "I can only answer about Zain's professional work — his projects, research, experience, skills and contact details. Try asking 'What is Aiclinix?' or 'How can I contact him?'";
}
function initChat(){
  const fab=document.getElementById("chat-fab"), panel=document.getElementById("chat-panel"),
        log=document.getElementById("chat-log"), input=document.getElementById("chat-input"),
        send=document.getElementById("chat-send");
  if(!fab||!panel) return;
  fab.addEventListener("click",()=>{ panel.classList.toggle("open"); if(panel.classList.contains("open")){ log.scrollTop=0; input.focus(); } });
  function say(text,who){
    const p=document.createElement("p"); p.className=who; p.textContent=text; log.appendChild(p); log.scrollTop=log.scrollHeight;
  }
  function ask(){
    const q=input.value.trim(); if(!q) return;
    say(q,"me"); input.value="";
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){ say(chatbotAnswer(q),"bot"); return; }
    const t=document.createElement("p"); t.className="bot typing"; t.setAttribute("aria-label","Typing");
    t.innerHTML="<span></span><span></span><span></span>";
    log.appendChild(t); log.scrollTop=log.scrollHeight;
    setTimeout(()=>{ if(t.parentNode) t.parentNode.removeChild(t); say(chatbotAnswer(q),"bot"); },600);
  }
  send.addEventListener("click",ask);
  input.addEventListener("keydown",e=>{ if(e.key==="Enter") ask(); });
}
if(typeof document!=="undefined") document.addEventListener("DOMContentLoaded",initChat);
if(typeof module!=="undefined") module.exports={chatbotAnswer};
