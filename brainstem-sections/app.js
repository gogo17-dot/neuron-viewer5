/* Brainstem and spinal cord section atlas. Data: structures.js, levels.js. */
(function () {
  "use strict";
  var S = window.BSS_STRUCT, L = window.BSS_LEVELS;
  var $ = function (id) { return document.getElementById(id); };
  var svg = $("bs-svg");
  if (!svg || !S || !L) return;
  var NS = "http://www.w3.org/2000/svg", MX = 380, W = 760, H = 470;
  var lang = function () { return document.documentElement.getAttribute("lang") === "az" ? "az" : "en"; };
  var pick = function (o) { return o ? (o[lang()] || o.en) : ""; };
  var other = function (o) { return o ? (lang() === "az" ? o.en : o.az) : ""; };

  var T = {
    dorsal: { en: "dorsal (back)", az: "dorsal (arxa)" }, ventral: { en: "ventral (front)", az: "ventral (ön)" },
    tap: { en: "Tap any structure to see what it is, what it does and what happens when it is damaged.", az: "Nə olduğunu, nə etdiyini və zədələnəndə nə baş verdiyini görmək üçün istənilən struktura toxun." },
    ifd: { en: "If damaged", az: "Zədələnəndə" },
    find: { en: "Find:", az: "Tap:" }, which: { en: "What is the highlighted structure?", az: "İşarələnmiş struktur hansıdır?" },
    right: { en: "Correct!", az: "Düzdür!" }, wrong: { en: "Not quite — it was", az: "Tam yox — cavab:" },
    next: { en: "Next →", az: "Növbəti →" }, score: { en: "Score", az: "Xal" }, streak: { en: "streak", az: "seriya" },
    mixed: { en: "all levels", az: "bütün səviyyələr" },
  };
  var COL = { t: "bs-t", n: "bs-n", c: "bs-c", v: "bs-v", g: "bs-g", f: "bs-f" };

  /* ---------- geometry helpers ---------- */
  function pathD(cmds, sign) {
    var out = [], i = 0;
    while (i < cmds.length) {
      var c = cmds[i];
      if (typeof c === "string") { out.push(c); i++; continue; }
      out.push((MX + sign * cmds[i]).toFixed(1) + " " + cmds[i + 1]); i += 2;
    }
    return out.join(" ");
  }
  function pts(cmds) { var p = []; for (var i = 0; i < cmds.length; i++) if (typeof cmds[i] === "number") { p.push([cmds[i], cmds[i + 1]]); i++; } return p; }
  function anchorOf(sh) {
    if (sh.e) return [sh.e[0], sh.e[1]];
    var p = pts(sh.p || sh.f);
    if (sh.f) return p[Math.floor(p.length / 2)];
    var x = 0, y = 0; p.forEach(function (q) { x += q[0]; y += q[1]; }); return [x / p.length, y / p.length];
  }
  function mk(tag, a, parent) { var e = document.createElementNS(NS, tag); for (var k in a) e.setAttribute(k, a[k]); (parent || svg).appendChild(e); return e; }

  /* ---------- state ---------- */
  var st = { li: 0, sel: null, multi: [], side: null, mode: "explore", labels: window.innerWidth > 720, q: null, score: 0, tries: 0, streak: 0, mix: false };

  function level() { return L[st.li]; }
  function idsOf(lv) { var seen = {}, out = []; lv.s.forEach(function (sh) { if (!seen[sh.id]) { seen[sh.id] = 1; out.push(sh.id); } }); return out; }

  /* ---------- draw ---------- */
  function draw() {
    var lv = level();
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var showLab = st.labels && st.mode === "explore";
    svg.setAttribute("viewBox", showLab ? "0 0 " + W + " " + H : "150 4 460 462");
    mk("rect", { x: 0, y: 0, width: W, height: H, rx: 16, class: "bs-plate" });
    // orientation
    var t1 = mk("text", { x: MX, y: 30, class: "bs-ori", "text-anchor": "middle" }); t1.textContent = "↑ " + pick(T.dorsal);
    var t2 = mk("text", { x: MX, y: H - 14, class: "bs-ori", "text-anchor": "middle" }); t2.textContent = "↓ " + pick(T.ventral);
    var lx = mk("text", { x: showLab ? 175 : 160, y: H - 14, class: "bs-ori bs-ori--side" }); lx.textContent = "← " + (lang() === "az" ? "pasiyentin sağı" : "patient's right");
    var rx = mk("text", { x: showLab ? W - 175 : 600, y: H - 14, class: "bs-ori bs-ori--side", "text-anchor": "end" }); rx.textContent = (lang() === "az" ? "pasiyentin solu" : "patient's left") + " →";
    // outline
    if (lv.cord) {
      var c = lv.cord;
      mk("ellipse", { cx: MX, cy: c.cy, rx: c.w, ry: c.h, class: "bs-tissue" });
      mk("path", { d: "M" + MX + " " + (c.cy + c.h) + " L" + MX + " " + (c.cy + c.h - 22), class: "bs-fissure" });
      mk("path", { d: "M" + MX + " " + (c.cy - c.h) + " L" + MX + " " + (c.cy - 18), class: "bs-septum" });
    } else {
      mk("path", { d: pathD(lv.o, 1) + " L" + MX + " " + lv.o[2] + " Z", class: "bs-tissue bs-tissue--half" });
      mk("path", { d: pathD(lv.o, -1) + " L" + MX + " " + lv.o[2] + " Z", class: "bs-tissue bs-tissue--half" });
      mk("path", { d: pathD(lv.o, 1), class: "bs-edge" });
      mk("path", { d: pathD(lv.o, -1), class: "bs-edge" });
    }
    // structures
    var groups = {};
    lv.s.forEach(function (sh) {
      var g = groups[sh.id];
      if (!g) {
        g = groups[sh.id] = mk("g", { class: "bs-s " + COL[sh.k] + (st.sel === sh.id || st.multi.indexOf(sh.id) >= 0 ? " is-sel" : ""), "data-id": sh.id, tabindex: 0, role: "button", "aria-label": pick(S[sh.id].n) });
      }
      var single = sh.m || (sh.e && sh.e[0] === 0);
      var signs = single ? [1] : [1, -1];
      var on = st.sel === sh.id || st.multi.indexOf(sh.id) >= 0 || (st.mode === "name" && st.q && st.q.id === sh.id);
      signs.forEach(function (sg) {
        /* sg = +1 is the patient's left (drawn on the viewer's right, like a scan) */
        var hl = on && (single || !st.side || (st.side === "L" ? sg === 1 : sg === -1)) ? " hl" : "";
        if (sh.e) {
          var e = sh.e;
          mk("ellipse", { cx: MX + sg * e[0], cy: e[1], rx: e[2], ry: e[3], class: hl.trim(), transform: e[4] ? "rotate(" + (sg * e[4]) + " " + (MX + sg * e[0]) + " " + e[1] + ")" : "" }, g);
        } else if (sh.p) {
          mk("path", { d: pathD(sh.p, sg), class: hl.trim() }, g);
        } else {
          mk("path", { d: pathD(sh.f, sg), class: "bs-hitline" }, g);
          mk("path", { d: pathD(sh.f, sg), class: "bs-line" + hl }, g);
        }
      });
    });
    if (st.labels && st.mode === "explore") drawLabels(lv);
  }

  function drawLabels(lv) {
    var ids = idsOf(lv), items = [];
    ids.forEach(function (id) {
      var sh = lv.s.filter(function (x) { return x.id === id; })[0];
      var a = anchorOf(sh);
      items.push({ id: id, ax: a[0], ay: a[1], mid: sh.m || a[0] === 0 });
    });
    items.sort(function (a, b) { return a.ay - b.ay; });
    var cols = { L: [], R: [] };
    items.forEach(function (it, i) {
      it.side = (i % 2 === 0) ? "R" : "L";
      if (st.side && !it.mid && (st.sel === it.id || st.multi.indexOf(it.id) >= 0)) it.side = st.side === "L" ? "R" : "L"; // patient's left is drawn on the right
      cols[it.side].push(it);
    });
    var GAP = 19, TOP = 48, BOT = H - 34;
    ["L", "R"].forEach(function (side) {
      var arr = cols[side];
      arr.forEach(function (it) { it.ly = it.ay; });
      for (var i = 1; i < arr.length; i++) if (arr[i].ly < arr[i - 1].ly + GAP) arr[i].ly = arr[i - 1].ly + GAP;
      var over = arr.length ? arr[arr.length - 1].ly - BOT : 0;
      if (over > 0) for (var j = arr.length - 1; j >= 0; j--) { arr[j].ly -= over; if (j > 0 && arr[j - 1].ly > arr[j].ly - GAP) over = arr[j - 1].ly - (arr[j].ly - GAP); else over = 0; }
      arr.forEach(function (it) { if (it.ly < TOP) it.ly = TOP; });
      arr.forEach(function (it) {
        var ax = it.mid ? MX : (side === "R" ? MX + it.ax : MX - it.ax);
        var tx = side === "R" ? W - 170 : 170;
        var g = mk("g", { class: "bs-lab" + (st.sel === it.id || st.multi.indexOf(it.id) >= 0 ? " is-sel" : ""), "data-id": it.id });
        mk("path", { d: "M" + (side === "R" ? tx - 6 : tx + 6) + " " + it.ly + " L" + (side === "R" ? tx - 16 : tx + 16) + " " + it.ly + " L" + ax + " " + it.ay, class: "bs-leader" }, g);
        mk("circle", { cx: ax, cy: it.ay, r: 2.2, class: "bs-dot" }, g);
        var t = mk("text", { x: tx, y: it.ly + 4, "text-anchor": side === "R" ? "start" : "end", class: "bs-ltext" }, g);
        t.textContent = pick(S[it.id].sh || S[it.id].n);
      });
    });
  }

  /* ---------- info card ---------- */
  function card(id) {
    var box = $("bs-card");
    if (!id) { box.innerHTML = '<p class="bs-hint">' + pick(T.tap) + "</p>"; return; }
    var s = S[id], h = "";
    h += '<h3 class="bs-name">' + pick(s.n) + "</h3>";
    h += '<p class="bs-alt">' + other(s.n) + ' · <i>' + s.la + "</i></p>";
    h += '<p class="bs-fn">' + pick(s.fn) + "</p>";
    if (s.les) h += '<p class="bs-les"><b>' + pick(T.ifd) + ":</b> " + pick(s.les) + "</p>";
    if (s.see) h += '<p class="bs-see"><a href="' + s.see[0] + '">' + (lang() === "az" ? s.see[2] : s.see[1]) + " →</a></p>";
    if (st.multi.length > 1) {
      h += '<p class="bs-multi">' + (st.side ? (lang() === "az" ? "Bu zədədə tutulanlar (" + (st.side === "L" ? "sol" : "sağ") + " tərəf):" : "Damaged in this lesion (" + (st.side === "L" ? "left" : "right") + " side):") : (lang() === "az" ? "Bu zədədə tutulanlar:" : "Damaged in this lesion:")) + " ";
      h += st.multi.map(function (m) { return '<button type="button" class="bs-chip' + (m === id ? " is-on" : "") + '" data-id="' + m + '">' + pick(S[m].sh || S[m].n) + "</button>"; }).join(" ") + "</p>";
    }
    box.innerHTML = h;
    box.querySelectorAll(".bs-chip").forEach(function (c) { c.addEventListener("click", function () { st.sel = c.dataset.id; draw(); card(st.sel); }); });
  }

  /* ---------- level nav + locator ---------- */
  function nav() {
    document.querySelectorAll(".bs-lv").forEach(function (b) { b.classList.toggle("is-active", +b.dataset.i === st.li); b.setAttribute("aria-pressed", +b.dataset.i === st.li); });
    $("bs-level-name").textContent = pick(level().n);
    $("bs-level-note").textContent = pick(level().note);
    var loc = $("bs-loc");
    if (loc) loc.querySelectorAll(".bs-loc-tick").forEach(function (t) { t.classList.toggle("is-active", +t.dataset.i === st.li); });
  }
  function go(i) {
    st.li = (i + L.length) % L.length; st.sel = null; st.multi = []; st.side = null;
    if (st.mode !== "explore") newQ(); else { draw(); card(null); }
    nav();
    try { history.replaceState(null, "", "?level=" + level().id + location.hash); } catch (e) {}
  }

  /* ---------- quiz ---------- */
  function newQ() {
    if (st.mix) st.li = Math.floor(Math.random() * L.length);
    var ids = idsOf(level()), id = ids[Math.floor(Math.random() * ids.length)];
    if (st.q && st.q.id === id && ids.length > 1) id = ids[(ids.indexOf(id) + 1) % ids.length];
    var opts = [id], pool = ids.filter(function (x) { return x !== id; });
    while (opts.length < 4 && pool.length) opts.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    opts.sort(function () { return Math.random() - 0.5; });
    st.q = { id: id, opts: opts, done: false }; st.sel = null; st.multi = []; st.side = null;
    draw(); nav(); quizUI(null);
  }
  function quizUI(res) {
    var box = $("bs-quiz"), q = st.q, h = "";
    if (st.mode === "find") h += '<p class="bs-qp">' + pick(T.find) + " <b>" + pick(S[q.id].n) + "</b></p>";
    else {
      h += '<p class="bs-qp">' + pick(T.which) + "</p><div class=\"bs-opts\">";
      q.opts.forEach(function (o) { h += '<button type="button" class="hh-btn hh-btn--ghost bs-opt" data-id="' + o + '"' + (q.done ? " disabled" : "") + ">" + pick(S[o].n) + "</button>"; });
      h += "</div>";
    }
    if (res) h += '<p class="bs-verdict ' + (res.ok ? "is-ok" : "is-bad") + '">' + (res.ok ? pick(T.right) : pick(T.wrong) + " " + pick(S[q.id].n)) + '</p><button type="button" class="hh-btn" id="bs-next">' + pick(T.next) + "</button>";
    h += '<p class="bs-score">' + pick(T.score) + ": " + st.score + " / " + st.tries + " · " + pick(T.streak) + " " + st.streak + (st.mix ? " · " + pick(T.mixed) : "") + "</p>";
    box.innerHTML = h;
    box.querySelectorAll(".bs-opt").forEach(function (b) { b.addEventListener("click", function () { answer(b.dataset.id); }); });
    var nx = $("bs-next"); if (nx) nx.addEventListener("click", newQ);
  }
  function answer(id) {
    var q = st.q; if (!q || q.done) return;
    var ok = id === q.id; q.done = true; st.tries++; if (ok) { st.score++; st.streak++; } else st.streak = 0;
    st.sel = q.id; draw();
    var g = svg.querySelector('[data-id="' + id + '"]');
    if (!ok && g) g.classList.add("is-wrong");
    quizUI({ ok: ok }); card(q.id);
  }

  /* ---------- events ---------- */
  function pickStruct(ev) {
    var g = ev.target.closest && ev.target.closest("[data-id]");
    if (!g) return;
    var id = g.getAttribute("data-id");
    if (st.mode === "find") { answer(id); return; }
    if (st.mode === "name") return;
    st.multi = []; st.side = null; st.sel = st.sel === id ? null : id; draw(); card(st.sel);
  }
  svg.addEventListener("click", pickStruct);
  svg.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); pickStruct(ev); } });
  document.addEventListener("keydown", function (ev) {
    if (/INPUT|TEXTAREA|SELECT/.test((ev.target.tagName || ""))) return;
    if (ev.key === "ArrowDown" || ev.key === "PageDown") { ev.preventDefault(); go(st.li + 1); }
    if (ev.key === "ArrowUp" || ev.key === "PageUp") { ev.preventDefault(); go(st.li - 1); }
  });
  document.querySelectorAll(".bs-lv").forEach(function (b) { b.addEventListener("click", function () { go(+b.dataset.i); }); });
  $("bs-prev").addEventListener("click", function () { go(st.li - 1); });
  $("bs-nextlv").addEventListener("click", function () { go(st.li + 1); });
  $("bs-labels").addEventListener("change", function () { st.labels = this.checked; draw(); });
  $("bs-mix").addEventListener("change", function () { st.mix = this.checked; if (st.mode !== "explore") newQ(); });
  document.querySelectorAll(".bs-mode").forEach(function (b) {
    b.addEventListener("click", function () {
      st.mode = b.dataset.mode; st.score = st.tries = st.streak = 0;
      document.querySelectorAll(".bs-mode").forEach(function (x) { x.classList.toggle("is-active", x === b); x.setAttribute("aria-pressed", x === b); });
      $("bs-quiz").hidden = st.mode === "explore";
      $("bs-mixwrap").hidden = st.mode === "explore";
      $("bs-labwrap").hidden = st.mode !== "explore";
      if (st.mode === "explore") { st.q = null; st.sel = null; st.multi = []; st.side = null; draw(); card(null); } else { newQ(); card(null); }
    });
  });
  new MutationObserver(function () { draw(); nav(); if (st.mode !== "explore" && st.q) quizUI(st.q.done ? { ok: st.sel === st.q.id && st.streak > 0 } : null); card(st.sel); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  /* ---------- start ---------- */
  (function fromUrl() {
    var q = new URLSearchParams(location.search), lv = q.get("level"), s = q.get("s");
    L.forEach(function (x, i) { if (x.id === lv) st.li = i; });
    var ids = (s || "").split(",").filter(function (x) { return S[x] && idsOf(level()).indexOf(x) >= 0; });
    if (ids.length) { st.sel = ids[0]; st.multi = ids; }
    var sd = q.get("side"); if (ids.length && (sd === "L" || sd === "R")) st.side = sd;
  })();
  $("bs-labels").checked = st.labels;
  draw(); nav(); card(st.sel);
  window.__bs = { st: st, go: go, L: L };
})();
