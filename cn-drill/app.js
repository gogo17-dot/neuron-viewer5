/* Cranial nerve reflexes and lesions: reflex lab, reflex quiz, lesion cases. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var NS = "http://www.w3.org/2000/svg";
  var R = window.CN_REFLEX, C = window.CN_CASES, ARCS = window.CN_ARCS;
  var lang = function () { return document.documentElement.getAttribute("lang") === "az" ? "az" : "en"; };
  var pick = function (o) { return o ? (o[lang()] || o.en) : ""; };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function mk(tag, a, parent) { var e = document.createElementNS(NS, tag); for (var k in a) if (a[k] !== "" && a[k] != null) e.setAttribute(k, a[k]); parent.appendChild(e); return e; }
  function txt(parent, x, y, s, cls, anchor) { var t = mk("text", { x: x, y: y, class: cls || "cn-t", "text-anchor": anchor || "middle" }, parent); t.textContent = s; return t; }
  var T = {
    right: { en: "right", az: "sağ" }, left: { en: "left", az: "sol" },
    R: { en: "Right", az: "Sağ" }, L: { en: "Left", az: "Sol" },
    eyeR: { en: "right eye", az: "sağ göz" }, eyeL: { en: "left eye", az: "sol göz" },
    sideR: { en: "right side", az: "sağ tərəf" }, sideL: { en: "left side", az: "sol tərəf" },
    cut: { en: "Cut a nerve", az: "Siniri kəs" }, test: { en: "Test", az: "Yoxla" },
    aff: { en: "Afferent (sensory)", az: "Afferent (hissi)" }, eff: { en: "Efferent (motor)", az: "Efferent (hərəki)" },
    ctr: { en: "Centre", az: "Mərkəz" }, bs: { en: "Brainstem", az: "Beyin gövdəsi" },
    direct: { en: "direct", az: "birbaşa" }, cons: { en: "consensual", az: "uyğun (konsensual)" },
    pressT: { en: "Press a Test button to stimulate one side.", az: "Bir tərəfi stimullaşdırmaq üçün “Yoxla” düyməsini bas." },
    front: { en: "Front view: the patient's right is on your left.", az: "Öndən görünüş: pasiyentin sağı sizin solunuzdadır." },
    q: { en: "Where is the lesion?", az: "Zədə haradadır?" }, qc: { en: "Which nerve, and which side?", az: "Hansı sinir və hansı tərəf?" },
    stim: { en: "Stimulus", az: "Stimul" }, ok: { en: "Correct.", az: "Düzdür." }, bad: { en: "Not quite. It is", az: "Tam yox. Cavab:" },
    next: { en: "Next →", az: "Növbəti →" }, score: { en: "Score", az: "Hesab" }, streak: { en: "streak", az: "ardıcıl" },
    smile: { en: "Asked to raise the eyebrows and smile", az: "Qaşlarını qaldırması və gülümsəməsi xahiş olunub" },
    tongue: { en: "Tongue out", az: "Dil çıxarılıb" }, aah: { en: "Saying “aah”", az: "“Aaa” deyir" },
    jaw: { en: "Opening the mouth", az: "Ağzını açır" }, shrug: { en: "Shrugging both shoulders", az: "Hər iki çiynini qaldırır" },
    weber: { en: "Weber test: tuning fork on the forehead", az: "Veber testi: kamerton alında" }, louder: { en: "louder", az: "daha yüksək" },
    torch: { en: "Torch moved to the left eye", az: "Fənər sol gözə keçirilib" }, primary: { en: "Looking straight ahead", az: "Düz irəli baxış" },
    nerveII: { en: "optic nerve (II)", az: "görmə siniri (II)" }
  };
  var st = { mode: "lab", r: 0, cut: {}, stim: null, q: null, score: 0, tries: 0, streak: 0, order: [] };
  var svg = $("cn-svg");

  /* ---------- reflex state ---------- */
  function works(cut, stimSide, effSide) { return !cut["a" + stimSide] && !cut["e" + effSide]; }

  /* ---------- drawing: effectors ---------- */
  var XR = 190, XL = 410; // patient's right drawn on the viewer's left
  function eye(g, x, y, o) {
    o = o || {};
    var rx = 46, ry = 26;
    mk("path", { d: "M" + (x - rx) + "," + y + " Q" + x + "," + (y - ry * 1.5) + " " + (x + rx) + "," + y + " Q" + x + "," + (y + ry * 1.5) + " " + (x - rx) + "," + y + " Z", class: "cn-white" }, g);
    var cp = "cl" + Math.round(x) + Math.round(y) + (Math.random() * 1e6 | 0);
    var c = mk("clipPath", { id: cp }, g);
    mk("path", { d: "M" + (x - rx) + "," + y + " Q" + x + "," + (y - ry * 1.5) + " " + (x + rx) + "," + y + " Q" + x + "," + (y + ry * 1.5) + " " + (x - rx) + "," + y + " Z" }, c);
    var gi = mk("g", { "clip-path": "url(#" + cp + ")" }, g);
    var ix = x + (o.dx || 0) * 2, iy = y + (o.dy || 0) * 2;
    mk("circle", { cx: ix, cy: iy, r: 19, class: "cn-iris" }, gi);
    mk("circle", { cx: ix, cy: iy, r: (o.pup || 3.5) * 2.2, class: "cn-pupil" }, gi);
    mk("circle", { cx: ix - 5, cy: iy - 6, r: 3, fill: "#fff", opacity: ".8" }, gi);
    var lid = o.closed ? 1 : (o.lid || 0);
    if (lid > 0) {
      var top = y - ry * 0.75, h = (ry * 1.5) * lid;
      mk("rect", { x: x - rx - 2, y: top - 30, width: 2 * rx + 4, height: h + 30, class: "cn-lid" }, gi);
      mk("path", { d: "M" + (x - rx) + "," + (top + h) + " Q" + x + "," + (top + h + 6) + " " + (x + rx) + "," + (top + h), class: "cn-lidline" }, gi);
    }
    mk("path", { d: "M" + (x - rx) + "," + y + " Q" + x + "," + (y - ry * 1.5) + " " + (x + rx) + "," + y + " Q" + x + "," + (y + ry * 1.5) + " " + (x - rx) + "," + y + " Z", class: "cn-eyeline" }, g);
    if (o.nys) { mk("path", { d: "M" + (ix - 34) + "," + (y - 34) + " l-10,0 m0,0 l5,-4 m-5,4 l5,4 M" + (ix - 34) + "," + (y - 34) + " l10,0", class: "cn-nys" }, g); }
  }
  function palate(g, x, y, up, cls) {
    // up: {R:bool,L:bool}; mouth opening with palate arch and uvula
    mk("ellipse", { cx: x, cy: y + 30, rx: 120, ry: 90, class: "cn-mouth" }, g);
    var yR = up.R ? y - 14 : y + 34, yL = up.L ? y - 14 : y + 34;
    var ux = x + (up.R && !up.L ? -30 : !up.R && up.L ? 30 : 0);
    mk("path", { d: "M" + (x - 110) + "," + (y + 60) + " Q" + (x - 80) + "," + yR + " " + ux + "," + (Math.min(yR, yL) - 4) + " Q" + (x + 80) + "," + yL + " " + (x + 110) + "," + (y + 60), class: "cn-palate" }, g);
    mk("path", { d: "M" + (ux - 8) + "," + (Math.min(yR, yL) - 2) + " Q" + (ux + (ux - x) * 0.6) + "," + (Math.min(yR, yL) + 40) + " " + (ux + 8) + "," + (Math.min(yR, yL) - 2) + " Z", class: "cn-uvula" }, g);
    mk("ellipse", { cx: x, cy: y + 98, rx: 70, ry: 22, class: "cn-tongue" }, g);
  }

  /* ---------- reflex lab ---------- */
  function effectors(g, rf, resp, stim) {
    var ey = 92;
    if (rf.eye) {
      ["R", "L"].forEach(function (sd) {
        var x = sd === "R" ? XR : XL, o = {};
        if (rf.id === "light") o.pup = stim ? (resp[sd] ? 2.2 : 6) : 5;
        if (rf.id === "corneal") o.closed = stim ? !!resp[sd] : false;
        eye(g, x, ey, o);
      });
      if (stim) {
        var sx = stim === "R" ? XR : XL;
        if (rf.id === "light") mk("path", { d: "M" + (sx + (stim === "R" ? -95 : 95)) + "," + (ey - 60) + " L" + (sx + (stim === "R" ? -40 : 40)) + "," + (ey - 10), class: "cn-beam" }, g);
        else mk("path", { d: "M" + (sx + (stim === "R" ? -80 : 80)) + "," + (ey + 46) + " L" + (sx + (stim === "R" ? -18 : 18)) + "," + (ey + 6), class: "cn-wisp" }, g);
      }
    } else {
      palate(g, 300, 60, { R: stim ? resp.R : true, L: stim ? resp.L : true });
      if (stim) { var px = stim === "R" ? 230 : 370; mk("path", { d: "M" + (stim === "R" ? 150 : 450) + ",8 L" + px + ",96", class: "cn-wisp" }, g); mk("circle", { cx: px, cy: 96, r: 5, class: "cn-dot" }, g); }
    }
    txt(g, XR, 172, pick(T.R), "cn-side"); txt(g, XL, 172, pick(T.L), "cn-side");
  }
  function drawLab(target, rf, cut, stim, opts) {
    opts = opts || {};
    while (target.firstChild) target.removeChild(target.firstChild);
    target.setAttribute("viewBox", "0 0 600 430");
    mk("rect", { x: 0, y: 0, width: 600, height: 430, rx: 14, class: "cn-plate" }, target);
    var g = mk("g", {}, target);
    var resp = { R: null, L: null };
    if (stim) { resp.R = works(cut, stim, "R"); resp.L = works(cut, stim, "L"); }
    effectors(g, rf, resp, stim);
    // centre box
    mk("rect", { x: 200, y: 330, width: 200, height: 70, rx: 12, class: "cn-ctr" }, g);
    txt(g, 300, 352, pick(T.bs), "cn-ctrt");
    var cl = pick(rf.ctr).split(" → ");
    txt(g, 300, 372, cl[0], "cn-ctrs"); if (cl[1]) txt(g, 300, 388, "→ " + cl[1], "cn-ctrs");
    // paths: afferent outside, efferent inside
    var P = {
      aR: "M" + (XR - 40) + ",190 C" + (XR - 70) + ",260 " + (XR - 30) + ",345 200,350",
      aL: "M" + (XL + 40) + ",190 C" + (XL + 70) + ",260 " + (XL + 30) + ",345 400,350",
      eR: "M240,330 C235,280 " + (XR + 40) + ",250 " + (XR + 20) + ",190",
      eL: "M360,330 C365,280 " + (XL - 40) + ",250 " + (XL - 20) + ",190"
    };
    Object.keys(P).forEach(function (k) {
      var on = false;
      if (stim) {
        if (k.charAt(0) === "a") on = k.charAt(1) === stim && !cut[k];
        else on = !cut["a" + stim] && !cut[k];
      }
      var cls = "cn-path cn-path--" + k.charAt(0) + (cut[k] ? " is-cut" : "") + (on ? " is-on" : "");
      var p = mk("path", { d: P[k], class: cls, "data-k": k }, g);
      if (opts.click) { var hit = mk("path", { d: P[k], class: "cn-hit", "data-k": k }, g); hit.addEventListener("click", function () { opts.click(k); }); }
      if (cut[k]) {
        var len = 0; try { len = p.getTotalLength(); } catch (e) {}
        var pt = len ? p.getPointAtLength(len * 0.5) : { x: 0, y: 0 };
        mk("path", { d: "M" + (pt.x - 9) + "," + (pt.y - 9) + " L" + (pt.x + 9) + "," + (pt.y + 9) + " M" + (pt.x + 9) + "," + (pt.y - 9) + " L" + (pt.x - 9) + "," + (pt.y + 9), class: "cn-x" }, g);
      }
    });
    var lab = function (x, y, s, a) { txt(g, x, y, s, "cn-plab", a); };
    lab(40, 262, pick(rf.aff).split(" (")[0].replace(/^./, function (c) { return c.toUpperCase(); }).slice(0, 22), "start");
    var an = (pick(rf.aff).match(/\(([^)]+)\)/) || [])[1] || "", en = (pick(rf.eff).match(/\(([^)]+)\)/) || [])[1] || "";
    txt(g, XR - 78, 300, an, "cn-tag cn-tag--a"); txt(g, XL + 78, 300, an, "cn-tag cn-tag--a");
    txt(g, 236, 262, en, "cn-tag cn-tag--e"); txt(g, 364, 262, en, "cn-tag cn-tag--e");
    g.querySelectorAll(".cn-plab").forEach(function (n) { n.parentNode.removeChild(n); });
    return resp;
  }
  function labUI() {
    var rf = R[st.r];
    var h = '<div class="cn-tabs">' + R.map(function (x, i) { return '<button type="button" class="hh-btn hh-btn--ghost cn-rf' + (i === st.r ? " is-active" : "") + '" data-i="' + i + '">' + esc(pick(x.n)) + "</button>"; }).join("") + "</div>";
    h += '<div class="cn-ctl"><div><span class="cn-ctl__t">' + esc(pick(T.cut)) + '</span><div class="cn-ctl__b">';
    [["aR", T.aff, T.R], ["aL", T.aff, T.L], ["eR", T.eff, T.R], ["eL", T.eff, T.L]].forEach(function (c) {
      var nerve = c[0].charAt(0) === "a" ? pick(rf.aff) : pick(rf.eff);
      var short = (nerve.match(/\(([^)]+)\)/) || [])[1] || nerve;
      h += '<button type="button" class="cn-cut' + (st.cut[c[0]] ? " is-on" : "") + '" data-k="' + c[0] + '" aria-pressed="' + !!st.cut[c[0]] + '">✂ ' + esc(pick(c[2])) + " " + esc(short) + "</button>";
    });
    h += '</div></div><div><span class="cn-ctl__t">' + esc(pick(T.test)) + '</span><div class="cn-ctl__b">';
    ["R", "L"].forEach(function (sd) { h += '<button type="button" class="hh-btn cn-stim' + (st.stim === sd ? " is-active" : "") + '" data-s="' + sd + '">' + esc(pick(rf.stim)) + " " + esc(pick(rf.eye ? (sd === "R" ? T.eyeR : T.eyeL) : (sd === "R" ? T.sideR : T.sideL))) + "</button>"; });
    h += "</div></div></div>";
    $("cn-top").innerHTML = h;
    var resp = drawLab(svg, rf, st.cut, st.stim, { click: function (k) { st.cut[k] = !st.cut[k]; labUI(); } });
    var out = "";
    if (!st.stim) out = '<p class="cn-hint">' + esc(pick(T.pressT)) + "</p>";
    else {
      out = '<div class="cn-res">' + ["R", "L"].map(function (sd) {
        var kind = sd === st.stim ? T.direct : T.cons;
        return '<p class="' + (resp[sd] ? "is-yes" : "is-no") + '"><b>' + esc(pick(sd === "R" ? T.R : T.L)) + "</b> " + (rf.eye ? "" : "") + (resp[sd] ? "✓ " + esc(pick(rf.resp)) : "✗ " + esc(pick(rf.no))) + (rf.id === "light" ? ' <span class="cn-k">(' + esc(pick(kind)) + ")</span>" : "") + "</p>";
      }).join("") + "</div>";
    }
    out += '<p class="cn-note">' + esc(pick(rf.note)) + "</p>";
    out += '<p class="cn-arc"><b>' + esc(pick(T.aff)) + ":</b> " + esc(pick(rf.aff)) + " · <b>" + esc(pick(T.ctr)) + ":</b> " + esc(pick(rf.ctr)) + " · <b>" + esc(pick(T.eff)) + ":</b> " + esc(pick(rf.eff)) + "</p>";
    $("cn-out").innerHTML = out;
    $("cn-top").querySelectorAll(".cn-rf").forEach(function (b) { b.addEventListener("click", function () { st.r = +b.dataset.i; st.cut = {}; st.stim = null; labUI(); }); });
    $("cn-top").querySelectorAll(".cn-cut").forEach(function (b) { b.addEventListener("click", function () { st.cut[b.dataset.k] = !st.cut[b.dataset.k]; labUI(); }); });
    $("cn-top").querySelectorAll(".cn-stim").forEach(function (b) { b.addEventListener("click", function () { st.stim = b.dataset.s; labUI(); }); });
  }

  /* ---------- reflex quiz ---------- */
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function lesionName(rf, k) {
    var side = k.charAt(1) === "R" ? T.R : T.L;
    return pick(side) + " " + pick(k.charAt(0) === "a" ? rf.aff : rf.eff);
  }
  function newRQ() {
    var ri = Math.floor(Math.random() * R.length), keys = ["aR", "aL", "eR", "eL"];
    var k = keys[Math.floor(Math.random() * 4)];
    st.q = { kind: "rf", r: ri, k: k, opts: shuffle(keys), done: false, pick: null };
  }
  function rqUI() {
    var q = st.q, rf = R[q.r], cut = {}; cut[q.k] = true;
    var h = '<p class="cn-qp"><b>' + esc(pick(T.q)) + "</b> " + esc(pick(rf.n)) + "</p>";
    h += '<div class="cn-mini"><div><p class="cn-mini__t">' + esc(pick(rf.stim)) + " " + esc(pick(rf.eye ? T.eyeR : T.sideR)) + '</p><svg viewBox="0 0 600 190" class="cn-minisvg" id="cn-m1"></svg></div><div><p class="cn-mini__t">' + esc(pick(rf.stim)) + " " + esc(pick(rf.eye ? T.eyeL : T.sideL)) + '</p><svg viewBox="0 0 600 190" class="cn-minisvg" id="cn-m2"></svg></div></div>';
    h += '<div class="cn-opts">' + q.opts.map(function (o) {
      var cls = "hh-btn hh-btn--ghost cn-opt"; if (q.done && o === q.k) cls += " is-right"; else if (q.done && o === q.pick) cls += " is-wrong";
      return '<button type="button" class="' + cls + '" data-o="' + o + '"' + (q.done ? " disabled" : "") + ">" + esc(lesionName(rf, o)) + "</button>";
    }).join("") + "</div>";
    if (q.done) {
      var right = q.pick === q.k, isAff = q.k.charAt(0) === "a";
      var why = isAff ? { en: "Stimulating the damaged side gives no response on either side, while stimulating the healthy side works on both: the input is broken.", az: "Zədəli tərəfin stimulu heç bir tərəfdə reaksiya vermir, sağlam tərəfin stimulu isə hər iki tərəfdə işləyir: giriş (afferent) qırılıb." } : { en: "One side never responds, whichever side you stimulate: the output to that side is broken.", az: "Hansı tərəfi stimullaşdırmasından asılı olmayaraq bir tərəf heç vaxt reaksiya vermir: həmin tərəfə çıxış (efferent) qırılıb." };
      h += '<p class="cn-verdict ' + (right ? "is-ok" : "is-bad") + '">' + (right ? esc(pick(T.ok)) : esc(pick(T.bad)) + " " + esc(lesionName(rf, q.k)) + ".") + " " + esc(pick(why)) + "</p>";
      h += '<button type="button" class="hh-btn" id="cn-next">' + esc(pick(T.next)) + "</button>";
    }
    h += '<p class="cn-score">' + esc(pick(T.score)) + ": " + st.score + " / " + st.tries + " · " + esc(pick(T.streak)) + " " + st.streak + "</p>";
    $("cn-top").innerHTML = h;
    ["R", "L"].forEach(function (sd, i) {
      var m = $(i ? "cn-m2" : "cn-m1");
      mk("rect", { x: 0, y: 0, width: 600, height: 190, rx: 14, class: "cn-plate" }, m);
      effectors(mk("g", {}, m), rf, { R: works(cut, sd, "R"), L: works(cut, sd, "L") }, sd);
    });
    $("cn-out").innerHTML = "";
    $("cn-top").querySelectorAll(".cn-opt").forEach(function (b) { b.addEventListener("click", function () { answer(b.dataset.o); }); });
    var nx = $("cn-next"); if (nx) nx.addEventListener("click", function () { newRQ(); rqUI(); });
  }

  /* ---------- lesion pictures ---------- */
  function drawPic(target, p, cs) {
    while (target.firstChild) target.removeChild(target.firstChild);
    target.setAttribute("viewBox", "0 0 600 260");
    mk("rect", { x: 0, y: 0, width: 600, height: 260, rx: 14, class: "cn-plate" }, target);
    var g = mk("g", {}, target), cap = "";
    if (p.k === "eyes") {
      mk("path", { d: "M90,60 Q300,-10 510,60 L520,200 Q300,250 80,200 Z", class: "cn-skin" }, g);
      mk("path", { d: "M300,95 L288,175 Q300,186 312,175", class: "cn-nose" }, g);
      eye(g, XR, 110, p.r); eye(g, XL, 110, p.l);
      if (p.torch) { var tx = p.torch === "R" ? XR : XL; mk("path", { d: "M" + (tx + 120) + ",230 L" + (tx + 20) + ",130", class: "cn-beam" }, g); cap = pick(T.torch); }
      txt(g, XR, 222, pick(T.R), "cn-side"); txt(g, XL, 222, pick(T.L), "cn-side");
      cap = cs.gaze ? pick(cs.gaze) : cap || pick(T.primary);
    } else if (p.k === "face" || p.k === "jaw") {
      var w = p.weak === "R" ? -1 : 1; // -1: viewer's left half droops
      mk("ellipse", { cx: 300, cy: 132, rx: 112, ry: 124, class: "cn-skin" }, g);
      if (p.k === "face") {
        // forehead lines: absent on weak side if forehead involved
        [42, 54, 66].forEach(function (y) {
          mk("path", { d: "M215," + y + " Q255," + (y - 6) + " 292," + y, class: "cn-wrinkle", style: p.forehead && w < 0 ? "opacity:0" : "" }, g);
          mk("path", { d: "M308," + y + " Q345," + (y - 6) + " 385," + y, class: "cn-wrinkle", style: p.forehead && w > 0 ? "opacity:0" : "" }, g);
        });
        var browR = p.forehead && w < 0 ? 88 : 76, browL = p.forehead && w > 0 ? 88 : 76;
        mk("path", { d: "M222," + browR + " Q252," + (browR - 12) + " 284," + browR, class: "cn-brow" }, g);
        mk("path", { d: "M316," + browL + " Q348," + (browL - 12) + " 378," + browL, class: "cn-brow" }, g);
        eye(g, 252, 112, { pup: 3.5, lid: 0 }); eye(g, 348, 112, { pup: 3.5, lid: 0 });
        mk("path", { d: "M300,120 L292,165 Q300,172 308,165", class: "cn-nose" }, g);
        var lR = w < 0 ? 212 : 198, lL = w > 0 ? 212 : 198;
        mk("path", { d: "M252," + lR + " Q300," + (Math.min(lR, lL) + 20) + " 348," + lL, class: "cn-lips" }, g);
        mk("path", { d: "M" + (w < 0 ? "262,168 Q256,186 252,204" : "338,168 Q344,186 348,204"), class: "cn-fold", opacity: 0 }, g);
        mk("path", { d: "M" + (w < 0 ? "338,168 Q348,184 352,196" : "262,168 Q252,184 248,196"), class: "cn-fold" }, g);
        cap = pick(T.smile);
      } else {
        // jaw deviation (V3): chin moves to lesion side
        var jd = p.dev === "R" ? -22 : 22;
        eye(g, 252, 92, { pup: 3.5 }); eye(g, 348, 92, { pup: 3.5 });
        mk("path", { d: "M300,100 L292,140 Q300,147 308,140", class: "cn-nose" }, g);
        mk("ellipse", { cx: 300 + jd * 0.6, cy: 196, rx: 34, ry: 26, class: "cn-mouthopen", transform: "rotate(" + (jd * 0.5) + " 300 196)" }, g);
        mk("path", { d: "M" + (p.dev === "R" ? "200,60 Q186,90 196,120" : "400,60 Q414,90 404,120"), class: "cn-hollow" }, g);
        mk("path", { d: "M300,246 L" + (300 + jd * 1.6) + ",246", class: "cn-arrow" }, g);
        cap = pick(T.jaw);
      }
      txt(g, 150, 240, pick(T.R), "cn-side"); txt(g, 450, 240, pick(T.L), "cn-side");
    } else if (p.k === "tongue") {
      mk("ellipse", { cx: 300, cy: 120, rx: 150, ry: 92, class: "cn-mouth" }, g);
      var d = p.dev === "R" ? -1 : 1;
      var tip = 300 + d * 70;
      mk("path", { d: "M220,110 Q" + (300 + d * 10) + ",95 380,110 Q" + (tip + d * 40) + ",190 " + tip + ",235 Q" + (tip - d * 30) + ",245 " + (tip - d * 50) + ",225 Q260,180 220,110 Z", class: "cn-tongue" }, g);
      var wx = 300 + d * 30;
      for (var k = 0; k < 4; k++) mk("path", { d: "M" + (wx + d * k * 6) + "," + (130 + k * 18) + " q" + (d * 8) + ",4 " + (d * 14) + ",-2", class: "cn-fasc" }, g);
      txt(g, 150, 240, pick(T.R), "cn-side"); txt(g, 450, 240, pick(T.L), "cn-side");
      cap = pick(T.tongue);
    } else if (p.k === "palate") {
      palate(g, 300, 70, { R: p.droop !== "R", L: p.droop !== "L" });
      txt(g, 130, 240, pick(T.R), "cn-side"); txt(g, 470, 240, pick(T.L), "cn-side");
      cap = pick(T.aah);
    } else if (p.k === "neck") {
      var dR = p.weak === "R" ? 18 : 0, dL = p.weak === "L" ? 18 : 0;
      mk("ellipse", { cx: 300, cy: 70, rx: 48, ry: 58, class: "cn-skin" }, g);
      mk("path", { d: "M276,120 L276,150 L" + 140 + "," + (170 + dR) + " L110," + (250) + " L490,250 L460," + (170 + dL) + " L324,150 L324,120 Z", class: "cn-skin" }, g);
      mk("path", { d: "M180," + (150 + dR) + " l0,-26 m-8,8 l8,-8 l8,8", class: "cn-arrow" + (dR ? " is-weak" : "") }, g);
      mk("path", { d: "M420," + (150 + dL) + " l0,-26 m-8,8 l8,-8 l8,8", class: "cn-arrow" + (dL ? " is-weak" : "") }, g);
      txt(g, 150, 240, pick(T.R), "cn-side"); txt(g, 450, 240, pick(T.L), "cn-side");
      cap = pick(T.shrug);
    } else if (p.k === "ear") {
      mk("ellipse", { cx: 300, cy: 135, rx: 96, ry: 112, class: "cn-skin" }, g);
      mk("ellipse", { cx: 196, cy: 140, rx: 14, ry: 28, class: "cn-skin" }, g);
      mk("ellipse", { cx: 404, cy: 140, rx: 14, ry: 28, class: "cn-skin" }, g);
      mk("path", { d: "M300,10 L300,48 M290,10 L290,30 M310,10 L310,30", class: "cn-fork" }, g);
      var good = p.side === "R" ? 404 : 196, gd = p.side === "R" ? 1 : -1;
      [16, 30, 44].forEach(function (r) { mk("path", { d: "M" + (good + gd * 18) + "," + (140 - r) + " Q" + (good + gd * (18 + r)) + ",140 " + (good + gd * 18) + "," + (140 + r), class: "cn-wave" }, g); });
      txt(g, good + gd * 60, 210, pick(T.louder), "cn-side");
      var bad = p.side === "R" ? 196 : 404;
      mk("path", { d: "M" + (bad - 12) + ",128 l24,24 m0,-24 l-24,24", class: "cn-x" }, g);
      txt(g, 150, 250, pick(T.R), "cn-side"); txt(g, 450, 250, pick(T.L), "cn-side");
      cap = pick(T.weber);
    }
    return cap;
  }
  function newCQ() {
    if (!st.order.length) st.order = shuffle(C.map(function (_, i) { return i; }));
    var i = st.order.pop(), cs = C[i];
    var same = shuffle(C.map(function (_, k) { return k; }).filter(function (k) { return k !== i && C[k].grp === cs.grp; })).slice(0, 2);
    var rest = shuffle(C.map(function (_, k) { return k; }).filter(function (k) { return k !== i && same.indexOf(k) < 0; })).slice(0, 3 - same.length);
    st.q = { kind: "cs", i: i, opts: shuffle([i].concat(same, rest)), done: false, pick: null };
  }
  function cqUI() {
    var q = st.q, cs = C[q.i];
    var h = '<p class="cn-qp"><b>' + esc(pick(T.qc)) + "</b></p><p class=\"cn-case\">" + esc(pick(cs.s)) + "</p>";
    h += '<figure class="cn-fig"><svg class="cn-picsvg" id="cn-pic" viewBox="0 0 600 260"></svg><figcaption id="cn-cap"></figcaption></figure>';
    h += '<div class="cn-opts">' + q.opts.map(function (o) {
      var cls = "hh-btn hh-btn--ghost cn-opt"; if (q.done && o === q.i) cls += " is-right"; else if (q.done && o === q.pick) cls += " is-wrong";
      return '<button type="button" class="' + cls + '" data-o="' + o + '"' + (q.done ? " disabled" : "") + ">" + esc(pick(C[o].a)) + "</button>";
    }).join("") + "</div>";
    if (q.done) {
      h += '<p class="cn-verdict ' + (q.pick === q.i ? "is-ok" : "is-bad") + '">' + (q.pick === q.i ? esc(pick(T.ok)) : esc(pick(T.bad)) + " " + esc(pick(cs.a)) + ".") + "</p><p class=\"cn-ex\">" + esc(pick(cs.ex)) + "</p>";
      h += '<button type="button" class="hh-btn" id="cn-next">' + esc(pick(T.next)) + "</button>";
    }
    h += '<p class="cn-score">' + esc(pick(T.score)) + ": " + st.score + " / " + st.tries + " · " + esc(pick(T.streak)) + " " + st.streak + "</p>";
    $("cn-top").innerHTML = h;
    $("cn-cap").textContent = drawPic($("cn-pic"), cs.pic, cs) + " · " + pick(T.front);
    $("cn-out").innerHTML = "";
    $("cn-top").querySelectorAll(".cn-opt").forEach(function (b) { b.addEventListener("click", function () { answer(+b.dataset.o); }); });
    var nx = $("cn-next"); if (nx) nx.addEventListener("click", function () { newCQ(); cqUI(); $("cn-top").scrollIntoView({ block: "nearest", behavior: "smooth" }); });
  }
  function answer(o) {
    var q = st.q; if (q.done) return; q.done = true; q.pick = o; st.tries++;
    var right = q.kind === "rf" ? o === q.k : o === q.i;
    if (right) { st.score++; st.streak++; } else st.streak = 0;
    q.kind === "rf" ? rqUI() : cqUI();
  }

  /* ---------- modes ---------- */
  function render() {
    document.querySelectorAll(".cn-mode").forEach(function (b) { b.classList.toggle("is-active", b.dataset.mode === st.mode); b.setAttribute("aria-pressed", b.dataset.mode === st.mode); });
    $("cn-labwrap").hidden = st.mode !== "lab";
    if (st.mode === "lab") labUI(); else if (st.mode === "rq") rqUI(); else cqUI();
  }
  document.querySelectorAll(".cn-mode").forEach(function (b) {
    b.addEventListener("click", function () {
      st.mode = b.dataset.mode; st.score = 0; st.tries = 0; st.streak = 0; st.order = [];
      if (st.mode === "rq") newRQ(); if (st.mode === "cq") newCQ();
      render();
    });
  });
  function table() {
    var h = "<table class=\"cn-table\"><thead><tr><th>" + esc(lang() === "az" ? "Refleks" : "Reflex") + "</th><th>" + esc(lang() === "az" ? "Afferent" : "Afferent") + "</th><th>" + esc(pick(T.ctr)) + "</th><th>" + esc(lang() === "az" ? "Efferent" : "Efferent") + "</th></tr></thead><tbody>";
    ARCS.forEach(function (a) { h += "<tr><td>" + esc(pick(a.n)) + "</td><td><b>" + a.a + "</b></td><td>" + esc(pick(a.c)) + "</td><td><b>" + a.e + "</b></td></tr>"; });
    $("cn-table").innerHTML = h + "</tbody></table>";
  }
  new MutationObserver(function () { render(); table(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  var m = new URLSearchParams(location.search).get("mode"); if (m === "rq" || m === "cq") { st.mode = m; if (m === "rq") newRQ(); else newCQ(); }
  table(); render();
})();
