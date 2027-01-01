"""Brain encyclopedia: one deep page per structure, plus the /brain/ hub.
Content lives in STRUCTURES below (English + Azerbaijani). Run from the repo root:
    python3 _qsrc/brain_pages.py
Writes brain/index.html and brain/<id>/index.html. Page chrome (head, nav, footer)
is copied from macro-micro/index.html so the encyclopedia matches the rest of the site.
"""
import html, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
E = html.escape


def T(en, az):
    return {"en": en, "az": az}


STRUCTURES = [
    {
        "id": "hippocampus",
        "system": T("Limbic system · Memory", "Limbik sistem · Yaddaş"),
        "name": T("Hippocampus", "Hipokamp"),
        "latin": "hippocampus (Greek hippokampos, “seahorse”)",
        "lead": T(
            "A curled ridge of grey matter on the floor of each lateral ventricle’s temporal horn. It turns today’s experiences into lasting memories and keeps a map of where you are.",
            "Hər yan mədəciyin gicgah buynuzunun döşəməsində qıvrılmış boz maddə tirəsi. Bugünkü təcrübələri uzunmüddətli xatirələrə çevirir və harada olduğunun xəritəsini saxlayır.",
        ),
        "facts": [
            (T("Location", "Yeri"), T("Medial temporal lobe, floor of the temporal horn of the lateral ventricle, one on each side", "Medial gicgah payı, yan mədəciyin gicgah buynuzunun döşəməsi, hər tərəfdə bir")),
            (T("Belongs to", "Aid olduğu sistem"), T("Hippocampal formation and the limbic system", "Hipokampal formasiya və limbik sistem")),
            (T("Parts", "Hissələri"), T("Dentate gyrus, cornu ammonis (CA1–CA4), subiculum", "Dişli qırış, Ammon buynuzu (CA1–CA4), subikulum")),
            (T("Main cells", "Əsas hüceyrələri"), T("Pyramidal neurons (CA fields), granule cells (dentate gyrus)", "Piramidal neyronlar (CA sahələri), dənəvər hüceyrələr (dişli qırış)")),
            (T("Main input", "Əsas giriş"), T("Entorhinal cortex, through the perforant path", "Entorinal qabıq, perforant yol vasitəsilə")),
            (T("Main output", "Əsas çıxış"), T("Fornix to the mammillary bodies and septal nuclei; subiculum back to the entorhinal cortex", "Tağ vasitəsilə məməyəbənzər cisimlərə və arakəsmə nüvələrinə; subikulumdan yenidən entorinal qabığa")),
            (T("Blood supply", "Qan təchizatı"), T("Mainly hippocampal branches of the posterior cerebral artery, with help from the anterior choroidal artery", "Əsasən arxa beyin arteriyasının hipokampal şaxələri, ön damar kələfi arteriyasının köməyi ilə")),
        ],
        "sections": [
            {
                "id": "anatomy",
                "title": T("Anatomy", "Anatomiya"),
                "paras": [
                    T(
                        "The hippocampus lies deep in the medial temporal lobe and bulges into the floor of the temporal horn of the lateral ventricle. From front to back it has a head, a body and a tail; the tail curves up under the splenium of the corpus callosum, where its fibres gather into the fornix.",
                        "Hipokamp medial gicgah payının dərinliyində yerləşir və yan mədəciyin gicgah buynuzunun döşəməsinə qabarır. Öndən arxaya başı, gövdəsi və quyruğu var; quyruq döyənəyin qalınlaşmasının altında yuxarı əyilir və lifləri burada tağa toplanır.",
                    ),
                    T(
                        "Cut across, it is an S-shaped roll: the dentate gyrus and the cornu ammonis (Ammon’s horn) interlock like two letters C. Ammon’s horn is divided into fields CA1 to CA4. CA1 is the most sensitive part of the brain to a lack of oxygen, so it is often the first to die after cardiac arrest.",
                        "Eninə kəsikdə S formalı bükülmədir: dişli qırış və Ammon buynuzu iki C hərfi kimi bir-birinə keçir. Ammon buynuzu CA1–CA4 sahələrinə bölünür. CA1 beyində oksigen çatışmazlığına ən həssas hissədir, ona görə ürək dayanmasından sonra çox vaxt ilk ölən odur.",
                    ),
                    T(
                        "Unlike the six-layered neocortex, the hippocampus is archicortex, with three layers. Its pyramidal neurons sit in a single tight band, which is why it shows up so clearly under the microscope.",
                        "Altıqatlı neokorteksdən fərqli olaraq hipokamp üçqatlı arxikorteksdir. Piramidal neyronları tək sıx zolaqda düzülür, ona görə mikroskop altında çox aydın görünür.",
                    ),
                ],
                "figs": [
                    {"src": "media/m2m/hippocampus-spec.jpg", "cap": T("Real specimen: the lateral ventricle opened from the side. The arrow marks the hippocampus.", "Real preparat: yan mədəcik yandan açılıb. Ox hipokampı göstərir."), "credit": "John A. Beal, PhD, LSU Health Sciences Center Shreveport, CC BY 2.5"},
                    {"src": "media/m2m/hippocampus-mri.jpg", "cap": T("Coronal MRI through the thalamus. Green: both hippocampi (Julich-Brain atlas).", "Talamusdan keçən koronar MRT. Yaşıl: hər iki hipokamp (Julich-Brain atlası)."), "credit": "MNI152 template; Julich-Brain atlas"},
                    {"src": "histology/photos/hippocampus-nissl.jpg", "cap": T("Nissl stain: the dentate gyrus and Ammon’s horn interlocking.", "Nissl boyası: dişli qırış və Ammon buynuzu bir-birinə keçir."), "credit": "NIH / brainmaps.org"},
                    {"src": "histology/photos/pyramidal-neuron.jpg", "cap": T("Golgi stain: a single hippocampal pyramidal neuron.", "Qolci boyası: tək hipokampal piramidal neyron."), "credit": "MethoxyRoxy, Wikimedia Commons"},
                ],
                "links": [
                    ("limbic/index.html?structure=01_Hippocampus_L", T("Rotate it in 3D", "3D-də fırlat")),
                    ("brain-scans/index.html?q=hippocampus", T("Find it on MRI", "MRT-də tap")),
                    ("macro-micro/?s=hippocampus", T("Specimen → MRI → microscope", "Preparat → MRT → mikroskop")),
                ],
            },
            {
                "id": "connections",
                "title": T("Connections", "Əlaqələr"),
                "paras": [
                    T(
                        "Information flows through the hippocampus in a loop called the trisynaptic circuit. The entorhinal cortex sends the perforant path to the granule cells of the dentate gyrus. Their mossy fibres reach CA3. CA3 sends Schaffer collaterals to CA1. CA1 passes the result to the subiculum, which sends it back to the entorhinal cortex and out through the fornix.",
                        "Məlumat hipokampdan trisinaptik dövrə adlanan halqa ilə keçir. Entorinal qabıq perforant yolu dişli qırışın dənəvər hüceyrələrinə göndərir. Onların mamırlı lifləri CA3-ə çatır. CA3 Şaffer kollaterallarını CA1-ə göndərir. CA1 nəticəni subikuluma ötürür, o da onu yenidən entorinal qabığa və tağ vasitəsilə çölə göndərir.",
                    ),
                    T(
                        "The hippocampus is also a station on the Papez circuit: hippocampus → fornix → mammillary bodies → mammillothalamic tract → anterior thalamic nucleus → cingulate gyrus → back to the parahippocampal gyrus and the hippocampus. Damage anywhere on this loop can disturb memory.",
                        "Hipokamp həm də Papez dövrəsinin stansiyasıdır: hipokamp → tağ → məməyəbənzər cisimlər → məməyəbənzər-talamik yol → talamusun ön nüvəsi → qurşaq qırışı → yenidən parahipokampal qırışa və hipokampa. Bu halqanın istənilən yerində zədə yaddaşı poza bilər.",
                    ),
                ],
                "links": [("limbic/index.html?structure=07_Fornix_L", T("See the fornix in 3D", "Tağı 3D-də gör"))],
            },
            {
                "id": "function",
                "title": T("Function", "Funksiyası"),
                "paras": [
                    T(
                        "Memory: the hippocampus is needed to form new declarative memories, the facts and events you can put into words. Over time many of these memories come to rely more on the neocortex, a process called consolidation. Skills and habits (procedural memory) do not depend on it.",
                        "Yaddaş: hipokamp yeni deklarativ xatirələrin, yəni sözlə ifadə edə biləcəyin fakt və hadisələrin yaranması üçün lazımdır. Zamanla bu xatirələrin çoxu daha çox neokorteksdən asılı olur; buna konsolidasiya deyilir. Bacarıqlar və vərdişlər (prosedur yaddaş) ondan asılı deyil.",
                    ),
                    T(
                        "Space: neurons in the rat hippocampus fire only when the animal is in one particular place. These place cells, together with the grid cells of the neighbouring entorhinal cortex, form an internal map of the surroundings.",
                        "Məkan: siçovulun hipokampındakı neyronlar yalnız heyvan müəyyən bir yerdə olanda aktivləşir. Bu yer hüceyrələri qonşu entorinal qabığın tor hüceyrələri ilə birlikdə ətrafın daxili xəritəsini yaradır.",
                    ),
                    T(
                        "Plasticity: long-term potentiation (LTP), the lasting strengthening of a synapse after strong activity and a leading cellular model of learning, was first described here. The dentate gyrus is also one of the few places where new neurons may form in the adult brain, although how much this happens in humans is still debated.",
                        "Plastiklik: güclü fəaliyyətdən sonra sinapsın uzunmüddətli güclənməsi (LTP), öyrənmənin əsas hüceyrə modellərindən biri, ilk dəfə burada təsvir olunub. Dişli qırış həm də yetkin beyində yeni neyronların yarana biləcəyi azsaylı yerlərdən biridir, amma insanda bunun nə qədər baş verdiyi hələ mübahisəlidir.",
                    ),
                ],
                "links": [("fmri/?task=place", T("fMRI: looking at places", "fMRT: yerlərə baxmaq"))],
            },
            {
                "id": "damage",
                "title": T("When it is damaged", "Zədələnəndə"),
                "paras": [
                    T(
                        "Anterograde amnesia: losing both hippocampi leaves a person unable to form new lasting memories of facts and events, while old memories, skills, language and intelligence largely remain. The patient H.M. is the classic case.",
                        "Anteroqrad amneziya: hər iki hipokampın itməsi insanı fakt və hadisələr barədə yeni uzunmüddətli xatirələr yarada bilməz vəziyyətə salır, köhnə xatirələr, bacarıqlar, nitq və intellekt isə əsasən qalır. H.M. pasiyenti klassik nümunədir.",
                    ),
                    T(
                        "Alzheimer’s disease: tau tangles appear first in the entorhinal region and then spread into the hippocampus, which is why trouble learning new things is often the earliest sign.",
                        "Alzheimer xəstəliyi: tau düyünləri əvvəlcə entorinal nahiyədə yaranır, sonra hipokampa yayılır; ona görə yeni şeyləri öyrənməkdə çətinlik çox vaxt ilk əlamətdir.",
                    ),
                    T(
                        "Temporal lobe epilepsy: a scarred, shrunken hippocampus (hippocampal sclerosis) is a common cause of focal seizures that do not respond to medicine. Removing it surgically can stop the seizures.",
                        "Gicgah payı epilepsiyası: çapıqlaşmış, kiçilmiş hipokamp (hipokampal skleroz) dərmana cavab verməyən fokal tutmaların tez-tez rast gəlinən səbəbidir. Cərrahi yolla çıxarılması tutmaları dayandıra bilər.",
                    ),
                    T(
                        "Other causes: lack of oxygen (cardiac arrest, carbon monoxide) hits CA1 first, and herpes simplex encephalitis attacks the medial temporal lobes.",
                        "Digər səbəblər: oksigen çatışmazlığı (ürək dayanması, dəm qazı) ilk olaraq CA1-i vurur, herpes simpleks ensefaliti isə medial gicgah paylarına hücum edir.",
                    ),
                ],
                "links": [("practice.html?module=memory", T("Practice questions on memory", "Yaddaş üzrə məşq sualları"))],
            },
            {
                "id": "history",
                "title": T("History", "Tarixi"),
                "paras": [
                    T(
                        "The Italian anatomist Julius Caesar Aranzi named it in the 16th century, after its resemblance to a seahorse. The name cornu ammonis comes from the curled horns of the Egyptian god Amun, often shown as a ram.",
                        "İtalyan anatom Yuli Sezar Aranzi onu XVI əsrdə dəniz atına bənzədiyinə görə adlandırıb. Ammon buynuzu adı tez-tez qoç kimi təsvir olunan Misir tanrısı Amunun qıvrım buynuzlarından gəlir.",
                    ),
                    T(
                        "In 1953 the surgeon William Scoville removed most of both medial temporal lobes from a young man with severe epilepsy, Henry Molaison (H.M.). His seizures improved, but he could no longer form new long-term memories. Brenda Milner’s studies of H.M. showed that memory depends on specific brain regions, and that different kinds of memory use different systems.",
                        "1953-cü ildə cərrah Uilyam Skovill ağır epilepsiyası olan gənc Henri Molezonun (H.M.) hər iki medial gicgah payının böyük hissəsini çıxardı. Tutmaları azaldı, amma o, artıq yeni uzunmüddətli xatirələr yarada bilmirdi. Brenda Milnerin H.M. üzərindəki tədqiqatları göstərdi ki, yaddaş konkret beyin sahələrindən asılıdır və müxtəlif yaddaş növləri müxtəlif sistemlərdən istifadə edir.",
                    ),
                ],
            },
        ],
        "studies": [
            {"year": 1957, "cite": "Scoville WB, Milner B", "title": "Loss of recent memory after bilateral hippocampal lesions", "journal": "J Neurol Neurosurg Psychiatry 20:11–21", "doi": "10.1136/jnnp.20.1.11", "pmid": "13406589",
             "why": T("The first report of H.M.: removing both medial temporal lobes destroyed the ability to form new memories.", "H.M.-in ilk təsviri: hər iki medial gicgah payının çıxarılması yeni xatirələr yaratmaq qabiliyyətini məhv etdi.")},
            {"year": 1971, "cite": "O’Keefe J, Dostrovsky J", "title": "The hippocampus as a spatial map", "journal": "Brain Res 34:171–175", "doi": "10.1016/0006-8993(71)90358-1", "pmid": "5124915",
             "why": T("Discovery of place cells. It led to the 2014 Nobel Prize for O’Keefe and the Mosers.", "Yer hüceyrələrinin kəşfi. O’Kifə və Moserlərə 2014-cü il Nobel mükafatı gətirdi.")},
            {"year": 1973, "cite": "Bliss TV, Lømo T", "title": "Long-lasting potentiation of synaptic transmission in the dentate area", "journal": "J Physiol 232:331–356", "doi": "10.1113/jphysiol.1973.sp010273", "pmid": "4727084",
             "why": T("First description of long-term potentiation (LTP), still the main cellular model of learning.", "Uzunmüddətli güclənmənin (LTP) ilk təsviri; hələ də öyrənmənin əsas hüceyrə modelidir.")},
            {"year": 1991, "cite": "Braak H, Braak E", "title": "Neuropathological stageing of Alzheimer-related changes", "journal": "Acta Neuropathol 82:239–259", "doi": "10.1007/BF00308809", "pmid": "1759558",
             "why": T("Showed that Alzheimer tangles start in the entorhinal region and spread to the hippocampus, then the cortex.", "Alzheimer düyünlərinin entorinal nahiyədə başlayıb hipokampa, sonra qabığa yayıldığını göstərdi.")},
            {"year": 1998, "cite": "Eriksson PS, et al.", "title": "Neurogenesis in the adult human hippocampus", "journal": "Nat Med 4:1313–1317", "doi": "10.1038/3305", "pmid": "9809557",
             "why": T("Evidence that the adult human dentate gyrus makes new neurons.", "Yetkin insanın dişli qırışının yeni neyronlar yaratdığına dair dəlil.")},
            {"year": 2000, "cite": "Maguire EA, et al.", "title": "Navigation-related structural change in the hippocampi of taxi drivers", "journal": "PNAS 97:4398–4403", "doi": "10.1073/pnas.070039597", "pmid": "10716738",
             "why": T("London taxi drivers had larger posterior hippocampi, and the longer they had driven, the larger.", "London taksi sürücülərinin arxa hipokampları daha böyük idi və nə qədər uzun sürmüşdülərsə, bir o qədər böyük.")},
            {"year": 2002, "cite": "Corkin S", "title": "What’s new with the amnesic patient H.M.?", "journal": "Nat Rev Neurosci 3:153–160", "doi": "10.1038/nrn726", "pmid": "11836523",
             "why": T("Half a century of research on H.M., summarised by the scientist who studied him longest.", "H.M. üzərində yarım əsrlik tədqiqat, onu ən uzun öyrənən alimin xülasəsində.")},
            {"year": 2005, "cite": "Hafting T, et al.", "title": "Microstructure of a spatial map in the entorhinal cortex", "journal": "Nature 436:801–806", "doi": "10.1038/nature03721", "pmid": "15965463",
             "why": T("Discovery of grid cells in the entorhinal cortex, the hippocampus’s main input.", "Hipokampın əsas girişi olan entorinal qabıqda tor hüceyrələrinin kəşfi.")},
        ],
    },
]

