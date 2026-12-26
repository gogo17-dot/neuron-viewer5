/* Cranial nerve reflexes and lesions: data.
 * Sides are the patient's: "R" right, "L" left. Drawings are front views (patient's right on the viewer's left).
 */
window.CN_REFLEX = [
  {
    id: "light",
    n: { en: "Pupillary light reflex", az: "Bəbəyin işıq refleksi" },
    aff: { en: "optic nerve (II)", az: "görmə siniri (II)" },
    eff: { en: "oculomotor nerve (III), parasympathetic fibres", az: "gözü hərəkətə gətirən sinir (III), parasimpatik liflər" },
    ctr: { en: "Pretectal nuclei → both Edinger-Westphal nuclei", az: "Pretektal nüvələr → hər iki Edinger-Vestfal nüvəsi" },
    stim: { en: "Shine light in the", az: "İşığı salın:" },
    eye: true,
    resp: { en: "pupil constricts", az: "bəbək daralır" },
    no: { en: "stays dilated", az: "geniş qalır" },
    note: { en: "Each pretectal nucleus projects to both Edinger-Westphal nuclei, so light in one eye constricts both pupils: the direct and the consensual response. A damaged optic nerve gives a relative afferent pupillary defect (RAPD): on the swinging flashlight test both pupils dilate when the light moves to the bad eye.", az: "Hər pretektal nüvə hər iki Edinger-Vestfal nüvəsinə proyeksiya verir, ona görə bir gözə düşən işıq hər iki bəbəyi daraldır: birbaşa və uyğun (konsensual) reaksiya. Görmə sinirinin zədəsi nisbi afferent bəbək defekti (RAPD) verir: yellənən fənər testində işıq zədəli gözə keçəndə hər iki bəbək genişlənir." }
  },
  {
    id: "corneal",
    n: { en: "Corneal (blink) reflex", az: "Buynuz qişa (qırpma) refleksi" },
    aff: { en: "ophthalmic branch of the trigeminal nerve (V1)", az: "üçlü sinirin göz şaxəsi (V1)" },
    eff: { en: "facial nerve (VII) to orbicularis oculi", az: "üz siniri (VII), gözün dairəvi əzələsinə" },
    ctr: { en: "Trigeminal sensory nuclei → both facial motor nuclei", az: "Üçlü sinirin hissi nüvələri → hər iki üz siniri hərəki nüvəsi" },
    stim: { en: "Touch the cornea of the", az: "Buynuz qişaya toxunun:" },
    eye: true,
    resp: { en: "blinks", az: "qırpır" },
    no: { en: "does not blink", az: "qırpmır" },
    note: { en: "Touching one cornea makes both eyes blink. A numb cornea (V1) abolishes both blinks from that side; a facial palsy stops only that eye closing, whichever cornea is touched. Lost corneal reflex is an early sign of a vestibular schwannoma growing towards V.", az: "Bir buynuz qişaya toxunmaq hər iki gözü qırpdırır. Hissiz buynuz qişa (V1) həmin tərəfdən hər iki qırpmanı aradan qaldırır; üz siniri iflici isə hansı buynuz qişaya toxunulmasından asılı olmayaraq yalnız həmin gözün bağlanmasını dayandırır. Buynuz qişa refleksinin itməsi V-yə doğru böyüyən vestibulyar şvannomanın erkən əlamətidir." }
  },
  {
    id: "gag",
    n: { en: "Gag reflex", az: "Qusma (udlaq) refleksi" },
    aff: { en: "glossopharyngeal nerve (IX)", az: "dil-udlaq siniri (IX)" },
    eff: { en: "vagus nerve (X) to the palate and pharynx", az: "azan sinir (X), yumşaq damaq və udlağa" },
    ctr: { en: "Nucleus of the solitary tract → both nuclei ambigui", az: "Tənha yolun nüvəsi → hər iki ikiqat (ambiguus) nüvə" },
    stim: { en: "Touch the back of the throat on the", az: "Udlağın arxa divarına toxunun:" },
    eye: false,
    resp: { en: "palate rises", az: "damaq qalxır" },
    no: { en: "palate stays down", az: "damaq qalxmır" },
    note: { en: "Both halves of the soft palate rise. With a vagus lesion, the palate on that side does not lift and the uvula is pulled towards the healthy side. Many healthy people have a weak gag, so the sensory side is better tested by asking whether both touches feel the same.", az: "Yumşaq damağın hər iki yarısı qalxır. Azan sinir zədəsində həmin tərəfdə damaq qalxmır və dilçək sağlam tərəfə dartılır. Bir çox sağlam insanda qusma refleksi zəifdir, ona görə hissi tərəfi hər iki toxunuşun eyni hiss olunub-olunmadığını soruşaraq yoxlamaq daha yaxşıdır." }
  }
];

