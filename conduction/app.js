/* Conduction lab: how fast an action potential travels along an axon.
   Two axons of the same diameter race over 10 cm: one bare (continuous
   conduction, speed ≈ √d m/s with d in µm) and one myelinated (saltatory,
   speed ≈ 6·d m/s, the Hursh factor). Myelin damage, as in multiple
   sclerosis, makes damaged internodes conduct slowly and, when severe,
   stops the signal (conduction block). A teaching model, not a cable model. */
(function () {
  "use strict";

  var N = 14;                      // internodes drawn along the axon
  var LEN = 0.1;                   // metres shown (10 cm)
  var X0 = 46, X1 = 604;           // drawing span
  var YB = 112, YM = 262;          // lane centres
  var ORDER = [6, 2, 10, 4, 8, 12, 1, 13, 5, 9, 3, 11, 0, 7]; // which internodes get damaged first
  var BLOCK_AT = 60;               // % damage at which conduction fails
  var MAX_MYELIN_D = 25;           // µm: no myelinated axons thicker than this

  var PRESETS = {
    c:     { d: 1,   dmg: 0 },
    ab:    { d: 8,   dmg: 0 },
    aa:    { d: 15,  dmg: 0 },
    squid: { d: 500, dmg: 0 },
    ms:    { d: 15,  dmg: 35 },
    ms2:   { d: 15,  dmg: 70 },
  };
  var CAPTION = {
    c: { en: "A C fibre carries slow, burning pain. It is thin and has no myelin, so its signal crawls at about 1 m/s — that is why the dull ache arrives after the sharp first pain.",
         az: "C lifi yavaş, yandırıcı ağrını daşıyır. O, nazikdir və mielini yoxdur, ona görə siqnalı saniyədə təxminən 1 m sürünür — buna görə küt ağrı kəskin ilk ağrıdan sonra gəlir." },
    ab: { en: "An Aβ fibre carries touch and vibration. Its myelin lets the signal leap from node to node at around 50 m/s.",
          az: "Aβ lifi toxunma və vibrasiyanı daşıyır. Onun mielini siqnalın düyündən düyünə saniyədə təxminən 50 m sürətlə tullanmasına imkan verir." },
    aa: { en: "An Aα motor fibre is thick and heavily myelinated: about 90 m/s, fast enough to cross your whole body in about 20 ms.",
          az: "Aα hərəki lifi qalın və güclü mielinlidir: saniyədə təxminən 90 m, bütün bədəni təxminən 20 ms-də keçəcək qədər sürətli." },
    squid: { en: "The squid gets speed by size instead: its giant axon is half a millimetre thick and still only reaches about 22 m/s. A myelinated axon matches that at about 4 µm, over 100 times thinner. No myelinated axon is this thick, so only the bare axon is shown.",
             az: "Kalmar sürəti ölçü ilə əldə edir: nəhəng aksonu yarım millimetr qalınlığındadır və yenə də yalnız saniyədə təxminən 22 m-ə çatır. Mielinli akson buna təxminən 4 µm-də, 100 dəfədən çox nazik olanda çatır. Bu qalınlıqda mielinli akson yoxdur, ona görə yalnız çılpaq akson göstərilir." },
    ms: { en: "Multiple sclerosis: the immune system strips myelin from patches of axon in the brain and spinal cord. Across a damaged patch the signal has to crawl, so it arrives late — blurred vision, tingling, clumsiness.",
          az: "Dağınıq skleroz: immun sistemi beyin və onurğa beynində aksonun ayrı-ayrı sahələrindən mielini qoparır. Zədələnmiş sahədən siqnal sürünərək keçməli olur, ona görə gecikir — bulanıq görmə, keyləşmə, yöndəmsizlik." },
    block: { en: "Too much myelin is lost: the current leaks out of the bare membrane before it can reach the next node, and the signal stops. This conduction block is why MS can cause weakness, numbness or sudden loss of vision.",
             az: "Həddən çox mielin itib: cərəyan növbəti düyünə çatmamış çılpaq membrandan sızır və siqnal dayanır. Bu keçirilmə blokudur — dağınıq sklerozun zəiflik, keyləşmə və ya qəfil görmə itkisinə səbəb olması buna görədir." },
    custom: { en: "Thicker axons conduct faster, but myelin helps far more than thickness. Bare axons speed up only with the square root of their diameter; myelinated ones speed up in direct proportion to it.",
              az: "Qalın aksonlar daha sürətli keçirir, amma mielin qalınlıqdan qat-qat çox kömək edir. Çılpaq aksonların sürəti diametrin yalnız kvadrat kökü ilə artır; mielinlilərin sürəti isə diametrlə düz mütənasib artır." },
  };
  var TXT = {
    bare: { en: "Unmyelinated axon", az: "Mielinsiz akson" },
    myel: { en: "Myelinated axon", az: "Mielinli akson" },
    node: { en: "node of Ranvier", az: "Ranvier düyünü" },
    sheath: { en: "myelin", az: "mielin" },
    arrived: { en: "arrived", az: "çatdı" },
    blocked: { en: "Blocked", az: "Bloklandı" },
    none: { en: "no myelinated axon this thick", az: "bu qalınlıqda mielinli akson yoxdur" },
    cm: { en: "cm", az: "sm" },
    ms: { en: "ms", az: "ms" },
    slow: { en: "slow motion ×", az: "yavaş çəkiliş ×" },
  };

  var lang = function () { return document.documentElement.getAttribute("lang") === "az" ? "az" : "en"; };
  var pick = function (o) { return o[lang()] || o.en; };
  var $ = function (id) { return document.getElementById(id); };
  var svg = $("cv-svg");
  if (!svg) return;
  var NS = "http://www.w3.org/2000/svg";

  var state = { d: 15, dmg: 0, preset: "aa" };

  /* log slider: 0..1000 ↔ 0.2..500 µm */
  var DMIN = 0.2, DMAX = 500;
  function sliderToD(v) { return DMIN * Math.pow(DMAX / DMIN, v / 1000); }
  function dToSlider(d) { return Math.round(1000 * Math.log(d / DMIN) / Math.log(DMAX / DMIN)); }
  function roundD(d) { return d < 2 ? Math.round(d * 10) / 10 : d < 30 ? Math.round(d * 2) / 2 : Math.round(d / 5) * 5; }

  function num(x, dp) {
    var s = x.toFixed(dp);
    return lang() === "az" ? s.replace(".", ",") : s;
  }
  function fmtV(v) { return v >= 10 ? num(v, 0) : num(v, 1); }
  function fmtT(ms) { return ms >= 100 ? num(ms, 0) : ms >= 10 ? num(ms, 1) : num(ms, 2); }

  function model() {
    var d = state.d;
    var vB = Math.sqrt(d);
    var hasM = d <= MAX_MYELIN_D;
    var vM = 6 * d;
    var vDam = Math.max(vB * 1.5, 0.3);          // crawling across a demyelinated patch
    var nd = Math.round((state.dmg / 100) * N);
    var damaged = {};
    for (var k = 0; k < nd; k++) damaged[ORDER[k]] = true;
    var blockAt = -1;
    if (state.dmg >= BLOCK_AT) for (var j = 0; j < N; j++) if (damaged[j]) { blockAt = j; break; }
    var seg = LEN / N, times = [], tot = 0;
    for (var i = 0; i < N; i++) {
      if (i === blockAt) break;
      var t = seg / (damaged[i] ? vDam : vM);
      times.push(t); tot += t;
    }
    return { d: d, vB: vB, hasM: hasM, vM: vM, damaged: damaged, nd: nd, blockAt: blockAt, times: times,
             tB: LEN / vB, tM: tot, effM: blockAt < 0 ? LEN / tot : null };
  }

  /* ---------- drawing ---------- */
  var el = {};
  function mk(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    (parent || svg).appendChild(e);
    return e;
  }
  function text(x, y, s, cls, anchor) {
    var t = mk("text", { x: x, y: y, class: cls || "cv-lbl", "text-anchor": anchor || "start" });
    t.textContent = s;
    return t;
  }

  function draw() {
    var m = model();
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var segW = (X1 - X0) / N;

    // lane labels
    text(X0, YB - 44, pick(TXT.bare), "cv-lane");
    text(X0, YM - 62, pick(TXT.myel), "cv-lane");

    // bare axon
    mk("rect", { x: X0, y: YB - 9, width: X1 - X0, height: 18, rx: 9, class: "cv-axon" });
    el.bTrail = mk("rect", { x: X0, y: YB - 9, width: 0, height: 18, rx: 9, class: "cv-trail" });
    el.bHead = mk("circle", { cx: X0, cy: YB, r: 0, class: "cv-head" });

    // myelinated axon
    el.nodes = [];
    if (m.hasM) {
      mk("rect", { x: X0, y: YM - 7, width: X1 - X0, height: 14, rx: 7, class: "cv-axon" });
      el.mTrail = mk("rect", { x: X0, y: YM - 7, width: 0, height: 14, rx: 7, class: "cv-trail" });
      for (var i = 0; i < N; i++) {
        var x = X0 + i * segW + 4, w = segW - 8;
        if (m.damaged[i]) {
          mk("rect", { x: x, y: YM - 13, width: w, height: 26, rx: 8, class: "cv-sheath cv-sheath--bad" });
        } else {
          mk("rect", { x: x, y: YM - 17, width: w, height: 34, rx: 12, class: "cv-sheath" });
        }
      }
      for (var n = 0; n <= N; n++) {
        el.nodes.push(mk("circle", { cx: X0 + n * segW, cy: YM, r: 4, class: "cv-node" }));
      }
      el.mHead = mk("circle", { cx: X0, cy: YM, r: 0, class: "cv-head" });
      // little key
      text(X0 + segW * 0.5, YM + 40, pick(TXT.sheath), "cv-key", "middle");
      text(X0 + segW, YM - 29, pick(TXT.node), "cv-key", "start");
      if (m.blockAt >= 0) {
        var bx = X0 + (m.blockAt + 0.5) * segW;
        el.block = mk("g", { class: "cv-block", opacity: 0 });
        mk("path", { d: "M" + (bx - 9) + " " + (YM - 9) + "L" + (bx + 9) + " " + (YM + 9) + "M" + (bx + 9) + " " + (YM - 9) + "L" + (bx - 9) + " " + (YM + 9) }, el.block);
      } else el.block = null;
    } else {
      mk("rect", { x: X0, y: YM - 9, width: X1 - X0, height: 18, rx: 9, class: "cv-axon cv-axon--none" });
      text((X0 + X1) / 2, YM + 4, pick(TXT.none), "cv-key", "middle");
      el.mTrail = el.mHead = el.block = null;
    }

    // finish line + ruler
    mk("line", { x1: X1 + 8, y1: YB - 34, x2: X1 + 8, y2: YM + 46, class: "cv-finish" });
    var ry = 330;
    mk("line", { x1: X0, y1: ry, x2: X1, y2: ry, class: "cv-ruler" });
    for (var c = 0; c <= 10; c++) {
      var cx = X0 + (c / 10) * (X1 - X0);
      mk("line", { x1: cx, y1: ry - 4, x2: cx, y2: ry + 4, class: "cv-ruler" });
      if (c % 2 === 0) text(cx, ry + 17, c + (c === 10 ? " " + pick(TXT.cm) : ""), "cv-tick", "middle");
    }
    el.bDone = text(X1 + 2, YB - 18, "", "cv-done", "end");
    el.mDone = text(X1 + 2, YM - 30, "", "cv-done", "end");
    el.slow = text(X1 + 14, 18, "", "cv-tick", "end");
    return m;
  }

  function readouts(m) {
    $("cv-vm").parentNode.classList.toggle("is-bad", m.hasM && m.blockAt >= 0);
    $("cv-vb").textContent = fmtV(m.vB) + " m/s";
    $("cv-tb").textContent = fmtT(m.tB * 1000) + " ms";
    if (!m.hasM) {
      $("cv-vm").textContent = "—"; $("cv-tm").textContent = "—"; $("cv-x").textContent = "—";
    } else if (m.blockAt >= 0) {
      $("cv-vm").textContent = pick(TXT.blocked); $("cv-tm").textContent = "—"; $("cv-x").textContent = "—";
    } else {
      $("cv-vm").textContent = fmtV(m.effM) + " m/s";
      $("cv-tm").textContent = fmtT(m.tM * 1000) + " ms";
      $("cv-x").textContent = "×" + fmtV(m.effM / m.vB);
    }
    $("cv-d-val").textContent = (state.d < 2 ? num(state.d, 1) : state.d < 30 ? num(state.d, state.d % 1 ? 1 : 0) : num(state.d, 0));
    $("cv-dmg-val").textContent = state.dmg;
    var key = state.preset in CAPTION ? state.preset : "custom";
    if (m.hasM && m.blockAt >= 0) key = "block";
    else if (key !== "squid" && key !== "ms" && state.dmg > 0) key = "ms";
    if (key === "ms2") key = "block";
    $("cv-caption").textContent = pick(CAPTION[key]);
    document.querySelectorAll(".cv-preset").forEach(function (b) {
      b.classList.toggle("is-active", b.dataset.preset === state.preset);
    });
  }

  /* ---------- animation ---------- */
  var raf = 0, run = null;
  function fire() {
    var m = draw();
    readouts(m);
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var slowest = Math.max(m.tB, m.hasM ? m.tM : 0);
    var fastest = Math.min(m.tB, m.hasM && m.tM > 0 ? m.tM : m.tB);
    var S = Math.min(Math.max(5 / slowest, 0.35 / fastest), 12 / slowest); // real s → screen s
    el.slow.textContent = pick(TXT.slow) + Math.round(S).toLocaleString(lang() === "az" ? "az" : "en");
    run = { m: m, S: S, t0: performance.now(), bDone: false, mDone: false };
    cancelAnimationFrame(raf);
    if (reduce) { frame(performance.now() + 1e9); return; }
    raf = requestAnimationFrame(frame);
  }

  function frame(now) {
    var r = run; if (!r) return;
    var m = r.m, segW = (X1 - X0) / N;
    var t = (now - r.t0) / 1000 / r.S;   // real seconds since firing

    // bare: smooth
    var fb = Math.min(1, t / m.tB), xb = X0 + fb * (X1 - X0);
    el.bTrail.setAttribute("width", Math.max(0, xb - X0));
    el.bHead.setAttribute("cx", xb); el.bHead.setAttribute("r", fb < 1 ? 9 : 0);
    if (fb >= 1 && !r.bDone) { r.bDone = true; el.bDone.textContent = pick(TXT.arrived) + " · " + fmtT(m.tB * 1000) + " ms"; }

    // myelinated: node to node
    var mDoneNow = true;
    if (m.hasM) {
      var acc = 0, x = X0, i = 0, inside = false;
      for (i = 0; i < m.times.length; i++) {
        if (t < acc + m.times[i]) {
          var f = (t - acc) / m.times[i];
          x = m.damaged[i] ? X0 + (i + f) * segW : X0 + i * segW;   // crawl through damage, jump otherwise
          inside = true;
          break;
        }
        acc += m.times[i];
      }
      if (!inside) x = X0 + m.times.length * segW;
      var reached = inside ? i : m.times.length;
      el.nodes.forEach(function (c, k) { c.classList.toggle("is-lit", k <= reached); });
      el.mTrail.setAttribute("width", Math.max(0, x - X0));
      el.mHead.setAttribute("cx", x);
      el.mHead.setAttribute("r", inside ? 9 : 0);
      if (!inside && !r.mDone) {
        r.mDone = true;
        if (m.blockAt >= 0) { el.block.setAttribute("opacity", 1); el.mDone.textContent = pick(TXT.blocked); el.mDone.classList.add("is-bad"); }
        else el.mDone.textContent = pick(TXT.arrived) + " · " + fmtT(m.tM * 1000) + " ms";
      }
      mDoneNow = !inside;
    }
    if (fb < 1 || !mDoneNow) raf = requestAnimationFrame(frame);
  }

  /* ---------- controls ---------- */
  var dS = $("cv-d"), dmgS = $("cv-dmg"), timer = 0;
  function sync() { dS.value = dToSlider(state.d); dmgS.value = state.dmg; }
  function soon() { clearTimeout(timer); timer = setTimeout(fire, 180); readouts(model()); }
  dS.addEventListener("input", function () { state.d = roundD(sliderToD(+dS.value)); state.preset = "custom"; soon(); });
  dmgS.addEventListener("input", function () { state.dmg = +dmgS.value; state.preset = "custom"; soon(); });
  $("cv-fire").addEventListener("click", fire);
  $("cv-reset").addEventListener("click", function () { state.d = 15; state.dmg = 0; state.preset = "aa"; sync(); fire(); });
  document.querySelectorAll(".cv-preset").forEach(function (b) {
    b.addEventListener("click", function () {
      var p = PRESETS[b.dataset.preset];
      state.d = p.d; state.dmg = p.dmg; state.preset = b.dataset.preset;
      sync(); fire();
    });
  });
  new MutationObserver(function () { fire(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  sync();
  readouts(draw());
  setTimeout(fire, 700);
})();
