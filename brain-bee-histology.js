/* AXON neurohistology: learn view + identification drill. Data: brain-bee-histology-data.js */
(function () {
  var D = window.AXON_HISTO;
  var app = document.getElementById("hx-app");
  if (!D || !app) return;
  var BEST_KEY = "axon_histo_best";
  var MISS_KEY = "axon_histo_misses";
  var DRILL_LEN = 12;

  var T = {
    all: { en: "All", az: "Hamısı" },
    neurons: { en: "Neurons", az: "Neyronlar" },
    glia: { en: "Glia", az: "Qliya" },
    regions: { en: "Regions", az: "Bölgələr" },
    fibres: { en: "Fibres", az: "Liflər" },
    pathology: { en: "Disease", az: "Xəstəlik" },
    stains: { en: "Stains", az: "Boyalar" },
    where: { en: "Where", az: "Harada" },
    stain: { en: "Stain", az: "Boya" },
    look: { en: "How to recognise it", az: "Necə tanımaq olar" },
    trap: { en: "Exam trap", az: "İmtahan tələsi" },
    hide: { en: "Hide labels", az: "Etiketləri gizlət" },
    show: { en: "Show labels", az: "Etiketləri göstər" },
    back: { en: "← All slides", az: "← Bütün preparatlar" },
    next: { en: "Next slide →", az: "Növbəti preparat →" },
    drillIt: { en: "Drill these slides →", az: "Bu preparatlarla məşq et →" },
    qWhat: { en: "What is on this slide?", az: "Bu preparatda nə var?" },
    qStain: { en: "Which stain was used?", az: "Hansı boya istifadə olunub?" },
    of: { en: "of", az: "/" },
    right: { en: "Correct.", az: "Düzdür." },
    wrong: { en: "Not quite. It is: ", az: "Yox. Düzgün cavab: " },
    cont: { en: "Next →", az: "Növbəti →" },
    finish: { en: "See result →", az: "Nəticəyə bax →" },
    done: { en: "Drill finished", az: "Məşq bitdi" },
    best: { en: "Best score on this device: ", az: "Bu cihazda ən yaxşı nəticə: " },
    again: { en: "New drill", az: "Yeni məşq" },
    missed: { en: "Review what you missed", az: "Səhv etdiklərinə bax" },
    missedNone: { en: "No misses. Try again tomorrow so it sticks.", az: "Səhv yoxdur. Yadda qalması üçün sabah yenə yoxla." },
    weak: { en: "Your most-missed slides come up more often.", az: "Ən çox səhv etdiyin preparatlar daha tez-tez çıxır." },
    stainsH: { en: "The 5 stains you need to know", az: "Bilməli olduğun 5 boya" },
    alt: { en: "Neurohistology slide", az: "Neyrohistologiya preparatı" },
    photo: { en: "Real photo", az: "Real foto" },
    diagram: { en: "Labelled diagram", az: "Etiketli sxem" },
    by: { en: "Photo: ", az: "Foto: " },
    real: { en: "real photo", az: "real foto" },
  };

  var state = { tab: "learn", filter: "all", open: null, labels: true, view: "photo", drill: null };

  function lang() { return document.documentElement.lang === "az" ? "az" : "en"; }
  function t(k) { return T[k][lang()]; }
  function p(o) { return o ? o[lang()] : ""; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function img(s, mode) {
    var suffix = mode === "q" ? "-q" : lang() === "az" ? "-az" : "";
    return "histology/" + s.id + suffix + ".svg";
  }
  function credit(s) {
    var ph = s.photo;
    var lic = ph.licenseUrl ? '<a href="' + ph.licenseUrl + '" target="_blank" rel="noopener">' + esc(ph.license) + "</a>" : esc(ph.license);
    return '<p class="hx-credit">' + esc(t("by")) + esc(ph.credit) + " · " + lic + ' · <a href="' + ph.source + '" target="_blank" rel="noopener">Wikimedia Commons</a></p>';
  }
  function byId(id) { return D.slides.filter(function (s) { return s.id === id; })[0]; }
  function readJSON(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function writeJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }

  /* ---------- Learn ---------- */
  function renderLearn() {
    if (state.open) return renderSlide(byId(state.open));
    var h = '<div class="hx-filters">';
    ["all", "neurons", "glia", "regions", "fibres", "pathology", "stains"].forEach(function (f) {
      h += '<button type="button" class="hx-chip' + (state.filter === f ? " is-on" : "") + '" data-filter="' + f + '">' + esc(t(f)) + "</button>";
    });
    h += "</div>";
    if (state.filter === "stains") {
      h += '<h2 class="hx-h">' + esc(t("stainsH")) + '</h2><ul class="hx-stains">';
      Object.keys(D.stains).forEach(function (k) {
        var st = D.stains[k];
        h += "<li><strong>" + esc(p(st)) + "</strong>: " + esc(p(st.what)) + "</li>";
      });
      return h + "</ul>";
    }
    h += '<div class="hx-grid">';
    D.slides.forEach(function (s) {
      if (state.filter !== "all" && s.group !== state.filter) return;
      h += '<button type="button" class="hx-card" data-open="' + s.id + '"><img loading="lazy" class="' + (s.photo ? "is-photo" : "") + '" src="' + (s.photo ? s.photo.file : img(s, "q")) + '" alt="' + esc(p(s.name)) + '"><strong>' + esc(p(s.name)) + "</strong><small>" + esc(p(D.stains[s.stain])) + (s.photo ? " · " + esc(t("real")) : "") + "</small></button>";
    });
    h += "</div>";
    h += '<div class="hx-row"><button type="button" class="hx-btn hx-btn--main" data-act="drill">' + esc(t("drillIt")) + "</button></div>";
    return h;
  }

  function renderSlide(s) {
    var i = D.slides.indexOf(s);
    var st = D.stains[s.stain];
    var showPhoto = s.photo && state.view === "photo";
    var h = '<div class="hx-view"><div>';
    if (s.photo) {
      h += '<div class="hx-filters"><button type="button" class="hx-chip' + (showPhoto ? " is-on" : "") + '" data-view="photo">' + esc(t("photo")) + '</button><button type="button" class="hx-chip' + (!showPhoto ? " is-on" : "") + '" data-view="diagram">' + esc(t("diagram")) + "</button></div>";
    }
    if (showPhoto) {
      h += '<img class="is-photo" src="' + s.photo.file + '" alt="' + esc(p(s.name)) + '"><p class="hx-photo-note">' + esc(p(s.photo.note)) + "</p>" + credit(s) + "</div><div>";
    } else {
      h += '<img src="' + (state.labels ? img(s) : img(s, "q")) + '" alt="' + esc(p(s.name)) + '">';
      h += '<div class="hx-row"><button type="button" class="hx-btn" data-act="labels">' + esc(t(state.labels ? "hide" : "show")) + "</button></div></div><div>";
    }
    h += "<h2>" + esc(p(s.name)) + "</h2>";
    h += '<p class="hx-meta">' + esc(p(st)) + "</p>";
    h += '<p class="hx-h">' + esc(t("where")) + "</p><p>" + esc(p(s.where)) + "</p>";
    h += '<p class="hx-h">' + esc(t("look")) + "</p><ul>";
    s.keys[lang()].forEach(function (k) { h += "<li>" + esc(k) + "</li>"; });
    h += "</ul>";
    h += '<p class="hx-h">' + esc(t("stain")) + "</p><p>" + esc(p(st.what)) + "</p>";
    h += '<div class="hx-tip"><strong>' + esc(t("trap")) + ":</strong> " + esc(p(s.trap)) + "</div>";
    h += '<div class="hx-row"><button type="button" class="hx-btn" data-act="close">' + esc(t("back")) + '</button><button type="button" class="hx-btn hx-btn--main" data-open="' + D.slides[(i + 1) % D.slides.length].id + '">' + esc(t("next")) + "</button></div>";
    return h + "</div></div>";
  }

  /* ---------- Drill ---------- */
  function newDrill() {
    var misses = readJSON(MISS_KEY, {});
    // weight: every slide once, plus extra copies of slides missed before
    var pool = D.slides.slice();
    D.slides.forEach(function (s) { for (var k = 0; k < Math.min(2, misses[s.id] || 0); k++) pool.push(s); });
    pool = shuffle(pool);
    var picked = [], seen = {};
    pool.forEach(function (s) { if (picked.length < DRILL_LEN && !seen[s.id]) { seen[s.id] = 1; picked.push(s); } });
    var stainKeys = Object.keys(D.stains);
    var qs = picked.map(function (s, n) {
      var kind = n % 3 === 2 ? "stain" : "what";
      var opts;
      if (kind === "what") {
        opts = shuffle([s.id].concat(shuffle(D.slides.filter(function (o) { return o.id !== s.id; })).slice(0, 3).map(function (o) { return o.id; })));
      } else {
        opts = shuffle([s.stain].concat(shuffle(stainKeys.filter(function (k) { return k !== s.stain; })).slice(0, 3)));
      }
      var usePhoto = !!s.photo && (kind === "what" || s.photo.stainOk);
      return { slide: s.id, kind: kind, opts: opts, answer: kind === "what" ? s.id : s.stain, picked: null, photo: usePhoto };
    });
    state.drill = { qs: qs, i: 0, score: 0, done: false };
  }

  function optLabel(q, o) { return q.kind === "what" ? p(byId(o).name) : p(D.stains[o]); }

  function renderDrill() {
    if (!state.drill) newDrill();
    var d = state.drill;
    if (d.done) return renderResult();
    var q = d.qs[d.i], s = byId(q.slide), answered = q.picked !== null;
    var pic = q.photo ? '<img class="is-photo" src="' + s.photo.file + '" alt="' + esc(t("alt")) + '">' + (answered ? credit(s) : "") : '<img src="' + (answered ? img(s) : img(s, "q")) + '" alt="' + esc(t("alt")) + '">';
    var h = '<div class="hx-drill"><div>' + pic + "</div><div>";
    h += '<p class="hx-progress">' + (d.i + 1) + " " + esc(t("of")) + " " + d.qs.length + " · " + d.score + " ✓</p>";
    h += '<p class="hx-q">' + esc(t(q.kind === "what" ? "qWhat" : "qStain")) + '</p><div class="bb-choice-list">';
    q.opts.forEach(function (o) {
      var cls = "bb-choice";
      if (answered) { if (o === q.answer) cls += " is-right"; else if (o === q.picked) cls += " is-wrong"; }
      h += '<button type="button" class="' + cls + '" data-pick="' + o + '"' + (answered ? " disabled" : "") + ">" + esc(optLabel(q, o)) + "</button>";
    });
    h += "</div>";
    if (answered) {
      var ok = q.picked === q.answer;
      h += '<div class="hx-why"><strong>' + esc(ok ? t("right") : t("wrong") + optLabel(q, q.answer)) + "</strong> ";
      h += esc(q.kind === "what" ? s.keys[lang()][0] + "." : p(D.stains[s.stain].what)) + "</div>";
      h += '<div class="hx-row"><button type="button" class="hx-btn hx-btn--main" data-act="next">' + esc(t(d.i + 1 < d.qs.length ? "cont" : "finish")) + "</button></div>";
    }
    return h + "</div></div>";
  }

  function renderResult() {
    var d = state.drill;
    var best = readJSON(BEST_KEY, 0);
    var h = '<h2 class="hx-h">' + esc(t("done")) + '</h2><p class="hx-score">' + d.score + " / " + d.qs.length + "</p>";
    h += "<p>" + esc(t("best")) + best + " / " + DRILL_LEN + "</p>";
    var missed = d.qs.filter(function (q) { return q.picked !== q.answer; });
    h += '<p class="hx-h">' + esc(t("missed")) + "</p>";
    if (!missed.length) h += "<p>" + esc(t("missedNone")) + "</p>";
    else {
      h += '<div class="hx-grid">';
      var seen = {};
      missed.forEach(function (q) {
        if (seen[q.slide]) return; seen[q.slide] = 1;
        var s = byId(q.slide);
        h += '<button type="button" class="hx-card" data-review="' + s.id + '"><img loading="lazy" src="' + img(s) + '" alt=""><strong>' + esc(p(s.name)) + "</strong><small>" + esc(p(D.stains[s.stain])) + "</small></button>";
      });
      h += "</div><p class=\"hx-note\">" + esc(t("weak")) + "</p>";
    }
    h += '<div class="hx-row"><button type="button" class="hx-btn hx-btn--main" data-act="again">' + esc(t("again")) + "</button></div>";
    return h;
  }

  /* ---------- wiring ---------- */
  function render() {
    document.getElementById("hx-tab-learn").classList.toggle("is-on", state.tab === "learn");
    document.getElementById("hx-tab-drill").classList.toggle("is-on", state.tab === "drill");
    app.innerHTML = state.tab === "learn" ? renderLearn() : renderDrill();
  }
  function go(tab) { state.tab = tab; render(); app.scrollIntoView({ block: "nearest" }); }

  document.getElementById("hx-tab-learn").addEventListener("click", function () { go("learn"); });
  document.getElementById("hx-tab-drill").addEventListener("click", function () { go("drill"); });

  app.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.filter) { state.filter = b.dataset.filter; return render(); }
    if (b.dataset.view) { state.view = b.dataset.view; return render(); }
    if (b.dataset.open) { state.open = b.dataset.open; state.labels = true; state.view = "photo"; render(); return app.scrollIntoView({ block: "start", behavior: "smooth" }); }
    if (b.dataset.review) { state.tab = "learn"; state.open = b.dataset.review; state.labels = true; return render(); }
    if (b.dataset.pick && state.drill) {
      var d = state.drill, q = d.qs[d.i];
      if (q.picked !== null) return;
      q.picked = b.dataset.pick;
      var misses = readJSON(MISS_KEY, {});
      if (q.picked === q.answer) { d.score++; if (misses[q.slide]) misses[q.slide]--; }
      else misses[q.slide] = (misses[q.slide] || 0) + 1;
      writeJSON(MISS_KEY, misses);
      render();
      var why = app.querySelector(".hx-row");
      if (why && why.getBoundingClientRect().bottom > window.innerHeight) why.scrollIntoView({ block: "end", behavior: "smooth" });
      return;
    }
    var act = b.dataset.act;
    if (act === "labels") { state.labels = !state.labels; return render(); }
    if (act === "close") { state.open = null; return render(); }
    if (act === "drill") { newDrill(); return go("drill"); }
    if (act === "again") { newDrill(); return render(); }
    if (act === "next") {
      var dr = state.drill;
      if (dr.i + 1 < dr.qs.length) dr.i++;
      else { dr.done = true; if (dr.score > readJSON(BEST_KEY, 0)) writeJSON(BEST_KEY, dr.score); }
      return render();
    }
  });

  if (location.hash === "#drill") state.tab = "drill";
  var prev = window.__neyronAfterSetLang;
  window.__neyronAfterSetLang = function (l) { if (typeof prev === "function") prev(l); render(); };
  render();
})();
