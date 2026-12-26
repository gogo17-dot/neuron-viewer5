/* Blood supply and stroke syndromes: data.
 * side: the side of the blocked artery ("L"/"R"/"B").
 * v: vessels to highlight on the base view (ids in app.js).
 * t: cerebral territories to shade: aca mca pca lsa ach thal ws (lat/med/ax views).
 * bs: brainstem level (../brainstem-sections/levels.js) with hit structure ids.
 */
window.BS_ART = [
  {
    id: "ica", side: "L", grp: "ant", v: ["ica", "oph", "aca1", "mca", "lsa", "ach"], t: ["aca", "mca", "lsa", "ach"],
    n: { en: "Internal carotid artery (ICA)", az: "Daxili yuxu arteriyası (ICA)" },
    terr: { en: "Everything the ACA and MCA supply on that side, plus the eye through the ophthalmic artery. How much is lost depends on the circle of Willis.", az: "Həmin tərəfdə ACA və MCA-nın qanla təmin etdiyi hər şey, üstəlik oftalmik arteriya vasitəsilə göz. Nə qədərinin itəcəyi Villizi dairəsindən asılıdır." },
    tell: { en: "Transient blindness in one eye (amaurosis fugax) on the same side as a later stroke of the opposite body.", az: "Bir gözdə keçici korluq (amaurosis fugax), sonra isə bədənin əks tərəfində insult — eyni tərəfli arteriyadan." },
    d: {
      en: ["Amaurosis fugax: a curtain coming down over the left eye for minutes (ophthalmic artery emboli).", "Right-sided weakness and numbness of face and arm more than leg, with aphasia (MCA territory).", "If the ACA is not filled across the anterior communicating artery, the right leg is also weak.", "Carotid dissection adds neck pain and a left Horner syndrome."],
      az: ["Amaurosis fugax: sol gözün qarşısına bir neçə dəqiqəlik pərdə enir (oftalmik arteriya emboliyası).", "Sağ tərəfdə üz və qolda ayaqdan çox zəiflik və keyləşmə, afaziya ilə (MCA sahəsi).", "ACA ön birləşdirici arteriya vasitəsilə dolmursa, sağ ayaq da zəif olur.", "Yuxu arteriyasının disseksiyası boyun ağrısı və sol Horner sindromu əlavə edir."]
    },
    cs: { en: "A 66-year-old smoker had three episodes of a black curtain over his left eye, each lasting a few minutes. Today he cannot speak and his right arm and face are weak. A bruit is heard over the left side of his neck.", az: "66 yaşlı siqaret çəkən kişidə sol gözün qarşısına bir neçə dəqiqəlik qara pərdə enməsi üç dəfə olub. Bu gün danışa bilmir, sağ qolu və üzü zəifdir. Boynun sol tərəfində küy eşidilir." }
  },
  {
    id: "aca", side: "L", grp: "ant", link: "../sindrom-aca-insult.html", v: ["aca1", "aca2"], t: ["aca"],
    n: { en: "Anterior cerebral artery (ACA)", az: "Ön beyin arteriyası (ACA)" },
    terr: { en: "The medial surface of the frontal and parietal lobes (including the leg area of the motor and sensory cortex), a strip over the top of the hemisphere, and most of the corpus callosum.", az: "Frontal və parietal payların medial səthi (hərəki və hissi qabığın ayaq sahəsi daxil olmaqla), yarımkürənin üstündən keçən zolaq və döyənəyin böyük hissəsi." },
    tell: { en: "Leg weaker than arm, face spared, plus incontinence and apathy.", az: "Ayaq qoldan zəifdir, üz qorunur, üstəlik sidik saxlaya bilməmə və apatiya." },
    d: {
      en: ["Weakness and sensory loss of the opposite leg, much more than the arm; the face is spared.", "Urinary incontinence (medial frontal bladder centre).", "Abulia: slowed, apathetic, little speech; a grasp reflex may appear.", "Left ACA: transcortical motor aphasia (sparse speech but good repetition). Callosal damage can make the left hand clumsy for commands."],
      az: ["Əks ayaqda zəiflik və hiss itkisi, qoldan xeyli çox; üz qorunur.", "Sidik saxlaya bilməmə (medial frontal sidik kisəsi mərkəzi).", "Abuliya: ləng, apatik, az danışan; tutma refleksi yarana bilər.", "Sol ACA: transkortikal motor afaziya (az nitq, amma təkrar yaxşıdır). Döyənəyin zədəsi sol əli tapşırıqlara qarşı yöndəmsiz edə bilər."]
    },
    cs: { en: "A 72-year-old woman's right leg suddenly gives way. Her right arm is only slightly weak and her face is normal. She has become quiet and indifferent and has wet herself twice.", az: "72 yaşlı qadının sağ ayağı qəfildən büküldü. Sağ qolu bir az zəifdir, üzü normaldır. O, susqun və laqeyd olub və iki dəfə sidiyini saxlaya bilməyib." }
  },
  {
    id: "mca-l", side: "L", grp: "ant", link: "../sindrom-mca-insult.html", v: ["mca", "lsa"], t: ["mca", "lsa"],
    n: { en: "Middle cerebral artery, left (dominant)", az: "Orta beyin arteriyası, sol (dominant)" },
    terr: { en: "Most of the lateral surface: motor and sensory cortex for face and arm, Broca's and Wernicke's areas, the insula, the optic radiation; its deep lenticulostriate branches feed the basal ganglia and internal capsule.", az: "Lateral səthin böyük hissəsi: üz və qol üçün hərəki və hissi qabıq, Broka və Vernike sahələri, insula, görmə şüalanması; dərin lentikulostriar şaxələri bazal qanqliyaları və daxili kapsulu qidalandırır." },
    tell: { en: "Right face and arm weaker than leg, aphasia, eyes looking to the left.", az: "Sağ üz və qol ayaqdan zəifdir, afaziya, gözlər sola baxır." },
    d: {
      en: ["Weakness and sensory loss on the right: face and arm worse than leg.", "Aphasia: Broca's (upper division), Wernicke's (lower division) or global (whole artery).", "Right homonymous hemianopia (optic radiation).", "Eyes deviate towards the lesion: the patient looks to the left, away from the weak side."],
      az: ["Sağ tərəfdə zəiflik və hiss itkisi: üz və qol ayaqdan pisdir.", "Afaziya: Broka (yuxarı şaxə), Vernike (aşağı şaxə) və ya qlobal (bütün arteriya).", "Sağ homonim hemianopiya (görmə şüalanması).", "Gözlər zədəyə tərəf dönür: pasiyent zəif tərəfdən uzağa, sola baxır."]
    },
    cs: { en: "A 70-year-old with atrial fibrillation suddenly cannot speak or understand. His right face and arm are paralysed, his right leg is only mildly weak, and his eyes are turned to the left.", az: "Qulaqcıq fibrilyasiyası olan 70 yaşlı kişi qəfildən danışa və başa düşə bilmir. Sağ üzü və qolu iflicdir, sağ ayağı yüngül zəifdir, gözləri sola dönüb." }
  },
  {
    id: "mca-r", side: "R", grp: "ant", link: "../sindrom-mca-insult.html", v: ["mca", "lsa"], t: ["mca", "lsa"],
    n: { en: "Middle cerebral artery, right (non-dominant)", az: "Orta beyin arteriyası, sağ (qeyri-dominant)" },
    terr: { en: "The same territory on the right: here it holds attention and spatial awareness instead of language.", az: "Sağ tərəfdə eyni sahə: burada dil yerinə diqqət və məkan qavrayışı yerləşir." },
    tell: { en: "Left-sided weakness with neglect of the left side and denial of the problem.", az: "Sol tərəfli zəiflik, sol tərəfə laqeydlik və problemin inkarı." },
    d: {
      en: ["Weakness and sensory loss on the left: face and arm worse than leg.", "Left hemispatial neglect: ignores the left side of space and of the body; eats from the right half of the plate.", "Anosognosia: denies being weak. Dressing and constructional apraxia.", "Left homonymous hemianopia; eyes deviate to the right."],
      az: ["Sol tərəfdə zəiflik və hiss itkisi: üz və qol ayaqdan pisdir.", "Sol tərəfli məkan laqeydliyi: məkanın və bədənin sol tərəfini görməzdən gəlir; boşqabın yalnız sağ yarısından yeyir.", "Anozoqnoziya: zəifliyini inkar edir. Geyinmə və konstruktiv apraksiya.", "Sol homonim hemianopiya; gözlər sağa dönür."]
    },
    cs: { en: "A 75-year-old's left arm hangs limp, but she insists nothing is wrong. Asked to draw a clock, she puts all the numbers on the right side. She speaks fluently and understands everything.", az: "75 yaşlı qadının sol qolu süst sallanır, amma o, heç nəyin olmadığını israr edir. Saat çəkməsi istəniləndə bütün rəqəmləri sağ tərəfə yazır. Səlis danışır və hər şeyi başa düşür." }
  },
  {
    id: "lsa", side: "L", grp: "deep", link: "../sindrom-lakuna-motor.html", v: ["lsa"], t: ["lsa"],
    n: { en: "Lenticulostriate arteries (lacunar stroke)", az: "Lentikulostriar arteriyalar (lakunar insult)" },
    terr: { en: "Thin deep branches of the MCA to the putamen, globus pallidus, part of the caudate and the internal capsule. Small end arteries with no collaterals.", az: "MCA-nın putamen, solğun kürə, quyruqlu nüvənin bir hissəsi və daxili kapsula gedən nazik dərin şaxələri. Kollateralı olmayan kiçik son arteriyalar." },
    tell: { en: "Face, arm and leg equally weak, with no aphasia, neglect, visual or sensory loss.", az: "Üz, qol və ayaq eyni dərəcədə zəifdir; afaziya, laqeydlik, görmə və ya hiss itkisi yoxdur." },
    d: {
      en: ["Pure motor hemiparesis of the opposite side: face, arm and leg equally, because all the motor fibres are packed together in the posterior limb of the internal capsule.", "No cortical signs: language, attention, vision and sensation are normal.", "Cause: long-standing hypertension or diabetes thickening the small vessel walls (lipohyalinosis)."],
      az: ["Əks tərəfdə təmiz motor hemiparez: üz, qol və ayaq eyni dərəcədə, çünki bütün hərəki liflər daxili kapsulun arxa ayağında sıx yığılıb.", "Qabıq əlamətləri yoxdur: dil, diqqət, görmə və hiss normaldır.", "Səbəb: kiçik damar divarlarını qalınlaşdıran uzunmüddətli hipertoniya və ya diabet (lipohialinoz)."]
    },
    cs: { en: "A 64-year-old with untreated high blood pressure wakes with his whole right side weak: face, arm and leg equally. Speech content, vision and sensation are completely normal.", az: "Müalicə olunmamış yüksək təzyiqi olan 64 yaşlı kişi bütün sağ tərəfi zəif oyanır: üz, qol və ayaq eyni dərəcədə. Nitqin məzmunu, görmə və hiss tamamilə normaldır." }
  },
  {
    id: "ach", side: "L", grp: "deep", v: ["ach"], t: ["ach"],
    n: { en: "Anterior choroidal artery", az: "Ön damar kələfi arteriyası" },
    terr: { en: "A branch of the ICA to the posterior limb of the internal capsule, the optic tract and lateral geniculate body, the hippocampus and the choroid plexus.", az: "ICA-nın daxili kapsulun arxa ayağına, görmə traktına və lateral dizvari cismə, hipokampa və damar kələfinə gedən şaxəsi." },
    tell: { en: "Three hemi- signs: hemiplegia, hemianaesthesia and homonymous hemianopia, with no cortical signs.", az: "Üç hemi- əlaməti: hemipleqiya, hemianesteziya və homonim hemianopiya, qabıq əlamətləri olmadan." },
    d: {
      en: ["Weakness of the opposite face, arm and leg (posterior limb of the internal capsule).", "Sensory loss on the opposite side (thalamocortical fibres in the capsule).", "Opposite homonymous hemianopia (optic tract or lateral geniculate body).", "Language and attention are usually spared, which separates it from a big MCA stroke."],
      az: ["Əks tərəfdə üz, qol və ayaqda zəiflik (daxili kapsulun arxa ayağı).", "Əks tərəfdə hiss itkisi (kapsuldakı talamokortikal liflər).", "Əks homonim hemianopiya (görmə traktı və ya lateral dizvari cisim).", "Dil və diqqət adətən qorunur, bu onu böyük MCA insultundan ayırır."]
    },
    cs: { en: "A 58-year-old has sudden weakness and numbness of the whole right side and cannot see anything to his right in either eye. He speaks and understands normally and has no neglect.", az: "58 yaşlı kişidə bütün sağ tərəfdə qəfil zəiflik və keyləşmə var və hər iki gözlə sağ tərəfdə heç nə görmür. Normal danışır və başa düşür, laqeydlik yoxdur." }
  },
  {
    id: "pca", side: "L", grp: "post", v: ["pca1", "pca2"], t: ["pca"],
    n: { en: "Posterior cerebral artery (PCA)", az: "Arxa beyin arteriyası (PCA)" },
    terr: { en: "The occipital lobe (visual cortex), the inferior temporal lobe and hippocampus, the splenium of the corpus callosum, and through small branches the thalamus and midbrain.", az: "Ənsə payı (görmə qabığı), aşağı gicgah payı və hipokamp, döyənəyin arxa qalınlaşması (splenium), kiçik şaxələr vasitəsilə isə talamus və orta beyin." },
    tell: { en: "Homonymous hemianopia with macular sparing; with a left PCA, alexia without agraphia.", az: "Makula qorunmaqla homonim hemianopiya; sol PCA-da yazma qorunmaqla oxuma qabiliyyətinin itməsi (aleksiya)." },
    d: {
      en: ["Right homonymous hemianopia. Central vision is often kept (macular sparing) because the occipital pole also gets blood from the MCA.", "Left PCA plus the splenium: alexia without agraphia. The patient can write a sentence but cannot read it back.", "Memory loss if the hippocampus is involved (worst when both sides are).", "Little or no weakness, which is why it is easily missed."],
      az: ["Sağ homonim hemianopiya. Mərkəzi görmə çox vaxt qorunur (makulanın qorunması), çünki ənsə qütbü MCA-dan da qan alır.", "Sol PCA və splenium: aqrafiyasız aleksiya. Pasiyent cümlə yaza bilir, amma onu oxuya bilmir.", "Hipokamp zədələnəndə yaddaş itkisi (hər iki tərəfdə olanda ən ağır).", "Zəiflik az və ya heç yoxdur, ona görə asanlıqla gözdən qaçır."]
    },
    cs: { en: "A 68-year-old keeps bumping into things on his right. He writes a note to his wife without trouble but then cannot read what he wrote. His strength is normal.", az: "68 yaşlı kişi sağ tərəfindəki əşyalara dəyib durur. Həyat yoldaşına çətinlik çəkmədən qeyd yazır, amma sonra yazdığını oxuya bilmir. Gücü normaldır." }
  },
  {
    id: "thal", side: "L", grp: "post", link: "../sindrom-talamik-insult.html", v: ["thal", "pca1"], t: ["thal"],
    n: { en: "Thalamic branches of the PCA (thalamic stroke)", az: "PCA-nın talamik şaxələri (talamik insult)" },
    terr: { en: "Thalamoperforating and thalamogeniculate branches from the PCA and the top of the basilar artery feed the thalamus, the relay station for all body sensation.", az: "PCA-dan və bazilyar arteriyanın yuxarı ucundan çıxan talamoperforasiyaedici və talamogenikulyar şaxələr talamusu, bütün bədən hissiyyatının ötürmə stansiyasını qidalandırır." },
    tell: { en: "Numbness of the whole opposite side, all modalities, with no weakness; later burning pain.", az: "Bütün əks tərəfdə, bütün hiss növlərində keyləşmə, zəiflik olmadan; sonra yandırıcı ağrı." },
    d: {
      en: ["Pure sensory stroke: loss of all sensation on the opposite face, arm, trunk and leg (ventral posterior nuclei).", "Weeks later, thalamic pain syndrome (Dejerine-Roussy): severe burning pain in the numb area, triggered by light touch.", "Paramedian branches instead cause drowsiness and memory loss; if both sides are hit, the patient can be unrousable."],
      az: ["Təmiz hissi insult: əks üz, qol, gövdə və ayaqda bütün hisslərin itməsi (ventral arxa nüvələr).", "Həftələr sonra talamik ağrı sindromu (Dejerin-Russi): yüngül toxunuşla yaranan, keyləşmiş sahədə şiddətli yandırıcı ağrı.", "Paramedian şaxələr isə yuxululuq və yaddaş itkisi yaradır; hər iki tərəf zədələnəndə pasiyenti oyatmaq mümkün olmaya bilər."]
    },
    cs: { en: "A 61-year-old suddenly loses all feeling on his right side: face, arm and leg, for touch, pain and position. His strength is normal. Two months later the right side burns when his shirt touches it.", az: "61 yaşlı kişi qəfildən sağ tərəfində bütün hissləri itirir: üz, qol və ayaqda toxunma, ağrı və vəziyyət hissi. Gücü normaldır. İki ay sonra köynəyi toxunanda sağ tərəfi yanır." }
  },
  {
    id: "weber", side: "L", grp: "bs", link: "../sindrom-veber.html", v: ["pca1"], bs: { lv: "mid-sc", hit: ["cp", "n3f"] },
    n: { en: "Midbrain branches of the PCA (Weber syndrome)", az: "PCA-nın orta beyin şaxələri (Veber sindromu)" },
    terr: { en: "Paramedian branches from the PCA and top of the basilar supply the base of the midbrain: the cerebral peduncle and the exiting oculomotor fibres.", az: "PCA-dan və bazilyar arteriyanın yuxarı ucundan çıxan paramedian şaxələr orta beynin əsasını qidalandırır: beyin ayaqcığını və çıxan III sinir liflərini." },
    tell: { en: "Third nerve palsy on one side, hemiplegia on the other.", az: "Bir tərəfdə III sinir iflici, digər tərəfdə hemipleqiya." },
    d: {
      en: ["Left oculomotor palsy: ptosis, eye down and out, dilated pupil (fascicles of III).", "Right hemiplegia including the lower face (corticospinal and corticobulbar fibres in the cerebral peduncle, above their crossing).", "The rule of crossed signs: the cranial nerve names the side and the level."],
      az: ["Sol III sinir iflici: ptoz, göz aşağı və çölə, bəbək geniş (III sinir lifləri).", "Sağ hemipleqiya, üzün aşağı hissəsi daxil olmaqla (beyin ayaqcığında, çarpazlaşmadan yuxarıda kortikospinal və kortikobulbar liflər).", "Çarpaz əlamətlər qaydası: kəllə siniri tərəfi və səviyyəni göstərir."]
    },
    cs: { en: "A 67-year-old's left eyelid droops, the left eye looks down and out with a large pupil, and his right arm, leg and lower face are weak.", az: "67 yaşlı kişinin sol göz qapağı sallanıb, sol göz aşağı və çölə baxır, bəbəyi genişdir, sağ qolu, ayağı və üzünün aşağı hissəsi zəifdir." }
  },
  {
    id: "basilar", side: "B", grp: "bs", link: "../sindrom-ventral-korpu.html", v: ["ba"], bs: { lv: "pons-low", hit: ["cst", "pn"] },
    n: { en: "Basilar artery (locked-in syndrome)", az: "Bazilyar arteriya (qapalı insan sindromu)" },
    terr: { en: "Paramedian and short circumferential branches to both sides of the pons, plus the SCAs, AICAs and the top of the basilar to the midbrain and thalami.", az: "Körpünün hər iki tərəfinə paramedian və qısa dairəvi şaxələr, üstəlik SCA, AICA və bazilyarın yuxarı ucu orta beyinə və talamuslara." },
    tell: { en: "Awake, aware, but can only blink and move the eyes up and down.", az: "Oyaq və huşludur, amma yalnız göz qırpa və gözlərini yuxarı-aşağı hərəkət etdirə bilir." },
    d: {
      en: ["Quadriplegia and paralysis of the face, tongue and throat: cannot speak or swallow (both corticospinal and corticobulbar tracts in the base of the pons).", "Consciousness is intact: the reticular formation in the tegmentum is spared.", "Vertical eye movements and blinking are kept (midbrain is spared); horizontal gaze is lost.", "Often preceded by days of dizziness, double vision and slurred speech. Treat as an emergency: thrombectomy."],
      az: ["Kvadripleqiya, üz, dil və udlağın iflici: danışa və uda bilmir (körpünün əsasında hər iki kortikospinal və kortikobulbar yol).", "Şüur qorunub: təkdəki retikulyar formasiya zədələnməyib.", "Şaquli göz hərəkətləri və qırpma qorunur (orta beyin zədələnməyib); üfüqi baxış itir.", "Çox vaxt bundan əvvəl günlərlə başgicəllənmə, ikigörmə və pəltək nitq olur. Təcili vəziyyətdir: trombektomiya."]
    },
    cs: { en: "After two days of dizziness and double vision, a 58-year-old is found unable to move any limb or speak. She is fully awake and answers questions by blinking and looking up.", az: "İki gün başgicəllənmə və ikigörmədən sonra 58 yaşlı qadın heç bir ətrafını tərpədə və danışa bilmir. Tam oyaqdır və suallara göz qırpmaqla və yuxarı baxmaqla cavab verir." }
  },
  {
    id: "sca", side: "L", grp: "bs", v: ["sca"], bs: { lv: "pons-up", hit: ["scp", "stt"] },
    n: { en: "Superior cerebellar artery (SCA)", az: "Yuxarı beyincik arteriyası (SCA)" },
    terr: { en: "The upper surface of the cerebellum, the superior cerebellar peduncle and the dorsolateral upper pons.", az: "Beyinciyin yuxarı səthi, yuxarı beyincik ayaqcığı və körpünün yuxarı dorsolateral hissəsi." },
    tell: { en: "Ataxia of the same side with loss of pain and temperature on the opposite body.", az: "Eyni tərəfdə ataksiya, bədənin əks tərəfində ağrı və temperatur hissinin itməsi." },
    d: {
      en: ["Left arm and leg ataxia, slurred speech, unsteady gait (cerebellum and superior cerebellar peduncle).", "Pain and temperature lost on the right side of the body (spinothalamic tract).", "Left Horner syndrome (descending sympathetic fibres); nausea and vomiting."],
      az: ["Sol qol və ayaqda ataksiya, pəltək nitq, qeyri-sabit yeriş (beyincik və yuxarı beyincik ayaqcığı).", "Bədənin sağ tərəfində ağrı və temperatur hissinin itməsi (spinotalamik yol).", "Sol Horner sindromu (enən simpatik liflər); ürəkbulanma və qusma."]
    },
    cs: { en: "A 60-year-old vomits and cannot walk straight. His left hand overshoots the target on finger-nose testing, his left pupil is small, and he cannot feel temperature on the right side of his body.", az: "60 yaşlı kişi qusur və düz yeriyə bilmir. Barmaq-burun sınağında sol əli hədəfi keçir, sol bəbəyi kiçikdir, bədəninin sağ tərəfində temperaturu hiss etmir." }
  },
  {
    id: "aica", side: "L", grp: "bs", v: ["aica"], bs: { lv: "pons-low", hit: ["n7", "sp5", "vn", "stt", "mcp"] },
    n: { en: "Anterior inferior cerebellar artery (AICA)", az: "Ön aşağı beyincik arteriyası (AICA)" },
    terr: { en: "The lateral lower pons, the middle cerebellar peduncle and front of the lower cerebellum; usually also the labyrinthine artery to the inner ear.", az: "Körpünün aşağı lateral hissəsi, orta beyincik ayaqcığı və aşağı beyinciyin ön hissəsi; adətən daxili qulağa gedən labirint arteriyası da." },
    tell: { en: "Like Wallenberg, but with facial paralysis and deafness on the same side.", az: "Vallenberq kimi, amma eyni tərəfdə üz iflici və karlıq ilə." },
    d: {
      en: ["Left facial paralysis of the lower motor neuron type (facial nucleus).", "Left deafness and tinnitus (labyrinthine artery to the cochlea), vertigo and nystagmus (vestibular nuclei).", "Left face loses pain and temperature (spinal trigeminal nucleus); right body loses pain and temperature (spinothalamic tract).", "Left limb ataxia (middle cerebellar peduncle) and left Horner syndrome."],
      az: ["Solda aşağı motor neyron tipli üz iflici (üz siniri nüvəsi).", "Solda karlıq və qulaq küyü (ilbizə gedən labirint arteriyası), başgicəllənmə və nistaqm (vestibulyar nüvələr).", "Sol üzdə ağrı və temperatur hissi itir (üçlü sinirin onurğa nüvəsi); sağ bədəndə ağrı və temperatur hissi itir (spinotalamik yol).", "Sol ətraflarda ataksiya (orta beyincik ayaqcığı) və sol Horner sindromu."]
    },
    cs: { en: "A 63-year-old has sudden vertigo and goes deaf in the left ear. The whole left side of his face is paralysed, forehead included. His left face and right body cannot feel a pinprick, and his left hand is clumsy.", az: "63 yaşlı kişidə qəfil başgicəllənmə olur və sol qulağı kar olur. Üzünün bütün sol tərəfi, alın daxil olmaqla, iflicdir. Sol üzündə və sağ bədənində iynə batmasını hiss etmir, sol əli yöndəmsizdir." }
  },
  {
    id: "pica", side: "L", grp: "bs", link: "../sindrom-vallenberq.html", v: ["pica", "va"], bs: { lv: "med-up", hit: ["sp5", "stt", "amb", "icp", "vn"] },
    n: { en: "PICA or vertebral artery (Wallenberg, lateral medulla)", az: "PICA və ya vertebral arteriya (Vallenberq, lateral medulla)" },
    terr: { en: "The lateral medulla and the under-surface of the cerebellum. In practice the vertebral artery is blocked more often than PICA itself.", az: "Uzunsov beynin lateral hissəsi və beyinciyin alt səthi. Praktikada PICA-nın özündən çox vertebral arteriya tıxanır." },
    tell: { en: "Crossed pain loss (same-side face, opposite body), hoarseness and swallowing trouble, Horner, vertigo; no weakness.", az: "Çarpaz ağrı itkisi (eyni tərəfdə üz, əks tərəfdə bədən), səsin xırıltısı və udqunma çətinliyi, Horner, başgicəllənmə; zəiflik yoxdur." },
    d: {
      en: ["Left face loses pain and temperature (spinal trigeminal nucleus); right body loses pain and temperature (spinothalamic tract).", "Hoarseness, difficulty swallowing, reduced gag on the left (nucleus ambiguus: IX, X).", "Vertigo, nystagmus, vomiting (vestibular nuclei); left limb ataxia (inferior cerebellar peduncle).", "Left Horner syndrome; hiccups. No weakness, because the pyramids are medial and spared."],
      az: ["Sol üzdə ağrı və temperatur hissi itir (üçlü sinirin onurğa nüvəsi); sağ bədəndə ağrı və temperatur hissi itir (spinotalamik yol).", "Səsin xırıltısı, udqunma çətinliyi, solda zəif qusma refleksi (ikiqat nüvə: IX, X).", "Başgicəllənmə, nistaqm, qusma (vestibulyar nüvələr); sol ətraflarda ataksiya (aşağı beyincik ayaqcığı).", "Sol Horner sindromu; hıçqırıq. Zəiflik yoxdur, çünki piramidalar medialdadır və zədələnmir."]
    },
    cs: { en: "After a neck manipulation, a 45-year-old has severe vertigo, vomiting and hiccups. Her voice is hoarse, she chokes on water, her left pupil is small, and she cannot feel a pinprick on the left face and right body. Strength is normal.", az: "Boyun manipulyasiyasından sonra 45 yaşlı qadında şiddətli başgicəllənmə, qusma və hıçqırıq var. Səsi xırıltılıdır, su içəndə boğulur, sol bəbəyi kiçikdir, sol üzündə və sağ bədənində iynə batmasını hiss etmir. Gücü normaldır." }
  },
  {
    id: "asa", side: "L", grp: "bs", link: "../sindrom-medial-medulla.html", v: ["asa", "va"], bs: { lv: "med-up", hit: ["pyr", "ml", "n12f"] },
    n: { en: "Anterior spinal / vertebral branches (medial medulla)", az: "Ön onurğa / vertebral şaxələr (medial medulla)" },
    terr: { en: "The medial medulla: pyramid, medial lemniscus and hypoglossal fibres.", az: "Uzunsov beynin medial hissəsi: piramida, medial ilgək və dilaltı sinir lifləri." },
    tell: { en: "Tongue deviates to the lesion side; opposite body is weak and loses vibration sense.", az: "Dil zədə tərəfinə yönəlir; bədənin əks tərəfi zəifdir və vibrasiya hissini itirir." },
    d: {
      en: ["Left tongue weakness: it deviates to the left when protruded (hypoglossal fibres).", "Right arm and leg weakness, face spared (pyramid, above the decussation).", "Right-sided loss of vibration and position sense (medial lemniscus).", "Pain and temperature are spared: the spinothalamic tract is lateral."],
      az: ["Dilin sol tərəfinin zəifliyi: çıxarılanda sola yönəlir (dilaltı sinir lifləri).", "Sağ qol və ayaqda zəiflik, üz qorunur (piramida, çarpazlaşmadan yuxarıda).", "Sağ tərəfdə vibrasiya və vəziyyət hissinin itməsi (medial ilgək).", "Ağrı və temperatur qorunur: spinotalamik yol lateraldadır."]
    },
    cs: { en: "A 69-year-old's tongue points to the left when he sticks it out. His right arm and leg are weak, his face is normal, and he cannot feel a tuning fork on his right foot. Pinprick is normal everywhere.", az: "69 yaşlı kişi dilini çıxaranda dil sola yönəlir. Sağ qolu və ayağı zəifdir, üzü normaldır, sağ ayağında kamertonu hiss etmir. İynə hissi hər yerdə normaldır." }
  },
  {
    id: "ws", side: "B", grp: "ant", v: [], t: ["ws"],
    n: { en: "Watershed (border zone) infarct", az: "Sərhəd zona (watershed) infarktı" },
    terr: { en: "The strips at the far ends of two territories, ACA–MCA and MCA–PCA, last in line for blood. They fail when blood pressure falls, on both sides at once.", az: "İki sahənin uc hissələrindəki zolaqlar, ACA–MCA və MCA–PCA, qanı ən son alan yerlər. Təzyiq düşəndə hər iki tərəfdə eyni vaxtda zədələnir." },
    tell: { en: "After cardiac arrest: weak shoulders and hips on both sides, hands and feet fine ('man in a barrel').", az: "Ürək dayanmasından sonra: hər iki tərəfdə zəif çiyinlər və omba, əllər və ayaq pəncələri normal (“çəlləkdəki adam”)." },
    d: {
      en: ["Weakness of both upper arms and shoulders (and often hips), with the hands and feet working: the ACA–MCA border lies over the motor cortex for the proximal limbs.", "Transcortical aphasias: speech or comprehension lost but repetition kept, because the perisylvian language areas in the centre of the MCA territory survive.", "MCA–PCA border: trouble with complex vision, such as seeing only one object at a time."],
      az: ["Hər iki qolun yuxarı hissəsində və çiyinlərdə (çox vaxt ombada da) zəiflik, əllər və ayaq pəncələri işləyir: ACA–MCA sərhədi ətrafların proksimal hissəsinin hərəki qabığı üzərindədir.", "Transkortikal afaziyalar: nitq və ya anlama itir, amma təkrar qorunur, çünki MCA sahəsinin mərkəzindəki perisilvi dil sahələri sağ qalır.", "MCA–PCA sərhədi: mürəkkəb görmədə çətinlik, məsələn, eyni vaxtda yalnız bir əşyanı görmək."]
    },
    cs: { en: "After a cardiac arrest with a long period of low blood pressure, a 59-year-old cannot lift either arm at the shoulder, yet he can wiggle his fingers and toes normally.", az: "Uzun müddət aşağı təzyiqlə keçən ürək dayanmasından sonra 59 yaşlı kişi heç bir qolunu çiyindən qaldıra bilmir, amma barmaqlarını normal tərpədir." }
  }
];
