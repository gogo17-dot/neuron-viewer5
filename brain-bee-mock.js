// Full Brain Bee mock: the four IBB rounds back to back, one score report.
// Written (block clock) -> neuroanatomy practical (typed, timed stations) ->
// neurohistology (typed, timed stations) -> patient diagnosis (order tests,
// type the disease). Everything comes from practice-data.js, so the mock grows
// with the bank. Progress is saved after every answer so a locked phone or a
// closed tab loses nothing.
import { questions, diagnosisCases } from "./practice-data.js"
import { normalizeAnswer, levenshtein, createLocalStorageAdapter, recordAttempt, applyReview } from "./practice-engine.js"

const RUN_KEY = "axon_mock_run_v1"
const HIST_KEY = "axon_mock_history_v1"
const adapter = createLocalStorageAdapter()

const SECTIONS = [
  { id: "written", kind: "mcq", mode: "block", count: 40, secs: 20 * 60 },
  { id: "anatomy", kind: "typed", mode: "station", count: 12, secs: 60 },
  { id: "histo", kind: "typed", mode: "station", count: 6, secs: 60 },
  { id: "dx", kind: "dx", mode: "station", count: 2, secs: 5 * 60 },
]

const UI = {
  introLead: {
    en: "All four IBB rounds in one sitting, scored together. About 50 minutes. You can rest between rounds: the clock only runs inside a round.",
    az: "IBB-nin dörd turu bir oturuşda, birlikdə qiymətləndirilir. Təxminən 50 dəqiqə. Turlar arasında dincələ bilərsən: saat yalnız turun içində işləyir.",
  },
  start: { en: "Start the mock", az: "Sınağa başla" },
  startRound: { en: "Start round", az: "Tura başla" },
  round: { en: "Round", az: "Tur" },
  of: { en: "of", az: "/" },
  q: { en: "Question", az: "Sual" },
  station: { en: "Station", az: "Stansiya" },
  case: { en: "Case", az: "Hal" },
  answered: { en: "answered", az: "cavablandı" },
  back: { en: "Back", az: "Geri" },
  next: { en: "Next", az: "Növbəti" },
  submit: { en: "Submit", az: "Təsdiqlə" },
  skip: { en: "Skip", az: "Keç" },
  finishRound: { en: "Finish round", az: "Turu bitir" },
  finishAsk: { en: "Finish this round? You cannot come back to it.", az: "Bu turu bitirmək istəyirsən? Ona qayıda bilməyəcəksən." },
  typeHere: { en: "Type the name", az: "Adını yaz" },
  typeDx: { en: "Type the diagnosis", az: "Diaqnozu yaz" },
  typeHint: {
    en: "English or Azerbaijani. Small typos are fine. Enter submits. When the time runs out, what you typed is submitted.",
    az: "Azərbaycan və ya ingilis dilində. Kiçik hərf səhvləri qəbul olunur. Enter təsdiqləyir. Vaxt bitəndə yazdığın təhvil verilir.",
  },
  history: { en: "History", az: "Tarixçə" },
  presentation: { en: "Examination", az: "Müayinə" },
  orderTests: { en: "Order up to {n} tests", az: "{n} testə qədər sifariş et" },
  report: { en: "Score report", az: "Nəticə hesabatı" },
  overall: { en: "Overall", az: "Ümumi" },
  overallNote: {
    en: "Overall is the average of the four rounds, each counted equally.",
    az: "Ümumi nəticə dörd turun ortalamasıdır, hər tur bərabər sayılır.",
  },
  time: { en: "Time", az: "Vaxt" },
  min: { en: "min", az: "dəq" },
  review: { en: "What you missed", az: "Səhv etdikləriniz" },
  perfect: { en: "Nothing missed in this round.", az: "Bu turda səhv yoxdur." },
  correctIs: { en: "Correct answer", az: "Düzgün cavab" },
  yourAnswer: { en: "Your answer", az: "Sənin cavabın" },
  blank: { en: "left blank", az: "boş buraxıldı" },
  selfMark: { en: "My answer means the same. Count it", az: "Cavabım eyni mənanı verir. Say" },
  selfMarked: { en: "Counted by you", az: "Sən saydın" },
  selfNote: {
    en: "Typed answers are checked against a list of accepted names. If you wrote a correct synonym, count it yourself. Be honest: the judges will not.",
    az: "Yazılı cavablar qəbul olunan adlar siyahısı ilə yoxlanılır. Düzgün sinonim yazmısansa, özün say. Dürüst ol: münsiflər saymayacaq.",
  },
  again: { en: "New mock", az: "Yeni sınaq" },
  mistakes: { en: "Mistake log", az: "Səhv jurnalı" },
  resumeTitle: { en: "Unfinished mock", az: "Bitməmiş sınaq" },
  resumeText: { en: "You stopped part-way through. Pick up where you left off.", az: "Yarımçıq saxlamısan. Qaldığın yerdən davam et." },
  resume: { en: "Resume", az: "Davam et" },
  discard: { en: "Start over", az: "Yenidən başla" },
  past: { en: "Your mocks", az: "Sınaqların" },
  best: { en: "Best", az: "Ən yaxşı" },
  last: { en: "Last", az: "Sonuncu" },
  attempts: { en: "Attempts", az: "Cəhdlər" },
  totalTime: { en: "Total time in mocks", az: "Sınaqlarda ümumi vaxt" },
  timeUp: { en: "Time is up.", az: "Vaxt bitdi." },
  loading: { en: "Loading…", az: "Yüklənir…" },
}

