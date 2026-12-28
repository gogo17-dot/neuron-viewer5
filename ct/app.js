/* Head CT reading room: scroll real CQ500 head CTs, change window, see the bleed, name it. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var D = window.AXON_CT, IMG = window.AXON_CT_IMG;
  var lang = function () { return document.documentElement.getAttribute("lang") === "az" ? "az" : "en"; };
  var pick = function (o) { return o ? (o[lang()] || o.en) : ""; };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var T = {
    slice: { en: "Slice", az: "Kəsik" }, of: { en: "of", az: "/" },
    q: { en: "What is on this scan?", az: "Bu skanda nə var?" }, ok: { en: "Correct.", az: "Düzdür." }, bad: { en: "Not quite. It is", az: "Tam yox. Bu:" },
    next: { en: "Next scan →", az: "Növbəti skan →" }, score: { en: "Score", az: "Hesab" }, best: { en: "best streak", az: "ən yaxşı seriya" },
    meas: { en: "Tap two points to measure.", az: "Ölçmək üçün iki nöqtəyə toxun." },
    open: { en: "Open this case →", az: "Bu halı aç →" }, keyS: { en: "Go to the key slice", az: "Əsas kəsiyə keç" }
  };
  var ORI_AZ = { R: "Sağ", L: "Sol", A: "Ön", P: "Arxa" };
  var st = { ci: 0, k: 0, win: "brain", outl: true, mode: "read", meas: [], q: null, score: 0, tries: 0, streak: 0 };
  var best = 0; try { best = +localStorage.getItem("axon_ct_best") || 0; } catch (e) {}
  var cv = $("ct-cv"), ctx = cv.getContext("2d"), ov = $("ct-ov"), wrap = $("ct-wrap");
  var SZ = 384; cv.width = SZ; cv.height = SZ;
  var cache = {};
  function src(c, k, bone) { return "c" + c.id + "/" + (bone ? "b" : "s") + "/" + ("0" + k).slice(-2) + ".jpg?v=1"; }
  function getImg(f, cb) {
    var im = cache[f];
    if (!im) { im = new Image(); im.src = f; cache[f] = im; }
    if (im.complete && im.naturalWidth) cb(im); else im.addEventListener("load", function () { cb(im); }, { once: true });
  }
  function preload(c, k) { [k - 2, k - 1, k + 1, k + 2].forEach(function (j) { if (j >= 0 && j < c.n) getImg(src(c, j, st.win === "bone"), function () {}); }); }
  function lut() {
    var w = D.windows[st.win], lo = w.L - w.W / 2, t = new Uint8ClampedArray(256), bone = st.win === "bone";
    for (var v = 0; v < 256; v++) { var hu = bone ? v / 255 * 2000 - 200 : v / 255 * 300 - 100; t[v] = Math.max(0, Math.min(255, (hu - lo) / w.W * 255)); }
    return t;
  }
  function caseNow() { return st.mode === "quiz" && st.q ? st.q.c : IMG[st.ci]; }
  var drawTok = 0;
  function draw() {
    var c = caseNow(), k = st.mode === "quiz" && st.q ? st.q.k : st.k, tok = ++drawTok;
    getImg(src(c, k, st.win === "bone"), function (im) {
      if (tok !== drawTok) return;
      ctx.drawImage(im, 0, 0, SZ, SZ);
      var d = ctx.getImageData(0, 0, SZ, SZ), p = d.data, t = lut();
      for (var i = 0; i < p.length; i += 4) { var g = t[p[i]]; p[i] = p[i + 1] = p[i + 2] = g; }
      ctx.putImageData(d, 0, 0);
    });
    preload(c, k);
    var ol = function (x) { return lang() === "az" ? ORI_AZ[x] : x; };
    var h = '<text x="8" y="196" class="ct-ori">' + ol("R") + '</text><text x="376" y="196" class="ct-ori" text-anchor="end">' + ol("L") + '</text>' +
      '<text x="192" y="20" class="ct-ori" text-anchor="middle">' + ol("A") + '</text><text x="192" y="378" class="ct-ori" text-anchor="middle">' + ol("P") + "</text>";
    var showFind = st.mode === "read" || (st.q && st.q.done);
    if (showFind && st.outl) {
      (c.out[k] || []).forEach(function (poly) { h += '<polygon class="ct-outl" points="' + poly.map(function (q) { return q.join(","); }).join(" ") + '"/>'; });
      (c.arrows || []).forEach(function (a, i) {
        if (a[0] !== k) return;
        var x = a[1], y = a[2], dx = x < 192 ? 1 : -1, dy = y < 192 ? 1 : -1, len = 44;
        var x0 = x + dx * len * 0.75, y0 = y + dy * len * 0.75;
        var tail = a.length > 3; if (tail) { x0 = a[3]; y0 = a[4]; }
        var ux = x - x0, uy = y - y0, L = Math.hypot(ux, uy); ux /= L; uy /= L;
        var hx = x - ux * 6, hy = y - uy * 6;
        h += '<line class="ct-arr" x1="' + x0 + '" y1="' + y0 + '" x2="' + hx + '" y2="' + hy + '"/>' +
          '<polygon class="ct-arrh" points="' + x + "," + y + " " + (hx - uy * 5) + "," + (hy + ux * 5) + " " + (hx + uy * 5) + "," + (hy - ux * 5) + '"/>';
        var lab = (D.arrowLab[c.id] || [])[i];
        if (lab) h += '<text class="ct-lab" x="' + x0 + '" y="' + (tail ? (y0 > y ? y0 + 14 : y0 - 6) : y0 + (dy > 0 ? 14 : -6)) + '" text-anchor="' + (tail ? "middle" : dx > 0 ? "start" : "end") + '">' + esc(pick(lab)) + "</text>";
      });
    }
    if (st.meas.length) {
      var m = st.meas;
      m.forEach(function (q) { h += '<circle class="ct-mdot" cx="' + q[0] + '" cy="' + q[1] + '" r="3.5"/>'; });
      if (m.length === 2) {
        var mm = Math.hypot(m[1][0] - m[0][0], m[1][1] - m[0][1]) * c.px;
        h += '<line class="ct-mline" x1="' + m[0][0] + '" y1="' + m[0][1] + '" x2="' + m[1][0] + '" y2="' + m[1][1] + '"/>' +
          '<text class="ct-lab ct-mlab" x="' + ((m[0][0] + m[1][0]) / 2 + 6) + '" y="' + ((m[0][1] + m[1][1]) / 2 - 6) + '">' + mm.toFixed(1) + " mm</text>";
      }
    }
    ov.innerHTML = h;
    $("ct-slider").max = c.n - 1; $("ct-slider").value = k;
    $("ct-pos").textContent = pick(T.slice) + " " + (k + 1) + " " + pick(T.of) + " " + c.n;
    $("ct-wnote").textContent = pick(D.windows[st.win].d);
    document.querySelectorAll(".ct-win").forEach(function (b) { var on = b.dataset.w === st.win; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", on); });
  }
  function info() {
    var box = $("ct-info");
    if (st.mode === "quiz") { quizBox(); return; }
    var c = IMG[st.ci], t = D.cases[c.id];
    var h = '<h3 class="ct-name">' + esc(pick(t.t)) + '</h3><p>' + esc(pick(t.sum)) + "</p>";
    if (c.type !== "normal") h += '<p><button type="button" class="hh-btn hh-btn--ghost" id="ct-key">' + esc(pick(T.keyS)) + "</button></p>";
    h += '<dl class="ct-check">';
    D.check.forEach(function (x) { h += "<dt>" + esc(pick(x)) + "</dt><dd>" + esc(pick(t[x.k])) + "</dd>"; });
    box.innerHTML = h + "</dl>";
    var kb = $("ct-key"); if (kb) kb.onclick = function () { st.k = c.key; st.meas = []; draw(); };
  }
  function cases() {
    var h = '<label class="ct-sel-l"><span>' + (lang() === "az" ? "Hal" : "Case") + '</span> <select id="ct-sel">';
    var groups = ["normal", "edh", "sdh", "sah", "iph", "ivh"];
    groups.forEach(function (g) {
      var items = IMG.map(function (c, i) { return [c, i]; }).filter(function (x) { return x[0].type === g; });
      if (!items.length) return;
      h += '<optgroup label="' + esc(pick(D.types[g])) + '">';
      items.forEach(function (x) { h += '<option value="' + x[1] + '"' + (x[1] === st.ci ? " selected" : "") + ">" + (x[1] + 1) + ". " + esc(pick(D.cases[x[0].id].t)) + "</option>"; });
      h += "</optgroup>";
    });
    h += '</select></label> <button type="button" class="hh-btn hh-btn--ghost ct-nav" data-d="-1" aria-label="Previous case">←</button><button type="button" class="hh-btn hh-btn--ghost ct-nav" data-d="1" aria-label="Next case">→</button>';
    $("ct-cases").innerHTML = h;
    var go = function (i) { st.ci = (i + IMG.length) % IMG.length; st.k = IMG[st.ci].key; st.meas = []; cases(); info(); draw(); };
    $("ct-sel").onchange = function () { go(+this.value); };
    document.querySelectorAll(".ct-nav").forEach(function (b) { b.onclick = function () { go(st.ci + (+b.dataset.d)); }; });
  }
  /* quiz */
  var TYPES = ["normal", "edh", "sdh", "sah", "iph", "ivh"];
  function newQ() {
    var c, prev = st.q && st.q.c;
    do { c = IMG[Math.floor(Math.random() * IMG.length)]; } while (c === prev && IMG.length > 1);
    var ks = [];
    if (c.type === "normal") { for (var j = 9; j < c.n - 6; j++) ks.push(j); }
    else { Object.keys(c.out).forEach(function (k) { ks.push(+k); }); c.arrows.forEach(function (a) { if (ks.indexOf(a[0]) < 0) ks.push(a[0]); }); ks.sort(function (a, b) { return a - b; }); var mid = ks.indexOf(c.key); ks = ks.slice(Math.max(0, mid - 2), mid + 3); if (c.type === "sah") ks = [11, 12, 13]; }
    st.q = { c: c, k: ks[Math.floor(Math.random() * ks.length)], done: false, pick: null };
    st.meas = []; draw(); quizBox();
  }
  function quizBox() {
    var q = st.q, h = '<p class="ct-qp"><b>' + esc(pick(T.q)) + '</b> <span class="ct-score">' + pick(T.score) + " " + st.score + "/" + st.tries + " · " + pick(T.best) + " " + best + "</span></p><div class=\"ct-opts\">";
    TYPES.forEach(function (t) {
      var cls = "";
      if (q.done) { if (t === q.c.type) cls = " is-right"; else if (t === q.pick) cls = " is-wrong"; }
      h += '<button type="button" class="hh-btn hh-btn--ghost ct-opt' + cls + '" data-t="' + t + '"' + (q.done ? " disabled" : "") + ">" + esc(pick(D.types[t])) + "</button>";
    });
    h += "</div>";
    if (q.done) {
      var ok = q.pick === q.c.type;
      h += '<p class="ct-verdict ' + (ok ? "is-ok" : "is-bad") + '">' + (ok ? pick(T.ok) : pick(T.bad) + " " + esc(pick(D.types[q.c.type]).toLowerCase()) + ".") + "</p><p>" + esc(pick(D.tell[q.c.type])) + "</p>" +
        '<p><button type="button" class="hh-btn" id="ct-nextq">' + pick(T.next) + '</button> <button type="button" class="hh-btn hh-btn--ghost" id="ct-openc">' + pick(T.open) + "</button></p>";
    }
    $("ct-info").innerHTML = h;
    document.querySelectorAll(".ct-opt").forEach(function (b) { b.onclick = function () { answer(b.dataset.t); }; });
    if (q.done) { $("ct-nextq").onclick = newQ; $("ct-openc").onclick = function () { st.ci = IMG.indexOf(q.c); st.k = q.k; setMode("read"); }; }
  }
  function answer(t) {
    var q = st.q; if (q.done) return;
    q.done = true; q.pick = t; st.tries++;
    if (t === q.c.type) { st.score++; st.streak++; if (st.streak > best) { best = st.streak; try { localStorage.setItem("axon_ct_best", best); } catch (e) {} } } else st.streak = 0;
    draw(); quizBox();
  }
  function setMode(m) {
    st.mode = m; st.meas = []; st.measOn = false; $("ct-measure").classList.remove("is-active");
    document.querySelectorAll(".ct-mode").forEach(function (b) { var on = b.dataset.mode === m; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", on); });
    $("ct-cases").hidden = m === "quiz";
    if (m === "quiz") newQ(); else { cases(); info(); draw(); }
  }
  /* scrolling */
  function step(d) {
    var c = caseNow();
    if (st.mode === "quiz") { st.q.k = Math.max(0, Math.min(c.n - 1, st.q.k + d)); }
    else st.k = Math.max(0, Math.min(c.n - 1, st.k + d));
    st.meas = []; draw();
  }
  $("ct-prev").onclick = function () { step(-1); };
  $("ct-next").onclick = function () { step(1); };
  $("ct-slider").oninput = function () { var v = +this.value; if (st.mode === "quiz") st.q.k = v; else st.k = v; st.meas = []; draw(); };
  wrap.addEventListener("wheel", function (e) { e.preventDefault(); step(e.deltaY > 0 ? 1 : -1); }, { passive: false });
  var drag = null;
  function pt(e) { var r = wrap.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * SZ, (e.clientY - r.top) / r.height * SZ]; }
  wrap.addEventListener("pointerdown", function (e) {
    if (st.measOn) { var p = pt(e); if (st.meas.length >= 2) st.meas = []; st.meas.push([Math.round(p[0]), Math.round(p[1])]); draw(); return; }
    drag = { y: e.clientY, acc: 0 }; wrap.setPointerCapture(e.pointerId);
  });
  wrap.addEventListener("pointermove", function (e) { if (!drag) return; var dy = e.clientY - drag.y; drag.y = e.clientY; drag.acc += dy; while (Math.abs(drag.acc) > 14) { step(drag.acc > 0 ? 1 : -1); drag.acc -= 14 * Math.sign(drag.acc); } });
  ["pointerup", "pointercancel"].forEach(function (ev) { wrap.addEventListener(ev, function () { drag = null; }); });
  document.addEventListener("keydown", function (e) {
    if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); step(1); }
  });
  document.querySelectorAll(".ct-win").forEach(function (b) { b.onclick = function () { st.win = b.dataset.w; draw(); }; });
  document.querySelectorAll(".ct-mode").forEach(function (b) { b.onclick = function () { setMode(b.dataset.mode); }; });
  $("ct-outl").onchange = function () { st.outl = this.checked; draw(); };
  $("ct-measure").onclick = function () { st.measOn = !st.measOn; st.meas = []; this.classList.toggle("is-active", st.measOn); this.setAttribute("aria-pressed", st.measOn); $("ct-mhint").textContent = st.measOn ? pick(T.meas) : ""; draw(); };
  var q0 = (location.hash.match(/case=(\d+)/) || [])[1];
  if (q0) { var f = IMG.findIndex(function (c) { return String(c.id) === q0 || String(IMG.indexOf(c) + 1) === q0; }); if (f >= 0) st.ci = f; }
  st.k = IMG[st.ci].key;
  setMode("read");
  new MutationObserver(function () { if (st.mode === "quiz") { draw(); quizBox(); } else { cases(); info(); draw(); } }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
