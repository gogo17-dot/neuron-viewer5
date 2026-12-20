/**
 * AXON neurohistology slides (brain-bee-histology.html).
 * Drawings in histology/ are schematic illustrations made for AXON, not micrographs.
 * Facts checked against: Ross & Pawlina, Histology: A Text and Atlas (8th ed.);
 * Kandel et al., Principles of Neural Science (6th ed.); Purves et al., Neuroscience (6th ed.).
 * Real photos (histology/photos/) are from Wikimedia Commons; credit + licence in each slide's photo field. Licences checked 19 Dec 2026.
 * Image files per slide: <id>.svg (EN labels), <id>-az.svg (AZ labels), <id>-q.svg (no labels, for the drill).
 */
window.AXON_HISTO = {
  stains: {
    nissl: { en: "Nissl stain (cresyl violet)", az: "Nissl boyası (krezil bənövşəyi)", what: { en: "Stains RNA purple: cell bodies and their rough ER. Shows where neurons sit and how big they are, not their branches.", az: "RNT-ni bənövşəyi boyayır: hüceyrə gövdələri və onların dənəvər ER-i. Neyronların harada yerləşdiyini və ölçüsünü göstərir, şaxələrini yox." } },
    golgi: { en: "Golgi stain (silver)", az: "Qolci boyası (gümüş)", what: { en: "Turns a small random fraction of neurons completely black, with every dendrite and spine, on a yellow background. Best for neuron shape.", az: "Neyronların kiçik təsadüfi hissəsini bütün dendrit və tikanları ilə birlikdə sarı fonda tam qara edir. Neyronun formasını görmək üçün ən yaxşısıdır." } },
    myelin: { en: "Myelin stain (e.g. Luxol fast blue, Weigert)", az: "Mielin boyası (məs. Luxol sürətli mavi, Veyqert)", what: { en: "Myelin goes dark blue or black, so white matter is dark and gray matter is pale. That is the reverse of how fresh tissue looks.", az: "Mielin tünd mavi və ya qara olur, ona görə ağ maddə tünd, boz maddə isə açıq görünür. Bu, təzə toxumanın görünüşünün tərsidir." } },
    he: { en: "H&E (hematoxylin and eosin)", az: "H&E (hematoksilin və eozin)", what: { en: "Hematoxylin stains nuclei blue-purple, eosin stains cytoplasm and fibres pink. The everyday stain of pathology.", az: "Hematoksilin nüvələri göy-bənövşəyi, eozin isə sitoplazma və lifləri çəhrayı boyayır. Patologiyanın gündəlik boyası." } },
    ihc: { en: "Immunostain (antibody)", az: "İmmun boyama (antitel)", what: { en: "An antibody finds one protein and marks it: brown (DAB) under a normal microscope, or a glowing colour under a fluorescence microscope. GFAP marks astrocytes; Iba1 marks microglia.", az: "Antitel bir zülalı tapır və onu işarələyir: adi mikroskopda qəhvəyi (DAB), flüoresent mikroskopda isə parlayan rəngdə. GFAP astrositləri, Iba1 mikroqliyanı işarələyir." } },
  },
  slides: [
    {
      id: "motor-neuron", stain: "nissl", group: "neurons",
      name: { en: "Multipolar motor neuron", az: "Multipolyar motor neyron" },
      where: { en: "Ventral horn of the spinal cord", az: "Onurğa beyninin ön buynuzu" },
      keys: {
        en: ["Large cell body full of dark purple clumps: Nissl bodies, which are stacks of rough ER", "Big pale nucleus with one dark nucleolus", "Nissl bodies stop at the axon hillock: the axon and hillock look pale"],
        az: ["Tünd bənövşəyi topalarla dolu iri hüceyrə gövdəsi: Nissl cisimcikləri, yəni dənəvər ER yığınları", "Bir tünd nüvəcikli iri, açıq nüvə", "Nissl cisimcikləri akson təpəciyində bitir: akson və təpəcik açıq görünür"],
      },
      trap: { en: "Dendrites contain Nissl substance near the soma; the axon does not. That is how you tell them apart in a Nissl slide.", az: "Dendritlərdə somaya yaxın Nissl maddəsi olur, aksonda olmur. Nissl preparatında onları belə ayırırsan." },
    },
    {
      id: "pyramidal-neuron", stain: "golgi", group: "neurons",
      name: { en: "Pyramidal neuron", az: "Piramid neyron" },
      where: { en: "Cerebral cortex (layers III and V) and hippocampus", az: "Beyin qabığı (III və V qatlar) və hipokamp" },
      keys: {
        en: ["Triangular cell body", "One thick apical dendrite running up toward the surface", "Several basal dendrites from the base, covered in spines", "A thin axon leaving downward toward the white matter"],
        az: ["Üçbucaq formalı hüceyrə gövdəsi", "Səthə doğru qalxan bir qalın apikal dendrit", "Əsasdan çıxan, tikanlarla örtülü bir neçə bazal dendrit", "Ağ maddəyə doğru aşağı gedən nazik akson"],
      },
      trap: { en: "Pyramidal neurons are excitatory and use glutamate. Most cortical inhibitory (GABA) interneurons are not pyramidal.", az: "Piramid neyronlar oyadıcıdır və glutamat istifadə edir. Qabığın tormozlayıcı (QAYT) interneyronlarının çoxu piramid deyil." },
    },
    {
      id: "purkinje-cell", stain: "golgi", group: "neurons",
      photo: { file: "histology/photos/purkinje-silver.jpg", stainOk: false, note: { en: "Real micrograph: silver stain of cerebellum. The dark flask-shaped cells in a row are Purkinje cells.", az: "Real mikrofotoşəkil: beyinciyin gümüş boyası. Bir sırada düzülmüş tünd kolba formalı hüceyrələr Purkinye hüceyrələridir." }, credit: "Lazar.zenit", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: "https://commons.wikimedia.org/wiki/File:Cerebellum_silver_stain.jpg" },
      name: { en: "Purkinje cell", az: "Purkinye hüceyrəsi" },
      where: { en: "Cerebellar cortex", az: "Beyincik qabığı" },
      keys: {
        en: ["Large flask-shaped cell body", "A huge, dense dendritic tree spread flat like a fan", "One axon leaving downward through the granular layer"],
        az: ["İri, kolba formalı hüceyrə gövdəsi", "Yelpik kimi yastı açılmış nəhəng, sıx dendrit ağacı", "Dənəvər qatdan aşağı çıxan bir akson"],
      },
      trap: { en: "Purkinje cells are the only output of the cerebellar cortex, and they are inhibitory (GABA). They project to the deep cerebellar nuclei.", az: "Purkinye hüceyrələri beyincik qabığının yeganə çıxışıdır və tormozlayıcıdır (QAYT). Onlar beyinciyin dərin nüvələrinə proyeksiya verir." },
    },
    {
      id: "cerebellar-cortex", stain: "nissl", group: "regions",
      name: { en: "Cerebellar cortex", az: "Beyincik qabığı" },
      where: { en: "Cerebellum, cut through a folium", az: "Beyincik, yarpaqcıq boyunca kəsik" },
      keys: {
        en: ["Three layers: pale molecular layer on top, one row of big Purkinje cells, a dense dark granular layer below", "White matter at the core of each folium"],
        az: ["Üç qat: üstdə açıq molekulyar qat, bir sıra iri Purkinye hüceyrəsi, altda sıx tünd dənəvər qat", "Hər yarpaqcığın mərkəzində ağ maddə"],
      },
      trap: { en: "The granular layer is packed with granule cells, the most numerous neurons in the brain. Do not confuse it with cortex layer IV, also called granular.", az: "Dənəvər qat dənəvər hüceyrələrlə doludur; bunlar beyində ən çox sayda olan neyronlardır. Onu qabığın dənəvər adlanan IV qatı ilə qarışdırma." },
    },
    {
      id: "neocortex-layers", stain: "nissl", group: "regions",
      name: { en: "Neocortex: six layers", az: "Neokorteks: altı qat" },
      where: { en: "Cerebral cortex", az: "Beyin qabığı" },
      keys: {
        en: ["I molecular: almost no cells", "II external granular and IV internal granular: small, densely packed cells", "III external pyramidal and V internal pyramidal: pyramidal cells, the biggest in V", "VI multiform: mixed cells above the white matter"],
        az: ["I molekulyar: demək olar ki, hüceyrə yoxdur", "II xarici dənəvər və IV daxili dənəvər: kiçik, sıx yerləşmiş hüceyrələr", "III xarici piramid və V daxili piramid: piramid hüceyrələr, ən iriləri V qatda", "VI polimorf: ağ maddənin üstündə qarışıq hüceyrələr"],
      },
      trap: { en: "Layer IV receives the thalamus, so it is thick in primary sensory cortex (striking in V1). Layer V sends output to the brainstem and spinal cord and holds Betz cells in primary motor cortex, where layer IV is thin.", az: "IV qat talamusdan giriş alır, ona görə ilkin sensor qabıqda qalındır (V1-də çox aydın). V qat beyin gövdəsinə və onurğa beyninə çıxış verir və ilkin motor qabıqda Bets hüceyrələrini saxlayır; orada IV qat nazikdir." },
    },
    {
      id: "spinal-cord", stain: "myelin", group: "regions",
      name: { en: "Spinal cord cross-section", az: "Onurğa beyninin en kəsiyi" },
      where: { en: "Spinal cord", az: "Onurğa beyni" },
      keys: {
        en: ["Butterfly-shaped gray matter in the middle, white matter around it", "Thin dorsal horns (sensory) and broad ventral horns (motor neurons)", "Central canal in the middle"],
        az: ["Ortada kəpənək formalı boz maddə, ətrafında ağ maddə", "Nazik arxa buynuzlar (sensor) və geniş ön buynuzlar (motor neyronlar)", "Ortada mərkəzi kanal"],
      },
      trap: { en: "In a myelin stain the white matter is dark. The gray matter is the pale shape. Students flip these all the time.", az: "Mielin boyasında ağ maddə tünd olur. Boz maddə açıq rəngli formadır. Şagirdlər bunları tez-tez tərsinə salır." },
    },
    {
      id: "myelinated-axons", stain: "myelin", group: "fibres",
      name: { en: "Myelinated axons, cross-section", az: "Mielinli aksonlar, en kəsik" },
      where: { en: "White matter tracts and peripheral nerves", az: "Ağ maddə yolları və periferik sinirlər" },
      keys: {
        en: ["Dark rings with a pale centre", "The ring is the myelin sheath; the pale centre is the axon", "Ring sizes vary: thicker myelin goes with faster conduction"],
        az: ["Ortası açıq tünd halqalar", "Halqa mielin qişasıdır; açıq mərkəz aksondur", "Halqaların ölçüsü fərqlidir: qalın mielin daha sürətli keçiricilik deməkdir"],
      },
      trap: { en: "Oligodendrocytes make myelin in the CNS; Schwann cells make it in the PNS. Gaps in the sheath are nodes of Ranvier, where saltatory conduction jumps.", az: "MSS-də mielini oliqodendrositlər, PSS-də Şvann hüceyrələri yaradır. Qişadakı boşluqlar Ranvye düyünləridir; sıçrayışlı keçiricilik orada baş verir." },
    },
    {
      id: "astrocytes", stain: "ihc", group: "glia",
      photo: { file: "histology/photos/astrocytes-gfap.jpg", stainOk: true, note: { en: "Real micrograph: human brain, GFAP immunostain. Brown star-shaped astrocytes, some processes reaching capillaries.", az: "Real mikrofotoşəkil: insan beyni, GFAP immun boyama. Qəhvəyi ulduz formalı astrositlər, bəzi çıxıntıları kapilyarlara çatır." }, credit: "Jensflorian", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: "https://commons.wikimedia.org/wiki/File:NP_astrocyte_GFAP.jpg" },
      name: { en: "Astrocytes", az: "Astrositlər" },
      where: { en: "Gray and white matter everywhere in the CNS", az: "MSS-in hər yerində boz və ağ maddə" },
      keys: {
        en: ["Star-shaped cells with many processes (GFAP immunostain)", "End-feet wrapped around capillaries"],
        az: ["Çoxlu çıxıntılı ulduz formalı hüceyrələr (GFAP immun boyama)", "Kapilyarları saran son ayaqcıqlar"],
      },
      trap: { en: "Astrocytes take up glutamate, buffer potassium and support the blood-brain barrier, but the barrier's tight junctions are between endothelial cells. After injury they form the glial scar.", az: "Astrositlər glutamatı udur, kaliumu tənzimləyir və hematoensefalik baryeri dəstəkləyir, lakin baryerin sıx birləşmələri endotel hüceyrələri arasındadır. Zədədən sonra qlial çapıq yaradırlar." },
    },
    {
      id: "oligodendrocytes", stain: "he", group: "glia",
      name: { en: "Oligodendrocytes", az: "Oliqodendrositlər" },
      where: { en: "White matter, in rows between fibres", az: "Ağ maddə, liflər arasında sıra ilə" },
      keys: {
        en: ["Small round dark nucleus", "A clear halo around the nucleus: the 'fried egg' look", "Lined up in rows between pink nerve fibres"],
        az: ["Kiçik yumru tünd nüvə", "Nüvənin ətrafında şəffaf haşiyə: 'qayğanaq' görünüşü", "Çəhrayı sinir lifləri arasında sıra ilə düzülüb"],
      },
      trap: { en: "The halo is a fixation artefact, not a real structure. One oligodendrocyte myelinates segments of many axons; one Schwann cell myelinates one segment of one axon.", az: "Haşiyə fiksasiya artefaktıdır, real struktur deyil. Bir oliqodendrosit çoxlu aksonun seqmentlərini mielinləyir; bir Şvann hüceyrəsi isə bir aksonun bir seqmentini." },
    },
    {
      id: "microglia", stain: "ihc", group: "glia",
      photo: { file: "histology/photos/microglia-iba1.jpg", stainOk: true, note: { en: "Real micrograph: immunofluorescence for Iba1. Microglia glow red, all nuclei (DNA) are blue.", az: "Real mikrofotoşəkil: Iba1 üçün immunoflüoresensiya. Mikroqliya qırmızı parlayır, bütün nüvələr (DNT) göydür." }, credit: "J. Wegiel", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", source: "https://commons.wikimedia.org/wiki/File:Microglial_cells.tif" },
      name: { en: "Microglia", az: "Mikroqliya" },
      where: { en: "Throughout the CNS", az: "Bütün MSS boyu" },
      keys: {
        en: ["Small cells with a small, elongated nucleus (Iba1 immunostain)", "Fine, highly branched processes that constantly survey the tissue"],
        az: ["Kiçik, uzunsov nüvəli kiçik hüceyrələr (Iba1 immun boyama)", "Toxumanı daim yoxlayan nazik, çox şaxəli çıxıntılar"],
      },
      trap: { en: "Microglia are the brain's resident immune cells. Unlike neurons and the other glia, they do not come from neural ectoderm: they come from yolk-sac macrophages (mesoderm).", az: "Mikroqliya beynin yerli immun hüceyrələridir. Neyronlardan və digər qliyadan fərqli olaraq sinir ektodermasından deyil, sarılıq kisəsi makrofaqlarından (mezoderma) əmələ gəlir." },
    },
    {
      id: "choroid-plexus", stain: "he", group: "regions",
      name: { en: "Choroid plexus", az: "Damar kələfi (xorioid kələf)" },
      where: { en: "Lateral, third and fourth ventricles", az: "Yan, üçüncü və dördüncü mədəciklər" },
      keys: {
        en: ["Rounded fronds, each with a blood vessel in the core", "Each frond covered by one layer of cuboidal epithelium"],
        az: ["Hər birinin mərkəzində qan damarı olan yumru çıxıntılar", "Hər çıxıntını bir qat kubşəkilli epiteli örtür"],
      },
      trap: { en: "The choroid plexus makes cerebrospinal fluid, roughly 500 mL a day. Tight junctions between its epithelial cells form the blood-CSF barrier.", az: "Damar kələfi beyin-onurğa beyni mayesi (BOS) hasil edir, gündə təxminən 500 mL. Epiteli hüceyrələri arasındakı sıx birləşmələr qan-BOS baryerini yaradır." },
    },
    {
      id: "hippocampus", stain: "nissl", group: "regions",
      photo: { file: "histology/photos/hippocampus-nissl.jpg", stainOk: true, note: { en: "Real micrograph: Nissl-stained mouse hippocampus, close-up of the dentate gyrus. The dark curved bands are densely packed granule cells.", az: "Real mikrofotoşəkil: Nissl ilə boyanmış siçan hipokampı, dişli qırışın yaxın planı. Tünd əyri zolaqlar sıx yerləşmiş dənəvər hüceyrələrdir." }, credit: "NIH / brainmaps.org", license: "Public domain", licenseUrl: "", source: "https://commons.wikimedia.org/wiki/File:NisslHippo2.jpg" },
      name: { en: "Hippocampus", az: "Hipokamp" },
      where: { en: "Medial temporal lobe", az: "Gicgah payının medial hissəsi" },
      keys: {
        en: ["A C-shaped band of pyramidal cells: Ammon's horn (CA1 to CA3)", "A second, interlocking C of small granule cells: the dentate gyrus", "Only three main layers, unlike the six of neocortex"],
        az: ["Piramid hüceyrələrdən C formalı zolaq: Ammon buynuzu (CA1–CA3)", "Kiçik dənəvər hüceyrələrdən ikinci, iç-içə keçən C: dişli qırış", "Neokorteksin altı qatından fərqli olaraq yalnız üç əsas qat"],
      },
      trap: { en: "CA1 is the most sensitive to lack of oxygen. The main circuit runs entorhinal cortex → dentate gyrus → CA3 → CA1.", az: "CA1 oksigen çatışmazlığına ən həssas sahədir. Əsas dövrə: entorinal qabıq → dişli qırış → CA3 → CA1." },
    },
  ],
};