UI = {
    "hub": T("Brain encyclopedia", "Beyin ensiklopediyası"),
    "hubLead": T(
        "Deep pages on the brain’s key structures: where each one is, what it connects to, what it does, what happens when it is damaged, and the studies that showed it. Every page pulls together AXON’s 3D models, MRI, real specimens and micrographs, with sources you can check.",
        "Beynin əsas strukturları haqqında ətraflı səhifələr: hər birinin harada olduğu, nə ilə əlaqəli olduğu, nə etdiyi, zədələnəndə nə baş verdiyi və bunu göstərən tədqiqatlar. Hər səhifə AXON-un 3D modellərini, MRT-ni, real preparatlarını və mikrofotoşəkillərini yoxlaya biləcəyin mənbələrlə birləşdirir.",
    ),
    "facts": T("At a glance", "Qısa məlumat"),
    "studies": T("Key studies", "Əsas tədqiqatlar"),
    "studiesNote": T("Each study links to the original paper and its PubMed record.", "Hər tədqiqat orijinal məqaləyə və onun PubMed qeydinə keçid verir."),
    "paper": T("Paper", "Məqalə"),
    "contents": T("On this page", "Bu səhifədə"),
    "review": T(
        "Written by AXON from the studies listed here and from standard neuroscience textbooks (Kandel, Blumenfeld). It has not yet been checked by an outside expert. Found a mistake? Tell us through the About page.",
        "AXON tərəfindən burada göstərilən tədqiqatlar və standart neyroelm dərslikləri (Kandel, Blumenfeld) əsasında yazılıb. Hələ kənar ekspert tərəfindən yoxlanılmayıb. Səhv tapmısan? Haqqında səhifəsi vasitəsilə bizə yaz.",
    ),
    "all": T("All structures", "Bütün strukturlar"),
    "next": T("Being written now", "Hazırda yazılır"),
}

