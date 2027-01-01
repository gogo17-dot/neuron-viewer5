// fMRI maps: group-average task activation from the Human Connectome Project
// (NeuroVault collection 457, CC0) on the MNI152 brain.
import NiiVue, { SLICE_TYPE, MULTIPLANAR_TYPE, SHOW_RENDER, DRAG_MODE } from "https://cdn.jsdelivr.net/npm/@niivue/niivue@1.0.0-rc.369/dist/standalone/niivue.js"

const $ = (id) => document.getElementById(id)
const lang = () => (document.documentElement.getAttribute("lang") === "az" ? "az" : "en")
const pick = (v) => (v && typeof v === "object" ? v[lang()] || v.en : v || "")
const esc = (s) =>
  String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")

const BASE = "../brain-scans/scans-data/mni152.nii.gz"
let CMAP = "warm"

const TASKS = [
  {
    id: "hand",
    thr: 12.4,
    max: 26.6,
    peak: [-38, -22, 50],
    name: { en: "Moving the right hand", az: "Sağ əlin hərəkəti" },
    task: { en: "Tapping the fingers of the right hand when cued.", az: "İşarə veriləndə sağ əlin barmaqlarını vurmaq." },
    lit: {
      en: "The left precentral gyrus, at the hand area of the primary motor cortex. Also the right half of the cerebellum: the cortex controls the opposite side of the body, but the cerebellum works on the same side.",
      az: "Sol presentral qırış, birincili hərəki qabığın əl sahəsində. Həmçinin beyinciyin sağ yarısı: qabıq bədənin əks tərəfini idarə edir, beyincik isə eyni tərəfdə işləyir.",
    },
    fact: {
      en: "A stroke in the left motor cortex weakens the right hand. A lesion in the right cerebellum makes the right hand clumsy.",
      az: "Sol hərəki qabıqda insult sağ əli zəiflədir. Sağ beyincikdə ocaq sağ əli yöndəmsiz edir.",
    },
  },
  {
    id: "foot",
    thr: 12.4,
    max: 26.5,
    peak: [4, -30, 70],
    name: { en: "Moving the left foot", az: "Sol ayağın hərəkəti" },
    task: { en: "Squeezing the toes of the left foot when cued.", az: "İşarə veriləndə sol ayağın barmaqlarını sıxmaq." },
    lit: {
      en: "The top of the right hemisphere, where it folds down to the midline: the leg area of the motor cortex in the paracentral lobule. Also the cerebellum.",
      az: "Sağ yarımkürənin təpəsi, orta xəttə doğru büküldüyü yer: parasentral paycıqda hərəki qabığın ayaq sahəsi. Həmçinin beyincik.",
    },
    fact: {
      en: "The leg area sits on the medial surface, fed by the anterior cerebral artery. That is why an ACA stroke weakens the leg more than the arm.",
      az: "Ayaq sahəsi medial səthdədir və ön beyin arteriyası ilə qidalanır. Ona görə ACA insultu ayağı qoldan çox zəiflədir.",
    },
    link: "../angiography/?artery=aca",
    linkLabel: { en: "See the ACA in 3D →", az: "ACA-nı 3D-də gör →" },
  },
  {
    id: "tongue",
    thr: 13.3,
    max: 28.5,
    peak: [-50, -10, 30],
    name: { en: "Moving the tongue", az: "Dilin hərəkəti" },
    task: { en: "Moving the tongue inside the mouth when cued.", az: "İşarə veriləndə dili ağızda hərəkət etdirmək." },
    lit: {
      en: "The lower part of the precentral gyrus on both sides, just above the lateral sulcus.",
      az: "Hər iki tərəfdə presentral qırışın aşağı hissəsi, lateral şırımın bir az üstündə.",
    },
    fact: {
      en: "Compare the three motor maps: foot at the top, hand in the middle, tongue at the bottom. That is the motor homunculus, measured in real brains.",
      az: "Üç hərəki xəritəni müqayisə et: ayaq yuxarıda, əl ortada, dil aşağıda. Bu, real beyinlərdə ölçülmüş hərəki homunkulusdur.",
    },
  },
  {
    id: "story",
    thr: 10.9,
    max: 23.4,
    peak: [-48, 26, -8],
    name: { en: "Listening to a story", az: "Hekayə dinləmək" },
    task: { en: "Listening to short stories, compared with doing spoken arithmetic.", az: "Qısa hekayələr dinləmək, səslə verilən hesab məsələləri ilə müqayisədə." },
    lit: {
      en: "Both temporal lobes along the superior temporal sulcus, and the left inferior frontal gyrus (Broca's area). The frontal part is clearly stronger on the left.",
      az: "Hər iki gicgah payında yuxarı gicgah şırımı boyunca və sol aşağı alın qırışında (Broka sahəsi). Alın hissəsi solda açıq-aydın daha güclüdür.",
    },
    fact: {
      en: "In most people, including most left-handers, language depends mainly on the left hemisphere.",
      az: "İnsanların çoxunda, solaxayların da çoxunda, dil əsasən sol yarımkürədən asılıdır.",
    },
  },
  {
    id: "face",
    thr: 8.1,
    max: 17.4,
    peak: [42, -46, -22],
    name: { en: "Looking at faces", az: "Üzlərə baxmaq" },
    task: { en: "Looking at photos of faces, compared with bodies, places and tools.", az: "Üz şəkillərinə baxmaq, bədən, yer və alət şəkilləri ilə müqayisədə." },
    lit: {
      en: "The fusiform gyrus on the underside of the temporal lobe, strongest on the right: the fusiform face area.",
      az: "Gicgah payının alt səthində iyşəkilli qırış, ən güclüsü sağda: iyşəkilli üz sahəsi.",
    },
    fact: {
      en: "Damage here can cause prosopagnosia: people see faces clearly but cannot tell whose face it is.",
      az: "Buranın zədələnməsi prosopaqnoziyaya səbəb ola bilər: insan üzləri aydın görür, amma kimin üzü olduğunu ayırd edə bilmir.",
    },
  },
  {
    id: "place",
    thr: 11.7,
    max: 25.1,
    peak: [30, -46, -8],
    name: { en: "Looking at places", az: "Yerlərə baxmaq" },
    task: { en: "Looking at photos of places and buildings, compared with faces, bodies and tools.", az: "Yer və bina şəkillərinə baxmaq, üz, bədən və alət şəkilləri ilə müqayisədə." },
    lit: {
      en: "The parahippocampal gyrus on the inner underside of the temporal lobe, on both sides: the parahippocampal place area.",
      az: "Gicgah payının daxili alt səthində hər iki tərəfdə parahipokampal qırış: parahipokampal yer sahəsi.",
    },
    fact: {
      en: "It sits right next to the hippocampus, which builds maps of space. Faces and places are handled by neighbouring strips of cortex.",
      az: "O, məkan xəritələri quran hipokampın düz yanındadır. Üzlər və yerlər qonşu qabıq zolaqlarında işlənir.",
    },
  },
  {
    id: "wm",
    thr: 9.1,
    max: 19.4,
    peak: [44, 38, 28],
    name: { en: "Holding things in mind", az: "Nəyisə yaddaşda saxlamaq" },
    task: {
      en: "Pressing a button when a picture matches the one two pictures back (2-back), compared with spotting one fixed picture (0-back).",
      az: "Şəkil iki addım əvvəlkinə uyğun gələndə düyməni basmaq (2-geri), bir sabit şəkli tapmaqla (0-geri) müqayisədə.",
    },
    lit: {
      en: "The dorsolateral prefrontal cortex and the parietal lobes on both sides: the working-memory network.",
      az: "Hər iki tərəfdə dorsolateral prefrontal qabıq və təpə payları: işçi yaddaş şəbəkəsi.",
    },
    fact: {
      en: "The prefrontal cortex is the last part of the brain to finish maturing, into the mid-20s.",
      az: "Prefrontal qabıq beynin yetkinləşməsini ən son bitirən hissəsidir, təxminən 25 yaşa qədər.",
    },
  },
  {
    id: "tom",
    thr: 9.6,
    max: 20.5,
    peak: [60, -54, 14],
    name: { en: "Reading other minds", az: "Başqalarının fikrini anlamaq" },
    task: {
      en: "Watching shapes move as if they were interacting socially, compared with random motion.",
      az: "Fiqurların sanki bir-biri ilə ünsiyyətdə olan kimi hərəkət etməsinə baxmaq, təsadüfi hərəkətlə müqayisədə.",
    },
    lit: {
      en: "The temporoparietal junction and the superior temporal sulcus on both sides. This network works out what others want and believe (theory of mind).",
      az: "Hər iki tərəfdə gicgah-təpə qovşağı və yuxarı gicgah şırımı. Bu şəbəkə başqalarının nə istədiyini və nəyə inandığını anlayır (zehin nəzəriyyəsi).",
    },
    fact: {
      en: "Children usually start passing false-belief tests, knowing that someone else can believe something untrue, around age 4.",
      az: "Uşaqlar adətən 4 yaş civarında yanlış inam testlərini keçməyə başlayır, yəni başqasının yanlış bir şeyə inana biləcəyini anlayırlar.",
    },
  },
  {
    id: "emotion",
    thr: 11.5,
    max: 24.6,
    peak: [18, -2, -14],
    name: { en: "Seeing fear and anger", az: "Qorxu və qəzəbi görmək" },
    task: {
      en: "Matching fearful and angry faces, compared with matching shapes.",
      az: "Qorxmuş və qəzəbli üzləri uyğunlaşdırmaq, fiqurları uyğunlaşdırmaqla müqayisədə.",
    },
    lit: {
      en: "The amygdala on both sides, deep in the front of the temporal lobe, plus the visual cortex and fusiform gyrus that process the faces.",
      az: "Hər iki tərəfdə gicgah payının ön hissəsinin dərinliyində badamcıq, üstəlik üzləri işləyən görmə qabığı və iyşəkilli qırış.",
    },
    fact: {
      en: "The amygdala helps flag threats. Damage to both amygdalae makes it hard to recognise fear in other people's faces.",
      az: "Badamcıq təhlükələri ayırd etməyə kömək edir. Hər iki badamcığın zədələnməsi başqalarının üzündə qorxunu tanımağı çətinləşdirir.",
    },
  },
]

