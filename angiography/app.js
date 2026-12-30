// 3D angiography: real time-of-flight MRA with the circle of Willis labelled
// artery by artery (TopCoW 2024 labels, University Hospital Zurich).
import NiiVue, {
  SLICE_TYPE,
  MULTIPLANAR_TYPE,
  SHOW_RENDER,
  DRAG_MODE,
  VOLUME_RENDER_MODE,
} from "https://cdn.jsdelivr.net/npm/@niivue/niivue@1.0.0-rc.369/dist/standalone/niivue.js"

const $ = (id) => document.getElementById(id)
const lang = () => (document.documentElement.getAttribute("lang") === "az" ? "az" : "en")
const pick = (v) => (v && typeof v === "object" ? v[lang()] || v.en : v || "")
const esc = (s) =>
  String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")

const CASES = [
  {
    id: "complete",
    mra: "data/case1.nii.gz?v=2",
    cow: "data/case1-cow.nii.gz?v=2",
    name: { en: "Complete circle", az: "Tam dairə" },
    note: {
      en: "This patient has every link of the circle: both posterior communicating arteries and the anterior communicating artery.",
      az: "Bu pasiyentdə dairənin bütün halqaları var: hər iki arxa birləşdirici arteriya və ön birləşdirici arteriya.",
    },
  },
  {
    id: "variant",
    mra: "data/case2.nii.gz?v=2",
    cow: "data/case2-cow.nii.gz?v=2",
    name: { en: "Missing links", az: "Əskik halqalar" },
    note: {
      en: "This patient has no visible anterior communicating artery and no posterior communicating arteries on MRA. This is common: the textbook circle is complete in fewer than half of people. With missing links, a blocked carotid has fewer detours, so the stroke can be bigger.",
      az: "Bu pasiyentdə MRA-da ön birləşdirici arteriya və arxa birləşdirici arteriyalar görünmür. Bu, tez-tez olur: dərslikdəki tam dairə insanların yarısından azındadır. Halqalar əskik olanda tıxanmış yuxu arteriyasının daha az dolama yolu olur, ona görə insult daha böyük ola bilər.",
    },
  },
]

// label value -> artery (TopCoW: 1 BA, 2 R-PCA, 3 L-PCA, 4 R-ICA, 5 R-MCA, 6 L-ICA,
// 7 L-MCA, 8 R-Pcom, 9 L-Pcom, 10 Acom, 11 R-ACA, 12 L-ACA)
const ART = {
  4: { k: "ica", side: "R", rgb: [255, 70, 90], link: "ica" },
  6: { k: "ica", side: "L", rgb: [255, 140, 155], link: "ica" },
  5: { k: "mca", side: "R", rgb: [0, 220, 130], link: "mca-r" },
  7: { k: "mca", side: "L", rgb: [150, 255, 120], link: "mca-l" },
  11: { k: "aca", side: "R", rgb: [255, 205, 0], link: "aca" },
  12: { k: "aca", side: "L", rgb: [255, 240, 140], link: "aca" },
  10: { k: "acom", side: "", rgb: [255, 255, 255], link: "aca" },
  8: { k: "pcom", side: "R", rgb: [190, 110, 255], link: "" },
  9: { k: "pcom", side: "L", rgb: [225, 175, 255], link: "" },
  2: { k: "pca", side: "R", rgb: [40, 150, 255], link: "pca" },
  3: { k: "pca", side: "L", rgb: [130, 205, 255], link: "pca" },
  1: { k: "ba", side: "", rgb: [255, 150, 40], link: "basilar" },
}
const ORDER = [4, 6, 5, 7, 11, 12, 10, 8, 9, 2, 3, 1]

