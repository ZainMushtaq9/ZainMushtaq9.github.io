/* Muhammad Zain Mushtaq portfolio — main.js
   No libraries. Canvas neural network, dotted globe, typewriter,
   counters, scroll-reveal, ECG line, theme toggle. */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Theme: follow system, allow manual toggle (stored locally). */
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("zm-theme"); } catch (e) {}
  if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);
  var themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("zm-theme", next); } catch (e) {}
      themeBtn.textContent = next === "dark" ? "☀️ Light" : "🌙 Dark";
    });
  }

  /* Typewriter roles */
  var roles = [
    "AI/ML Engineer",
    "Healthcare AI Researcher",
    "Data Scientist",
    "Early Alzheimer's Prediction"
  ];
  var tw = document.getElementById("typewriter");
  if (tw && !reduced) {
    var ri = 0, ci = 0, deleting = false;
    (function tick() {
      var word = roles[ri];
      tw.textContent = word.slice(0, ci);
      var delay = deleting ? 45 : 90;
      if (!deleting && ci === word.length) { delay = 1600; deleting = true; }
      else if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % roles.length; delay = 400; }
      else { ci += deleting ? -1 : 1; }
      setTimeout(tick, delay);
    })();
  } else if (tw) { tw.textContent = roles[0]; }

  /* Neural-network particle canvas (hero) */
  var canvas = document.getElementById("nnCanvas");
  if (canvas && !reduced) {
    var ctx = canvas.getContext("2d"), pts = [], W = 0, H = 0;
    function resize() {
      var r = canvas.parentElement.getBoundingClientRect();
      W = canvas.width = r.width; H = canvas.height = r.height;
      pts = [];
      var n = Math.min(70, Math.floor(W / 18));
      for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4 });
    }
    resize(); window.addEventListener("resize", resize);
    (function draw() {
      ctx.clearRect(0, 0, W, H);
      var dark = root.getAttribute("data-theme") === "dark";
      ctx.fillStyle = dark ? "#c8f542" : "#5a8a00";
      ctx.strokeStyle = dark ? "rgba(200,245,66,.25)" : "rgba(90,138,0,.22)";
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i]; p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2); ctx.fill();
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 120) { ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
        }
      }
      requestAnimationFrame(draw);
    })();
  }

  /* Rotating dotted world globe (canvas) — Multan labelled. */
  function drawGlobe(id) {
    var c = document.getElementById(id);
    if (!c) return;
    var g = c.getContext("2d"), size = c.width, R = size / 2 - 14, cx = size / 2, cy = size / 2, rot = 0;
    var dots = [];
    for (var lat = -75; lat <= 75; lat += 12) {
      for (var lon = 0; lon < 360; lon += 12) {
        var la = lat * Math.PI / 180, lo = lon * Math.PI / 180;
        dots.push({ x: Math.cos(la) * Math.sin(lo), y: Math.sin(la), z: Math.cos(la) * Math.cos(lo) });
      }
    }
    function frame() {
      g.clearRect(0, 0, size, size);
      var dark = root.getAttribute("data-theme") === "dark";
      rot += 0.004;
      dots.forEach(function (d) {
        var x = d.x * Math.cos(rot) - d.z * Math.sin(rot);
        var z = d.x * Math.sin(rot) + d.z * Math.cos(rot);
        if (z < -0.15) return;
        var px = cx + x * R, py = cy + d.y * R;
        var a = 0.25 + 0.75 * ((z + 1) / 2);
        g.fillStyle = dark ? "rgba(200,245,66," + a + ")" : "rgba(90,138,0," + a + ")";
        g.beginPath(); g.arc(px, py, 1.8, 0, Math.PI * 2); g.fill();
      });
      g.strokeStyle = dark ? "#c8f542" : "#5a8a00";
      g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.stroke();
      /* Multan marker (approx. position on the sphere, front-facing part of the turn) */
      var mx = cx + Math.cos(rot + 1.1) * R * 0.55, my = cy - R * 0.28;
      g.fillStyle = "#e0533d"; g.beginPath(); g.arc(mx, my, 4, 0, Math.PI * 2); g.fill();
      g.fillStyle = dark ? "#e8eef4" : "#14202e";
      g.font = "bold 12px system-ui, sans-serif"; g.fillText("Multan · PK", mx + 8, my + 4);
      if (!reduced) requestAnimationFrame(frame);
    }
    frame();
  }
  drawGlobe("globeCanvas");
  drawGlobe("globeHero");

  /* Animated stat counters */
  var counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target, target = parseFloat(el.getAttribute("data-count")),
            decimals = parseInt(el.getAttribute("data-decimals") || "0", 10),
            suffix = el.getAttribute("data-suffix") || "", start = null;
        co.unobserve(el);
        if (reduced) { el.textContent = target.toFixed(decimals) + suffix; return; }
        (function step(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / 1200, 1);
          el.textContent = (target * p).toFixed(decimals) + suffix;
          if (p < 1) requestAnimationFrame(step);
        })(performance.now());
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { co.observe(c); });
  } else { counters.forEach(function (c) { c.textContent = c.getAttribute("data-count"); }); }

  /* Scroll reveal */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduced) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visible"); ro.unobserve(e.target); } });
    }, { threshold: 0.12 });
    reveals.forEach(function (r) { ro.observe(r); });
  } else { reveals.forEach(function (r) { r.classList.add("visible"); }); }

  /* Aiclinix pipeline — steps light up in turn */
  var steps = document.querySelectorAll(".pipe-step");
  if (steps.length && !reduced) {
    var si = 0;
    setInterval(function () {
      steps.forEach(function (s) { s.classList.remove("active"); });
      steps[si % steps.length].classList.add("active");
      si++;
    }, 1400);
  } else if (steps.length) { steps[0].classList.add("active"); }

  /* ECG line */
  var ecg = document.getElementById("ecgCanvas");
  if (ecg && !reduced) {
    var ectx = ecg.getContext("2d"), ex = 0;
    function ecgResize() { ecg.width = ecg.clientWidth; ecg.height = 90; }
    ecgResize(); window.addEventListener("resize", ecgResize);
    (function ecgDraw() {
      var w = ecg.width, h = ecg.height;
      ectx.clearRect(0, 0, w, h);
      ectx.strokeStyle = "#c8f542"; ectx.lineWidth = 2; ectx.beginPath();
      var y0 = h / 2;
      for (var x = 0; x < w; x++) {
        var t = (x + ex) % 160, y = y0;
        if (t < 20) y = y0;
        else if (t < 30) y = y0 - 8;
        else if (t < 40) y = y0 + 4;
        else if (t < 48) y = y0 - 34;
        else if (t < 56) y = y0 + 18;
        else y = y0;
        if (x === 0) ectx.moveTo(x, y); else ectx.lineTo(x, y);
      }
      ectx.stroke(); ex += 2;
      requestAnimationFrame(ecgDraw);
    })();
  }

  /* Copy email */
  var copyBtn = document.getElementById("copyEmail");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var email = "zainmushtaq5439@gmail.com";
      if (navigator.clipboard) {
        navigator.clipboard.writeText(email).then(function () { copyBtn.textContent = "Email copied ✓"; });
      }
    });
  }
})();
