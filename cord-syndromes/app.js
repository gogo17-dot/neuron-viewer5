/* Spinal cord syndromes: explorer and two quizzes. Section geometry from ../brainstem-sections/levels.js. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var NS = "http://www.w3.org/2000/svg", MX = 380, W = 760, H = 470;
  var D = window.CORD_SYN, LV = {};
  (window.BSS_LEVELS || []).forEach(function (l) { LV[l.id] = l; });
  var lang = function () { return document.documentElement.getAttribute("lang") === "az" ? "az" : "en"; };
  var pick = function (o) { return o ? (o[lang()] || o.en) : ""; };
  var T = {
    dorsal: { en: "dorsal (back)", az: "dorsal (arxa)" }, ventral: { en: "ventral (front)", az: "ventral (ön)" },
    pl: { en: "patient's left", az: "pasiyentin solu" }, pr: { en: "patient's right", az: "pasiyentin sağı" },
    motor: { en: "Motor", az: "Hərəkət" }, pain: { en: "Pain & temperature", az: "Ağrı və temperatur" }, vib: { en: "Vibration & position", az: "Vibrasiya və vəziyyət" },
    front: { en: "In every picture the patient's left is on your right, as on a scan.", az: "Bütün şəkillərdə, skanda olduğu kimi, pasiyentin solu sizin sağınızdadır." },
    umn: { en: "Upper motor neuron (spastic)", az: "Yuxarı motor neyron (spastik)" }, lmn: { en: "Lower motor neuron (flaccid, wasting)", az: "Aşağı motor neyron (süst, atrofiya)" },
    mix: { en: "Mixed upper + lower", az: "Qarışıq yuxarı + aşağı" }, mild: { en: "Paler = partial or variable", az: "Solğun = qismən və ya dəyişkən" },
    lost: { en: "Sensation lost", az: "Hiss itib" }, none: { en: "spared", az: "qorunub" },
    cause: { en: "Causes", az: "Səbəblər" }, signs: { en: "What you find", az: "Nə tapırsan" },
    more: { en: "Full page on this syndrome →", az: "Bu sindrom haqqında ayrıca səhifə →" },
    q1: { en: "Which syndrome is this?", az: "Bu hansı sindromdur?" },
    ok: { en: "Correct.", az: "Düzdür." }, bad: { en: "Not quite. It is", az: "Tam yox. Bu:" },
    next: { en: "Next case →", az: "Növbəti hal →" }, score: { en: "Score", az: "Hesab" }, streak: { en: "streak", az: "ardıcıl" },
    hidden: { en: "The answer and the drawing appear after you choose.", az: "Cavab və şəkil seçimdən sonra görünəcək." },
    best: { en: "best streak", az: "ən yaxşı ardıcıllıq" }
  };
  function mk(tag, a, parent) { var e = document.createElementNS(NS, tag); for (var k in a) if (a[k] !== "" && a[k] != null) e.setAttribute(k, a[k]); parent.appendChild(e); return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function pathD(cmds, sign) {
    var out = [], i = 0;
    while (i < cmds.length) { var c = cmds[i]; if (typeof c === "string") { out.push(c); i++; continue; } out.push((MX + sign * cmds[i]).toFixed(1) + " " + cmds[i + 1]); i += 2; }
    return out.join(" ");
  }

  var st = { i: 0, mode: "explore", q: null, score: 0, tries: 0, streak: 0, best: 0, order: [] };
  try { st.best = +localStorage.getItem("axon_cs_best") || 0; } catch (e) {}
  var svg = $("cs-svg"), body = $("cs-body");

  /* ---------- cross-section ---------- */
  function hitSides(syn, id) {
    var s = {};
    syn.hit.forEach(function (h) { if (h[0] === id) { if (h[1] === "B") { s.L = s.R = 1; } else s[h[1]] = 1; } });
    return s;
  }
  function drawSection(syn, reveal) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var lv = LV[syn.lv], c = lv.cord;
    svg.setAttribute("viewBox", "140 70 480 360");
    mk("rect", { x: 0, y: 0, width: W, height: H, class: "cs-plate" }, svg);
    var defs = mk("defs", {}, svg);
    var cp = mk("clipPath", { id: "cs-clip" }, defs);
    mk("ellipse", { cx: MX, cy: c.cy, rx: c.w, ry: c.h }, cp);
    mk("ellipse", { cx: MX, cy: c.cy, rx: c.w, ry: c.h, class: "cs-tissue" }, svg);
    mk("path", { d: "M" + MX + " " + (c.cy + c.h) + " L" + MX + " " + (c.cy + c.h - 22), class: "cs-edge" }, svg);
    mk("path", { d: "M" + MX + " " + (c.cy - c.h) + " L" + MX + " " + (c.cy - 18), class: "cs-edge" }, svg);
    // zone
    var z = syn.zone, zg = mk("g", { "clip-path": "url(#cs-clip)", class: "cs-zone" }, svg);
    if (z === "whole") mk("rect", { x: MX - c.w, y: c.cy - c.h, width: 2 * c.w, height: 2 * c.h }, zg);
    if (z === "half-L") mk("rect", { x: MX - c.w, y: c.cy - c.h, width: c.w, height: 2 * c.h }, zg);
    if (z === "half-R") mk("rect", { x: MX, y: c.cy - c.h, width: c.w, height: 2 * c.h }, zg);
    if (z === "ant") mk("rect", { x: MX - c.w, y: c.cy - c.h * 0.22, width: 2 * c.w, height: c.h * 1.22 }, zg);
    if (z === "post") mk("path", { d: "M" + (MX - c.w * 0.42) + " " + (c.cy - c.h) + " L" + (MX - c.w * 0.18) + " " + (c.cy - 4) + " L" + (MX + c.w * 0.18) + " " + (c.cy - 4) + " L" + (MX + c.w * 0.42) + " " + (c.cy - c.h) + " Z" }, zg);
    if (z === "centre") mk("ellipse", { cx: MX, cy: c.cy + 6, rx: c.w * 0.5, ry: c.h * 0.42 }, zg);
    // structures
    lv.s.forEach(function (sh) {
      var hs = hitSides(syn, sh.id);
      var single = sh.m || (sh.e && sh.e[0] === 0);
      (single ? [1] : [1, -1]).forEach(function (sg) {
        var side = sg === -1 ? "R" : "L";
        var hit = single ? (hs.L || hs.R) : hs[side];
        var cls = "cs-s cs-" + sh.k + (hit ? " is-hit" : "");
        if (sh.e) { var e = sh.e; mk("ellipse", { cx: MX + sg * e[0], cy: e[1], rx: e[2], ry: e[3], class: cls, transform: e[4] ? "rotate(" + (sg * e[4]) + " " + (MX + sg * e[0]) + " " + e[1] + ")" : "" }, svg); }
        else if (sh.p) mk("path", { d: pathD(sh.p, sg), class: cls }, svg);
        else mk("path", { d: pathD(sh.f, sg), class: "cs-line" + (hit ? " is-hit" : "") }, svg);
      });
    });
    if (z === "syrinx") {
      mk("ellipse", { cx: MX, cy: c.cy + 4, rx: 30, ry: 22, class: "cs-syrinx" }, svg);
    }
    var t1 = mk("text", { x: MX, y: c.cy - c.h - 12, class: "cs-ori", "text-anchor": "middle" }, svg); t1.textContent = "↑ " + pick(T.dorsal);
    var t2 = mk("text", { x: MX, y: c.cy + c.h + 26, class: "cs-ori", "text-anchor": "middle" }, svg); t2.textContent = "↓ " + pick(T.ventral);
    var l = mk("text", { x: 150, y: 96, class: "cs-ori cs-ori--side" }, svg); l.textContent = "← " + pick(T.pr);
    var r = mk("text", { x: 610, y: 96, class: "cs-ori cs-ori--side", "text-anchor": "end" }, svg); r.textContent = pick(T.pl) + " →";
    $("cs-lvl").textContent = reveal ? pick(syn.lvl) : "";
  }

  /* ---------- body maps ---------- */
  var REG = {
    cape: "M60,44 L44,45 Q32,47 29,58 L37,61 Q48,57 60,58 Z",
    arm: "M29,58 L37,61 L34,92 L31,122 L22,122 L23,92 Z",
    hand: "M22,122 L31,122 L32,138 Q27,146 21,139 Z",
    uchest: "M37,61 Q48,57 60,58 L60,80 L37,80 Z",
    lchest: "M37,80 L60,80 L60,104 L38,104 Z",
    abd: "M38,104 L60,104 L60,122 L50,122 L39,124 Z",
    saddle: "M50,122 L60,122 L60,138 Q54,136 50,128 Z",
    leg: "M39,124 L50,122 L50,128 Q54,136 60,138 L58,150 L56,234 L57,244 L40,244 L46,234 L42,150 Z",
    neck: "M54,33 L60,33 L60,44 L54,44 Z",
    head: "M60,4 C51,4 46,11 46,19 C46,27 52,33 60,33 Z"
  };
  function mirror(d) {
    return d.replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, function (m, x, y) { return (120 - +x) + "," + y; });
  }
  var COLS = { u: "#d93b2b", l: "#e88a12", m: "#a2399a", p: "#2f6fb5", v: "#2f8f4e" };
  function figure(g, list, kindOf) {
    var shade = {};
    list.forEach(function (e) {
      var sides = e[1] === "B" ? ["L", "R"] : [e[1]];
      sides.forEach(function (sd) { shade[e[0] + sd] = e; });
    });
    Object.keys(REG).forEach(function (k) {
      if (k === "head") return;
      ["R", "L"].forEach(function (sd) {
        var d = sd === "R" ? REG[k] : mirror(REG[k]);
        var e = shade[k + sd];
        mk("path", { d: d, class: "cs-b" }, g);
        if (e) { var kind = kindOf(e); mk("path", { d: d, class: "cs-b is-on", style: "fill:" + COLS[kind.c] + ";fill-opacity:" + (kind.mild ? 0.4 : 0.92) }, g); }
      });
    });
    var hd = mk("path", { d: REG.head + " " + mirror(REG.head).replace("M60,4", "M60,4"), class: "cs-b" }, g);
    hd.setAttribute("d", "M60,4 C51,4 46,11 46,19 C46,27 52,33 60,33 C68,33 74,27 74,19 C74,11 69,4 60,4 Z");
    var bul = shade.bulbarL || shade.bulbarR;
    if (bul) { var kd = kindOf(bul); mk("path", { d: hd.getAttribute("d"), class: "cs-b", style: "fill:" + COLS[kd.c] + ";fill-opacity:" + (kd.mild ? 0.4 : 0.92) }, g); }
    var t = mk("text", { x: 14, y: 250, class: "cs-side" }, g); t.textContent = lang() === "az" ? "Sağ" : "R";
    var t2 = mk("text", { x: 106, y: 250, class: "cs-side", "text-anchor": "end" }, g); t2.textContent = lang() === "az" ? "Sol" : "L";
  }
  function drawBody(syn) {
    while (body.firstChild) body.removeChild(body.firstChild);
    var cols = [[T.motor, syn.m, function (e) { var k = e[2] || "u"; return { c: k.charAt(0), mild: k.indexOf("~") > 0 }; }],
      [T.pain, syn.p, function (e) { return { c: "p", mild: e[2] === "~" }; }],
      [T.vib, syn.v, function (e) { return { c: "v", mild: e[2] === "~" }; }]];
    cols.forEach(function (c, i) {
      var g = mk("g", { transform: "translate(" + (20 + i * 170) + ",34)" }, body);
      figure(g, c[1] || [], c[2]);
      var tt = mk("text", { x: 60 + 20 + i * 170, y: 22, class: "cs-ftitle", "text-anchor": "middle" }, body); tt.textContent = pick(c[0]);
      if (!c[1] || !c[1].length) { var n = mk("text", { x: 80 + i * 170, y: 302, class: "cs-spared", "text-anchor": "middle" }, body); n.textContent = pick(T.none); }
    });
  }

  /* ---------- card ---------- */
  function card(syn) {
    var h = '<h2 class="cs-name">' + esc(pick(syn.n)) + "</h2>";
    h += '<p class="cs-tell">' + esc(pick(syn.tell)) + "</p>";
    h += '<h3 class="cs-h">' + esc(pick(T.signs)) + "</h3><ul>" + pick(syn.d).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    h += '<h3 class="cs-h">' + esc(pick(T.cause)) + "</h3><p>" + esc(pick(syn.cause)) + "</p>";
    if (syn.link) h += '<p class="cs-more"><a href="' + syn.link + '">' + esc(pick(T.more)) + "</a></p>";
    $("cs-card").innerHTML = h;
  }

  /* ---------- explore ---------- */
  function nav() {
    var h = "";
    D.forEach(function (s, i) { h += '<button type="button" class="cs-pick' + (i === st.i && st.mode === "explore" ? " is-active" : "") + '" data-i="' + i + '">' + esc(pick(s.n)) + "</button>"; });
    $("cs-list").innerHTML = h;
    var sel = $("cs-sel");
    sel.innerHTML = D.map(function (s, i) { return '<option value="' + i + '"' + (i === st.i ? " selected" : "") + ">" + esc(pick(s.n)) + "</option>"; }).join("");
    sel.hidden = st.mode !== "explore";
    $("cs-list").querySelectorAll(".cs-pick").forEach(function (b) {
      b.addEventListener("click", function () { setMode("explore"); st.i = +b.dataset.i; render(); try { history.replaceState(null, "", "?s=" + D[st.i].id + location.hash); } catch (e) {} });
    });
  }
  function render() {
    nav();
    if (st.mode === "explore") {
      var syn = D[st.i];
      drawSection(syn, true); drawBody(syn); card(syn);
      $("cs-quiz").hidden = true; $("cs-card").hidden = false; $("cs-visual").hidden = false;
    } else quizUI();
  }

  /* ---------- quiz ---------- */
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function newQ() {
    if (!st.order.length) st.order = shuffle(D.map(function (_, i) { return i; }));
    var i = st.order.pop();
    var others = shuffle(D.map(function (_, k) { return k; }).filter(function (k) { return k !== i; })).slice(0, 3);
    st.q = { i: i, opts: shuffle([i].concat(others)), done: false, pick: null };
    st.i = i;
  }
  function quizUI() {
    var q = st.q, syn = D[q.i], pic = st.mode === "pic";
    var h = '<p class="cs-qp"><b>' + esc(pick(T.q1)) + "</b></p>";
    if (!pic) h += '<p class="cs-case">' + esc(pick(syn.case)) + "</p>";
    h += '<div class="cs-opts">';
    q.opts.forEach(function (o) {
      var cls = "hh-btn hh-btn--ghost cs-opt";
      if (q.done && o === q.i) cls += " is-right"; else if (q.done && o === q.pick) cls += " is-wrong";
      h += '<button type="button" class="' + cls + '" data-o="' + o + '"' + (q.done ? " disabled" : "") + ">" + esc(pick(D[o].n)) + "</button>";
    });
    h += "</div>";
    if (q.done) {
      h += '<p class="cs-verdict ' + (q.pick === q.i ? "is-ok" : "is-bad") + '">' + (q.pick === q.i ? esc(pick(T.ok)) : esc(pick(T.bad)) + " " + esc(pick(syn.n)) + ".") + " " + esc(pick(syn.tell)) + "</p>";
      h += '<button type="button" class="hh-btn" id="cs-next">' + esc(pick(T.next)) + "</button>";
    } else if (!pic) h += '<p class="cs-hint">' + esc(pick(T.hidden)) + "</p>";
    h += '<p class="cs-score">' + esc(pick(T.score)) + ": " + st.score + " / " + st.tries + " · " + esc(pick(T.streak)) + " " + st.streak + " · " + esc(pick(T.best)) + " " + st.best + "</p>";
    var box = $("cs-quiz"); box.innerHTML = h; box.hidden = false;
    var show = pic || q.done;
    $("cs-visual").hidden = !show;
    if (show) { drawSection(syn, q.done); drawBody(syn); }
    $("cs-card").hidden = !q.done;
    if (q.done) card(syn);
    box.querySelectorAll(".cs-opt").forEach(function (b) { b.addEventListener("click", function () { answer(+b.dataset.o); }); });
    var nx = $("cs-next"); if (nx) nx.addEventListener("click", function () { newQ(); quizUI(); box.scrollIntoView({ block: "nearest", behavior: "smooth" }); });
  }
  function answer(o) {
    var q = st.q; if (q.done) return;
    q.done = true; q.pick = o; st.tries++;
    if (o === q.i) { st.score++; st.streak++; if (st.streak > st.best) { st.best = st.streak; try { localStorage.setItem("axon_cs_best", st.best); } catch (e) {} } } else st.streak = 0;
    quizUI();
  }
  function setMode(m) {
    st.mode = m;
    document.querySelectorAll(".cs-mode").forEach(function (b) { b.classList.toggle("is-active", b.dataset.mode === m); b.setAttribute("aria-pressed", b.dataset.mode === m); });
    if (m !== "explore") { st.score = 0; st.tries = 0; st.streak = 0; st.order = []; newQ(); }
  }
  document.querySelectorAll(".cs-mode").forEach(function (b) { b.addEventListener("click", function () { setMode(b.dataset.mode); render(); }); });
  $("cs-sel").addEventListener("change", function () { st.i = +this.value; render(); });
  document.addEventListener("keydown", function (ev) {
    if (st.mode !== "explore" || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    if (ev.key === "ArrowDown" || ev.key === "ArrowRight") { st.i = (st.i + 1) % D.length; render(); }
    if (ev.key === "ArrowUp" || ev.key === "ArrowLeft") { st.i = (st.i - 1 + D.length) % D.length; render(); }
  });
  new MutationObserver(function () { render(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  (function fromUrl() {
    var s = new URLSearchParams(location.search).get("s");
    D.forEach(function (x, i) { if (x.id === s) st.i = i; });
  })();
  // legend text
  function legend() {
    $("cs-legend").innerHTML = [["u", T.umn], ["l", T.lmn], ["m", T.mix], ["p", T.lost, "p"], ["v", T.lost, "v"]].map(function (x, i) {
      var lab = i === 3 ? pick(T.pain) + ": " + pick(T.lost).toLowerCase() : i === 4 ? pick(T.vib) + ": " + pick(T.lost).toLowerCase() : pick(x[1]);
      return '<span><i style="background:' + COLS[x[0]] + '"></i>' + esc(lab) + "</span>";
    }).join("") + '<span class="cs-legend__note">' + esc(pick(T.mild)) + "</span>" + '<span class="cs-legend__note">' + esc(pick(T.front)) + "</span>";
  }
  new MutationObserver(legend).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  legend();
  render();
})();
