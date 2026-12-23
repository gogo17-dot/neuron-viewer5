/* AXON: "My progress" page. Reads only what other pages already save in this browser. */
import { MODULE_LABELS } from "./practice-engine.js"

const app = document.getElementById("pg-app")

const KEYS = {
  attempts: "bb_practice_attempts",
  reviews: "bb_practice_reviews",
  habit: "bb_habit",
  exam: "axon_exam_history_v1",
  histoBest: "axon_histo_best",
  lezyonBest: "axon_lezyon_best",
  liveBest: "neyron_bb_live_best",
}
const LESSON_TOTAL = 34
const MIN_TOPIC = 3

const T = {
  nextH: { en: "Your next step", az: "Növbəti addımın" },
  start: { en: "Start with your first lesson, or answer a few practice questions.", az: "İlk dərsindən başla və ya bir neçə məşq sualına cavab ver." },
  startBtn: { en: "Open lessons →", az: "Dərslərə keç →" },
  due: { en: "{n} questions are due for review today. Reviewing on time is what makes answers stick.", az: "Bu gün {n} sual təkrar üçün hazırdır. Vaxtında təkrar cavabları yaddaşda saxlayır." },
  dueBtn: { en: "Review now →", az: "İndi təkrarla →" },
  weak: { en: "Your weakest topic is {t} ({p}% correct). Ten questions there will help most.", az: "Ən zəif mövzun: {t} (düzgün {p}%). Orada on sual ən çox kömək edər." },
  weakBtn: { en: "Practise {t} →", az: "{t} məşq et →" },
  exam: { en: "You have not taken a mock exam yet. It is 50 questions in 25 minutes, like the real written round.", az: "Hələ sınaq imtahanı verməmisən. Real yazılı tur kimi 25 dəqiqədə 50 sualdır." },
  examBtn: { en: "Take a mock exam →", az: "Sınaq imtahanı ver →" },
  misses: { en: "Questions you missed: {n}. Going over the explanations is the fastest way to fix them.", az: "{n} səhv cavablandırdığın sual var. İzahlara baxmaq onları düzəltməyin ən sürətli yoludur." },
  missesBtn: { en: "Open mistake log →", az: "Səhv jurnalını aç →" },
  more: { en: "Answer a few more questions. Your weak topics show up here after {m} answers in a topic.", az: "Bir neçə sual da cavabla. Zəif mövzuların bir mövzuda {m} cavabdan sonra burada görünəcək." },
  allGood: { en: "Nothing is due and no topic is weak. Keep your streak with a short practice set.", az: "Təkrar gözləyən sual və zəif mövzu yoxdur. Qısa məşqlə seriyanı qoru." },
  practiceBtn: { en: "Practise →", az: "Məşq et →" },
  streak: { en: "day streak · best {b}", az: "günlük seriya · ən yaxşı {b}" },
  lessons: { en: "lessons done of {t}", az: "dərs bitib, cəmi {t}" },
  answered: { en: "questions answered · {p}% correct", az: "suala cavab · düzgün {p}%" },
  dueTile: { en: "due for review today", az: "bu gün təkrar üçün" },
  examH: { en: "Mock written exam", az: "Sınaq yazılı imtahan" },
  examNone: { en: "No mock exams yet.", az: "Hələ sınaq imtahanı yoxdur." },
  examLast: { en: "Last: {s} / {t} · Best: {b} / {t} · {n} taken", az: "Sonuncu: {s} / {t} · Ən yaxşı: {b} / {t} · {n} dəfə" },
  examGo: { en: "Take another →", az: "Yenidən ver →" },
  topicsH: { en: "Topics, weakest first", az: "Mövzular, ən zəifdən başlayaraq" },
  topicsNone: { en: "Answer at least {m} questions in a topic to see it here.", az: "Burada görünməsi üçün bir mövzuda ən azı {m} suala cavab ver." },
  topicGo: { en: "Practise →", az: "Məşq et →" },
  roundsH: { en: "Other rounds and games", az: "Digər turlar və oyunlar" },
  histo: { en: "Neurohistology drill", az: "Neyrohistologiya məşqi" },
  live: { en: "Live judging · best run", az: "Canlı münsiflər · ən yaxşı" },
  lezyon: { en: "Lesion hunter · best", az: "Lezyon ovçusu · ən yaxşı" },
  notYet: { en: "Not played yet", az: "Hələ oynanmayıb" },
  pts: { en: "{n} points", az: "{n} xal" },
  correctN: { en: "{n} correct", az: "{n} düzgün" },
  play: { en: "Play →", az: "Oyna →" },
  toolsH: { en: "Show your teacher · move to another device", az: "Müəlliminə göstər · başqa cihaza köçür" },
  nameLabel: { en: "Your name on the report (optional, stays on this device)", az: "Hesabatda adın (istəyə bağlı, bu cihazda qalır)" },
  print: { en: "Print or save as PDF", az: "Çap et və ya PDF kimi saxla" },
  printHint: { en: "A one-page report of your progress to show a teacher or coach.", az: "Müəlliminə və ya məşqçinə göstərmək üçün bir səhifəlik irəliləyiş hesabatı." },
  reportTitle: { en: "AXON progress report", az: "AXON irəliləyiş hesabatı" },
  moveH: { en: "Move your progress", az: "İrəliləyişini köçür" },
  moveHint: {
    en: "Your progress is saved only in this browser. To continue on another phone or computer, copy the code here and paste it there. No account needed.",
    az: "İrəliləyişin yalnız bu brauzerdə saxlanılır. Başqa telefon və ya kompüterdə davam etmək üçün kodu burada kopyala və orada yapışdır. Hesab lazım deyil.",
  },
  copy: { en: "Copy my code", az: "Kodumu kopyala" },
  copied: { en: "Copied. Paste it on the other device, in this same box.", az: "Kopyalandı. Digər cihazda eyni xanaya yapışdır." },
  copyManual: { en: "Select the code above and copy it.", az: "Yuxarıdakı kodu seçib kopyala." },
  pasteLabel: { en: "Paste a code from another device", az: "Digər cihazdan kodu yapışdır" },
  load: { en: "Load this progress", az: "Bu irəliləyişi yüklə" },
  confirmLoad: {
    en: "This replaces the progress saved in this browser with the one from the code. Continue?",
    az: "Bu, bu brauzerdəki irəliləyişi koddakı ilə əvəz edir. Davam edilsin?",
  },
  badCode: { en: "That code is not valid. Copy the whole code again and paste it here.", az: "Kod düzgün deyil. Kodu tam şəkildə yenidən kopyalayıb bura yapışdır." },
  loaded: { en: "Progress loaded.", az: "İrəliləyiş yükləndi." },
  emptyH: { en: "Nothing here yet", az: "Hələ heç nə yoxdur" },
  empty: { en: "Your progress appears as soon as you open a lesson or answer a question on this device.", az: "Bu cihazda dərs açan və ya suala cavab verən kimi irəliləyişin burada görünəcək." },
}