const SEC_TEXT = {
  written: {
    name: { en: "Written test", az: "Yazılı test" },
    rule: {
      en: "40 questions, 20 minutes on one clock. Move freely and change answers. Nothing is marked until the end.",
      az: "40 sual, bir saatda 20 dəqiqə. Sərbəst gəz və cavabları dəyiş. Sona qədər heç nə qiymətləndirilmir.",
    },
  },
  anatomy: {
    name: { en: "Neuroanatomy practical", az: "Neyroanatomiya praktikası" },
    rule: {
      en: "12 stations: real brain specimens and MRI. 60 seconds each. Type the structure the arrow points to. No choices, no going back.",
      az: "12 stansiya: real beyin preparatları və MRT. Hər birinə 60 saniyə. Oxun göstərdiyi strukturun adını yaz. Variant yoxdur, geri qayıtmaq yoxdur.",
    },
  },
  histo: {
    name: { en: "Neurohistology", az: "Neyrohistologiya" },
    rule: {
      en: "6 stations: real micrographs. 60 seconds each. Type what the slide shows.",
      az: "6 stansiya: real mikrofotoşəkillər. Hər birinə 60 saniyə. Preparatda nə göründüyünü yaz.",
    },
  },
  dx: {
    name: { en: "Patient diagnosis", az: "Pasiyent diaqnozu" },
    rule: {
      en: "2 patients, 5 minutes each. Read the history, order up to 3 tests, then type the diagnosis.",
      az: "2 pasiyent, hər birinə 5 dəqiqə. Tarixçəni oxu, 3 testə qədər sifariş et, sonra diaqnozu yaz.",
    },
  },
}

/* ---------- helpers ---------- */

function lang() {
  return document.documentElement.getAttribute("lang") === "az" ? "az" : "en"
}
function pick(v) {
  if (v == null) return ""
  if (typeof v === "object") return v[lang()] || v.en || ""
  return String(v)
}
function t(key, vars) {
  let s = pick(UI[key]) || key
  if (vars) Object.keys(vars).forEach((k) => (s = s.replace("{" + k + "}", vars[k])))
  return s
}
function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}
function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch (e) {
    return fallback
  }
}
function writeJson(key, val) {
  try {
    if (val == null) localStorage.removeItem(key)
    else localStorage.setItem(key, JSON.stringify(val))
  } catch (e) {}
}
function shuffle(list) {
  const out = list.slice()
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}
function clock(secs) {
  const n = Math.max(0, Math.round(secs))
  const m = Math.floor(n / 60)
  const s = n % 60
  return m + ":" + (s < 10 ? "0" + s : s)
}
function root() {
  return document.getElementById("mk-root")
}

const byId = new Map(questions.map((q) => [q.id, q]))
const caseById = new Map(diagnosisCases.map((c) => [c.id, c]))

/* ---------- typed-answer grading ---------- */

// Words that make a bracket a description ("exit of CN XII"), not a synonym.
const NOT_SYNONYM = /\b(exit|cut|with|groove|wall|surface|matter|central part|ilə|çıxışı|kəsilmiş|yatağı|divarı|səth|maddəsi|hissəsi)\b/i
const EXTRA = {
  "medulla oblongata": ["medulla"],
  "uzunsov beyin": ["medulla"],
  "caudate nucleus": ["caudate"],
  "head of the caudate nucleus": ["caudate head", "caudate"],
  "mammillary bodies": ["mammillary body"],
  "cerebellar tonsil": ["tonsil"],
  "optic chiasm": ["chiasma", "optic chiasma"],
  "longitudinal cerebral fissure": ["longitudinal fissure"],
  "corpus callosum": ["callosum"],
  "pons": ["pons varolii"],
}

function variants(text) {
  const out = new Set()
  const add = (s) => {
    const n = normalizeAnswer(s).replace(/^the /, "")
    if (n.length >= 3) out.add(n)
  }
  const s = String(text || "")
  add(s)
  const bare = s.replace(/\s*\([^)]*\)/g, " ").replace(/\s+/g, " ").trim()
  add(bare)
  const m = s.match(/\(([^)]*)\)\s*$/)
  if (m && !NOT_SYNONYM.test(m[1])) m[1].split(",").forEach(add)
  // a bracket in the middle swaps a word: "Anterior (frontal) horn" -> "frontal horn"
  const mid = s.match(/^(.*?)(\S+)\s*\(([^)]*)\)\s+(.+)$/)
  if (mid && !NOT_SYNONYM.test(mid[3])) add(mid[1] + mid[3] + " " + mid[4])
  ;(EXTRA[normalizeAnswer(bare)] || []).forEach(add)
  return [...out]
}