const INFO = {
  ica: {
    n: { en: "Internal carotid artery", az: "Daxili yuxu arteriyası" },
    ab: "ICA",
    what: {
      en: "Comes up from the neck through the skull base. Gives the ophthalmic artery to the eye, then the posterior communicating and anterior choroidal arteries, and ends by splitting into the ACA and MCA.",
      az: "Boyundan kəllə əsasından keçərək qalxır. Gözə oftalmik arteriyanı verir, sonra arxa birləşdirici və ön damar kələfi arteriyalarını, sonda ACA və MCA-ya bölünür.",
    },
    block: {
      en: "Blocked: the ACA and MCA territory on that side can die, unless the circle brings blood across. A warning sign is brief blindness in one eye (amaurosis fugax).",
      az: "Tıxananda: dairə qanı o biri tərəfdən gətirməsə, həmin tərəfdə ACA və MCA sahəsi ölə bilər. Xəbərdarlıq əlaməti bir gözdə qısa korluqdur (amaurosis fugax).",
    },
  },
  mca: {
    n: { en: "Middle cerebral artery", az: "Orta beyin arteriyası" },
    ab: "MCA",
    what: {
      en: "The biggest branch of the ICA. Runs out sideways in the lateral sulcus to the lateral surface: motor and sensory cortex for the face and arm, and the language areas on the dominant (usually left) side. Its thin lenticulostriate branches feed the basal ganglia and internal capsule.",
      az: "ICA-nın ən böyük şaxəsi. Lateral şırımda yana çıxaraq lateral səthə gedir: üz və qol üçün hərəki və hissi qabıq, dominant (adətən sol) tərəfdə isə dil sahələri. Nazik lentikulostriar şaxələri bazal nüvələri və daxili kapsulu qidalandırır.",
    },
    block: {
      en: "Blocked: weakness and numbness of the opposite face and arm more than the leg. Aphasia if it is the left MCA, neglect of the left side if it is the right MCA.",
      az: "Tıxananda: əks tərəfdə üz və qolda ayaqdan çox zəiflik və keyləşmə. Sol MCA-dırsa afaziya, sağ MCA-dırsa sol tərəfə laqeydlik.",
    },
  },
  aca: {
    n: { en: "Anterior cerebral artery", az: "Ön beyin arteriyası" },
    ab: "ACA",
    what: {
      en: "Runs forward and up between the hemispheres, over the corpus callosum. Feeds the medial surface of the frontal and parietal lobes, including the leg area of the motor cortex.",
      az: "Yarımkürələr arasında irəli və yuxarı, döyənəyin üstündən gedir. Frontal və parietal payların medial səthini, o cümlədən hərəki qabığın ayaq sahəsini qidalandırır.",
    },
    block: {
      en: "Blocked: weakness and numbness of the opposite leg more than the arm. Sometimes apathy and loss of bladder control.",
      az: "Tıxananda: əks ayaqda qoldan çox zəiflik və keyləşmə. Bəzən apatiya və sidik nəzarətinin itməsi.",
    },
  },
  acom: {
    n: { en: "Anterior communicating artery", az: "Ön birləşdirici arteriya" },
    ab: "AComm",
    what: {
      en: "A short bridge between the two ACAs. It lets blood cross from one carotid to the other side.",
      az: "İki ACA arasında qısa körpü. Qanın bir yuxu arteriyasından o biri tərəfə keçməsinə imkan verir.",
    },
    block: {
      en: "The most common place for a berry aneurysm. When one bursts, the result is a subarachnoid haemorrhage: a sudden, worst-ever headache.",
      az: "Giləmeyvəvari anevrizmanın ən çox rast gəlinən yeri. Partlayanda subaraxnoidal qansızma olur: qəfil, həyatın ən güclü baş ağrısı.",
    },
  },
  pcom: {
    n: { en: "Posterior communicating artery", az: "Arxa birləşdirici arteriya" },
    ab: "PComm",
    what: {
      en: "Joins the ICA (front circulation) to the PCA (back circulation) on each side. Often thin or missing.",
      az: "Hər tərəfdə ICA-nı (ön dövran) PCA ilə (arxa dövran) birləşdirir. Çox vaxt nazik olur və ya olmur.",
    },
    block: {
      en: "An aneurysm here can press on the oculomotor nerve (CN III), which runs right next to it: a drooping eyelid and a big pupil on that side.",
      az: "Buradakı anevrizma yanından keçən göz-hərəki sinirə (III) basa bilər: həmin tərəfdə göz qapağının düşməsi və geniş bəbək.",
    },
  },
  pca: {
    n: { en: "Posterior cerebral artery", az: "Arxa beyin arteriyası" },
    ab: "PCA",
    what: {
      en: "The two end branches of the basilar artery. They wrap round the midbrain to the occipital lobe and visual cortex, the underside of the temporal lobe, and the thalamus.",
      az: "Bazilyar arteriyanın iki son şaxəsi. Orta beynin ətrafından ənsə payına və görmə qabığına, gicgah payının alt səthinə və talamusa gedir.",
    },
    block: {
      en: "Blocked: loss of the opposite half of the visual field in both eyes (homonymous hemianopia), often with the centre of vision spared.",
      az: "Tıxananda: hər iki gözdə görmə sahəsinin əks yarısının itməsi (homonim hemianopiya), çox vaxt mərkəzi görmə saxlanılır.",
    },
  },
  ba: {
    n: { en: "Basilar artery", az: "Bazilyar arteriya" },
    ab: "BA",
    what: {
      en: "Formed where the two vertebral arteries join at the lower border of the pons. Runs up the front of the pons, feeding the brainstem and cerebellum, and splits into the two PCAs.",
      az: "İki vertebral arteriyanın körpünün aşağı kənarında birləşdiyi yerdə yaranır. Körpünün önü ilə yuxarı gedərək beyin gövdəsini və beyinciyi qidalandırır və iki PCA-ya bölünür.",
    },
    block: {
      en: "Blocked: the pons can be destroyed. The worst case is locked-in syndrome: awake and aware, but able to move only the eyes up and down.",
      az: "Tıxananda: körpü məhv ola bilər. Ən ağır halı qapanmış insan sindromudur: ayıq və şüurlu, amma yalnız gözlərini yuxarı-aşağı hərəkət etdirə bilir.",
    },
  },
}