const lang = () => (document.documentElement.lang === "az" ? "az" : "en")
const t = (k, vars) => {
  let s = T[k][lang()]
  if (vars) Object.keys(vars).forEach((v) => (s = s.split("{" + v + "}").join(vars[v])))
  return s
}
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c])
const read = (k, d) => {
  try {
    const raw = localStorage.getItem(k)
    if (raw == null) return d
    const v = JSON.parse(raw)
    return v == null ? d : v
  } catch (e) {
    return d
  }
}
const readInt = (k) => {
  try {
    return parseInt(localStorage.getItem(k) || "0", 10) || 0
  } catch (e) {
    return 0
  }
}
const label = (id) => (MODULE_LABELS[id] || { en: id, az: id })[lang()]

function todayKey(d) {
  const x = d || new Date()
  return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0")
}

function gather() {
  const attempts = read(KEYS.attempts, [])
  const list = Array.isArray(attempts) ? attempts : []
  const reviews = read(KEYS.reviews, {})
  const habit = read(KEYS.habit, {})
  const exams = read(KEYS.exam, [])
  const now = Date.now()

  let due = 0
  Object.keys(reviews || {}).forEach((id) => {
    const d = new Date(reviews[id] && reviews[id].dueDate).getTime()
    if (!isNaN(d) && d <= now) due += 1
  })

  const topics = {}
  list.forEach((a) => {
    if (!a || !a.moduleId) return
    const r = topics[a.moduleId] || (topics[a.moduleId] = { id: a.moduleId, n: 0, right: 0 })
    r.n += 1
    if (a.correct) r.right += 1
  })
  const topicRows = Object.values(topics)
    .filter((r) => r.n >= MIN_TOPIC)
    .map((r) => ({ ...r, pct: Math.round((100 * r.right) / r.n) }))
    .sort((a, b) => a.pct - b.pct || b.n - a.n)

  const right = list.filter((a) => a && a.correct).length
  // Questions whose latest answer was wrong.
  const lastById = {}
  list.forEach((a) => {
    if (a && a.questionId) lastById[a.questionId] = !!a.correct
  })
  const openMisses = Object.keys(lastById).filter((id) => !lastById[id]).length
  // A streak only counts if the last active day was today or yesterday.
  let streak = habit.streak || 0
  if (habit.lastDay) {
    const y = new Date()
    y.setDate(y.getDate() - 1)
    if (habit.lastDay !== todayKey() && habit.lastDay !== todayKey(y)) streak = 0
  }
  const doneLessons = Object.keys(habit.done || {}).filter((k) => habit.done[k]).length

  return {
    answered: list.length,
    openMisses,
    pct: list.length ? Math.round((100 * right) / list.length) : 0,
    due,
    topicRows,
    streak,
    bestStreak: Math.max(habit.best || 0, streak),
    doneLessons,
    opened: Object.keys(habit.opened || {}).length,
    exams: Array.isArray(exams) ? exams.filter((e) => e && e.total) : [],
    histoBest: readInt(KEYS.histoBest),
    lezyonBest: readInt(KEYS.lezyonBest),
    liveBest: readInt(KEYS.liveBest),
  }
}

