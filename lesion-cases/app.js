/* Where's the lesion? — clinical localisation practice. */
(function () {
  "use strict";
  var C = window.LC_CASES, $ = function (id) { return document.getElementById(id); };
  if (!C || !$("lc-box")) return;
  var lang = function () { return document.documentElement.getAttribute("lang") === "az" ? "az" : "en"; };
  var pick = function (o) { return o ? (o[lang()] || o.en) : ""; };
  var T = {
    of: { en: "Case {n} of {t}", az: "{t} haldan {n}-ci hal" },
    q: { en: "Where is the lesion?", az: "Zədə haradadır?" },
    right: { en: "Correct!", az: "Düzdür!" }, wrong: { en: "Not quite. The answer is:", az: "Tam yox. Cavab:" },
    next: { en: "Next case →", az: "Növbəti hal →" }, score: { en: "Score", az: "Xal" },
    done: { en: "You finished this set!", az: "Bu dəsti bitirdin!" },
    again: { en: "Start again", az: "Yenidən başla" }, review: { en: "Retry the ones I missed", az: "Səhv etdiklərimi təkrarla" },
    best: { en: "Best so far", az: "Ən yaxşı nəticə" },
    reg: { bs: { en: "Brainstem", az: "Beyin gövdəsi" }, sc: { en: "Spinal cord", az: "Onurğa beyni" }, cx: { en: "Brain and vision", az: "Beyin və görmə" } },
  };
  var st = { filter: "all", order: [], i: 0, score: 0, answered: null, missed: [], shuf: [] };
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem("axon_lc_" + k) || "null"); localStorage.setItem("axon_lc_" + k, JSON.stringify(v)); } catch (e) { return null; } }

  function start(list) {
    st.order = list || shuffle(C.map(function (_, i) { return i; }).filter(function (i) { return st.filter === "all" || C[i].r === st.filter; }));
    st.i = 0; st.score = 0; st.missed = []; st.answered = null; prep(); render();
  }
  function prep() { var c = C[st.order[st.i]]; st.shuf = shuffle(c.o.map(function (_, k) { return k; })); }
  function render() {
    var box = $("lc-box"), h = "";
    if (st.i >= st.order.length) {
      var key = "best_" + st.filter, best = store(key) || 0, pct = Math.round(100 * st.score / st.order.length);
      if (pct > best) store(key, pct);
      h += '<p class="lc-done">' + pick(T.done) + "</p>";
      h += '<p class="lc-big">' + st.score + " / " + st.order.length + "</p>";
      h += '<p class="lc-best">' + pick(T.best) + ": " + Math.max(best, pct) + "%</p>";
      h += '<div class="lc-actions"><button type="button" class="hh-btn" id="lc-again">' + pick(T.again) + "</button>";
      if (st.missed.length) h += '<button type="button" class="hh-btn hh-btn--ghost" id="lc-review">' + pick(T.review) + " (" + st.missed.length + ")</button>";
      h += "</div>";
      box.innerHTML = h;
      $("lc-again").addEventListener("click", function () { start(); });
      if ($("lc-review")) $("lc-review").addEventListener("click", function () { start(shuffle(st.missed.slice())); });
      return;
    }
    var c = C[st.order[st.i]];
    h += '<div class="lc-meta"><span>' + pick(T.of).replace("{n}", st.i + 1).replace("{t}", st.order.length) + '</span><span class="lc-reg lc-reg--' + c.r + '">' + pick(T.reg[c.r]) + "</span><span>" + pick(T.score) + ": " + st.score + "</span></div>";
    h += '<p class="lc-stem">' + pick(c.st) + "</p>";
    h += '<p class="lc-q">' + pick(T.q) + "</p><div class=\"lc-opts\">";
    st.shuf.forEach(function (k) {
      var cls = "lc-opt";
      if (st.answered !== null) { if (k === c.a) cls += " is-right"; else if (k === st.answered) cls += " is-wrong"; }
      h += '<button type="button" class="' + cls + '" data-k="' + k + '"' + (st.answered !== null ? " disabled" : "") + ">" + pick(c.o[k]) + "</button>";
    });
    h += "</div>";
    if (st.answered !== null) {
      var ok = st.answered === c.a;
      h += '<div class="lc-ex"><p class="lc-verdict ' + (ok ? "is-ok" : "is-bad") + '">' + (ok ? pick(T.right) : pick(T.wrong) + " " + pick(c.o[c.a])) + "</p>";
      h += "<p>" + pick(c.ex) + "</p>";
      if (c.go && c.go.length) h += '<div class="lc-go">' + c.go.map(function (g) { return '<a class="hh-btn hh-btn--ghost" href="' + g[0] + '">' + (lang() === "az" ? g[2] : g[1]) + " →</a>"; }).join("") + "</div>";
      h += '<button type="button" class="hh-btn lc-next" id="lc-next">' + pick(T.next) + "</button></div>";
    }
    box.innerHTML = h;
    box.querySelectorAll(".lc-opt").forEach(function (b) { b.addEventListener("click", function () { answer(+b.dataset.k); }); });
    if ($("lc-next")) $("lc-next").addEventListener("click", function () { st.i++; st.answered = null; if (st.i < st.order.length) prep(); render(); window.scrollTo({ top: $("lc-box").getBoundingClientRect().top + scrollY - 90, behavior: "smooth" }); });
  }
  function answer(k) {
    if (st.answered !== null) return;
    var c = C[st.order[st.i]]; st.answered = k;
    if (k === c.a) st.score++; else st.missed.push(st.order[st.i]);
    render();
  }
  document.querySelectorAll(".lc-filter").forEach(function (b) {
    b.addEventListener("click", function () {
      st.filter = b.dataset.f;
      document.querySelectorAll(".lc-filter").forEach(function (x) { x.classList.toggle("is-active", x === b); x.setAttribute("aria-pressed", x === b); });
      start();
    });
  });
  document.querySelectorAll(".lc-filter").forEach(function (b) {
    var n = C.filter(function (c) { return b.dataset.f === "all" || c.r === b.dataset.f; }).length;
    var s = document.createElement("span"); s.className = "lc-n"; s.textContent = " " + n; b.appendChild(s);
  });
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  start();
  window.__lc = st;
})();
