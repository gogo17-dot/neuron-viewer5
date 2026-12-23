/**
 * Quick check at the end of a lesson: 3 multiple-choice questions on what
 * the lesson just taught. Bank questions come from practice-data.js and are
 * saved like practice answers (attempts, spaced review, streak). The few
 * lesson-only questions below (disorder lessons, which have no matching bank
 * questions) are not saved anywhere and are not part of the 451-question bank.
 *
 * brain-bee-lessons.js renders <div id="bb-lesson-check" data-lesson="id">
 * and calls window.AXON_lessonCheck() after each render.
 */
import { questions } from "./practice-data.js";
import { createLocalStorageAdapter, recordAttempt, applyReview } from "./practice-engine.js";

/* Lessons whose practice module covers several lessons get a hand-picked list,
   so the vision lesson is never checked on hearing. Others use their module. */
const PICKS = {
  "neuron-structure": ["axon-hillock", "oligo", "na-soma-synthesis", "na-neuron-shapes", "na-microglia", "na-dendritic-spines"],
  "neuron-action-potential": ["na-rising", "rest-k", "repolarization-k", "all-or-none", "refractory", "na-threshold", "na-undershoot", "na-k-pump"],
  "neuron-conduction": ["myelin-speed", "oligo", "na-diameter-velocity", "na-demyelination-block", "na-one-way"],
  vision: ["rods-cones", "ganglion-cells", "lgn", "hemianopia", "sn-fovea-acuity", "sn-blind-spot", "sn-photoreceptor-hyperpolarise"],
  "hearing-balance": ["cochlea", "tonotopy", "mgn", "sn-ossicles", "semicircular", "sn-otoliths", "vor", "sn-noise-damage"],
  "taste-smell-touch-pain": ["olfaction-thalamus", "sn-taste-map-myth", "pacinian", "sn-nociceptor-fibres", "sn-gate-control", "sn-referred-pain", "sn-flavour"],
  sleep: ["rem-atonia", "n3-delta", "scn-circadian", "sae-adenosine", "sae-sleep-cycle", "sae-narcolepsy-orexin"],
  "attention-emotion": ["fear-autonomic", "sae-selective-attention", "sae-two-routes"],
};

function q(id, en, az, choices, why) {
  return {
    id: "lc-" + id,
    local: true,
    prompt: { en, az },
    choices: choices.map((c, i) => ({ id: String(i), text: { en: c[0], az: c[1] } })),
    correctChoiceId: "0",
    explanation: { en: why[0], az: why[1] },
  };
}

