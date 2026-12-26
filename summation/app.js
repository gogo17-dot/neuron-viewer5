/* Synaptic summation lab. A passive soma (leaky integrator, τm = 15 ms,
   rest −70 mV, threshold −55 mV) receives five synapses. Each input adds to
   its own synaptic drive, which decays exponentially; far synapses arrive
   later, weaker and slower because the dendrite filters them (cable
   attenuation, simplified). Crossing threshold at the axon hillock fires a
   spike, followed by a brief after-hyperpolarisation and refractory period.
   Time runs 40× slower than real time so you can tap inputs by hand. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var svg = $("sm-svg"), cv = $("sm-trace");
  if (!svg || !cv) return;
  var NS = "http://www.w3.org/2000/svg";
  var lang = function () { return document.documentElement.getAttribute("lang") === "az" ? "az" : "en"; };
  var pick = function (o) { return o[lang()] || o.en; };

  var VR = -70, VT = -55, TAUM = 15, DT = 0.05, SLOW = 40, WIN = 130; // ms
  /* synapses: weight w (mV·ms per input into the drive), drive decay ts (ms), delay d (ms) */
  var SYN = [
    { id: "a", ex: true,  far: false, w: 133, ts: 2.0, d: 0.3, x: 250, y: 96,  path: "M250 96 C262 118 276 140 292 160" },
    { id: "b", ex: true,  far: false, w: 133, ts: 2.0, d: 0.3, x: 228, y: 232, path: "M228 232 C252 220 270 206 290 194" },
    { id: "c", ex: true,  far: true,  w: 95, ts: 5.0, d: 3.0, x: 88,  y: 64,  path: "M88 64 C150 70 200 84 250 96 C262 118 276 140 292 160" },
    { id: "i", ex: false, far: false, w: -180, ts: 3.0, d: 0.2, x: 318, y: 214, path: "M318 214 C318 206 318 202 318 198" },
    { id: "j", ex: false, far: true,  w: -36, ts: 5.0, d: 3.0, x: 92,  y: 262, path: "M92 262 C140 252 186 240 228 232 C252 220 270 206 290 194" },
  ];
  var BY = {}; SYN.forEach(function (s) { BY[s.id] = s; s.drive = 0; s.queue = []; });

  var NAMES = {
    a: { en: "E1 · near", az: "O1 · yaxın" }, b: { en: "E2 · near", az: "O2 · yaxın" }, c: { en: "E3 · far", az: "O3 · uzaq" },
    i: { en: "I1 · on the soma", az: "T1 · somada" }, j: { en: "I2 · far", az: "T2 · uzaq" },
  };
  var TXT = {
    soma: { en: "soma", az: "soma" }, hillock: { en: "axon hillock", az: "akson təpəciyi" }, axon: { en: "axon →", az: "akson →" },
    dend: { en: "dendrites", az: "dendritlər" }, thr: { en: "threshold −55 mV", az: "hədd −55 mV" }, rest: { en: "rest −70", az: "sakit −70" },
    ms: { en: "ms", az: "ms" }, slow: { en: "slowed ×40", az: "×40 yavaşladılıb" },
  };
  var CAP = {
    start: { en: "Tap a synapse (or its button) to send one input. Green ones excite, red ones inhibit. Watch the soma voltage below.", az: "Bir giriş göndərmək üçün sinapsa (və ya düyməsinə) toxun. Yaşıllar oyadır, qırmızılar tormozlayır. Aşağıda somanın gərginliyinə bax." },
    single: { en: "One EPSP lifts the soma only a few millivolts and fades within tens of milliseconds. A single synapse almost never makes a neuron fire on its own.", az: "Bir EPSP somanı yalnız bir neçə millivolt qaldırır və onlarla millisaniyədə sönür. Tək sinaps neyronu demək olar ki, heç vaxt təkbaşına işə salmır." },
    spatial: { en: "Spatial summation: three synapses in different places fire at the same moment. Their EPSPs add up at the soma and cross threshold — a spike.", az: "Məkan toplanması: müxtəlif yerlərdəki üç sinaps eyni anda işləyir. Onların EPSP-ləri somada toplanır və həddi keçir — impuls." },
    temporal: { en: "Temporal summation: the same synapse fires again before its last EPSP has faded, so each one starts from higher up. Fast enough, and they reach threshold.", az: "Zaman toplanması: eyni sinaps əvvəlki EPSP sönməmiş yenidən işləyir, ona görə hər biri daha yuxarıdan başlayır. Kifayət qədər tez olsa, həddə çatırlar." },
    slowtemp: { en: "The same input repeated more slowly: each EPSP fades before the next arrives, so they never add up to threshold.", az: "Eyni giriş daha yavaş təkrarlanır: hər EPSP növbəti gəlməmiş sönür, ona görə heç vaxt həddə qədər toplanmır." },
    inhnear: { en: "Inhibition on the soma: the same three EPSPs, plus one IPSP right next to the axon hillock. It cancels them and the neuron stays silent. Inhibitory synapses near the soma act as a veto.", az: "Somada tormozlanma: eyni üç EPSP, üstəlik akson təpəciyinin yanında bir İPSP. O, onları neytrallaşdırır və neyron susur. Somaya yaxın tormozlayıcı sinapslar veto kimi işləyir." },
    inhfar: { en: "The same IPSP placed far out on a dendrite arrives late and weak, so the excitation wins and the neuron still fires. Where a synapse sits matters as much as what it does.", az: "Eyni İPSP dendritin uzaq ucunda olanda gec və zəif çatır, ona görə oyanma qalib gəlir və neyron yenə impuls verir. Sinapsın harada yerləşməsi nə etməsi qədər vacibdir." },
    far: { en: "A far synapse gives a smaller, slower EPSP at the soma: the signal leaks away as it spreads passively along the dendrite.", az: "Uzaq sinaps somada daha kiçik və yavaş EPSP verir: siqnal dendrit boyunca passiv yayılarkən sızır." },
  };

  function mk(tag, attrs, parent) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); (parent || svg).appendChild(e); return e; }
  function txt(x, y, s, cls, anchor) { var t = mk("text", { x: x, y: y, class: cls || "sm-lbl", "text-anchor": anchor || "middle" }); t.textContent = s; return t; }

  /* ---- neuron drawing (viewBox 0 0 640 300) ---- */
  var knob = {};
  function drawNeuron() {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    // dendrites
    ["M88 64 C150 70 200 84 250 96 C262 118 276 140 292 160", "M92 262 C140 252 186 240 228 232 C252 220 270 206 290 194",
     "M250 96 C240 70 236 52 226 30", "M160 76 C150 50 140 40 124 26", "M228 232 C214 252 206 270 200 290", "M160 244 C150 268 140 280 126 292"]
      .forEach(function (d) { mk("path", { d: d, class: "sm-dend" }); });
    // soma, hillock, axon
    mk("circle", { cx: 318, cy: 176, r: 30, class: "sm-soma" });
    mk("path", { d: "M346 166 L372 172 L372 180 L346 186 Z", class: "sm-hill" });
    mk("path", { d: "M372 176 L612 176", class: "sm-axon" });
    el.hillGlow = mk("circle", { cx: 360, cy: 176, r: 13, class: "sm-hillglow" });
    el.spikeDot = mk("circle", { cx: 372, cy: 176, r: 0, class: "sm-spike" });
    txt(318, 180, pick(TXT.soma), "sm-lbl sm-lbl--in");
    txt(366, 152, pick(TXT.hillock), "sm-lbl", "start");
    txt(600, 166, pick(TXT.axon), "sm-lbl", "end");
    txt(40, 160, pick(TXT.dend), "sm-lbl sm-lbl--muted", "start");
    // travelling PSP dots + synapse knobs
    SYN.forEach(function (s) {
      s.pathEl = mk("path", { d: s.path, class: "sm-route" });
      s.len = s.pathEl.getTotalLength();
      var g = mk("g", { class: "sm-knob " + (s.ex ? "is-ex" : "is-in"), tabindex: 0, role: "button", "data-syn": s.id, "aria-label": pick(NAMES[s.id]) });
      mk("circle", { cx: s.x, cy: s.y, r: 20, class: "sm-hit" }, g);
      s.ring = mk("circle", { cx: s.x, cy: s.y, r: 11, class: "sm-ring" }, g);
      mk("circle", { cx: s.x, cy: s.y, r: 7, class: "sm-core" }, g);
      var lx = s.x + (s.x < 200 ? 0 : 16), ly = s.y + (s.y < 150 ? -16 : 28);
      if (s.id === "i") { lx = s.x + 18; ly = s.y + 26; }
      txt(lx, ly, pick(NAMES[s.id]), "sm-lbl sm-lbl--b", s.id === "i" ? "start" : "middle");
      knob[s.id] = g;
    });
    el.dots = mk("g", {});
  }

  /* ---- simulation ---- */
  var el = {};
  var V = VR, t = 0, refr = 0, ahp = 0, spikes = 0;
  var trace = [];            // [t, V, isSpike]
  var travellers = [];       // {s, t0}
  var plan = [];             // scheduled inputs {t, id}

  function input(id, at) {
    var s = BY[id];
    var when = (at == null ? t : at);
    s.queue.push(when + s.d);
    travellers.push({ s: s, t0: when });
    flash(id);
  }
  function flash(id) {
    var g = knob[id]; if (!g) return;
    g.classList.remove("is-fire"); void g.getBoundingClientRect(); g.classList.add("is-fire");
  }

  function step() {
    // scheduled preset inputs
    for (var p = plan.length - 1; p >= 0; p--) if (plan[p].t <= t) { input(plan[p].id, plan[p].t); plan.splice(p, 1); }
    var I = 0;
    SYN.forEach(function (s) {
      for (var q = s.queue.length - 1; q >= 0; q--) if (s.queue[q] <= t) { s.drive += s.w / s.ts; s.queue.splice(q, 1); }
      s.drive -= s.drive / s.ts * DT;
      I += s.drive;
    });
    var spike = false;
    if (refr > 0) {
      refr -= DT;
      V += (-(V - VR) + I) / TAUM * DT;
      if (ahp > 0) { V = Math.min(V, -76 + (2 - ahp) * 2); ahp -= DT; }
    } else {
      V += (-(V - VR) + I) / TAUM * DT;
      if (V >= VT) { spike = true; spikes++; V = -76; refr = 3; ahp = 2; }
    }
    t += DT;
    return spike;
  }

  /* ---- trace ---- */
  var ctx = cv.getContext("2d"), W = 0, H = 0, colors = {};
  function readColors() {
    var cs = getComputedStyle(document.documentElement);
    colors.text = cs.getPropertyValue("--text").trim() || "#e6eef5";
    colors.muted = cs.getPropertyValue("--text-muted").trim() || "#8a99a6";
    colors.accent = cs.getPropertyValue("--accent").trim() || "#00f5a0";
  }
  function size() {
    var r = cv.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(280, r.width); H = Math.round(Math.min(240, Math.max(170, W * 0.36)));
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  var VMIN = -82, VMAX = 34;
  function yv(v) { var pad = 14; return pad + (VMAX - v) / (VMAX - VMIN) * (H - 2 * pad); }
  function drawTrace() {
    ctx.clearRect(0, 0, W, H);
    var L = 44, R = W - 8;
    ctx.font = "11px Inter, system-ui, sans-serif";
    // threshold & rest
    ctx.strokeStyle = "#ff5a6a"; ctx.setLineDash([5, 5]); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L, yv(VT)); ctx.lineTo(R, yv(VT)); ctx.stroke();
    ctx.strokeStyle = colors.muted; ctx.setLineDash([2, 4]);
    ctx.beginPath(); ctx.moveTo(L, yv(VR)); ctx.lineTo(R, yv(VR)); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#ff5a6a"; ctx.textAlign = "right"; ctx.fillText(pick(TXT.thr), R, yv(VT) - 5);
    ctx.fillStyle = colors.muted; ctx.textAlign = "left";
    [30, 0, -55, -70].forEach(function (v) { ctx.fillText(String(v).replace("-", "−"), 4, yv(v) + 4); });
    ctx.fillText(pick(TXT.rest), L + 4, yv(VR) + 14);
    // trace
    if (!trace.length) return;
    var t1 = trace[trace.length - 1][0], t0 = t1 - WIN;
    var xt = function (tt) { return L + (tt - t0) / WIN * (R - L); };
    ctx.strokeStyle = colors.accent; ctx.lineWidth = 2; ctx.lineJoin = "round";
    ctx.beginPath();
    var started = false;
    for (var i = 0; i < trace.length; i++) {
      var p = trace[i]; if (p[0] < t0) continue;
      var x = xt(p[0]);
      if (!started) { ctx.moveTo(x, yv(p[1])); started = true; } else ctx.lineTo(x, yv(p[1]));
      if (p[2]) { ctx.lineTo(x, yv(30)); ctx.lineTo(x + 1.5, yv(-76)); }
    }
    ctx.stroke();
    // input ticks along the bottom
    ticks.forEach(function (k) {
      if (k.t < t0) return;
      ctx.fillStyle = BY[k.id].ex ? colors.accent : "#ff5a6a";
      ctx.fillRect(xt(k.t) - 1, H - 10, 2, 8);
    });
    ctx.fillStyle = colors.muted; ctx.textAlign = "right";
    ctx.fillText(WIN + " " + pick(TXT.ms) + " · " + pick(TXT.slow), R, H - 14);
  }
  var ticks = [];

  /* ---- loop ---- */
  var last = performance.now(), running = true;
  function frame(now) {
    var dtReal = Math.min(64, now - last); last = now;
    var simMs = dtReal / SLOW, n = Math.round(simMs / DT);
    for (var i = 0; i < n; i++) {
      var sp = step();
      if (i % 4 === 0 || sp) trace.push([t, V, sp]);
      if (sp) fireSpike();
    }
    while (trace.length && trace[0][0] < t - WIN - 2) trace.shift();
    while (ticks.length && ticks[0].t < t - WIN - 2) ticks.shift();
    // travelling dots (drawn in sim time: from synapse to soma over its delay + a little)
    while (el.dots.firstChild) el.dots.removeChild(el.dots.firstChild);
    travellers = travellers.filter(function (tr) {
      var dur = tr.s.d + 1.2, f = (t - tr.t0) / dur;
      if (f > 1) return false;
      var pt = tr.s.pathEl.getPointAtLength(tr.s.len * Math.max(0, f));
      mk("circle", { cx: pt.x, cy: pt.y, r: 5, class: tr.s.ex ? "sm-psp is-ex" : "sm-psp is-in" }, el.dots);
      return true;
    });
    // hillock glow follows depolarisation
    var g = Math.max(0, Math.min(1, (V - VR) / (VT - VR)));
    el.hillGlow.setAttribute("opacity", (0.1 + 0.8 * g).toFixed(2));
    $("sm-v").textContent = (V >= 0 ? "+" : "−") + Math.abs(V).toFixed(0) + " mV";
    $("sm-n").textContent = spikes;
    drawTrace();
    if (running) requestAnimationFrame(frame);
  }
  function fireSpike() {
    el.spikeDot.setAttribute("r", 8);
    var x0 = 372, start = performance.now();
    (function go(now) {
      var f = (now - start) / 700; if (f > 1) { el.spikeDot.setAttribute("r", 0); return; }
      el.spikeDot.setAttribute("cx", x0 + f * 230); requestAnimationFrame(go);
    })(start);
    var box = $("sm-n").parentNode; box.classList.remove("is-fire"); void box.offsetWidth; box.classList.add("is-fire");
  }

  /* ---- controls ---- */
  function fireNow(id) { input(id); ticks.push({ t: t, id: id }); }
  function schedule(list, caption) {
    plan = []; var base = t + 4;
    list.forEach(function (it) { plan.push({ t: base + it[1], id: it[0] }); ticks.push({ t: base + it[1], id: it[0] }); });
    ticks.sort(function (a, b) { return a.t - b.t; });
    setCap(caption);
    document.querySelectorAll(".sm-preset").forEach(function (b) { b.classList.toggle("is-active", b.dataset.preset === caption); });
  }
  var PRE = {
    single: [["a", 0]],
    spatial: [["a", 0], ["b", 0], ["c", -2.7]],
    temporal: [["a", 0], ["a", 3], ["a", 6], ["a", 9]],
    slowtemp: [["a", 0], ["a", 30], ["a", 60], ["a", 90]],
    inhnear: [["a", 0], ["b", 0], ["c", -2.7], ["i", -0.5]],
    inhfar: [["a", 0], ["b", 0], ["c", -2.7], ["j", -0.5]],
  };
  var capKey = "start";
  function setCap(k) { capKey = k; $("sm-caption").textContent = pick(CAP[k]); }
  svg.addEventListener("click", function (ev) {
    var g = ev.target.closest && ev.target.closest(".sm-knob"); if (!g) return;
    var id = g.getAttribute("data-syn"); fireNow(id); setCap(BY[id].far && BY[id].ex ? "far" : capKey === "start" ? "single" : capKey);
  });
  svg.addEventListener("keydown", function (ev) {
    var g = ev.target.closest && ev.target.closest(".sm-knob");
    if (g && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); fireNow(g.getAttribute("data-syn")); }
  });
  document.querySelectorAll(".sm-fire").forEach(function (b) { b.addEventListener("click", function () { fireNow(b.dataset.syn); }); });
  document.querySelectorAll(".sm-preset").forEach(function (b) { b.addEventListener("click", function () { schedule(PRE[b.dataset.preset], b.dataset.preset); }); });
  $("sm-reset").addEventListener("click", function () {
    plan = []; travellers = []; ticks = []; trace = []; V = VR; refr = 0; spikes = 0;
    SYN.forEach(function (s) { s.drive = 0; s.queue = []; }); setCap("start");
    document.querySelectorAll(".sm-preset").forEach(function (b) { b.classList.remove("is-active"); });
  });
  new MutationObserver(function () { readColors(); drawNeuron(); setCap(capKey); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "data-theme"] });
  window.addEventListener("resize", size);
  document.addEventListener("visibilitychange", function () { last = performance.now(); });

  readColors(); size(); drawNeuron(); setCap("start");
  requestAnimationFrame(frame);
  /* expose for testing */
  window.__sm = { get V() { return V; }, get spikes() { return spikes; }, run: function (ms) { var k = Math.round(ms / DT), s = 0; for (var i = 0; i < k; i++) if (step()) s++; return s; }, input: input, plan: function (p) { schedule(PRE[p], p); } };
})();