/* Reflexes for the reference table (afferent, centre, efferent). */
window.CN_ARCS = [
  { n: { en: "Pupillary light", az: "Bəbəyin işıq refleksi" }, a: "II", c: { en: "Pretectal nuclei, Edinger-Westphal", az: "Pretektal nüvələr, Edinger-Vestfal" }, e: "III" },
  { n: { en: "Accommodation (near)", az: "Akkomodasiya (yaxına baxış)" }, a: "II", c: { en: "Visual cortex → Edinger-Westphal and oculomotor nuclei", az: "Görmə qabığı → Edinger-Vestfal və III nüvələr" }, e: "III" },
  { n: { en: "Corneal (blink)", az: "Buynuz qişa (qırpma)" }, a: "V1", c: { en: "Trigeminal sensory nuclei → facial nuclei", az: "Üçlü sinirin hissi nüvələri → üz siniri nüvələri" }, e: "VII" },
  { n: { en: "Lacrimation (reflex tearing)", az: "Göz yaşı (refleks)" }, a: "V1", c: { en: "Superior salivatory nucleus", az: "Yuxarı tüpürcək nüvəsi" }, e: "VII" },
  { n: { en: "Jaw jerk", az: "Alt çənə refleksi" }, a: "V3", c: { en: "Mesencephalic and motor trigeminal nuclei (pons)", az: "Üçlü sinirin mezensefalik və hərəki nüvələri (körpü)" }, e: "V3" },
  { n: { en: "Stapedius (acoustic)", az: "Üzəngi əzələsi (akustik)" }, a: "VIII", c: { en: "Cochlear nuclei, superior olive → facial nuclei", az: "Eşitmə nüvələri, yuxarı zeytun → üz siniri nüvələri" }, e: "VII" },
  { n: { en: "Vestibulo-ocular (doll's eyes, caloric)", az: "Vestibulo-okulyar (kukla gözləri, kalorik)" }, a: "VIII", c: { en: "Vestibular nuclei → MLF", az: "Vestibulyar nüvələr → MLF" }, e: "III, IV, VI" },
  { n: { en: "Gag", az: "Qusma" }, a: "IX", c: { en: "Solitary nucleus → nucleus ambiguus", az: "Tənha nüvə → ikiqat nüvə" }, e: "X" },
  { n: { en: "Carotid sinus (baroreceptor)", az: "Yuxu arteriyası sinusu (baroreseptor)" }, a: "IX", c: { en: "Solitary nucleus → dorsal vagal nucleus", az: "Tənha nüvə → azan sinirin dorsal nüvəsi" }, e: "X" },
  { n: { en: "Cough", az: "Öskürək" }, a: "X", c: { en: "Medulla", az: "Uzunsov beyin" }, e: "X" }
];