const UI = {
  right: { en: "Right", az: "Sağ" },
  left: { en: "Left", az: "Sol" },
  views: { en: "View", az: "Görünüş" },
  v3d: { en: "3D vessels", az: "3D damarlar" },
  vmip: { en: "Angiogram (MIP)", az: "Angioqram (MIP)" },
  vcin: { en: "Cinematic", az: "Kinematik" },
  vslices: { en: "Slices", az: "Kəsiklər" },
  rotate: { en: "Rotate", az: "Fırlat" },
  explore: { en: "Explore", az: "Araşdır" },
  quiz: { en: "Name the artery", az: "Arteriyanı adlandır" },
  all: { en: "Show all", az: "Hamısını göstər" },
  missing: { en: "Not visible in this patient.", az: "Bu pasiyentdə görünmür." },
  stroke: { en: "Stroke syndrome →", az: "İnsult sindromu →" },
  cn3: { en: "Cranial nerves →", az: "Kəllə sinirləri →" },
  pickHint: {
    en: "You are looking from the front and a little below, so the patient's right is on your left. The coloured arteries form the circle of Willis; the grey ones are unlabelled branches. Pick an artery. Drag to rotate, scroll or pinch to zoom.",
    az: "Önündən və bir az aşağıdan baxırsan, ona görə pasiyentin sağı sənin solundadır. Rəngli arteriyalar Villizi dairəsini təşkil edir, boz olanlar etiketsiz şaxələrdir. Arteriya seç. Fırlatmaq üçün sürüşdür, yaxınlaşdırmaq üçün sürüşdürmə və ya iki barmaq.",
  },
  qAsk: { en: "Which artery is glowing?", az: "Hansı arteriya işıqlanır?" },
  qRight: { en: "Correct.", az: "Düzdür." },
  qWrong: { en: "Not quite. It is the", az: "Tam yox. Bu:" },
  qNext: { en: "Next", az: "Növbəti" },
  qScore: { en: "Score", az: "Hesab" },
  loading: { en: "Loading the scan…", az: "Skan yüklənir…" },
  webgl: { en: "This device cannot show 3D scans (WebGL2 is off).", az: "Bu cihaz 3D skanları göstərə bilmir (WebGL2 sönülüdür)." },
  here: { en: "Under the crosshair", az: "Nişangahın altında" },
  none: { en: "no labelled artery", az: "etiketli arteriya yoxdur" },
}
const t = (k) => pick(UI[k]) || k