function nextStep(d) {
  if (!d.answered && !d.opened && !d.exams.length) return { text: t("start"), href: "brain-bee-lessons.html", btn: t("startBtn") }
  if (d.due > 0) return { text: t("due", { n: d.due }), href: "practice.html?mode=review", btn: t("dueBtn") }
  const weak = d.topicRows[0]
  if (weak && weak.pct < 70) {
    const name = label(weak.id)
    return { text: t("weak", { t: name, p: weak.pct }), href: "practice.html?module=" + encodeURIComponent(weak.id), btn: t("weakBtn", { t: name }) }
  }
  if (d.openMisses >= 1) return { text: t("misses", { n: d.openMisses }), href: "practice-mistakes.html", btn: t("missesBtn") }
  if (!d.exams.length && d.answered >= 30) return { text: t("exam"), href: "brain-bee-exam.html", btn: t("examBtn") }
  if (!d.topicRows.length) return { text: t("more", { m: MIN_TOPIC }), href: "practice.html", btn: t("practiceBtn") }
  return { text: t("allGood"), href: "practice.html", btn: t("practiceBtn") }
}

function examHtml(d) {
  if (!d.exams.length) {
    return `<div class="pg-card"><p class="pg-muted">${esc(t("examNone"))}</p><p class="pg-muted"><a class="pg-btn" style="margin-top:.6rem" href="brain-bee-exam.html">${esc(t("examBtn"))}</a></p></div>`
  }
  const last10 = d.exams.slice(-10)
  const best = Math.max(...d.exams.map((e) => e.score / e.total))
  const last = d.exams[d.exams.length - 1]
  const bestRun = d.exams.reduce((m, e) => (e.score / e.total > m.score / m.total ? e : m), d.exams[0])
  let bars = ""
  last10.forEach((e) => {
    const p = e.score / e.total
    bars += `<div class="pg-bar${p === best ? " is-best" : ""}" style="height:${Math.max(3, Math.round(p * 100))}%" title="${e.score} / ${e.total}"><em>${e.score}</em></div>`
  })
  return `<div class="pg-card"><div class="pg-bars" role="img" aria-label="${esc(t("examLast", { s: last.score, t: last.total, b: bestRun.score, n: d.exams.length }))}">${bars}</div>
    <p class="pg-muted">${esc(t("examLast", { s: last.score, t: last.total, b: bestRun.score, n: d.exams.length }))} · <a href="brain-bee-exam.html" style="color:var(--accent)">${esc(t("examGo"))}</a></p></div>`
}