NEXT = [
    T("Amygdala", "Badamcıq"), T("Thalamus", "Talamus"), T("Hypothalamus", "Hipotalamus"), T("Cerebellum", "Beyincik"),
    T("Basal ganglia", "Bazal nüvələr"), T("Substantia nigra", "Qara maddə"), T("Prefrontal cortex", "Prefrontal qabıq"),
    T("Primary motor cortex", "Birincili hərəki qabıq"), T("Visual cortex", "Görmə qabığı"), T("Auditory cortex", "Eşitmə qabığı"),
    T("Broca’s area", "Broka sahəsi"), T("Wernicke’s area", "Vernike sahəsi"), T("Insula", "Adacıq"), T("Cingulate cortex", "Qurşaq qabığı"),
    T("Corpus callosum", "Döyənək"), T("Brainstem", "Beyin gövdəsi"), T("Spinal cord", "Onurğa beyni"), T("Retina", "Torlu qişa"), T("Cochlea", "İlbiz"),
]


def bi(tag, t, cls="", attrs=""):
    c = f' class="{cls}"' if cls else ""
    return f'<{tag}{c}{attrs} data-en="{E(t["en"])}" data-az="{E(t["az"])}">{E(t["en"])}</{tag}>'


def chrome(depth, title, desc, canon, page):
    src = open(os.path.join(ROOT, "macro-micro/index.html"), encoding="utf-8").read()
    head = src[: src.index("    <style>")]
    head = re.sub(r"<title>.*?</title>", f"<title>{E(title)}</title>", head, flags=re.S)
    head = re.sub(r'(name="description"\s+content=")[^"]*"', lambda m: m.group(1) + E(desc) + '"', head)
    head = re.sub(r'(property="og:title" content=")[^"]*"', lambda m: m.group(1) + E(title) + '"', head)
    head = re.sub(r'(property="og:description"\s+content=")[^"]*"', lambda m: m.group(1) + E(desc) + '"', head)
    head = head.replace("https://axon.az/macro-micro/", canon)
    b0 = src.index("  <body")
    b1 = src.index('      <section class="hh-app">')
    nav = src[b0:b1].replace('data-page="macro-micro"', f'data-page="{page}"')
    f0 = src.index('      <footer class="site-footer">')
    f1 = src.index('    <script src="../site-shell.js?v=r1"></script>')
    foot = src[f0:f1]
    pre = "../" * depth

    def fix(s):
        return s.replace('"../', '"' + pre) if depth != 1 else s

    return fix(head), fix(nav), fix(foot), pre