const LOCAL = {
  "childhood-disorders": [
    q("cp", "What makes cerebral palsy different from a degenerative disorder?",
      "Serebral iflici degenerativ pozğunluqdan nə fərqləndirir?",
      [["The injury to the developing brain is non-progressive: it does not get worse", "İnkişaf edən beyindəki zədə proqressiv deyil: pisləşmir"],
       ["It always begins in adulthood", "Həmişə yetkin yaşda başlayır"],
       ["It is caused by misfolded proteins building up", "Səhv qatlanmış zülalların yığılması ilə yaranır"],
       ["It always disappears by adolescence", "Yeniyetməlikdə həmişə keçib gedir"]],
      ["Cerebral palsy comes from a one-time, non-progressive injury to the developing brain. Degenerative disorders keep losing neurons over time.",
       "Serebral iflic inkişaf edən beynin bir dəfəlik, proqressiv olmayan zədəsindən yaranır. Degenerativ pozğunluqlarda isə neyronlar zamanla itirilməyə davam edir."]),
    q("adhd", "ADHD is linked to altered development of which circuits?",
      "DEHS hansı dövrələrin dəyişmiş inkişafı ilə əlaqələndirilir?",
      [["Frontostriatal loops between the prefrontal cortex and the basal ganglia", "Prefrontal qabıq ilə bazal qanqliyalar arasındakı frontostriatal dövrələr"],
       ["The pathway from the retina to the visual cortex", "Tor qişadan görmə qabığına gedən yol"],
       ["Loops between the cerebellum and the brainstem", "Beyincik ilə beyin gövdəsi arasındakı dövrələr"],
       ["Connections between the hippocampus and the hypothalamus", "Hipokamp ilə hipotalamus arasındakı əlaqələr"]],
      ["ADHD is associated with frontostriatal circuits, the same prefrontal cortex–basal ganglia loops involved in impulse control.",
       "DEHS frontostriatal dövrələrlə, yəni impuls nəzarətində iştirak edən prefrontal qabıq–bazal qanqliyalar dövrələri ilə əlaqələndirilir."]),
    q("asd", "What does neuroimaging usually show in autism spectrum disorder?",
      "Autizm spektri pozğunluğunda neyrovizualizasiya adətən nə göstərir?",
      [["Differences in connectivity between brain regions", "Beyin sahələri arasındakı əlaqələrdə fərqlər"],
       ["Damage to one single brain structure", "Tək bir beyin strukturunun zədələnməsi"],
       ["Loss of dopamine neurons in the substantia nigra", "Qara maddədə dofamin neyronlarının itməsi"],
       ["Amyloid plaques and tau tangles", "Amiloid lövhələri və tau yumaqları"]],
      ["Autism has strong genetic roots but no single cause, and imaging shows differences in connectivity rather than damage to any one structure.",
       "Autizmin güclü genetik kökləri var, amma tək səbəbi yoxdur; görüntüləmə tək bir strukturun zədəsini deyil, əlaqələrdəki fərqləri göstərir."]),
  ],
  "degenerative-disorders": [
    q("ad", "Why is short-term memory loss usually the first symptom of Alzheimer's disease?",
      "Alzheimer xəstəliyində niyə adətən ilk əlamət qısamüddətli yaddaşın itməsidir?",
      [["Neuron loss begins in the hippocampus", "Neyron itkisi hippokampda başlayır"],
       ["Neuron loss begins in the cerebellum", "Neyron itkisi beyincikdə başlayır"],
       ["Dopamine neurons in the substantia nigra die first", "Əvvəlcə qara maddənin dofamin neyronları ölür"],
       ["Motor neurons in the spinal cord die first", "Əvvəlcə onurğa beynindəki hərəki neyronlar ölür"]],
      ["In Alzheimer's, amyloid-beta plaques and tau tangles go with neuron loss that starts in the hippocampus, then spreads through the cortex.",
       "Alzheimer xəstəliyində amiloid-beta lövhələri və tau yumaqları hippokampda başlayan, sonra qabığa yayılan neyron itkisi ilə müşayiət olunur."]),
    q("als", "Which neurons does ALS destroy?",
      "ALS hansı neyronları məhv edir?",
      [["Both upper and lower motor neurons, usually sparing sensation and thinking", "Həm yuxarı, həm aşağı hərəki neyronları; hiss və təfəkkür adətən qorunur"],
       ["Only sensory neurons", "Yalnız sensor neyronları"],
       ["Mainly neurons of the striatum", "Əsasən striatumun neyronlarını"],
       ["Mainly neurons of the hippocampus", "Əsasən hippokampın neyronlarını"]],
      ["ALS selectively degenerates upper and lower motor neurons, causing progressive weakness and eventually breathing failure.",
       "ALS seçici olaraq yuxarı və aşağı hərəki neyronları məhv edir, proqressiv zəiflik və sonda tənəffüs çatışmazlığı yaradır."]),
    q("hd", "Which statement about Huntington's disease is correct?",
      "Hantinqton xəstəliyi haqqında hansı fikir doğrudur?",
      [["It is a single-gene, autosomal dominant disease that hits the striatum", "Striatumu zədələyən, tək genli, autosom dominant xəstəlikdir"],
       ["It is an infection of the meninges", "Beyin qişalarının infeksiyasıdır"],
       ["It comes from a non-progressive injury at birth", "Doğuş zamanı proqressiv olmayan zədədən yaranır"],
       ["It mainly destroys the cerebellum", "Əsasən beyinciyi məhv edir"]],
      ["Huntington's is autosomal dominant: one copy of the faulty gene is enough. Degeneration centres on the striatum, causing chorea plus cognitive and psychiatric symptoms.",
       "Hantinqton autosom dominantdır: qüsurlu genin bir nüsxəsi kifayətdir. Degenerasiya striatumda cəmlənir, xorea, idrak və psixiatrik əlamətlər yaradır."]),
  ],
  "psychiatric-disorders": [
    q("dx", "How are psychiatric disorders diagnosed today?",
      "Psixiatrik pozğunluqlar bu gün necə diaqnoz qoyulur?",
      [["By patterns of symptoms; there is no definitive biomarker test", "Əlamətlərin məcmusuna görə; dəqiq biomarker testi yoxdur"],
       ["By a single blood test", "Tək bir qan analizi ilə"],
       ["By one standard brain scan", "Bir standart beyin skanı ilə"],
       ["By a genetic test", "Genetik testlə"]],
      ["Psychiatric diagnosis still relies on symptom patterns, although neuroscience has found consistent biological correlates.",
       "Psixiatrik diaqnoz hələ də əlamətlərin məcmusuna əsaslanır, baxmayaraq ki, neyroelm sabit bioloji əlaqələr tapıb."]),
    q("anx", "Anxiety disorders are most closely tied to:",
      "Narahatlıq pozğunluqları ən çox nə ilə bağlıdır?",
      [["An overreactive amygdala with weak control from the prefrontal cortex", "Həddən artıq aktiv badamcıq və prefrontal qabığın zəif nəzarəti"],
       ["Loss of dopamine neurons in the substantia nigra", "Qara maddədə dofamin neyronlarının itməsi"],
       ["Damage to the cerebellum", "Beyinciyin zədələnməsi"],
       ["A blocked cerebral aqueduct", "Tıxanmış beyin su kəməri"]],
      ["Anxiety centres on amygdala hyperreactivity and weak top-down regulation by the prefrontal cortex, which normally acts as a brake.",
       "Narahatlığın mərkəzində badamcığın hiperreaktivliyi və adətən əyləc rolunu oynayan prefrontal qabığın zəif nəzarəti dayanır."]),
    q("scz", "Which structural differences are linked to schizophrenia?",
      "Şizofreniya hansı struktur fərqlərlə əlaqələndirilir?",
      [["Modestly enlarged ventricles and reduced gray matter", "Bir qədər genişlənmiş mədəciklər və azalmış boz maddə"],
       ["Amyloid plaques and tau tangles", "Amiloid lövhələri və tau yumaqları"],
       ["Loss of upper and lower motor neurons", "Yuxarı və aşağı hərəki neyronların itməsi"],
       ["No structural differences have ever been found", "Heç bir struktur fərq tapılmayıb"]],
      ["Alongside altered dopamine signalling, schizophrenia shows modestly enlarged ventricles and reduced gray matter volume.",
       "Dəyişmiş dofamin siqnalı ilə yanaşı, şizofreniyada bir qədər genişlənmiş mədəciklər və azalmış boz maddə həcmi görülür."]),
  ],
  "injury-illness": [
    q("img", "Why is fast brain imaging the first step in emergency stroke care?",
      "Təcili insult yardımında niyə ilk addım beynin sürətli görüntülənməsidir?",
      [["Clot-dissolving treatment helps an ischemic stroke but would worsen a hemorrhagic one", "Laxtanı həll edən müalicə işemik insulta kömək edir, hemorragik insultu isə pisləşdirər"],
       ["Imaging itself dissolves the clot", "Görüntüləmənin özü laxtanı həll edir"],
       ["All strokes are hemorrhagic", "Bütün insultlar hemorragikdir"],
       ["It is needed to measure the patient's IQ", "Xəstənin IQ-sunu ölçmək üçün lazımdır"]],
      ["The two kinds of stroke need opposite treatment, so doctors must see which one it is before giving clot-dissolving drugs.",
       "İki növ insult əks müalicə tələb edir, buna görə həkimlər laxtanı həll edən dərmanı verməzdən əvvəl hansı növ olduğunu görməlidirlər."]),
    q("isch", "Roughly what share of strokes are ischemic (caused by a blocked vessel)?",
      "İnsultların təxminən hansı hissəsi işemikdir (tıxanmış damar səbəbindən)?",
      [["About 85%", "Təxminən 85%"], ["About 15%", "Təxminən 15%"], ["About 50%", "Təxminən 50%"], ["Almost 100%", "Demək olar 100%"]],
      ["About 85% of strokes are ischemic; the rest are hemorrhagic, from a ruptured vessel.",
       "İnsultların təxminən 85%-i işemikdir; qalanı yırtılmış damardan yaranan hemorragik insultdur."]),
    q("inf", "What is the difference between meningitis and encephalitis?",
      "Meningit ilə ensefalit arasındakı fərq nədir?",
      [["Meningitis infects the meninges; encephalitis infects the brain tissue itself", "Meningit beyin qişalarını, ensefalit isə beyin toxumasının özünü yoluxdurur"],
       ["Meningitis infects the brain tissue; encephalitis infects the meninges", "Meningit beyin toxumasını, ensefalit isə beyin qişalarını yoluxdurur"],
       ["Both are types of bleeding in the brain", "Hər ikisi beyində qanaxma növüdür"],
       ["Both are degenerative diseases", "Hər ikisi degenerativ xəstəlikdir"]],
      ["Meningitis is infection of the meninges, encephalitis of the brain tissue. Where the infection sits is a big part of why their severity differs.",
       "Meningit beyin qişalarının, ensefalit isə beyin toxumasının infeksiyasıdır. İnfeksiyanın yeri onların ağırlığının niyə fərqləndiyinin əsas səbəblərindəndir."]),
  ],
};