function answerOf(q) {
  const c = (q.choices || []).find((x) => x.id === q.correctChoiceId)
  return c ? c.text : { en: "", az: "" }
}
function acceptedFor(q) {
  const a = answerOf(q)
  return [...new Set([...variants(a.en), ...variants(a.az)])]
}

// Every name used as an answer anywhere in the picture questions. A typo is
// forgiven only if it is not itself another structure ("frontal pole" is never
// a typo for "frontal lobe").
const KNOWN = new Set()
questions.forEach((q) => {
  if (q.moduleId && q.moduleId.startsWith("img-")) {
    ;(q.choices || []).forEach((c) => {
      variants(c.text.en).forEach((v) => KNOWN.add(v))
      variants(c.text.az).forEach((v) => KNOWN.add(v))
    })
  }
})

function tolerance(len) {
  if (len <= 5) return 0
  if (len <= 9) return 1
  return 2
}
function matchTyped(input, accepted, guard) {
  const typed = normalizeAnswer(input).replace(/^the /, "")
  if (!typed) return false
  if (accepted.includes(typed)) return true
  if (guard && KNOWN.has(typed)) return false
  return accepted.some((a) => levenshtein(typed, a) <= Math.min(tolerance(a.length), tolerance(typed.length)))
}

function dxAccepted(item) {
  const q = byId.get(item.id)
  const c = caseById.get(item.id)
  const list = []
  const acc = (q && q.acceptedAnswers) || {}
  ;(acc.en || []).concat(acc.az || []).forEach((s) => list.push(normalizeAnswer(s)))
  if (c && c.correctDisorder) {
    variants(c.correctDisorder.en).forEach((v) => list.push(v))
    variants(c.correctDisorder.az).forEach((v) => list.push(v))
  }
  return [...new Set(list.filter(Boolean))]
}

/* ---------- building a mock ---------- */

function pickWritten() {
  const pool = shuffle(questions.filter((q) => q.type === "mcq" && q.moduleId && !q.moduleId.startsWith("img-")))
  const want = { 1: 18, 2: 16, 3: 6 }
  const perModule = {}
  const out = []
  for (const q of pool) {
    if (out.length >= 40) break
    if (!want[q.tier]) continue
    if ((perModule[q.moduleId] || 0) >= 3) continue
    want[q.tier] -= 1
    perModule[q.moduleId] = (perModule[q.moduleId] || 0) + 1
    out.push(q)
  }
  for (const q of pool) {
    if (out.length >= 40) break
    if (!out.includes(q)) out.push(q)
  }
  return shuffle(out).map((q) => ({ id: q.id, order: shuffle(q.choices.map((c) => c.id)) }))
}

function pickStations(modules, counts) {
  const used = new Set()
  const out = []
  modules.forEach((mod, i) => {
    let n = counts[i]
    for (const q of shuffle(questions.filter((x) => x.moduleId === mod && x.image))) {
      if (!n) break
      const key = normalizeAnswer(answerOf(q).en)
      if (used.has(key)) continue
      used.add(key)
      out.push({ id: q.id })
      n -= 1
    }
  })
  return shuffle(out)
}

function pickCases() {
  const ids = questions.filter((q) => q.type === "diagnosis" && caseById.has(q.id)).map((q) => q.id)
  return shuffle(ids)
    .slice(0, 2)
    .map((id) => ({ id }))
}

function newRun() {
  const items = {
    written: pickWritten(),
    anatomy: pickStations(["img-specimen", "img-mri"], [8, 4]),
    histo: pickStations(["img-histo"], [6]),
    dx: pickCases(),
  }
  const answers = {}
  SECTIONS.forEach((s) => (answers[s.id] = items[s.id].map(() => null)))
  return {
    v: 1,
    startedAt: Date.now(),
    sec: 0,
    phase: "brief", // brief | running | done
    qi: 0,
    endAt: 0,
    items,
    answers,
    tests: [], // tests ordered in the current dx case
    draft: "",
    used: {}, // seconds spent per round
    roundStart: 0,
    self: {}, // self-marked typed answers, "sec:i" -> true
  }
}

/* ---------- state ---------- */

let run = null
let ticker = null
let timedOut = false
let view = "intro" // intro | exam | report

function save() {
  if (run && run.phase !== "done") writeJson(RUN_KEY, run)
}
function sec() {
  return SECTIONS[run.sec]
}
function secItems() {
  return run.items[sec().id]
}

