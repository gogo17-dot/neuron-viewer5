/* Membrane potential lab: Nernst potentials for K⁺, Na⁺, Cl⁻ and the Goldman
   (GHK) voltage equation, redrawn live as the sliders move. */
(function () {
  "use strict";

  var DEFAULTS = { ko: 5, ki: 140, nao: 145, nai: 12, clo: 110, cli: 10, pna: 0.05, pcl: 0.45, t: 37 };
  var PRESETS = {
    rest: {},
    peak: { pna: 20 },
    hyperk: { ko: 10 },
    hypok: { ko: 2.5 },
    glia: { pna: 0.005, pcl: 0.05 },
  };
  var CAPTION = {
    rest: {
      en: "A typical neuron at rest: mostly K⁺ channels open, so the potential sits near E for K⁺.",
      az: "Sakit vəziyyətdə tipik neyron: əsasən K⁺ kanalları açıqdır, ona görə potensial K⁺ üçün E-yə yaxındır.",
    },
    peak: {
      en: "Voltage-gated Na⁺ channels open: Na⁺ now dominates and the potential shoots towards E for Na⁺.",
      az: "Gərginliklə idarə olunan Na⁺ kanalları açılır: indi Na⁺ üstünlük təşkil edir və potensial Na⁺ üçün E-yə doğru qalxır.",
    },
    hyperk: {
      en: "K⁺ outside doubled (hyperkalaemia): E for K⁺ rises and the cell is depolarised.",
      az: "Xaricdə K⁺ iki dəfə artıb (hiperkaliemiya): K⁺ üçün E yüksəlir və hüceyrə depolyarizasiya olur.",
    },
    hypok: {
      en: "K⁺ outside halved (hypokalaemia): E for K⁺ falls and the cell is hyperpolarised, harder to excite.",
      az: "Xaricdə K⁺ yarıya düşüb (hipokaliemiya): K⁺ üçün E azalır, hüceyrə hiperpolyarizasiya olur və çətin oyanır.",
    },
    glia: {
      en: "A glial cell: almost only K⁺ crosses, so the potential lies right on E for K⁺.",
      az: "Qlial hüceyrə: demək olar yalnız K⁺ keçir, ona görə potensial düz K⁺ üçün E üzərindədir.",
    },
    custom: {
      en: "Your own settings. The potential always lands between the equilibrium potentials, closest to the ion that crosses most easily.",
      az: "Öz parametrləriniz. Potensial həmişə tarazlıq potensialları arasında, ən asan keçən iona ən yaxın yerdə olur.",
    },
  };
  var TXT = {
    outside: { en: "Outside the cell", az: "Hüceyrədən kənar" },
    inside: { en: "Inside the cell", az: "Hüceyrənin içi" },
    channels: { en: "channels", az: "kanalları" },
  };

  /* Na⁺ permeability slider is logarithmic: 0…1000 → 0.001…30 */
  var PNA_MIN = Math.log10(0.001), PNA_MAX = Math.log10(30);
  function pnaFromSlider(v) { return Math.pow(10, PNA_MIN + (v / 1000) * (PNA_MAX - PNA_MIN)); }
  function sliderFromPna(p) { return Math.round(((Math.log10(p) - PNA_MIN) / (PNA_MAX - PNA_MIN)) * 1000); }

  var state = Object.assign({}, DEFAULTS);
  var preset = "rest";
  var $ = function (id) { return document.getElementById(id); };
  var lang = function () { return document.documentElement.getAttribute("lang") === "az" ? "az" : "en"; };
  var pick = function (o) { return o[lang()] || o.en; };

  function rtf(tC) { return (8.314462 * (tC + 273.15)) / 96485.33 * 1000; } // mV
  function nernst(z, out, inn, tC) { return (rtf(tC) / z) * Math.log(out / inn); }
  function ghk(s) {
    var num = s.ko + s.pna * s.nao + s.pcl * s.cli;
    var den = s.ki + s.pna * s.nai + s.pcl * s.clo;
    return rtf(s.t) * Math.log(num / den);
  }
  function fmt(mv) {
    var r = Math.round(mv);
    return (r > 0 ? "+" : r < 0 ? "−" : "") + Math.abs(r) + " mV";
  }

  /* ---------- drawing ---------- */
  var COL = { k: "#a466d4", na: "#4a8fe0", cl: "#3fb36b" };
  function colors() {
    var day = document.documentElement.getAttribute("data-theme") === "day";
    return day ? { k: "#7b3fa6", na: "#1f5fae", cl: "#23824a" } : COL;
  }
  function rnd(seed) {
    var s = seed >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  function dots(x0, x1, y0, y1, n, col, seed) {
    var r = rnd(seed), out = "";
    for (var i = 0; i < n; i++) {
      out += '<circle cx="' + (x0 + r() * (x1 - x0)).toFixed(1) + '" cy="' + (y0 + r() * (y1 - y0)).toFixed(1) + '" r="3.4" fill="' + col + '"/>';
    }
    return out;
  }

  function draw(v) {
    var c = colors();
    var el = $("mp-svg");
    var W = Math.round(Math.max(330, Math.min(640, el.clientWidth || 640)));
    var H = 400, mTop = 128, mBot = 148, inBot = 296;
    el.setAttribute("viewBox", "0 0 " + W + " " + H);
    var narrow = W < 500;
    var svg = "";
    svg += '<rect x="0" y="0" width="' + W + '" height="' + mTop + '" rx="12" fill="var(--text)" fill-opacity=".035"/>';
    svg += '<rect x="0" y="' + mBot + '" width="' + W + '" height="' + (inBot - mBot) + '" rx="12" fill="var(--accent)" fill-opacity=".06"/>';
    svg += '<text x="12" y="22" font-size="13" fill="var(--text-muted)" font-weight="600">' + pick(TXT.outside) + "</text>";
    svg += '<text x="12" y="' + (mBot + 20) + '" font-size="13" fill="var(--text-muted)" font-weight="600">' + pick(TXT.inside) + "</text>";
    svg += '<rect x="0" y="' + mTop + '" width="' + W + '" height="' + (mBot - mTop) + '" fill="var(--text)" fill-opacity=".14"/>';
    var half = W * 0.13;
    var ions = [
      { key: "k", label: "K⁺", cx: W * 0.2, out: state.ko, inn: state.ki, perm: 1, seed: 11 },
      { key: "na", label: "Na⁺", cx: W * 0.5, out: state.nao, inn: state.nai, perm: state.pna, seed: 23 },
      { key: "cl", label: "Cl⁻", cx: W * 0.8, out: state.clo, inn: state.cli, perm: state.pcl, seed: 37 },
    ];
    var maxDots = narrow ? 34 : 46, per = narrow ? 4.6 : 3.5;
    ions.forEach(function (ion) {
      var col = c[ion.key];
      svg += dots(ion.cx - half, ion.cx + half, 32, mTop - 10, Math.min(maxDots, Math.round(ion.out / per)), col, ion.seed);
      svg += dots(ion.cx - half, ion.cx + half, mBot + 30, inBot - 30, Math.min(maxDots, Math.round(ion.inn / per)), col, ion.seed + 5);
      var w = Math.max(3, Math.min(44, 14 + 10 * Math.log10(ion.perm + 1e-9)));
      svg += '<rect x="' + (ion.cx - w / 2).toFixed(1) + '" y="' + (mTop - 4) + '" width="' + w.toFixed(1) + '" height="' + (mBot - mTop + 8) + '" rx="3" fill="' + col + '" fill-opacity=".85"/>';
      svg += '<text x="' + ion.cx.toFixed(1) + '" y="' + (inBot - 10) + '" font-size="12.5" text-anchor="middle" font-weight="700" fill="' + col + '">' + ion.label + (narrow ? "" : " " + pick(TXT.channels)) + "</text>";
    });
    var X0 = 26, X1 = W - 26, Y = 370, vmin = -120, vmax = 80;
    var px = function (mv) { return X0 + ((Math.max(vmin, Math.min(vmax, mv)) - vmin) / (vmax - vmin)) * (X1 - X0); };
    svg += '<line x1="' + X0 + '" y1="' + Y + '" x2="' + X1 + '" y2="' + Y + '" stroke="var(--text-muted)" stroke-width="1.5"/>';
    var step = narrow ? 40 : 20;
    for (var mv = vmin; mv <= vmax; mv += step) {
      svg += '<line x1="' + px(mv) + '" y1="' + (Y - 4) + '" x2="' + px(mv) + '" y2="' + (Y + 4) + '" stroke="var(--text-muted)"/>';
      svg += '<text x="' + px(mv) + '" y="' + (Y + 20) + '" font-size="11" text-anchor="middle" fill="var(--text-muted)">' + (mv > 0 ? "+" : mv < 0 ? "−" : "") + Math.abs(mv) + "</text>";
    }
    var marks = [
      { v: v.ek, col: c.k, t: "E K⁺" },
      { v: v.ecl, col: c.cl, t: "E Cl⁻" },
      { v: v.ena, col: c.na, t: "E Na⁺" },
    ].sort(function (a, b) { return a.v - b.v; });
    var lastX = -999, row = 0, vmX = px(v.vm);
    marks.forEach(function (m) {
      var x = px(m.v);
      row = x - lastX < 46 ? row + 1 : 0;
      lastX = x;
      svg += '<path d="M' + x.toFixed(1) + "," + (Y - 2) + ' l-5,-7 h10 z" fill="' + m.col + '"/>';
      // keep a label off the Vm line when an E sits right next to Vm
      var tx = x, anchor = "middle";
      if (Math.abs(x - vmX) < 24) {
        if (x + 50 < X1) { tx = Math.max(x, vmX) + 7; anchor = "start"; }
        else { tx = Math.min(x, vmX) - 7; anchor = "end"; }
      }
      svg += '<text x="' + tx.toFixed(1) + '" y="' + (Y - 16 - row * 15) + '" font-size="11.5" text-anchor="' + anchor + '" font-weight="700" fill="' + m.col + '">' + m.t + "</text>";
    });
    var vx = px(v.vm);
    var lx = Math.max(X0 + 30, Math.min(X1 - 30, vx));
    svg += '<line x1="' + vx.toFixed(1) + '" y1="' + (Y - 48) + '" x2="' + vx.toFixed(1) + '" y2="' + (Y + 6) + '" stroke="var(--accent)" stroke-width="3"/>';
    svg += '<circle cx="' + vx.toFixed(1) + '" cy="' + Y + '" r="6" fill="var(--accent)"/>';
    svg += '<text x="' + lx.toFixed(1) + '" y="' + (Y - 54) + '" font-size="13.5" text-anchor="middle" font-weight="800" fill="var(--accent)">Vm ' + fmt(v.vm) + "</text>";
    el.innerHTML = svg;
  }

  /* ---------- UI ---------- */
  var KEYS = ["ko", "ki", "nao", "nai", "clo", "cli", "pna", "pcl", "t"];
  function syncSliders() {
    KEYS.forEach(function (k) {
      $("mp-" + k).value = k === "pna" ? sliderFromPna(state.pna) : state[k];
    });
  }
  function labels() {
    $("mp-ko-val").textContent = state.ko.toFixed(1);
    $("mp-ki-val").textContent = Math.round(state.ki);
    $("mp-nao-val").textContent = Math.round(state.nao);
    $("mp-nai-val").textContent = Math.round(state.nai);
    $("mp-clo-val").textContent = Math.round(state.clo);
    $("mp-cli-val").textContent = Math.round(state.cli);
    $("mp-pna-val").textContent = state.pna < 0.1 ? state.pna.toFixed(3) : state.pna < 10 ? state.pna.toFixed(2) : state.pna.toFixed(0);
    $("mp-pcl-val").textContent = state.pcl.toFixed(2);
    $("mp-t-val").textContent = state.t.toFixed(1);
  }
  function update() {
    var v = {
      ek: nernst(1, state.ko, state.ki, state.t),
      ena: nernst(1, state.nao, state.nai, state.t),
      ecl: nernst(-1, state.clo, state.cli, state.t),
      vm: ghk(state),
    };
    $("mp-vm").textContent = fmt(v.vm);
    $("mp-ek").textContent = fmt(v.ek);
    $("mp-ena").textContent = fmt(v.ena);
    $("mp-ecl").textContent = fmt(v.ecl);
    labels();
    draw(v);
    $("mp-caption").textContent = pick(CAPTION[preset] || CAPTION.custom);
    document.querySelectorAll(".mp-preset").forEach(function (b) {
      b.classList.toggle("is-active", b.dataset.preset === preset);
      b.classList.toggle("hh-btn--ghost", b.dataset.preset !== preset);
    });
  }
  function applyPreset(name) {
    state = Object.assign({}, DEFAULTS, PRESETS[name] || {});
    preset = name;
    syncSliders();
    update();
  }

  KEYS.forEach(function (k) {
    $("mp-" + k).addEventListener("input", function (e) {
      var val = parseFloat(e.target.value);
      state[k] = k === "pna" ? pnaFromSlider(val) : val;
      preset = "custom";
      update();
    });
  });
  document.querySelectorAll(".mp-preset").forEach(function (b) {
    b.addEventListener("click", function () { applyPreset(b.dataset.preset); });
  });
  $("mp-reset").addEventListener("click", function () { applyPreset("rest"); });

  var prev = window.__neyronAfterSetLang;
  window.__neyronAfterSetLang = function () {
    if (typeof prev === "function") prev.apply(this, arguments);
    update();
  };
  new MutationObserver(update).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "lang"] });

  var rt;
  window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(update, 120); });
  applyPreset("rest");
})();