function artName(v, short) {
  const a = ART[v]
  const info = INFO[a.k]
  const side = a.side === "R" ? t("right") + " " : a.side === "L" ? t("left") + " " : ""
  if (short) return (a.side ? a.side + "-" : "") + info.ab
  return side + pick(info.n).replace(/^./, (c) => (side ? c.toLowerCase() : c)) + " (" + info.ab + ")"
}

/* ---------- state ---------- */
let nv = null
let caseIdx = 0
let present = new Set()
let sel = 0 // selected label, 0 = all
let view = "3d"
let mode = "explore"
let rotating = false
let rotTimer = null
let quiz = { target: 0, opts: [], picked: 0, right: 0, total: 0 }

function cmapFor(only) {
  const R = new Array(16).fill(0)
  const G = new Array(16).fill(0)
  const B = new Array(16).fill(0)
  const A = new Array(16).fill(0)
  const labels = new Array(16).fill("")
  Object.keys(ART).forEach((k) => {
    const v = Number(k)
    const a = ART[v]
    R[v] = a.rgb[0]
    G[v] = a.rgb[1]
    B[v] = a.rgb[2]
    A[v] = only && only !== v ? 0 : 255
    labels[v] = artName(v, true)
  })
  if (only && mode === "quiz") {
    // quiz: the target glows in one neutral colour so the colour gives nothing away
    R[only] = 255
    G[only] = 214
    B[only] = 60
  }
  return { R, G, B, A, labels }
}

let cmapSeq = 0
async function applyColours() {
  if (!nv || nv.volumes.length < 2) return
  const name = "axon-cow-" + ++cmapSeq
  nv.addColormap(name, cmapFor(sel))
  await nv.setVolume(1, { colormap: name, opacity: view === "mip" ? 0 : 1 }).catch(() => {})
}

function applyView() {
  if (!nv) return
  const slices = view === "slices"
  try {
    nv.sliceType = slices ? SLICE_TYPE.MULTIPLANAR : SLICE_TYPE.RENDER
    if (slices) {
      nv.multiplanarType = MULTIPLANAR_TYPE.AUTO
      nv.showRender = SHOW_RENDER.ALWAYS
    }
    nv.volumeRenderMode =
      view === "mip" ? VOLUME_RENDER_MODE.MAXIMUM : view === "cin" ? VOLUME_RENDER_MODE.CINEMATIC : VOLUME_RENDER_MODE.COMPOSITE
    if (view === "cin") nv.volumeCinematic = { labelMode: "only" }
    nv.scaleMultiplier = slices ? 1 : view === "mip" ? 1.25 : 1.7
  } catch (e) {}
  // vessels only in 3D; brain tissue visible in slices and in the MIP
  const calMin = slices ? 15 : view === "mip" ? 45 : 88
  nv.setVolume(0, { calMin, calMax: view === "mip" ? 200 : 235 }).catch(() => {})
  applyColours()
  renderViews()
}

/* ---------- UI ---------- */

