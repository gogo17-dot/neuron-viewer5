/* Macro to micro: one structure at three scales. Real specimen photo -> MRI -> micrograph.
 * Micrograph files and credits come from brain-bee-histology-data.js so they stay in one place. */
(function () {
  "use strict"
  var H = window.AXON_HISTO || { slides: [] }
  function slide(id) {
    for (var i = 0; i < H.slides.length; i++) if (H.slides[i].id === id) return H.slides[i]
    return null
  }
  function lang() {
    return document.documentElement.getAttribute("lang") === "az" ? "az" : "en"
  }
  function p(v) {
    return v && typeof v === "object" ? v[lang()] || v.en : v || ""
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
  }

  var UI = {
    eye: { en: "Naked eye", az: "Adi gözlə" },
    eyeSub: { en: "Real specimen, about life size", az: "Real preparat, təxminən təbii ölçüdə" },
    mri: { en: "MRI", az: "MRT" },
    mriSub: { en: "Average of 152 living brains, 1 mm per pixel", az: "152 canlı beynin ortalaması, piksel başına 1 mm" },
    micro: { en: "Microscope", az: "Mikroskop" },
    microSub: { en: "Tissue slide, cells a few µm wide", az: "Toxuma preparatı, hüceyrələr bir neçə µm" },
    clinic: { en: "Why it matters", az: "Niyə vacibdir" },
    zoom: { en: "Zoom in", az: "Yaxınlaşdır" },
    open3: { en: "Explore", az: "Araşdır" },
    spec: { en: "All specimens →", az: "Bütün preparatlar →" },
    scan: { en: "Open in the MRI viewer →", az: "MRT-də aç →" },
    histo: { en: "Histology drill →", az: "Histologiya məşqi →" },
    credit: {
      en: "Specimen: John A. Beal, PhD, LSU Health Sciences Center Shreveport, CC BY 2.5. MRI: MNI152 average brain; outlines from open atlases (SUIT cerebellum, Julich-Brain, PD25). Micrographs:",
      az: "Preparat: John A. Beal, PhD, LSU Health Sciences Center Shreveport, CC BY 2.5. MRT: MNI152 orta beyin; konturlar açıq atlaslardan (SUIT beyincik, Julich-Brain, PD25). Mikrofotoşəkillər:",
    },
  }
  function t(k) {
    return p(UI[k])
  }

  var J = [
    {
      id: "cerebellum",
      name: { en: "Cerebellum", az: "Beyincik" },
      eye: {
        en: "Cut down the middle, the cerebellum shows a tree of white matter inside grey folds, the arbor vitae (\u201ctree of life\u201d). The arrow marks one fold, a folium of the vermis.",
        az: "Ortadan kəsiləndə beyincikdə boz qıvrımların içində ağ maddədən ağac görünür: arbor vitae (\u201chəyat ağacı\u201d). Ox bir qıvrımı, qurdun yarpaqcığını göstərir.",
      },
      mri: {
        en: "Midline sagittal T1 MRI, front of the head on the left. The green line is the cerebellum from an atlas. The same tree shows: white branches, grey cortex wrapped round them.",
        az: "Orta xətt üzrə sagittal T1 MRT, başın önü soldadır. Yaşıl xətt atlasdan beyincikdir. Eyni ağac görünür: ağ budaqlar və onları əhatə edən boz qabıq.",
      },
      micro: {
        en: "Every folium has the same three layers: a pale molecular layer outside, one row of big Purkinje cells, and a packed granular layer inside. Purkinje cells are the only output of the cerebellar cortex, and they inhibit their targets with GABA.",
        az: "Hər yarpaqcıqda eyni üç qat var: xaricdə solğun molekulyar qat, bir sıra iri Purkinye hüceyrəsi və içəridə sıx dənəvər qat. Purkinye hüceyrələri beyincik qabığının yeganə çıxışıdır və hədəflərini GABA ilə tormozlayır.",
      },
      clinic: {
        en: "Damage to the vermis makes standing and walking unsteady (truncal ataxia). Years of heavy drinking often hit the vermis first.",
        az: "Qurdun zədələnməsi durmağı və yeriməyi qeyri-sabit edir (gövdə ataksiyası). İllərlə çox içki içmək çox vaxt əvvəlcə qurdu zədələyir.",
      },
      slides: ["cerebellar-cortex", "purkinje-cell"],
      scan: "../brain-scans/index.html?region=cerebellum",
    },
    {
      id: "hippocampus",
      name: { en: "Hippocampus", az: "Hipokamp" },
      eye: {
        en: "With the lateral ventricle opened from the side, the hippocampus bulges into the floor of its temporal horn. Its curled shape gave it the Greek name for seahorse.",
        az: "Yan mədəcik yandan açılanda hipokamp onun gicgah buynuzunun döşəməsinə qabarır. Qıvrılmış forması ona yunanca dəniz atı adını verib.",
      },
      mri: {
        en: "Coronal T1 MRI through the thalamus. Green: the hippocampus on each side (CA fields, dentate gyrus and subiculum from the Julich-Brain atlas), next to the temporal horn.",
        az: "Talamusdan keçən koronar T1 MRT. Yaşıl: hər tərəfdə hipokamp (Julich-Brain atlasından CA sahələri, dişli qırış və subikulum), gicgah buynuzunun yanında.",
      },
      micro: {
        en: "A Nissl stain shows the dentate gyrus as a tight curved band of small granule cells. A Golgi stain picks out single pyramidal neurons, the main cells of CA1 and CA3, with their long apical dendrites.",
        az: "Nissl boyası dişli qırışı kiçik dənəvər hüceyrələrin sıx əyri zolağı kimi göstərir. Qolci boyası ayrı-ayrı piramidal neyronları, CA1 və CA3-ün əsas hüceyrələrini, uzun apikal dendritləri ilə birlikdə seçir.",
      },
      clinic: {
        en: "In Alzheimer's disease the hippocampus is among the first places to shrink, which is why forming new memories fails early.",
        az: "Alzheimer xəstəliyində hipokamp ilk kiçilən yerlərdən biridir, ona görə yeni xatirələrin yaranması erkən pozulur.",
      },
      slides: ["hippocampus", "pyramidal-neuron"],
      scan: "../brain-scans/index.html?q=hippocampus",
    },
    {
      id: "ventricle",
      name: { en: "Ventricles and CSF", az: "Mədəciklər və BOM" },
      eye: {
        en: "Opened from the side, each hemisphere holds a C-shaped cavity, the lateral ventricle. The arrow marks its body. In life it is full of cerebrospinal fluid (CSF).",
        az: "Yandan açılanda hər yarımkürədə C formalı boşluq var: yan mədəcik. Ox onun gövdəsini göstərir. Canlıda o, beyin-onurğa beyni mayesi (BOM) ilə doludur.",
      },
      mri: {
        en: "Axial T1 MRI. Fluid is dark on T1, so the lateral ventricles are the dark butterfly in the middle of the brain.",
        az: "Aksial T1 MRT. T1-də maye tündür, ona görə yan mədəciklər beynin ortasında tünd kəpənək kimi görünür.",
      },
      micro: {
        en: "CSF is made by the choroid plexus: tufts of capillaries covered by one layer of cuboidal epithelium, around 500 mL a day. The ventricle walls are lined by ependyma, a single row of cuboidal to columnar cells.",
        az: "BOM-u damar kələfi hasil edir: bir qat kubşəkilli epitellə örtülmüş kapilyar topaları, gündə təxminən 500 ml. Mədəcik divarlarını ependima örtür: bir sıra kubşəkilli-silindrik hüceyrə.",
      },
      clinic: {
        en: "If CSF cannot drain, the ventricles swell and press the brain outward: hydrocephalus.",
        az: "BOM axa bilməyəndə mədəciklər genişlənir və beyni çölə doğru sıxır: hidrosefaliya.",
      },
      slides: ["choroid-plexus", "ependyma"],
      scan: "../brain-scans/index.html?q=ventricle",
    },
    {
      id: "optic",
      name: { en: "Optic chiasm and retina", az: "Görmə çarpazı və torlu qişa" },
      eye: {
        en: "Under the brain the two optic nerves meet in the optic chiasm (arrow). Fibres from the inner (nasal) half of each retina cross to the other side here.",
        az: "Beynin altında iki görmə siniri görmə çarpazında (ox) birləşir. Hər torlu qişanın daxili (burun) yarısından gələn liflər burada o biri tərəfə keçir.",
      },
      mri: {
        en: "Coronal T1 MRI through the chiasm: the bright bar at the arrow, sitting just above the pituitary stalk.",
        az: "Çarpazdan keçən koronar T1 MRT: oxun göstərdiyi parlaq zolaq, hipofiz ayaqcığının bir az üstündə.",
      },
      micro: {
        en: "The axons in the chiasm start in the retina, in its ganglion cell layer. Light has to pass through every layer of the retina to reach the rods and cones at the back.",
        az: "Çarpazdakı aksonlar torlu qişada, onun qanqlioz hüceyrələr qatında başlayır. İşıq arxadakı çöplərə və kolbaciklərə çatmaq üçün torlu qişanın bütün qatlarından keçməlidir.",
      },
      clinic: {
        en: "A pituitary tumour pushing up on the chiasm cuts the crossing fibres: both outer halves of the visual field are lost (bitemporal hemianopia).",
        az: "Hipofiz şişi çarpazı aşağıdan sıxanda çarpazlaşan liflər zədələnir: görmə sahəsinin hər iki xarici yarısı itir (bitemporal hemianopiya).",
      },
      slides: ["retina"],
      scan: "../visual-pathway/",
      scanLabel: { en: "Visual pathway lab →", az: "Görmə yolu laboratoriyası →" },
    },
    {
      id: "midbrain",
      name: { en: "Midbrain and Parkinson's", az: "Orta beyin və Parkinson" },
      eye: {
        en: "A coronal slice cut down through the brainstem. The arrow marks the midbrain. In a fresh cut the substantia nigra shows as a dark band, coloured by the pigment neuromelanin.",
        az: "Beyin gövdəsindən aşağı kəsilmiş koronar dilim. Ox orta beyni göstərir. Təzə kəsikdə qara maddə neyromelanin piqmenti ilə rənglənmiş tünd zolaq kimi görünür.",
      },
      mri: {
        en: "Coronal T1 MRI at the same level. Green: the substantia nigra on each side (PD25 atlas), just above the cerebral peduncles.",
        az: "Eyni səviyyədə koronar T1 MRT. Yaşıl: hər tərəfdə qara maddə (PD25 atlası), beyin ayaqcıqlarının bir az üstündə.",
      },
      micro: {
        en: "In Parkinson's disease the dopamine neurons of the nigra die. Many of the survivors carry Lewy bodies: round clumps of the protein α-synuclein, stained brown here.",
        az: "Parkinson xəstəliyində qara maddənin dofamin neyronları ölür. Sağ qalanların çoxunda Levi cisimcikləri olur: α-sinuklein zülalının yumru topaları, burada qəhvəyi boyanıb.",
      },
      clinic: {
        en: "Symptoms start only after a large share of the nigral dopamine neurons is already gone: slowness, stiffness and a tremor at rest.",
        az: "Əlamətlər yalnız qara maddənin dofamin neyronlarının böyük hissəsi artıq məhv olandan sonra başlayır: ləngimə, sərtlik və sakit vəziyyətdə titrəmə.",
      },
      slides: ["lewy-body"],
      scan: "../brain-scans/index.html?region=nigra",
    },
  ]

  var cur = 0
  var app = document.getElementById("mm-app")

  function credits(j) {
    return j.slides
      .map(function (id) {
        var s = slide(id)
        if (!s || !s.photo) return ""
        var c = esc(s.photo.credit) + (s.photo.license ? ", " + esc(s.photo.license) : "")
        return s.photo.source ? '<a href="' + esc(s.photo.source) + '" target="_blank" rel="noopener">' + c + "</a>" : c
      })
      .filter(Boolean)
      .join("; ")
  }

  function step(n, title, sub, imgs, text, link) {
    var h = '<section class="mm-step"><header class="mm-step__h"><span class="mm-step__n">' + n + "</span><div><h3>" + esc(title) + "</h3><small>" + esc(sub) + "</small></div></header>"
    h += '<div class="mm-imgs mm-imgs--' + imgs.length + '">'
    imgs.forEach(function (im) {
      h += '<figure><img src="' + esc(im.src) + '" alt="' + esc(im.alt) + '" loading="lazy" decoding="async">' + (im.cap ? "<figcaption>" + esc(im.cap) + "</figcaption>" : "") + "</figure>"
    })
    h += "</div><p>" + esc(text) + "</p>"
    if (link) h += '<p class="mm-link">' + link + "</p>"
    return h + "</section>"
  }

  function render() {
    var j = J[cur]
    var h = '<div class="mm-tabs" role="tablist">'
    J.forEach(function (x, i) {
      h += '<button type="button" role="tab" class="mm-tab' + (i === cur ? " is-on" : "") + '" aria-selected="' + (i === cur) + '" data-j="' + i + '">' + esc(p(x.name)) + "</button>"
    })
    h += "</div>"
    var name = p(j.name)
    h += '<div class="mm-flow">'
    h += step(1, t("eye"), t("eyeSub"), [{ src: "../media/m2m/" + j.id + "-spec.jpg?v=1", alt: name }], p(j.eye), '<a href="../specimens/">' + esc(t("spec")) + "</a>")
    h += '<div class="mm-arrow" aria-hidden="true"><span class="mm-arrow__g">↓</span> <span class="mm-arrow__t">' + esc(t("zoom")) + "</span></div>"
    h += step(2, t("mri"), t("mriSub"), [{ src: "../media/m2m/" + j.id + "-mri.jpg?v=1", alt: name + " MRI" }], p(j.mri), '<a href="' + esc(j.scan) + '">' + esc(j.scanLabel ? p(j.scanLabel) : t("scan")) + "</a>")
    h += '<div class="mm-arrow" aria-hidden="true"><span class="mm-arrow__g">↓</span> <span class="mm-arrow__t">' + esc(t("zoom")) + "</span></div>"
    var imgs = j.slides
      .map(function (id) {
        var s = slide(id)
        return s && s.photo ? { src: "../" + s.photo.file, alt: p(s.name), cap: p(s.name) } : null
      })
      .filter(Boolean)
    h += step(3, t("micro"), t("microSub"), imgs, p(j.micro), '<a href="../brain-bee-histology.html">' + esc(t("histo")) + "</a>")
    h += "</div>"
    h += '<aside class="mm-clinic"><b>' + esc(t("clinic")) + "</b><p>" + esc(p(j.clinic)) + "</p></aside>"
    h += '<p class="mm-credit">' + esc(t("credit")) + " " + credits(j) + ".</p>"
    app.innerHTML = h
    app.querySelectorAll("[data-j]").forEach(function (b) {
      b.addEventListener("click", function () {
        cur = Number(b.getAttribute("data-j"))
        try {
          history.replaceState(null, "", "?s=" + J[cur].id)
        } catch (e) {}
        render()
      })
    })
  }

  var want = new URLSearchParams(location.search).get("s")
  J.forEach(function (x, i) {
    if (x.id === want) cur = i
  })
  window.__neyronAfterSetLang = render
  render()
})()