function stopTicker() {
  if (ticker) {
    clearInterval(ticker)
    ticker = null
  }
}
function startTicker() {
  stopTicker()
  ticker = setInterval(tick, 500)
}
function remaining() {
  return Math.max(0, (run.endAt - Date.now()) / 1000)
}
function tick() {
  if (!run || run.phase !== "running") return stopTicker()
  const left = remaining()
  const el = document.getElementById("mk-timer")
  if (el) {
    el.textContent = clock(left)
    el.classList.toggle("is-low", left <= (sec().mode === "block" ? 120 : 10))
  }
  const bar = document.getElementById("mk-timebar")
  if (bar) {
    const total = sec().mode === "block" ? sec().secs : sec().secs
    bar.style.width = Math.max(0, (left / total) * 100) + "%"
  }
  if (left <= 0) {
    timedOut = true
    if (sec().mode === "block") endRound()
    else submitStation(readDraft())
  }
}

function readDraft() {
  const el = document.getElementById("mk-input")
  return el ? el.value : run.draft || ""
}

function startRound() {
  run.phase = "running"
  run.qi = 0
  run.tests = []
  run.draft = ""
  run.roundStart = Date.now()
  run.endAt = Date.now() + sec().secs * 1000
  timedOut = false
  save()
  startTicker()
  render()
  focusInput()
}

function endRound() {
  stopTicker()
  const s = sec()
  run.used[s.id] = Math.round((Date.now() - run.roundStart) / 1000)
  if (s.mode === "block") run.used[s.id] = Math.min(run.used[s.id], s.secs)
  recordRound(s)
  if (run.sec < SECTIONS.length - 1) {
    run.sec += 1
    run.phase = "brief"
    run.qi = 0
    save()
    render()
  } else {
    finishMock()
  }
}

function submitStation(value) {
  const s = sec()
  const items = secItems()
  if (s.kind === "dx") run.answers[s.id][run.qi] = { text: String(value || ""), tests: run.tests.slice() }
  else run.answers[s.id][run.qi] = String(value || "")
  run.draft = ""
  run.tests = []
  if (run.qi < items.length - 1) {
    run.qi += 1
    run.endAt = Date.now() + s.secs * 1000
    timedOut = false
    save()
    render()
    focusInput()
  } else {
    endRound()
  }
}

function toTop() {
  const el = root()
  if (!el) return
  const y = el.getBoundingClientRect().top + window.scrollY - 76
  if (Math.abs(window.scrollY - y) > 8) window.scrollTo({ top: Math.max(0, y) })
}

function focusInput() {
  toTop()
  const el = document.getElementById("mk-input")
  if (el && window.matchMedia && window.matchMedia("(pointer: fine)").matches) el.focus()
}

/* ---------- scoring ---------- */

function isRight(sid, i) {
  const item = run.items[sid][i]
  const a = run.answers[sid][i]
  const s = SECTIONS.find((x) => x.id === sid)
  if (s.kind === "mcq") {
    const q = byId.get(item.id)
    return a != null && q && a === q.correctChoiceId
  }
  if (run.self[sid + ":" + i]) return true
  if (s.kind === "dx") return Boolean(a && matchTyped(a.text, dxAccepted(item), false))
  const q = byId.get(item.id)
  return Boolean(q && a && matchTyped(a, acceptedFor(q), true))
}

function scoreRound(sid) {
  const items = run.items[sid]
  let right = 0
  items.forEach((_, i) => {
    if (isRight(sid, i)) right += 1
  })
  return { right, total: items.length, pct: items.length ? right / items.length : 0 }
}

function scoreAll() {
  const rounds = SECTIONS.map((s) => ({ id: s.id, ...scoreRound(s.id) }))
  const overall = rounds.reduce((m, r) => m + r.pct, 0) / rounds.length
  return { rounds, overall }
}

function recordRound(s) {
  const now = new Date().toISOString()
  run.items[s.id].forEach((item, i) => {
    const a = run.answers[s.id][i]
    if (a == null || a === "") return
    const right = isRight(s.id, i)
    try {
      recordAttempt(adapter, {
        questionId: item.id,
        moduleId: (byId.get(item.id) || {}).moduleId || "",
        correct: right,
        userAnswer: typeof a === "object" ? a.text : String(a),
        secondsTaken: 0,
        timestamp: now,
        source: "mock",
      })
      applyReview(adapter, item.id, right)
    } catch (e) {}
  })
  if (window.BBProgress && window.BBProgress.touchActivity) {
    try {
      window.BBProgress.touchActivity({ correct: scoreRound(s.id).right > 0 })
    } catch (e) {}
  }
}

function finishMock() {
  stopTicker()
  run.phase = "done"
  const sc = scoreAll()
  const secs = Object.values(run.used).reduce((m, x) => m + (x || 0), 0)
  const hist = readJson(HIST_KEY, [])
  hist.push({
    at: Date.now(),
    started: run.startedAt,
    overall: Math.round(sc.overall * 1000) / 10,
    rounds: sc.rounds.map((r) => ({ id: r.id, right: r.right, total: r.total })),
    secs,
  })
  writeJson(HIST_KEY, hist.slice(-50))
  writeJson(RUN_KEY, null)
  run.histIndex = Math.min(hist.length, 50) - 1
  if (window.goatcounter && window.goatcounter.count) {
    try {
      window.goatcounter.count({ path: "mock-finished", title: "Full mock finished", event: true })
    } catch (e) {}
  }
  view = "report"
  render()
  window.scrollTo({ top: 0, behavior: "smooth" })
}

