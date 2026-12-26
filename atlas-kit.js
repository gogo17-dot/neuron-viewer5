/* Shared tools for the 3D atlas viewers: a searchable structure list, a reset-view button,
   tighter framing of the whole model on load, and ?s=<structure> deep links.
   Each viewer calls attachKit(scene, structuresData, { onReset }) after creating its scene. */
import * as THREE from "three";

const lang = () => (document.documentElement.getAttribute("lang") === "az" ? "az" : "en");
const T = {
  list: ["Structures", "Strukturlar"], reset: ["Reset view", "Görünüşü sıfırla"], find: ["Find a structure…", "Struktur tap…"],
  none: ["No match.", "Uyğun gəlmir."], close: ["Close", "Bağla"], count: ["structures", "struktur"]
};
const tx = (k) => T[k][lang() === "az" ? 1 : 0];
const MAP = { "ə": "e", "ı": "i", "ş": "s", "ç": "c", "ğ": "g", "ö": "o", "ü": "u", "i̇": "i" };
const norm = (s) => String(s || "").toLowerCase().replace(/[əışçğöü]/g, (c) => MAP[c] || c).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
function nice(s) {
  s = String(s || "").trim();
  if (!s || s !== s.toUpperCase()) return s;
  const out = s.split(/(\s+|[()\-/,])/).map((w) => (/^[IVX]+$/.test(w) || /^[A-Z]{1,3}\d*$/.test(w) && /\d/.test(w) ? w : w.charAt(0) + w.slice(1).toLowerCase())).join("");
  return out.charAt(0).toUpperCase() + out.slice(1);
}
function css() {
  if (document.getElementById("axk-css")) return;
  const s = document.createElement("style");
  s.id = "axk-css";
  s.textContent =
    ".axk-bar{position:fixed;left:14px;bottom:14px;z-index:40;display:flex;gap:8px}" +
    ".axk-b{display:inline-flex;align-items:center;gap:6px;padding:8px 12px;border-radius:10px;border:1px solid var(--border);background:var(--nav-bg,rgba(2,8,16,.88));color:var(--text);font:600 .8rem Inter,system-ui,sans-serif;cursor:pointer;backdrop-filter:blur(6px)}" +
    ".axk-b:hover,.axk-b.is-on{border-color:var(--accent);color:var(--accent)}.axk-b svg{width:15px;height:15px}" +
    ".axk-p{position:fixed;left:14px;bottom:62px;z-index:41;width:300px;max-height:min(60vh,520px);display:flex;flex-direction:column;border:1px solid var(--border);border-radius:12px;background:var(--card-bg,#070d14);color:var(--text);box-shadow:0 14px 40px rgba(0,0,0,.45);overflow:hidden}" +
    ".axk-p[hidden]{display:none}" +
    ".axk-in{margin:10px;padding:8px 10px;border-radius:8px;border:1px solid var(--border);background:transparent;color:var(--text);font:500 .9rem Inter,system-ui,sans-serif;outline:0}" +
    ".axk-in:focus{border-color:var(--accent)}" +
    ".axk-l{overflow-y:auto;padding:0 6px 8px}" +
    ".axk-i{display:block;width:100%;text-align:left;padding:7px 9px;border:0;border-radius:7px;background:transparent;color:var(--text);font:500 .86rem Inter,system-ui,sans-serif;cursor:pointer}" +
    ".axk-i:hover{background:var(--card-bg-hover,rgba(255,255,255,.05))}.axk-i.is-on{color:var(--accent);font-weight:700}" +
    ".axk-n{padding:6px 12px 10px;font-size:.78rem;color:var(--text-muted)}" +
    "@media(max-width:640px){.axk-bar{left:10px;bottom:10px}.axk-p{left:8px;right:8px;width:auto;bottom:56px;max-height:55vh}}";
  document.head.appendChild(s);
}
const ICON_LIST = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>';
const ICON_RESET = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>';

