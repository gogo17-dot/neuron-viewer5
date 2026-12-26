/* Real brain specimens: study, quick quiz and a timed practical with typed answers. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var S = window.SPEC;
  var lang = function () { return document.documentElement.getAttribute("lang") === "az" ? "az" : "en"; };
  var pick = function (o) { return o ? (o[lang()] || o.en) : ""; };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var T = {
    tap: { en: "Tap a numbered pin to name it, or show all names below.", az: "Adını görmək üçün nömrəli sancağa toxun və ya aşağıda bütün adları göstər." },
    all: { en: "Show all names", az: "Bütün adları göstər" }, hide: { en: "Hide names", az: "Adları gizlət" },
    q: { en: "Name the structure at the pin", az: "Sancaqdakı strukturu adlandır" },
    ok: { en: "Correct.", az: "Düzdür." }, bad: { en: "Not quite. It is", az: "Tam yox. Bu:" }, slow: { en: "Time's up. It is", az: "Vaxt bitdi. Bu:" },
    next: { en: "Next →", az: "Növbəti →" }, score: { en: "Score", az: "Hesab" }, streak: { en: "streak", az: "ardıcıl" },
    type: { en: "Type the name (English or Azerbaijani)…", az: "Adını yaz (azərbaycanca və ya ingiliscə)…" }, check: { en: "Check", az: "Yoxla" }, skip: { en: "Skip", az: "Keç" },
    start: { en: "Start the practical", az: "Praktikanı başla" }, again: { en: "Try again", az: "Yenidən" },
    intro: { en: "20 pins on real specimens, 30 seconds each. Type the name in English or Azerbaijani; small spelling slips are accepted. This is how the neuroanatomy station works at the Brain Bee.", az: "Real preparatlarda 20 sancaq, hər biri üçün 30 saniyə. Adı azərbaycanca və ya ingiliscə yaz; kiçik yazı səhvləri qəbul olunur. Brain Bee-də neyroanatomiya stansiyası belə keçir." },
    of: { en: "of", az: "/" }, done: { en: "Practical finished", az: "Praktika bitdi" }, best: { en: "Best", az: "Ən yaxşı" },
    missed: { en: "Review what you missed", az: "Səhv etdiklərinə bax" }, perfect: { en: "No mistakes. Well done.", az: "Heç bir səhv yoxdur. Əla." },
    yours: { en: "your answer", az: "sənin cavabın" }, blank: { en: "no answer", az: "cavab yoxdur" },
    credit: { en: "Photo: John A. Beal, PhD, LSU Health Sciences Center Shreveport, CC BY 2.5", az: "Foto: John A. Beal, PhD, LSU Health Sciences Center Shreveport, CC BY 2.5" }
  };
  var st = { mode: "study", i: 0, sel: null, names: false, q: null, score: 0, tries: 0, streak: 0, pr: null, timer: null };

  /* ---------- drawing ---------- */
  function drawSpec(sp, pins, opts) {
    opts = opts || {};
    var box = $("sp-stage");
    var r = Math.max(sp.w, sp.h) / 46;
    var h = '<div class="sp-imgwrap" style="aspect-ratio:' + sp.w + "/" + sp.h + '"><img src="img/' + sp.img + '?v=1" alt="' + esc(pick(sp.t)) + '" /><svg viewBox="0 0 ' + sp.w + " " + sp.h + '">';
    pins.forEach(function (pp) {
      var p = sp.p[pp.k], on = pp.on;
      h += '<g class="sp-pin' + (on ? " is-on" : "") + (pp.quiz ? " is-quiz" : "") + '" data-k="' + pp.k + '">';
      if (pp.quiz) h += '<circle cx="' + p.x + '" cy="' + p.y + '" r="' + (r * 1.15) + '" class="sp-ring"/><circle cx="' + p.x + '" cy="' + p.y + '" r="' + (r * 0.35) + '" class="sp-core"/>';
      else h += '<circle cx="' + p.x + '" cy="' + p.y + '" r="' + r + '" class="sp-dot"/><text x="' + p.x + '" y="' + (p.y + r * 0.42) + '" class="sp-num" style="font-size:' + (r * 1.15) + 'px">' + (pp.k + 1) + "</text>";
      h += "</g>";
    });
    h += '</svg></div><p class="sp-credit">' + esc(pick(sp.ori)) + " · " + esc(pick(T.credit)) + "</p>";
    box.innerHTML = h;
    /* a tap picks the nearest pin, so close pins never steal each other's taps */
    var svg = box.querySelector("svg");
    if (opts.click) svg.addEventListener("click", function (e) {
      var pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
      var q = pt.matrixTransform(svg.getScreenCTM().inverse()), best = -1, bd = Infinity;
      pins.forEach(function (pp) { var p = sp.p[pp.k], d = Math.hypot(p.x - q.x, p.y - q.y); if (d < bd) { bd = d; best = pp.k; } });
      if (best >= 0 && bd < r * 3) opts.click(best);
    });
  }

  /* ---------- study ---------- */
  function nav() {
    $("sp-list").innerHTML = S.map(function (s, i) { return '<button type="button" class="sp-pick' + (i === st.i && st.mode === "study" ? " is-active" : "") + '" data-i="' + i + '">' + esc(pick(s.t)) + ' <span class="sp-count">' + s.p.length + "</span></button>"; }).join("");
    $("sp-list").querySelectorAll(".sp-pick").forEach(function (b) { b.addEventListener("click", function () { stopTimer(); setMode("study"); st.i = +b.dataset.i; st.sel = null; render(); if (window.innerWidth < 900) $("sp-stage").scrollIntoView({ behavior: "smooth" }); }); });
    var sel = $("sp-sel");
    sel.innerHTML = S.map(function (s, i) { return '<option value="' + i + '"' + (i === st.i ? " selected" : "") + ">" + esc(pick(s.t)) + "</option>"; }).join("");
    sel.hidden = st.mode !== "study";
  }
  function study() {
    var sp = S[st.i];
    $("sp-title").textContent = pick(sp.t);
    drawSpec(sp, sp.p.map(function (_, k) { return { k: k, on: k === st.sel }; }), { click: function (k) { st.sel = st.sel === k ? null : k; study(); } });
    var h = "";
    if (st.sel != null) { var p = sp.p[st.sel]; h += '<p class="sp-name"><b>' + (st.sel + 1) + ".</b> " + esc(lang() === "az" ? p.az : p.en) + ' <span class="sp-alt">' + esc(lang() === "az" ? p.en : p.az) + "</span></p>"; }
    else h += '<p class="sp-hint">' + esc(pick(T.tap)) + "</p>";
    h += '<button type="button" class="hh-btn hh-btn--ghost" id="sp-names">' + esc(pick(st.names ? T.hide : T.all)) + "</button>";
    if (st.names) h += '<ol class="sp-legend">' + sp.p.map(function (p, k) { return '<li class="' + (k === st.sel ? "is-on" : "") + '">' + esc(lang() === "az" ? p.az : p.en) + "</li>"; }).join("") + "</ol>";
    $("sp-panel").innerHTML = h;
    $("sp-names").addEventListener("click", function () { st.names = !st.names; study(); });
  }

  /* ---------- quick quiz ---------- */
  function allPins() { var a = []; S.forEach(function (s, i) { s.p.forEach(function (_, k) { a.push([i, k]); }); }); return a; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function nameOf(i, k) { var p = S[i].p[k]; return lang() === "az" ? p.az : p.en; }
  function newQ() {
    var a = allPins(), pk = a[Math.floor(Math.random() * a.length)], right = nameOf(pk[0], pk[1]);
    var same = shuffle(S[pk[0]].p.map(function (_, k) { return [pk[0], k]; }).filter(function (x) { return x[1] !== pk[1]; }));
    var others = shuffle(a.filter(function (x) { return x[0] !== pk[0]; }));
    var opts = [right];
    same.concat(others).forEach(function (x) { var n = nameOf(x[0], x[1]); if (opts.length < 4 && opts.indexOf(n) < 0) opts.push(n); });
    st.q = { i: pk[0], k: pk[1], opts: shuffle(opts), right: right, done: false, pick: null };
  }
  function quiz() {
    var q = st.q, sp = S[q.i];
    $("sp-title").textContent = pick(sp.t);
    drawSpec(sp, [{ k: q.k, quiz: true }]);
    var h = '<p class="sp-qp"><b>' + esc(pick(T.q)) + '</b></p><div class="sp-opts">';
    q.opts.forEach(function (o) {
      var cls = "hh-btn hh-btn--ghost sp-opt"; if (q.done && o === q.right) cls += " is-right"; else if (q.done && o === q.pick) cls += " is-wrong";
      h += '<button type="button" class="' + cls + '"' + (q.done ? " disabled" : "") + ">" + esc(o) + "</button>";
    });
    h += "</div>";
    if (q.done) h += '<p class="sp-verdict ' + (q.pick === q.right ? "is-ok" : "is-bad") + '">' + esc(q.pick === q.right ? pick(T.ok) : pick(T.bad) + " " + q.right + ".") + '</p><button type="button" class="hh-btn" id="sp-next">' + esc(pick(T.next)) + "</button>";
    h += '<p class="sp-score">' + esc(pick(T.score)) + ": " + st.score + " / " + st.tries + " · " + esc(pick(T.streak)) + " " + st.streak + "</p>";
    $("sp-panel").innerHTML = h;
    $("sp-panel").querySelectorAll(".sp-opt").forEach(function (b) {
      b.addEventListener("click", function () { if (q.done) return; q.done = true; q.pick = b.textContent; st.tries++; if (q.pick === q.right) { st.score++; st.streak++; } else st.streak = 0; quiz(); });
    });
    var nx = $("sp-next"); if (nx) nx.addEventListener("click", function () { newQ(); quiz(); });
  }

  /* ---------- practical (typed, timed) ---------- */
  function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ə/g, "e").replace(/ı/g, "i").replace(/\([^)]*\)/g, " ").replace(/[^a-z0-9]+/g, " ").replace(/\b(the|of|a)\b/g, " ").replace(/\s+/g, " ").trim(); }
  function lev(a, b) { var m = a.length, n = b.length, d = []; for (var i = 0; i <= m; i++) { d[i] = [i]; } for (var j = 1; j <= n; j++) d[0][j] = j; for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[m][n]; }
  function accepts(p, ans) {
    var a = norm(ans); if (!a) return false;
    var list = [p.en, p.az].concat(p.a || []).map(norm);
    return list.some(function (x) { if (!x) return false; if (x === a) return true; var tol = x.length > 12 ? 3 : x.length > 6 ? 2 : x.length >= 4 ? 1 : 0; return lev(x, a) <= tol; });
  }
  function stopTimer() { if (st.timer) { clearInterval(st.timer); st.timer = null; } }
  function prIntro() {
    $("sp-title").textContent = pick({ en: "Practical", az: "Praktika" });
    $("sp-stage").innerHTML = "";
    var best = 0; try { best = +localStorage.getItem("axon_spec_best") || 0; } catch (e) {}
    $("sp-panel").innerHTML = '<p class="sp-intro">' + esc(pick(T.intro)) + '</p><button type="button" class="hh-btn" id="sp-go">' + esc(pick(T.start)) + "</button>" + (best ? '<p class="sp-score">' + esc(pick(T.best)) + ": " + best + " / 20</p>" : "");
    $("sp-go").addEventListener("click", function () { st.pr = { qs: shuffle(allPins()).slice(0, 20), n: 0, score: 0, log: [] }; prQ(); });
  }
  function prQ() {
    var pr = st.pr, it = pr.qs[pr.n], sp = S[it[0]];
    $("sp-title").textContent = (pr.n + 1) + " " + pick(T.of) + " 20 · " + pick(sp.t);
    drawSpec(sp, [{ k: it[1], quiz: true }]);
    $("sp-panel").innerHTML = '<div class="sp-timer"><i id="sp-bar"></i></div><form id="sp-form" class="sp-form" autocomplete="off"><input id="sp-ans" type="text" placeholder="' + esc(pick(T.type)) + '" autocapitalize="off" spellcheck="false" /><button type="submit" class="hh-btn">' + esc(pick(T.check)) + '</button><button type="button" class="hh-btn hh-btn--ghost" id="sp-skip">' + esc(pick(T.skip)) + '</button></form><p class="sp-score">' + esc(pick(T.score)) + ": " + pr.score + "</p>";
    var left = 30, bar = $("sp-bar"), inp = $("sp-ans");
    try { inp.focus({ preventScroll: true }); } catch (e) {}
    stopTimer();
    st.timer = setInterval(function () { left -= 0.1; bar.style.width = Math.max(0, left / 30 * 100) + "%"; bar.classList.toggle("is-low", left < 8); if (left <= 0) submit(true); }, 100);
    function submit(timeout) {
      stopTimer();
      var p = sp.p[it[1]], ans = inp.value, ok = !timeout && accepts(p, ans);
      if (ok) pr.score++;
      pr.log.push({ it: it, ans: ans, ok: ok });
      $("sp-panel").innerHTML = '<p class="sp-verdict ' + (ok ? "is-ok" : "is-bad") + '">' + esc(ok ? pick(T.ok) + " " + (lang() === "az" ? p.az : p.en) : (timeout && !ans ? pick(T.slow) : pick(T.bad)) + " " + (lang() === "az" ? p.az : p.en) + ".") + '</p><button type="button" class="hh-btn" id="sp-next">' + esc(pick(T.next)) + "</button>";
      var nx = $("sp-next"); try { nx.focus({ preventScroll: true }); } catch (e) {}
      nx.addEventListener("click", function () { pr.n++; if (pr.n < 20) prQ(); else prEnd(); });
    }
    $("sp-form").addEventListener("submit", function (e) { e.preventDefault(); submit(false); });
    $("sp-skip").addEventListener("click", function () { submit(false); });
  }
  function prEnd() {
    var pr = st.pr, best = 0;
    try { best = Math.max(+localStorage.getItem("axon_spec_best") || 0, pr.score); localStorage.setItem("axon_spec_best", best); } catch (e) {}
    $("sp-title").textContent = pick(T.done);
    $("sp-stage").innerHTML = "";
    var miss = pr.log.filter(function (x) { return !x.ok; });
    var h = '<p class="sp-big">' + pr.score + " / 20</p><p class=\"sp-score\">" + esc(pick(T.best)) + ": " + best + " / 20</p>";
    h += miss.length ? "<h3 class=\"sp-h\">" + esc(pick(T.missed)) + '</h3><ul class="sp-miss">' + miss.map(function (x) { var sp = S[x.it[0]], p = sp.p[x.it[1]]; return '<li><button type="button" class="sp-link" data-i="' + x.it[0] + '" data-k="' + x.it[1] + '">' + esc(lang() === "az" ? p.az : p.en) + '</button> <span class="sp-alt">' + esc(pick(T.yours)) + ": " + esc(x.ans || pick(T.blank)) + "</span></li>"; }).join("") + "</ul>" : '<p class="sp-verdict is-ok">' + esc(pick(T.perfect)) + "</p>";
    h += '<button type="button" class="hh-btn" id="sp-go">' + esc(pick(T.again)) + "</button>";
    $("sp-panel").innerHTML = h;
    $("sp-go").addEventListener("click", function () { st.pr = { qs: shuffle(allPins()).slice(0, 20), n: 0, score: 0, log: [] }; prQ(); });
    $("sp-panel").querySelectorAll(".sp-link").forEach(function (b) { b.addEventListener("click", function () { setMode("study"); st.i = +b.dataset.i; st.sel = +b.dataset.k; render(); }); });
  }

  /* ---------- modes ---------- */
  function setMode(m) {
    stopTimer(); st.mode = m;
    document.querySelectorAll(".sp-mode").forEach(function (b) { b.classList.toggle("is-active", b.dataset.mode === m); b.setAttribute("aria-pressed", b.dataset.mode === m); });
    if (m === "quiz") { st.score = 0; st.tries = 0; st.streak = 0; newQ(); }
  }
  function render() {
    nav();
    if (st.mode === "study") study(); else if (st.mode === "quiz") quiz(); else if (st.pr && st.pr.n < 20 && st.timer) { /* keep running */ } else prIntro();
  }
  document.querySelectorAll(".sp-mode").forEach(function (b) { b.addEventListener("click", function () { setMode(b.dataset.mode); st.pr = null; render(); }); });
  $("sp-sel").addEventListener("change", function () { st.i = +this.value; st.sel = null; render(); });
  new MutationObserver(function () { if (st.mode === "practical" && st.timer) return; render(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  (function () { var q = new URLSearchParams(location.search); var s = q.get("s"); S.forEach(function (x, i) { if (x.id === s) st.i = i; }); var m = q.get("mode"); if (m === "quiz" || m === "practical") setMode(m); })();
  render();
})();
