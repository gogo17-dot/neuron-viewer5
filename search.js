/* Site-wide search. Loaded by page-base.js on every page. Adds a search button to the nav;
   the index (search-index.json, built by _gen-search.mjs) is fetched on first use. */
(function () {
  "use strict";
  if (window.__axonSearch) return;
  window.__axonSearch = true;
  var IDX = null, loading = null, open = false, sel = 0, rows = [];
  var lang = function () { return document.documentElement.getAttribute("lang") === "az" ? "az" : "en"; };
  var K = {
    page: ["Page", "Səhifə"], lesson: ["Lesson", "Dərs"], ct: ["Head CT", "Baş KT-si"], "case": ["Case", "Hal"], artery: ["Artery", "Arteriya"],
    mri: ["MRI", "MRT"], section: ["Section", "Kəsik"], "3d": ["3D atlas", "3D atlas"], specimen: ["Real brain", "Real beyin"], histo: ["Histology", "Histologiya"]
  };
  var ORDER = ["page", "lesson", "ct", "case", "artery", "mri", "3d", "section", "specimen", "histo"];
  var TX = {
    ph: ["Search AXON: thalamus, Wallenberg, subdural…", "AXON-da axtar: talamus, Vallenberq, subdural…"],
    none: ["Nothing found. Try another word, in English or Azerbaijani.", "Heç nə tapılmadı. Başqa söz yoxla, ingiliscə və ya azərbaycanca."],
    hint: ["Search pages, lessons, cases and hundreds of brain structures across the MRI, 3D atlases, sections and real specimens.", "Səhifələri, dərsləri, halları və MRT, 3D atlaslar, kəsiklər və real preparatlardakı yüzlərlə beyin strukturunu axtar."],
    load: ["Loading…", "Yüklənir…"], also: ["Also in:", "Həmçinin:"], btn: ["Search", "Axtar"], close: ["Close", "Bağla"]
  };
  var tx = function (k) { return TX[k][lang() === "az" ? 1 : 0]; };
  var MAP = { "ə": "e", "ı": "i", "ş": "s", "ç": "c", "ğ": "g", "ö": "o", "ü": "u", "İ": "i" };
  function norm(s) {
    return String(s || "").toLowerCase().replace(/[əışçğöüİ]/g, function (c) { return MAP[c] || c; })
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function css() {
    var s = document.createElement("style");
    s.textContent =
      ".axs-btn{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:8px;border:1px solid var(--border);background:transparent;color:var(--text);cursor:pointer;padding:0}" +
      ".axs-btn:hover{border-color:var(--accent);color:var(--accent)}.axs-btn svg{width:17px;height:17px}" +
      ".axs-ov{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.55);backdrop-filter:blur(3px);display:flex;justify-content:center;align-items:flex-start;padding:8vh 12px 12px}" +
      ".axs-box{width:100%;max-width:640px;max-height:82vh;display:flex;flex-direction:column;background:var(--card-bg,#070d14);color:var(--text);border:1px solid var(--border);border-radius:14px;box-shadow:0 20px 60px rgba(0,0,0,.5);overflow:hidden}" +
      ".axs-top{display:flex;gap:.5rem;align-items:center;padding:.7rem .8rem;border-bottom:1px solid var(--border)}" +
      ".axs-top svg{width:18px;height:18px;flex:none;color:var(--text-muted)}" +
      ".axs-in{flex:1;min-width:0;background:transparent;border:0;outline:0;color:var(--text);font:500 1.02rem Inter,system-ui,sans-serif;padding:.3rem 0}" +
      ".axs-x{border:1px solid var(--border);background:transparent;color:var(--text-muted);border-radius:7px;font:600 .72rem Inter,system-ui,sans-serif;padding:.3rem .5rem;cursor:pointer}" +
      ".axs-list{overflow-y:auto;padding:.35rem;margin:0;list-style:none}" +
      ".axs-r{display:block;padding:.55rem .65rem;border-radius:9px;text-decoration:none;color:var(--text);cursor:pointer}" +
      ".axs-r.is-sel{background:var(--card-bg-hover,rgba(255,255,255,.05));outline:1px solid var(--accent)}" +
      ".axs-t{font-weight:600;font-size:.95rem}.axs-k{display:inline-block;margin-left:.45rem;font-size:.68rem;letter-spacing:.05em;text-transform:uppercase;color:var(--accent);border:1px solid var(--border);border-radius:5px;padding:.05rem .35rem;vertical-align:2px}" +
      ".axs-d{font-size:.82rem;color:var(--text-muted);line-height:1.4;margin-top:.15rem}" +
      ".axs-also{font-size:.76rem;color:var(--text-muted);margin-top:.3rem}.axs-also a{color:var(--accent);text-decoration:none;margin-left:.4rem;border-bottom:1px dotted currentColor}" +
      ".axs-msg{padding:1rem;font-size:.88rem;color:var(--text-muted);line-height:1.5}" +
      ".axs-t mark{background:none;color:var(--accent)}" +
      "@media(max-width:640px){.axs-ov{padding:0}.axs-box{max-width:none;max-height:none;height:100%;border-radius:0;border:0}}";
    document.head.appendChild(s);
  }
  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>';

  function button() {
    var tools = document.querySelector(".nav-tools");
    if (!tools || tools.querySelector(".axs-btn")) return;
    css();
    var b = document.createElement("button");
    b.type = "button"; b.className = "axs-btn"; b.innerHTML = ICON;
    b.setAttribute("aria-label", tx("btn")); b.title = tx("btn") + " (/)";
    b.addEventListener("click", show);
    tools.insertBefore(b, tools.firstChild);
  }
  function fetchIdx() {
    if (IDX) return Promise.resolve(IDX);
    if (!loading) loading = fetch("/search-index.json?v=1").then(function (r) { return r.json(); }).then(function (d) {
      d.forEach(function (e) {
        e._t = norm(e.t.en) + " " + norm(e.t.az);
        e._a = norm(e.a || "");
        e._d = e.d ? norm(e.d.en) + " " + norm(e.d.az) : "";
        e._te = norm(e.t.en);
      });
      IDX = d; return d;
    });
    return loading;
  }
  function score(e, toks, q) {
    var s = 0;
    for (var i = 0; i < toks.length; i++) {
      var t = toks[i], wt = " " + e._t, wa = " " + e._a;
      if (wt.indexOf(" " + t) >= 0) s += 10;
      else if (e._t.indexOf(t) >= 0) s += 5;
      else if (wa.indexOf(" " + t) >= 0) s += 6;
      else if (e._a.indexOf(t) >= 0) s += 3;
      else if (t.length > 2 && e._d.indexOf(t) >= 0) s += 1.5;
      else return 0;
    }
    if (e._te === q || norm(e.t.az) === q) s += 40;
    else if (e._te.indexOf(q) === 0 || norm(e.t.az).indexOf(q) === 0) s += 15;
    s += (10 - ORDER.indexOf(e.k)) * 0.15;
    if (e.k === "page") s += 2;
    return s;
  }
  function search(q) {
    var n = norm(q); if (!n) return [];
    var toks = n.split(" "), hits = [];
    IDX.forEach(function (e) { var s = score(e, toks, n); if (s > 0) hits.push([s, e]); });
    hits.sort(function (a, b) { return b[0] - a[0]; });
    /* merge the same structure across tools into one row */
    var groups = [], byName = {};
    hits.forEach(function (h) {
      var e = h[1], key = e.k === "page" || e.k === "lesson" ? e.u : e._te.replace(/\b(left|right)\b/g, "").replace(/\s+/g, " ").trim();
      var g = byName[key];
      if (!g) { g = byName[key] = { main: e, s: h[0], also: [] }; groups.push(g); }
      else if (g.main.u !== e.u && !g.also.some(function (x) { return x.k === e.k; })) g.also.push(e);
    });
    return groups.slice(0, 30);
  }
  function hl(text, toks) {
    var h = esc(text);
    toks.forEach(function (t) { if (t.length < 2) return; var re = new RegExp("(^|[\\s(])(" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "i"); h = h.replace(re, "$1<mark>$2</mark>"); });
    return h;
  }
  var ov, inp, list;
  function render() {
    var q = inp.value, L = lang();
    if (!IDX) { list.innerHTML = '<li class="axs-msg">' + tx("load") + "</li>"; return; }
    if (!norm(q)) { rows = []; list.innerHTML = '<li class="axs-msg">' + tx("hint") + "</li>"; return; }
    rows = search(q); sel = 0;
    if (!rows.length) { list.innerHTML = '<li class="axs-msg">' + tx("none") + "</li>"; return; }
    var toks = norm(q).split(" ");
    list.innerHTML = rows.map(function (g, i) {
      var e = g.main, d = e.d ? e.d[L] : "";
      var also = g.also.length ? '<div class="axs-also">' + tx("also") + g.also.map(function (x) { return '<a href="' + esc(x.u) + '">' + esc(K[x.k][L === "az" ? 1 : 0]) + "</a>"; }).join("") + "</div>" : "";
      return '<li><a class="axs-r' + (i === 0 ? " is-sel" : "") + '" href="' + esc(e.u) + '" data-i="' + i + '" role="option"><div class="axs-t">' + hl(e.t[L], toks) + '<span class="axs-k">' + esc(K[e.k][L === "az" ? 1 : 0]) + "</span></div>" + (d ? '<div class="axs-d">' + esc(d) + "</div>" : "") + "</a>" + also + "</li>";
    }).join("");
  }
  function move(d) {
    if (!rows.length) return;
    sel = (sel + d + rows.length) % rows.length;
    var all = list.querySelectorAll(".axs-r");
    all.forEach(function (a, i) { a.classList.toggle("is-sel", i === sel); });
    all[sel].scrollIntoView({ block: "nearest" });
  }
  function build() {
    ov = document.createElement("div");
    ov.className = "axs-ov"; ov.hidden = true;
    ov.innerHTML = '<div class="axs-box" role="dialog" aria-modal="true" aria-label="Search"><div class="axs-top">' + ICON +
      '<input class="axs-in" type="search" autocomplete="off" spellcheck="false" /><button type="button" class="axs-x">Esc</button></div><ul class="axs-list" role="listbox"></ul></div>';
    document.body.appendChild(ov);
    inp = ov.querySelector(".axs-in"); list = ov.querySelector(".axs-list");
    ov.addEventListener("click", function (e) { if (e.target === ov) hide(); });
    ov.querySelector(".axs-x").addEventListener("click", hide);
    inp.addEventListener("input", render);
    inp.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
      else if (e.key === "Enter") { var a = list.querySelectorAll(".axs-r")[sel]; if (a) { e.preventDefault(); location.href = a.getAttribute("href"); } }
    });
    list.addEventListener("click", function (e) { var a = e.target.closest("a"); if (a && a.getAttribute("href").indexOf("#") >= 0) setTimeout(hide, 0); });
  }
  function show() {
    if (!ov) build();
    inp.placeholder = tx("ph"); ov.querySelector(".axs-x").setAttribute("aria-label", tx("close"));
    ov.hidden = false; open = true; document.documentElement.style.overflow = "hidden";
    inp.focus(); inp.select(); render();
    fetchIdx().then(render, function () { list.innerHTML = '<li class="axs-msg">' + tx("none") + "</li>"; });
    try { var nt = document.getElementById("nav-toggle"); if (nt) nt.checked = false; } catch (e) {}
  }
  function hide() { if (!ov) return; ov.hidden = true; open = false; document.documentElement.style.overflow = ""; }
  document.addEventListener("keydown", function (e) {
    if (open && e.key === "Escape") { hide(); return; }
    var tag = (e.target.tagName || "").toUpperCase();
    if (open || /INPUT|TEXTAREA|SELECT/.test(tag) || e.target.isContentEditable) return;
    if (e.key === "/" || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) { e.preventDefault(); show(); }
  });
  window.addEventListener("hashchange", function () { if (open) hide(); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", button); else button();
  window.AXON_SEARCH = { open: show };
})();