function updateHistoryAfterSelfMark() {
  const hist = readJson(HIST_KEY, [])
  if (run.histIndex == null || !hist[run.histIndex]) return
  const sc = scoreAll()
  hist[run.histIndex].overall = Math.round(sc.overall * 1000) / 10
  hist[run.histIndex].rounds = sc.rounds.map((r) => ({ id: r.id, right: r.right, total: r.total }))
  hist[run.histIndex].self = Object.keys(run.self).length
  writeJson(HIST_KEY, hist)
}

/* ---------- rendering ---------- */

function imgHtml(q) {
  if (!q || !q.image) return ""
  return (
    '<figure class="bb-qimg"><img src="' +
    esc(q.image.src) +
    '" alt="" decoding="async"><figcaption>' +
    esc(pick(q.image.credit)) +
    "</figcaption></figure>"
  )
}

function preloadNext() {
  const items = secItems()
  const next = items[run.qi + 1]
  if (!next) return
  const q = byId.get(next.id)
  if (q && q.image) new Image().src = q.image.src
}

function roundsListHtml(activeIndex) {
  let html = '<ol class="mk-rounds">'
  SECTIONS.forEach((s, i) => {
    const cls = i < activeIndex ? " is-done" : i === activeIndex ? " is-on" : ""
    html +=
      '<li class="mk-rounds__i' +
      cls +
      '"><b>' +
      esc(pick(SEC_TEXT[s.id].name)) +
      "</b><span>" +
      esc(pick(SEC_TEXT[s.id].rule)) +
      "</span></li>"
  })
  return html + "</ol>"
}

function pastHtml() {
  const h = readJson(HIST_KEY, [])
  if (!h.length) return ""
  const best = h.reduce((m, x) => (x.overall > m.overall ? x : m), h[0])
  const last = h[h.length - 1]
  const secs = h.reduce((m, x) => m + (x.secs || 0), 0)
  const hrs = Math.floor(secs / 3600)
  const mins = Math.round((secs % 3600) / 60)
  let html = '<article class="bb-panel"><h2 class="bb-panel__title">' + esc(t("past")) + "</h2>"
  html += '<div class="bb-exam-stats">'
  html += '<p><span class="bb-exam-stats__k">' + esc(t("best")) + '</span><span class="bb-exam-stats__v">' + best.overall + "%</span></p>"
  html += '<p><span class="bb-exam-stats__k">' + esc(t("last")) + '</span><span class="bb-exam-stats__v">' + last.overall + "%</span></p>"
  html += '<p><span class="bb-exam-stats__k">' + esc(t("attempts")) + '</span><span class="bb-exam-stats__v">' + h.length + "</span></p>"
  html +=
    '<p><span class="bb-exam-stats__k">' +
    esc(t("totalTime")) +
    '</span><span class="bb-exam-stats__v">' +
    (hrs ? hrs + " h " : "") +
    mins +
    " " +
    esc(t("min")) +
    "</span></p>"
  html += "</div>"
  const recent = h.slice(-12)
  html += '<div class="bb-exam-trend" role="img" aria-label="' + esc(recent.map((x) => x.overall + "%").join(", ")) + '">'
  recent.forEach((x, i) => {
    html +=
      '<span class="bb-exam-trend__bar' +
      (i === recent.length - 1 ? " is-last" : "") +
      '" style="height:' +
      Math.max(4, x.overall) +
      '%" title="' +
      x.overall +
      '%"></span>'
  })
  return html + "</div></article>"
}

function renderIntro() {
  const saved = readJson(RUN_KEY, null)
  let html = ""
  if (saved && saved.v === 1 && saved.items) {
    const s = SECTIONS[saved.sec] || SECTIONS[0]
    html += '<article class="bb-panel"><h2 class="bb-panel__title">' + esc(t("resumeTitle")) + "</h2>"
    html += '<p class="bb-panel__text">' + esc(t("resumeText")) + "</p>"
    html +=
      '<p class="bb-panel__text"><strong>' +
      esc(t("round")) +
      " " +
      (saved.sec + 1) +
      " " +
      esc(t("of")) +
      " " +
      SECTIONS.length +
      ":</strong> " +
      esc(pick(SEC_TEXT[s.id].name)) +
      "</p>"
    html +=
      '<div class="bb-actions"><button type="button" class="about-action" id="mk-resume">' +
      esc(t("resume")) +
      '</button><button type="button" class="about-action about-action--ghost" id="mk-discard">' +
      esc(t("discard")) +
      "</button></div></article>"
  } else {
    html += '<article class="bb-panel"><p class="bb-panel__text">' + esc(t("introLead")) + "</p>"
    html += roundsListHtml(-1)
    html += '<div class="bb-actions"><button type="button" class="about-action" id="mk-start">' + esc(t("start")) + "</button></div></article>"
  }
  html += pastHtml()
  root().innerHTML = html
  const st = document.getElementById("mk-start")
  if (st) st.addEventListener("click", () => begin(newRun()))
  const rs = document.getElementById("mk-resume")
  if (rs) rs.addEventListener("click", () => begin(saved))
  const ds = document.getElementById("mk-discard")
  if (ds)
    ds.addEventListener("click", () => {
      writeJson(RUN_KEY, null)
      begin(newRun())
    })
}