function renderViews() {
  const box = $("ag-views")
  const items = [
    ["3d", t("v3d")],
    ["mip", t("vmip")],
    ["cin", t("vcin")],
    ["slices", t("vslices")],
  ]
  box.innerHTML =
    items
      .map(
        ([id, label]) =>
          '<button type="button" class="hh-btn hh-btn--ghost ag-pill' +
          (view === id ? " is-active" : "") +
          '" data-view="' +
          id +
          '" aria-pressed="' +
          (view === id) +
          '">' +
          esc(label) +
          "</button>",
      )
      .join("") +
    '<button type="button" class="hh-btn hh-btn--ghost ag-pill' +
    (rotating ? " is-active" : "") +
    '" id="ag-rot" aria-pressed="' +
    rotating +
    '">' +
    esc(t("rotate")) +
    "</button>"
  box.querySelectorAll("[data-view]").forEach((b) =>
    b.addEventListener("click", () => {
      view = b.getAttribute("data-view")
      applyView()
    }),
  )
  $("ag-rot").addEventListener("click", toggleRotate)
}

function toggleRotate() {
  rotating = !rotating
  clearInterval(rotTimer)
  if (rotating) {
    rotTimer = setInterval(() => {
      if (!nv) return
      try {
        nv.azimuth = (nv.azimuth + 1.2) % 360
      } catch (e) {}
    }, 40)
  }
  renderViews()
}

function renderCases() {
  $("ag-cases").innerHTML = CASES.map(
    (c, i) =>
      '<button type="button" class="hh-btn hh-btn--ghost ag-pill' +
      (i === caseIdx ? " is-active" : "") +
      '" data-case="' +
      i +
      '" aria-pressed="' +
      (i === caseIdx) +
      '">' +
      esc(pick(c.name)) +
      "</button>",
  ).join("")
  $("ag-cases")
    .querySelectorAll("[data-case]")
    .forEach((b) =>
      b.addEventListener("click", () => {
        const i = Number(b.getAttribute("data-case"))
        if (i !== caseIdx) loadCase(i)
      }),
    )
  $("ag-casenote").textContent = pick(CASES[caseIdx].note)
}

function renderModes() {
  $("ag-modes").innerHTML = ["explore", "quiz"]
    .map(
      (m) =>
        '<button type="button" class="hh-btn hh-btn--ghost ag-pill' +
        (mode === m ? " is-active" : "") +
        '" data-mode="' +
        m +
        '" aria-pressed="' +
        (mode === m) +
        '">' +
        esc(t(m)) +
        "</button>",
    )
    .join("")
  $("ag-modes")
    .querySelectorAll("[data-mode]")
    .forEach((b) =>
      b.addEventListener("click", () => {
        mode = b.getAttribute("data-mode")
        if (mode === "quiz") newQuestion()
        else {
          sel = 0
          applyColours()
        }
        renderAll()
      }),
    )
}

function renderList() {
  const box = $("ag-list")
  if (mode === "quiz") {
    box.innerHTML = ""
    $("ag-sel").hidden = true
    return
  }
  let html =
    '<button type="button" class="bv-pick' + (sel === 0 ? " is-active" : "") + '" data-v="0">' + esc(t("all")) + "</button>"
  ORDER.forEach((v) => {
    const a = ART[v]
    const off = !present.has(v)
    html +=
      '<button type="button" class="bv-pick ag-pick' +
      (sel === v ? " is-active" : "") +
      (off ? " is-off" : "") +
      '" data-v="' +
      v +
      '"><i style="background:rgb(' +
      a.rgb.join(",") +
      ')"></i>' +
      esc(artName(v)) +
      "</button>"
  })
  box.innerHTML = html
  box.querySelectorAll("[data-v]").forEach((b) => b.addEventListener("click", () => select(Number(b.getAttribute("data-v")))))
  const s = $("ag-sel")
  s.hidden = false
  s.innerHTML =
    '<option value="0">' +
    esc(t("all")) +
    "</option>" +
    ORDER.map((v) => '<option value="' + v + '"' + (sel === v ? " selected" : "") + ">" + esc(artName(v)) + (present.has(v) ? "" : " ·") + "</option>").join("")
  s.value = String(sel)
}