function topicsHtml(d) {
  if (!d.topicRows.length) return `<div class="pg-card"><p class="pg-muted">${esc(t("topicsNone", { m: MIN_TOPIC }))}</p></div>`
  let h = '<div class="pg-card"><ul class="pg-topics">'
  d.topicRows.forEach((r) => {
    h += `<li class="pg-topic"><span>${esc(label(r.id))} <small style="color:var(--text-muted)">· ${r.n}</small></span>
      <span class="pg-meter"><i class="${r.pct < 70 ? "is-low" : ""}" style="width:${r.pct}%"></i></span><b>${r.pct}%</b>
      <a href="practice.html?module=${encodeURIComponent(r.id)}">${esc(t("topicGo"))}</a></li>`
  })
  return h + "</ul></div>"
}

function gameCard(title, value, href) {
  return `<div class="pg-card"><span class="pg-muted" style="margin:0">${esc(title)}</span><br><b>${esc(value)}</b><br><a href="${href}">${esc(t("play"))}</a></div>`
}

/* ---------- Move progress between devices (no account) ----------
   The code is every progress key this site saves, as JSON, deflate-compressed
   where the browser supports it, then base64url, behind an "AXON1." or
   "AXON0." prefix. Language, theme, tours and settings are not included. */
const MOVE_KEY = /^(bb_|axon_exam_history|axon_histo_|axon_lezyon_best|neyron_bb_|beynle)/
const NAME_KEY = "axon_report_name"

function b64url(bytes) {
  let bin = ""
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i])
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
}
function unb64url(str) {
  const b = str.replace(/-/g, "+").replace(/_/g, "/")
  const bin = atob(b + "===".slice((b.length + 3) % 4))
  const out = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i)
  return out
}
async function pipe(bytes, stream) {
  const res = new Response(new Blob([bytes]).stream().pipeThrough(stream))
  return new Uint8Array(await res.arrayBuffer())
}

async function makeCode() {
  const data = {}
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (k && MOVE_KEY.test(k)) data[k] = localStorage.getItem(k)
  }
  const raw = new TextEncoder().encode(JSON.stringify({ v: 1, at: Date.now(), data }))
  if (typeof CompressionStream === "function") {
    try {
      return "AXON1." + b64url(await pipe(raw, new CompressionStream("deflate-raw")))
    } catch (e) {}
  }
  return "AXON0." + b64url(raw)
}

async function readCode(code) {
  const c = String(code || "").replace(/\s+/g, "")
  const m = /^AXON([01])\.([A-Za-z0-9_-]+)$/.exec(c)
  if (!m) throw new Error("format")
  let bytes = unb64url(m[2])
  if (m[1] === "1") bytes = await pipe(bytes, new DecompressionStream("deflate-raw"))
  const obj = JSON.parse(new TextDecoder().decode(bytes))
  if (!obj || obj.v !== 1 || typeof obj.data !== "object") throw new Error("shape")
  const keys = Object.keys(obj.data)
  if (!keys.every((k) => MOVE_KEY.test(k) && typeof obj.data[k] === "string")) throw new Error("keys")
  return obj.data
}

function toolsHtml() {
  let name = ""
  try {
    name = localStorage.getItem(NAME_KEY) || ""
  } catch (e) {}
  return `<h2 class="pg-h pg-noprint">${esc(t("toolsH"))}</h2>
  <div class="pg-grid2 pg-tools pg-noprint">
    <div class="pg-card">
      <label class="pg-label" for="pg-name">${esc(t("nameLabel"))}</label>
      <input class="pg-input" id="pg-name" type="text" maxlength="60" autocomplete="name" value="${esc(name)}">
      <p class="pg-muted">${esc(t("printHint"))}</p>
      <button type="button" class="pg-btn pg-btn--solid" id="pg-print">${esc(t("print"))}</button>
    </div>
    <div class="pg-card">
      <strong>${esc(t("moveH"))}</strong>
      <p class="pg-muted">${esc(t("moveHint"))}</p>
      <button type="button" class="pg-btn" id="pg-copy">${esc(t("copy"))}</button>
      <textarea class="pg-input pg-code" id="pg-code-out" rows="2" readonly hidden aria-label="${esc(t("copy"))}"></textarea>
      <label class="pg-label" for="pg-code-in">${esc(t("pasteLabel"))}</label>
      <textarea class="pg-input pg-code" id="pg-code-in" rows="2" spellcheck="false" autocomplete="off"></textarea>
      <button type="button" class="pg-btn" id="pg-load">${esc(t("load"))}</button>
      <p class="pg-muted" id="pg-move-msg" role="status"></p>
    </div>
  </div>`
}