/* Lesion cases. pic: { k: "eyes", gaze, r:{dx,dy,lid,pup}, l:{...} } | { k: "face", weak, forehead } | { k: "tongue", dev } | { k: "palate", droop } | { k: "jaw", dev } | { k: "neck", weak } | { k: "ear", side } */
window.CN_CASES = [
  {
    id: "iii-comp", grp: "eye",
    a: { en: "Right CN III palsy, pupil involved (compression)", az: "Sağ III sinir iflici, bəbək zədəli (sıxılma)" },
    s: { en: "A 50-year-old has a sudden severe headache. Her right eyelid droops, the right eye rests down and out, and the right pupil is large and does not react to light.", az: "50 yaşlı qadında qəfil şiddətli baş ağrısı başlayır. Sağ göz qapağı sallanıb, sağ göz aşağı və çölə baxır, sağ bəbək genişdir və işığa reaksiya vermir." },
    ex: { en: "Unopposed lateral rectus (VI) and superior oblique (IV) pull the eye down and out. The pupil fibres run on the outside of the nerve, so compression hits them first: think of a posterior communicating artery aneurysm. This is an emergency.", az: "Qarşılıqsız qalan lateral düz (VI) və yuxarı çəp (IV) əzələ gözü aşağı və çölə çəkir. Bəbək lifləri sinirin xarici səthində gedir, ona görə sıxılma əvvəlcə onlara təsir edir: arxa birləşdirici arteriya anevrizmasını düşün. Bu, təcili vəziyyətdir." },
    pic: { k: "eyes", r: { dx: -11, dy: 7, lid: 0.45, pup: 7 }, l: { dx: 0, dy: 0, lid: 0, pup: 3.5 } }
  },
  {
    id: "iii-spare", grp: "eye",
    a: { en: "Left CN III palsy, pupil spared (microvascular)", az: "Sol III sinir iflici, bəbək qorunub (mikrovaskulyar)" },
    s: { en: "A 68-year-old with diabetes has double vision and a drooping left eyelid. The left eye rests down and out. Both pupils are equal and react normally.", az: "Diabeti olan 68 yaşlı xəstədə ikigörmə və sol göz qapağının sallanması var. Sol göz aşağı və çölə baxır. Hər iki bəbək bərabərdir və normal reaksiya verir." },
    ex: { en: "Diabetes and hypertension damage the centre of the nerve through its small blood vessels and spare the outer pupil fibres. It usually recovers in about three months.", az: "Diabet və hipertoniya sinirin mərkəzini kiçik damarlar vasitəsilə zədələyir və xaricdəki bəbək liflərini qoruyur. Adətən təxminən üç aya sağalır." },
    pic: { k: "eyes", r: { dx: 0, dy: 0, lid: 0, pup: 3.5 }, l: { dx: 11, dy: 7, lid: 0.45, pup: 3.5 } }
  },
  {
    id: "iv", grp: "eye",
    a: { en: "Left CN IV (trochlear) palsy", az: "Sol IV (blokvari) sinir iflici" },
    s: { en: "After a head injury, a teenager sees double, one image above the other, worst when reading or walking downstairs. He tilts his head to the right to make it go away. The left eye sits slightly higher.", az: "Baş travmasından sonra yeniyetmə ikigörür, şəkillər bir-birinin üstündədir, ən çox oxuyanda və ya pilləkəndən enəndə. Bunu aradan qaldırmaq üçün başını sağa əyir. Sol göz bir az yuxarıdadır." },
    ex: { en: "The superior oblique pulls the eye down when it is turned in, and twists it inwards. Tilting the head away from the bad side lets the brain avoid using it. CN IV is the thinnest nerve, has the longest course inside the skull and is the only one to leave the back of the brainstem, so head trauma often injures it.", az: "Yuxarı çəp əzələ içəri dönmüş gözü aşağı çəkir və içəri burur. Başı zədəli tərəfdən uzağa əymək beynə həmin əzələdən istifadə etməməyə imkan verir. IV sinir ən nazik sinirdir, kəllə daxilində ən uzun yolu keçir və beyin gövdəsinin arxasından çıxan yeganə sinirdir, ona görə baş travması onu tez-tez zədələyir." },
    pic: { k: "eyes", r: { dx: 0, dy: 0, lid: 0, pup: 3.5 }, l: { dx: 0, dy: -5, lid: 0, pup: 3.5 } }
  },
  {
    id: "vi", grp: "eye",
    a: { en: "Right CN VI (abducens) palsy", az: "Sağ VI (uzaqlaşdırıcı) sinir iflici" },
    s: { en: "A woman with headaches worse on lying down sees double side by side, worse looking far away and looking to the right. The right eye is turned in and cannot move outwards.", az: "Uzananda güclənən baş ağrıları olan qadın yan-yana ikigörür, ən çox uzağa və sağa baxanda. Sağ göz içəri dönüb və çölə hərəkət edə bilmir." },
    ex: { en: "The lateral rectus abducts the eye. CN VI runs a long course along the skull base, so raised intracranial pressure stretches it: a 'false localising sign' that does not point to the site of the problem.", az: "Lateral düz əzələ gözü çölə çəkir. VI sinir kəllə əsası boyunca uzun yol keçir, ona görə artmış kəllədaxili təzyiq onu dartır: problemin yerini göstərməyən “yalançı lokalizasiya əlaməti”." },
    pic: { k: "eyes", r: { dx: 8, dy: 0, lid: 0, pup: 3.5 }, l: { dx: 0, dy: 0, lid: 0, pup: 3.5 } }
  },
  {
    id: "ino", grp: "eye",
    a: { en: "Left internuclear ophthalmoplegia (left MLF)", az: "Sol internuklear oftalmopleqiya (sol MLF)" },
    s: { en: "A 27-year-old with multiple sclerosis looks to the right. The right eye moves out with jerking nystagmus, but the left eye stays in the middle. When she focuses on her nose, both eyes turn in normally.", az: "Dağınıq sklerozu olan 27 yaşlı qadın sağa baxır. Sağ göz nistaqmla çölə hərəkət edir, sol göz isə ortada qalır. Burnuna baxanda hər iki göz normal içəri dönür." },
    ex: { en: "The medial longitudinal fasciculus links the abducens nucleus on one side to the oculomotor nucleus on the other. The eye that fails to adduct names the side of the lesion. Convergence uses a different route, so it is spared. Young person: MS; older person: stroke.", az: "Medial uzununa dəstə bir tərəfdəki VI nüvəni digər tərəfdəki III nüvə ilə birləşdirir. İçəri dönə bilməyən göz zədənin tərəfini göstərir. Konvergensiya başqa yolla gedir, ona görə qorunur. Gənc insanda — dağınıq skleroz; yaşlıda — insult." },
    gaze: { en: "Looking to the right", az: "Sağa baxış" },
    pic: { k: "eyes", r: { dx: -10, dy: 0, lid: 0, pup: 3.5, nys: true }, l: { dx: 0, dy: 0, lid: 0, pup: 3.5 } }
  },
  {
    id: "horner", grp: "eye",
    a: { en: "Left Horner syndrome (sympathetic)", az: "Sol Horner sindromu (simpatik)" },
    s: { en: "A smoker with a cough has a slightly drooping left eyelid and a small left pupil that is more obvious in dim light. The left side of his face does not sweat.", az: "Öskürəyi olan siqaret çəkən kişidə sol göz qapağı bir az sallanıb və sol bəbək kiçikdir, bu zəif işıqda daha aydın görünür. Üzünün sol tərəfi tərləmir." },
    ex: { en: "Not a cranial nerve: the sympathetic chain. Mild ptosis (Müller's muscle), miosis and anhidrosis. The ptosis is much milder than in a III palsy and the pupil is small, not large. Look for a lung apex (Pancoast) tumour, carotid dissection or a lateral medullary stroke.", az: "Kəllə siniri deyil: simpatik zəncir. Yüngül ptoz (Müller əzələsi), mioz və anhidroz. Ptoz III sinir iflicindən xeyli yüngüldür və bəbək geniş yox, kiçikdir. Ağciyər zirvəsi (Pankost) şişi, yuxu arteriyasının disseksiyası və ya lateral medulla insultunu axtar." },
    pic: { k: "eyes", r: { dx: 0, dy: 0, lid: 0, pup: 4.5 }, l: { dx: 0, dy: 0, lid: 0.2, pup: 2.2 } }
  },
  {
    id: "rapd", grp: "eye",
    a: { en: "Left optic nerve (II): relative afferent pupillary defect", az: "Sol görmə siniri (II): nisbi afferent bəbək defekti" },
    s: { en: "A 30-year-old has blurred vision in the left eye and pain when moving it; red looks washed out. When the torch swings from the right eye to the left, both pupils dilate.", az: "30 yaşlı xəstədə sol gözdə görmə bulanıqdır və gözü hərəkət etdirəndə ağrı var; qırmızı rəng solğun görünür. Fənər sağ gözdən sola keçəndə hər iki bəbək genişlənir." },
    ex: { en: "Optic neuritis, often the first sign of MS. The left eye sends a weaker light signal, so when the light reaches it the brain sees 'less light' and both pupils dilate. The efferent side (III) is fine.", az: "Optik nevrit, çox vaxt dağınıq sklerozun ilk əlaməti. Sol göz daha zəif işıq siqnalı göndərir, ona görə işıq ona çatanda beyin “daha az işıq” qəbul edir və hər iki bəbək genişlənir. Efferent tərəf (III) normaldır." },
    pic: { k: "eyes", r: { dx: 0, dy: 0, lid: 0, pup: 5 }, l: { dx: 0, dy: 0, lid: 0, pup: 5 }, torch: "L" }
  },
  {
    id: "cavernous", grp: "eye",
    a: { en: "Right cavernous sinus (III, IV, V1, V2, VI)", az: "Sağ mağaralı sinus (III, IV, V1, V2, VI)" },
    s: { en: "After a facial skin infection, a man has a swollen right eye that cannot move in any direction, a drooping right lid, and numbness of the right forehead and cheek. Jaw sensation is normal.", az: "Üz dərisinin infeksiyasından sonra kişinin sağ gözü şişib və heç bir istiqamətdə hərəkət etmir, sağ göz qapağı sallanıb, sağ alın və yanaq keyiyib. Çənə hissi normaldır." },
    ex: { en: "Nerves III, IV, V1, V2 and VI and the carotid sympathetic plexus all pass through the cavernous sinus. V3 leaves through foramen ovale and is spared, so the jaw is normal. Causes: septic thrombosis, carotid-cavernous fistula, pituitary tumour.", az: "III, IV, V1, V2 və VI sinirlər və yuxu arteriyasının simpatik kələfi mağaralı sinusdan keçir. V3 oval dəlikdən çıxır və qorunur, ona görə çənə normaldır. Səbəblər: septik tromboz, karotid-kavernoz fistula, hipofiz şişi." },
    pic: { k: "eyes", r: { dx: 0, dy: 0, lid: 0.5, pup: 5, fixed: true }, l: { dx: 0, dy: 0, lid: 0, pup: 3.5 } }
  },
  {
    id: "bell", grp: "face",
    a: { en: "Right facial nerve, lower motor neuron (Bell's palsy)", az: "Sağ üz siniri, aşağı motor neyron (Bell iflici)" },
    s: { en: "A man wakes up unable to close his right eye or raise his right eyebrow; the right side of his mouth droops. Loud sounds hurt his right ear and food tastes odd.", az: "Kişi sağ gözünü yuma və sağ qaşını qaldıra bilmədən oyanır; ağzının sağ küncü sallanıb. Yüksək səslər sağ qulağını ağrıdır və yeməyin dadı qəribədir." },
    ex: { en: "The whole half of the face is weak, forehead included, because the nerve itself is damaged after the nucleus. The stapedius branch explains the loud sounds and the chorda tympani the taste (front two-thirds of the tongue).", az: "Üzün bütün yarısı, alın daxil olmaqla, zəifdir, çünki nüvədən sonra sinirin özü zədələnib. Üzəngi əzələsinin şaxəsi yüksək səslərə həssaslığı, təbil simi isə dad pozğunluğunu (dilin ön üçdə ikisi) izah edir." },
    pic: { k: "face", weak: "R", forehead: true }
  },
  {
    id: "umn-face", grp: "face",
    a: { en: "Upper motor neuron facial weakness (left cortical stroke)", az: "Yuxarı motor neyron üz zəifliyi (sol qabıq insultu)" },
    s: { en: "A 70-year-old suddenly cannot smile on the right and his right arm is weak. He can wrinkle both sides of his forehead and close both eyes tightly.", az: "70 yaşlı xəstə qəfildən sağ tərəfə gülümsəyə bilmir və sağ qolu zəifdir. Alnının hər iki tərəfini qırışdıra və hər iki gözünü bərk yuma bilir." },
    ex: { en: "The part of the facial nucleus for the forehead gets input from both hemispheres, so a stroke in one hemisphere spares the forehead. Weakness is in the lower face on the opposite side.", az: "Üz siniri nüvəsinin alına cavabdeh hissəsi hər iki yarımkürədən siqnal alır, ona görə bir yarımkürənin insultu alını qoruyur. Zəiflik əks tərəfdə üzün aşağı hissəsindədir." },
    pic: { k: "face", weak: "R", forehead: false }
  },
  {
    id: "v3", grp: "face",
    a: { en: "Right trigeminal motor (V3) lesion", az: "Sağ üçlü sinirin hərəki hissəsinin (V3) zədəsi" },
    s: { en: "A patient's jaw swings to the right when she opens her mouth. The right temple looks hollow, and her right chin and lower lip are numb.", az: "Xəstə ağzını açanda alt çənəsi sağa sürüşür. Sağ gicgah çökük görünür, sağ çənə və alt dodaq keyiyib." },
    ex: { en: "The lateral pterygoid pushes the jaw forward and to the opposite side. If the right one is weak, the healthy left one pushes the jaw towards the right: the jaw deviates to the side of the lesion. Wasted temporalis and masseter make the temple hollow.", az: "Lateral qanadvari əzələ çənəni irəli və əks tərəfə itələyir. Sağdakı zəif olanda sağlam sol əzələ çənəni sağa itələyir: çənə zədə tərəfinə sürüşür. Gicgah və çeynəmə əzələlərinin atrofiyası gicgahı çökük göstərir." },
    pic: { k: "jaw", dev: "R" }
  },
  {
    id: "xii", grp: "mouth",
    a: { en: "Left hypoglossal nerve (XII), lower motor neuron", az: "Sol dilaltı sinir (XII), aşağı motor neyron" },
    s: { en: "When asked to stick out his tongue, it points to the left. The left side of the tongue is thin and twitching.", az: "Dilini çıxarmaq istəyəndə dil sola yönəlir. Dilin sol tərəfi nazikdir və səyirir." },
    ex: { en: "Each genioglossus pushes the tongue forward and towards the opposite side. With the left one weak, the right one pushes the tongue to the left: the tongue points towards the lesion. Wasting and fasciculations mean a lower motor neuron lesion.", az: "Hər çənə-dil əzələsi dili irəli və əks tərəfə itələyir. Sol əzələ zəif olanda sağdakı dili sola itələyir: dil zədə tərəfinə yönəlir. Atrofiya və fassikulyasiyalar aşağı motor neyron zədəsini göstərir." },
    pic: { k: "tongue", dev: "L" }
  },
  {
    id: "x", grp: "mouth",
    a: { en: "Right vagus nerve (X)", az: "Sağ azan sinir (X)" },
    s: { en: "After neck surgery a woman has a hoarse voice and fluid comes out of her nose when she drinks. Saying 'aah', the right side of her palate stays down and the uvula moves to the left.", az: "Boyun əməliyyatından sonra qadının səsi xırıltılıdır və içəndə maye burnundan gəlir. “Aaa” deyəndə damağın sağ tərəfi aşağı qalır və dilçək sola hərəkət edir." },
    ex: { en: "The healthy left palate muscles pull the uvula towards their side, away from the lesion. Hoarseness comes from the recurrent laryngeal branch to the vocal cord.", az: "Sağlam sol damaq əzələləri dilçəyi öz tərəflərinə, zədədən uzağa çəkir. Səsin xırıltısı səs telinə gedən qayıdan qırtlaq şaxəsinin zədəsindən yaranır." },
    pic: { k: "palate", droop: "R" }
  },
  {
    id: "xi", grp: "neck",
    a: { en: "Right accessory nerve (XI)", az: "Sağ əlavə sinir (XI)" },
    s: { en: "After a lymph node biopsy in the right side of the neck, a man cannot shrug his right shoulder well and has trouble turning his head to the left against resistance.", az: "Boynun sağ tərəfində limfa düyünü biopsiyasından sonra kişi sağ çiynini yaxşı qaldıra bilmir və müqavimətə qarşı başını sola çevirməkdə çətinlik çəkir." },
    ex: { en: "The trapezius shrugs the same shoulder; the sternocleidomastoid turns the head to the opposite side. So a right XI lesion weakens a right shrug and turning to the left. The nerve is exposed in the posterior triangle of the neck.", az: "Trapesiyavari əzələ eyni tərəfin çiynini qaldırır; döş-körpücük-məməyəbənzər əzələ başı əks tərəfə çevirir. Ona görə sağ XI zədəsi sağ çiynin qaldırılmasını və başın sola çevrilməsini zəiflədir. Sinir boynun arxa üçbucağında səthi yerləşir." },
    pic: { k: "neck", weak: "R" }
  },
  {
    id: "viii", grp: "ear",
    a: { en: "Right vestibulocochlear nerve (VIII): vestibular schwannoma", az: "Sağ dəhliz-ilbiz siniri (VIII): vestibulyar şvannoma" },
    s: { en: "A 50-year-old has slowly lost hearing in the right ear and has ringing in it. The tuning fork on the forehead sounds louder in the left ear. The right corneal reflex is reduced.", az: "50 yaşlı xəstənin sağ qulağında eşitmə yavaş-yavaş azalıb və küy var. Alına qoyulan kamerton sol qulaqda daha yüksək eşidilir. Sağ buynuz qişa refleksi zəifləyib." },
    ex: { en: "Sensorineural loss: Weber lateralises to the good ear and Rinne stays positive (air better than bone). A tumour at the cerebellopontine angle grows into V (corneal reflex) and VII. Any one-sided sensorineural hearing loss needs an MRI.", az: "Sensonevral itki: Veber sağlam qulağa yönəlir və Rinne müsbət qalır (hava keçiriciliyi sümükdən yaxşıdır). Körpü-beyincik bucağındakı şiş V (buynuz qişa refleksi) və VII-yə yayılır. İstənilən birtərəfli sensonevral eşitmə itkisi MRT tələb edir." },
    pic: { k: "ear", side: "R" }
  },
  {
    id: "jugular", grp: "mouth",
    a: { en: "Left jugular foramen (IX, X, XI)", az: "Sol vidaci dəlik (IX, X, XI)" },
    s: { en: "A man has trouble swallowing and a hoarse voice. His palate droops on the left, the uvula moves to the right, the gag is lost from the left side, and his left shoulder shrug is weak.", az: "Kişinin udqunması çətindir və səsi xırıltılıdır. Damağı solda sallanıb, dilçək sağa hərəkət edir, sol tərəfdən qusma refleksi yoxdur və sol çiyin qaldırılması zəifdir." },
    ex: { en: "IX, X and XI leave the skull together through the jugular foramen (Vernet syndrome). A glomus tumour or skull base fracture can damage all three. XII leaves separately, so the tongue is normal.", az: "IX, X və XI kəllədən birlikdə vidaci dəlikdən çıxır (Vernet sindromu). Qlomus şişi və ya kəllə əsasının sınığı üçünü də zədələyə bilər. XII ayrıca çıxır, ona görə dil normaldır." },
    pic: { k: "palate", droop: "L" }
  }
];
