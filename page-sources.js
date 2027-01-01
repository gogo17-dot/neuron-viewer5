/* AXON: "Data & further reading" box for pages without their own Sources section.
 * Data sources listed here are the ones AXON states on about.html#sources. Textbooks are
 * listed as further reading for the topic, not as a claim that every sentence comes from them. */
(function () {
  var BOOKS = {
    kandel: "Kandel ER, Koester JD, Mack SH, Siegelbaum SA. <em>Principles of Neural Science</em>. 6th ed. McGraw Hill, 2021.",
    purves: "Purves D et al. <em>Neuroscience</em>. 6th ed. Oxford University Press, 2018.",
    blumenfeld: "Blumenfeld H. <em>Neuroanatomy through Clinical Cases</em>. 3rd ed. Sinauer / Oxford University Press, 2021.",
    brainfacts: 'Society for Neuroscience. <a href="https://www.brainfacts.org/the-brain-facts-book" target="_blank" rel="noopener"><em>Brain Facts</em></a> (the book the International Brain Bee recommends).',
    hh: 'Hodgkin AL, Huxley AF. A quantitative description of membrane current and its application to conduction and excitation in nerve. <em>J Physiol</em> 1952;117:500–544. <a href="https://pubmed.ncbi.nlm.nih.gov/12991237/" target="_blank" rel="noopener">PubMed</a>',
  };
  var DATA = {
    open3d: { en: "3D models built from open anatomical atlases (listed on the About page).", az: "3D modellər açıq anatomik atlaslar əsasında qurulub (Haqqında səhifəsində göstərilib)." },
    zanat: { en: "3D models: Z-Anatomy (open anatomical atlas).", az: "3D modellər: Z-Anatomy (açıq anatomik atlas)." },
    cit: { en: "Subcortical nuclei: CIT168 subcortical atlas.", az: "Qabıqaltı nüvələr: CIT168 qabıqaltı atlası." },
    suit: { en: "Cerebellum: SUIT cerebellar atlas.", az: "Beyincik: SUIT beyincik atlası." },
    hcp: { en: "Optic radiation tractography: HCP-1065 atlas (Yeh, 2022), Human Connectome Project data.", az: "Görmə şüalanması traktoqrafiyası: HCP-1065 atlası (Yeh, 2022), Human Connectome Project məlumatları." },
    mri: { en: "MRI data courtesy of Chris Rorden (McCausland Center for Brain Imaging) and the ICBM 152 atlases, shown with the open-source NiiVue viewer.", az: "MRT məlumatları Chris Rorden (McCausland Beyin Görüntüləmə Mərkəzi) və ICBM 152 atlaslarının izni ilə, açıq mənbəli NiiVue proqramı ilə göstərilir." },
    hcp: { en: "fMRI: Human Connectome Project group task maps (Barch et al., NeuroImage 2013), NeuroVault collection 457, CC0.", az: "fMRT: Human Connectome Project qrup tapşırıq xəritələri (Barch və b., NeuroImage 2013), NeuroVault kolleksiyası 457, CC0." },
    topcow: { en: "Angiography: TopCoW 2024 challenge data (University Hospital Zurich), Yang K. et al., arXiv 2312.17670. Non-commercial use with attribution.", az: "Angioqrafiya: TopCoW 2024 müsabiqə məlumatları (Sürix Universitet Xəstəxanası), Yang K. və b., arXiv 2312.17670. Mənbə göstərilməklə qeyri-kommersiya istifadəsi." },
    own: { en: "Questions and cases are written by AXON in its own words, following the Brain Facts structure.", az: "Suallar və hallar Brain Facts strukturuna uyğun olaraq AXON tərəfindən öz sözlərimizlə yazılıb." },
  };
  var atlas = { data: ["open3d"], books: ["kandel", "blumenfeld"] };
  var BB = { data: ["own"], books: ["brainfacts", "kandel"] };
  var PAGES = {
    "atlas.html": atlas, "atlas-hub.html": atlas, "atlas-neuron.html": atlas, "neuronatlas": atlas,
    "brainstem": atlas, "cerebral-cortex": atlas, "cranial-nerves": atlas, "limbic": atlas,
    "meninges": atlas, "ventricles": atlas, "white-matter": atlas, "ear-pathway": atlas,
    "diencephalon": { data: ["open3d", "cit"], books: ["kandel", "blumenfeld"] },
    "basal-ganglia": { data: ["zanat", "cit"], books: ["kandel", "blumenfeld"] },
    "cerebellum": { data: ["zanat", "suit"], books: ["kandel", "blumenfeld"] },
    "visual-pathway": { data: ["open3d", "hcp"], books: ["kandel", "purves"] },
    "angiography": { data: ["topcow"], books: ["blumenfeld", "kandel"] },
    "macro-micro": { data: [], books: ["kandel", "blumenfeld"] },
    "fmri": { data: ["hcp"], books: ["kandel"] },
    "brain-scans": { data: ["mri"], books: ["blumenfeld"] }, "brain-scans.html": { data: ["mri"], books: ["blumenfeld"] },
    "brain-bee-anatomy.html": { data: ["open3d", "own"], books: ["brainfacts", "kandel"] },
    "brain-bee-diagnosis.html": { data: ["own"], books: ["brainfacts", "blumenfeld"] },
    "brain-bee-exam.html": BB, "brain-bee-mock.html": BB, "brain-bee-lessons.html": BB, "brain-bee-live.html": BB,
    "practice.html": BB, "practice-mistakes.html": BB,
    "sindromlar.html": { data: [], books: ["blumenfeld", "kandel"] },
    "synapse.html": { data: [], books: ["kandel", "purves"] },
    "neuron-dynamics.html": { data: [], books: ["hh", "kandel"] },
    "hodgkin-huxley.html": { data: [], books: ["hh", "kandel"] }, "hodgkin-huxley": { data: [], books: ["hh", "kandel"] },
  };

  var parts = location.pathname.replace(/^\/+/, "").split("/");
  var keyName = parts.length > 1 && (parts[1] === "" || parts[1] === "index.html") ? parts[0] : parts[parts.length - 1] || "index.html";
  var cfg = PAGES[keyName];
  if (!cfg || document.getElementById("axon-sources")) return;
  var up = parts.length > 1 ? "../" : "";

  function lang() { return document.documentElement.lang === "az" ? "az" : "en"; }
  function render(box) {
    var L = lang();
    var h = '<p class="axon-sources__h">' + (L === "az" ? "Məlumat və əlavə oxu" : "Data & further reading") + "</p><ul>";
    cfg.data.forEach(function (k) { h += "<li>" + DATA[k][L] + "</li>"; });
    cfg.books.forEach(function (k) { h += "<li>" + BOOKS[k] + "</li>"; });
    h += '</ul><p class="axon-sources__f"><a href="' + up + 'about.html#sources">' + (L === "az" ? "AXON məzmunu necə yoxlayır" : "How AXON checks content") + '</a> · <a href="mailto:electricaxon26@gmail.com?subject=AXON%20correction">' + (L === "az" ? "Səhvi bildir" : "Report a mistake") + "</a></p>";
    box.innerHTML = h;
  }
  function mount() {
    var css = document.createElement("style");
    css.textContent = "#axon-sources{max-width:900px;margin:2rem auto 1rem;padding:1rem 1.2rem;border:1px solid var(--border,#1e2a33);border-radius:12px;background:var(--card-bg,rgba(255,255,255,.03));color:var(--text-muted,#9aa7b0);font-size:.8rem;line-height:1.55;position:relative;z-index:2}#axon-sources ul{margin:.3rem 0 .5rem;padding-left:1.1rem}#axon-sources li{margin:.25rem 0}#axon-sources a{color:var(--accent,#2ee59d)}.axon-sources__h{margin:0;font-size:.7rem;letter-spacing:.14em;text-transform:uppercase;color:var(--accent,#2ee59d)}.axon-sources__f{margin:0}";
    document.head.appendChild(css);
    var box = document.createElement("aside");
    box.id = "axon-sources";
    box.setAttribute("aria-label", "Sources");
    var footer = document.querySelector("footer.site-footer");
    if (footer && footer.parentNode) footer.parentNode.insertBefore(box, footer);
    else document.body.appendChild(box);
    render(box);
    var prev = window.__neyronAfterSetLang;
    window.__neyronAfterSetLang = function (l) { if (typeof prev === "function") prev(l); render(box); };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