const TXT = {
  title: { en: "Quick check", az: "Qısa yoxlama" },
  intro: { en: "Three questions on what you just read.", az: "İndi oxuduğunuz mövzudan üç sual." },
  right: { en: "Correct.", az: "Düzdür." },
  wrong: { en: "Not quite.", az: "Tam deyil." },
  score: { en: "You got {n} of {t}.", az: "{t} sualdan {n}-i düz." },
  again: { en: "New questions", az: "Yeni suallar" },
};

const byId = new Map(questions.map((x) => [x.id, x]));
const adapter = createLocalStorageAdapter();

function lang() {
  return document.documentElement.getAttribute("lang") === "az" ? "az" : "en";
}
function pick(v) {
  if (v == null) return "";
  return typeof v === "object" ? v[lang()] || v.en || "" : v;
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function shuffle(a) {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

function poolFor(lessonId) {
  if (LOCAL[lessonId]) return LOCAL[lessonId];
  const lesson = (window.BB_LESSONS || (typeof BB_LESSONS !== "undefined" ? BB_LESSONS : [])).find((l) => l.id === lessonId);
  if (PICKS[lessonId]) return PICKS[lessonId].map((id) => byId.get(id)).filter(Boolean);
  if (!lesson || !lesson.moduleId) return [];
  return questions.filter((x) => x.moduleId === lesson.moduleId && x.type === "mcq");
}

/* State survives a language switch (re-render) but not a page reload. */
let state = null;

function mount() {
  const el = document.getElementById("bb-lesson-check");
  if (!el) return;
  const lessonId = el.getAttribute("data-lesson");
  if (!state || state.lessonId !== lessonId) {
    const pool = poolFor(lessonId);
    if (pool.length < 3) { el.innerHTML = ""; return; }
    state = {
      lessonId,
      items: shuffle(pool).slice(0, 3).map((x) => ({ q: x, order: shuffle(x.choices.map((c) => c.id)), picked: null })),
    };
  }
  draw(el);
}

function draw(el) {
  let html = '<section class="bb-check" aria-labelledby="bb-check-h"><h2 class="bb-check__title" id="bb-check-h">' +
    esc(pick(TXT.title)) + '</h2><p class="bb-hint">' + esc(pick(TXT.intro)) + "</p>";
  state.items.forEach((it, i) => {
    const q = it.q;
    html += '<div class="bb-check__item"><p class="bb-quiz-q">' + (i + 1) + ". " + esc(pick(q.prompt)) + '</p><div class="bb-choice-list">';
    it.order.forEach((cid) => {
      const c = q.choices.find((x) => x.id === cid);
      let cls = "bb-choice";
      if (it.picked != null) {
        if (cid === q.correctChoiceId) cls += " is-right";
        else if (cid === it.picked) cls += " is-wrong";
      }
      html += '<button type="button" class="' + cls + '" data-i="' + i + '" data-c="' + esc(cid) + '"' +
        (it.picked != null ? " disabled" : "") + ">" + esc(pick(c.text)) + "</button>";
    });
    html += "</div>";
    if (it.picked != null) {
      const ok = it.picked === q.correctChoiceId;
      html += '<p class="bb-check__why"><strong class="' + (ok ? "is-ok" : "is-no") + '">' + esc(pick(ok ? TXT.right : TXT.wrong)) +
        "</strong> " + esc(pick(q.explanation)) + "</p>";
    }
    html += "</div>";
  });
  if (state.items.every((it) => it.picked != null)) {
    const n = state.items.filter((it) => it.picked === it.q.correctChoiceId).length;
    html += '<p class="bb-check__score">' + esc(pick(TXT.score).replace("{n}", n).replace("{t}", state.items.length)) +
      ' <button type="button" class="about-action about-action--ghost bb-check__again">' + esc(pick(TXT.again)) + "</button></p>";
  }
  html += "</section>";
  el.innerHTML = html;
}

function answer(i, cid) {
  const it = state.items[i];
  if (!it || it.picked != null) return;
  it.picked = cid;
  const correct = cid === it.q.correctChoiceId;
  if (!it.q.local) {
    try {
      recordAttempt(adapter, {
        questionId: it.q.id,
        moduleId: it.q.moduleId || "",
        correct,
        userAnswer: cid,
        secondsTaken: 0,
        timestamp: new Date().toISOString(),
        source: "lesson-check",
      });
      applyReview(adapter, it.q.id, correct);
    } catch (e) { /* storage blocked: the check still works */ }
  }
  if (window.BBProgress && window.BBProgress.touchActivity) {
    try { window.BBProgress.touchActivity({ correct }); } catch (e) {}
  }
  draw(document.getElementById("bb-lesson-check"));
}

document.addEventListener("click", (e) => {
  const b = e.target.closest("#bb-lesson-check .bb-choice");
  if (b) { answer(Number(b.getAttribute("data-i")), b.getAttribute("data-c")); return; }
  if (e.target.closest("#bb-lesson-check .bb-check__again")) {
    state = null;
    mount();
  }
});

window.AXON_lessonCheck = mount;
mount();
