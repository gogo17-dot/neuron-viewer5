/**
 * AXON neurohistology slides (brain-bee-histology.html).
 * Drawings in histology/ are schematic illustrations made for AXON, not micrographs.
 * Facts checked against: Ross & Pawlina, Histology: A Text and Atlas (8th ed.);
 * Kandel et al., Principles of Neural Science (6th ed.); Purves et al., Neuroscience (6th ed.).
 * Real photos (histology/photos/) are from Wikimedia Commons; credit + licence in each slide's photo field. Licences checked 19 and 27 Dec 2026.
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
      photo: { file: "histology/photos/motor-neuron.jpg", stainOk: false, note: { en: "Real micrograph: a smear of spinal cord grey matter. One large motor neuron with several thick dendrites spreading out; the small dark dots around it are glial nuclei.", az: "Real mikrofotoşəkil: onurğa beyni boz maddəsinin yaxması. Bir neçə qalın dendriti yayılan iri motor neyron; ətrafdakı kiçik tünd nöqtələr qliya nüvələridir." }, credit: "Berkshire Community College Bioscience Image Library", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", source: "https://commons.wikimedia.org/wiki/File:Nervous_Tissue_Spinal_Cord_Motor_Neuron_(41850850452).jpg" },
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
      photo: { file: "histology/photos/pyramidal-neuron.jpg", stainOk: true, note: { en: "Real micrograph: Golgi-stained pyramidal neuron in the human hippocampus (tissue from a patient with epilepsy). Note the triangular cell body, the long apical dendrite and the spines along the dendrites.", az: "Real mikrofotoşəkil: insan hipokampında Qolci üsulu ilə boyanmış piramidal neyron (epilepsiyalı xəstənin toxuması). Üçbucaq formalı gövdəyə, uzun apikal dendritə və dendritlər boyunca tikanlara bax." }, credit: "MethoxyRoxy", license: "CC BY-SA 2.5", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.5/", source: "https://commons.wikimedia.org/wiki/File:Pyramidal_hippocampal_neuron_40x.jpg" },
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
      photo: { file: "histology/photos/cerebellar-cortex.jpg", stainOk: false, note: { en: "Real micrograph: cerebellar cortex, H&E stain. Pale pink molecular layer outside, a single row of Purkinje cells at its inner edge, and the crowded purple granular layer in the middle of the folium.", az: "Real mikrofotoşəkil: beyincik qabığı, H&E boyası. Xaricdə solğun çəhrayı molekulyar qat, onun daxili kənarında bir sıra Purkinye hüceyrəsi və yarpaqcığın ortasında sıx bənövşəyi dənəvər qat." }, credit: "Nephron", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", source: "https://commons.wikimedia.org/wiki/File:Cerebellar_cortex_-_intermed_mag.jpg" },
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
      photo: { file: "histology/photos/oligodendrocytes.jpg", stainOk: false, note: { en: "Real micrograph: confocal image of adult mouse brain. An oligodendrocyte (green, Rip antibody) sends processes along several axons; all nuclei are blue.", az: "Real mikrofotoşəkil: yetkin siçan beyninin konfokal təsviri. Oliqodendrosit (yaşıl, Rip antitelası) bir neçə akson boyunca çıxıntılar göndərir; bütün nüvələr mavidir." }, credit: "Oleg Tsupykov", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: "https://commons.wikimedia.org/wiki/File:Oligodendrocytes.tif" },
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
      photo: { file: "histology/photos/choroid-plexus.jpg", stainOk: true, note: { en: "Real micrograph: human choroid plexus in the lateral ventricle, H&E. Fronds of cuboidal epithelium wrapped around a core of loose stroma and blood vessels full of red cells. Scale bar 50 µm.", az: "Real mikrofotoşəkil: yan mədəcikdə insan damar kələfi, H&E. Kubşəkilli epitel qıvrımları boş stroma və eritrositlərlə dolu qan damarlarından ibarət özəyi əhatə edir. Miqyas xətti 50 µm." }, credit: "Tulemo", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", source: "https://commons.wikimedia.org/wiki/File:Choroid_plexus_(human).jpg" },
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
    {
      id: "drg", stain: "he", group: "neurons",
      photo: { file: "histology/photos/drg.jpg", stainOk: false, note: { en: "Real micrograph: dorsal root ganglion, labelled. The large round cell bodies of sensory neurons sit in a cluster beside the bundles of axons passing through.", az: "Real mikrofotoşəkil: arxa kök qanqlionu, etiketli. Hissi neyronların iri yumru gövdələri içindən keçən akson dəstələrinin yanında topa halında yerləşir." }, credit: "OpenStax", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", source: "https://commons.wikimedia.org/wiki/File:1318b_Dorsal_Root_Ganglion.jpg" },
      name: { en: "Dorsal root ganglion", az: "Arxa kök düyünü" },
      where: { en: "Beside the spinal cord, on each dorsal root", az: "Onurğa beyninin yanında, hər arxa kökün üzərində" },
      keys: {
        en: ["Large round cell bodies with a central nucleus and a clear nucleolus", "Each cell body ringed by small flat satellite cells", "Bundles of nerve fibres running between clusters of cells; no dendrites"],
        az: ["Mərkəzi nüvəli və aydın nüvəcikli iri yumru hüceyrə gövdələri", "Hər hüceyrə gövdəsini kiçik yastı satellit hüceyrələr halqa kimi əhatə edir", "Hüceyrə qrupları arasında uzanan sinir lifi dəstələri; dendrit yoxdur"],
      },
      trap: { en: "DRG neurons are pseudounipolar: one process splits into a branch to the skin or muscle and a branch to the spinal cord, and there are no synapses in the ganglion. Autonomic ganglia look similar but have smaller, multipolar neurons with off-centre nuclei and fewer satellite cells.", az: "Arxa kök düyünü neyronları psevdounipolyardır: bir çıxıntı dəriyə və ya əzələyə gedən və onurğa beyninə gedən iki şaxəyə ayrılır, düyündə sinaps yoxdur. Vegetativ düyünlər oxşar görünür, amma onların neyronları daha kiçik, multipolyar, nüvələri kənarda yerləşir və satellit hüceyrələri azdır." },
    },
    {
      id: "peripheral-nerve", stain: "myelin", group: "fibres",
      photo: { file: "histology/photos/peripheral-nerve.jpg", stainOk: false, note: { en: "Real micrograph: peripheral nerve in cross section, H&E, labelled. Each round profile is an axon in its myelin sheath; perineurium wraps each fascicle and endoneurium lies between the fibres.", az: "Real mikrofotoşəkil: periferik sinirin eninə kəsiyi, H&E, etiketli. Hər yumru kəsik mielin qişasındakı bir aksondur; perinevri hər dəstəni əhatə edir, endonevri isə liflərin arasındadır." }, credit: "OpenStax", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", source: "https://commons.wikimedia.org/wiki/File:1319B_Nerve_Mag.jpg" },
      name: { en: "Peripheral nerve, cross-section", az: "Periferik sinir, eninə kəsik" },
      where: { en: "Any spinal or cranial nerve outside the brain and cord", az: "Beyin və onurğa beynindən kənarda istənilən onurğa və ya kəllə siniri" },
      keys: {
        en: ["Several round bundles (fascicles), each wrapped in a thin dense sheath: the perineurium", "Inside, many small rings: myelinated axons, black with osmium, pale in the centre", "Loose connective tissue with blood vessels around everything: the epineurium"],
        az: ["Hər biri nazik sıx qişa — perinevri ilə örtülmüş bir neçə yumru dəstə", "İçəridə çoxlu kiçik halqalar: osmiumla qaralmış, mərkəzi açıq mielinli aksonlar", "Hər şeyin ətrafında qan damarlı boş birləşdirici toxuma: epinevri"],
      },
      trap: { en: "Three wrappings from outside in: epineurium around the whole nerve, perineurium around each fascicle, endoneurium around each axon. The perineurium acts as a blood–nerve barrier.", az: "Xaricdən içəriyə üç örtük: bütün siniri əhatə edən epinevri, hər dəstəni əhatə edən perinevri və hər aksonu əhatə edən endonevri. Perinevri qan–sinir baryeri rolunu oynayır." },
    },
    {
      id: "node-ranvier", stain: "myelin", group: "fibres",
      name: { en: "Node of Ranvier (teased nerve fibres)", az: "Ranvier düyünü (ayrılmış sinir lifləri)" },
      where: { en: "Myelinated peripheral nerve, pulled apart lengthwise", az: "Uzununa ayrılmış mielinli periferik sinir" },
      keys: {
        en: ["Long dark myelin segments laid end to end", "A short gap between segments where the myelin stops: the node of Ranvier", "A pale axon running through the middle of every segment, and an occasional flat Schwann cell nucleus"],
        az: ["Ucbauc düzülmüş uzun tünd mielin seqmentləri", "Seqmentlər arasında mielinin kəsildiyi qısa boşluq: Ranvier düyünü", "Hər seqmentin ortasından keçən açıq rəngli akson və arabir yastı Şvann hüceyrəsi nüvəsi"],
      },
      trap: { en: "In peripheral nerves one Schwann cell myelinates one segment; in the brain and cord one oligodendrocyte myelinates segments on many axons. Sodium channels cluster at the nodes, so the impulse jumps from node to node (saltatory conduction).", az: "Periferik sinirlərdə bir Şvann hüceyrəsi bir seqmenti mielinləşdirir; beyin və onurğa beynində isə bir oliqodendrosit çoxlu aksonun seqmentlərini mielinləşdirir. Natrium kanalları düyünlərdə toplanır, ona görə impuls düyündən düyünə tullanır (saltatorik keçirilmə)." },
    },
    {
      id: "ependyma", stain: "he", group: "glia",
      photo: { file: "histology/photos/ependyma.jpg", stainOk: false, note: { en: "Real micrograph: normal human ependyma, haematoxylin stain, 400×. One row of cuboidal to columnar cells lines the ventricle (the empty space above).", az: "Real mikrofotoşəkil: normal insan ependiması, hematoksilin boyası, 400×. Bir sıra kubşəkilli-silindrik hüceyrə mədəciyi (yuxarıdakı boş sahə) örtür." }, credit: "Martin Hasselblatt MD", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", source: "https://commons.wikimedia.org/wiki/File:Ependyma.png" },
      name: { en: "Ependyma", az: "Ependima" },
      where: { en: "Lining the ventricles and the central canal of the spinal cord", az: "Mədəciklərin və onurğa beyninin mərkəzi kanalının divarı" },
      keys: {
        en: ["One layer of cube-to-column-shaped cells along the edge of an empty space", "Tiny hairs (cilia) on the side facing the space", "Ordinary nervous tissue (neuropil with scattered glial nuclei) underneath"],
        az: ["Boş sahənin kənarı boyunca kubşəkilli və ya silindrik hüceyrələrdən bir qat", "Boşluğa baxan tərəfdə kiçik tükcüklər (kipriklər)", "Altında adi sinir toxuması (səpələnmiş qliya nüvələri olan neyropil)"],
      },
      trap: { en: "Ependymal cells are glia. Their cilia help move cerebrospinal fluid. A specialised form of ependyma covers the choroid plexus — but the choroid plexus is folded around blood vessels, while plain ependyma is a flat lining.", az: "Ependima hüceyrələri qliyadır. Onların kiprikləri beyin-onurğa beyni mayesinin hərəkətinə kömək edir. Ependimanın xüsusi forması damar kələfini örtür — lakin damar kələfi qan damarları ətrafında qatlanıb, adi ependima isə düz örtükdür." },
    },
    {
      id: "retina", stain: "he", group: "regions",
      photo: { file: "histology/photos/retina.jpg", stainOk: true, note: { en: "Real micrograph: human retina, H&E, near the optic nerve head. From top: nerve fibres, the ganglion cell layer, the inner and outer nuclear layers (two dark purple bands), photoreceptor segments, then the pigment epithelium at the bottom.", az: "Real mikrofotoşəkil: insan torlu qişası, H&E, görmə siniri diskinin yaxınlığında. Yuxarıdan: sinir lifləri, qanqlioz hüceyrələr qatı, daxili və xarici nüvəli qatlar (iki tünd bənövşəyi zolaq), fotoreseptor seqmentləri və ən aşağıda piqment epiteli." }, credit: "Librepath", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", source: "https://commons.wikimedia.org/wiki/File:Retina_--_high_mag.jpg" },
      name: { en: "Retina", az: "Tor qişa" },
      where: { en: "The back of the eye", az: "Gözün arxa divarı" },
      keys: {
        en: ["Neat horizontal bands: three rows of nuclei separated by pale pink layers", "The thickest, densest row of nuclei is the outer nuclear layer (photoreceptor cell bodies)", "Striped rods and cones, then a dark brown pigment line at the back"],
        az: ["Səliqəli üfüqi zolaqlar: açıq çəhrayı qatlarla ayrılmış üç sıra nüvə", "Ən qalın, ən sıx nüvə sırası xarici nüvəli qatdır (fotoreseptorların hüceyrə gövdələri)", "Zolaqlı çöplər və kolbalar, sonra arxada tünd qəhvəyi piqment xətti"],
      },
      trap: { en: "The retina is “inside out”: light passes through every layer before reaching the rods and cones at the back. The ganglion cell axons, on the innermost side, gather to form the optic nerve.", az: "Tor qişa “tərsinə” qurulub: işıq arxadakı çöplərə və kolbalara çatmazdan əvvəl bütün qatlardan keçir. Ən daxili tərəfdəki qanqlion hüceyrələrinin aksonları toplanaraq görmə sinirini yaradır." },
    },
    {
      id: "plaques-tangles", stain: "ihc", group: "pathology",
      photo: { file: "histology/photos/plaques-tangles.jpg", stainOk: true, note: { en: "Real micrograph: human Alzheimer's disease brain. Amyloid-β plaques are brown, neurofibrillary tau tangles inside neurons are black. Scale bar 50 µm.", az: "Real mikrofotoşəkil: Alzheimer xəstəliyi olan insan beyni. Amiloid-β lövhələri qəhvəyi, neyronların içindəki neyrofibrilyar tau yumaqları qaradır. Miqyas xətti 50 µm." }, credit: "Tulemo", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", source: "https://commons.wikimedia.org/wiki/File:Abeta-Tau-AD.tif" },
      name: { en: "Alzheimer's disease: plaques and tangles", az: "Alsheymer xəstəliyi: lövhələr və yumaqlar" },
      where: { en: "Cerebral cortex and hippocampus", az: "Beyin qabığı və hipokamp" },
      keys: {
        en: ["Round, fuzzy brown deposits outside the cells, often with a dense core: amyloid plaques", "Brown flame-shaped masses filling the cell bodies of neurons: neurofibrillary tangles", "Blue nuclei from the counterstain in the background"],
        az: ["Hüceyrələrdən kənarda, çox vaxt sıx nüvəli yumru, tüklü qəhvəyi çöküntülər: amiloid lövhələr", "Neyronların hüceyrə gövdələrini dolduran qəhvəyi alov formalı kütlələr: neyrofibrilyar yumaqlar", "Fonda əlavə boyadan mavi nüvələr"],
      },
      trap: { en: "Plaques are amyloid-β and lie outside cells; tangles are twisted tau protein and lie inside neurons. Classically they are shown with silver stains or with antibodies against amyloid-β or tau.", az: "Lövhələr amiloid-β-dır və hüceyrələrdən kənarda yerləşir; yumaqlar burulmuş tau zülalıdır və neyronların içindədir. Klassik olaraq gümüş boyaları və ya amiloid-β və tau əleyhinə antitellərlə göstərilir." },
    },
    {
      id: "lewy-body", stain: "he", group: "pathology",
      photo: { file: "histology/photos/lewy-body.jpg", stainOk: false, note: { en: "Real micrograph: substantia nigra in Parkinson's disease, immunostain for α-synuclein. The round brown body inside the neuron is a Lewy body.", az: "Real mikrofotoşəkil: Parkinson xəstəliyində qara maddə, α-sinuklein üçün immun boyama. Neyronun içindəki yumru qəhvəyi cisim Levi cisimciyidir." }, credit: "Marvin 101", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", source: "https://commons.wikimedia.org/wiki/File:Lewy_Body_alphaSynuclein.jpg" },
      name: { en: "Parkinson's disease: Lewy body", az: "Parkinson xəstəliyi: Levi cisimciyi" },
      where: { en: "Pigmented dopamine neurons of the substantia nigra", az: "Qara maddənin piqmentli dopamin neyronları" },
      keys: {
        en: ["A large neuron packed with brown granules of neuromelanin", "Inside it, a round pink body with a darker core", "A pale halo around the pink body"],
        az: ["Neyromelaninin qəhvəyi dənəcikləri ilə dolu iri neyron", "İçində tünd nüvəli yumru çəhrayı cisim", "Çəhrayı cismin ətrafında açıq halə"],
      },
      trap: { en: "Lewy bodies are clumps of α-synuclein inside neurons. In Parkinson's disease the pigmented neurons of the substantia nigra die, so the nigra looks pale to the naked eye.", az: "Levi cisimcikləri neyronların içindəki α-sinuklein topalarıdır. Parkinson xəstəliyində qara maddənin piqmentli neyronları ölür, ona görə qara maddə adi gözlə solğun görünür." },
    },
  ],
};