const UI = {
  explore: { en: "Explore", az: "Araşdır" },
  quiz: { en: "Which task?", az: "Hansı tapşırıq?" },
  task: { en: "The task in the scanner", az: "Skanerdə tapşırıq" },
  lit: { en: "What lights up", az: "Nə işıqlanır" },
  fact: { en: "Brain Bee fact", az: "Brain Bee faktı" },
  peak: { en: "Jump to the peak", az: "Zirvəyə keç" },
  qAsk: { en: "Which task produced this map? Scroll through the slices before you answer.", az: "Bu xəritəni hansı tapşırıq yaradıb? Cavab verməzdən əvvəl kəsikləri gəz." },
  qRight: { en: "Correct.", az: "Düzdür." },
  qWrong: { en: "Not quite. It was:", az: "Tam yox. Bu idi:" },
  qNext: { en: "Next map", az: "Növbəti xəritə" },
  qScore: { en: "Score", az: "Hesab" },
  loading: { en: "Loading the maps…", az: "Xəritələr yüklənir…" },
  webgl: { en: "This device cannot show 3D scans (WebGL2 is off).", az: "Bu cihaz 3D skanları göstərə bilmir (WebGL2 sönülüdür)." },
  here: { en: "Crosshair", az: "Nişangah" },
  z: { en: "activation (z)", az: "aktivləşmə (z)" },
  none: { en: "below threshold", az: "həddən aşağı" },
}
const t = (k) => pick(UI[k]) || k