CSS = """    <style>
      .br-tag { color: var(--accent); font-size: .78rem; letter-spacing: .1em; text-transform: uppercase; font-weight: 700; margin: 0 0 .4rem; }
      .br-latin { color: var(--text-muted); font-style: italic; margin: .2rem 0 .8rem; font-size: .92rem; }
      .br-facts { display: grid; grid-template-columns: max-content 1fr; gap: .45rem 1rem; margin: 0; }
      .br-facts dt { color: var(--accent); font-weight: 600; font-size: .86rem; }
      .br-facts dd { margin: 0; font-size: .92rem; line-height: 1.5; }
      .br-toc { display: flex; flex-wrap: wrap; gap: .4rem; margin: 0 0 .4rem; }
      .br-toc a { padding: .4rem .8rem; border-radius: 999px; border: 1px solid var(--border); color: var(--text); text-decoration: none; font-size: .84rem; }
      .br-toc a:hover { border-color: var(--accent); color: var(--accent); }
      .br-sec { scroll-margin-top: 80px; }
      .br-sec p { line-height: 1.7; font-size: .98rem; }
      .br-figs { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: .8rem; margin: 1rem 0; }
      .br-figs figure { margin: 0; }
      .br-figs img { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 10px; background: #000; }
      .br-figs figcaption { font-size: .8rem; line-height: 1.45; margin-top: .35rem; }
      .br-figs small { display: block; color: var(--text-muted); font-size: .72rem; margin-top: .15rem; }
      .br-links { display: flex; flex-wrap: wrap; gap: .5rem; margin: .6rem 0 0; }
      .br-links a { display: inline-flex; align-items: center; min-height: 40px; padding: .45rem .9rem; border-radius: 10px; border: 1px solid var(--accent); color: var(--accent); text-decoration: none; font-size: .86rem; font-weight: 600; }
      .br-links a:hover { background: color-mix(in srgb, var(--accent) 14%, transparent); }
      .br-studies { list-style: none; padding: 0; margin: .6rem 0 0; display: grid; gap: .8rem; }
      .br-studies li { border-left: 3px solid var(--accent); padding: .2rem 0 .2rem .9rem; }
      .br-studies .y { color: var(--accent); font-weight: 700; margin-right: .4rem; }
      .br-studies .t { font-weight: 600; }
      .br-studies .j { color: var(--text-muted); font-size: .84rem; }
      .br-studies p { margin: .25rem 0; line-height: 1.55; font-size: .92rem; }
      .br-studies a { color: var(--accent); font-size: .84rem; }
      .br-note { font-size: .8rem; color: var(--text-muted); line-height: 1.55; }
      .br-hub { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 1rem; }
      .br-card { display: block; border: 1px solid var(--border); border-radius: 14px; overflow: hidden; color: var(--text); text-decoration: none; }
      .br-card:hover { border-color: var(--accent); }
      .br-card img { display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; background: #000; }
      .br-card div { padding: .8rem 1rem 1rem; }
      .br-card h3 { margin: .2rem 0 .3rem; font-size: 1.15rem; }
      .br-card p { margin: 0; font-size: .86rem; line-height: 1.5; color: var(--text-muted); }
      .br-next { line-height: 2; color: var(--text-muted); }
      @media (max-width: 560px) { .br-facts { grid-template-columns: 1fr; gap: .1rem; } .br-facts dd { margin-bottom: .5rem; } }
    </style>
  </head>
"""


