/* Labelled MRI slice viewer: scroll axial, coronal and sagittal slices of the MNI ICBM 2009a template. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var M = window.AXON_MRI, S = M.S;
  var lang = function () { return document.documentElement.getAttribute("lang") === "az" ? "az" : "en"; };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var T = {
    ax: { en: "Axial", az: "Aksial" }, cor: { en: "Coronal", az: "Koronal" }, sag: { en: "Sagittal", az: "Sagittal" },
    names: { en: "Names", az: "Adlar" }, dots: { en: "Dots", az: "Nöqtələr" },
    slice: { en: "Slice", az: "Kəsik" }, mm: { en: "mm", az: "mm" },
    tap: { en: "Tap a dot to name the structure, or search for one.", az: "Strukturun adını görmək üçün nöqtəyə toxun və ya axtar." },
    search: { en: "Find a structure…", az: "Struktur tap…" },
    q: { en: "What is at the pin?", az: "Sancaqdakı nədir?" }, ok: { en: "Correct.", az: "Düzdür." }, bad: { en: "Not quite. It is", az: "Tam yox. Bu:" },
    next: { en: "Next →", az: "Növbəti →" }, score: { en: "Score", az: "Hesab" }, streak: { en: "streak", az: "ardıcıl" },
    L: { en: "left", az: "sol" }, R: { en: "right", az: "sağ" },
    noHere: { en: "Not visible in this plane.", az: "Bu müstəvidə görünmür." }
  };
  var ORI = { ax: ["R", "L", "A", "P"], cor: ["R", "L", "S", "I"], sag: ["A", "P", "S", "I"] };
  var ORI_AZ = { R: "Sağ", L: "Sol", A: "Ön", P: "Arxa", S: "Yuxarı", I: "Aşağı" };
  var pick = function (o) { return o ? (o[lang()] || o.en) : ""; };
  var st = { pl: "ax", seq: "t1", idx: {}, names: true, sel: null, mode: "explore", q: null, score: 0, tries: 0, streak: 0 };
  var D = M.dims;
  ["ax", "cor", "sag"].forEach(function (p) { st.idx[p] = Math.round(M.P[p].s.length * (p === "ax" ? 0.55 : p === "cor" ? 0.5 : 0.42)); });
  var SEQ = {
    t1: { n: "T1", en: "T1: fat-rich white matter is bright, grey matter grey, fluid (ventricles, CSF) dark. Best for anatomy.", az: "T1: yağla zəngin ağ maddə parlaq, boz maddə boz, maye (mədəciklər, BOS) tünd. Anatomiya üçün ən yaxşısı." },
    t2: { n: "T2", en: "T2: fluid is bright, so the ventricles and CSF look white and white matter is darker than grey matter. Most diseases (oedema, inflammation) are bright on T2.", az: "T2: maye parlaqdır, ona görə mədəciklər və BOS ağ, ağ maddə isə boz maddədən tünd görünür. Əksər xəstəliklər (ödem, iltihab) T2-də parlaqdır." },
    flair: { n: "FLAIR", en: "FLAIR: a T2 scan with the signal of free fluid switched off, so the ventricles are dark again and anything abnormally wet next to them, like a multiple sclerosis plaque, stands out. This scan was taken as 5 mm axial slices, as in most hospitals, so it is shown in the axial plane only.", az: "FLAIR: sərbəst mayenin siqnalı söndürülmüş T2 skanı, ona görə mədəciklər yenidən tünd olur və onların yanındakı qeyri-normal nəm sahə, məsələn dağınıq skleroz ocağı, aydın seçilir. Bu skan əksər xəstəxanalarda olduğu kimi 5 mm-lik aksial kəsiklərlə çəkilib, ona görə yalnız aksial müstəvidə göstərilir." }
  };
  var img = $("mri-img"), ov = $("mri-ov"), wrap = $("mri-wrap");
  var cache = {};
  function fpath(p, sq, s) { return p + "/" + sq + "/" + ("00" + s.k).slice(-3) + ".jpg?v=3"; }
  function seqOf(p) { return M.P[p].seq.indexOf(st.seq) >= 0 ? st.seq : "t1"; }
  function preload(p, i) { [i - 2, i - 1, i + 1, i + 2].forEach(function (k) { var s = M.P[p].s[k]; if (!s) return; var f = fpath(p, seqOf(p), s); if (!cache[f]) { var im = new Image(); im.src = f; cache[f] = im; } }); }
  function nameOf(sid, side) { var n = pick({ en: S[sid].en, az: S[sid].az }); return side ? n + " (" + pick(T[side]) + ")" : n; }
  function cur() { return M.P[st.pl].s[st.idx[st.pl]]; }

  function draw() {
    var P = M.P[st.pl], s = cur();
    img.src = fpath(st.pl, seqOf(st.pl), s);
    ov.setAttribute("viewBox", "0 0 " + P.w + " " + P.h);
    wrap.style.aspectRatio = P.w + " / " + P.h;
    var h = "";
    var o = ORI[st.pl], ol = function (k) { return lang() === "az" ? ORI_AZ[k] : k; };
    h += '<text x="10" y="' + (P.h / 2) + '" class="mri-ori">' + ol(o[0]) + '</text><text x="' + (P.w - 10) + '" y="' + (P.h / 2) + '" class="mri-ori" text-anchor="end">' + ol(o[1]) + '</text>';
    h += '<text x="' + (P.w / 2) + '" y="22" class="mri-ori" text-anchor="middle">' + ol(o[2]) + '</text><text x="' + (P.w / 2) + '" y="' + (P.h - 10) + '" class="mri-ori" text-anchor="middle">' + ol(o[3]) + "</text>";
    var labs = [];
    if (st.mode === "explore") {
      var PRI = ["thal", "caud", "put", "gp", "latv", "v3", "v4", "hip", "amy", "mid", "pons", "med", "cc", "fornix", "chiasm", "cst", "ins", "calc", "heschl", "prg", "pog", "cing", "verm", "cbl", "nacc", "optrad"];
      var pr = function (id) { var i = PRI.indexOf(id); return i < 0 ? 99 : i; };
      labs = s.L.slice().sort(function (a, b) { return (a[0] === st.sel ? -1 : 0) - (b[0] === st.sel ? -1 : 0) || pr(a[0]) - pr(b[0]) || b[4] - a[4]; });
      labs.forEach(function (l) {
        var on = l[0] === st.sel;
        h += '<g class="mri-pt' + (on ? " is-sel" : "") + '" data-id="' + l[0] + '" data-side="' + l[1] + '"><circle cx="' + l[2] + '" cy="' + l[3] + '" r="14" class="mri-hit"/><circle cx="' + l[2] + '" cy="' + l[3] + '" r="' + (on ? 6 : 4.2) + '" class="mri-dot"/></g>';
      });
    } else if (st.q) {
      var l = st.q.l;
      h += '<g class="mri-pin"><circle cx="' + l[2] + '" cy="' + l[3] + '" r="11" class="mri-pinring"/><circle cx="' + l[2] + '" cy="' + l[3] + '" r="4" class="mri-pindot"/></g>';
      if (st.q.done) h += '<text x="' + (l[2] + 14) + '" y="' + (l[3] + 5) + '" class="mri-lab is-sel">' + esc(nameOf(l[0], "")) + "</text>";
    }
    ov.innerHTML = h;
    if (st.mode === "explore") placeLabels(labs, P);
    $("mri-slider").max = P.s.length - 1; $("mri-slider").value = st.idx[st.pl];
    var mid = (D[0] - 1) / 2, off = s.k - mid;
    $("mri-pos").textContent = SEQ[seqOf(st.pl)].n + " · " + pick(T.slice) + " " + (st.idx[st.pl] + 1) + " / " + P.s.length + (st.pl === "sag" && Math.abs(off) >= 4 ? " · " + (off > 0 ? pick({ en: "right hemisphere", az: "sağ yarımkürə" }) : pick({ en: "left hemisphere", az: "sol yarımkürə" })) : "");
    document.querySelectorAll(".mri-seq").forEach(function (b) { var ok = M.P[st.pl].seq.indexOf(b.dataset.seq) >= 0; b.disabled = !ok; b.classList.toggle("is-active", b.dataset.seq === seqOf(st.pl)); b.setAttribute("aria-pressed", b.dataset.seq === seqOf(st.pl)); });
    $("mri-seqnote").textContent = pick(SEQ[seqOf(st.pl)]) + (st.seq === "flair" && st.pl !== "ax" ? " " + pick({ en: "(Showing T1 here.)", az: "(Burada T1 göstərilir.)" }) : "");
    drawLoc();
    preload(st.pl, st.idx[st.pl]);
    document.querySelectorAll(".mri-plane").forEach(function (b) { b.classList.toggle("is-active", b.dataset.pl === st.pl); b.setAttribute("aria-pressed", b.dataset.pl === st.pl); });
    if (st.mode === "explore") info();
  }
  /* labels: measured, greedy, never over another label or dot */
  function placeLabels(labs, P) {
    var NSs = "http://www.w3.org/2000/svg", boxes = [];
    labs.forEach(function (l) { boxes.push([l[2] - 5, l[3] - 5, l[2] + 5, l[3] + 5, l[0] + l[1]]); });
    boxes.push([0, P.h / 2 - 16, 34, P.h / 2 + 6, "o"], [P.w - 34, P.h / 2 - 16, P.w, P.h / 2 + 6, "o"], [P.w / 2 - 20, 0, P.w / 2 + 20, 28, "o"], [P.w / 2 - 20, P.h - 28, P.w / 2 + 20, P.h, "o"]);
    labs.forEach(function (l) {
      var on = l[0] === st.sel; if (!st.names && !on) return;
      var t = document.createElementNS(NSs, "text"); t.setAttribute("class", "mri-lab" + (on ? " is-sel" : "")); t.textContent = nameOf(l[0], "").replace(/ \(.*\)$/, "");
      ov.appendChild(t);
      var w = t.getComputedTextLength(), hgt = on ? 15 : 13;
      var cands = [[l[2] + 8, l[3] + 4], [l[2] - 8 - w, l[3] + 4], [l[2] - w / 2, l[3] - 9], [l[2] - w / 2, l[3] + 19],
        [l[2] - w / 2, l[3] - 26, 1], [l[2] - w / 2, l[3] + 36, 1], [l[2] + 18, l[3] - 18, 1], [l[2] - 18 - w, l[3] - 18, 1], [l[2] + 18, l[3] + 26, 1], [l[2] - 18 - w, l[3] + 26, 1]];
      var ok = null;
      for (var i = 0; i < cands.length && !ok; i++) {
        var x = Math.max(4, Math.min(P.w - 4 - w, cands[i][0])), y = cands[i][1];
        var bx = [x - 2, y - hgt + 2, x + w + 2, y + 3];
        var clash = boxes.some(function (q) { return q[4] !== l[0] + l[1] && !(bx[2] < q[0] || bx[0] > q[2] || bx[3] < q[1] || bx[1] > q[3]); });
        if (!clash || (on && i === cands.length - 1)) ok = [x, y, bx, cands[i][2]];
      }
      if (!ok) { ov.removeChild(t); return; }
      t.setAttribute("x", ok[0]); t.setAttribute("y", ok[1]); boxes.push(ok[2].concat(["lab"]));
      if (ok[3]) {
        var b = ok[2], tx = Math.max(b[0], Math.min(b[2], l[2])), ty = l[3] < b[1] ? b[1] : b[3];
        var ln = document.createElementNS(NSs, "line"); ln.setAttribute("x1", l[2]); ln.setAttribute("y1", l[3]); ln.setAttribute("x2", tx); ln.setAttribute("y2", ty); ln.setAttribute("class", "mri-lead" + (on ? " is-sel" : ""));
        ov.insertBefore(ln, ov.firstChild);
      }
    });
  }
  /* locator: thin line on a mini view of another plane */
  function drawLoc() {
    var loc = $("mri-loc"), s = cur();
    var other = st.pl === "sag" ? "ax" : "sag", OP = M.P[other], os = OP.s;
    var want = other === "sag" ? (D[0] - 1) / 2 : D[2] * 0.6, mi = 0;
    os.forEach(function (x, i) { if (Math.abs(x.k - want) < Math.abs(os[mi].k - want)) mi = i; });
    var h = '<image href="' + fpath(other, "t1", os[mi]) + '" width="' + OP.w + '" height="' + OP.h + '"/>', px;
    if (st.pl === "ax") { px = (D[2] - 1 - s.k - OP.r0) * 2; h += '<line x1="0" x2="' + OP.w + '" y1="' + px + '" y2="' + px + '" class="mri-locl"/>'; }
    else if (st.pl === "cor") { px = (D[1] - 1 - s.k - OP.c0) * 2; h += '<line y1="0" y2="' + OP.h + '" x1="' + px + '" x2="' + px + '" class="mri-locl"/>'; }
    else { px = (D[0] - 1 - s.k - OP.c0) * 2; h += '<line y1="0" y2="' + OP.h + '" x1="' + px + '" x2="' + px + '" class="mri-locl"/>'; }
    loc.setAttribute("viewBox", "0 0 " + OP.w + " " + OP.h);
    loc.innerHTML = h;
  }
  function info() {
    var box = $("mri-info");
    if (!st.sel) { box.innerHTML = '<p class="mri-hint">' + esc(pick(T.tap)) + "</p>"; return; }
    var s = S[st.sel];
    var here = cur().L.some(function (l) { return l[0] === st.sel; });
    box.innerHTML = '<h2 class="mri-name">' + esc(lang() === "az" ? s.az : s.en) + '</h2><p class="mri-alt">' + esc(lang() === "az" ? s.en : s.az) + "</p><p>" + esc(lang() === "az" ? s.iaz : s.ien) + "</p>" + (here ? "" : '<p class="mri-hint">' + esc(pick(T.noHere)) + "</p>");
  }
  function go(i) { var n = M.P[st.pl].s.length; st.idx[st.pl] = Math.max(0, Math.min(n - 1, i)); draw(); }
  function find(sid) {
    st.sel = sid;
    var b = S[sid].best || {};
    if (b[st.pl] == null) { var pl = ["ax", "cor", "sag"].filter(function (p) { return b[p] != null; })[0]; if (pl) st.pl = pl; }
    if (b[st.pl] != null) st.idx[st.pl] = b[st.pl];
    draw();
  }

  /* ---------- quiz ---------- */
  function newQ() {
    var P = M.P[st.pl], tries = 0, s, l;
    do { var i = Math.floor(Math.random() * P.s.length); s = P.s[i]; l = s.L[Math.floor(Math.random() * s.L.length)]; tries++; } while ((!l || l[4] < 60) && tries < 200);
    st.idx[st.pl] = P.s.indexOf(s);
    var ids = Object.keys(S).filter(function (k) { return k !== l[0]; });
    var near = s.L.map(function (x) { return x[0]; }).filter(function (k, i, a) { return k !== l[0] && a.indexOf(k) === i; });
    var opts = [l[0]];
    near.sort(function () { return Math.random() - 0.5; }).forEach(function (k) { if (opts.length < 4) opts.push(k); });
    ids.sort(function () { return Math.random() - 0.5; }).forEach(function (k) { if (opts.length < 4 && opts.indexOf(k) < 0) opts.push(k); });
    st.q = { l: l, opts: opts.sort(function () { return Math.random() - 0.5; }), done: false, pick: null };
  }
  function quizUI() {
    var q = st.q, h = '<p class="mri-qp"><b>' + esc(pick(T.q)) + "</b></p><div class=\"mri-opts\">";
    q.opts.forEach(function (o) {
      var cls = "hh-btn hh-btn--ghost mri-opt"; if (q.done && o === q.l[0]) cls += " is-right"; else if (q.done && o === q.pick) cls += " is-wrong";
      h += '<button type="button" class="' + cls + '" data-o="' + o + '"' + (q.done ? " disabled" : "") + ">" + esc(lang() === "az" ? S[o].az : S[o].en) + "</button>";
    });
    h += "</div>";
    if (q.done) {
      h += '<p class="mri-verdict ' + (q.pick === q.l[0] ? "is-ok" : "is-bad") + '">' + esc(q.pick === q.l[0] ? pick(T.ok) : pick(T.bad) + " " + (lang() === "az" ? S[q.l[0]].az : S[q.l[0]].en) + ".") + " " + esc(lang() === "az" ? S[q.l[0]].iaz : S[q.l[0]].ien) + "</p>";
      h += '<button type="button" class="hh-btn" id="mri-next">' + esc(pick(T.next)) + "</button>";
    }
    h += '<p class="mri-score">' + esc(pick(T.score)) + ": " + st.score + " / " + st.tries + " · " + esc(pick(T.streak)) + " " + st.streak + "</p>";
    $("mri-info").innerHTML = h;
    $("mri-info").querySelectorAll(".mri-opt").forEach(function (b) {
      b.addEventListener("click", function () {
        if (q.done) return; q.done = true; q.pick = b.dataset.o; st.tries++;
        if (q.pick === q.l[0]) { st.score++; st.streak++; } else st.streak = 0;
        draw(); quizUI();
      });
    });
    var nx = $("mri-next"); if (nx) nx.addEventListener("click", function () { newQ(); draw(); quizUI(); });
  }
  function setMode(m) {
    st.mode = m;
    document.querySelectorAll(".mri-mode").forEach(function (b) { b.classList.toggle("is-active", b.dataset.mode === m); b.setAttribute("aria-pressed", b.dataset.mode === m); });
    $("mri-tools").hidden = m !== "explore";
    if (m === "quiz") { st.score = 0; st.tries = 0; st.streak = 0; newQ(); draw(); quizUI(); } else { st.q = null; draw(); }
  }

  /* ---------- events ---------- */
  document.querySelectorAll(".mri-plane").forEach(function (b) { b.addEventListener("click", function () { st.pl = b.dataset.pl; if (st.mode === "quiz") { newQ(); draw(); quizUI(); } else draw(); }); });
  document.querySelectorAll(".mri-mode").forEach(function (b) { b.addEventListener("click", function () { setMode(b.dataset.mode); }); });
  document.querySelectorAll(".mri-seq").forEach(function (b) { b.addEventListener("click", function () { st.seq = b.dataset.seq; if (st.seq === "flair" && st.pl !== "ax") st.pl = "ax"; draw(); }); });
  $("mri-slider").addEventListener("input", function () { if (st.mode === "quiz") return; go(+this.value); });
  $("mri-prev").addEventListener("click", function () { if (st.mode !== "quiz") go(st.idx[st.pl] - 1); });
  $("mri-next-s").addEventListener("click", function () { if (st.mode !== "quiz") go(st.idx[st.pl] + 1); });
  $("mri-names").addEventListener("change", function () { st.names = this.checked; draw(); });
  ov.addEventListener("click", function (e) {
    var g = e.target.closest && e.target.closest(".mri-pt"); if (!g || st.mode !== "explore") return;
    st.sel = g.dataset.id === st.sel ? null : g.dataset.id; draw();
  });
  // drag up/down on the image to scroll slices, like a scan viewer
  var drag = null;
  wrap.addEventListener("pointerdown", function (e) { if (st.mode !== "explore" || e.target.closest(".mri-pt")) return; drag = { y: e.clientY, i: st.idx[st.pl], moved: false }; wrap.setPointerCapture(e.pointerId); });
  wrap.addEventListener("pointermove", function (e) { if (!drag) return; var d = Math.round((drag.y - e.clientY) / 10); if (d) drag.moved = true; go(drag.i + d); });
  wrap.addEventListener("pointerup", function () { drag = null; });
  wrap.addEventListener("wheel", function (e) { if (st.mode !== "explore") return; e.preventDefault(); go(st.idx[st.pl] + (e.deltaY > 0 ? -1 : 1)); }, { passive: false });
  document.addEventListener("keydown", function (e) {
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) || st.mode !== "explore") return;
    if (e.key === "ArrowUp" || e.key === "ArrowRight") { e.preventDefault(); go(st.idx[st.pl] + 1); }
    if (e.key === "ArrowDown" || e.key === "ArrowLeft") { e.preventDefault(); go(st.idx[st.pl] - 1); }
  });
  function fillSearch() {
    var dl = $("mri-list"); dl.innerHTML = Object.keys(S).map(function (k) { return '<option value="' + esc(lang() === "az" ? S[k].az : S[k].en) + '">'; }).join("");
    $("mri-search").placeholder = pick(T.search);
  }
  $("mri-search").addEventListener("change", function () {
    var v = this.value.trim().toLowerCase(); if (!v) return;
    var k = Object.keys(S).filter(function (k) { return S[k].en.toLowerCase() === v || S[k].az.toLowerCase() === v; })[0] || Object.keys(S).filter(function (k) { return S[k].en.toLowerCase().indexOf(v) >= 0 || S[k].az.toLowerCase().indexOf(v) >= 0; })[0];
    if (k) { find(k); this.value = ""; this.blur(); }
  });
  new MutationObserver(function () { fillSearch(); draw(); if (st.mode === "quiz") quizUI(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  (function () { var q = new URLSearchParams(location.search); var p = q.get("plane"); if (M.P[p]) st.pl = p; var s = q.get("s"); fillSearch(); if (S[s]) find(s); else draw(); })();
})();