function begin(r) {
  run = r
  view = "exam"
  if (run.phase === "running") {
    if (remaining() <= 0) {
      // time ran out while away
      if (sec().mode === "block") {
        endRound()
        return
      }
      run.endAt = Date.now() + sec().secs * 1000
    }
    startTicker()
  }
  save()
  render()
  window.scrollTo({ top: 0 })
}

function renderBrief() {
  const s = sec()
  let html = '<article class="bb-panel mk-brief">'
  html += '<p class="mk-kicker">' + esc(t("round")) + " " + (run.sec + 1) + " " + esc(t("of")) + " " + SECTIONS.length + "</p>"
  html += '<h2 class="bb-panel__title">' + esc(pick(SEC_TEXT[s.id].name)) + "</h2>"
  html += '<p class="bb-panel__text">' + esc(pick(SEC_TEXT[s.id].rule)) + "</p>"
  html += '<div class="bb-actions"><button type="button" class="about-action" id="mk-go">' + esc(t("startRound")) + "</button></div>"
  html += "</article>"
  html += roundsListHtml(run.sec)
  root().innerHTML = html
  document.getElementById("mk-go").addEventListener("click", startRound)
}

function toolbar(label, extra) {
  const s = sec()
  return (
    '<div class="bb-toolbar mk-toolbar"><p class="bb-score">' +
    esc(pick(SEC_TEXT[s.id].name)) +
    '</p><p class="bb-score bb-score--muted">' +
    label +
    "</p>" +
    (extra || "") +
    '<p class="bb-score bb-clock"><span class="bb-score__n mk-timer" id="mk-timer">' +
    clock(remaining()) +
    "</span></p></div>" +
    '<div class="mk-timebar"><span id="mk-timebar" style="width:' +
    Math.max(0, (remaining() / s.secs) * 100) +
    '%"></span></div>'
  )
}

function renderWritten() {
  const items = secItems()
  const item = items[run.qi]
  const q = byId.get(item.id)
  const ans = run.answers.written
  const done = ans.filter((a) => a != null).length
  let html = toolbar(
    esc(t("q")) + " " + (run.qi + 1) + " " + esc(t("of")) + " " + items.length,
    '<p class="bb-score bb-score--muted"><span class="bb-score__n">' + done + " / " + items.length + "</span> " + esc(t("answered")) + "</p>",
  )
  html += '<p class="bb-quiz-q">' + esc(pick(q.prompt)) + "</p>"
  html += '<div class="bb-choice-list">'
  item.order.forEach((cid) => {
    const c = q.choices.find((x) => x.id === cid)
    if (!c) return
    html +=
      '<button type="button" class="bb-choice' +
      (ans[run.qi] === cid ? " is-on" : "") +
      '" data-c="' +
      esc(cid) +
      '">' +
      esc(pick(c.text)) +
      "</button>"
  })
  html += "</div>"
  html += '<div class="bb-actions">'
  if (run.qi > 0) html += '<button type="button" class="about-action about-action--ghost" id="mk-back">' + esc(t("back")) + "</button>"
  if (run.qi < items.length - 1) html += '<button type="button" class="about-action" id="mk-next">' + esc(t("next")) + "</button>"
  html += '<button type="button" class="about-action about-action--ghost" id="mk-end">' + esc(t("finishRound")) + "</button>"
  html += "</div>"
  html += '<nav class="mk-nav" aria-label="' + esc(t("q")) + '">'
  items.forEach((_, i) => {
    html +=
      '<button type="button" class="mk-nav__b' +
      (ans[i] != null ? " is-done" : "") +
      (i === run.qi ? " is-on" : "") +
      '" data-go="' +
      i +
      '">' +
      (i + 1) +
      "</button>"
  })
  html += "</nav>"
  root().innerHTML = html
  root()
    .querySelectorAll(".bb-choice")
    .forEach((b) =>
      b.addEventListener("click", () => {
        ans[run.qi] = b.getAttribute("data-c")
        save()
        render()
      }),
    )
  root()
    .querySelectorAll(".mk-nav__b")
    .forEach((b) =>
      b.addEventListener("click", () => {
        run.qi = parseInt(b.getAttribute("data-go"), 10)
        save()
        render()
        toTop()
      }),
    )
  const back = document.getElementById("mk-back")
  if (back)
    back.addEventListener("click", () => {
      run.qi -= 1
      save()
      render()
      toTop()
    })
  const next = document.getElementById("mk-next")
  if (next)
    next.addEventListener("click", () => {
      run.qi += 1
      save()
      render()
      toTop()
    })
  document.getElementById("mk-end").addEventListener("click", () => {
    if (window.confirm(t("finishAsk"))) endRound()
  })
}