def page(s):
    title = f'{s["name"]["en"]}: anatomy, function and damage — AXON'
    desc = s["lead"]["en"]
    head, nav, foot, pre = chrome(2, title, desc, f'https://axon.az/brain/{s["id"]}/', "brain")
    o = ['      <section class="hh-app">', '        <header class="hh-app__head"><div class="hh-app__titles">']
    o.append("          " + bi("p", s["system"], "br-tag"))
    o.append("          " + bi("h1", s["name"], "hh-app__title"))
    o.append(f'          <p class="br-latin">{E(s["latin"])}</p>')
    o.append("          " + bi("p", s["lead"], "hh-app__lead"))
    o.append(f'          <p class="hh-related"><a href="../" data-en="← {E(UI["all"]["en"])}" data-az="← {E(UI["all"]["az"])}">← {E(UI["all"]["en"])}</a></p>')
    o.append("        </div></header>")
    # facts
    o.append('        <article class="hh-prose publish-panel">')
    o.append("          " + bi("h2", UI["facts"], "hh-prose__title"))
    o.append('          <dl class="br-facts">')
    for k, v in s["facts"]:
        o.append("            " + bi("dt", k) + bi("dd", v))
    o.append("          </dl>")
    o.append('          <nav class="br-toc" aria-label="Contents" style="margin-top:1.2rem">')
    for sec in s["sections"]:
        o.append(f'            <a href="#{sec["id"]}" data-en="{E(sec["title"]["en"])}" data-az="{E(sec["title"]["az"])}">{E(sec["title"]["en"])}</a>')
    o.append(f'            <a href="#studies" data-en="{E(UI["studies"]["en"])}" data-az="{E(UI["studies"]["az"])}">{E(UI["studies"]["en"])}</a>')
    o.append("          </nav>")
    o.append("        </article>")
    for sec in s["sections"]:
        o.append(f'        <article class="hh-prose publish-panel br-sec" id="{sec["id"]}">')
        o.append("          " + bi("h2", sec["title"], "hh-prose__title"))
        for p in sec["paras"]:
            o.append("          " + bi("p", p))
        if sec.get("figs"):
            o.append('          <div class="br-figs">')
            for f in sec["figs"]:
                o.append(
                    f'            <figure><img src="{pre}{E(f["src"])}?v=1" alt="{E(f["cap"]["en"])}" loading="lazy" decoding="async"><figcaption>'
                    + bi("span", f["cap"])
                    + f'<small>{E(f["credit"])}</small></figcaption></figure>'
                )
            o.append("          </div>")
        if sec.get("links"):
            o.append('          <div class="br-links">')
            for href, lab in sec["links"]:
                o.append(f'            <a href="{pre}{E(href)}" data-en="{E(lab["en"])} →" data-az="{E(lab["az"])} →">{E(lab["en"])} →</a>')
            o.append("          </div>")
        o.append("        </article>")
    o.append('        <article class="hh-prose publish-panel br-sec" id="studies">')
    o.append("          " + bi("h2", UI["studies"], "hh-prose__title"))
    o.append("          " + bi("p", UI["studiesNote"], "br-note"))
    o.append('          <ol class="br-studies">')
    for st in s["studies"]:
        o.append("            <li>")
        o.append(f'              <div><span class="y">{st["year"]}</span><span class="t">{E(st["title"])}</span></div>')
        o.append(f'              <div class="j">{E(st["cite"])} · {E(st["journal"])}</div>')
        o.append("              " + bi("p", st["why"]))
        o.append(f'              <a href="https://doi.org/{E(st["doi"])}" target="_blank" rel="noopener">DOI</a> · <a href="https://pubmed.ncbi.nlm.nih.gov/{st["pmid"]}/" target="_blank" rel="noopener">PubMed</a>')
        o.append("            </li>")
    o.append("          </ol>")
    o.append("          " + bi("p", UI["review"], "br-note") )
    o.append("        </article>")
    o.append("      </section>\n")
    ld = {
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        "name": title,
        "about": {"@type": "AnatomicalStructure", "name": s["name"]["en"]},
        "url": f'https://axon.az/brain/{s["id"]}/',
        "inLanguage": ["en", "az"],
        "citation": [f'https://doi.org/{st["doi"]}' for st in s["studies"]],
    }
    scripts = (
        f'    <script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>\n'
        f'    <script src="{pre}site-shell.js?v=r1"></script>\n'
        f'    <script src="{pre}particles-bg.js?v=r1"></script>\n'
        "  </body>\n</html>\n"
    )
    out = head + CSS + nav + "\n".join(o) + foot + scripts
    d = os.path.join(ROOT, "brain", s["id"])
    os.makedirs(d, exist_ok=True)
    open(os.path.join(d, "index.html"), "w", encoding="utf-8").write(out)