let nv = null
let cur = 0
let mode = "explore"
let quiz = { target: -1, opts: [], picked: -1, right: 0, total: 0 }
let loadSeq = 0

function overlay(text, err) {
  const o = $("fm-overlay")
  if (!text) {
    o.hidden = true
    return
  }
  o.hidden = false
  o.textContent = text
  o.classList.toggle("is-err", Boolean(err))
}

async function showTask(i, jump) {
  const T = TASKS[i]
  const seq = ++loadSeq
  overlay(t("loading"))
  try {
    while (nv.volumes.length > 1) await nv.removeVolume(nv.volumes.length - 1)
    await nv.addVolume({ url: "data/" + T.id + ".nii.gz?v=1", colormap: CMAP, calMin: T.thr, calMax: T.max, opacity: 0.95 })
  } catch (e) {
    overlay(t("webgl"), true)
    return
  }
  if (seq !== loadSeq) return
  overlay("")
  const lg = $("fm-legend")
  if (lg) lg.innerHTML = "<span>z " + T.thr.toFixed(0) + "</span><i></i><span>" + T.max.toFixed(0) + "+</span>"
  if (jump !== false) toPeak(T)
}

function toPeak(T) {
  try {
    nv.setCrosshairPos(T.peak)
  } catch (e) {
    try {
      const v = nv.mm2frac(T.peak)
      nv.scene.crosshairPos = v
      nv.drawScene()
    } catch (e2) {}
  }
}