function inputHtml(placeholder) {
  return (
    '<form class="mk-form" id="mk-form" autocomplete="off"><input class="bb-input" id="mk-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' +
    esc(placeholder) +
    '" value="' +
    esc(run.draft || "") +
    '"><div class="bb-actions"><button type="submit" class="about-action">' +
    esc(t("submit")) +
    '</button><button type="button" class="about-action about-action--ghost" id="mk-skip">' +
    esc(t("skip")) +
    "</button></div></form><p class=\"bb-hint\">" +
    esc(t("typeHint")) +
    "</p>"
  )
}

function wireInput() {
  const form = document.getElementById("mk-form")
  const input = document.getElementById("mk-input")
  if (!form || !input) return
  input.addEventListener("input", () => {
    run.draft = input.value
    save()
  })
  form.addEventListener("submit", (e) => {
    e.preventDefault()
    submitStation(input.value)
  })
  document.getElementById("mk-skip").addEventListener("click", () => submitStation(""))
}

function renderStation() {
  const items = secItems()
  const q = byId.get(items[run.qi].id)
  let html = toolbar(esc(t("station")) + " " + (run.qi + 1) + " " + esc(t("of")) + " " + items.length)
  html += '<p class="bb-quiz-q">' + esc(pick(q.prompt)) + "</p>"
  html += imgHtml(q)
  html += inputHtml(t("typeHere"))
  root().innerHTML = html
  wireInput()
  preloadNext()
}

function renderCase() {
  const items = secItems()
  const c = caseById.get(items[run.qi].id)
  const max = c.maxTests || 3
  let html = toolbar(esc(t("case")) + " " + (run.qi + 1) + " " + esc(t("of")) + " " + items.length)
  html += '<div class="bb-panel"><p class="bb-panel__label">' + esc(t("history")) + '</p><p class="bb-panel__text">' + esc(pick(c.history)) + "</p></div>"
  if (c.presentation)
    html +=
      '<div class="bb-panel"><p class="bb-panel__label">' +
      esc(t("presentation")) +
      '</p><p class="bb-panel__text">' +
      esc(pick(c.presentation)) +
      "</p></div>"
  html += '<p class="bb-hint">' + esc(t("orderTests", { n: max })) + "</p>"
  html += '<div class="bb-test-row">'
  const full = run.tests.length >= max
  c.availableTests.forEach((test) => {
    const on = run.tests.includes(test.id)
    html +=
      '<button type="button" class="bb-chip' +
      (on ? " is-on" : "") +
      '" data-test="' +
      esc(test.id) +
      '"' +
      (!on && full ? " disabled" : "") +
      ">" +
      esc(pick(test.name)) +
      "</button>"
  })
  html += "</div>"
  run.tests.forEach((id) => {
    const test = c.availableTests.find((x) => x.id === id)
    if (!test) return
    html +=
      '<div class="bb-result"><p class="bb-result__name">' +
      esc(pick(test.name)) +
      '</p><p class="bb-result__body">' +
      esc(pick(test.result)) +
      "</p></div>"
  })
  html += inputHtml(t("typeDx"))
  root().innerHTML = html
  root()
    .querySelectorAll(".bb-chip[data-test]")
    .forEach((b) =>
      b.addEventListener("click", () => {
        const id = b.getAttribute("data-test")
        if (run.tests.includes(id) || run.tests.length >= max) return
        run.draft = readDraft()
        run.tests.push(id)
        save()
        render()
      }),
    )
  wireInput()
}

function renderExam() {
  if (run.phase === "brief") return renderBrief()
  const s = sec()
  if (s.kind === "mcq") return renderWritten()
  if (s.kind === "typed") return renderStation()
  return renderCase()
}

function givenText(sid, i) {
  const a = run.answers[sid][i]
  if (a == null) return ""
  return typeof a === "object" ? a.text || "" : String(a)
}