def hub():
    title = "Brain encyclopedia: the brain’s key structures in depth — AXON"
    desc = UI["hubLead"]["en"]
    head, nav, foot, pre = chrome(1, title, desc, "https://axon.az/brain/", "brain")
    o = ['      <section class="hh-app">', '        <header class="hh-app__head"><div class="hh-app__titles">']
    o.append("          " + bi("h1", UI["hub"], "hh-app__title"))
    o.append("          " + bi("p", UI["hubLead"], "hh-app__lead"))
    o.append("        </div></header>")
    o.append('        <div class="br-hub">')
    for s in STRUCTURES:
        img = s["sections"][0]["figs"][1]["src"] if s["sections"][0].get("figs") else "media/og-axon.jpg"
        o.append(
            f'          <a class="br-card" href="{s["id"]}/"><img src="{pre}{img}?v=1" alt="" loading="lazy"><div>'
            + bi("p", s["system"], "br-tag")
            + bi("h3", s["name"])
            + bi("p", s["lead"])
            + "</div></a>"
        )
    o.append("        </div>")
    o.append('        <article class="hh-prose publish-panel" style="margin-top:1.2rem">')
    o.append("          " + bi("h2", UI["next"], "hh-prose__title"))
    o.append('          <p class="br-next">' + " · ".join(bi("span", n) for n in NEXT) + "</p>")
    o.append("        </article>")
    o.append("      </section>\n")
    scripts = f'    <script src="{pre}site-shell.js?v=r1"></script>\n    <script src="{pre}particles-bg.js?v=r1"></script>\n  </body>\n</html>\n'
    out = head + CSS + nav + "\n".join(o) + foot + scripts
    os.makedirs(os.path.join(ROOT, "brain"), exist_ok=True)
    open(os.path.join(ROOT, "brain", "index.html"), "w", encoding="utf-8").write(out)


if __name__ == "__main__":
    for s in STRUCTURES:
        page(s)
    hub()
    print("built", [s["id"] for s in STRUCTURES])