function renderModes() {
  $("fm-modes").innerHTML = ["explore", "quiz"]
    .map(
      (m) =>
        '<button type="button" class="hh-btn hh-btn--ghost fm-pill' +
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
  $("fm-modes")
    .querySelectorAll("[data-mode]")
    .forEach((b) =>
      b.addEventListener("click", () => {
        const m = b.getAttribute("data-mode")
        if (m === mode) return
        mode = m
        if (mode === "quiz") newQuestion()
        else showTask(cur)
        renderAll()
      }),
    )
}

function renderList() {
  const box = $("fm-list")
  const sel = $("fm-sel")
  if (mode === "quiz") {
    box.innerHTML = ""
    sel.hidden = true
    return
  }
  box.innerHTML = TASKS.map(
    (T, i) => '<button type="button" class="bv-pick' + (i === cur ? " is-active" : "") + '" data-i="' + i + '">' + esc(pick(T.name)) + "</button>",
  ).join("")
  box.querySelectorAll("[data-i]").forEach((b) => b.addEventListener("click", () => choose(Number(b.getAttribute("data-i")))))
  sel.hidden = false
  sel.innerHTML = TASKS.map((T, i) => '<option value="' + i + '"' + (i === cur ? " selected" : "") + ">" + esc(pick(T.name)) + "</option>").join("")
}

function choose(i) {
  cur = i
  try {
    history.replaceState(null, "", "?task=" + TASKS[i].id)
  } catch (e) {}
  showTask(i)
  renderList()
  renderCard()
}

function renderCard() {
  const card = $("fm-card")
  if (mode === "quiz") return renderQuiz()
  const T = TASKS[cur]
  let h = '<h2 class="bv-name">' + esc(pick(T.name)) + "</h2>"
  h += '<p><b class="fm-k">' + esc(t("task")) + ".</b> " + esc(pick(T.task)) + "</p>"
  h += '<p><b class="fm-k">' + esc(t("lit")) + ".</b> " + esc(pick(T.lit)) + "</p>"
  h += '<p class="bv-tell">' + esc(pick(T.fact)) + "</p>"
  h += '<p class="bv-more"><button type="button" class="hh-btn hh-btn--ghost" id="fm-peak">' + esc(t("peak")) + "</button>"
  if (T.link) h += ' <a href="' + esc(T.link) + '">' + esc(pick(T.linkLabel)) + "</a>"
  h += "</p>"
  card.innerHTML = h
  $("fm-peak").addEventListener("click", () => toPeak(T))
}

function shuffle(a) {
  const o = a.slice()
  for (let i = o.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[o[i], o[j]] = [o[j], o[i]]
  }
  return o
}

function newQuestion() {
  const pool = TASKS.map((_, i) => i).filter((i) => i !== quiz.target)
  const target = pool[Math.floor(Math.random() * pool.length)]
  const others = shuffle(TASKS.map((_, i) => i).filter((i) => i !== target)).slice(0, 3)
  quiz.target = target
  quiz.opts = shuffle([target, ...others])
  quiz.picked = -1
  showTask(target, false)
  // start the quiz on a neutral spot so the crosshair does not give the answer away
  try {
    nv.setCrosshairPos([0, -18, 18])
  } catch (e) {}
}

function renderQuiz() {
  const card = $("fm-card")
  const done = quiz.picked >= 0
  let h = '<p class="bv-qp"><b>' + esc(t("qAsk")) + "</b></p><div class=\"bv-opts\">"
  quiz.opts.forEach((i) => {
    let cls = "hh-btn hh-btn--ghost bv-opt"
    if (done) {
      if (i === quiz.target) cls += " is-right"
      else if (i === quiz.picked) cls += " is-wrong"
    }
    h += '<button type="button" class="' + cls + '" data-o="' + i + '"' + (done ? " disabled" : "") + ">" + esc(pick(TASKS[i].name)) + "</button>"
  })
  h += "</div>"
  if (done) {
    const T = TASKS[quiz.target]
    const ok = quiz.picked === quiz.target
    h += '<p class="bv-verdict ' + (ok ? "is-ok" : "is-bad") + '">' + esc(ok ? t("qRight") : t("qWrong") + " " + pick(T.name).toLowerCase() + ".") + "</p>"
    h += "<p>" + esc(pick(T.lit)) + "</p>"
    h += '<div class="bv-actions"><button type="button" class="hh-btn" id="fm-next">' + esc(t("qNext")) + "</button></div>"
  }
  h += '<p class="bv-score">' + esc(t("qScore")) + ": " + quiz.right + " / " + quiz.total + "</p>"
  card.innerHTML = h
  card.querySelectorAll("[data-o]").forEach((b) =>
    b.addEventListener("click", () => {
      if (quiz.picked >= 0) return
      quiz.picked = Number(b.getAttribute("data-o"))
      quiz.total += 1
      if (quiz.picked === quiz.target) quiz.right += 1
      toPeak(TASKS[quiz.target])
      renderQuiz()
    }),
  )
  const nx = $("fm-next")
  if (nx)
    nx.addEventListener("click", () => {
      newQuestion()
      renderQuiz()
    })
}

function renderAll() {
  renderModes()
  renderList()
  renderCard()
}

function onLocation(d) {
  const out = $("fm-here")
  if (!out || !d) return
  const mm = d.mm ? Array.from(d.mm).slice(0, 3).map((x) => Math.round(x)) : null
  const vals = Array.isArray(d.values) ? d.values : []
  let z = vals[1] ? Number(Array.isArray(vals[1].value) ? vals[1].value[0] : vals[1].value) : 0
  const T = TASKS[mode === "quiz" ? quiz.target : cur]
  const shown = T && z >= T.thr
  out.innerHTML =
    esc(t("here")) +
    (mm ? " (" + mm.join(", ") + " mm)" : "") +
    ": <b>" +
    (shown ? esc(t("z")) + " " + z.toFixed(1) : esc(t("none"))) +
    "</b>"
}

async function boot() {
  try {
    nv = new NiiVue({
      backgroundColor: [0.008, 0.03, 0.06, 1],
      crosshairColor: [0.13, 0.83, 0.93, 1],
      isColorbarVisible: false,
      isLegendVisible: false,
      isOrientCubeVisible: false,
      placeholderText: "",
      sliceType: SLICE_TYPE.MULTIPLANAR,
      multiplanarType: MULTIPLANAR_TYPE.AUTO,
      showRender: SHOW_RENDER.ALWAYS,
      isEqualSize: true,
      tileMargin: 0,
      primaryDragMode: DRAG_MODE.crosshair,
      secondaryDragMode: DRAG_MODE.contrast,
    })
    nv.addEventListener("locationChange", (ev) => onLocation(ev.detail))
    window.__axonNv = nv
    const canvas = $("fm-gl")
    canvas.style.touchAction = "none"
    await nv.attachToCanvas(canvas)
    overlay(t("loading"))
    await nv.loadVolumes([{ url: BASE, colormap: "gray", colorbarVisible: false }])
    try {
      const names = nv.colormaps || []
      const low = names.map((n) => n.toLowerCase())
      CMAP = ["warm", "hot", "red"].find((n) => low.includes(n)) || "red"
    } catch (e) {}
  } catch (e) {
    overlay(t("webgl"), true)
    renderAll()
    return
  }
  const want = new URLSearchParams(location.search).get("task")
  TASKS.forEach((T, i) => {
    if (T.id === want) cur = i
  })
  await showTask(cur)
  renderAll()
}

$("fm-sel").addEventListener("change", (e) => choose(Number(e.target.value)))
window.__neyronAfterSetLang = renderAll
boot()
