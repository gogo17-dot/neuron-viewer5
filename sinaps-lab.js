/**
 * Sinaps və dərmanlar (Synapse & drug lab).
 * Two copies of the same synapse run side by side on the same impulses: one
 * normal, one with the chosen drug. The synapse picture shows the drug copy;
 * the graphs overlay both so the difference is visible at a glance.
 */
(function () {
  "use strict";

  var D = window.SLAB;
  var WIN = 3; // seconds of history in the graphs
  var SPS = 30; // graph samples per second
  var HILL = 1.5;

  var UI = {
    noDrug: { en: "No drug", az: "Dərmansız" },
    rate: { en: "Firing rate", az: "İmpuls tezliyi" },
    perSec: { en: "impulses/s", az: "impuls/san" },
    pause: { en: "❚❚ Pause", az: "❚❚ Dayan" },
    play: { en: "▶ Play", az: "▶ Davam" },
    cleft: { en: "Transmitter in the cleft", az: "Yarıqda mediator" },
    act: { en: "Receptor activation", az: "Reseptor aktivliyi" },
    vsNormal: { en: "of normal", az: "normaldan" },
    normal: { en: "normal", az: "normal" },
    withDrug: { en: "with drug", az: "dərmanla" },
    how: { en: "How it works", az: "Necə işləyir" },
    clinic: { en: "In medicine", az: "Tibbdə" },
    normalH: { en: "Normal synapse", az: "Normal sinaps" },
    pre: { en: "Nerve terminal", az: "Sinir ucu" },
    cleftL: { en: "Synaptic cleft", az: "Sinaptik yarıq" },
    post: { en: "Next neuron", az: "Növbəti neyron" },
    muscle: { en: "Muscle fibre", az: "Əzələ lifi" },
    receptors: { en: "Receptors", az: "Reseptorlar" },
    signalExc: { en: "Signal", az: "Siqnal" },
    signalInh: { en: "Inhibition", az: "Tormozlanma" },
    signalMus: { en: "Contraction", az: "Yığılma" },
    up: { en: "Stronger signal to the next neuron.", az: "Növbəti neyrona daha güclü siqnal." },
    down: { en: "Weaker signal to the next neuron.", az: "Növbəti neyrona daha zəif siqnal." },
    upInh: { en: "More inhibition: the next neuron is harder to excite (calming, sedating, anti-seizure).", az: "Daha çox tormozlanma: növbəti neyronu oyatmaq çətinləşir (sakitləşdirici, yuxugətirici, qıcolma əleyhinə)." },
    downInh: { en: "Less inhibition: neurons fire too easily, which can lead to seizures.", az: "Daha az tormozlanma: neyronlar çox asan impuls verir, bu da qıcolmaya səbəb ola bilər." },
    upMus: { en: "Acetylcholine acts longer: stronger, longer muscle activation.", az: "Asetilxolin daha uzun təsir edir: əzələ daha güclü və uzun aktivləşir." },
    downMus: { en: "The muscle barely responds: weakness or paralysis.", az: "Əzələ demək olar ki, cavab vermir: zəiflik və ya iflic." },
    same: { en: "Little change in the signal.", az: "Siqnalda az dəyişiklik." },
    pickDrug: { en: "Pick a drug to see what it changes.", az: "Nəyi dəyişdiyini görmək üçün dərman seç." },
    simple: {
      en: "A teaching model: it shows the direction and rough size of each drug's effect, not real concentrations or doses.",
      az: "Tədris modeli: hər dərmanın təsirinin istiqamətini və təxmini ölçüsünü göstərir, real konsentrasiya və dozaları yox.",
    },
    targetTransporter: { en: "Acts on: transporter", az: "Hədəf: daşıyıcı" },
    targetReceptor: { en: "Acts on: receptor", az: "Hədəf: reseptor" },
    targetVesicles: { en: "Acts on: release", az: "Hədəf: azad olma" },
    targetEnzyme: { en: "Acts on: enzyme", az: "Hədəf: ferment" },
    modeLab: { en: "Lab", az: "Laboratoriya" },
    modeGuess: { en: "Guess the drug", az: "Dərmanı tap" },
    addSecond: { en: "Tap a second drug to combine them.", az: "Birləşdirmək üçün ikinci dərmana toxun." },
    combined: { en: "Together", az: "Birlikdə" },
    danger: { en: "Dangerous combination", az: "Təhlükəli birləşmə" },
    mystery: { en: "Mystery drug", az: "Naməlum dərman" },
    question: { en: "A drug was added to this synapse. What does it do?", az: "Bu sinapsa dərman əlavə olunub. O nə edir?" },
    hint: {
      en: "Read the graphs: the dashed line is the same synapse without the drug. Look at the cleft and the receptor separately.",
      az: "Qrafiklərə bax: qırıq xətt eyni sinapsın dərmansız halıdır. Yarığa və reseptora ayrı-ayrılıqda bax.",
    },
    transmitter: { en: "Transmitter", az: "Mediator" },
    right: { en: "Correct!", az: "Düzdür!" },
    wrong: { en: "Not quite.", az: "Tam yox." },
    itWas: { en: "It was", az: "Bu idi:" },
    next: { en: "Next synapse →", az: "Növbəti sinaps →" },
    streak: { en: "Streak", az: "Seriya" },
    best: { en: "best", az: "rekord" },
  };

  function lang() {
    return document.documentElement.lang === "az" ? "az" : "en";
  }
  function t(k) {
    return (UI[k] && UI[k][lang()]) || "";
  }
  function loc(o) {
    return o ? o[lang()] || o.en : "";
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function sysById(id) {
    for (var i = 0; i < D.systems.length; i++) if (D.systems[i].id === id) return D.systems[i];
    return D.systems[0];
  }

  var state = { sys: "ser", drugs: [], rate: 8, paused: false, mode: "lab" };
  var guess = { drug: null, options: [], picked: null, streak: 0, best: 0 };
  try {
    guess.best = +localStorage.getItem("axon_slab_best") || 0;
  } catch (e) {}

  // Drugs acting on the synapse right now.
  function activeIds() {
    if (state.mode === "guess") return guess.drug ? [guess.drug] : [];
    return state.drugs;
  }
  function active() {
    return activeIds().map(function (id) {
      return D.drugs[id];
    });
  }
  // In guess mode the drug's markers stay hidden until the answer is in.
  function showMarkers() {
    return state.mode === "lab" || guess.picked !== null;
  }
  function comboKey(ids) {
    return ids.slice().sort().join("+");
  }

  /* ---------- Model ---------- */

  function fresh() {
    return { C: 0, A: 0, hC: [], hA: [] };
  }
  var base = fresh();
  var dose = fresh();
  var nextSpike = 0.2;
  var simT = 0;
  var lastSpikeAt = -9;
  var sampleAcc = 0;

  function params(withDrug) {
    var s = sysById(state.sys);
    var p = { release: 1, clear: s.clear, efflux: 0, kd: s.kd, gain: 1 };
    if (!withDrug) return p;
    active().forEach(function (d) {
      var fx = d.fx;
      if (fx.release) p.release *= fx.release;
      if (fx.clear) p.clear *= fx.clear;
      if (fx.efflux) p.efflux += fx.efflux;
      if (fx.kd) p.kd *= fx.kd;
      if (fx.gain) p.gain *= fx.gain;
    });
    return p;
  }

  function activation(C, p) {
    var c = Math.pow(Math.max(C, 0), HILL);
    var k = Math.pow(p.kd, HILL);
    return Math.min(1, p.gain * (c / (c + k)));
  }

  function resetModel() {
    base = fresh();
    dose = fresh();
    simT = 0;
    nextSpike = 0.2;
    sampleAcc = 0;
  }

  // Fill the graph history at once, so a new choice shows its result straight away.
  function warm() {
    resetModel();
    for (var i = 0; i < WIN / 0.004; i++) stepModel(0.004);
  }

  function stepModel(dt) {
    var pb = params(false);
    var pd = params(true);
    var spike = false;
    simT += dt;
    if (simT >= nextSpike) {
      spike = true;
      lastSpikeAt = simT;
      nextSpike = simT + (1 / state.rate) * (0.7 + Math.random() * 0.6);
    }
    [
      [base, pb],
      [dose, pd],
    ].forEach(function (pair) {
      var m = pair[0];
      var p = pair[1];
      if (spike) m.C += p.release;
      m.C += (p.efflux - p.clear * m.C) * dt;
      if (m.C < 0) m.C = 0;
      m.A = activation(m.C, p);
    });
    sampleAcc += dt;
    if (sampleAcc >= 1 / SPS) {
      sampleAcc -= 1 / SPS;
      [base, dose].forEach(function (m) {
        m.hC.push(m.C);
        m.hA.push(m.A);
        if (m.hC.length > WIN * SPS) {
          m.hC.shift();
          m.hA.shift();
        }
      });
    }
  }

  function mean(a) {
    if (!a.length) return 0;
    var s = 0;
    for (var i = 0; i < a.length; i++) s += a[i];
    return s / a.length;
  }

  /* ---------- Colours from the site theme ---------- */

  var COL = {};
  function readColors() {
    var cs = getComputedStyle(document.documentElement);
    function v(n, f) {
      var x = cs.getPropertyValue(n).trim();
      return x || f;
    }
    COL.text = v("--text", "#e6f7ef");
    COL.muted = v("--text-muted", "#8aa");
    COL.border = v("--border", "rgba(255,255,255,.15)");
    COL.card = v("--card-bg", "#0b1218");
    COL.bg = v("--bg", "#020810");
    COL.accent = v("--accent", "#00ff8c");
    COL.drug = "#ff4d6d";
  }

  function rgba(hex, a) {
    var h = hex.replace("#", "");
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    if (isNaN(n)) return hex;
    return "rgba(" + ((n >> 16) & 255) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")";
  }

  function setupCanvas(cv, w, h) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    var ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  /* ---------- Synapse picture ---------- */

  var SW = 600;
  var SH = 380;
  var cvSyn = document.getElementById("sl-syn");
  var cvPlot = document.getElementById("sl-plot");
  var ctxS = setupCanvas(cvSyn, SW, SH);
  var PW = 600;
  var PH = 230;
  var ctxP = setupCanvas(cvPlot, PW, PH);

  var VES = [
    [190, 75], [235, 100], [280, 70], [325, 95], [370, 72], [410, 105], [215, 135], [300, 128], [385, 138], [455, 80],
  ];
  var DOTS = [];
  for (var di = 0; di < 160; di++) DOTS.push([80 + Math.random() * 440, 172 + Math.random() * 46, Math.random() * 6.28]);
  var REC_X = [150, 210, 270, 330, 390, 450];
  var MEM_TOP = 165;
  var MEM_BOT = 225;

  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function diamond(ctx, x, y, s, color) {
    ctx.beginPath();
    ctx.moveTo(x, y - s);
    ctx.lineTo(x + s, y);
    ctx.lineTo(x, y + s);
    ctx.lineTo(x - s, y);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  function cross(ctx, x, y, s) {
    ctx.strokeStyle = COL.drug;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - s, y - s);
    ctx.lineTo(x + s, y + s);
    ctx.moveTo(x + s, y - s);
    ctx.lineTo(x - s, y + s);
    ctx.stroke();
  }

  var fontScale = 1;
  function measureScale() {
    var w = cvSyn.getBoundingClientRect().width || SW;
    fontScale = Math.min(1.5, Math.max(1, (SW / w) * 0.8));
  }
  window.addEventListener("resize", measureScale);
  function label(ctx, txt, x, y, align, color, size) {
    ctx.font = "600 " + Math.round((size || 12) * (ctx === ctxS || ctx === ctxP ? fontScale : 1)) + "px Inter, system-ui, sans-serif";
    ctx.textAlign = align || "left";
    ctx.fillStyle = color || COL.muted;
    ctx.fillText(txt, x, y);
  }

  function drawSynapse() {
    var ctx = ctxS;
    var s = sysById(state.sys);
    var list = active();
    var mk = showMarkers();
    function has(f) {
      return list.some(f);
    }
    var blocksRel = has(function (d) { return d.blocksRelease; });
    var rev = has(function (d) { return d.reverse; });
    var onVes = mk && has(function (d) { return d.target === "vesicles"; });
    var onTr = mk && has(function (d) { return d.target === "transporter" && !d.reverse; });
    var onRev = mk && rev;
    var onEnz = mk && has(function (d) { return d.target === "enzyme"; });
    var onRecBlock = mk && has(function (d) { return d.target === "receptor" && !d.modulator; });
    var onRecMod = mk && has(function (d) { return d.modulator; });
    var m = dose;
    var p = params(true);
    ctx.clearRect(0, 0, SW, SH);

    // presynaptic terminal + axon
    var since = simT - lastSpikeAt;
    var flash = since < 0.18 ? 1 - since / 0.18 : 0;
    ctx.fillStyle = rgba(COL.text, 0.06);
    ctx.strokeStyle = COL.border;
    ctx.lineWidth = 1.5;
    rr(ctx, 270, -10, 60, 70, 18);
    ctx.fill();
    ctx.stroke();
    rr(ctx, 70, 36, 460, MEM_TOP - 36, 54);
    ctx.fill();
    ctx.stroke();
    if (flash > 0) {
      ctx.fillStyle = rgba(s.color, 0.35 * flash);
      rr(ctx, 272, -10, 56, 66, 16);
      ctx.fill();
    }
    // vesicles
    var relScale = Math.min(1.35, Math.max(0.6, Math.sqrt(p.release)));
    VES.forEach(function (v, i) {
      var r = 11 * (blocksRel ? 1 : relScale);
      var x = v[0];
      var y = v[1];
      // the first two vesicles dock and fuse on each impulse (not with botox)
      if (i < 2 && flash > 0 && !blocksRel) y = y + (MEM_TOP - 12 - y) * (1 - flash * 0.2);
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = rgba(s.color, 0.28);
      ctx.fill();
      ctx.strokeStyle = rgba(s.color, 0.8);
      ctx.lineWidth = 1.2;
      ctx.stroke();
      for (var k = 0; k < 4; k++) {
        ctx.beginPath();
        ctx.arc(x + Math.cos(k * 1.7 + i) * r * 0.45, y + Math.sin(k * 1.7 + i) * r * 0.45, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.fill();
      }
    });
    if (onVes) {
      diamond(ctx, 455, 135, 8, COL.drug);
      if (blocksRel) {
        // fusion machinery cut: crosses where vesicles would fuse
        cross(ctx, 240, MEM_TOP - 6, 7);
        cross(ctx, 360, MEM_TOP - 6, 7);
      }
    }

    // cleft dots
    var n = Math.min(DOTS.length, Math.round(m.C * 22));
    ctx.fillStyle = s.color;
    for (var j = 0; j < n; j++) {
      var d = DOTS[j];
      var jx = Math.sin(simT * 3 + d[2]) * 3;
      var jy = Math.cos(simT * 2.3 + d[2]) * 2;
      ctx.beginPath();
      ctx.arc(d[0] + jx, d[1] + jy, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // clearance: transporters on the terminal or enzymes in the cleft
    if (s.clearBy === "transporter") {
      [110, 490].forEach(function (x) {
        ctx.fillStyle = rgba(COL.accent, 0.25);
        ctx.strokeStyle = COL.accent;
        ctx.lineWidth = 1.5;
        rr(ctx, x - 10, MEM_TOP - 16, 20, 30, 5);
        ctx.fill();
        ctx.stroke();
        // arrow: up = reuptake, down = reversed (amphetamine)
        ctx.strokeStyle = onRev ? COL.drug : COL.accent;
        ctx.lineWidth = 2;
        ctx.beginPath();
        if (rev) {
          ctx.moveTo(x, MEM_TOP - 30);
          ctx.lineTo(x, MEM_TOP + 26);
          ctx.moveTo(x - 5, MEM_TOP + 20);
          ctx.lineTo(x, MEM_TOP + 26);
          ctx.lineTo(x + 5, MEM_TOP + 20);
        } else {
          ctx.moveTo(x, MEM_TOP + 26);
          ctx.lineTo(x, MEM_TOP - 30);
          ctx.moveTo(x - 5, MEM_TOP - 24);
          ctx.lineTo(x, MEM_TOP - 30);
          ctx.lineTo(x + 5, MEM_TOP - 24);
        }
        ctx.stroke();
        if (onTr || onRev) diamond(ctx, x + 16, MEM_TOP + 14, 7, COL.drug);
        if (onTr) cross(ctx, x, MEM_TOP - 2, 8);
      });
      label(ctx, loc(s.clearer), 110, MEM_TOP - 38, "center", COL.accent, 11);
      label(ctx, loc(s.clearer), 490, MEM_TOP - 38, "center", COL.accent, 11);
    } else {
      [120, 300, 480].forEach(function (x) {
        var y = 196;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.arc(x, y, 11, 0.6, Math.PI * 2 - 0.6);
        ctx.closePath();
        ctx.fillStyle = rgba(COL.accent, 0.35);
        ctx.fill();
        ctx.strokeStyle = COL.accent;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        if (onEnz) {
          diamond(ctx, x + 16, y - 10, 6, COL.drug);
          cross(ctx, x, y, 8);
        }
      });
      label(ctx, loc(s.clearer), 120, 222, "center", COL.accent, 11);
    }

    // postsynaptic cell
    ctx.fillStyle = rgba(s.muscle ? "#cc9966" : COL.text, s.muscle ? 0.1 : 0.05);
    ctx.strokeStyle = COL.border;
    ctx.lineWidth = 1.5;
    rr(ctx, 70, MEM_BOT, 460, SH - MEM_BOT + 20, 22);
    ctx.fill();
    ctx.stroke();

    // receptors
    REC_X.forEach(function (x, i) {
      var a = m.A;
      ctx.fillStyle = rgba(s.color, 0.15 + 0.8 * a);
      ctx.strokeStyle = s.color;
      ctx.lineWidth = 1.5;
      rr(ctx, x - 12, MEM_BOT - 14, 8, 26, 3);
      ctx.fill();
      ctx.stroke();
      rr(ctx, x + 4, MEM_BOT - 14, 8, 26, 3);
      ctx.fill();
      ctx.stroke();
      if (onRecMod) diamond(ctx, x + 17, MEM_BOT + 4, 5, COL.drug);
      if (onRecBlock && i % 3 !== 2) diamond(ctx, x, MEM_BOT - 10, 6, COL.drug);
    });

    // signal bar in the next cell
    var sigLabel = s.muscle ? t("signalMus") : s.inhibitory ? t("signalInh") : t("signalExc");
    label(ctx, sigLabel, 300, SH - 64, "center", COL.text, 13);
    ctx.fillStyle = rgba(COL.text, 0.08);
    rr(ctx, 170, SH - 52, 260, 12, 6);
    ctx.fill();
    ctx.fillStyle = s.color;
    rr(ctx, 170, SH - 52, Math.max(6, 260 * m.A), 12, 6);
    ctx.fill();

    // labels
    label(ctx, t("pre"), 86, 30, "left", COL.muted, 12);
    label(ctx, t("cleftL"), 598, 236, "right", COL.muted, 11);
    label(ctx, t("receptors"), 300, MEM_BOT + 30, "center", COL.muted, 11);
    label(ctx, s.muscle ? t("muscle") : t("post"), 86, SH - 12, "left", COL.muted, 12);
  }

  /* ---------- Graphs ---------- */

  function drawPlot() {
    var ctx = ctxP;
    var s = sysById(state.sys);
    ctx.clearRect(0, 0, PW, PH);
    var rows = [
      { key: "hC", title: t("cleft"), y0: 18, h: 82, max: 0 },
      { key: "hA", title: t("act"), y0: 132, h: 82, max: 1 },
    ];
    var mc = 0.5;
    base.hC.concat(activeIds().length ? dose.hC : []).forEach(function (v) {
      if (v > mc) mc = v;
    });
    rows[0].max = mc * 1.1;
    var len = WIN * SPS;
    rows.forEach(function (r) {
      label(ctx, r.title, 4, r.y0 - 4, "left", COL.muted, 11);
      ctx.strokeStyle = COL.border;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, r.y0 + r.h + 0.5);
      ctx.lineTo(PW, r.y0 + r.h + 0.5);
      ctx.stroke();
      function line(arr, color, dash, width) {
        if (!arr.length) return;
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.setLineDash(dash);
        ctx.beginPath();
        var off = len - arr.length;
        for (var i = 0; i < arr.length; i++) {
          var x = ((off + i) / (len - 1)) * PW;
          var y = r.y0 + r.h - (Math.min(arr[i], r.max) / r.max) * r.h;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      }
      line(base[r.key], COL.muted, [5, 4], 1.6);
      if (activeIds().length) line(dose[r.key], COL.drug, [], 2.2);
      else line(base[r.key], s.color, [], 2.2);
    });
    // legend
    ctx.textAlign = "right";
    ctx.font = "600 11px Inter, system-ui, sans-serif";
    var lx = PW - 4;
    if (activeIds().length) {
      ctx.fillStyle = COL.drug;
      ctx.fillText("— " + t("withDrug"), lx, 12);
      lx -= ctx.measureText("— " + t("withDrug")).width + 14;
      ctx.fillStyle = COL.muted;
      ctx.fillText("- - " + t("normal"), lx, 12);
    }
  }

  /* ---------- Panel ---------- */

  var panel = document.getElementById("sl-panel");
  var pick = document.getElementById("sl-pick");
  var readout = document.getElementById("sl-readout");
  var ask = document.getElementById("sl-ask");

  function drugCard(d) {
    var tgt = { transporter: "targetTransporter", receptor: "targetReceptor", vesicles: "targetVesicles", enzyme: "targetEnzyme" }[d.target];
    var h = '<div class="sl-card"><p class="sl-card__name">' + esc(loc(d.name)) + (d.example ? ' <span class="sl-card__ex">· ' + esc(loc(d.example)) + "</span>" : "") + '</p><p class="sl-card__tgt">' + esc(t(tgt)) + "</p>";
    h += '<p class="sl-k">' + esc(t("how")) + "</p><p>" + esc(loc(d.what)) + "</p>";
    h += '<p class="sl-k">' + esc(t("clinic")) + "</p><p>" + esc(loc(d.clinic)) + "</p></div>";
    return h;
  }

  function controlsHtml() {
    var h = '<div class="sl-controls"><label class="sl-rate"><span>' + esc(t("rate")) + ' <b id="sl-rate-v">' + state.rate + "</b> " + esc(t("perSec")) + '</span><input type="range" id="sl-rate" min="2" max="20" step="1" value="' + state.rate + '"></label>';
    h += '<button type="button" class="about-action about-action--ghost" id="sl-pause">' + esc(state.paused ? t("play") : t("pause")) + "</button></div>";
    return h;
  }

  function renderPanel() {
    var s = sysById(state.sys);
    var html = '<div class="sl-modes" role="tablist">';
    ["lab", "guess"].forEach(function (m) {
      var on = state.mode === m;
      html += '<button type="button" role="tab" class="sl-mode' + (on ? " is-on" : "") + '" aria-selected="' + on + '" data-mode="' + m + '">' + esc(t(m === "lab" ? "modeLab" : "modeGuess")) + "</button>";
    });
    html += "</div>";

    if (state.mode === "guess") {
      var gd = D.drugs[guess.drug];
      html += '<p class="sl-role"><b>' + esc(t("transmitter")) + ":</b> " + esc(loc(s.name)) + " · " + esc(loc(s.role)) + '</p><p class="sl-streak">' + esc(t("streak")) + " " + guess.streak + " · " + esc(t("best")) + " " + guess.best + "</p>";
      html += controlsHtml();
      pick.innerHTML = html;
      var qh = "";
      qh += '<p class="sl-q">' + esc(t("question")) + "</p>";
      qh += '<div class="sl-opts">';
      guess.options.forEach(function (mid) {
        var cls = "sl-opt";
        if (guess.picked !== null) {
          if (mid === gd.mech) cls += " is-right";
          else if (mid === guess.picked) cls += " is-wrong";
        }
        qh += '<button type="button" class="' + cls + '" data-opt="' + mid + '"' + (guess.picked !== null ? " disabled" : "") + ">" + esc(loc(D.mechs[mid])) + "</button>";
      });
      qh += "</div>";
      if (guess.picked !== null) qh += '<button type="button" class="about-action sl-next" id="sl-next">' + esc(t("next")) + "</button>";
      ask.innerHTML = qh;
      ask.hidden = false;
      if (guess.picked === null) {
        panel.innerHTML = '<div class="sl-card"><p class="sl-card__name">' + esc(t("mystery")) + '</p><p class="sl-muted">' + esc(t("hint")) + "</p></div>";
      } else {
        var ok = guess.picked === gd.mech;
        panel.innerHTML = '<p class="sl-result ' + (ok ? "is-right" : "is-wrong") + '">' + esc(t(ok ? "right" : "wrong")) + " " + esc(t("itWas")) + " <b>" + esc(loc(gd.name)) + "</b></p>" + drugCard(gd) + '<p class="sl-muted sl-simple">' + esc(t("simple")) + "</p>";
      }
      return;
    }

    ask.innerHTML = "";
    ask.hidden = true;
    html += '<div class="sl-tabs" role="tablist">';
    D.systems.forEach(function (x) {
      var on = x.id === state.sys;
      html += '<button type="button" role="tab" class="sl-tab' + (on ? " is-on" : "") + '" aria-selected="' + on + '" data-sys="' + x.id + '"><span class="sl-dot" style="background:' + x.color + '"></span>' + esc(loc(x.name)) + "</button>";
    });
    html += "</div>";
    html += '<p class="sl-role">' + esc(loc(s.name)) + " · " + esc(loc(s.role)) + "</p>";
    html += '<div class="sl-drugs" role="group">';
    var none = !state.drugs.length;
    html += '<button type="button" class="articles-topic' + (none ? " is-active" : "") + '" aria-pressed="' + none + '" data-drug="">' + esc(t("noDrug")) + "</button>";
    s.drugs.forEach(function (id) {
      var on = state.drugs.indexOf(id) >= 0;
      html += '<button type="button" class="articles-topic' + (on ? " is-active" : "") + '" aria-pressed="' + on + '" data-drug="' + id + '">' + esc(loc(D.drugs[id].name)) + "</button>";
    });
    html += "</div>";
    if (state.drugs.length === 1 && s.drugs.length > 1) html += '<p class="sl-muted sl-tip">' + esc(t("addSecond")) + "</p>";
    html += controlsHtml();
    pick.innerHTML = html;

    html = "";
    if (state.drugs.length === 2) {
      var c = D.combos[comboKey(state.drugs)];
      var n1 = loc(D.drugs[state.drugs[0]].name);
      var n2 = loc(D.drugs[state.drugs[1]].name);
      html += '<div class="sl-card sl-combo' + (c && c.danger ? " is-danger" : "") + '"><p class="sl-card__name">' + esc(n1) + " + " + esc(n2) + "</p>";
      if (c && c.danger) html += '<p class="sl-card__tgt">⚠ ' + esc(t("danger")) + "</p>";
      if (c) html += "<p>" + esc(loc(c)) + "</p>";
      html += "</div>";
    }
    if (state.drugs.length) {
      state.drugs.forEach(function (id) {
        html += drugCard(D.drugs[id]);
      });
    } else {
      html += '<div class="sl-card"><p class="sl-card__name">' + esc(t("normalH")) + "</p><p>" + esc(loc(s.normal)) + '</p><p class="sl-muted">' + esc(t("pickDrug")) + "</p></div>";
    }
    html += '<p class="sl-muted sl-simple">' + esc(t("simple")) + "</p>";
    panel.innerHTML = html;
  }

  var lastReadout = 0;
  function renderReadout(force) {
    var now = performance.now();
    if (!force && now - lastReadout < 500) return;
    lastReadout = now;
    var s = sysById(state.sys);
    if (!activeIds().length) {
      readout.innerHTML = "";
      cvSyn.setAttribute("aria-label", loc(s.normal));
      return;
    }
    var rc = mean(dose.hC) / Math.max(1e-6, mean(base.hC));
    var ra = mean(dose.hA) / Math.max(1e-6, mean(base.hA));
    function fmt(r) {
      if (!isFinite(r)) return "–";
      return (r >= 10 ? Math.round(r) : r.toFixed(1)).toString().replace(".", lang() === "az" ? "," : ".");
    }
    var verdict;
    if (ra > 1.15) verdict = s.muscle ? t("upMus") : s.inhibitory ? t("upInh") : t("up");
    else if (ra < 0.85) verdict = s.muscle ? t("downMus") : s.inhibitory ? t("downInh") : t("down");
    else verdict = t("same");
    readout.innerHTML =
      '<div class="sl-num"><b>×' + fmt(rc) + "</b><span>" + esc(t("cleft")) + " · " + esc(t("vsNormal")) + "</span></div>" +
      '<div class="sl-num"><b>×' + fmt(ra) + "</b><span>" + esc(t("act")) + " · " + esc(t("vsNormal")) + "</span></div>" +
      '<p class="sl-verdict">' + esc(verdict) + "</p>";
    var label = showMarkers()
      ? active().map(function (d) { return loc(d.name); }).join(" + ")
      : t("mystery");
    cvSyn.setAttribute("aria-label", label + ": " + verdict);
  }

  /* ---------- Guess mode ---------- */

  var allDrugIds = Object.keys(D.drugs);
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var x = a[i];
      a[i] = a[j];
      a[j] = x;
    }
    return a;
  }
  function newRound() {
    var prev = guess.drug;
    var id;
    do {
      id = allDrugIds[Math.floor(Math.random() * allDrugIds.length)];
    } while (id === prev && allDrugIds.length > 1);
    guess.drug = id;
    guess.picked = null;
    D.systems.forEach(function (x) {
      if (x.drugs.indexOf(id) >= 0) state.sys = x.id;
    });
    var right = D.drugs[id].mech;
    var others = shuffle(Object.keys(D.mechs).filter(function (m) { return m !== right; })).slice(0, 3);
    guess.options = shuffle(others.concat([right]));
    warm();
  }

  function onClick(e) {
    var b = e.target.closest("button");
    if (!b) return;
    if (b.hasAttribute("data-mode")) {
      var m = b.getAttribute("data-mode");
      if (m === state.mode) return;
      state.mode = m;
      if (m === "guess") newRound();
      else warm();
    } else if (b.hasAttribute("data-sys")) {
      state.sys = b.getAttribute("data-sys");
      state.drugs = [];
      warm();
    } else if (b.hasAttribute("data-drug")) {
      var id = b.getAttribute("data-drug");
      var i = state.drugs.indexOf(id);
      if (!id) state.drugs = [];
      else if (i >= 0) state.drugs.splice(i, 1);
      else if (state.drugs.length < 2) state.drugs.push(id);
      else state.drugs = [state.drugs[0], id];
      warm();
    } else if (b.hasAttribute("data-opt")) {
      if (guess.picked !== null) return;
      guess.picked = b.getAttribute("data-opt");
      if (guess.picked === D.drugs[guess.drug].mech) {
        guess.streak++;
        if (guess.streak > guess.best) {
          guess.best = guess.streak;
          try {
            localStorage.setItem("axon_slab_best", String(guess.best));
          } catch (err) {}
        }
      } else guess.streak = 0;
      if (window.goatcounter && window.goatcounter.count) {
        try {
          window.goatcounter.count({ path: "slab-guess", title: "Drug lab guess", event: true });
        } catch (err) {}
      }
    } else if (b.id === "sl-next") {
      newRound();
    } else if (b.id === "sl-pause") {
      state.paused = !state.paused;
    } else return;
    renderPanel();
    renderReadout(true);
    if (b.id === "sl-next" || b.hasAttribute("data-mode")) {
      var f = document.querySelector(".sl-figure");
      if (f && f.getBoundingClientRect().top < 0) f.scrollIntoView({ block: "start" });
    }
  }
  pick.addEventListener("click", onClick);
  ask.addEventListener("click", onClick);
  pick.addEventListener("input", function (e) {
    if (e.target.id !== "sl-rate") return;
    state.rate = +e.target.value;
    var v = document.getElementById("sl-rate-v");
    if (v) v.textContent = state.rate;
  });

  /* ---------- Loop ---------- */

  var lastFrame = 0;
  function frame(ts) {
    var dt = lastFrame ? Math.min(0.05, (ts - lastFrame) / 1000) : 0;
    lastFrame = ts;
    if (!state.paused && dt > 0) {
      var steps = Math.ceil(dt / 0.004);
      for (var i = 0; i < steps; i++) stepModel(dt / steps);
    }
    drawSynapse();
    drawPlot();
    renderReadout(false);
    requestAnimationFrame(frame);
  }

  (function applyUrl() {
    var q = new URLSearchParams(location.search);
    var sys = q.get("system");
    if (sys && D.systems.some(function (x) { return x.id === sys; })) state.sys = sys;
    (q.get("drug") || "").split(/[ ,+]/).forEach(function (id) {
      if (!D.drugs[id] || state.drugs.length >= 2) return;
      D.systems.forEach(function (x) {
        if (x.drugs.indexOf(id) < 0) return;
        if (state.drugs.length && x.id !== state.sys) return;
        state.sys = x.id;
        state.drugs.push(id);
      });
    });
    if (q.get("mode") === "guess") state.mode = "guess";
  })();

  warm();
  readColors();
  measureScale();
  if (state.mode === "guess") newRound();
  renderPanel();
  renderReadout(true);
  requestAnimationFrame(frame);

  new MutationObserver(function () {
    readColors();
    renderPanel();
    renderReadout(true);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "data-theme"] });

  window.__slab = {
    ratios: function () {
      return { cleft: mean(dose.hC) / mean(base.hC), act: mean(dose.hA) / mean(base.hA) };
    },
    set: function (sys, drug) {
      state.mode = "lab";
      state.sys = sys;
      state.drugs = drug ? String(drug).split("+") : [];
      warm();
      renderPanel();
      renderReadout(true);
    },
  };
})();