function missedHtml(s) {
  const items = run.items[s.id]
  let html = ""
  let n = 0
  items.forEach((item, i) => {
    const self = run.self[s.id + ":" + i]
    if (isRight(s.id, i) && !self) return
    n += 1
    html += '<div class="bb-missed">'
    if (s.kind === "dx") {
      const c = caseById.get(item.id)
      html += '<p class="bb-missed__q">' + esc(pick(c.history).slice(0, 220)) + "…</p>"
      html += '<p class="bb-missed__line"><span class="bb-missed__tag">' + esc(t("correctIs")) + "</span> " + esc(pick(c.correctDisorder)) + "</p>"
      html +=
        '<p class="bb-missed__line bb-missed__line--dim"><span class="bb-missed__tag">' +
        esc(t("yourAnswer")) +
        "</span> " +
        esc(givenText(s.id, i) || t("blank")) +
        "</p>"
      html += '<p class="bb-missed__why">' + esc(pick(c.explanation)) + "</p>"
    } else {
      const q = byId.get(item.id)
      if (s.kind === "typed") html += '<div class="mk-thumb">' + imgHtml(q) + "</div>"
      html += '<p class="bb-missed__q">' + esc(pick(q.prompt)) + "</p>"
      html += '<p class="bb-missed__line"><span class="bb-missed__tag">' + esc(t("correctIs")) + "</span> " + esc(pick(answerOf(q))) + "</p>"
      let given = givenText(s.id, i)
      if (s.kind === "mcq" && given) {
        const c = q.choices.find((x) => x.id === given)
        given = c ? pick(c.text) : given
      }
      html +=
        '<p class="bb-missed__line bb-missed__line--dim"><span class="bb-missed__tag">' +
        esc(t("yourAnswer")) +
        "</span> " +
        esc(given || t("blank")) +
        "</p>"
      html += '<p class="bb-missed__why">' + esc(pick(q.explanation)) + "</p>"
      if (q.see && q.see.href) html += '<p class="bb-see"><a class="bb-link" href="' + esc(q.see.href) + '">' + esc(pick(q.see)) + "</a></p>"
    }
    if (s.kind !== "mcq" && givenText(s.id, i).trim()) {
      html += self
        ? '<p class="mk-self is-on">✓ ' + esc(t("selfMarked")) + "</p>"
        : '<p><button type="button" class="about-action about-action--ghost mk-self-btn" data-k="' + esc(s.id + ":" + i) + '">' + esc(t("selfMark")) + "</button></p>"
    }
    html += "</div>"
  })
  if (!n) html = '<p class="bb-panel__text">' + esc(t("perfect")) + "</p>"
  return html
}

function renderReport() {
  const sc = scoreAll()
  const secs = Object.values(run.used).reduce((m, x) => m + (x || 0), 0)
  let html = ""
  if (timedOut) html += '<p class="bb-hint">' + esc(t("timeUp")) + "</p>"
  html += '<article class="bb-panel mk-report">'
  html += '<p class="mk-kicker">' + esc(t("report")) + "</p>"
  html +=
    '<p class="mk-big"><span>' +
    Math.round(sc.overall * 100) +
    '%</span><small>' +
    esc(t("overall")) +
    " · " +
    Math.max(1, Math.round(secs / 60)) +
    " " +
    esc(t("min")) +
    "</small></p>"
  html += '<ul class="bb-breakdown">'
  sc.rounds.forEach((r) => {
    const pct = Math.round(r.pct * 100)
    html +=
      '<li class="bb-breakdown__row"><a class="bb-breakdown__name bb-link" href="#mk-r-' +
      r.id +
      '">' +
      esc(pick(SEC_TEXT[r.id].name)) +
      '</a><span class="bb-breakdown__bar" aria-hidden="true"><span style="width:' +
      pct +
      '%"></span></span><span class="bb-breakdown__n">' +
      r.right +
      " / " +
      r.total +
      "</span></li>"
  })
  html += "</ul>"
  html += '<p class="bb-hint">' + esc(t("overallNote")) + "</p>"
  html +=
    '<div class="bb-actions"><button type="button" class="about-action" id="mk-again">' +
    esc(t("again")) +
    '</button><a class="about-action about-action--ghost" href="practice-mistakes.html">' +
    esc(t("mistakes")) +
    "</a></div></article>"
  SECTIONS.forEach((s) => {
    html += '<article class="bb-panel" id="mk-r-' + s.id + '"><h2 class="bb-panel__title">' + esc(pick(SEC_TEXT[s.id].name)) + " · " + esc(t("review")) + "</h2>"
    if (s.kind !== "mcq") html += '<p class="bb-hint">' + esc(t("selfNote")) + "</p>"
    html += missedHtml(s) + "</article>"
  })
  html += pastHtml()
  root().innerHTML = html
  document.getElementById("mk-again").addEventListener("click", () => {
    view = "intro"
    run = null
    timedOut = false
    begin(newRun())
  })
  root()
    .querySelectorAll(".mk-self-btn")
    .forEach((b) =>
      b.addEventListener("click", () => {
        run.self[b.getAttribute("data-k")] = true
        updateHistoryAfterSelfMark()
        const y = window.scrollY
        render()
        window.scrollTo({ top: y })
      }),
    )
}

function render() {
  if (!root()) return
  if (view === "intro" || !run) return renderIntro()
  if (view === "report") return renderReport()
  return renderExam()
}

window.__neyronAfterSetLang = () => {
  if (run && view === "exam" && run.phase === "running") run.draft = readDraft()
  render()
}

// keep the clock honest after the phone sleeps
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && run && run.phase === "running") tick()
})

render()
