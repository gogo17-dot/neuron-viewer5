/* Text for the head CT reading room. Images and outlines are in img.js. */
window.AXON_CT = {
  types: {
    normal: { en: "Normal", az: "Normal" },
    edh: { en: "Epidural haematoma", az: "Epidural hematoma" },
    sdh: { en: "Subdural haematoma", az: "Subdural hematoma" },
    sah: { en: "Subarachnoid haemorrhage", az: "Subaraxnoidal qansızma" },
    iph: { en: "Intraparenchymal haemorrhage", az: "Parenximatoz (beyindaxili) qansızma" },
    ivh: { en: "Intraparenchymal haemorrhage with intraventricular extension", az: "Mədəciyə keçmiş parenximatoz qansızma" }
  },
  windows: {
    brain: { W: 80, L: 40, en: "Brain", az: "Beyin", d: { en: "Brain window (W 80, L 40): the default. Fresh blood is bright, grey matter slightly brighter than white matter, CSF dark.", az: "Beyin pəncərəsi (W 80, L 40): əsas pəncərə. Təzə qan parlaq, boz maddə ağ maddədən bir az açıq, BOS tünd görünür." } },
    sub: { W: 200, L: 80, en: "Subdural", az: "Subdural", d: { en: "Subdural window (W 200, L 80): wider, so a thin bright rim of blood next to the white skull stops blending into the bone.", az: "Subdural pəncərə (W 200, L 80): daha geniş, ona görə ağ kəllənin yanındakı nazik parlaq qan zolağı sümüyə qarışmır." } },
    bone: { W: 2000, L: 600, en: "Bone", az: "Sümük", d: { en: "Bone window (W 2000, L 600): the brain turns flat grey and the skull shows its inner structure. Used to look for fractures. Real fracture searches use the sharper bone-kernel series; this one is the soft series, so fine fracture lines are hard to see.", az: "Sümük pəncərəsi (W 2000, L 600): beyin bir tonlu boz olur, kəllənin daxili quruluşu görünür. Sınıqları axtarmaq üçün istifadə olunur. Real sınıq axtarışı daha kəskin sümük seriyasında aparılır; bu yumşaq seriyadır, ona görə incə sınıq xətləri çətin görünür." } }
  },
  /* Blood, Cisterns, Brain, Ventricles, Bone */
  check: [
    { k: "blood", en: "Blood", az: "Qan" },
    { k: "cis", en: "Cisterns", az: "Sisternalar" },
    { k: "brain", en: "Brain", az: "Beyin" },
    { k: "vent", en: "Ventricles", az: "Mədəciklər" },
    { k: "bone", en: "Bone", az: "Sümük" }
  ],
  cases: {
    99: {
      t: { en: "Case 1: normal head CT", az: "Hal 1: normal baş KT-si" },
      sum: { en: "Use this one first. Scroll from the skull base to the vertex and learn what normal looks like, so the bleeds in the other cases stand out.", az: "Əvvəlcə bunu aç. Kəllə əsasından təpəyə qədər vərəqlə və normalın necə göründüyünü öyrən ki, digər hallarda qansızma dərhal gözə çarpsın." },
      blood: { en: "No bright collections anywhere. The only bright things inside the skull are calcified pineal gland and choroid plexus, which are normal.", az: "Heç yerdə parlaq toplantı yoxdur. Kəllə içində parlaq görünənlər yalnız kalsifikasiya olunmuş epifiz və damar kələfidir, bu normaldır." },
      cis: { en: "Basal cisterns around the midbrain are dark and open: no blood, no squeezing.", az: "Orta beyin ətrafındakı bazal sisternalar tünd və açıqdır: qan da yoxdur, sıxılma da." },
      brain: { en: "Grey matter is slightly brighter than white matter everywhere. The sulci are visible right up to the vertex.", az: "Boz maddə hər yerdə ağ maddədən bir az açıqdır. Şırımlar təpəyə qədər görünür." },
      vent: { en: "Lateral ventricles are symmetric and sit in the midline.", az: "Yan mədəciklər simmetrikdir və orta xətdə yerləşir." },
      bone: { en: "No fracture seen. Air in the sinuses and mastoids is black, as it should be.", az: "Sınıq görünmür. Sinuslar və məməyəbənzər çıxıntıdakı hava olması lazım olduğu kimi qaradır." }
    },
    434: {
      t: { en: "Case 2: right epidural haematoma", az: "Hal 2: sağ epidural hematoma" },
      sum: { en: "A lens-shaped (biconvex) bright collection pressed against the inner skull over the right side of the head, about 19 mm at its thickest.", az: "Başın sağ tərəfində, kəllənin daxili səthinə sıxılmış linza şəkilli (ikiqabarıq) parlaq toplantı. Ən qalın yerində təxminən 19 mm-dir." },
      blood: { en: "Bright, biconvex collection outside the brain on the patient's right (your left). Biconvex because the blood strips the dura off the skull and the dura is firmly stuck at the sutures, so the bleed cannot spread past them.", az: "Pasiyentin sağında (sizin solunuzda) beyindən kənarda parlaq, ikiqabarıq toplantı. İkiqabarıqdır, çünki qan sərt qişanı kəllədən ayırır, sərt qişa isə tikişlərdə kəlləyə möhkəm yapışıb və qan onlardan o tərəfə yayıla bilmir." },
      cis: { en: "Cisterns are still open on these slices.", az: "Bu kəsiklərdə sisternalar hələ açıqdır." },
      brain: { en: "The right hemisphere is pushed inward under the collection. The radiologists who read this scan reported mass effect.", az: "Sağ yarımkürə toplantının altında içəri sıxılıb. Skanı oxuyan radioloqlar kütlə effekti qeyd ediblər." },
      vent: { en: "The right lateral ventricle is slightly compressed.", az: "Sağ yan mədəcik bir az sıxılıb." },
      bone: { en: "Two of the three radiologists also reported a skull fracture. The classic story: a blow to the temple fractures the thin squamous temporal bone and tears the middle meningeal artery. Arterial bleeding grows fast, which is why a patient can talk after the injury and then deteriorate (the lucid interval).", az: "Üç radioloqdan ikisi kəllə sınığı da qeyd edib. Klassik hekayə: gicgaha zərbə nazik gicgah sümüyünü sındırır və orta meningeal arteriyanı cırır. Arterial qanaxma sürətlə böyüyür, ona görə xəstə zədədən sonra danışa bilir, sonra vəziyyəti pisləşir (aydın interval)." }
    },
    379: {
      t: { en: "Case 3: right subdural haematoma", az: "Hal 3: sağ subdural hematoma" },
      sum: { en: "A crescent of blood hugging the whole right hemisphere, up to about 10 mm thick, with the midline pushed to the left.", az: "Bütün sağ yarımkürəni əhatə edən aypara şəkilli qan, qalınlığı təxminən 10 mm-ə qədər, orta xətt isə sola itələnib." },
      blood: { en: "Crescent-shaped collection along the right convexity, from front to back. It crosses the suture lines, because it lies under the dura, but it stops at the midline because the falx blocks it. The source is usually torn bridging veins, which is why it is common in elderly people and people who drink heavily: their brains shrink and stretch those veins.", az: "Sağ qabarıq səth boyunca, öndən arxaya aypara şəkilli toplantı. Sərt qişanın altında olduğu üçün tikiş xətlərini keçir, amma orta xətdə dayanır, çünki oraq onu saxlayır. Mənbəyi adətən cırılmış körpü venalardır. Bu, yaşlılarda və çox içki içənlərdə tez-tez olur: onların beyni kiçilir və bu venaları dartır." },
      cis: { en: "Basal cisterns are narrowed by the mass effect.", az: "Bazal sisternalar kütlə effekti səbəbindən daralıb." },
      brain: { en: "Midline shift to the left: the falx and the septum pellucidum are bowed away from the bleed. All three radiologists reported midline shift.", az: "Orta xəttin sola yerdəyişməsi: oraq və şəffaf arakəsmə qansızmadan uzağa əyilib. Hər üç radioloq orta xəttin yerdəyişməsini qeyd edib." },
      vent: { en: "The right lateral ventricle is squeezed almost shut and the left one looks bigger by comparison.", az: "Sağ yan mədəcik demək olar ki, tam sıxılıb, sol mədəcik isə müqayisədə böyük görünür." },
      bone: { en: "No fracture reported. Try the subdural window: the edge between blood and skull gets much clearer.", az: "Sınıq qeyd olunmayıb. Subdural pəncərəni yoxla: qanla kəllə arasındakı sərhəd daha aydın görünür." }
    },
    378: {
      t: { en: "Case 4: subarachnoid haemorrhage", az: "Hal 4: subaraxnoidal qansızma" },
      sum: { en: "Blood in the spaces where CSF should be: the Sylvian fissures, the cisterns around the midbrain and the interhemispheric fissure.", az: "BOS olmalı olan boşluqlarda qan: Silvi şırımları, orta beyin ətrafındakı sisternalar və yarımkürələrarası yarıq." },
      blood: { en: "The fissures and cisterns that should be dark are grey-white. Look at the Sylvian fissures on both sides and the front of the interhemispheric fissure. Blood follows the shape of the CSF spaces, so it looks like thin lines and a star shape, not a lump.", az: "Tünd olmalı olan şırımlar və sisternalar boz-ağdır. Hər iki tərəfdəki Silvi şırımına və yarımkürələrarası yarığın ön hissəsinə bax. Qan BOS boşluqlarının formasını alır, ona görə topa yox, nazik xətlər və ulduz forması kimi görünür." },
      cis: { en: "This is where SAH hides. Compare the cisterns around the midbrain with the dark ones in case 1.", az: "Subaraxnoidal qansızma məhz burada gizlənir. Orta beyin ətrafındakı sisternaları hal 1-dəki tünd sisternalarla müqayisə et." },
      brain: { en: "Brain itself looks intact. The most common cause of SAH is trauma. Without trauma, think of a ruptured berry aneurysm on the circle of Willis: sudden 'worst headache of my life'.", az: "Beyin toxuması özü salamat görünür. Subaraxnoidal qansızmanın ən çox rast gəlinən səbəbi travmadır. Travma yoxdursa, Villis dairəsində partlamış giləmeyvəvari anevrizmanı düşün: qəfil 'həyatımın ən pis baş ağrısı'." },
      vent: { en: "Watch the ventricles in SAH: blood can block CSF absorption and cause hydrocephalus over the next days.", az: "Subaraxnoidal qansızmada mədəciklərə diqqət et: qan BOS-un sorulmasını bağlaya və sonrakı günlərdə hidrosefaliyaya səbəb ola bilər." },
      bone: { en: "No fracture reported.", az: "Sınıq qeyd olunmayıb." }
    },
    273: {
      t: { en: "Case 5: right frontal intraparenchymal haemorrhage", az: "Hal 5: sağ alın payında parenximatoz qansızma" },
      sum: { en: "A large bright clot inside the right frontal lobe, about 30 mm across, with a dark rim of swelling and the midline pushed to the left.", az: "Sağ alın payının içində təxminən 30 mm-lik böyük parlaq laxta, ətrafında tünd ödem halqası, orta xətt isə sola itələnib." },
      blood: { en: "A bright mass inside the brain tissue itself, not against the skull. A haemorrhage in a lobe like this (a lobar haemorrhage) has different causes from the deep ones: in older people amyloid angiopathy, and at any age a vascular malformation, a tumour or a contusion.", az: "Kəllənin yanında yox, beyin toxumasının içində parlaq kütlə. Belə payda olan qansızmanın (pay qansızması) səbəbləri dərin qansızmalardan fərqlidir: yaşlılarda amiloid angiopatiya, istənilən yaşda damar malformasiyası, şiş və ya əzilmə." },
      cis: { en: "Cisterns are narrowed on the right.", az: "Sisternalar sağda daralıb." },
      brain: { en: "The darker halo around the clot is oedema. All three radiologists reported mass effect and midline shift.", az: "Laxtanın ətrafındakı tünd halqa ödemdir. Hər üç radioloq kütlə effekti və orta xəttin yerdəyişməsini qeyd edib." },
      vent: { en: "The frontal horn of the right lateral ventricle is pushed back and across.", az: "Sağ yan mədəciyin ön buynuzu arxaya və qarşı tərəfə itələnib." },
      bone: { en: "No fracture reported.", az: "Sınıq qeyd olunmayıb." }
    },
    80: {
      t: { en: "Case 6: deep left haemorrhage into the ventricles", az: "Hal 6: sol dərin qansızma, mədəciyə keçib" },
      sum: { en: "A small bleed deep in the left hemisphere next to the lateral ventricle, in the thalamus region, that has broken into the ventricles.", az: "Sol yarımkürənin dərinliyində, yan mədəciyin yanında, talamus nahiyəsində kiçik qansızma. Qan mədəciklərə keçib." },
      blood: { en: "A bright clot beside the body of the left lateral ventricle, and a bright layer in the back (occipital) horn where blood has settled with gravity, because the patient lies on his back. Deep bleeds in the thalamus, putamen, pons or cerebellum are the typical sites of hypertensive haemorrhage.", az: "Sol yan mədəciyin cisminin yanında parlaq laxta və arxa (ənsə) buynuzda parlaq qat: pasiyent arxası üstə uzandığı üçün qan ağırlıq qüvvəsi ilə orada çökür. Talamus, qabıq, körpü və ya beyincikdəki dərin qansızmalar hipertenziv qansızmanın tipik yerləridir." },
      cis: { en: "Cisterns are open.", az: "Sisternalar açıqdır." },
      brain: { en: "Some swelling around the clot. The radiologists reported mass effect.", az: "Laxtanın ətrafında bir az ödem var. Radioloqlar kütlə effekti qeyd ediblər." },
      vent: { en: "Blood in the ventricles is the key finding here: it can clot and block CSF flow, causing acute hydrocephalus. That is why these patients may need a drain.", az: "Burada əsas tapıntı mədəciklərdəki qandır: o laxtalanıb BOS axınını bağlaya və kəskin hidrosefaliyaya səbəb ola bilər. Ona görə belə xəstələrə drenaj lazım ola bilər." },
      bone: { en: "No fracture reported.", az: "Sınıq qeyd olunmayıb." }
    }
  },
  arrowLab: {
    434: [{ en: "Epidural blood", az: "Epidural qan" }],
    379: [{ en: "Subdural blood", az: "Subdural qan" }],
    378: [{ en: "Basal cisterns", az: "Bazal sisternalar" }, { en: "Right Sylvian fissure", az: "Sağ Silvi şırımı" }, { en: "Left Sylvian fissure", az: "Sol Silvi şırımı" }, { en: "Interhemispheric fissure", az: "Yarımkürələrarası yarıq" }],
    273: [{ en: "Clot", az: "Laxta" }],
    80: [{ en: "Clot", az: "Laxta" }, { en: "Blood in occipital horn", az: "Ənsə buynuzunda qan" }]
  },
  /* how each bleed looks, for the quiz feedback */
  tell: {
    normal: { en: "No blood, open cisterns, symmetric ventricles.", az: "Qan yoxdur, sisternalar açıq, mədəciklər simmetrikdir." },
    edh: { en: "Lens-shaped, against the skull, stops at sutures.", az: "Linza şəkilli, kəlləyə sıxılıb, tikişlərdə dayanır." },
    sdh: { en: "Crescent along the skull, crosses sutures, stops at the midline.", az: "Kəllə boyunca aypara, tikişləri keçir, orta xətdə dayanır." },
    sah: { en: "Blood fills fissures and cisterns, lines and a star shape.", az: "Qan şırımları və sisternaları doldurur, xətlər və ulduz forması." },
    iph: { en: "A bright clot inside the brain tissue with dark oedema around it.", az: "Beyin toxumasının içində parlaq laxta, ətrafında tünd ödem." },
    ivh: { en: "A deep clot plus bright blood layering in the ventricles.", az: "Dərin laxta və mədəciklərdə qat-qat çökmüş parlaq qan." }
  }
};