function printHead() {
  let name = ""
  try {
    name = localStorage.getItem(NAME_KEY) || ""
  } catch (e) {}
  const now = new Date()
  const date = String(now.getDate()).padStart(2, "0") + "." + String(now.getMonth() + 1).padStart(2, "0") + "." + now.getFullYear()
  return `<div class="pg-print-head"><strong>${esc(t("reportTitle"))}</strong><span>${esc(name)}${name ? " · " : ""}${esc(date)} · axon.az</span></div>`
}

function wireTools() {
  const nameEl = document.getElementById("pg-name")
  if (!nameEl) return
  nameEl.addEventListener("input", () => {
    try {
      localStorage.setItem(NAME_KEY, nameEl.value.trim())
    } catch (e) {}
    const head = document.querySelector(".pg-print-head")
    if (head) head.outerHTML = printHead()
  })
  document.getElementById("pg-print").addEventListener("click", () => window.print())
  const msg = document.getElementById("pg-move-msg")
  document.getElementById("pg-copy").addEventListener("click", async () => {
    const out = document.getElementById("pg-code-out")
    const code = await makeCode()
    out.hidden = false
    out.value = code
    try {
      await navigator.clipboard.writeText(code)
      msg.textContent = t("copied")
    } catch (e) {
      out.focus()
      out.select()
      msg.textContent = t("copyManual")
    }
  })
  document.getElementById("pg-load").addEventListener("click", async () => {
    const val = document.getElementById("pg-code-in").value
    let data
    try {
      data = await readCode(val)
    } catch (e) {
      msg.textContent = t("badCode")
      return
    }
    if (!window.confirm(t("confirmLoad"))) return
    try {
      const old = []
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i)
        if (k && MOVE_KEY.test(k)) old.push(k)
      }
      old.forEach((k) => localStorage.removeItem(k))
      Object.keys(data).forEach((k) => localStorage.setItem(k, data[k]))
    } catch (e) {
      msg.textContent = t("badCode")
      return
    }
    msg.textContent = t("loaded")
    render()
  })
}

function render() {
  const d = gather()
  if (!d.answered && !d.opened && !d.exams.length && !d.histoBest && !d.lezyonBest && !d.liveBest) {
    app.innerHTML = `<div class="pg-empty"><strong>${esc(t("emptyH"))}</strong><p class="pg-muted">${esc(t("empty"))}</p><p><a class="pg-btn" href="brain-bee-lessons.html">${esc(t("startBtn"))}</a></p></div>` + toolsHtml()
    wireTools()
    return
  }
  const n = nextStep(d)
  let h = printHead() + `<div class="pg-next pg-noprint"><p><small>${esc(t("nextH"))}</small>${esc(n.text)}</p><a class="pg-btn" href="${n.href}">${esc(n.btn)}</a></div>`
  h += `<div class="pg-tiles">
    <div class="pg-tile"><b>${d.streak}</b><span>${esc(t("streak", { b: d.bestStreak }))}</span></div>
    <div class="pg-tile"><b>${d.doneLessons}</b><span>${esc(t("lessons", { t: LESSON_TOTAL }))}</span></div>
    <div class="pg-tile"><b>${d.answered}</b><span>${esc(t("answered", { p: d.pct }))}</span></div>
    <div class="pg-tile"><b>${d.due}</b><span>${esc(t("dueTile"))}</span></div></div>`
  h += `<h2 class="pg-h">${esc(t("examH"))}</h2>${examHtml(d)}`
  h += `<h2 class="pg-h">${esc(t("topicsH"))}</h2>${topicsHtml(d)}`
  h += `<h2 class="pg-h">${esc(t("roundsH"))}</h2><div class="pg-grid2">
    ${gameCard(t("histo"), d.histoBest ? d.histoBest + " / 12" : t("notYet"), "brain-bee-histology.html#drill")}
    ${gameCard(t("live"), d.liveBest ? t("correctN", { n: d.liveBest }) : t("notYet"), "brain-bee-live.html")}
    ${gameCard(t("lezyon"), d.lezyonBest ? t("pts", { n: d.lezyonBest }) : t("notYet"), "lezyon.html")}</div>`
  h += toolsHtml()
  app.innerHTML = h
  wireTools()
}

const prev = window.__neyronAfterSetLang
window.__neyronAfterSetLang = function (l) {
  if (typeof prev === "function") prev(l)
  render()
}
render()