function renderCard() {
  const card = $("ag-card")
  if (mode === "quiz") return renderQuiz()
  if (!sel) {
    card.innerHTML = '<p class="bv-intro">' + esc(t("pickHint")) + "</p>"
    return
  }
  const a = ART[sel]
  const info = INFO[a.k]
  let html = '<h2 class="bv-name">' + esc(artName(sel)) + "</h2>"
  if (!present.has(sel)) html += '<p class="ag-miss">' + esc(t("missing")) + "</p>"
  html += "<p>" + esc(pick(info.what)) + "</p>"
  html += '<p class="bv-tell">' + esc(pick(info.block)) + "</p>"
  const links = []
  if (a.link) links.push('<a href="../blood-supply/?a=' + esc(a.link) + '">' + esc(t("stroke")) + "</a>")
  if (a.k === "pcom") links.push('<a href="../cranial-nerves/">' + esc(t("cn3")) + "</a>")
  if (links.length) html += '<p class="bv-more">' + links.join(" · ") + "</p>"
  card.innerHTML = html
}

function select(v) {
  sel = v
  applyColours()
  renderList()
  renderCard()
}

/* ---------- quiz ---------- */

function shuffle(a) {
  const o = a.slice()
  for (let i = o.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[o[i], o[j]] = [o[j], o[i]]
  }
  return o
}

function newQuestion() {
  const pool = ORDER.filter((v) => present.has(v) && v !== quiz.target)
  const target = pool[Math.floor(Math.random() * pool.length)]
  // distractors: different arteries first, then the same artery on the other side
  const others = shuffle(ORDER.filter((v) => v !== target && present.has(v)))
  const same = others.filter((v) => ART[v].k === ART[target].k)
  const diff = others.filter((v) => ART[v].k !== ART[target].k)
  const opts = shuffle([target, ...same.slice(0, 1), ...diff].slice(0, 4))
  quiz.target = target
  quiz.opts = opts
  quiz.picked = 0
  sel = target
  applyColours()
}

function renderQuiz() {
  const card = $("ag-card")
  let html = '<p class="bv-qp"><b>' + esc(t("qAsk")) + "</b></p>"
  html += '<div class="bv-opts">'
  quiz.opts.forEach((v) => {
    let cls = "hh-btn hh-btn--ghost bv-opt"
    if (quiz.picked) {
      if (v === quiz.target) cls += " is-right"
      else if (v === quiz.picked) cls += " is-wrong"
    }
    html += '<button type="button" class="' + cls + '" data-o="' + v + '"' + (quiz.picked ? " disabled" : "") + ">" + esc(artName(v)) + "</button>"
  })
  html += "</div>"
  if (quiz.picked) {
    const ok = quiz.picked === quiz.target
    html +=
      '<p class="bv-verdict ' +
      (ok ? "is-ok" : "is-bad") +
      '">' +
      esc(ok ? t("qRight") : t("qWrong") + " " + artName(quiz.target).replace(/^./, (c) => c.toLowerCase()) + ".") +
      "</p>"
    html += "<p>" + esc(pick(INFO[ART[quiz.target].k].what)) + "</p>"
    html += '<div class="bv-actions"><button type="button" class="hh-btn" id="ag-next">' + esc(t("qNext")) + "</button></div>"
  }
  html += '<p class="bv-score">' + esc(t("qScore")) + ": " + quiz.right + " / " + quiz.total + "</p>"
  card.innerHTML = html
  card.querySelectorAll("[data-o]").forEach((b) =>
    b.addEventListener("click", () => {
      if (quiz.picked) return
      quiz.picked = Number(b.getAttribute("data-o"))
      quiz.total += 1
      if (quiz.picked === quiz.target) quiz.right += 1
      renderQuiz()
    }),
  )
  const nx = $("ag-next")
  if (nx)
    nx.addEventListener("click", () => {
      newQuestion()
      renderQuiz()
    })
}

