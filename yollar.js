/**
 * Sinir yolları (Pathway tracer).
 *   Trace   — follow one pathway level by level for a chosen body side and limb.
 *   Lab     — tap spots on the sections to place a lesion; the deficit grid is
 *             worked out from the routes in yollar-data.js.
 *   Predict — a lesion is shown, pick the deficit it causes.
 * Text follows <html lang> (EN/AZ toggle); colours follow the site theme.
 */
(function () {
  "use strict";

  var D = window.YOL;
  var SVGNS = "http://www.w3.org/2000/svg";
  var W = 460;
  var H = 760;
  var CX = 230;
  var QUIZ_LEN = 8;

  var UI = {
    trace: { en: "Trace", az: "İzlə" },
    lab: { en: "Lesion lab", az: "Laboratoriya" },
    quiz: { en: "Predict", az: "Təxmin et" },
    body: { en: "Body side", az: "Bədən tərəfi" },
    limbLabel: { en: "Limb", az: "Ətraf" },
    left: { en: "Left", az: "Sol" },
    right: { en: "Right", az: "Sağ" },
    arm: { en: "Arm", az: "Qol" },
    leg: { en: "Leg", az: "Qıç" },
    prev: { en: "← Back", az: "← Geri" },
    next: { en: "Next →", az: "İrəli →" },
    play: { en: "▶ Play", az: "▶ Oynat" },
    pause: { en: "❚❚ Pause", az: "❚❚ Dayan" },
    step: { en: "Step", az: "Addım" },
    of: { en: "of", az: "/" },
    labIntro: {
      en: "Tap the circles on the sections to place a lesion, or start from a classic one. The table shows what the patient would have.",
      az: "Lezyon yerləşdirmək üçün kəsiklərdəki dairələrə toxun və ya klassik nümunədən başla. Cədvəl xəstədə nə olacağını göstərir.",
    },
    classics: { en: "Classic lesions", az: "Klassik lezyonlar" },
    clear: { en: "Clear lesion", az: "Lezyonu sil" },
    none: { en: "No lesion yet. Tap a circle on the diagram.", az: "Hələ lezyon yoxdur. Sxemdəki dairəyə toxun." },
    yourLesion: { en: "Lesion", az: "Lezyon" },
    strength: { en: "Strength", az: "Güc" },
    touch: { en: "Touch · vibration · position", az: "Toxunma · vibrasiya · vəziyyət" },
    pain: { en: "Pain · temperature", az: "Ağrı · temperatur" },
    ok: { en: "Normal", az: "Normal" },
    umn: { en: "Weak (UMN)", az: "Zəif (YMN)" },
    lmn: { en: "Weak (LMN)", az: "Zəif (AMN)" },
    lost: { en: "Lost", az: "İtib" },
    legend: {
      en: "UMN: upper motor neuron (stiff, brisk reflexes, Babinski). LMN: lower motor neuron (floppy, wasted, no reflexes).",
      az: "YMN: yuxarı motor neyron (spastik, canlı reflekslər, Babinski). AMN: aşağı motor neyron (süst, atrofiya, reflekslər yoxdur).",
    },
    simplified: {
      en: "A teaching model: three pathways and the classic levels. Real lesions are messier and also hit cranial nerves, which the notes mention.",
      az: "Tədris modeli: üç yol və klassik səviyyələr. Real zədələr daha mürəkkəbdir və kəllə sinirlərini də tutur; qeydlərdə bu göstərilib.",
    },
    quizIntro: {
      en: "A lesion appears in red. Work out what the patient will have, then check it against the pathways.",
      az: "Qırmızı ilə lezyon görünür. Xəstədə nə olacağını təxmin et, sonra yollarla yoxla.",
    },
    start: { en: "Start", az: "Başla" },
    patient: { en: "Patient", az: "Xəstə" },
    score: { en: "Score", az: "Xal" },
    lesionAt: { en: "Lesion", az: "Lezyon" },
    which: { en: "What will this patient have?", az: "Bu xəstədə nə olacaq?" },
    right_: { en: "Correct", az: "Düzdür" },
    wrong_: { en: "Not quite", az: "Tam deyil" },
    nextPatient: { en: "Next patient →", az: "Növbəti xəstə →" },
    finish: { en: "See result →", az: "Nəticəyə bax →" },
    done: { en: "Done", az: "Bitdi" },
    again: { en: "Play again", az: "Yenidən oyna" },
    openLab: { en: "Open in the lab", az: "Laboratoriyada aç" },
    noDeficit: { en: "No deficit in these pathways", az: "Bu yollarda defisit yoxdur" },
    weakU: { en: "Weak (UMN)", az: "Zəif (YMN)" },
    weakL: { en: "Weak (LMN)", az: "Zəif (AMN)" },
    touchLost: { en: "Touch and position lost", az: "Toxunma və vəziyyət hissi itib" },
    painLost: { en: "Pain and temperature lost", az: "Ağrı və temperatur itib" },
    sideTag: { en: "Seen from above, back of the body up: left is left.", az: "Yuxarıdan baxış, bədənin arxası yuxarıda: sol soldadır." },
    added: { en: "Added", az: "Əlavə olundu" },
    removed: { en: "Removed", az: "Çıxarıldı" },
    readMore: { en: "Full explainer: why, exam tip, related syndromes →", az: "Ətraflı izah: niyə, imtahan üçün, əlaqəli sindromlar →" },
    levelArm: { en: "C6", az: "C6" },
    levelLeg: { en: "L4", az: "L4" },
  };

  function lang() {
    return document.documentElement.lang === "az" ? "az" : "en";
  }
  function t(key) {
    return (UI[key] && UI[key][lang()]) || "";
  }
  function loc(o) {
    return o ? o[lang()] || o.en : "";
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function cap(s) {
    return s ? s.charAt(0).toLocaleUpperCase(lang() === "az" ? "az" : "en") + s.slice(1) : s;
  }

  var LEVEL = {};
  D.LEVELS.forEach(function (l) {
    LEVEL[l.id] = l;
  });

  function opp(s) {
    return s === "L" ? "R" : "L";
  }
  function sideWord(s) {
    return s === "L" ? (lang() === "az" ? "sol" : "left") : lang() === "az" ? "sağ" : "right";
  }
  function key(lv, s, z) {
    return lv + "|" + s + "|" + z;
  }

  function pos(lv, s, z, nudge) {
    var zone = D.ZONES[lv][z];
    var sign = s === "L" ? 1 : s === "R" ? -1 : 0; // patient's left on the viewer's right, like a scan
    return { x: CX + sign * (zone.dx + (nudge || 0)), y: LEVEL[lv].y + zone.dy };
  }

  /* ---------- Routes ---------- */

  function pathNodes(pw, B, limb) {
    var O = opp(B);
    var n = [];
    function add(lv, s, z, step) {
      n.push({ lv: lv, s: s, z: z, step: step });
    }
    var entry = limb === "arm" ? "cerv" : "lumb";
    if (pw === "cst") {
      add("cortex", O, limb === "arm" ? "m_arm" : "m_leg", "cst_cortex");
      add("thal", O, "ic", "cst_ic");
      add("mid", O, "ped", "cst_ped");
      add("pons", O, "bas", "cst_bas");
      add("medU", O, "pyr", "cst_pyr");
      add("medC", "M", "pdec", "cst_dec");
      add("cerv", B, "lat", "cst_lat");
      if (limb === "leg") add("lumb", B, "lat", "cst_lat2");
      add(entry, B, "ah", "cst_ah");
    } else if (pw === "dcml") {
      add(entry, B, "dc", "dc_entry");
      if (limb === "leg") add("cerv", B, "dc", "dc_pass");
      add("medC", B, "nuc", "dc_nuc");
      add("medC", "M", "arc", "dc_arc");
      add("medU", O, "ml", "dc_ml");
      add("pons", O, "teg", "dc_pons");
      add("mid", O, "teg", "dc_mid");
      add("thal", O, "vpl", "sens_vpl");
      add("cortex", O, limb === "arm" ? "s_arm" : "s_leg", "sens_cortex");
    } else {
      add(entry, B, "dh", "st_dh");
      add(entry, "M", "awc", "st_awc");
      add(entry, O, "al", "st_al");
      if (limb === "leg") add("cerv", O, "al", "st_pass");
      add("medC", O, "lat", "st_medC");
      add("medU", O, "lat", "st_medU");
      add("pons", O, "teg", "st_pons");
      add("mid", O, "teg", "st_mid");
      add("thal", O, "vpl", "sens_vpl");
      add("cortex", O, limb === "arm" ? "s_arm" : "s_leg", "sens_cortex");
    }
    return n;
  }

  // DCML and STT share the tegmentum and VPL zones; draw them side by side.
  function nudgeFor(pw, node) {
    if (node.z === "teg" || node.z === "vpl") return pw === "dcml" ? -8 : 8;
    if (node.lv === "cerv" || node.lv === "lumb") return 0;
    return 0;
  }

  function pointsFor(pw, nodes) {
    return nodes.map(function (nd) {
      return pos(nd.lv, nd.s, nd.z, nudgeFor(pw, nd));
    });
  }

  function pathD(pts) {
    if (!pts.length) return "";
    var d = "M" + pts[0].x.toFixed(1) + " " + pts[0].y.toFixed(1);
    for (var i = 1; i < pts.length; i++) {
      var a = pts[i - 1];
      var b = pts[i];
      var my = a.y + (b.y - a.y) / 2;
      if (Math.abs(b.y - a.y) < 30) {
        d += " L" + b.x.toFixed(1) + " " + b.y.toFixed(1);
      } else {
        d += " C" + a.x.toFixed(1) + " " + my.toFixed(1) + " " + b.x.toFixed(1) + " " + my.toFixed(1) + " " + b.x.toFixed(1) + " " + b.y.toFixed(1);
      }
    }
    return d;
  }

  /* ---------- Deficits ---------- */

  function firstHit(nodes, lesion) {
    for (var i = 0; i < nodes.length; i++) {
      if (lesion[key(nodes[i].lv, nodes[i].s, nodes[i].z)]) return i;
    }
    return -1;
  }

  function deficits(lesion) {
    var out = {};
    ["R", "L"].forEach(function (B) {
      out[B] = {};
      ["arm", "leg"].forEach(function (limb) {
        var cst = pathNodes("cst", B, limb);
        var hits = cst.filter(function (nd) {
          return lesion[key(nd.lv, nd.s, nd.z)];
        });
        var m = "ok";
        if (hits.length) {
          m = hits.some(function (nd) {
            return nd.z === "ah";
          })
            ? "lmn"
            : "umn";
        }
        out[B][limb] = {
          m: m,
          t: firstHit(pathNodes("dcml", B, limb), lesion) >= 0,
          p: firstHit(pathNodes("stt", B, limb), lesion) >= 0,
        };
      });
    });
    return out;
  }

  function limbList(items) {
    // items: [[side, limb]]
    var has = {};
    items.forEach(function (it) {
      has[it[0] + it[1]] = true;
    });
    var az = lang() === "az";
    if (has.Rarm && has.Rleg && has.Larm && has.Lleg) return az ? "dörd ətrafın hamısı" : "all four limbs";
    var parts = [];
    var used = {};
    if (has.Rarm && has.Larm && !has.Rleg && !has.Lleg) return az ? "hər iki qol" : "both arms";
    if (has.Rleg && has.Lleg && !has.Rarm && !has.Larm) return az ? "hər iki qıç" : "both legs";
    if (has.Rleg && has.Lleg) {
      parts.push(az ? "hər iki qıç" : "both legs");
      used.Rleg = used.Lleg = true;
    }
    ["R", "L"].forEach(function (s) {
      var a = has[s + "arm"] && !used[s + "arm"];
      var l = has[s + "leg"] && !used[s + "leg"];
      if (a && l) parts.push(sideWord(s) + (az ? " qol və qıç" : " arm and leg"));
      else if (a) parts.push(sideWord(s) + (az ? " qol" : " arm"));
      else if (l) parts.push(sideWord(s) + (az ? " qıç" : " leg"));
    });
    return parts.join(az ? "; " : "; ");
  }

  function summary(def) {
    var umn = [];
    var lmn = [];
    var tl = [];
    var pl = [];
    ["R", "L"].forEach(function (s) {
      ["arm", "leg"].forEach(function (l) {
        var c = def[s][l];
        if (c.m === "umn") umn.push([s, l]);
        if (c.m === "lmn") lmn.push([s, l]);
        if (c.t) tl.push([s, l]);
        if (c.p) pl.push([s, l]);
      });
    });
    var lines = [];
    if (lmn.length) lines.push(t("weakL") + ": " + limbList(lmn));
    if (umn.length) lines.push(t("weakU") + ": " + limbList(umn));
    if (tl.length) lines.push(t("touchLost") + ": " + limbList(tl));
    if (pl.length) lines.push(t("painLost") + ": " + limbList(pl));
    if (!lines.length) lines.push(t("noDeficit"));
    return lines;
  }

  /* ---------- State ---------- */

  var state = {
    mode: "trace",
    trace: { pw: "cst", side: "R", limb: "arm", step: 0, playing: false },
    lab: { lesion: {}, preset: null, flash: "" },
    quiz: null,
  };
  var playTimer = null;

  function lesionFromPreset(p) {
    var les = {};
    p.z.forEach(function (z) {
      les[key(z[0], z[1], z[2])] = true;
    });
    return les;
  }

  function matchPreset(lesion) {
    var keys = Object.keys(lesion).sort().join(",");
    for (var i = 0; i < D.PRESETS.length; i++) {
      if (Object.keys(lesionFromPreset(D.PRESETS[i])).sort().join(",") === keys) return D.PRESETS[i];
    }
    return null;
  }

  /* ---------- SVG ---------- */

  var svg = document.getElementById("yl-svg");
  var gStatic = document.createElementNS(SVGNS, "g");
  var gPaths = document.createElementNS(SVGNS, "g");
  var gHits = document.createElementNS(SVGNS, "g");
  var gTop = document.createElementNS(SVGNS, "g");
  svg.setAttribute("viewBox", "0 0 " + W + " " + H);
  svg.appendChild(gStatic);
  svg.appendChild(gPaths);
  svg.appendChild(gHits);
  svg.appendChild(gTop);

  function el(name, attrs, parent) {
    var e = document.createElementNS(SVGNS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  function hemisphere(y, sign) {
    var x0 = CX + sign * 6;
    var x1 = CX + sign * 168;
    var mid = CX + sign * 40;
    return (
      "M" + x0 + " " + (y + 30) +
      " L" + x0 + " " + (y - 32) +
      " Q" + x0 + " " + (y - 42) + " " + mid + " " + (y - 42) +
      " L" + (CX + sign * 130) + " " + (y - 42) +
      " Q" + x1 + " " + (y - 42) + " " + x1 + " " + (y - 4) +
      " Q" + x1 + " " + (y + 30) + " " + (CX + sign * 136) + " " + (y + 30) + " Z"
    );
  }

  function cordGrey(y, s, g) {
    // H-shaped grey matter: a bar plus dorsal and ventral horns.
    el("rect", { x: CX - 14 * s, y: y - 3, width: 28 * s, height: 8, rx: 3, class: "yl-grey" }, g);
    [-1, 1].forEach(function (k) {
      el("ellipse", { cx: CX + k * 22 * s, cy: y - 15 * s, rx: 6.5 * s, ry: 15 * s, transform: "rotate(" + k * 22 + " " + (CX + k * 22 * s) + " " + (y - 15 * s) + ")", class: "yl-grey" }, g);
      el("ellipse", { cx: CX + k * 26 * s, cy: y + 12 * s, rx: 13 * s, ry: 11 * s, class: "yl-grey" }, g);
    });
  }

  function drawStatic() {
    gStatic.textContent = "";
    D.LEVELS.forEach(function (l) {
      var y = l.y;
      var g = el("g", { class: "yl-level", "data-level": l.id }, gStatic);
      var top;
      if (l.id === "cortex") {
        el("path", { d: hemisphere(y, -1), class: "yl-sec" }, g);
        el("path", { d: hemisphere(y, 1), class: "yl-sec" }, g);
        el("line", { x1: CX - 160, y1: y - 2, x2: CX - 14, y2: y - 2, class: "yl-sulcus" }, g);
        el("line", { x1: CX + 14, y1: y - 2, x2: CX + 160, y2: y - 2, class: "yl-sulcus" }, g);
        top = y - 42;
      } else if (l.id === "thal") {
        [-1, 1].forEach(function (k) {
          el("ellipse", { cx: CX + k * 46, cy: y - 4, rx: 30, ry: 19, class: "yl-sec" }, g);
          el("line", { x1: CX + k * 80, y1: y - 24, x2: CX + k * 112, y2: y + 26, class: "yl-capsule" }, g);
        });
        el("rect", { x: CX - 4, y: y - 20, width: 8, height: 30, rx: 4, class: "yl-ventricle" }, g);
        top = y - 26;
      } else if (l.id === "mid") {
        el("ellipse", { cx: CX, cy: y, rx: 96, ry: 40, class: "yl-sec" }, g);
        el("circle", { cx: CX, cy: y - 24, r: 4, class: "yl-ventricle" }, g);
        top = y - 40;
      } else if (l.id === "pons") {
        el("ellipse", { cx: CX, cy: y + 2, rx: 112, ry: 44, class: "yl-sec" }, g);
        el("path", { d: "M" + (CX - 26) + " " + (y - 40) + " L" + CX + " " + (y - 26) + " L" + (CX + 26) + " " + (y - 40) + " Z", class: "yl-ventricle" }, g);
        top = y - 42;
      } else if (l.id === "medU") {
        el("ellipse", { cx: CX, cy: y, rx: 80, ry: 40, class: "yl-sec" }, g);
        el("path", { d: "M" + (CX - 18) + " " + (y - 38) + " L" + CX + " " + (y - 28) + " L" + (CX + 18) + " " + (y - 38) + " Z", class: "yl-ventricle" }, g);
        top = y - 40;
      } else if (l.id === "medC") {
        el("ellipse", { cx: CX, cy: y, rx: 64, ry: 36, class: "yl-sec" }, g);
        el("circle", { cx: CX, cy: y - 12, r: 2.5, class: "yl-ventricle" }, g);
        top = y - 36;
      } else {
        var s = l.id === "cerv" ? 1 : 0.82;
        el("ellipse", { cx: CX, cy: y, rx: 74 * s, ry: 42 * s, class: "yl-sec" }, g);
        cordGrey(y, s, g);
        el("circle", { cx: CX, cy: y + 1, r: 2, class: "yl-ventricle" }, g);
        top = y - 42 * s;
      }
      var lab = el("text", { x: 8, y: top - 6, class: "yl-lvl" }, g);
      lab.textContent = loc(l);
    });
    // Side tags at the cortex and cervical levels.
    ["cortex", "cerv"].forEach(function (lv) {
      var y = LEVEL[lv].y + 4;
      var a = el("text", { x: 14, y: y, class: "yl-side", "text-anchor": "middle" }, gStatic);
      a.textContent = lang() === "az" ? "Sağ" : "R";
      var b = el("text", { x: W - 14, y: y, class: "yl-side", "text-anchor": "middle" }, gStatic);
      b.textContent = lang() === "az" ? "Sol" : "L";
    });
    drawHits();
  }

  function zoneLabel(lv, s, z) {
    var base = loc(D.ZONES[lv][z]);
    var lvl = loc(LEVEL[lv]);
    if (s === "M") return base + " · " + lvl;
    return cap(sideWord(s)) + " " + (lang() === "az" ? base.charAt(0).toLocaleLowerCase("az") + base.slice(1) : base.charAt(0).toLowerCase() + base.slice(1)) + " · " + lvl;
  }

  function drawHits() {
    gHits.textContent = "";
    D.LEVELS.forEach(function (l) {
      Object.keys(D.ZONES[l.id]).forEach(function (z) {
        var zone = D.ZONES[l.id][z];
        var sides = zone.mid ? ["M"] : ["L", "R"];
        sides.forEach(function (s) {
          var p = pos(l.id, s, z);
          var c = el("circle", { cx: p.x, cy: p.y, r: 10, class: "yl-hit", "data-k": key(l.id, s, z) }, gHits);
          c.setAttribute("aria-label", zoneLabel(l.id, s, z));
          var tt = el("title", {}, c);
          tt.textContent = zoneLabel(l.id, s, z);
        });
      });
    });
  }

  function drawRoute(pw, nodes, opts) {
    var pts = pointsFor(pw, nodes);
    var color = D.PATHWAYS[pw].color;
    var p = el("path", { d: pathD(pts), class: "yl-route " + (opts.cls || ""), stroke: color }, gPaths);
    return { el: p, pts: pts };
  }

  function drawDynamic() {
    gPaths.textContent = "";
    gTop.textContent = "";
    var mode = state.mode;
    svg.classList.toggle("is-lab", mode === "lab");

    // Lesion markers + hit visibility
    var lesion = mode === "lab" ? state.lab.lesion : mode === "quiz" && state.quiz && state.quiz.cur ? lesionFromPreset(state.quiz.cur) : {};
    Array.prototype.forEach.call(gHits.querySelectorAll(".yl-hit"), function (c) {
      var on = !!lesion[c.getAttribute("data-k")];
      c.classList.toggle("is-lesion", on);
      if (mode === "lab") {
        c.setAttribute("tabindex", "0");
        c.setAttribute("role", "button");
        c.setAttribute("aria-pressed", on ? "true" : "false");
      } else {
        c.removeAttribute("tabindex");
        c.removeAttribute("role");
        c.removeAttribute("aria-pressed");
      }
    });

    if (mode === "trace") {
      var tr = state.trace;
      var nodes = pathNodes(tr.pw, tr.side, tr.limb);
      drawRoute(tr.pw, nodes, { cls: "yl-route--ghost" });
      var upto = nodes.slice(0, tr.step + 1);
      var r = drawRoute(tr.pw, upto, { cls: "yl-route--on" });
      var cur = r.pts[r.pts.length - 1];
      el("circle", { cx: cur.x, cy: cur.y, r: 13, class: "yl-pulse", fill: D.PATHWAYS[tr.pw].color }, gTop);
      el("circle", { cx: cur.x, cy: cur.y, r: 6, class: "yl-dot", fill: D.PATHWAYS[tr.pw].color }, gTop);
      Array.prototype.forEach.call(gStatic.querySelectorAll(".yl-level"), function (g) {
        g.classList.toggle("is-current", g.getAttribute("data-level") === nodes[tr.step].lv);
      });
      return;
    }

    Array.prototype.forEach.call(gStatic.querySelectorAll(".yl-level"), function (g) {
      g.classList.remove("is-current");
    });

    var reveal = mode === "lab" || (state.quiz && state.quiz.answered != null);
    if (!reveal) return;
    ["cst", "dcml", "stt"].forEach(function (pw) {
      ["L", "R"].forEach(function (B) {
        ["arm", "leg"].forEach(function (limb) {
          var nodes = pathNodes(pw, B, limb);
          var hit = firstHit(nodes, lesion);
          if (hit < 0) {
            drawRoute(pw, nodes, { cls: "yl-route--faint" });
          } else {
            drawRoute(pw, nodes.slice(0, hit + 1), { cls: "yl-route--hit" });
            drawRoute(pw, nodes.slice(hit), { cls: "yl-route--dead" });
          }
        });
      });
    });
  }

  /* ---------- Panel ---------- */

  var panel = document.getElementById("yl-panel");
  var status = document.getElementById("yl-status");

  function chip(attr, val, label, on, extra) {
    return (
      '<button type="button" class="articles-topic' + (on ? " is-active" : "") + '" ' + attr + '="' + esc(val) + '"' + (on ? ' aria-pressed="true"' : ' aria-pressed="false"') + ">" + (extra || "") + esc(label) + "</button>"
    );
  }

  function tabsHtml() {
    var html = '<div class="yl-tabs" role="tablist">';
    ["trace", "lab", "quiz"].forEach(function (m) {
      html += '<button type="button" role="tab" class="yl-tab' + (state.mode === m ? " is-on" : "") + '" aria-selected="' + (state.mode === m) + '" data-tab="' + m + '">' + esc(t(m)) + "</button>";
    });
    return html + "</div>";
  }

  function fill(text, B, limb) {
    var O = opp(B);
    var az = lang() === "az";
    var arm = limb === "arm";
    var map = {
      B: sideWord(B),
      O: sideWord(O),
      limb: az ? (arm ? "qol" : "qıç") : arm ? "arm" : "leg",
      limbGen: az ? (arm ? "qolun" : "qıçın") : "",
      limbAbl: az ? (arm ? "qoldan" : "qıçdan") : "",
      level: arm ? "C6" : "L4",
      area: az ? (arm ? "lateral" : "medial, orta xəttə yaxın") : arm ? "lateral" : "medial, near the midline",
      fasc: az ? (arm ? "pazvari dəstə, fasciculus cuneatus" : "nazik dəstə, fasciculus gracilis") : arm ? "fasciculus cuneatus" : "fasciculus gracilis",
      nuc: az ? (arm ? "pazvari nüvədə" : "nazik nüvədə") : arm ? "nucleus cuneatus" : "nucleus gracilis",
    };
    var out = text.replace(/\{(\w+)\}/g, function (m, k) {
      return map[k] != null ? map[k] : m;
    });
    return cap(out);
  }

  function renderTrace() {
    var tr = state.trace;
    var nodes = pathNodes(tr.pw, tr.side, tr.limb);
    var html = '<div class="yl-row">';
    ["cst", "dcml", "stt"].forEach(function (pw) {
      html += chip("data-pw", pw, loc(D.PATHWAYS[pw].short), tr.pw === pw, '<span class="yl-swatch" style="background:' + D.PATHWAYS[pw].color + '"></span>');
    });
    html += "</div>";
    html += '<div class="yl-row yl-row--split"><span class="yl-k">' + esc(t("body")) + "</span>" + chip("data-side", "L", t("left"), tr.side === "L") + chip("data-side", "R", t("right"), tr.side === "R");
    html += '<span class="yl-k">' + esc(t("limbLabel")) + "</span>" + chip("data-limb", "arm", t("arm"), tr.limb === "arm") + chip("data-limb", "leg", t("leg"), tr.limb === "leg") + "</div>";
    html += '<p class="yl-blurb"><strong style="color:' + D.PATHWAYS[tr.pw].color + '">' + esc(loc(D.PATHWAYS[tr.pw])) + ".</strong> " + esc(loc(D.PATHWAYS[tr.pw].blurb)) + "</p>";
    html += '<div class="yl-controls"><button type="button" class="about-action about-action--ghost" id="yl-prev"' + (tr.step === 0 ? " disabled" : "") + ">" + esc(t("prev")) + '</button><button type="button" class="about-action" id="yl-play">' + esc(tr.playing ? t("pause") : t("play")) + '</button><button type="button" class="about-action about-action--ghost" id="yl-next"' + (tr.step >= nodes.length - 1 ? " disabled" : "") + ">" + esc(t("next")) + "</button></div>";
    html += '<ol class="yl-steps">';
    nodes.forEach(function (nd, i) {
      var cls = i === tr.step ? " is-on" : i < tr.step ? " is-past" : "";
      html += '<li class="yl-stepi' + cls + '" data-step="' + i + '"' + (i === tr.step ? ' aria-current="step"' : "") + '><span class="yl-stepi__lv">' + esc(loc(LEVEL[nd.lv])) + "</span>" + esc(fill(loc(D.STEPS[nd.step]), tr.side, tr.limb)) + "</li>";
    });
    html += "</ol>";
    return html;
  }

  function gridHtml(def) {
    var html = '<table class="yl-grid"><thead><tr><th></th><th>' + esc(t("strength")) + "</th><th>" + esc(t("touch")) + "</th><th>" + esc(t("pain")) + "</th></tr></thead><tbody>";
    ["R", "L"].forEach(function (s) {
      ["arm", "leg"].forEach(function (l) {
        var c = def[s][l];
        var name = cap(sideWord(s)) + " " + (lang() === "az" ? (l === "arm" ? "qol" : "qıç") : l);
        html +=
          "<tr><th scope=\"row\">" + esc(name) + "</th>" +
          '<td class="' + (c.m === "ok" ? "is-ok" : "is-bad") + '">' + esc(t(c.m)) + "</td>" +
          '<td class="' + (c.t ? "is-bad" : "is-ok") + '">' + esc(c.t ? t("lost") : t("ok")) + "</td>" +
          '<td class="' + (c.p ? "is-bad" : "is-ok") + '">' + esc(c.p ? t("lost") : t("ok")) + "</td></tr>";
      });
    });
    html += "</tbody></table>";
    html += '<p class="yl-legend">' + esc(t("legend")) + "</p>";
    return html;
  }

  var PAGES = {mca: "sindrom-mca-insult.html", aca: "sindrom-aca-insult.html", capsule: "sindrom-lakuna-motor.html", thalamus: "sindrom-talamik-insult.html", weber: "sindrom-veber.html", pons: "sindrom-ventral-korpu.html", medmed: "sindrom-medial-medulla.html", wallenberg: "sindrom-vallenberq.html", brownsequard: "sindrom-braun-sekar.html", syrinx: "sindrom-siringomieliya.html", asa: "sindrom-on-onurga-arteriyasi.html", dorsal: "sindrom-arxa-sutun.html", polio: "sindrom-poliomielit.html"};
  function presetInfo(p) {
    var more = PAGES[p.id] ? '<p class="yl-preset__more"><a href="' + PAGES[p.id] + '">' + esc(t("readMore")) + "</a></p>" : "";
    return '<div class="yl-preset"><p class="yl-preset__name">' + esc(loc(p)) + '</p><p class="yl-preset__where">' + esc(loc(p.where)) + '</p><p class="yl-preset__note">' + esc(loc(p.note)) + "</p>" + more + "</div>";
  }

  function renderLab() {
    var lab = state.lab;
    var keys = Object.keys(lab.lesion);
    var html = '<p class="yl-blurb">' + esc(t("labIntro")) + "</p>";
    html += '<p class="yl-k yl-k--block">' + esc(t("classics")) + '</p><div class="yl-row yl-row--wrap">';
    D.PRESETS.forEach(function (p) {
      html += chip("data-preset", p.id, loc(p), lab.preset === p.id);
    });
    html += "</div>";
    if (!keys.length) {
      html += '<p class="yl-empty">' + esc(t("none")) + "</p>";
    } else {
      var match = matchPreset(lab.lesion);
      // Group the lesion spots by level: "Cervical cord (C6): right dorsal column, right dorsal horn".
      var byLevel = [];
      D.LEVELS.forEach(function (l) {
        var names = keys
          .filter(function (k) {
            return k.split("|")[0] === l.id;
          })
          .map(function (k) {
            var p = k.split("|");
            var base = loc(D.ZONES[p[0]][p[2]]);
            base = base.charAt(0).toLocaleLowerCase(lang() === "az" ? "az" : "en") + base.slice(1);
            return p[1] === "M" ? base : sideWord(p[1]) + " " + base;
          });
        if (names.length) byLevel.push("<strong>" + esc(loc(l)) + ":</strong> " + esc(names.join(", ")));
      });
      html += '<div class="yl-lesion"><p class="yl-k">' + esc(t("yourLesion")) + '</p><p class="yl-lesion__list">' + byLevel.join("<br>") + '</p><button type="button" class="yl-clear" id="yl-clear">' + esc(t("clear")) + "</button></div>";
      html += gridHtml(deficits(lab.lesion));
      if (match) html += presetInfo(match);
    }
    html += '<p class="yl-legend">' + esc(t("simplified")) + "</p>";
    return html;
  }

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var x = a[i];
      a[i] = a[j];
      a[j] = x;
    }
    return a;
  }

  function newQuiz() {
    state.quiz = { order: shuffle(D.PRESETS.slice()).slice(0, QUIZ_LEN), i: 0, score: 0, answered: null, cur: null, options: null, done: false };
    setupQuestion();
  }

  function setupQuestion() {
    var q = state.quiz;
    q.cur = q.order[q.i];
    q.answered = null;
    var right = summary(deficits(lesionFromPreset(q.cur))).join("\n");
    var seen = {};
    seen[right] = true;
    var opts = [{ id: q.cur.id, text: right }];
    shuffle(D.PRESETS.slice()).forEach(function (p) {
      if (opts.length >= 3 || p.id === q.cur.id) return;
      var s = summary(deficits(lesionFromPreset(p))).join("\n");
      if (seen[s]) return;
      seen[s] = true;
      opts.push({ id: p.id, text: s });
    });
    q.options = shuffle(opts);
  }

  function renderQuiz() {
    var q = state.quiz;
    if (!q) {
      return '<p class="yl-blurb">' + esc(t("quizIntro")) + '</p><button type="button" class="about-action" id="yl-qstart">' + esc(t("start")) + "</button>";
    }
    if (q.done) {
      return '<div class="yl-done"><p class="yl-done__k">' + esc(t("done")) + '</p><p class="yl-done__score">' + q.score + " / " + q.order.length + '</p><div class="about-actions"><button type="button" class="about-action" id="yl-qstart">' + esc(t("again")) + "</button></div></div>";
    }
    var html = '<p class="yl-qhud"><span>' + esc(t("patient")) + " " + (q.i + 1) + " / " + q.order.length + "</span><span>" + esc(t("score")) + " <strong>" + q.score + "</strong></span></p>";
    html += '<p class="yl-qwhere"><span class="yl-k">' + esc(t("lesionAt")) + ":</span> " + esc(loc(q.cur.where)) + "</p>";
    html += '<p class="yl-qq">' + esc(t("which")) + "</p>";
    html += '<div class="yl-opts">';
    q.options.forEach(function (o, i) {
      var cls = "";
      if (q.answered != null) {
        if (o.id === q.cur.id) cls = " is-right";
        else if (i === q.answered) cls = " is-wrong";
      }
      var lines = summary(deficits(lesionFromPreset(D.PRESETS.filter(function (p) {
        return p.id === o.id;
      })[0])));
      html += '<button type="button" class="yl-opt' + cls + '" data-opt="' + i + '"' + (q.answered != null ? " disabled" : "") + ">" + lines.map(esc).join("<br>") + "</button>";
    });
    html += "</div>";
    if (q.answered != null) {
      var ok = q.options[q.answered].id === q.cur.id;
      html += '<p class="yl-verdict ' + (ok ? "is-right" : "is-wrong") + '">' + esc(ok ? t("right_") : t("wrong_")) + "</p>";
      html += presetInfo(q.cur);
      html += gridHtml(deficits(lesionFromPreset(q.cur)));
      html += '<div class="about-actions"><button type="button" class="about-action" id="yl-qnext">' + esc(q.i + 1 < q.order.length ? t("nextPatient") : t("finish")) + '</button><button type="button" class="about-action about-action--ghost" id="yl-qlab">' + esc(t("openLab")) + "</button></div>";
    }
    return html;
  }

  function render() {
    var html = tabsHtml();
    if (state.mode === "trace") html += renderTrace();
    else if (state.mode === "lab") html += renderLab();
    else html += renderQuiz();
    panel.innerHTML = html;
    drawDynamic();
    if (state.mode === "trace") {
      var on = panel.querySelector(".yl-stepi.is-on");
      var list = panel.querySelector(".yl-steps");
      if (on && list) list.scrollTop = Math.max(0, on.offsetTop - list.offsetTop - 40);
    }
  }

  function setStatus(msg) {
    status.textContent = msg || t("sideTag");
  }

  /* ---------- Events ---------- */

  function stopPlay() {
    if (playTimer) clearInterval(playTimer);
    playTimer = null;
    state.trace.playing = false;
  }

  function startPlay() {
    var nodes = pathNodes(state.trace.pw, state.trace.side, state.trace.limb);
    if (state.trace.step >= nodes.length - 1) state.trace.step = 0;
    state.trace.playing = true;
    playTimer = setInterval(function () {
      var n = pathNodes(state.trace.pw, state.trace.side, state.trace.limb).length;
      if (state.trace.step >= n - 1) {
        stopPlay();
      } else {
        state.trace.step += 1;
      }
      render();
    }, 2600);
  }

  panel.addEventListener("click", function (e) {
    var b = e.target.closest("button, li[data-step]");
    if (!b) return;
    var tr = state.trace;
    if (b.hasAttribute("data-tab")) {
      stopPlay();
      state.mode = b.getAttribute("data-tab");
      setStatus("");
    } else if (b.hasAttribute("data-pw")) {
      stopPlay();
      tr.pw = b.getAttribute("data-pw");
      tr.step = 0;
    } else if (b.hasAttribute("data-side")) {
      stopPlay();
      tr.side = b.getAttribute("data-side");
      tr.step = 0;
    } else if (b.hasAttribute("data-limb")) {
      stopPlay();
      tr.limb = b.getAttribute("data-limb");
      tr.step = 0;
    } else if (b.hasAttribute("data-step")) {
      stopPlay();
      tr.step = +b.getAttribute("data-step");
    } else if (b.id === "yl-prev") {
      stopPlay();
      tr.step = Math.max(0, tr.step - 1);
    } else if (b.id === "yl-next") {
      stopPlay();
      tr.step += 1;
    } else if (b.id === "yl-play") {
      if (tr.playing) stopPlay();
      else startPlay();
    } else if (b.hasAttribute("data-preset")) {
      var p = D.PRESETS.filter(function (x) {
        return x.id === b.getAttribute("data-preset");
      })[0];
      state.lab.lesion = lesionFromPreset(p);
      state.lab.preset = p.id;
    } else if (b.id === "yl-clear") {
      state.lab.lesion = {};
      state.lab.preset = null;
    } else if (b.id === "yl-qstart") {
      newQuiz();
    } else if (b.hasAttribute("data-opt")) {
      var q = state.quiz;
      q.answered = +b.getAttribute("data-opt");
      if (q.options[q.answered].id === q.cur.id) q.score += 1;
    } else if (b.id === "yl-qnext") {
      var qq = state.quiz;
      if (qq.i + 1 < qq.order.length) {
        qq.i += 1;
        setupQuestion();
      } else {
        qq.done = true;
        qq.cur = null;
        if (window.goatcounter && window.goatcounter.count) {
          try {
            window.goatcounter.count({ path: "yollar-quiz-" + qq.score + "of" + qq.order.length, title: "Pathway quiz", event: true });
          } catch (x) {}
        }
      }
    } else if (b.id === "yl-qlab") {
      state.lab.lesion = lesionFromPreset(state.quiz.cur);
      state.lab.preset = state.quiz.cur.id;
      state.mode = "lab";
    } else {
      return;
    }
    render();
  });

  function toggleZone(k) {
    if (state.mode !== "lab") return;
    var p = k.split("|");
    var label = zoneLabel(p[0], p[1], p[2]);
    if (state.lab.lesion[k]) {
      delete state.lab.lesion[k];
      setStatus(t("removed") + ": " + label);
    } else {
      state.lab.lesion[k] = true;
      setStatus(t("added") + ": " + label);
    }
    var m = matchPreset(state.lab.lesion);
    state.lab.preset = m ? m.id : null;
    render();
  }

  // A tap picks the nearest lesion spot within reach, so the small spots in
  // the cord sections work on a phone, where each is only ~16 px across.
  svg.addEventListener("click", function (e) {
    if (state.mode !== "lab") return;
    var pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    var m = svg.getScreenCTM();
    if (!m) return;
    var p = pt.matrixTransform(m.inverse());
    var scale = svg.getBoundingClientRect().width / W;
    var reach = Math.max(12, 22 / Math.max(scale, 0.01)); // ~22 css px around the tap
    var best = null;
    var bestD = Infinity;
    Array.prototype.forEach.call(gHits.querySelectorAll(".yl-hit"), function (c) {
      var dx = +c.getAttribute("cx") - p.x;
      var dy = +c.getAttribute("cy") - p.y;
      var d = Math.sqrt(dx * dx + dy * dy);
      if (d < bestD) {
        bestD = d;
        best = c;
      }
    });
    if (best && bestD <= Math.min(reach, 26)) toggleZone(best.getAttribute("data-k"));
  });
  gHits.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var c = e.target.closest(".yl-hit");
    if (!c) return;
    e.preventDefault();
    var k = c.getAttribute("data-k");
    toggleZone(k);
    var again = gHits.querySelector('[data-k="' + k + '"]');
    if (again) again.focus();
  });

  /* ---------- Start ---------- */

  (function applyUrl() {
    var q = new URLSearchParams(location.search);
    var mode = q.get("mode");
    if (mode === "lab" || mode === "quiz" || mode === "trace") state.mode = mode;
    var pw = q.get("path");
    if (pw && D.PATHWAYS[pw]) state.trace.pw = pw;
    if (q.get("side") === "L" || q.get("side") === "R") state.trace.side = q.get("side");
    if (q.get("limb") === "arm" || q.get("limb") === "leg") state.trace.limb = q.get("limb");
    var les = q.get("lesion");
    var p = les && D.PRESETS.filter(function (x) {
      return x.id === les;
    })[0];
    if (p) {
      state.mode = "lab";
      state.lab.lesion = lesionFromPreset(p);
      state.lab.preset = p.id;
    }
  })();

  drawStatic();
  setStatus("");
  render();

  new MutationObserver(function () {
    drawStatic();
    setStatus("");
    render();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  // Test hook for automated checks (read-only).
  window.__yollar = { deficits: deficits, summary: summary, lesionFromPreset: lesionFromPreset, presets: D.PRESETS };
})();