function boxOf(obj) { return new THREE.Box3().setFromObject(obj, true); }
function fit(scene, box, animate, minD) {
  const cam = scene.camera, ctl = scene.controls;
  const c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3());
  const tanHalf = Math.tan((cam.fov * Math.PI) / 360), aspect = cam.aspect || 1;
  const d = Math.max(s.y / 2 / tanHalf, s.x / 2 / (tanHalf * aspect), Math.max(s.x, s.y, s.z) * 0.6) * (minD ? 1.18 : 1.32) + s.z / 2;
  const dd = Math.max(d, minD || 0);
  const dir = new THREE.Vector3(0.18, 0.12, 1).normalize();
  if (minD && window.matchMedia('(max-width:640px)').matches) {
    /* phones: the info card covers the lower half, so lift the structure into the upper part */
    const up = cam.up.clone().normalize();
    c.addScaledVector(up, -2 * dd * tanHalf * 0.2);
  }
  const to = c.clone().addScaledVector(dir, dd);
  ctl.minDistance = Math.min(dd * 0.2, d * 0.5); ctl.maxDistance = Math.max(dd * 4, (minD || 0) * 3);
  cam.near = Math.max(dd / 1000, 0.001); cam.far = dd * 20; cam.updateProjectionMatrix();
  if (!animate) { ctl.target.copy(c); cam.position.copy(to); ctl.update(); return; }
  const p0 = cam.position.clone(), t0 = ctl.target.clone(), start = performance.now();
  (function step(now) {
    const k = Math.min(1, (now - start) / 450), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    cam.position.lerpVectors(p0, to, e); ctl.target.lerpVectors(t0, c, e); ctl.update();
    if (k < 1) requestAnimationFrame(step);
  })(start);
}
/* The whole model, ignoring structures that stick far out (e.g. long cord tracts below the brainstem). */
function coreBox(scene, keys) {
  const boxes = [];
  keys.forEach((k) => { const e = scene.structures.get(k); if (e && e.root && e.root.visible !== false) { const b = boxOf(e.root); if (!b.isEmpty()) boxes.push(b); } });
  if (!boxes.length) return boxOf(scene.assemblyRoot || scene.scene);
  const all = new THREE.Box3(); boxes.forEach((b) => all.union(b));
  if (boxes.length < 6) return all;
  const q = (arr, p) => { const a = arr.slice().sort((x, y) => x - y); return a[Math.min(a.length - 1, Math.max(0, Math.round(p * (a.length - 1))))]; };
  const out = all.clone();
  ["x", "y", "z"].forEach((ax) => {
    const lo = q(boxes.map((b) => b.min[ax]), 0.15), hi = q(boxes.map((b) => b.max[ax]), 0.85);
    const span = all.max[ax] - all.min[ax], core = hi - lo;
    if (core > 0 && span > core * 1.6) { out.min[ax] = Math.max(all.min[ax], lo - core * 0.08); out.max[ax] = Math.min(all.max[ax], hi + core * 0.08); }
  });
  return out;
}