function renderAll() {
  renderCases()
  renderModes()
  renderViews()
  renderList()
  renderCard()
}

/* ---------- loading ---------- */

function overlay(text, err) {
  const o = $("ag-overlay")
  if (!text) {
    o.hidden = true
    return
  }
  o.hidden = false
  o.textContent = text
  o.classList.toggle("is-err", Boolean(err))
}

async function loadCase(i) {
  caseIdx = i
  sel = 0
  renderCases()
  overlay(t("loading"))
  const c = CASES[i]
  const name = "axon-cow-" + ++cmapSeq
  nv.addColormap(name, cmapFor(0))
  try {
    await nv.loadVolumes([
      { url: c.mra, colormap: "gray" },
      { url: c.cow, colormap: name, opacity: 1 },
    ])
  } catch (e) {
    overlay(t("webgl"), true)
    return
  }
  // which arteries this patient actually has
  present = new Set()
  try {
    const img = nv.volumes[1].img
    const seen = new Uint8Array(16)
    for (let k = 0; k < img.length; k++) seen[img[k] & 15] = 1
    for (let v = 1; v < 16; v++) if (seen[v] && ART[v]) present.add(v)
  } catch (e) {
    Object.keys(ART).forEach((k) => present.add(Number(k)))
  }
  overlay("")
  try {
    nv.azimuth = 180
    nv.elevation = -30
  } catch (e) {}
  if (mode === "quiz") newQuestion()
  applyView()
  renderAll()
}

function onLocation(d) {
  const out = $("ag-here")
  if (!out || !d) return
  const vals = Array.isArray(d.values) ? d.values : []
  const raw = vals[1] ? Number(Array.isArray(vals[1].value) ? vals[1].value[0] : vals[1].value) : 0
  const v = Math.round(raw)
  out.innerHTML = esc(t("here")) + ": <b>" + esc(ART[v] ? artName(v) : t("none")) + "</b>"
  if (ART[v] && mode === "explore" && view === "slices" && v !== sel) select(v)
}

async function boot() {
  try {
    nv = new NiiVue({
      backgroundColor: [0.008, 0.03, 0.06, 1],
      crosshairColor: [0.13, 0.83, 0.93, 1],
      is3DCrosshairVisible: false,
      isColorbarVisible: false,
      isLegendVisible: false,
      isOrientCubeVisible: false,
      placeholderText: "",
      sliceType: SLICE_TYPE.RENDER,
      multiplanarType: MULTIPLANAR_TYPE.AUTO,
      showRender: SHOW_RENDER.ALWAYS,
      isEqualSize: true,
      tileMargin: 0,
      primaryDragMode: DRAG_MODE.crosshair,
      secondaryDragMode: DRAG_MODE.contrast,
      volumeCinematic: { maxFrames: 256 },
    })
    nv.addEventListener("locationChange", (ev) => onLocation(ev.detail))
    window.__axonNv = nv
    const canvas = $("ag-gl")
    canvas.style.touchAction = "none"
    await nv.attachToCanvas(canvas)
  } catch (e) {
    overlay(t("webgl"), true)
    renderAll()
    return
  }
  const q = new URLSearchParams(location.search)
  const startCase = q.get("case") === "variant" ? 1 : 0
  await loadCase(startCase)
  const art = q.get("artery")
  if (art) {
    const hit = ORDER.find((v) => artName(v, true).toLowerCase() === art.toLowerCase() || ART[v].k === art.toLowerCase())
    if (hit) select(hit)
  }
}

$("ag-sel").addEventListener("change", (e) => select(Number(e.target.value)))

window.__neyronAfterSetLang = () => {
  renderAll()
  applyColours()
}

boot()
