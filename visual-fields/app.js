/* Visual field lesion lab: cut the visual pathway anywhere and see which
   part of each eye's field goes dark. Fibres are modelled as 8 channels:
   eye (L/R) × half of the visual field (L/R) × upper/lower. A lesion cuts a
   set of channels; a field quadrant of an eye is lost when its channel is cut.
   Drawn as seen from above, with the patient's left on the left. */
(function () {
  "use strict";

  var $ = function (id) { return document.getElementById(id); };
  var svg = $("vf-svg");
  if (!svg) return;
  var NS = "http://www.w3.org/2000/svg";
  var lang = function () { return document.documentElement.getAttribute("lang") === "az" ? "az" : "en"; };
  var pick = function (o) { return o[lang()] || o.en; };
  var other = function (s) { return s === "L" ? "R" : "L"; };

  /* ---- channels ---- */
  var CH = [];
  ["L", "R"].forEach(function (eye) { ["L", "R"].forEach(function (field) { ["U", "D"].forEach(function (ud) { CH.push({ eye: eye, field: field, ud: ud }); }); }); });

  /* ---- lesions: which channels does a cut at this site take out? ---- */
  var SITES = {
    nerve:    { sided: true,  cut: function (c, s) { return c.eye === s; } },
    chiasm:   { sided: false, cut: function (c) { return c.field === c.eye; } },          // crossing nasal fibres carry the temporal fields
    chiasmL:  { sided: true,  cut: function (c, s) { return c.eye === s && c.field !== s; } },  // uncrossed temporal fibres of that eye
    tract:    { sided: true,  cut: function (c, s) { return c.field !== s; } },
    meyer:    { sided: true,  cut: function (c, s) { return c.field !== s && c.ud === "U"; } },
    parietal: { sided: true,  cut: function (c, s) { return c.field !== s && c.ud === "D"; } },
    cortex:   { sided: true,  cut: function (c, s) { return c.field !== s; }, spare: true },
  };
  var ORDER = ["nerve", "chiasm", "chiasmL", "tract", "meyer", "parietal", "cortex"];

  var NAMES = {
    nerve:    { en: "Optic nerve", az: "Görmə siniri" },
    chiasm:   { en: "Optic chiasm (middle)", az: "Görmə xiazması (orta)" },
    chiasmL:  { en: "Edge of the chiasm", az: "Xiazmanın kənarı" },
    tract:    { en: "Optic tract", az: "Görmə yolu" },
    meyer:    { en: "Meyer's loop (temporal lobe)", az: "Meyer ilgəyi (temporal pay)" },
    parietal: { en: "Parietal radiation", az: "Parietal şüalanma" },
    cortex:   { en: "Visual cortex (occipital lobe)", az: "Görmə qabığı (oksipital pay)" },
  };
  /* result text: {S} = side of lesion, {O} = opposite side, {E} = eye */
  var RESULT = {
    none: { name: { en: "Full visual fields", az: "Tam görmə sahələri" },
            why: { en: "Pick a place on the pathway to cut it, or tap one of the red dots on the diagram.", az: "Kəsmək üçün yolda bir yer seç və ya diaqramdakı qırmızı nöqtələrdən birinə toxun." } },
    nerve: { name: { en: "Blind in the {s} eye", az: "{S} gözdə korluq" },
             why: { en: "Every fibre from that eye runs in its optic nerve, and nothing has crossed yet, so only that eye is affected. Causes: optic neuritis (often the first sign of multiple sclerosis), glaucoma, injury.",
                    az: "O gözdən gələn bütün liflər onun görmə sinirindən keçir və hələ heç biri çarpazlaşmayıb, ona görə yalnız həmin göz zədələnir. Səbəblər: optik nevrit (çox vaxt dağınıq sklerozun ilk əlaməti), qlaukoma, travma." } },
    chiasm: { name: { en: "Bitemporal hemianopia", az: "Bitemporal hemianopsiya" },
              why: { en: "The fibres from the inner (nasal) half of each retina cross in the chiasm, and they see the outer half of the world. Cut them and both outer halves go dark, like wearing blinkers. Classic cause: a pituitary tumour pressing up from below.",
                     az: "Hər tor qişanın daxili (nazal) yarısından gələn liflər xiazmada çarpazlaşır və onlar dünyanın xarici yarısını görür. Onları kəs — hər iki xarici yarı qaralır, sanki at gözlüyü taxmısan. Klassik səbəb: aşağıdan yuxarı sıxan hipofiz şişi." } },
    chiasmL: { name: { en: "{S} nasal hemianopia", az: "{S} nazal hemianopsiya" },
               why: { en: "The edge of the chiasm holds only the uncrossed fibres from the outer retina of the {s} eye, which see the inner half of its field. Rare; for example an aneurysm of the internal carotid artery pressing from the side.",
                      az: "Xiazmanın kənarında yalnız {s} gözün xarici tor qişasından gələn çarpazlaşmayan liflər var; onlar həmin gözün sahəsinin daxili yarısını görür. Nadirdir; məsələn, yandan sıxan daxili yuxu arteriyasının anevrizması." } },
    tract: { name: { en: "{O} homonymous hemianopia", az: "{O} homonim hemianopsiya" },
             why: { en: "Behind the chiasm the pathway is sorted by half of the world, not by eye: the {s} tract carries the {o} half of the field from both eyes. Both eyes lose the same {o} half. Causes: stroke, tumour.",
                    az: "Xiazmadan arxada yol gözlərə görə deyil, dünyanın yarısına görə düzülür: {s} görmə yolu hər iki gözdən sahənin {o} yarısını daşıyır. Hər iki göz eyni {o} yarını itirir. Səbəblər: insult, şiş." } },
    meyer: { name: { en: "{O} upper quadrantanopia (“pie in the sky”)", az: "{O} yuxarı kvadrantanopsiya (“göydə piroq”)" },
             why: { en: "Fibres for the upper field swing forward into the temporal lobe as Meyer's loop before heading back. A temporal lobe tumour, stroke or epilepsy surgery can cut them, taking out the upper {o} quarter.",
                    az: "Yuxarı sahənin lifləri geri dönməzdən əvvəl Meyer ilgəyi kimi önə, temporal paya keçir. Temporal payın şişi, insultu və ya epilepsiya əməliyyatı onları kəsə bilər və yuxarı {o} dörddəbir itir." } },
    parietal: { name: { en: "{O} lower quadrantanopia (“pie on the floor”)", az: "{O} aşağı kvadrantanopsiya (“yerdə piroq”)" },
                why: { en: "Fibres for the lower field take the upper route through the parietal lobe. Damage there takes out the lower {o} quarter of the world in both eyes.",
                       az: "Aşağı sahənin lifləri parietal paydan keçən yuxarı yolla gedir. Oradakı zədə hər iki gözdə dünyanın aşağı {o} dörddəbirini aparır." } },
    cortex: { name: { en: "{O} homonymous hemianopia, centre spared", az: "{O} homonim hemianopsiya, mərkəz qorunub" },
              why: { en: "The {s} visual cortex sees the {o} half of the world. A stroke of the posterior cerebral artery wipes it out, but the very centre of vision (the macula) is often spared, because its part of the cortex at the tip of the occipital lobe also gets blood from the middle cerebral artery.",
                     az: "{S} görmə qabığı dünyanın {o} yarısını görür. Arxa beyin arteriyasının insultu onu aradan aparır, amma görmənin ən mərkəzi (makula) çox vaxt qorunur, çünki oksipital payın ucundakı onun qabıq sahəsi orta beyin arteriyasından da qan alır." } },
  };
  var SIDE = {
    L: { en: "left", az: "sol" }, R: { en: "right", az: "sağ" },
    LC: { en: "Left", az: "Sol" }, RC: { en: "Right", az: "Sağ" },
  };
  var TXT = {
    leftEye: { en: "Left eye", az: "Sol göz" }, rightEye: { en: "Right eye", az: "Sağ göz" },
    seen: { en: "What the patient sees (left side of the world on the left)", az: "Pasiyentin gördüyü (dünyanın sol tərəfi solda)" },
    lgn: { en: "LGN", az: "LGN" }, v1: { en: "V1", az: "V1" }, chiasm: { en: "chiasm", az: "xiazma" },
    leftField: { en: "left half of the world", az: "dünyanın sol yarısı" }, rightField: { en: "right half of the world", az: "dünyanın sağ yarısı" },
    q: { en: "Where is the lesion? Tap a red dot on the pathway.", az: "Zədə haradadır? Yoldakı qırmızı nöqtəyə toxun." },
    right: { en: "Correct!", az: "Düzdür!" }, wrong: { en: "Not quite.", az: "Tam yox." },
    itWas: { en: "It was:", az: "Cavab:" }, next: { en: "Next patient →", az: "Növbəti pasiyent →" },
    streak: { en: "Streak", az: "Seriya" },
  };
  function fill(str, s) {
    var o = other(s || "L");
    return str.replace(/\{S\}/g, pick(SIDE[(s || "L") + "C"])).replace(/\{s\}/g, pick(SIDE[s || "L"]))
      .replace(/\{O\}/g, pick(SIDE[o + "C"])).replace(/\{o\}/g, pick(SIDE[o]));
  }

  /* ---- geometry (viewBox 0 0 640 520) ---- */
  var mx = function (x) { return 640 - x; };
  /* strands of the left side; the right side is the mirror image */
  var PATHS = {
    tempL:  "M190 104 C196 160 282 182 300 210",
    nasalL: "M232 104 C238 152 296 186 320 210 C334 224 338 228 342 232",
    tractL: "M300 214 C284 244 256 272 236 300",
    meyerL: "M226 314 C150 326 104 382 150 428 C178 456 222 470 262 478",
    parL:   "M236 318 C230 360 240 420 262 476",
  };
  function mirror(d) {
    return d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, function (_, x, y) { return mx(+x) + " " + y; });
  }
  /* which channels each drawn strand carries */
  var STRANDS = [
    { d: PATHS.tempL, f: function (c) { return c.eye === "L" && c.field === "R"; }, col: "R" },
    { d: PATHS.nasalL, f: function (c) { return c.eye === "L" && c.field === "L"; }, col: "L" },
    { d: mirror(PATHS.tempL), f: function (c) { return c.eye === "R" && c.field === "L"; }, col: "L" },
    { d: mirror(PATHS.nasalL), f: function (c) { return c.eye === "R" && c.field === "R"; }, col: "R" },
    { d: PATHS.tractL, f: function (c) { return c.field === "R"; }, col: "R" },
    { d: mirror(PATHS.tractL), f: function (c) { return c.field === "L"; }, col: "L" },
    { d: PATHS.meyerL, f: function (c) { return c.field === "R" && c.ud === "U"; }, col: "R" },
    { d: PATHS.parL, f: function (c) { return c.field === "R" && c.ud === "D"; }, col: "R" },
    { d: mirror(PATHS.meyerL), f: function (c) { return c.field === "L" && c.ud === "U"; }, col: "L" },
    { d: mirror(PATHS.parL), f: function (c) { return c.field === "L" && c.ud === "D"; }, col: "L" },
  ];
  /* lesion dots: site + side → position */
  var DOTS = [
    { site: "nerve", side: "L", x: 210, y: 146 }, { site: "nerve", side: "R", x: 430, y: 146 },
    { site: "chiasm", side: null, x: 320, y: 211 },
    { site: "chiasmL", side: "L", x: 288, y: 194 }, { site: "chiasmL", side: "R", x: 352, y: 194 },
    { site: "tract", side: "L", x: 268, y: 258 }, { site: "tract", side: "R", x: 372, y: 258 },
    { site: "meyer", side: "L", x: 116, y: 388 }, { site: "meyer", side: "R", x: 524, y: 388 },
    { site: "parietal", side: "L", x: 236, y: 396 }, { site: "parietal", side: "R", x: 404, y: 396 },
    { site: "cortex", side: "L", x: 282, y: 488 }, { site: "cortex", side: "R", x: 358, y: 488 },
  ];

  function mk(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    (parent || svg).appendChild(e);
    return e;
  }
  function text(x, y, s, cls, anchor, parent) {
    var t = mk("text", { x: x, y: y, class: cls || "vf-lbl", "text-anchor": anchor || "middle" }, parent);
    t.textContent = s;
    return t;
  }

  var state = { mode: "lab", site: null, side: "R" };
  var quiz = { site: null, side: null, answered: false, streak: 0 };

  function cutSet(site, side) {
    var out = {};
    if (!site) return out;
    CH.forEach(function (c, i) { if (SITES[site].cut(c, side)) out[i] = true; });
    return out;
  }

  /* ---- pathway diagram ---- */
  function drawPath(site, side, showLesion) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var cut = cutSet(site, side);
    // eyes
    [[210, "L"], [430, "R"]].forEach(function (e) {
      var g = mk("g", { class: "vf-eye" });
      mk("circle", { cx: e[0], cy: 70, r: 36 }, g);
      mk("path", { d: "M" + (e[0] - 30) + " 92 A36 36 0 0 0 " + (e[0] + 30) + " 92", class: "vf-retina" }, g);
      mk("circle", { cx: e[0], cy: 40, r: 10, class: "vf-lens" }, g);
      text(e[0], 20, pick(e[1] === "L" ? TXT.leftEye : TXT.rightEye), "vf-lbl vf-lbl--b", "middle");
    });
    // LGN and V1 shapes
    mk("ellipse", { cx: 232, cy: 308, rx: 14, ry: 9, class: "vf-nuc" });
    mk("ellipse", { cx: mx(232), cy: 308, rx: 14, ry: 9, class: "vf-nuc" });
    text(206, 304, pick(TXT.lgn), "vf-lbl", "end"); text(mx(206), 304, pick(TXT.lgn), "vf-lbl", "start");
    mk("path", { d: "M244 474 Q286 506 314 494", class: "vf-v1" });
    mk("path", { d: "M396 474 Q354 506 326 494", class: "vf-v1" });
    text(320, 514, pick(TXT.v1), "vf-lbl", "middle");
    text(320, 246, pick(TXT.chiasm), "vf-lbl vf-lbl--s", "middle");
    // strands
    STRANDS.forEach(function (st) {
      var lost = true, any = false;
      CH.forEach(function (c, i) { if (st.f(c)) { any = true; if (!cut[i]) lost = false; } });
      mk("path", { d: st.d, class: "vf-fib vf-fib--" + st.col + (any && lost ? " is-cut" : "") });
    });
    // lesion dots
    DOTS.forEach(function (dt) {
      var on = showLesion && dt.site === site && (dt.side === side || !SITES[site].sided);
      var g = mk("g", { class: "vf-dot" + (on ? " is-on" : ""), tabindex: 0, role: "button",
        "aria-label": pick(NAMES[dt.site]) + (dt.side ? " (" + pick(SIDE[dt.side]) + ")" : ""),
        "data-site": dt.site, "data-side": dt.side || "" });
      mk("circle", { cx: dt.x, cy: dt.y, r: 15, class: "vf-hit" }, g);
      mk("circle", { cx: dt.x, cy: dt.y, r: on ? 9 : 6, class: "vf-mark" }, g);
      if (on) mk("path", { d: "M" + (dt.x - 7) + " " + (dt.y - 7) + "L" + (dt.x + 7) + " " + (dt.y + 7) + "M" + (dt.x + 7) + " " + (dt.y - 7) + "L" + (dt.x - 7) + " " + (dt.y + 7), class: "vf-x" }, g);
    });
  }

  /* ---- field maps ---- */
  var fsvg = $("vf-fields");
  function drawFields(site, side) {
    while (fsvg.firstChild) fsvg.removeChild(fsvg.firstChild);
    var cut = cutSet(site, side), spare = site && SITES[site].spare;
    [["L", 130], ["R", 390]].forEach(function (e) {
      var cx = e[1], cy = 120, r = 88;
      var g = mk("g", {}, fsvg);
      mk("circle", { cx: cx, cy: cy, r: r, class: "vf-fieldbg" }, g);
      var quads = { "L-U": [180, 270], "R-U": [270, 360], "R-D": [0, 90], "L-D": [90, 180] };
      CH.forEach(function (c, i) {
        if (c.eye !== e[0] || !cut[i]) return;
        var a = quads[c.field + "-" + c.ud], a0 = a[0] * Math.PI / 180, a1 = a[1] * Math.PI / 180;
        mk("path", { d: "M" + cx + " " + cy + " L" + (cx + r * Math.cos(a0)) + " " + (cy + r * Math.sin(a0)) +
          " A" + r + " " + r + " 0 0 1 " + (cx + r * Math.cos(a1)) + " " + (cy + r * Math.sin(a1)) + " Z", class: "vf-lost" }, g);
      });
      if (spare && Object.keys(cut).length) mk("circle", { cx: cx, cy: cy, r: 16, class: "vf-fieldbg vf-spare" }, g);
      mk("line", { x1: cx - r, y1: cy, x2: cx + r, y2: cy, class: "vf-axis" }, g);
      mk("line", { x1: cx, y1: cy - r, x2: cx, y2: cy + r, class: "vf-axis" }, g);
      mk("circle", { cx: cx, cy: cy, r: r, class: "vf-ring" }, g);
      mk("circle", { cx: cx, cy: cy, r: 2.5, class: "vf-fix" }, g);
      text(cx, 232, pick(e[0] === "L" ? TXT.leftEye : TXT.rightEye), "vf-lbl vf-lbl--b", "middle", g);
    });
  }

  /* ---- panel text ---- */
  function describe(site, side) {
    var k = site || "none", r = RESULT[k];
    $("vf-name").textContent = fill(pick(r.name), side);
    $("vf-why").textContent = fill(pick(r.why), side);
    $("vf-where").textContent = site ? pick(NAMES[site]) + (SITES[site].sided ? " · " + pick(SIDE[side]) : "") : "";
  }

  function renderLab() {
    drawPath(state.site, state.side, true);
    drawFields(state.site, state.side);
    describe(state.site, state.side);
    document.querySelectorAll(".vf-site").forEach(function (b) { b.classList.toggle("is-active", b.dataset.site === (state.site || "none")); });
    document.querySelectorAll(".vf-side").forEach(function (b) {
      b.classList.toggle("is-active", b.dataset.side === state.side);
      b.disabled = !!(state.site && !SITES[state.site].sided);
    });
  }

  /* ---- quiz ---- */
  function newCase() {
    var site = quiz.site, side = quiz.side;
    while (site === quiz.site && side === quiz.side) {
      site = ORDER[Math.floor(Math.random() * ORDER.length)];
      side = SITES[site].sided ? (Math.random() < .5 ? "L" : "R") : null;
    }
    quiz.site = site; quiz.side = side; quiz.answered = false;
    renderQuiz(null);
  }
  function renderQuiz(answer) {
    drawPath(quiz.answered ? quiz.site : null, quiz.side, quiz.answered);
    drawFields(quiz.site, quiz.side);
    var box = $("vf-quiz");
    if (!quiz.answered) {
      box.innerHTML = '<p class="vf-q">' + pick(TXT.q) + '</p><p class="vf-streak">' + pick(TXT.streak) + ": " + quiz.streak + "</p>";
      $("vf-name").textContent = "?"; $("vf-why").textContent = ""; $("vf-where").textContent = "";
    } else {
      var ok = answer.ok;
      box.innerHTML = '<p class="vf-verdict ' + (ok ? "is-ok" : "is-bad") + '">' + pick(ok ? TXT.right : TXT.wrong) + " " +
        (ok ? "" : pick(TXT.itWas) + " " + pick(NAMES[quiz.site]) + (quiz.side ? " (" + pick(SIDE[quiz.side]) + ")" : "")) +
        '</p><button type="button" class="hh-btn" id="vf-next">' + pick(TXT.next) + '</button><p class="vf-streak">' + pick(TXT.streak) + ": " + quiz.streak + "</p>";
      describe(quiz.site, quiz.side);
      $("vf-next").addEventListener("click", newCase);
    }
  }
  function answerQuiz(site, side) {
    if (quiz.answered) return;
    /* the same field loss counts as right: an optic tract and a cortex lesion differ only by the spared centre */
    var a = JSON.stringify(cutSet(site, side || null)), b = JSON.stringify(cutSet(quiz.site, quiz.side));
    var ok = a === b && !!SITES[site].spare === !!SITES[quiz.site].spare;
    quiz.answered = true;
    quiz.lastOk = ok;
    quiz.streak = ok ? quiz.streak + 1 : 0;
    renderQuiz({ ok: ok });
  }

  /* ---- events ---- */
  svg.addEventListener("click", function (ev) {
    var g = ev.target.closest && ev.target.closest(".vf-dot");
    if (!g) return;
    var site = g.getAttribute("data-site"), side = g.getAttribute("data-side") || null;
    if (state.mode === "quiz") { answerQuiz(site, side); return; }
    state.site = site; if (side) state.side = side;
    renderLab();
  });
  svg.addEventListener("keydown", function (ev) {
    if ((ev.key === "Enter" || ev.key === " ") && ev.target.closest && ev.target.closest(".vf-dot")) { ev.preventDefault(); ev.target.closest(".vf-dot").dispatchEvent(new MouseEvent("click", { bubbles: true })); }
  });
  document.querySelectorAll(".vf-site").forEach(function (b) {
    b.addEventListener("click", function () {
      if (state.mode === "quiz") { if (b.dataset.site !== "none") answerQuiz(b.dataset.site, SITES[b.dataset.site].sided ? state.side : null); return; }
      state.site = b.dataset.site === "none" ? null : b.dataset.site; renderLab();
    });
  });
  document.querySelectorAll(".vf-side").forEach(function (b) {
    b.addEventListener("click", function () { state.side = b.dataset.side; if (state.mode === "lab") renderLab(); else document.querySelectorAll(".vf-side").forEach(function (x) { x.classList.toggle("is-active", x === b); }); });
  });
  document.querySelectorAll(".vf-mode").forEach(function (b) {
    b.addEventListener("click", function () {
      state.mode = b.dataset.mode;
      document.querySelectorAll(".vf-mode").forEach(function (x) { x.classList.toggle("is-active", x === b); x.setAttribute("aria-pressed", x === b); });
      document.body.classList.toggle("vf-quizzing", state.mode === "quiz");
      $("vf-quiz").hidden = state.mode !== "quiz";
      if (state.mode === "quiz") { quiz.streak = 0; newCase(); } else renderLab();
    });
  });
  new MutationObserver(function () { if (state.mode === "quiz") renderQuiz({ ok: quiz.lastOk }); else renderLab(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "data-theme"] });

  renderLab();
})();
