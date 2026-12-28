// Builds search-index.json for the site-wide search (search.js).
// Run from the repo root: node _gen-search.mjs
import vm from "vm";
import fs from "fs";

function load(f) {
  const w = {};
  const ctx = { window: w, document: {}, navigator: {}, console };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(f, "utf8"), ctx);
  return Object.assign({}, ctx, w);
}
const clean = (s) => String(s || "").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();
const cut = (s, n = 140) => { s = clean(s); return s.length > n ? s.slice(0, s.lastIndexOf(" ", n)) + "…" : s; };
const bi = (o) => (o && typeof o === "object" ? { en: clean(o.en), az: clean(o.az || o.en) } : { en: clean(o), az: clean(o) });
const out = [];
const seen = new Set();
function add(k, t, u, d, a) {
  const key = k + "|" + t.en.toLowerCase() + "|" + u.split("?")[0];
  if (seen.has(key)) return;
  seen.add(key);
  const e = { k, t, u };
  if (d && (d.en || d.az)) e.d = { en: cut(d.en), az: cut(d.az || d.en) };
  if (a && a.length) e.a = [...new Set(a.map((x) => clean(x).toLowerCase()).filter(Boolean))].join(" | ");
  out.push(e);
}

/* 1. Pages from the sitemap */
const locs = [...fs.readFileSync("sitemap.xml", "utf8").matchAll(/<loc>https:\/\/axon\.az\/([^<]*)<\/loc>/g)].map((m) => m[1]);
for (const loc of locs) {
  const f = loc === "" ? "index.html" : loc.endsWith("/") ? loc + "index.html" : loc;
  if (!fs.existsSync(f)) continue;
  const h = fs.readFileSync(f, "utf8");
  const h1 = h.match(/<h1[^>]*data-en="([^"]*)"[^>]*data-az="([^"]*)"/) || h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1] || loc;
  const t = h1 && h1[2] !== undefined ? { en: clean(h1[1]), az: clean(h1[2]) } : { en: clean((h1 && h1[1]) || title.split(/ — | \| /)[0]), az: clean((h1 && h1[1]) || title.split(/ — | \| /)[0]) };
  if (!t.en) t.en = t.az = clean(title.split(" — ")[0]);
  const after = h1 ? h.slice(h.indexOf(h1[0]) + h1[0].length) : h;
  const lead = after.match(/<p[^>]*data-en="([^"]{40,})"[^>]*data-az="([^"]*)"/) || h.match(/class="[^"]*lead[^"]*"[^>]*data-en="([^"]*)"[^>]*data-az="([^"]*)"/);
  const desc = (h.match(/<meta\s+name="description"\s+content="([^"]*)"/) || [])[1] || "";
  const d = lead ? { en: lead[1], az: lead[2] } : { en: desc, az: desc };
  add("page", t, "/" + loc, d, [title]);
}

/* 2. Lessons */
for (const L of load("brain-bee-lessons-data.js").BB_LESSONS) {
  if (!L.body || !L.body.length) continue;
  const first = L.body.find((b) => b.type === "p");
  add("lesson", bi(L.title), "/brain-bee-lessons.html?lesson=" + L.id, first ? bi(first.text) : bi(L.chapterTitle), [L.chapterTitle.en, L.chapterTitle.az]);
}

/* 3. 3D structures */
const VIEWER_PAGE = (v) => (fs.existsSync(v + "/index.html") ? "/" + v + "/" : "/brain-bee-anatomy.html?viewer=" + v);
for (const s of load("brain-bee-structures.js").BB_STRUCTURES) {
  add("3d", bi(s.name), VIEWER_PAGE(s.viewer) + (fs.existsSync(s.viewer + "/index.html") && s.viewer !== "cerebral-cortex" ? "?s=" + encodeURIComponent(s.mesh) : ""), bi(s.note), [...(s.accept?.en || []), ...(s.accept?.az || [])]);
}

/* 4. MRI structures */
const MRI = load("mri/data.js").AXON_MRI.S;
for (const [id, s] of Object.entries(MRI)) add("mri", { en: s.en, az: s.az }, "/mri/?s=" + id, { en: s.ien, az: s.iaz });

/* 5. Brainstem and cord section structures */
const bss = load("brainstem-sections/structures.js").BSS_STRUCT;
const levels = load("brainstem-sections/levels.js").BSS_LEVELS;
const firstLevel = {};
for (const L of levels) for (const s of L.s) if (!firstLevel[s.id]) firstLevel[s.id] = L.id;
for (const [id, s] of Object.entries(bss)) {
  if (!firstLevel[id]) continue;
  add("section", bi(s.n), "/brainstem-sections/?level=" + firstLevel[id] + "&s=" + id, bi(s.fn), [s.la || ""]);
}

/* 6. Real specimens */
for (const sp of load("specimens/data.js").SPEC) for (const p of sp.p) add("specimen", { en: p.en, az: p.az }, "/specimens/?s=" + sp.id, bi(sp.t), p.a || []);

/* 7. Cord syndromes, arteries, cranial nerve cases, histology, CT */
for (const c of load("cord-syndromes/data.js").CORD_SYN) add("case", bi(c.n), "/cord-syndromes/?s=" + c.id, bi(c.lvl), []);
for (const a of load("blood-supply/data.js").BS_ART) add("artery", bi(a.n), "/blood-supply/?a=" + a.id, bi(a.terr));
const CN = load("cn-drill/data.js");
for (const r of CN.CN_REFLEX) add("case", bi(r.n), "/cn-drill/", { en: r.aff.en + " → " + r.eff.en, az: r.aff.az + " → " + r.eff.az });
for (const c of CN.CN_CASES) add("case", bi(c.a), "/cn-drill/?mode=cq", bi(c.s));
const H = load("brain-bee-histology-data.js").AXON_HISTO;
for (const s of H.slides) add("histo", bi(s.name), "/brain-bee-histology.html", bi(s.where));
const CT = load("ct/data.js").AXON_CT;
const CTI = load("ct/img.js").AXON_CT_IMG;
for (const im of CTI) { const c = CT.cases[im.id]; if (c) add("ct", bi(c.t), "/ct/#case=" + im.id, bi(c.sum), [CT.types[im.type].en, CT.types[im.type].az]); }

/* Order: pages first, then the rest */
const ORDER = ["page", "lesson", "ct", "case", "artery", "mri", "section", "3d", "specimen", "histo"];
out.sort((a, b) => ORDER.indexOf(a.k) - ORDER.indexOf(b.k));
fs.writeFileSync("search-index.json", JSON.stringify(out));
const by = {};
out.forEach((e) => (by[e.k] = (by[e.k] || 0) + 1));
console.log(out.length, by, (fs.statSync("search-index.json").size / 1024).toFixed(0) + " KB");