export function attachKit(scene, DATA, opts = {}) {
  if (!scene || !DATA) return;
  css();
  const listOn = opts.list !== false;
  const keysAll = () => [...scene.structures.keys()].filter((k) => DATA[k] && DATA[k].title);
  const name = (k) => { const d = DATA[k] || {}; return nice(lang() === "az" && d.titleAz ? d.titleAz : d.title || k); };
  let home = null, homeDist = 0, current = null;
  const emits = /emit/.test(String(scene.selectStructure));

  function open(k) {
    if (!scene.structures.has(k)) return;
    current = k;
    if (emits) scene.selectStructure(k, { frame: false, emit: true });
    else {
      scene.selectStructure(k);
      scene.onSelect && scene.onSelect(Object.assign({ key: k }, DATA[k]));
    }
    const e = scene.structures.get(k);
    if (e && e.root) fit(scene, boxOf(e.root), true, homeDist * 0.7);
    renderList();
    try { const u = new URL(location.href); u.searchParams.set("s", k); history.replaceState(null, "", u); } catch (e) {}
  }
  function reset() {
    current = null;
    scene.clearSelection && scene.clearSelection();
    opts.onReset && opts.onReset();
    if (home) fit(scene, home, true);
    renderList();
    try { const u = new URL(location.href); u.searchParams.delete("s"); history.replaceState(null, "", u); } catch (e) {}
  }

  const bar = document.createElement("div");
  bar.className = "axk-bar";
  bar.innerHTML = (listOn ? '<button type="button" class="axk-b" data-a="list" aria-expanded="false">' + ICON_LIST + "<span></span></button>" : "") +
    '<button type="button" class="axk-b" data-a="reset">' + ICON_RESET + "<span></span></button>";
  const panel = document.createElement("div");
  panel.className = "axk-p"; panel.hidden = true;
  panel.innerHTML = '<input class="axk-in" type="search" autocomplete="off" spellcheck="false" /><div class="axk-l" role="listbox"></div><div class="axk-n"></div>';
  const host = document.getElementById("app") || document.body;
  host.appendChild(bar); if (listOn) host.appendChild(panel);
  const inp = panel.querySelector(".axk-in"), list = panel.querySelector(".axk-l"), note = panel.querySelector(".axk-n");
  const lb = bar.querySelector('[data-a="list"]'), rb = bar.querySelector('[data-a="reset"]');

  function labels() {
    if (lb) lb.querySelector("span").textContent = tx("list");
    rb.querySelector("span").textContent = tx("reset");
    inp.placeholder = tx("find");
  }
  function renderList() {
    if (!listOn || panel.hidden) return;
    const q = norm(inp.value);
    const keys = keysAll().map((k) => [k, name(k)]).filter((x) => !q || norm(x[1] + " " + (DATA[x[0]].title || "") + " " + (DATA[x[0]].titleAz || "")).indexOf(q) >= 0)
      .sort((a, b) => a[1].localeCompare(b[1], lang() === "az" ? "az" : "en"));
    list.innerHTML = keys.map((x) => '<button type="button" class="axk-i' + (x[0] === current ? " is-on" : "") + '" data-k="' + x[0].replace(/"/g, "&quot;") + '">' + x[1].replace(/</g, "&lt;") + "</button>").join("");
    note.textContent = keys.length ? keys.length + " " + tx("count") : tx("none");
  }
  if (lb) lb.addEventListener("click", () => {
    panel.hidden = !panel.hidden; lb.classList.toggle("is-on", !panel.hidden); lb.setAttribute("aria-expanded", String(!panel.hidden));
    if (!panel.hidden) { renderList(); if (window.matchMedia("(min-width:641px)").matches) inp.focus(); }
  });
  rb.addEventListener("click", reset);
  inp.addEventListener("input", renderList);
  inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { const b = list.querySelector(".axk-i"); if (b) b.click(); } if (e.key === "Escape") lb.click(); });
  list.addEventListener("click", (e) => {
    const b = e.target.closest(".axk-i"); if (!b) return;
    open(b.dataset.k);
    if (window.matchMedia("(max-width:640px)").matches) { panel.hidden = true; lb.classList.remove("is-on"); }
  });
  labels();
  new MutationObserver(() => { labels(); renderList(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  /* when every model has loaded: frame the core, then honour ?s= */
  const started = performance.now();
  (function wait() {
    const banner = document.getElementById("loading-banner");
    const ready = scene.structures && scene.structures.size > 0 && (!banner || banner.hidden) && (scene.loadedCount === undefined || scene.loadedCount > 0);
    if (!ready && performance.now() - started < 60000) { setTimeout(wait, 250); return; }
    setTimeout(() => {
      try {
        home = coreBox(scene, keysAll());
        { const sz = home.getSize(new THREE.Vector3()), th = Math.tan((scene.camera.fov * Math.PI) / 360); homeDist = Math.max(sz.y / 2 / th, sz.x / 2 / (th * (scene.camera.aspect || 1))) * 1.32 + sz.z / 2; }
        const want = new URLSearchParams(location.search).get("s");
        if (want && scene.structures.has(want)) open(want);
        else fit(scene, home, false);
        if (scene.saveHomeView) scene.saveHomeView();
      } catch (e) {}
    }, 120);
  })();
  window.__axonAtlas = { scene, open, reset };
}
