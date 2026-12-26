/* Blood supply and stroke syndromes: territories, vessel map, brainstem sections, quizzes. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var NS = "http://www.w3.org/2000/svg";
  var A = window.BS_ART, LV = {};
  (window.BSS_LEVELS || []).forEach(function (l) { LV[l.id] = l; });
  var lang = function () { return document.documentElement.getAttribute("lang") === "az" ? "az" : "en"; };
  var pick = function (o) { return o ? (o[lang()] || o.en) : ""; };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function mk(tag, a, parent) { var e = document.createElementNS(NS, tag); for (var k in a) if (a[k] !== "" && a[k] != null) e.setAttribute(k, a[k]); parent.appendChild(e); return e; }
  function txt(parent, x, y, s, cls, anchor) { var t = mk("text", { x: x, y: y, class: cls || "bv-t", "text-anchor": anchor || "middle" }, parent); t.textContent = s; return t; }
  function smooth(pts) {
    var n = pts.length, d = "M" + pts[0][0] + "," + pts[0][1];
    for (var i = 0; i < n; i++) {
      var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      d += " C" + (p1[0] + (p2[0] - p0[0]) / 6).toFixed(1) + "," + (p1[1] + (p2[1] - p0[1]) / 6).toFixed(1) + " " + (p2[0] - (p3[0] - p1[0]) / 6).toFixed(1) + "," + (p2[1] - (p3[1] - p1[1]) / 6).toFixed(1) + " " + p2[0] + "," + p2[1];
    }
    return d + " Z";
  }
  function poly(pts) { return "M" + pts.map(function (p) { return p[0] + "," + p[1]; }).join(" L") + " Z"; }
  function line(pts) { return "M" + pts.map(function (p) { return p[0] + "," + p[1]; }).join(" L"); }
  var COL = { aca: "#3d7fd6", mca: "#e0603a", pca: "#2f9e57", lsa: "#c0398a", ach: "#8a5cc7", thal: "#e0a21c", ws: "#1d2a3a" };
  var T = {
    overview: { en: "Overview: all territories", az: "Ümumi baxış: bütün sahələr" },
    lat: { en: "Lateral surface", az: "Lateral səth" }, med: { en: "Medial surface", az: "Medial səth" },
    ax: { en: "Horizontal slice (basal ganglia)", az: "Üfüqi kəsik (bazal qanqliyalar)" },
    base: { en: "Arteries at the base of the brain (seen from below)", az: "Beyin əsasındakı arteriyalar (aşağıdan görünüş)" },
    sec: { en: "Brainstem cross-section", az: "Beyin gövdəsinin kəsiyi" },
    front: { en: "front", az: "ön" },
    radio: { en: "In every picture the patient's left is on your right, as on a scan.", az: "Bütün şəkillərdə, skanda olduğu kimi, pasiyentin solu sizin sağınızdadır." },
    pl: { en: "patient's left", az: "pasiyentin solu" }, pr: { en: "patient's right", az: "pasiyentin sağı" },
    dorsal: { en: "dorsal (back)", az: "dorsal (arxa)" },
    R: { en: "R", az: "Sağ" }, L: { en: "L", az: "Sol" },
    terr: { en: "Territory", az: "Sahə" }, find: { en: "What you find", az: "Nə tapırsan" }, more: { en: "Full page on this syndrome →", az: "Bu sindrom haqqında ayrıca səhifə →" },
    secl: { en: "See it in the section atlas →", az: "Kəsiklər atlasında gör →" },
    q: { en: "Which artery is blocked?", az: "Hansı arteriya tıxanıb?" }, ok: { en: "Correct.", az: "Düzdür." }, bad: { en: "Not quite. It is", az: "Tam yox. Cavab:" },
    next: { en: "Next case →", az: "Növbəti hal →" }, score: { en: "Score", az: "Hesab" }, streak: { en: "streak", az: "ardıcıl" },
    hidden: { en: "The pictures appear after you choose.", az: "Şəkillər seçimdən sonra görünəcək." },
    grpAnt: { en: "Carotid (anterior) circulation", az: "Karotid (ön) dövran" }, grpDeep: { en: "Deep branches", az: "Dərin şaxələr" },
    grpPost: { en: "Posterior circulation", az: "Arxa dövran" }, grpBs: { en: "Brainstem and cerebellum", az: "Beyin gövdəsi və beyincik" },
    side: { en: "Blocked on the", az: "Tıxanma tərəfi:" }, sideL: { en: "left", az: "sol" }, sideR: { en: "right", az: "sağ" }, sideB: { en: "both sides", az: "hər iki tərəf" },
    keyAca: { en: "ACA", az: "ACA" }, keyMca: { en: "MCA", az: "MCA" }, keyPca: { en: "PCA", az: "PCA" },
    keyLsa: { en: "Lenticulostriate", az: "Lentikulostriar" }, keyAch: { en: "Anterior choroidal", az: "Ön damar kələfi" }, keyThal: { en: "Thalamic", az: "Talamik" }, keyWs: { en: "Watershed", az: "Sərhəd zona" }
  };
  var VNAME = { ica: "ICA", oph: { en: "ophthalmic", az: "oftalmik" }, aca1: "ACA", aca2: "ACA", acoa: "ACoA", mca: "MCA", lsa: { en: "lenticulostriate", az: "lentikulostriar" }, ach: { en: "ant. choroidal", az: "ön damar kələfi" }, pcoa: "PCoA", pca1: "PCA", pca2: "PCA", thal: { en: "thalamic", az: "talamik" }, sca: "SCA", ba: { en: "basilar", az: "bazilyar" }, aica: "AICA", va: { en: "vertebral", az: "vertebral" }, pica: "PICA", asa: { en: "ant. spinal", az: "ön onurğa" } };

  /* ---------- geometry ---------- */
  var OUT = [[32,118],[42,78],[82,44],[142,26],[204,28],[254,48],[288,84],[302,124],[290,158],[256,170],[214,180],[166,192],[118,190],[88,174],[78,154],[66,150],[42,142]];
  var LAT = {
    aca: [[10,100],[30,56],[78,16],[150,-6],[214,-4],[274,24],[284,54],[250,54],[206,42],[150,42],[98,58],[64,86],[44,116],[10,130]],
    pca: [[340,30],[280,58],[264,98],[252,140],[230,170],[180,186],[150,198],[150,250],[340,250]],
    ws: [[[44,116],[64,86],[98,58],[150,42],[206,42],[250,54],[280,56]], [[280,58],[264,98],[252,140],[230,170],[180,186]]]
  };
  var MED = {
    aca: [[0,-10],[266,-10],[250,70],[236,112],[200,112],[150,110],[120,130],[100,168],[70,210],[0,210]],
    pca: [[266,-10],[340,-10],[340,250],[100,250],[112,200],[150,170],[200,140],[236,112],[250,70]],
    ws: [[[250,70],[236,112]]]
  };

  function brainSide(view, active, over) {
    var svg = mk("svg", { viewBox: "0 0 320 230", class: "bv-svg", role: "img" }, document.createDocumentFragment());
    mk("rect", { x: 0, y: 0, width: 320, height: 230, rx: 12, class: "bv-plate" }, svg);
    var id = "c" + view + (Math.random() * 1e6 | 0);
    mk("path", { d: smooth(OUT) }, mk("clipPath", { id: id }, svg));
    mk("ellipse", { cx: 246, cy: 198, rx: 46, ry: 24, class: "bv-cb" }, svg);
    mk("path", { d: "M196,176 C200,200 204,218 206,232 L224,232 C222,214 222,194 224,176 Z", class: "bv-stem" }, svg);
    mk("path", { d: smooth(OUT), class: "bv-brain" }, svg);
    var g = mk("g", { "clip-path": "url(#" + id + ")" }, svg);
    var G = view === "lat" ? LAT : MED;
    function fill(key, d) {
      var on = over || active.indexOf(key) >= 0;
      mk("path", { d: d, class: "bv-terr" + (on ? " is-on" : ""), style: on ? "fill:" + COL[key] : "" }, g);
    }
    if (view === "lat") fill("mca", "M0,0 H320 V230 H0 Z");
    fill("aca", poly(G.aca));
    fill("pca", poly(G.pca));
    if (view === "med") {
      mk("path", { d: "M100,112 C110,80 200,74 236,100 C244,110 232,120 220,112 C200,96 130,96 116,120 Z", class: "bv-cc" }, g);
      var tOn = over || active.indexOf("thal") >= 0 || active.indexOf("pca") >= 0;
      mk("ellipse", { cx: 176, cy: 126, rx: 24, ry: 13, class: "bv-terr bv-deep" + (tOn ? " is-on" : ""), style: tOn ? "fill:" + COL[active.indexOf("pca") >= 0 && !over ? "pca" : "thal"] : "" }, g);
      mk("path", { d: "M262,48 L236,116 M236,116 L298,128", class: "bv-sulcus" }, g);
    } else {
      mk("path", { d: "M82,150 C120,134 160,120 205,98", class: "bv-sulcus" }, g);
      mk("path", { d: "M172,28 C166,56 158,84 150,110", class: "bv-sulcus" }, g);
    }
    if (over || active.indexOf("ws") >= 0) G.ws.forEach(function (l) { mk("path", { d: line(l), class: "bv-ws" + (active.indexOf("ws") >= 0 ? " is-on" : "") }, g); });
    mk("path", { d: smooth(OUT), class: "bv-edge" }, svg);
    txt(svg, 14, 20, "← " + pick(T.front), "bv-small", "start");
    return svg;
  }

  function axial(active, side, over) {
    var svg = mk("svg", { viewBox: "0 0 320 260", class: "bv-svg", role: "img" }, document.createDocumentFragment());
    mk("rect", { x: 0, y: 0, width: 320, height: 260, rx: 12, class: "bv-plate" }, svg);
    var id = "ax" + (Math.random() * 1e6 | 0);
    mk("ellipse", { cx: 160, cy: 130, rx: 116, ry: 120 }, mk("clipPath", { id: id }, svg));
    mk("ellipse", { cx: 160, cy: 130, rx: 116, ry: 120, class: "bv-brain" }, svg);
    var g = mk("g", { "clip-path": "url(#" + id + ")" }, svg);
    [-1, 1].forEach(function (s) {
      var sd = s < 0 ? "R" : "L";
      var on = function (k) { return over || (active.indexOf(k) >= 0 && (side === "B" || side === sd)); };
      var X = function (dx) { return 160 + s * dx; };
      function fill(key, d) { var o = on(key); mk("path", { d: d, class: "bv-terr" + (o ? " is-on" : ""), style: o ? "fill:" + COL[key] : "" }, g); }
      fill("mca", poly([[160, 0], [X(140), 0], [X(140), 260], [160, 260]]));
      fill("aca", poly([[160, 6], [X(64), 12], [X(48), 58], [X(24), 86], [160, 86]]));
      fill("pca", poly([[160, 254], [X(78), 240], [X(58), 200], [X(30), 174], [160, 174]]));
      if (on("ws")) {
        mk("path", { d: line([[X(64), 12], [X(48), 58], [X(24), 86]]), class: "bv-ws is-on" }, g);
        mk("path", { d: line([[X(78), 240], [X(58), 200], [X(30), 174]]), class: "bv-ws is-on" }, g);
      }
      // ventricles
      mk("path", { d: "M" + X(4) + ",70 C" + X(16) + ",74 " + X(18) + ",100 " + X(10) + ",118 L" + X(4) + ",118 Z", class: "bv-vent" }, g);
      mk("path", { d: "M" + X(10) + ",176 C" + X(26) + ",182 " + X(34) + ",200 " + X(30) + ",214 C" + X(22) + ",204 " + X(14) + ",190 " + X(6) + ",180 Z", class: "bv-vent" }, g);
      // deep grey
      var lsa = on("lsa"), ach = on("ach"), th = on("thal") || on("pca");
      mk("ellipse", { cx: X(22), cy: 98, rx: 10, ry: 15, class: "bv-deepg" + (lsa ? " is-on" : ""), style: lsa ? "fill:" + COL.lsa : "" }, g);
      mk("ellipse", { cx: X(60), cy: 132, rx: 13, ry: 30, class: "bv-deepg" + (lsa ? " is-on" : ""), style: lsa ? "fill:" + COL.lsa : "" }, g);
      mk("ellipse", { cx: X(45), cy: 134, rx: 7, ry: 19, class: "bv-deepg" + (lsa ? " is-on" : ""), style: lsa ? "fill:" + COL.lsa : "" }, g);
      mk("ellipse", { cx: X(23), cy: 154, rx: 16, ry: 20, class: "bv-deepg" + (th ? " is-on" : ""), style: th ? "fill:" + COL[on("pca") && !on("thal") && !over ? "pca" : "thal"] : "" }, g);
      mk("path", { d: "M" + X(32) + ",88 L" + X(36) + ",124", class: "bv-ic" + (lsa ? " is-on" : ""), style: lsa ? "stroke:" + COL.lsa : "" }, g);
      mk("path", { d: "M" + X(36) + ",124 L" + X(44) + ",150", class: "bv-ic" + (lsa ? " is-on" : ""), style: lsa ? "stroke:" + COL.lsa : "" }, g);
      mk("path", { d: "M" + X(44) + ",150 L" + X(52) + ",172", class: "bv-ic" + (ach || lsa ? " is-on" : ""), style: ach ? "stroke:" + COL.ach : lsa ? "stroke:" + COL.lsa : "" }, g);
    });
    mk("path", { d: "M160,8 L160,252", class: "bv-mid" }, g);
    mk("ellipse", { cx: 160, cy: 130, rx: 116, ry: 120, class: "bv-edge" }, svg);
    txt(svg, 12, 18, "↑ " + pick(T.front), "bv-small", "start");
    txt(svg, 16, 252, pick(T.R), "bv-side", "start"); txt(svg, 304, 252, pick(T.L), "bv-side", "end");
    return svg;
  }

  /* vessels: s = -1 patient's right (viewer's left), +1 patient's left */
  function V(s) {
    var X = function (dx) { return 160 + s * dx; };
    return {
      oph: "M" + X(42) + ",94 L" + X(60) + ",56",
      aca1: "M" + X(42) + ",100 Q" + X(30) + ",80 " + X(8) + ",70",
      aca2: "M" + X(8) + ",70 L" + X(10) + ",8",
      mca: "M" + X(42) + ",100 C" + X(80) + ",96 " + X(112) + ",88 " + X(142) + ",68",
      lsa: "M" + X(58) + ",98 L" + X(55) + ",78 M" + X(70) + ",96 L" + X(70) + ",75 M" + X(82) + ",94 L" + X(85) + ",73",
      ach: "M" + X(44) + ",106 Q" + X(64) + ",120 " + X(72) + ",142",
      pcoa: "M" + X(42) + ",104 L" + X(36) + ",150",
      pca1: "M160,152 L" + X(36) + ",150",
      pca2: "M" + X(36) + ",150 C" + X(70) + ",160 " + X(100) + ",190 " + X(112) + ",234",
      thal: "M" + X(14) + ",152 L" + X(11) + ",128 M" + X(25) + ",151 L" + X(25) + ",130",
      sca: "M160,162 C" + X(30) + ",166 " + X(60) + ",170 " + X(86) + ",184",
      aica: "M160,212 C" + X(30) + ",214 " + X(54) + ",220 " + X(78) + ",234",
      va: "M" + X(5) + ",236 C" + X(20) + ",250 " + X(30) + ",270 " + X(34) + ",300",
      pica: "M" + X(25) + ",262 C" + X(50) + ",262 " + X(70) + ",270 " + X(78) + ",292",
      asa: "M" + X(16) + ",250 L160,260"
    };
  }
  function base(art, over) {
    var svg = mk("svg", { viewBox: "0 0 320 300", class: "bv-svg", role: "img" }, document.createDocumentFragment());
    mk("rect", { x: 0, y: 0, width: 320, height: 300, rx: 12, class: "bv-plate" }, svg);
    mk("ellipse", { cx: 160, cy: 194, rx: 44, ry: 34, class: "bv-pons" }, svg);
    mk("path", { d: "M130,226 L190,226 L178,300 L142,300 Z", class: "bv-pons" }, svg);
    mk("path", { d: "M140,78 L180,94 M180,78 L140,94", class: "bv-chiasm" }, svg);
    var hl = art ? art.v : [], side = art ? art.side : null;
    var labels = [];
    [-1, 1].forEach(function (s) {
      var sd = s < 0 ? "R" : "L", P = V(s);
      Object.keys(P).forEach(function (k) {
        var on = hl.indexOf(k) >= 0 && (side === "B" || side === sd);
        var col = over ? ({ aca1: COL.aca, aca2: COL.aca, mca: COL.mca, lsa: COL.lsa, ach: COL.ach, pca1: COL.pca, pca2: COL.pca, thal: COL.thal }[k] || "") : "";
        mk("path", { d: P[k], class: "bv-v" + (k === "lsa" || k === "thal" || k === "oph" || k === "ach" ? " bv-v--thin" : "") + (on ? " is-on" : ""), style: col ? "stroke:" + col : "" }, svg);
        if (on && labels.indexOf(k) < 0) labels.push(k);
      });
      mk("circle", { cx: 160 + s * 42, cy: 100, r: 7, class: "bv-ica" + (hl.indexOf("ica") >= 0 && (side === "B" || side === sd) ? " is-on" : "") }, svg);
    });
    mk("path", { d: "M152,70 L168,70", class: "bv-v" }, svg);
    mk("path", { d: "M160,152 L160,236", class: "bv-v bv-v--ba" + (hl.indexOf("ba") >= 0 ? " is-on" : "") }, svg);
    mk("path", { d: "M160,260 L160,300", class: "bv-v bv-v--thin" + (hl.indexOf("asa") >= 0 ? " is-on" : "") }, svg);
    // labels for highlighted vessels on the blocked side
    var s = side === "R" ? -1 : 1, LP = { ica: [56, 112], oph: [66, 52], aca1: [22, 86], aca2: [26, 26], mca: [118, 80], lsa: [74, 66], ach: [82, 146], pca1: [40, 140], pca2: [104, 208], thal: [32, 120], sca: [90, 176], aica: [86, 228], va: [40, 298], pica: [96, 260], pcoa: [52, 128], asa: [0, 272], ba: [0, 170] };
    if (hl.indexOf("ica") >= 0 && labels.indexOf("ica") < 0) labels.push("ica");
    labels.forEach(function (k) {
      var p = LP[k]; if (!p) return;
      var x = k === "ba" || k === "asa" ? 160 + (k === "ba" ? 52 : 26) : 160 + s * p[0];
      var nm = typeof VNAME[k] === "string" ? VNAME[k] : pick(VNAME[k]), wd = nm.length * 6.6, an = k === "ba" || k === "asa" ? "start" : (s > 0 ? "start" : "end");
      if (an === "start" && x + wd > 314) { an = "end"; x = 314; } if (an === "end" && x - wd < 6) { an = "start"; x = 6; }
      txt(svg, x, p[1], nm, "bv-vlab", an);
    });
    if (over) {
      [["ACA", COL.aca, 20, 16], ["MCA", COL.mca, 20, 34], ["PCA", COL.pca, 20, 52]].forEach(function (k) { mk("rect", { x: k[2], y: k[3] - 9, width: 12, height: 10, rx: 2, fill: k[1] }, svg); txt(svg, k[2] + 18, k[3], k[0], "bv-small", "start"); });
    }
    txt(svg, 14, 292, pick(T.R), "bv-side", "start"); txt(svg, 306, 292, pick(T.L), "bv-side", "end");
    return svg;
  }

  function section(art) {
    var lv = LV[art.bs.lv], MX = 380, W = 760, H = 470;
    var svg = mk("svg", { viewBox: "120 20 520 440", class: "bv-svg bv-svg--sec", role: "img" }, document.createDocumentFragment());
    mk("rect", { x: 0, y: 0, width: W, height: H, class: "bv-plate" }, svg);
    function pathD(cmds, sign) { var out = [], i = 0; while (i < cmds.length) { var c = cmds[i]; if (typeof c === "string") { out.push(c); i++; continue; } out.push((MX + sign * cmds[i]).toFixed(1) + " " + cmds[i + 1]); i += 2; } return out.join(" "); }
    mk("path", { d: pathD(lv.o, 1) + " L" + MX + " " + lv.o[2] + " Z", class: "bs-tissue" }, svg);
    mk("path", { d: pathD(lv.o, -1) + " L" + MX + " " + lv.o[2] + " Z", class: "bs-tissue" }, svg);
    mk("path", { d: pathD(lv.o, 1), class: "bs-edge" }, svg); mk("path", { d: pathD(lv.o, -1), class: "bs-edge" }, svg);
    lv.s.forEach(function (sh) {
      var single = sh.m || (sh.e && sh.e[0] === 0);
      (single ? [1] : [1, -1]).forEach(function (sg) {
        var sd = sg === -1 ? "R" : "L";
        var hit = art.bs.hit.indexOf(sh.id) >= 0 && (single || art.side === "B" || art.side === sd);
        var cls = "bs-s bs-" + sh.k + (hit ? " is-hit" : "");
        if (sh.e) { var e = sh.e; mk("ellipse", { cx: MX + sg * e[0], cy: e[1], rx: e[2], ry: e[3], class: cls, transform: e[4] ? "rotate(" + (sg * e[4]) + " " + (MX + sg * e[0]) + " " + e[1] + ")" : "" }, svg); }
        else if (sh.p) mk("path", { d: pathD(sh.p, sg), class: cls }, svg);
        else mk("path", { d: pathD(sh.f, sg), class: "bs-line" + (hit ? " is-hit" : "") }, svg);
      });
    });
    txt(svg, MX, 42, "↑ " + pick(T.dorsal), "bv-ori");
    txt(svg, 132, 448, "← " + pick(T.pr), "bv-ori bv-ori--side", "start"); txt(svg, 628, 448, pick(T.pl) + " →", "bv-ori bv-ori--side", "end");
    return svg;
  }

  /* ---------- panels ---------- */
  function panel(title, svgEl) {
    var d = document.createElement("figure"); d.className = "bv-panel";
    var c = document.createElement("figcaption"); c.textContent = title; d.appendChild(c); d.appendChild(svgEl); return d;
  }
  function drawViews(art) {
    var box = $("bv-views"); box.innerHTML = "";
    var over = !art;
    if (over || art.t) {
      var t = over ? [] : art.t;
      var deep = !over && t.every(function (k) { return k === "lsa" || k === "ach" || k === "thal"; });
      if (!deep) box.appendChild(panel(pick(T.lat), brainSide("lat", t, over)));
      if (!deep || t.indexOf("thal") >= 0) box.appendChild(panel(pick(T.med), brainSide("med", t, over)));
      box.appendChild(panel(pick(T.ax), axial(t, over ? "B" : art.side, over)));
    } else box.appendChild(panel(pick(T.sec) + " · " + pick(LV[art.bs.lv].n), section(art)));
    box.appendChild(panel(pick(T.base), base(art, over)));
    var leg = $("bv-legend");
    leg.innerHTML = [["aca", T.keyAca], ["mca", T.keyMca], ["pca", T.keyPca], ["lsa", T.keyLsa], ["ach", T.keyAch], ["thal", T.keyThal], ["ws", T.keyWs]].map(function (k) { return '<span><i style="background:' + COL[k[0]] + '"></i>' + esc(pick(k[1])) + "</span>"; }).join("") + '<span class="bv-legend__note">' + esc(pick(T.radio)) + "</span>";
  }
  function card(art) {
    if (!art) { $("bv-card").innerHTML = '<p class="bv-intro">' + esc(lang() === "az" ? "Üç böyük arteriya beyin qabığını bölüşür: ACA medial səthi və ayaq sahəsini, MCA lateral səthi, üz və qol sahəsini və dil sahələrini, PCA isə ənsə payını və görmə qabığını qidalandırır. Beyin gövdəsi və beyincik vertebral və bazilyar arteriyalardan qan alır. Sindromu görmək üçün siyahıdan arteriya seç." : "Three big arteries share the cortex: the ACA feeds the medial surface and the leg area, the MCA the lateral surface with the face, arm and language areas, and the PCA the occipital lobe and visual cortex. The brainstem and cerebellum depend on the vertebral and basilar arteries. Pick an artery from the list to see its syndrome.") + "</p>"; return; }
    var h = '<h2 class="bv-name">' + esc(pick(art.n)) + "</h2>";
    h += '<p class="bv-side-l">' + esc(pick(T.side)) + " " + esc(pick(art.side === "L" ? T.sideL : art.side === "R" ? T.sideR : T.sideB)) + "</p>";
    h += '<p class="bv-tell">' + esc(pick(art.tell)) + "</p>";
    h += '<h3 class="bv-h">' + esc(pick(T.terr)) + "</h3><p>" + esc(pick(art.terr)) + "</p>";
    h += '<h3 class="bv-h">' + esc(pick(T.find)) + "</h3><ul>" + pick(art.d).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    var links = [];
    if (art.link) links.push('<a href="' + art.link + '">' + esc(pick(T.more)) + "</a>");
    if (art.bs) links.push('<a href="../brainstem-sections/?level=' + art.bs.lv + (art.side !== "B" ? "&side=" + art.side : "") + "&s=" + art.bs.hit.join(",") + '">' + esc(pick(T.secl)) + "</a>");
    if (links.length) h += '<p class="bv-more">' + links.join(" · ") + "</p>";
    $("bv-card").innerHTML = h;
  }

  /* ---------- state ---------- */
  var st = { i: -1, mode: "explore", q: null, score: 0, tries: 0, streak: 0, order: [] };
  function nav() {
    var groups = [["ant", T.grpAnt], ["deep", T.grpDeep], ["post", T.grpPost], ["bs", T.grpBs]];
    var h = '<button type="button" class="bv-pick' + (st.i < 0 && st.mode === "explore" ? " is-active" : "") + '" data-i="-1">' + esc(pick(T.overview)) + "</button>";
    groups.forEach(function (g) {
      h += '<span class="bv-grp">' + esc(pick(g[1])) + "</span>";
      A.forEach(function (a, i) { if (a.grp === g[0]) h += '<button type="button" class="bv-pick' + (i === st.i && st.mode === "explore" ? " is-active" : "") + '" data-i="' + i + '">' + esc(pick(a.n)) + "</button>"; });
    });
    $("bv-list").innerHTML = h;
    $("bv-list").querySelectorAll(".bv-pick").forEach(function (b) { b.addEventListener("click", function () { setMode("explore"); st.i = +b.dataset.i; render(); try { history.replaceState(null, "", st.i < 0 ? location.pathname : "?a=" + A[st.i].id); } catch (e) {} if (window.innerWidth < 900) $("bv-stage").scrollIntoView({ behavior: "smooth" }); }); });
    var sel = $("bv-sel");
    sel.innerHTML = '<option value="-1">' + esc(pick(T.overview)) + "</option>" + A.map(function (a, i) { return '<option value="' + i + '"' + (i === st.i ? " selected" : "") + ">" + esc(pick(a.n)) + "</option>"; }).join("");
    sel.hidden = st.mode !== "explore";
  }
  function render() {
    nav();
    if (st.mode === "explore") {
      var art = st.i < 0 ? null : A[st.i];
      $("bv-quiz").hidden = true; $("bv-visual").hidden = false; $("bv-card").hidden = false;
      drawViews(art); card(art);
    } else quizUI();
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function newQ() {
    if (!st.order.length) st.order = shuffle(A.map(function (_, i) { return i; }));
    var i = st.order.pop(), g = A[i].grp;
    var same = shuffle(A.map(function (_, k) { return k; }).filter(function (k) { return k !== i && A[k].grp === g; })).slice(0, 2);
    var rest = shuffle(A.map(function (_, k) { return k; }).filter(function (k) { return k !== i && same.indexOf(k) < 0; })).slice(0, 3 - same.length);
    st.q = { i: i, opts: shuffle([i].concat(same, rest)), done: false, pick: null };
  }
  function quizUI() {
    var q = st.q, art = A[q.i], pic = st.mode === "pic";
    var h = '<p class="bv-qp"><b>' + esc(pick(T.q)) + "</b></p>";
    if (!pic) h += '<p class="bv-case">' + esc(pick(art.cs)) + "</p>";
    h += '<div class="bv-opts">' + q.opts.map(function (o) {
      var cls = "hh-btn hh-btn--ghost bv-opt"; if (q.done && o === q.i) cls += " is-right"; else if (q.done && o === q.pick) cls += " is-wrong";
      return '<button type="button" class="' + cls + '" data-o="' + o + '"' + (q.done ? " disabled" : "") + ">" + esc(pick(A[o].n)) + "</button>";
    }).join("") + "</div>";
    if (q.done) {
      h += '<p class="bv-verdict ' + (q.pick === q.i ? "is-ok" : "is-bad") + '">' + (q.pick === q.i ? esc(pick(T.ok)) : esc(pick(T.bad)) + " " + esc(pick(art.n)) + ".") + " " + esc(pick(art.tell)) + "</p>";
      h += '<button type="button" class="hh-btn" id="bv-next">' + esc(pick(T.next)) + "</button>";
    } else if (!pic) h += '<p class="bv-hint">' + esc(pick(T.hidden)) + "</p>";
    h += '<p class="bv-score">' + esc(pick(T.score)) + ": " + st.score + " / " + st.tries + " · " + esc(pick(T.streak)) + " " + st.streak + "</p>";
    var box = $("bv-quiz"); box.innerHTML = h; box.hidden = false;
    var show = pic || q.done;
    $("bv-visual").hidden = !show; if (show) drawViews(art);
    $("bv-card").hidden = !q.done; if (q.done) card(art);
    box.querySelectorAll(".bv-opt").forEach(function (b) { b.addEventListener("click", function () { var o = +b.dataset.o; if (q.done) return; q.done = true; q.pick = o; st.tries++; if (o === q.i) { st.score++; st.streak++; } else st.streak = 0; quizUI(); }); });
    var nx = $("bv-next"); if (nx) nx.addEventListener("click", function () { newQ(); quizUI(); box.scrollIntoView({ block: "nearest", behavior: "smooth" }); });
  }
  function setMode(m) {
    st.mode = m;
    document.querySelectorAll(".bv-mode").forEach(function (b) { b.classList.toggle("is-active", b.dataset.mode === m); b.setAttribute("aria-pressed", b.dataset.mode === m); });
    if (m !== "explore") { st.score = 0; st.tries = 0; st.streak = 0; st.order = []; newQ(); }
  }
  document.querySelectorAll(".bv-mode").forEach(function (b) { b.addEventListener("click", function () { setMode(b.dataset.mode); render(); }); });
  $("bv-sel").addEventListener("change", function () { st.i = +this.value; render(); });
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  (function () { var a = new URLSearchParams(location.search).get("a"); A.forEach(function (x, i) { if (x.id === a) st.i = i; }); })();
  render();
})();
