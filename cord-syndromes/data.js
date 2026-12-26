/* Spinal cord syndromes: data.
 * lv: a level id from ../brainstem-sections/levels.js (cord-c, cord-t, cord-l).
 * hit: damaged structures, [structure id, side]. side: "L" patient's left, "R" right, "B" both.
 * zone: optional shaded lesion area on the section: whole | half-L | half-R | ant | post | centre | syrinx | roots.
 * Body maps: m (motor), p (pain & temperature), v (vibration & position sense).
 *   Each entry: [region, side, kind]. region: cape arm hand uchest lchest abd leg saddle bulbar.
 *   side L/R/B. kind for motor: u (upper motor neuron), l (lower motor neuron), m (mixed); "~" in kind = mild/partial.
 */
window.CORD_SYN = [
  {
    id: "transection", lv: "cord-t", zone: "whole",
    hit: [["fg","B"],["fcu","B"],["lcst","B"],["stt","B"],["dsct","B"],["vh","B"],["dh","B"],["lh","B"],["clarke","B"],["dr","B"],["vr","B"]],
    n: { en: "Complete transection", az: "Tam eninə kəsilmə" },
    lvl: { en: "Lesion at T4", az: "Zədə T4 səviyyəsində" },
    tell: { en: "Everything is lost below the level, on both sides.", az: "Səviyyədən aşağı hər şey hər iki tərəfdə itir." },
    cause: { en: "Trauma (fracture-dislocation), transverse myelitis, tumour or abscess compressing the cord.", az: "Travma (sınıq-çıxıq), transvers mielit, onurğa beynini sıxan şiş və ya absses." },
    d: {
      en: ["Both legs paralysed. First flaccid with no reflexes (spinal shock, days to weeks), then spastic with brisk reflexes and Babinski signs.", "All sensation lost below T4 (nipple line): pain, temperature, touch, vibration and position.", "Bladder and bowel control lost.", "Lesions above T6: risk of autonomic dysreflexia (sudden very high blood pressure triggered by a full bladder)."],
      az: ["Hər iki ayaq iflicdir. Əvvəlcə süst, reflekslər yoxdur (spinal şok, günlərlə-həftələrlə), sonra spastik, reflekslər güclü, Babinski əlaməti müsbət.", "T4-dən (məmə xətti) aşağı bütün hisslər itir: ağrı, temperatur, toxunma, vibrasiya və vəziyyət hissi.", "Sidik kisəsi və bağırsaq nəzarəti itir.", "T6-dan yuxarı zədədə avtonom disrefleksiya riski (dolu sidik kisəsinin yaratdığı qəfil çox yüksək təzyiq)."]
    },
    m: [["abd","B","u"],["leg","B","u"]],
    p: [["lchest","B"],["abd","B"],["leg","B"],["saddle","B"]],
    v: [["lchest","B"],["abd","B"],["leg","B"],["saddle","B"]],
    case: { en: "A 24-year-old falls from a roof. Both legs cannot move, and he feels nothing from just below the nipples down. He cannot pass urine.", az: "24 yaşlı gənc damdan yıxılır. Hər iki ayağını tərpədə bilmir, məmələrin bir az altından aşağı heç nə hiss etmir. Sidiyə çıxa bilmir." }
  },
  {
    id: "brown-sequard", lv: "cord-t", zone: "half-L", link: "../sindrom-braun-sekar.html",
    hit: [["fg","L"],["fcu","L"],["lcst","L"],["stt","L"],["dsct","L"],["vh","L"],["dh","L"],["lh","L"],["clarke","L"],["dr","L"],["vr","L"]],
    n: { en: "Brown-Séquard (hemisection)", az: "Braun-Sekar (yarımkəsilmə)" },
    lvl: { en: "Left half of the cord at T4", az: "T4 səviyyəsində sol yarı" },
    tell: { en: "Weak and numb to vibration on one side, numb to pain on the other.", az: "Bir tərəfdə zəiflik və vibrasiya hissinin itməsi, digər tərəfdə ağrı hissinin itməsi." },
    cause: { en: "Stab or gunshot wound, disc herniation, tumour, multiple sclerosis plaque.", az: "Bıçaq və ya güllə yarası, disk yırtığı, şiş, dağınıq skleroz ocağı." },
    d: {
      en: ["Same side below the lesion: spastic weakness (lateral corticospinal tract) and loss of vibration and position sense (dorsal column). Both cross in the brainstem, so they are uncrossed here.", "Opposite side, starting 1–2 segments below the lesion: loss of pain and temperature. The spinothalamic fibres crossed at their entry level.", "Same side at the level: a narrow band of total numbness and lower motor neuron weakness (dorsal and ventral horns and roots)."],
      az: ["Zədənin altında eyni tərəfdə: spastik zəiflik (lateral kortikospinal yol) və vibrasiya və vəziyyət hissinin itməsi (arxa sütun). Hər ikisi beyin gövdəsində çarpazlaşır, ona görə burada hələ çarpazlaşmayıb.", "Əks tərəfdə, zədədən 1–2 seqment aşağıdan başlayaraq: ağrı və temperatur hissinin itməsi. Spinotalamik liflər daxil olduqları səviyyədə artıq çarpazlaşıb.", "Səviyyədə eyni tərəfdə: tam hissizlik zolağı və aşağı motor neyron zəifliyi (arxa və ön buynuzlar və köklər)."]
    },
    m: [["abd","L","u"],["leg","L","u"]],
    p: [["abd","R"],["leg","R"],["saddle","R"],["lchest","R","~"]],
    v: [["lchest","L"],["abd","L"],["leg","L"],["saddle","L"]],
    case: { en: "A man is stabbed in the back. His left leg is weak with brisk reflexes and he cannot tell which way his left big toe is moved. On his right leg he cannot feel a pinprick or hot water.", az: "Kişi arxadan bıçaqlanır. Sol ayağı zəifdir, reflekslər güclüdür və sol baş barmağının hansı tərəfə hərəkət etdirildiyini deyə bilmir. Sağ ayağında iynə batmasını və isti suyu hiss etmir." }
  },
  {
    id: "central", lv: "cord-c", zone: "centre",
    hit: [["vh","B"],["awc","B"],["dh","B"],["lcst","B"]],
    part: { lcst: "medial" },
    n: { en: "Central cord syndrome", az: "Mərkəzi onurğa beyni sindromu" },
    lvl: { en: "Centre of the cervical cord", az: "Boyun onurğa beyninin mərkəzi" },
    tell: { en: "Arms much weaker than legs, hands worst. Sacral sensation spared.", az: "Qollar ayaqlardan xeyli zəifdir, ən çox əllər. Sakral hiss qorunur." },
    cause: { en: "The most common incomplete cord injury: neck hyperextension (often a fall) in an older person with cervical spondylosis. Also syringomyelia and tumours inside the cord.", az: "Ən çox rast gəlinən natamam onurğa beyni zədəsi: boyun onurğasında spondilyozu olan yaşlı insanda boynun hiperekstenziyası (çox vaxt yıxılma). Həmçinin siringomieliya və onurğa beyni daxili şişlər." },
    d: {
      en: ["Weakness worse in the arms than the legs, most of all in the hands. The classic explanation: the centre is damaged most, and the grey matter for the arms sits at this level.", "Patchy sensory loss below the lesion; bladder trouble is variable.", "Sacral sensation is usually kept (sacral sparing), so the outlook is better than for other incomplete injuries."],
      az: ["Zəiflik qollarda ayaqlardan daha çoxdur, ən çox əllərdə. Klassik izah: ən çox mərkəz zədələnir və qolların boz maddəsi məhz bu səviyyədədir.", "Zədədən aşağı ləkəli hiss itkisi; sidik kisəsi pozğunluğu dəyişkəndir.", "Sakral hiss adətən qorunur (sakral qorunma), ona görə proqnoz digər natamam zədələrdən yaxşıdır."]
    },
    m: [["arm","B","m"],["hand","B","l"],["leg","B","u~"]],
    p: [["cape","B","~"],["arm","B","~"],["hand","B","~"]],
    v: [],
    case: { en: "A 72-year-old with neck arthritis trips and hits his forehead on a step. He cannot grip a cup with either hand, his arms are weak, but he can still walk with help. He feels a pinprick around the anus.", az: "Boyun artriti olan 72 yaşlı kişi büdrəyib alnını pilləkənə vurur. Heç bir əli ilə fincanı tuta bilmir, qolları zəifdir, amma köməklə yeriyə bilir. Anus ətrafında iynə batmasını hiss edir." }
  },
  {
    id: "anterior", lv: "cord-t", zone: "ant", link: "../sindrom-on-onurga-arteriyasi.html",
    hit: [["lcst","B"],["stt","B"],["vh","B"],["lh","B"],["acst","B"]],
    n: { en: "Anterior cord syndrome", az: "Ön onurğa beyni sindromu" },
    lvl: { en: "Front two-thirds of the cord at T4 (anterior spinal artery territory)", az: "T4 səviyyəsində onurğa beyninin ön üçdə ikisi (ön onurğa arteriyasının sahəsi)" },
    tell: { en: "Paralysed and numb to pain on both sides, but vibration and position sense are kept.", az: "Hər iki tərəfdə iflic və ağrı hissi yoxdur, amma vibrasiya və vəziyyət hissi qorunub." },
    cause: { en: "Anterior spinal artery infarction: aortic surgery or dissection, severe low blood pressure. Also flexion injuries and disc herniation.", az: "Ön onurğa arteriyasının infarktı: aorta əməliyyatı və ya disseksiyası, ağır hipotenziya. Həmçinin fleksiya travmaları və disk yırtığı." },
    d: {
      en: ["Both legs paralysed below the level (lateral corticospinal tracts); lower motor neuron signs at the level (ventral horns).", "Pain and temperature lost on both sides below the level (spinothalamic tracts).", "Vibration and position sense spared: the dorsal columns have their own supply, the posterior spinal arteries.", "Bladder control usually lost."],
      az: ["Səviyyədən aşağı hər iki ayaq iflicdir (lateral kortikospinal yollar); səviyyədə aşağı motor neyron əlamətləri (ön buynuzlar).", "Səviyyədən aşağı hər iki tərəfdə ağrı və temperatur hissi itir (spinotalamik yollar).", "Vibrasiya və vəziyyət hissi qorunur: arxa sütunların öz qan təchizatı var, arxa onurğa arteriyaları.", "Sidik kisəsi nəzarəti adətən itir."]
    },
    m: [["abd","B","u"],["leg","B","u"]],
    p: [["lchest","B"],["abd","B"],["leg","B"],["saddle","B"]],
    v: [],
    case: { en: "After repair of an abdominal aortic aneurysm, a patient wakes with both legs paralysed and no pain sensation below the nipples. She can still tell when a tuning fork buzzes on her ankles and knows where her toes are.", az: "Qarın aortasının anevrizması əməliyyatından sonra xəstə hər iki ayağı iflic və məmələrdən aşağı ağrı hissi olmadan oyanır. Topuqlarında kamertonun titrəməsini hiss edir və barmaqlarının vəziyyətini bilir." }
  },
  {
    id: "posterior", lv: "cord-c", zone: "post", link: "../sindrom-arxa-sutun.html",
    hit: [["fg","B"],["fcu","B"]],
    n: { en: "Posterior cord syndrome", az: "Arxa onurğa beyni sindromu" },
    lvl: { en: "Dorsal columns of the cervical cord", az: "Boyun onurğa beyninin arxa sütunları" },
    tell: { en: "Only vibration and position sense are lost. Romberg positive. Strength normal.", az: "Yalnız vibrasiya və vəziyyət hissi itir. Romberq müsbət. Güc normaldır." },
    cause: { en: "Posterior spinal artery infarction (rare), compression from behind, or the diseases that pick the dorsal columns: B12 deficiency and tabes dorsalis.", az: "Arxa onurğa arteriyasının infarktı (nadir), arxadan sıxılma və ya arxa sütunları seçən xəstəliklər: B12 çatışmazlığı və tabes dorsalis." },
    d: {
      en: ["Vibration and joint position sense lost below the level, on both sides.", "Sensory ataxia: unsteady gait, worse in the dark; falls when eyes close (positive Romberg sign).", "Power, pain and temperature normal."],
      az: ["Səviyyədən aşağı hər iki tərəfdə vibrasiya və oynaq vəziyyəti hissi itir.", "Hissi ataksiya: yeriş qeyri-sabitdir, qaranlıqda pisləşir; gözləri yumanda yıxılır (Romberq əlaməti müsbət).", "Güc, ağrı və temperatur hissi normaldır."]
    },
    m: [],
    p: [],
    v: [["arm","B"],["hand","B"],["uchest","B"],["lchest","B"],["abd","B"],["leg","B"],["saddle","B"]],
    case: { en: "A woman staggers when washing her face with eyes shut. Her strength and pinprick sensation are normal, but she cannot feel a tuning fork anywhere below the neck.", az: "Qadın gözlərini yumub üzünü yuyanda səndələyir. Gücü və iynə hissi normaldır, amma boyundan aşağı heç yerdə kamertonu hiss etmir." }
  },
  {
    id: "syrinx", lv: "cord-c", zone: "syrinx", link: "../sindrom-siringomieliya.html",
    hit: [["awc","B"],["vh","B"]],
    n: { en: "Syringomyelia", az: "Siringomieliya" },
    lvl: { en: "A fluid cavity in the centre of the cervical cord (C5–T1)", az: "Boyun onurğa beyninin mərkəzində maye boşluğu (C5–T1)" },
    tell: { en: "Cape-like loss of pain and temperature over shoulders and arms; touch and vibration kept; wasted hand muscles.", az: "Çiyinlər və qollar üzərində plaş kimi ağrı və temperatur hissi itkisi; toxunma və vibrasiya qorunub; əl əzələləri atrofiyalaşıb." },
    cause: { en: "Often with a Chiari I malformation; also after trauma or with tumours.", az: "Çox vaxt Kiari I malformasiyası ilə birlikdə; həmçinin travmadan sonra və ya şişlərlə." },
    d: {
      en: ["The cavity first cuts the crossing pain fibres in the anterior white commissure: pain and temperature lost on both sides, only at the levels of the cavity (a cape over the shoulders and arms).", "Burns and cuts on the hands that the patient did not notice.", "As it grows into the ventral horns: wasting and weakness of the hand muscles (lower motor neuron).", "Later it reaches the lateral corticospinal tracts: spastic legs. Dorsal columns are spared until late."],
      az: ["Boşluq əvvəlcə ön ağ bitişmədə çarpazlaşan ağrı liflərini kəsir: ağrı və temperatur hissi hər iki tərəfdə, yalnız boşluğun səviyyələrində itir (çiyinlər və qollar üzərində plaş).", "Əllərdə xəstənin fərq etmədiyi yanıqlar və kəsiklər.", "Ön buynuzlara yayıldıqca: əl əzələlərinin atrofiyası və zəifliyi (aşağı motor neyron).", "Sonra lateral kortikospinal yollara çatır: ayaqlarda spastiklik. Arxa sütunlar gec vaxta qədər qorunur."]
    },
    m: [["hand","B","l"]],
    p: [["cape","B"],["arm","B"],["hand","B"],["uchest","B"]],
    v: [],
    case: { en: "A 30-year-old has painless burns on both hands from the stove. She cannot feel temperature over her shoulders and arms but feels light touch normally. The small muscles of her hands are wasted.", az: "30 yaşlı qadının hər iki əlində plitədən ağrısız yanıqlar var. Çiyinləri və qolları üzərində temperaturu hiss etmir, amma yüngül toxunmanı normal hiss edir. Əllərinin kiçik əzələləri atrofiyalaşıb." }
  },
  {
    id: "scd", lv: "cord-c",
    hit: [["fg","B"],["fcu","B"],["lcst","B"]],
    n: { en: "Subacute combined degeneration", az: "Yarımkəskin kombinə degenerasiya" },
    lvl: { en: "Dorsal columns and lateral corticospinal tracts, both sides", az: "Hər iki tərəfdə arxa sütunlar və lateral kortikospinal yollar" },
    tell: { en: "Lost vibration plus spastic weakness: upgoing toes with absent ankle jerks.", az: "Vibrasiya hissinin itməsi və spastik zəiflik: Babinski müsbət, amma Axill refleksi yoxdur." },
    cause: { en: "Vitamin B12 deficiency (pernicious anaemia, vegan diet, metformin, gastric surgery). Also copper deficiency and nitrous oxide abuse, which blocks B12.", az: "B12 vitamini çatışmazlığı (pernisioz anemiya, vegan qidalanma, metformin, mədə əməliyyatı). Həmçinin mis çatışmazlığı və B12-ni bloklayan azot oksidi (gülüş qazı) sui-istifadəsi." },
    d: {
      en: ["Vibration and position sense lost, feet first: sensory ataxia, positive Romberg.", "Spastic weakness of the legs with Babinski signs (lateral corticospinal tracts).", "A peripheral neuropathy often comes with it, so the ankle reflexes can be absent despite upgoing toes. This combination is the exam clue.", "Treat early with B12: damage that stays for months becomes permanent."],
      az: ["Vibrasiya və vəziyyət hissi itir, əvvəlcə ayaqlarda: hissi ataksiya, Romberq müsbət.", "Ayaqlarda spastik zəiflik və Babinski əlaməti (lateral kortikospinal yollar).", "Çox vaxt periferik neyropatiya da qoşulur, ona görə Babinski müsbət olsa da Axill refleksləri yox ola bilər. Bu birləşmə imtahanın açarıdır.", "B12 ilə erkən müalicə: aylarla qalan zədə daimi olur."]
    },
    m: [["leg","B","u"]],
    p: [["leg","B","~"]],
    v: [["leg","B"],["saddle","B"],["hand","B","~"]],
    case: { en: "A 60-year-old with pernicious anaemia has tingling feet and walks on a wide base. Romberg is positive, vibration is absent at the ankles, both plantars are upgoing, yet the ankle jerks are absent.", az: "Pernisioz anemiyası olan 60 yaşlı xəstənin ayaqları keyiyir və geniş addımla yeriyir. Romberq müsbətdir, topuqlarda vibrasiya hissi yoxdur, hər iki tərəfdə Babinski müsbət, amma Axill refleksləri yoxdur." }
  },
  {
    id: "tabes", lv: "cord-l", zone: "roots",
    hit: [["fg","B"],["dr","B"]],
    n: { en: "Tabes dorsalis", az: "Tabes dorsalis (onurğa quruması)" },
    lvl: { en: "Dorsal roots and dorsal columns", az: "Arxa köklər və arxa sütunlar" },
    tell: { en: "Neurosyphilis: sensory ataxia, lightning pains, absent reflexes, Argyll Robertson pupils.", az: "Neyrosifilis: hissi ataksiya, şimşək kimi ağrılar, reflekslərin olmaması, Arqayl Robertson bəbəkləri." },
    cause: { en: "Late neurosyphilis, 10–30 years after untreated infection.", az: "Gec neyrosifilis, müalicə olunmamış infeksiyadan 10–30 il sonra." },
    d: {
      en: ["Vibration and position sense lost, legs worst: wide stamping gait, positive Romberg.", "Sudden stabbing (lightning) pains in the legs.", "Reflexes absent because the dorsal roots carry the sensory arm of the reflex arc.", "Argyll Robertson pupils: small, irregular, react to near focusing but not to light. Painless destroyed joints (Charcot joints)."],
      az: ["Vibrasiya və vəziyyət hissi itir, ən çox ayaqlarda: geniş, döyəcləyən yeriş, Romberq müsbət.", "Ayaqlarda qəfil, bıçaq kimi (şimşək) ağrılar.", "Reflekslər yoxdur, çünki refleks qövsünün hissi hissəsini arxa köklər daşıyır.", "Arqayl Robertson bəbəkləri: kiçik, qeyri-düzgün, yaxına baxanda daralır, amma işığa reaksiya vermir. Ağrısız dağılmış oynaqlar (Şarko oynaqları)."]
    },
    m: [],
    p: [["leg","B","~"]],
    v: [["leg","B"],["saddle","B"],["arm","B","~"]],
    case: { en: "A 58-year-old man slaps his feet down as he walks and falls when he closes his eyes. He has sudden stabbing leg pains, no knee or ankle reflexes, and small pupils that narrow for reading but not for light.", az: "58 yaşlı kişi yeriyəndə ayaqlarını yerə çırpır və gözlərini yumanda yıxılır. Ayaqlarında qəfil bıçaq kimi ağrılar var, diz və Axill refleksləri yoxdur, kiçik bəbəkləri oxuyanda daralır, işığa isə daralmır." }
  },
  {
    id: "als", lv: "cord-c",
    hit: [["lcst","B"],["acst","B"],["vh","B"],["vr","B"]],
    n: { en: "Amyotrophic lateral sclerosis (ALS)", az: "Amiotrofik lateral skleroz (ALS)" },
    lvl: { en: "Corticospinal tracts and ventral horns, both sides", az: "Hər iki tərəfdə kortikospinal yollar və ön buynuzlar" },
    tell: { en: "Upper and lower motor neuron signs together, with normal sensation.", az: "Yuxarı və aşağı motor neyron əlamətləri birlikdə, hiss normaldır." },
    cause: { en: "Motor neuron disease: degeneration of motor neurons in the cortex, brainstem and cord. About 10% familial (C9orf72, SOD1).", az: "Motor neyron xəstəliyi: qabıqda, beyin gövdəsində və onurğa beynində motor neyronların degenerasiyası. Təxminən 10%-i ailəvidir (C9orf72, SOD1)." },
    d: {
      en: ["Lower motor neuron signs: wasting, fasciculations (twitching), weakness.", "Upper motor neuron signs in the same limb: brisk reflexes, spasticity, Babinski.", "Often starts asymmetric in one hand or with slurred speech and trouble swallowing (bulbar onset).", "No sensory loss. Eye movements and bladder control are spared."],
      az: ["Aşağı motor neyron əlamətləri: atrofiya, fassikulyasiyalar (əzələ səyirmələri), zəiflik.", "Eyni ətrafda yuxarı motor neyron əlamətləri: güclü reflekslər, spastiklik, Babinski.", "Çox vaxt bir əldə asimmetrik və ya nitqin pozulması və udqunma çətinliyi ilə başlayır (bulbar başlanğıc).", "Hiss itkisi yoxdur. Göz hərəkətləri və sidik kisəsi nəzarəti qorunur."]
    },
    m: [["bulbar","B","m"],["arm","B","m"],["hand","B","m"],["leg","B","m"]],
    p: [],
    v: [],
    case: { en: "A 55-year-old has a weak, wasted right hand with twitching muscles, yet the reflexes in that arm are brisk and both plantars are upgoing. Her speech is slurred. Sensation is normal everywhere.", az: "55 yaşlı qadının sağ əli zəif və atrofiyalaşıb, əzələləri səyirir, amma həmin qolda reflekslər güclüdür və hər iki tərəfdə Babinski müsbətdir. Nitqi pəltəkdir. Hiss hər yerdə normaldır." }
  },
  {
    id: "polio", lv: "cord-l", link: "../sindrom-poliomielit.html",
    hit: [["vh","L"],["vr","L"]],
    n: { en: "Anterior horn disease (polio)", az: "Ön buynuz xəstəliyi (poliomielit)" },
    lvl: { en: "Left ventral horn, lumbar cord", az: "Bel onurğa beynində sol ön buynuz" },
    tell: { en: "Pure lower motor neuron weakness, often patchy and one-sided, with normal sensation.", az: "Təmiz aşağı motor neyron zəifliyi, çox vaxt ləkəli və birtərəfli, hiss normaldır." },
    cause: { en: "Poliovirus; also spinal muscular atrophy (SMN1) and West Nile virus.", az: "Poliovirus; həmçinin spinal əzələ atrofiyası (SMN1) və Qərbi Nil virusu." },
    d: {
      en: ["Flaccid weakness, wasting and fasciculations in the muscles served by the damaged segments.", "Reflexes reduced or absent in those muscles; no Babinski.", "Sensation and bladder normal."],
      az: ["Zədələnmiş seqmentlərin idarə etdiyi əzələlərdə süst zəiflik, atrofiya və fassikulyasiyalar.", "Həmin əzələlərdə reflekslər zəif və ya yoxdur; Babinski yoxdur.", "Hiss və sidik kisəsi normaldır."]
    },
    m: [["leg","L","l"]],
    p: [],
    v: [],
    case: { en: "An unvaccinated child has a fever, then a floppy left leg with no knee reflex. She feels touch and pinprick normally on both legs.", az: "Peyvənd olunmamış uşaqda qızdırma olur, sonra sol ayağı süstləşir, diz refleksi yoxdur. Hər iki ayaqda toxunmanı və iynə batmasını normal hiss edir." }
  },
  {
    id: "friedreich", lv: "cord-t",
    hit: [["fg","B"],["fcu","B"],["dsct","B"],["lcst","B"],["clarke","B"],["dr","B"]],
    n: { en: "Friedreich ataxia", az: "Fridreyx ataksiyası" },
    lvl: { en: "Dorsal columns, spinocerebellar and corticospinal tracts, both sides", az: "Hər iki tərəfdə arxa sütunlar, spinoserebellar və kortikospinal yollar" },
    tell: { en: "A teenager with ataxia, absent reflexes, upgoing toes, high-arched feet and a heart problem.", az: "Ataksiya, reflekslərin olmaması, Babinski müsbət, hündür pəncə və ürək problemi olan yeniyetmə." },
    cause: { en: "Autosomal recessive GAA repeat in the FXN gene (frataxin). The most common inherited ataxia.", az: "FXN genində (frataksin) autosom-resessiv GAA təkrarı. Ən çox rast gəlinən irsi ataksiya." },
    d: {
      en: ["Gait ataxia starting in childhood or the teens (spinocerebellar tracts and dorsal columns).", "Vibration and position sense lost; reflexes absent (dorsal root ganglia), yet Babinski positive (corticospinal tracts).", "Outside the nervous system: hypertrophic cardiomyopathy (the usual cause of death), diabetes, scoliosis, pes cavus."],
      az: ["Uşaqlıqda və ya yeniyetməlikdə başlayan yeriş ataksiyası (spinoserebellar yollar və arxa sütunlar).", "Vibrasiya və vəziyyət hissi itir; reflekslər yoxdur (arxa kök düyünləri), amma Babinski müsbətdir (kortikospinal yollar).", "Sinir sistemindən kənarda: hipertrofik kardiomiopatiya (adətən ölüm səbəbi), diabet, skolioz, hündür pəncə (pes cavus)."]
    },
    m: [["leg","B","u"]],
    p: [],
    v: [["leg","B"],["saddle","B"],["hand","B","~"]],
    case: { en: "A 14-year-old has been getting clumsier for two years. He has high-arched feet, a curved spine, no ankle or knee reflexes, upgoing toes, and his echocardiogram shows a thick heart wall.", az: "14 yaşlı oğlan iki ildir getdikcə yöndəmsizləşir. Hündür pəncəsi, əyri onurğası var, diz və Axill refleksləri yoxdur, Babinski müsbətdir, exokardioqrafiyada ürək divarı qalındır." }
  },
  {
    id: "conus", lv: "cord-l", zone: "whole",
    hit: [["fg","B"],["lcst","B"],["stt","B"],["vh","B"],["dh","B"]],
    n: { en: "Conus medullaris syndrome", az: "Konus medullaris sindromu" },
    lvl: { en: "The cone-shaped end of the cord (S3–Co), at the L1 vertebra", az: "Onurğa beyninin konusvari sonu (S3–Co), L1 fəqərəsi səviyyəsində" },
    tell: { en: "Sudden, symmetric saddle numbness with early bladder and bowel failure; little pain; leg strength mostly kept.", az: "Qəfil, simmetrik yəhər hissizliyi, erkən sidik kisəsi və bağırsaq pozğunluğu; az ağrı; ayaqlarda güc əsasən qorunur." },
    cause: { en: "L1 fracture, disc herniation at T12–L1, tumour (ependymoma), infarction.", az: "L1 sınığı, T12–L1 disk yırtığı, şiş (ependimoma), infarkt." },
    d: {
      en: ["Saddle anaesthesia, symmetric (around the anus, perineum and inner buttocks).", "Bladder and bowel dysfunction and impotence appear early.", "Mixed signs: the cord is involved, so Babinski can be present; the ankle jerk is often lost while the knee jerk is kept.", "Back pain mild; radicular leg pain uncommon."],
      az: ["Simmetrik yəhər anesteziyası (anus, aralıq və sağrıların daxili hissəsi ətrafında).", "Sidik kisəsi və bağırsaq pozğunluğu və impotensiya erkən yaranır.", "Qarışıq əlamətlər: onurğa beyni zədələndiyi üçün Babinski ola bilər; Axill refleksi çox vaxt itir, diz refleksi isə qorunur.", "Bel ağrısı yüngüldür; ayağa yayılan kök ağrısı az olur."]
    },
    m: [["leg","B","m~"]],
    p: [["saddle","B"]],
    v: [["saddle","B"]],
    case: { en: "After an L1 fracture, a man suddenly cannot pass urine and is numb around the anus on both sides equally. His legs are only slightly weak and he has little pain. One plantar is upgoing.", az: "L1 sınığından sonra kişi qəfildən sidiyə çıxa bilmir və anus ətrafında hər iki tərəfdə eyni dərəcədə hissizlik var. Ayaqları bir az zəifdir və ağrısı azdır. Bir tərəfdə Babinski müsbətdir." }
  },
  {
    id: "cauda", lv: "cord-l", zone: "roots",
    hit: [["dr","R"],["vr","R"],["dr","L"],["vr","L"]],
    n: { en: "Cauda equina syndrome", az: "At quyruğu (kauda ekvina) sindromu" },
    lvl: { en: "Lumbar and sacral nerve roots below L1–L2 (the cord itself is spared)", az: "L1–L2-dən aşağı bel və sakral sinir kökləri (onurğa beyninin özü qorunub)" },
    tell: { en: "Severe one-sided radiating leg pain, patchy saddle numbness, flaccid areflexic legs; bladder fails later. A surgical emergency.", az: "Ağır, birtərəfli ayağa yayılan ağrı, ləkəli yəhər hissizliyi, süst, reflekssiz ayaqlar; sidik kisəsi sonra pozulur. Təcili cərrahi vəziyyət." },
    cause: { en: "Large central lumbar disc herniation (usually L4–L5 or L5–S1), tumour, epidural abscess or haematoma.", az: "Bel nahiyəsində böyük mərkəzi disk yırtığı (adətən L4–L5 və ya L5–S1), şiş, epidural absses və ya hematoma." },
    d: {
      en: ["Severe radicular pain down one or both legs, often asymmetric.", "Lower motor neuron weakness: flaccid, with lost knee and ankle reflexes; no Babinski (no cord damage).", "Saddle anaesthesia, often patchy and asymmetric.", "Urinary retention and overflow incontinence, usually later than in conus lesions. Needs MRI and decompression within hours."],
      az: ["Bir və ya hər iki ayağa yayılan ağır kök ağrısı, çox vaxt asimmetrik.", "Aşağı motor neyron zəifliyi: süst, diz və Axill refleksləri itir; Babinski yoxdur (onurğa beyni zədəsi yoxdur).", "Yəhər anesteziyası, çox vaxt ləkəli və asimmetrik.", "Sidik ləngiməsi və daşma inkontinensiyası, adətən konus zədəsindən gec. Saatlar ərzində MRT və dekompressiya lazımdır."]
    },
    m: [["leg","R","l"],["leg","L","l~"]],
    p: [["leg","R"],["leg","L","~"],["saddle","B","~"]],
    v: [["leg","R"],["saddle","B","~"]],
    case: { en: "A 40-year-old lifting furniture develops severe back pain shooting down the right leg. The right ankle reflex is gone, the right foot is weak and floppy, and he is numb in patches around the anus. Plantars are downgoing. Two days later he cannot pass urine.", az: "Mebel qaldıran 40 yaşlı kişidə sağ ayağa vuran ağır bel ağrısı başlayır. Sağ Axill refleksi yoxdur, sağ pəncə zəif və süstdür, anus ətrafında ləkəli hissizlik var. Babinski mənfidir. İki gün sonra sidiyə çıxa bilmir." }
  }
];
