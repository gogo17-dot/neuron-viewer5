/**
 * Sinir yolları (Pathway tracer) — anatomy model.
 *
 * The diagram is a stack of cross-sections, cortex at the top and lumbar cord
 * at the bottom. Every section is drawn dorsal-up and seen from above and
 * below, so the patient's left is on the viewer's right (the same as a scan).
 *
 * A zone is a spot inside one section that a lesion can hit. Zones on the
 * left and right are mirror images (dx is the distance from the midline);
 * midline zones (side "M") are the decussations and the anterior white
 * commissure. Each pathway is built as an ordered list of zones (see
 * yollar.js pathNodes), and a deficit is simply "a lesion zone sits on the
 * route". Presets are therefore checked by the same rule as free lesions.
 */
var YOL = (function () {
  var LEVELS = [
    { id: "cortex", y: 62, en: "Cerebral cortex", az: "Beyin qabığı" },
    { id: "thal", y: 162, en: "Thalamus and internal capsule", az: "Talamus və daxili kapsul" },
    { id: "mid", y: 254, en: "Midbrain", az: "Orta beyin" },
    { id: "pons", y: 344, en: "Pons", az: "Körpü (pons)" },
    { id: "medU", y: 432, en: "Upper medulla", az: "Uzunsov beyin, yuxarı" },
    { id: "medC", y: 514, en: "Lower medulla", az: "Uzunsov beyin, aşağı" },
    { id: "cerv", y: 612, en: "Cervical cord (C6)", az: "Onurğa beyni, boyun (C6)" },
    { id: "lumb", y: 712, en: "Lumbar cord (L4)", az: "Onurğa beyni, bel (L4)" },
  ];

  // dx = distance from the midline, dy = offset from the level centre (down is +, ventral).
  var ZONES = {
    cortex: {
      m_arm: { dx: 118, dy: 12, en: "Motor cortex, arm area", az: "Motor qabıq, qol sahəsi" },
      m_leg: { dx: 42, dy: 12, en: "Motor cortex, leg area", az: "Motor qabıq, qıç sahəsi" },
      s_arm: { dx: 118, dy: -16, en: "Sensory cortex, arm area", az: "Sensor qabıq, qol sahəsi" },
      s_leg: { dx: 42, dy: -16, en: "Sensory cortex, leg area", az: "Sensor qabıq, qıç sahəsi" },
    },
    thal: {
      vpl: { dx: 46, dy: -4, en: "Thalamus (VPL nucleus)", az: "Talamus (VPL nüvəsi)" },
      ic: { dx: 98, dy: 6, en: "Internal capsule, posterior limb", az: "Daxili kapsul, arxa ayaqcıq" },
    },
    mid: {
      teg: { dx: 46, dy: -12, en: "Midbrain tegmentum", az: "Orta beyin tegmentumu" },
      ped: { dx: 62, dy: 20, en: "Cerebral peduncle", az: "Beyin ayaqcığı" },
    },
    pons: {
      teg: { dx: 40, dy: -18, en: "Pontine tegmentum", az: "Körpü tegmentumu" },
      bas: { dx: 44, dy: 20, en: "Basis pontis", az: "Körpünün əsası" },
    },
    medU: {
      ml: { dx: 12, dy: -2, en: "Medial lemniscus", az: "Medial lemnisk" },
      pyr: { dx: 18, dy: 24, en: "Pyramid", az: "Piramida" },
      lat: { dx: 54, dy: -6, en: "Lateral medulla", az: "Lateral uzunsov beyin" },
    },
    medC: {
      nuc: { dx: 22, dy: -20, en: "Gracile and cuneate nuclei", az: "Nazik və pazvari nüvələr" },
      lat: { dx: 48, dy: 4, en: "Lateral medulla, lower part", az: "Lateral uzunsov beyin, aşağı hissə" },
      arc: { mid: true, dx: 0, dy: -2, en: "Sensory decussation", az: "Sensor dekussasiya" },
      pdec: { mid: true, dx: 0, dy: 22, en: "Pyramidal decussation", az: "Piramidal dekussasiya" },
    },
    cerv: {
      dc: { dx: 13, dy: -25, en: "Dorsal column", az: "Arxa sütun" },
      dh: { dx: 31, dy: -12, en: "Dorsal horn", az: "Arxa buynuz" },
      lat: { dx: 58, dy: -1, en: "Lateral corticospinal tract", az: "Lateral kortikospinal yol" },
      al: { dx: 48, dy: 22, en: "Spinothalamic tract", az: "Spinotalamik yol" },
      ah: { dx: 27, dy: 13, en: "Anterior horn", az: "Ön buynuz" },
      awc: { mid: true, dx: 0, dy: 10, en: "Anterior white commissure", az: "Ön ağ bitişmə" },
    },
    lumb: {
      dc: { dx: 11, dy: -21, en: "Dorsal column", az: "Arxa sütun" },
      dh: { dx: 26, dy: -10, en: "Dorsal horn", az: "Arxa buynuz" },
      lat: { dx: 48, dy: -1, en: "Lateral corticospinal tract", az: "Lateral kortikospinal yol" },
      al: { dx: 40, dy: 19, en: "Spinothalamic tract", az: "Spinotalamik yol" },
      ah: { dx: 22, dy: 11, en: "Anterior horn", az: "Ön buynuz" },
      awc: { mid: true, dx: 0, dy: 9, en: "Anterior white commissure", az: "Ön ağ bitişmə" },
    },
  };

  var PATHWAYS = {
    cst: {
      color: "#ff8a3d",
      en: "Corticospinal tract",
      az: "Kortikospinal yol",
      short: { en: "Movement", az: "Hərəkət" },
      blurb: {
        en: "Voluntary movement. Two neurons: one from cortex to cord, one from cord to muscle. Crosses in the lower medulla.",
        az: "İradi hərəkət. İki neyron: biri qabıqdan onurğa beyninə, digəri onurğa beynindən əzələyə. Uzunsov beynin aşağı hissəsində çarpazlaşır.",
      },
    },
    dcml: {
      color: "#4fa8ff",
      en: "Dorsal column – medial lemniscus",
      az: "Arxa sütun – medial lemnisk",
      short: { en: "Touch · vibration · position", az: "Toxunma · vibrasiya · vəziyyət" },
      blurb: {
        en: "Fine touch, vibration and joint position. Three neurons. Climbs the same side of the cord and crosses in the lower medulla.",
        az: "İncə toxunma, vibrasiya və oynaq vəziyyəti. Üç neyron. Onurğa beynində eyni tərəfdə qalxır, uzunsov beynin aşağı hissəsində çarpazlaşır.",
      },
    },
    stt: {
      color: "#e15bd0",
      en: "Spinothalamic tract",
      az: "Spinotalamik yol",
      short: { en: "Pain · temperature", az: "Ağrı · temperatur" },
      blurb: {
        en: "Pain and temperature. Three neurons. Crosses in the spinal cord, within a segment or two of where it enters.",
        az: "Ağrı və temperatur. Üç neyron. Daxil olduğu yerdən bir-iki seqment yuxarıda, onurğa beynində çarpazlaşır.",
      },
    },
  };

  /* Step texts. Tokens: {B} body side, {O} opposite side, {limb}, {limbGen},
     {limbAbl}, {level}, {area}, {fasc}, {nuc}. Filled in by yollar.js. */
  var STEPS = {
    cst_cortex: {
      en: "Upper motor neuron: its cell body sits in the {O} precentral gyrus (primary motor cortex), in the {area} part where the {limb} is mapped.",
      az: "Yuxarı motor neyron: hüceyrə gövdəsi {O} precentral qırışda (ilkin motor qabıq), {limbGen} təmsil olunduğu {area} hissədədir.",
    },
    cst_ic: {
      en: "The axon descends through the posterior limb of the {O} internal capsule, where the motor fibres for half of the body are packed into a small space.",
      az: "Akson {O} daxili kapsulun arxa ayaqcığından enir; burada bədənin yarısının bütün motor lifləri kiçik bir sahəyə sıxışıb.",
    },
    cst_ped: {
      en: "In the midbrain it runs in the middle of the {O} cerebral peduncle.",
      az: "Orta beyində {O} beyin ayaqcığının orta hissəsində gedir.",
    },
    cst_bas: {
      en: "In the pons it breaks into bundles that thread between the nuclei of the {O} basis pontis.",
      az: "Körpüdə dəstələrə bölünür və {O} körpü əsasının nüvələri arasından keçir.",
    },
    cst_pyr: {
      en: "On the front of the medulla the fibres gather into the {O} pyramid.",
      az: "Uzunsov beynin ön səthində liflər {O} piramidada toplanır.",
    },
    cst_dec: {
      en: "Pyramidal decussation: about 85–90% of the fibres cross the midline here, where the medulla meets the spinal cord. A lesion above this point weakens the opposite side of the body; a lesion below it weakens the same side.",
      az: "Piramidal dekussasiya: liflərin təxminən 85–90%-i burada, uzunsov beynin onurğa beyni ilə birləşdiyi yerdə orta xətti keçir. Bu nöqtədən yuxarıdakı zədə bədənin əks tərəfini, aşağıdakı zədə isə eyni tərəfini zəiflədir.",
    },
    cst_lat: {
      en: "Now on the {B} side, the lateral corticospinal tract runs down the lateral column of the cord.",
      az: "İndi {B} tərəfdə lateral kortikospinal yol onurğa beyninin lateral sütunu ilə enir.",
    },
    cst_lat2: {
      en: "It keeps descending in the {B} lateral column, down to the lumbar enlargement.",
      az: "{B} lateral sütunda bel qalınlaşmasına qədər enməyə davam edir.",
    },
    cst_ah: {
      en: "It synapses on a lower motor neuron in the {B} anterior horn at {level}, whose axon goes out to the {limb} muscles. Damage here gives lower motor neuron signs: floppy weakness, wasting, twitching and lost reflexes. Damage anywhere above gives upper motor neuron signs: stiffness, brisk reflexes and an upgoing big toe (Babinski sign).",
      az: "{level} səviyyəsində {B} ön buynuzdakı aşağı motor neyronla sinaps yaradır; onun aksonu {limbGen} əzələlərinə gedir. Burada zədə aşağı motor neyron əlamətləri verir: süst zəiflik, əzələ atrofiyası, fassikulyasiyalar və reflekslərin itməsi. Yuxarıda istənilən yerdə zədə isə yuxarı motor neyron əlamətləri verir: spastiklik, canlı reflekslər və Babinski əlaməti.",
    },
    dc_entry: {
      en: "First neuron: touch, vibration and position sense from the {B} {limb} enter through the dorsal root and turn straight up in the {B} dorsal column ({fasc}). They do not cross in the cord.",
      az: "Birinci neyron: {B} {limbAbl} gələn toxunma, vibrasiya və vəziyyət hissi arxa kökdən daxil olur və dərhal {B} arxa sütunda ({fasc}) yuxarı qalxır. Onurğa beynində çarpazlaşmır.",
    },
    dc_pass: {
      en: "Leg fibres stay on the inside, in the fasciculus gracilis; arm fibres join on the outside as the fasciculus cuneatus.",
      az: "Qıç lifləri daxildə, nazik dəstədə (fasciculus gracilis) qalır; qol lifləri xaricdən pazvari dəstə (fasciculus cuneatus) kimi qoşulur.",
    },
    dc_nuc: {
      en: "They synapse in the {B} {nuc} in the lower medulla.",
      az: "Uzunsov beynin aşağı hissəsində {B} {nuc} sinaps yaradır.",
    },
    dc_arc: {
      en: "Second neuron: its axon crosses the midline as an internal arcuate fibre. This is the sensory decussation.",
      az: "İkinci neyron: aksonu daxili qövsvari lif kimi orta xətti keçir. Bu, sensor dekussasiyadır.",
    },
    dc_ml: {
      en: "It climbs as the {O} medial lemniscus, close to the midline.",
      az: "{O} medial lemnisk kimi orta xəttə yaxın yuxarı qalxır.",
    },
    dc_pons: {
      en: "In the pons the medial lemniscus lies in the tegmentum, behind the corticospinal bundles.",
      az: "Körpüdə medial lemnisk tegmentumda, kortikospinal dəstələrin arxasında yerləşir.",
    },
    dc_mid: {
      en: "In the midbrain it drifts outward in the {O} tegmentum, next to the spinothalamic tract.",
      az: "Orta beyində {O} tegmentumda xaricə doğru sürüşür və spinotalamik yolun yanında gedir.",
    },
    sens_vpl: {
      en: "Third neuron: synapse in the ventral posterolateral (VPL) nucleus of the {O} thalamus. Its axon climbs through the posterior limb of the internal capsule.",
      az: "Üçüncü neyron: {O} talamusun ventral posterolateral (VPL) nüvəsində sinaps. Onun aksonu daxili kapsulun arxa ayaqcığı ilə yuxarı qalxır.",
    },
    sens_cortex: {
      en: "It ends in the {O} postcentral gyrus (primary somatosensory cortex), in the {area} part where the {limb} is mapped.",
      az: "{O} postcentral qırışda (ilkin somatosensor qabıq), {limbGen} təmsil olunduğu {area} hissədə bitir.",
    },
    st_dh: {
      en: "First neuron: pain and temperature from the {B} {limb} enter the {B} dorsal horn and synapse almost at once.",
      az: "Birinci neyron: {B} {limbAbl} gələn ağrı və temperatur {B} arxa buynuza daxil olur və demək olar ki, dərhal sinaps yaradır.",
    },
    st_awc: {
      en: "Second neuron: its axon crosses in the anterior white commissure within a segment or two. So a cord lesion cuts pain and temperature from the opposite side, starting a little below the lesion.",
      az: "İkinci neyron: aksonu bir-iki seqment daxilində ön ağ bitişmədə çarpazlaşır. Buna görə onurğa beyni zədəsi ağrı və temperaturu əks tərəfdən, zədədən bir qədər aşağıdan başlayaraq aradan qaldırır.",
    },
    st_al: {
      en: "It climbs as the spinothalamic tract in the {O} anterolateral column.",
      az: "{O} anterolateral sütunda spinotalamik yol kimi yuxarı qalxır.",
    },
    st_pass: {
      en: "Leg fibres are pushed to the outer edge as fibres from higher segments join on the inside.",
      az: "Yuxarı seqmentlərdən gələn liflər daxildən qoşulduqca qıç lifləri xarici kənara sıxışdırılır.",
    },
    st_medC: {
      en: "It enters the medulla, still on the lateral side.",
      az: "Uzunsov beynə daxil olur, yenə lateral tərəfdə gedir.",
    },
    st_medU: {
      en: "In the lateral medulla it runs beside the spinal trigeminal nucleus. That is why a lateral medullary (Wallenberg) stroke cuts pain and temperature from the opposite body but the same-side face.",
      az: "Lateral uzunsov beyində üçlü sinirin onurğa nüvəsinin yanında gedir. Ona görə lateral medulla (Vallenberq) insultu ağrı və temperaturu əks tərəfin bədənindən, lakin eyni tərəfin üzündən aparır.",
    },
    st_pons: {
      en: "It climbs through the {O} pontine tegmentum.",
      az: "{O} körpü tegmentumundan yuxarı qalxır.",
    },
    st_mid: {
      en: "In the midbrain it lies beside the medial lemniscus, in the {O} tegmentum.",
      az: "Orta beyində {O} tegmentumda medial lemniskin yanında yerləşir.",
    },
  };

  // z = [level, side, zone]; side is "L", "R" or "M" (midline).
  var PRESETS = [
    {
      id: "mca",
      en: "Left middle cerebral artery (MCA) stroke",
      az: "Sol orta beyin arteriyası (MCA) insultu",
      where: { en: "Left lateral cortex", az: "Sol lateral qabıq" },
      z: [["cortex", "L", "m_arm"], ["cortex", "L", "s_arm"]],
      note: {
        en: "The face goes with the arm, because both sit on the lateral surface of the homunculus; the leg is largely spared. In the dominant (usually left) hemisphere, expect aphasia too.",
        az: "Üz qolla birlikdə zədələnir, çünki hər ikisi homunkulusun lateral səthindədir; qıç əsasən qorunur. Dominant (adətən sol) yarımkürədə afaziya da gözlənilir.",
      },
    },
    {
      id: "aca",
      en: "Left anterior cerebral artery (ACA) stroke",
      az: "Sol ön beyin arteriyası (ACA) insultu",
      where: { en: "Left medial cortex", az: "Sol medial qabıq" },
      z: [["cortex", "L", "m_leg"], ["cortex", "L", "s_leg"]],
      note: {
        en: "The leg area lies on the medial surface, so the leg suffers far more than the arm. Frontal damage can add apathy and urinary incontinence.",
        az: "Qıç sahəsi medial səthdədir, ona görə qıç qoldan qat-qat çox zədələnir. Frontal zədə apatiya və sidik saxlamama da əlavə edə bilər.",
      },
    },
    {
      id: "capsule",
      en: "Pure motor lacunar stroke",
      az: "Təmiz motor laküna insultu",
      where: { en: "Left internal capsule, posterior limb", az: "Sol daxili kapsul, arxa ayaqcıq" },
      z: [["thal", "L", "ic"]],
      note: {
        en: "A tiny deep infarct, usually from high blood pressure damaging a small penetrating artery. Face, arm and leg are weak to the same degree with normal sensation, because the capsule packs all the motor fibres into a few millimetres.",
        az: "Kiçik dərin infarkt, adətən yüksək təzyiqin kiçik penetrasiya edən arteriyanı zədələməsindən. Üz, qol və qıç eyni dərəcədə zəifləyir, hiss isə normal qalır, çünki kapsul bütün motor lifləri bir neçə millimetrdə toplayır.",
      },
    },
    {
      id: "thalamus",
      en: "Pure sensory (thalamic) stroke",
      az: "Təmiz sensor (talamik) insult",
      where: { en: "Left thalamus, VPL nucleus", az: "Sol talamus, VPL nüvəsi" },
      z: [["thal", "L", "vpl"]],
      note: {
        en: "All sensation is lost on the opposite body (the face too, through the neighbouring VPM nucleus), with normal strength. Weeks later some patients develop a burning pain on that side (Dejerine–Roussy syndrome).",
        az: "Əks tərəfin bədənində bütün hisslər itir (qonşu VPM nüvəsi vasitəsilə üzdə də), güc isə normal qalır. Həftələr sonra bəzi xəstələrdə həmin tərəfdə yandırıcı ağrı yaranır (Dejerin–Russi sindromu).",
      },
    },
    {
      id: "weber",
      en: "Weber syndrome",
      az: "Veber sindromu",
      where: { en: "Left cerebral peduncle (midbrain)", az: "Sol beyin ayaqcığı (orta beyin)" },
      z: [["mid", "L", "ped"]],
      note: {
        en: "Add a left oculomotor (CN III) palsy: the eye turns down and out, the lid droops and the pupil is large, because CN III leaves through the same peduncle. A cranial nerve on one side and the body on the other is the signature of a brainstem lesion.",
        az: "Buna sol okulomotor (CN III) iflici əlavə olunur: göz aşağı və xaricə dönür, göz qapağı düşür, bəbək genişlənir, çünki CN III həmin ayaqcıqdan çıxır. Bir tərəfdə kəllə siniri, digər tərəfdə bədən əlaməti beyin gövdəsi zədəsinin imzasıdır.",
      },
    },
    {
      id: "pons",
      en: "Ventral pontine stroke",
      az: "Ventral körpü insultu",
      where: { en: "Left basis pontis", az: "Sol körpü əsası" },
      z: [["pons", "L", "bas"]],
      note: {
        en: "Often with slurred speech and a clumsy hand. If the basis is destroyed on both sides the result is locked-in syndrome: fully awake, but only vertical eye movements and blinking remain.",
        az: "Çox vaxt nitqin pozulması və əlin yöndəmsizliyi ilə müşayiət olunur. Əsas hər iki tərəfdə məhv olarsa, locked-in sindromu yaranır: xəstə tam oyaqdır, lakin yalnız şaquli göz hərəkətləri və qırpma qalır.",
      },
    },
    {
      id: "medmed",
      en: "Medial medullary syndrome",
      az: "Medial medulla sindromu",
      where: { en: "Left medial medulla", az: "Sol medial uzunsov beyin" },
      z: [["medU", "L", "pyr"], ["medU", "L", "ml"]],
      note: {
        en: "The left hypoglossal nerve (CN XII) is hit too, so the tongue points to the left, toward the lesion. Usually from the anterior spinal or vertebral artery.",
        az: "Sol dilaltı sinir (CN XII) də zədələnir, ona görə dil sola, zədə tərəfə əyilir. Adətən ön onurğa və ya vertebral arteriyadan olur.",
      },
    },
    {
      id: "wallenberg",
      en: "Lateral medullary (Wallenberg) syndrome",
      az: "Lateral medulla (Vallenberq) sindromu",
      where: { en: "Left lateral medulla", az: "Sol lateral uzunsov beyin" },
      z: [["medU", "L", "lat"], ["medC", "L", "lat"]],
      note: {
        en: "Pain and temperature go from the right body but the left face, because the spinal trigeminal nucleus has not crossed yet. Add hoarseness and trouble swallowing, vertigo, a left Horner syndrome and left limb clumsiness. Strength is spared: the pyramid lies medially. Usually the vertebral artery or PICA.",
        az: "Ağrı və temperatur sağ bədəndən, lakin sol üzdən itir, çünki üçlü sinirin onurğa nüvəsi hələ çarpazlaşmayıb. Buna səsin batması, udqunma çətinliyi, başgicəllənmə, sol Horner sindromu və sol ətrafların yöndəmsizliyi əlavə olunur. Güc qorunur: piramida medial yerləşir. Adətən vertebral arteriya və ya PICA.",
      },
    },
    {
      id: "brownsequard",
      en: "Brown-Séquard syndrome",
      az: "Braun-Sekar sindromu",
      where: { en: "Right half of the cord at C6", az: "Onurğa beyninin sağ yarısı, C6" },
      z: [["cerv", "R", "dc"], ["cerv", "R", "dh"], ["cerv", "R", "lat"], ["cerv", "R", "al"], ["cerv", "R", "ah"]],
      note: {
        en: "Same side: weakness and loss of touch and position. Opposite side: loss of pain and temperature. The right arm loses pain only in a band at the level of the lesion. Stab wounds are the classic cause.",
        az: "Eyni tərəfdə: zəiflik, toxunma və vəziyyət hissinin itməsi. Əks tərəfdə: ağrı və temperaturun itməsi. Sağ qolda ağrı yalnız zədə səviyyəsindəki zolaqda itir. Klassik səbəb bıçaq yarasıdır.",
      },
    },
    {
      id: "syrinx",
      en: "Syringomyelia",
      az: "Siringomieliya",
      where: { en: "Centre of the cord at C6", az: "Onurğa beyninin mərkəzi, C6" },
      z: [["cerv", "M", "awc"]],
      note: {
        en: "A fluid cavity in the middle of the cord first cuts the crossing pain fibres, leaving a cape of lost pain and temperature over both shoulders and arms while touch is kept. Painless burns on the hands are a classic clue.",
        az: "Onurğa beyninin mərkəzindəki maye boşluğu əvvəlcə çarpazlaşan ağrı liflərini kəsir: hər iki çiyin və qolda pelerin şəklində ağrı və temperatur itir, toxunma isə qalır. Əllərdə hiss edilməyən yanıqlar klassik ipucudur.",
      },
    },
    {
      id: "asa",
      en: "Anterior spinal artery infarct",
      az: "Ön onurğa arteriyası infarktı",
      where: { en: "Front two-thirds of the cord at C6", az: "Onurğa beyninin ön üçdə ikisi, C6" },
      z: [
        ["cerv", "L", "lat"], ["cerv", "L", "al"], ["cerv", "L", "ah"],
        ["cerv", "R", "lat"], ["cerv", "R", "al"], ["cerv", "R", "ah"],
        ["cerv", "M", "awc"],
      ],
      note: {
        en: "Paralysis and loss of pain and temperature below the level, but vibration and position survive, because the dorsal columns have their own posterior spinal arteries.",
        az: "Səviyyədən aşağı iflic və ağrı-temperatur itkisi olur, lakin vibrasiya və vəziyyət hissi qalır, çünki arxa sütunların öz arxa onurğa arteriyaları var.",
      },
    },
    {
      id: "dorsal",
      en: "Dorsal column damage",
      az: "Arxa sütunların zədəsi",
      where: { en: "Both dorsal columns, cervical level", az: "Hər iki arxa sütun, boyun səviyyəsi" },
      z: [["cerv", "L", "dc"], ["cerv", "R", "dc"]],
      note: {
        en: "Seen in vitamin B12 deficiency (which usually hits the lateral columns as well) and in tabes dorsalis. Without position sense, patients sway or fall when they close their eyes: a positive Romberg sign.",
        az: "B12 vitamini çatışmazlığında (adətən lateral sütunları da zədələyir) və tabes dorsalisdə görülür. Vəziyyət hissi olmadığı üçün xəstə gözlərini yumanda yırğalanır və ya yıxılır: müsbət Romberq əlaməti.",
      },
    },
    {
      id: "polio",
      en: "Poliomyelitis (anterior horn)",
      az: "Poliomielit (ön buynuz)",
      where: { en: "Right anterior horn at L4", az: "Sağ ön buynuz, L4" },
      z: [["lumb", "R", "ah"]],
      note: {
        en: "Lower motor neuron signs only: floppy weakness, wasting, twitching and lost reflexes, with sensation untouched. The polio virus destroys exactly these cells.",
        az: "Yalnız aşağı motor neyron əlamətləri: süst zəiflik, atrofiya, fassikulyasiyalar və reflekslərin itməsi; hiss toxunulmaz qalır. Poliomielit virusu məhz bu hüceyrələri məhv edir.",
      },
    },
  ];

  return { LEVELS: LEVELS, ZONES: ZONES, PATHWAYS: PATHWAYS, STEPS: STEPS, PRESETS: PRESETS };
})();
