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
      t: { en: "Normal head CT", az: "Normal baş KT-si" },
      sum: { en: "Open this one first. Scroll from the skull base to the vertex and learn what normal looks like, so the bleeds in the other cases stand out.", az: "Əvvəlcə bunu aç. Kəllə əsasından təpəyə qədər vərəqlə və normalın necə göründüyünü öyrən ki, digər hallarda qansızma dərhal gözə çarpsın." },
      blood: { en: "No bright collections anywhere. The only bright things inside the skull are calcified pineal gland and choroid plexus, which are normal.", az: "Heç yerdə parlaq toplantı yoxdur. Kəllə içində parlaq görünənlər yalnız kalsifikasiya olunmuş epifiz və damar kələfidir, bu normaldır." },
      cis: { en: "Basal cisterns around the midbrain are dark and open: no blood, no squeezing.", az: "Orta beyin ətrafındakı bazal sisternalar tünd və açıqdır: qan da yoxdur, sıxılma da." },
      brain: { en: "Grey matter is slightly brighter than white matter everywhere. The sulci are visible right up to the vertex.", az: "Boz maddə hər yerdə ağ maddədən bir az açıqdır. Şırımlar təpəyə qədər görünür." },
      vent: { en: "Lateral ventricles are symmetric and sit in the midline.", az: "Yan mədəciklər simmetrikdir və orta xətdə yerləşir." },
      bone: { en: "No fracture seen. Air in the sinuses and mastoids is black, as it should be.", az: "Sınıq görünmür. Sinuslar və məməyəbənzər çıxıntıdakı hava olması lazım olduğu kimi qaradır." }
    },
    434: {
      t: { en: "Right epidural haematoma", az: "Sağ epidural hematoma" },
      sum: { en: "A lens-shaped (biconvex) bright collection pressed against the inner skull over the right side of the head, about 19 mm at its thickest.", az: "Başın sağ tərəfində, kəllənin daxili səthinə sıxılmış linza şəkilli (ikiqabarıq) parlaq toplantı. Ən qalın yerində təxminən 19 mm-dir." },
      blood: { en: "Bright, biconvex collection outside the brain on the patient's right (your left). Biconvex because the blood strips the dura off the skull and the dura is firmly stuck at the sutures, so the bleed cannot spread past them.", az: "Pasiyentin sağında (sizin solunuzda) beyindən kənarda parlaq, ikiqabarıq toplantı. İkiqabarıqdır, çünki qan sərt qişanı kəllədən ayırır, sərt qişa isə tikişlərdə kəlləyə möhkəm yapışıb və qan onlardan o tərəfə yayıla bilmir." },
      cis: { en: "Cisterns are still open on these slices.", az: "Bu kəsiklərdə sisternalar hələ açıqdır." },
      brain: { en: "The right hemisphere is pushed inward under the collection. The radiologists who read this scan reported mass effect.", az: "Sağ yarımkürə toplantının altında içəri sıxılıb. Skanı oxuyan radioloqlar kütlə effekti qeyd ediblər." },
      vent: { en: "The right lateral ventricle is slightly compressed.", az: "Sağ yan mədəcik bir az sıxılıb." },
      bone: { en: "Two of the three radiologists also reported a skull fracture. The classic story: a blow to the temple fractures the thin squamous temporal bone and tears the middle meningeal artery. Arterial bleeding grows fast, which is why a patient can talk after the injury and then deteriorate (the lucid interval).", az: "Üç radioloqdan ikisi kəllə sınığı da qeyd edib. Klassik hekayə: gicgaha zərbə nazik gicgah sümüyünü sındırır və orta meningeal arteriyanı cırır. Arterial qanaxma sürətlə böyüyür, ona görə xəstə zədədən sonra danışa bilir, sonra vəziyyəti pisləşir (aydın interval)." }
    },
    379: {
      t: { en: "Right subdural haematoma", az: "Sağ subdural hematoma" },
      sum: { en: "A crescent of blood hugging the whole right hemisphere, up to about 10 mm thick, with the midline pushed to the left.", az: "Bütün sağ yarımkürəni əhatə edən aypara şəkilli qan, qalınlığı təxminən 10 mm-ə qədər, orta xətt isə sola itələnib." },
      blood: { en: "Crescent-shaped collection along the right convexity, from front to back. It crosses the suture lines, because it lies under the dura, but it stops at the midline because the falx blocks it. The source is usually torn bridging veins, which is why it is common in elderly people and people who drink heavily: their brains shrink and stretch those veins.", az: "Sağ qabarıq səth boyunca, öndən arxaya aypara şəkilli toplantı. Sərt qişanın altında olduğu üçün tikiş xətlərini keçir, amma orta xətdə dayanır, çünki oraq onu saxlayır. Mənbəyi adətən cırılmış körpü venalardır. Bu, yaşlılarda və çox içki içənlərdə tez-tez olur: onların beyni kiçilir və bu venaları dartır." },
      cis: { en: "Basal cisterns are narrowed by the mass effect.", az: "Bazal sisternalar kütlə effekti səbəbindən daralıb." },
      brain: { en: "Midline shift to the left: the falx and the septum pellucidum are bowed away from the bleed. All three radiologists reported midline shift.", az: "Orta xəttin sola yerdəyişməsi: oraq və şəffaf arakəsmə qansızmadan uzağa əyilib. Hər üç radioloq orta xəttin yerdəyişməsini qeyd edib." },
      vent: { en: "The right lateral ventricle is squeezed almost shut and the left one looks bigger by comparison.", az: "Sağ yan mədəcik demək olar ki, tam sıxılıb, sol mədəcik isə müqayisədə böyük görünür." },
      bone: { en: "No fracture reported. Try the subdural window: the edge between blood and skull gets much clearer.", az: "Sınıq qeyd olunmayıb. Subdural pəncərəni yoxla: qanla kəllə arasındakı sərhəd daha aydın görünür." }
    },
    378: {
      t: { en: "Subarachnoid haemorrhage", az: "Subaraxnoidal qansızma" },
      sum: { en: "Blood in the spaces where CSF should be: the Sylvian fissures, the cisterns around the midbrain and the interhemispheric fissure.", az: "BOS olmalı olan boşluqlarda qan: Silvi şırımları, orta beyin ətrafındakı sisternalar və yarımkürələrarası yarıq." },
      blood: { en: "The fissures and cisterns that should be dark are grey-white. Look at the Sylvian fissures on both sides and the front of the interhemispheric fissure. Blood follows the shape of the CSF spaces, so it looks like thin lines and a star shape, not a lump.", az: "Tünd olmalı olan şırımlar və sisternalar boz-ağdır. Hər iki tərəfdəki Silvi şırımına və yarımkürələrarası yarığın ön hissəsinə bax. Qan BOS boşluqlarının formasını alır, ona görə topa yox, nazik xətlər və ulduz forması kimi görünür." },
      cis: { en: "This is where SAH hides. Compare the cisterns around the midbrain with the dark ones in case 1.", az: "Subaraxnoidal qansızma məhz burada gizlənir. Orta beyin ətrafındakı sisternaları hal 1-dəki tünd sisternalarla müqayisə et." },
      brain: { en: "Brain itself looks intact. The most common cause of SAH is trauma. Without trauma, think of a ruptured berry aneurysm on the circle of Willis: sudden 'worst headache of my life'.", az: "Beyin toxuması özü salamat görünür. Subaraxnoidal qansızmanın ən çox rast gəlinən səbəbi travmadır. Travma yoxdursa, Villis dairəsində partlamış giləmeyvəvari anevrizmanı düşün: qəfil 'həyatımın ən pis baş ağrısı'." },
      vent: { en: "Watch the ventricles in SAH: blood can block CSF absorption and cause hydrocephalus over the next days.", az: "Subaraxnoidal qansızmada mədəciklərə diqqət et: qan BOS-un sorulmasını bağlaya və sonrakı günlərdə hidrosefaliyaya səbəb ola bilər." },
      bone: { en: "No fracture reported.", az: "Sınıq qeyd olunmayıb." }
    },
    273: {
      t: { en: "Right frontal intraparenchymal haemorrhage", az: "Sağ alın payında parenximatoz qansızma" },
      sum: { en: "A large bright clot inside the right frontal lobe, about 30 mm across, with a dark rim of swelling and the midline pushed to the left.", az: "Sağ alın payının içində təxminən 30 mm-lik böyük parlaq laxta, ətrafında tünd ödem halqası, orta xətt isə sola itələnib." },
      blood: { en: "A bright mass inside the brain tissue itself, not against the skull. A haemorrhage in a lobe like this (a lobar haemorrhage) has different causes from the deep ones: in older people amyloid angiopathy, and at any age a vascular malformation, a tumour or a contusion.", az: "Kəllənin yanında yox, beyin toxumasının içində parlaq kütlə. Belə payda olan qansızmanın (pay qansızması) səbəbləri dərin qansızmalardan fərqlidir: yaşlılarda amiloid angiopatiya, istənilən yaşda damar malformasiyası, şiş və ya əzilmə." },
      cis: { en: "Cisterns are narrowed on the right.", az: "Sisternalar sağda daralıb." },
      brain: { en: "The darker halo around the clot is oedema. All three radiologists reported mass effect and midline shift.", az: "Laxtanın ətrafındakı tünd halqa ödemdir. Hər üç radioloq kütlə effekti və orta xəttin yerdəyişməsini qeyd edib." },
      vent: { en: "The frontal horn of the right lateral ventricle is pushed back and across.", az: "Sağ yan mədəciyin ön buynuzu arxaya və qarşı tərəfə itələnib." },
      bone: { en: "No fracture reported.", az: "Sınıq qeyd olunmayıb." }
    },
    80: {
      t: { en: "Deep left haemorrhage into the ventricles", az: "Sol dərin qansızma, mədəciyə keçib" },
      sum: { en: "A small bleed deep in the left hemisphere next to the lateral ventricle, in the thalamus region, that has broken into the ventricles.", az: "Sol yarımkürənin dərinliyində, yan mədəciyin yanında, talamus nahiyəsində kiçik qansızma. Qan mədəciklərə keçib." },
      blood: { en: "A bright clot beside the body of the left lateral ventricle, and a bright layer in the back (occipital) horn where blood has settled with gravity, because the patient lies on his back. Deep bleeds in the thalamus, putamen, pons or cerebellum are the typical sites of hypertensive haemorrhage.", az: "Sol yan mədəciyin cisminin yanında parlaq laxta və arxa (ənsə) buynuzda parlaq qat: pasiyent arxası üstə uzandığı üçün qan ağırlıq qüvvəsi ilə orada çökür. Talamus, qabıq, körpü və ya beyincikdəki dərin qansızmalar hipertenziv qansızmanın tipik yerləridir." },
      cis: { en: "Cisterns are open.", az: "Sisternalar açıqdır." },
      brain: { en: "Some swelling around the clot. The radiologists reported mass effect.", az: "Laxtanın ətrafında bir az ödem var. Radioloqlar kütlə effekti qeyd ediblər." },
      vent: { en: "Blood in the ventricles is the key finding here: it can clot and block CSF flow, causing acute hydrocephalus. That is why these patients may need a drain.", az: "Burada əsas tapıntı mədəciklərdəki qandır: o laxtalanıb BOS axınını bağlaya və kəskin hidrosefaliyaya səbəb ola bilər. Ona görə belə xəstələrə drenaj lazım ola bilər." },
      bone: { en: "No fracture reported.", az: "Sınıq qeyd olunmayıb." }
    },
    4: {
      t: { en: "Large left epidural haematoma", az: "Böyük sol epidural hematoma" },
      sum: { en: "A big lens-shaped collection over the left front and side of the head, about 26 mm at its thickest. The same shape as the right-sided epidural, on the other side, and much larger.", az: "Başın sol ön və yan tərəfində böyük linza şəkilli toplantı, ən qalın yerində təxminən 26 mm. Sağ tərəfli epidural ilə eyni formadır, amma qarşı tərəfdə və daha böyükdür." },
      blood: { en: "Bright biconvex collection against the inner skull on the patient's left (your right). Its inner edge bulges into the brain and its ends stop sharply, where the dura is fixed at the sutures.", az: "Pasiyentin solunda (sizin sağınızda) kəllənin daxili səthinə sıxılmış parlaq ikiqabarıq toplantı. Daxili kənarı beyinə doğru qabarır, ucları isə sərt qişanın tikişlərə bərkidiyi yerdə kəskin bitir." },
      cis: { en: "Look at the cisterns lower down: a clot this size can push the temporal lobe toward the brainstem.", az: "Aşağıdakı sisternalara bax: bu ölçüdə laxta gicgah payını beyin gövdəsinə doğru itələyə bilər." },
      brain: { en: "The left frontal lobe is pressed flat and the midline is pushed to the right. All three radiologists reported mass effect and midline shift.", az: "Sol alın payı yastılaşıb, orta xətt sağa itələnib. Hər üç radioloq kütlə effekti və orta xəttin yerdəyişməsini qeyd edib." },
      vent: { en: "The left lateral ventricle is squeezed.", az: "Sol yan mədəcik sıxılıb." },
      bone: { en: "All three radiologists reported a skull fracture. A large epidural with a fracture and midline shift is a neurosurgical emergency: the clot is removed through an opening in the skull.", az: "Hər üç radioloq kəllə sınığı qeyd edib. Sınıq və orta xəttin yerdəyişməsi ilə böyük epidural neyrocərrahi təcili haldır: laxta kəllədə açılan dəlikdən çıxarılır." }
    },
    274: {
      t: { en: "Large right subdural haematoma, not fresh", az: "Böyük sağ subdural hematoma, təzə deyil" },
      sum: { en: "A huge crescent over the whole right hemisphere that is about as grey as the brain, not bright. The midline is pushed far to the left.", az: "Bütün sağ yarımkürənin üzərində nəhəng aypara. Parlaq deyil, təxminən beyin qədər bozdur. Orta xətt sola xeyli itələnib." },
      blood: { en: "Crescent-shaped collection from front to back on the right. It is grey, not bright, because blood loses density with time: bright when fresh, about the same as brain after one to three weeks, dark like fluid after that. All three radiologists reported a subdural; one called it chronic. Switch to the subdural window to see its edge.", az: "Sağda öndən arxaya aypara şəkilli toplantı. Parlaq yox, bozdur, çünki qan zamanla sıxlığını itirir: təzə olanda parlaq, bir-üç həftədən sonra təxminən beyin qədər, daha sonra maye kimi tünd olur. Hər üç radioloq subdural qeyd edib, biri onu xroniki adlandırıb. Kənarını görmək üçün subdural pəncərəyə keç." },
      cis: { en: "The cisterns around the midbrain are squeezed on the right.", az: "Orta beyin ətrafındakı sisternalar sağda sıxılıb." },
      brain: { en: "Severe midline shift to the left: the septum between the lateral ventricles is pushed well past the middle. All three radiologists reported mass effect and midline shift. This is how subfalcine herniation starts.", az: "Orta xəttin sola güclü yerdəyişməsi: yan mədəciklər arasındakı arakəsmə ortadan xeyli o tərəfə itələnib. Hər üç radioloq kütlə effekti və orta xəttin yerdəyişməsini qeyd edib. Oraqaltı yırtıq belə başlayır." },
      vent: { en: "The right lateral ventricle is almost gone and the left one is enlarged, because the shift blocks its outflow.", az: "Sağ yan mədəcik demək olar ki, yox olub, sol isə böyüyüb, çünki yerdəyişmə onun axınını bağlayır." },
      bone: { en: "No fracture reported. Older subdurals often follow a minor fall in elderly people, sometimes one nobody remembers.", az: "Sınıq qeyd olunmayıb. Köhnə subdurallar çox vaxt yaşlılarda kiçik yıxılmadan sonra olur, bəzən heç kimin xatırlamadığı yıxılmadan." }
    },
    155: {
      t: { en: "Left subdural haematoma you can easily miss", az: "Asanlıqla gözdən qaçan sol subdural hematoma" },
      sum: { en: "A subdural on the left that is almost the same grey as the brain. Find it from what it does to the brain, not from its brightness.", az: "Solda demək olar ki, beyinlə eyni bozluqda olan subdural. Onu parlaqlığından yox, beyinə etdiyi təsirdən tap." },
      blood: { en: "A thin grey crescent between the skull and the left hemisphere, about as dense as brain. Two of the three radiologists called it chronic. In the brain window it blends in; the subdural window helps.", az: "Kəllə ilə sol yarımkürə arasında nazik boz aypara, sıxlığı təxminən beyin qədərdir. Üç radioloqdan ikisi onu xroniki adlandırıb. Beyin pəncərəsində qarışır, subdural pəncərə kömək edir." },
      cis: { en: "Cisterns are open.", az: "Sisternalar açıqdır." },
      brain: { en: "The clue: on the left the sulci disappear near the skull while on the right they are easy to see. The midline is pushed to the right. All three radiologists reported mass effect and midline shift.", az: "İpucu: solda kəllənin yanında şırımlar itir, sağda isə aydın görünür. Orta xətt sağa itələnib. Hər üç radioloq kütlə effekti və orta xəttin yerdəyişməsini qeyd edib." },
      vent: { en: "The left lateral ventricle is smaller and pushed across; the right one looks bigger.", az: "Sol yan mədəcik kiçikdir və qarşı tərəfə itələnib, sağ isə böyük görünür." },
      bone: { en: "No fracture reported. Rule of thumb: when one hemisphere has no sulci and the ventricles are not symmetric, look hard at the edge of the brain for a grey subdural.", az: "Sınıq qeyd olunmayıb. Qayda: bir yarımkürədə şırım yoxdursa və mədəciklər simmetrik deyilsə, beynin kənarında boz subduralı diqqətlə axtar." }
    },
    406: {
      t: { en: "Subarachnoid haemorrhage around the circle of Willis", az: "Villis dairəsi ətrafında subaraxnoidal qansızma" },
      sum: { en: "Blood fills the suprasellar cistern in a star shape and runs out into the Sylvian fissures: the classic pattern of a ruptured aneurysm at the base of the brain.", az: "Qan suprasellar sisternanı ulduz şəklində doldurur və Silvi şırımlarına yayılır: beyin əsasında partlamış anevrizmanın klassik mənzərəsi." },
      blood: { en: "The suprasellar cistern, normally a dark star in front of the midbrain, is bright. Blood spreads from it along the Sylvian fissures. The circle of Willis lies in exactly this space, which is why blood centred here points to an aneurysm.", az: "Normalda orta beynin önündə tünd ulduz olan suprasellar sisterna parlaqdır. Qan oradan Silvi şırımları boyunca yayılır. Villis dairəsi məhz bu boşluqda yerləşir, ona görə burada mərkəzləşən qan anevrizmaya işarə edir." },
      cis: { en: "Compare with the dark star in the normal scan. All three radiologists reported subarachnoid blood on both sides.", az: "Normal skandakı tünd ulduzla müqayisə et. Hər üç radioloq hər iki tərəfdə subaraxnoidal qan qeyd edib." },
      brain: { en: "Brain tissue itself looks intact. CT cannot prove the cause: the next step is a CT angiogram to find the aneurysm.", az: "Beyin toxuması özü salamat görünür. KT səbəbi sübut edə bilməz: növbəti addım anevrizmanı tapmaq üçün KT angioqrafiyadır." },
      vent: { en: "Check the temporal horns of the lateral ventricles: if they widen, hydrocephalus is starting.", az: "Yan mədəciklərin gicgah buynuzlarına bax: genişlənirlərsə, hidrosefaliya başlayır." },
      bone: { en: "No fracture reported.", az: "Sınıq qeyd olunmayıb." }
    },
    236: {
      t: { en: "Deep right haemorrhage in the putamen region", az: "Sağ qabıq (putamen) nahiyəsində dərin qansızma" },
      sum: { en: "A rounded clot deep in the right hemisphere, lateral to the internal capsule, where the putamen is. The commonest site of hypertensive haemorrhage.", az: "Sağ yarımkürənin dərinliyində, daxili kapsuldan xaricdə, qabığın (putamenin) yerləşdiyi yerdə yumru laxta. Hipertenziv qansızmanın ən çox rast gəlinən yeri." },
      blood: { en: "A clot with a brighter centre and a less bright rim, deep in the right hemisphere at the level of the basal ganglia. Mixed density like this can mean the bleed is still active or the blood has begun to clot unevenly.", az: "Bazal qanqlionlar səviyyəsində sağ yarımkürənin dərinliyində mərkəzi daha parlaq, kənarı az parlaq laxta. Belə qarışıq sıxlıq qanaxmanın davam etdiyini və ya qanın qeyri-bərabər laxtalanmağa başladığını göstərə bilər." },
      cis: { en: "Cisterns are open.", az: "Sisternalar açıqdır." },
      brain: { en: "All three radiologists reported mass effect. A bleed here that spreads into the internal capsule causes weakness of the opposite (left) side of the body.", az: "Hər üç radioloq kütlə effekti qeyd edib. Buradakı qansızma daxili kapsula yayılarsa, bədənin qarşı (sol) tərəfində zəiflik yaradır." },
      vent: { en: "The right lateral ventricle is slightly compressed.", az: "Sağ yan mədəcik bir az sıxılıb." },
      bone: { en: "No fracture reported. Compare with the left putamen bleed in the next case: same disease, mirror image, opposite side of the body weak.", az: "Sınıq qeyd olunmayıb. Növbəti haldakı sol putamen qansızması ilə müqayisə et: eyni xəstəlik, güzgü əksi, bədənin qarşı tərəfi zəif." }
    },
    249: {
      t: { en: "Deep left haemorrhage next to the internal capsule", az: "Daxili kapsulun yanında sol dərin qansızma" },
      sum: { en: "An oval bright clot in the left putamen, right up against the posterior limb of the internal capsule, about 23 mm across.", az: "Sol qabıqda (putamendə), daxili kapsulun arxa ayağına lap yaxın oval parlaq laxta, eni təxminən 23 mm." },
      blood: { en: "A sharp, uniformly bright clot deep in the left hemisphere. Uniform brightness means fresh, clotted blood.", az: "Sol yarımkürənin dərinliyində kəskin sərhədli, bərabər parlaq laxta. Bərabər parlaqlıq təzə, laxtalanmış qan deməkdir." },
      cis: { en: "Cisterns are open.", az: "Sisternalar açıqdır." },
      brain: { en: "All three radiologists reported mass effect. The posterior limb of the internal capsule carries the corticospinal tract, so a bleed pressing on it typically causes weakness of the right arm, leg and lower face.", az: "Hər üç radioloq kütlə effekti qeyd edib. Daxili kapsulun arxa ayağından kortikospinal yol keçir, ona görə ona təzyiq edən qansızma adətən sağ qolda, ayaqda və üzün aşağı hissəsində zəiflik yaradır." },
      vent: { en: "The body of the left lateral ventricle is pushed inward by the clot.", az: "Sol yan mədəciyin cismi laxta tərəfindən içəri itələnib." },
      bone: { en: "No fracture reported.", az: "Sınıq qeyd olunmayıb." }
    },
    342: {
      t: { en: "Posterior fossa haemorrhage with blood in the ventricles", az: "Arxa kəllə çuxurunda qansızma, mədəciklərdə qan" },
      sum: { en: "A large clot low at the back of the head, in the cerebellum region, with blood spreading up along the tentorium and into the ventricles.", az: "Başın arxasında aşağıda, beyincik nahiyəsində böyük laxta. Qan çadır boyunca yuxarı və mədəciklərə yayılır." },
      blood: { en: "Bright blood in the posterior fossa behind the brainstem on the lowest slices, then along the tentorium higher up. All three radiologists reported bleeding inside the brain and in the ventricles; two also reported subarachnoid blood.", az: "Ən aşağı kəsiklərdə beyin gövdəsinin arxasında, arxa kəllə çuxurunda parlaq qan, yuxarıda isə çadır boyunca. Hər üç radioloq beyindaxili və mədəcikdaxili qansızma qeyd edib, ikisi subaraxnoidal qan da qeyd edib." },
      cis: { en: "The posterior fossa is a small, tight space: a clot here presses on the brainstem directly.", az: "Arxa kəllə çuxuru kiçik və dar boşluqdur: buradakı laxta birbaşa beyin gövdəsinə təzyiq edir." },
      brain: { en: "All three radiologists reported mass effect. Cerebellar bleeds can cause sudden vertigo, vomiting and inability to stand, and can quickly reduce consciousness.", az: "Hər üç radioloq kütlə effekti qeyd edib. Beyincik qansızmaları qəfil başgicəllənmə, qusma və ayaq üstə dura bilməmə yarada və şüuru tez zəiflədə bilər." },
      vent: { en: "Blood in the ventricles, and a clot that can block the fourth ventricle, means a high risk of acute hydrocephalus. Large cerebellar bleeds are often operated on for this reason.", az: "Mədəciklərdə qan və dördüncü mədəciyi bağlaya bilən laxta kəskin hidrosefaliya riskinin yüksək olması deməkdir. Ona görə böyük beyincik qansızmaları çox vaxt əməliyyat olunur." },
      bone: { en: "No fracture reported. The bright streaks across the posterior fossa on low slices are bone artefact, not blood.", az: "Sınıq qeyd olunmayıb. Aşağı kəsiklərdə arxa kəllə çuxurundakı parlaq zolaqlar qan yox, sümük artefaktıdır." }
    },
    469: {
      t: { en: "Right frontal haemorrhage bursting into the ventricles", az: "Sağ alın qansızması, mədəciklərə keçib" },
      sum: { en: "A large clot in the right frontal lobe next to the frontal horn, with blood that has reached the ventricles and settled in the occipital horns.", az: "Sağ alın payında, ön buynuzun yanında böyük laxta. Qan mədəciklərə çatıb və ənsə buynuzlarında çöküb." },
      blood: { en: "Bright clot in the right frontal lobe running down to the frontal horn, plus bright layers in both occipital horns. All three radiologists reported bleeding inside the brain, in the ventricles and in the subarachnoid space.", az: "Sağ alın payında ön buynuza qədər uzanan parlaq laxta və hər iki ənsə buynuzunda parlaq qatlar. Hər üç radioloq beyindaxili, mədəcikdaxili və subaraxnoidal qansızma qeyd edib." },
      cis: { en: "Look for thin bright lines in the sulci: the subarachnoid blood.", az: "Şırımlarda nazik parlaq xətlərə bax: subaraxnoidal qan budur." },
      brain: { en: "All three radiologists reported mass effect and midline shift to the left.", az: "Hər üç radioloq kütlə effekti və orta xəttin sola yerdəyişməsini qeyd edib." },
      vent: { en: "Blood settles in the occipital horns because the patient lies on their back. Compare both occipital horns with the normal scan: there they are dark.", az: "Pasiyent arxası üstə uzandığı üçün qan ənsə buynuzlarında çökür. Hər iki ənsə buynuzunu normal skanla müqayisə et: orada onlar tünddür." },
      bone: { en: "No fracture reported.", az: "Sınıq qeyd olunmayıb." }
    }
  },
  arrowLab: {
    434: [{ en: "Epidural blood", az: "Epidural qan" }],
    379: [{ en: "Subdural blood", az: "Subdural qan" }],
    378: [{ en: "Basal cisterns", az: "Bazal sisternalar" }, { en: "Right Sylvian fissure", az: "Sağ Silvi şırımı" }, { en: "Left Sylvian fissure", az: "Sol Silvi şırımı" }, { en: "Interhemispheric fissure", az: "Yarımkürələrarası yarıq" }],
    273: [{ en: "Clot", az: "Laxta" }],
    80: [{ en: "Clot", az: "Laxta" }, { en: "Blood in occipital horn", az: "Ənsə buynuzunda qan" }],
    4: [{ en: "Epidural blood", az: "Epidural qan" }],
    274: [{ en: "Grey subdural blood", az: "Boz subdural qan" }],
    155: [{ en: "Grey subdural", az: "Boz subdural" }],
    406: [{ en: "Suprasellar cistern", az: "Suprasellar sisterna" }, { en: "Right Sylvian fissure", az: "Sağ Silvi şırımı" }],
    236: [{ en: "Clot", az: "Laxta" }],
    249: [{ en: "Clot", az: "Laxta" }],
    342: [{ en: "Posterior fossa clot", az: "Arxa çuxurda laxta" }],
    469: [{ en: "Clot", az: "Laxta" }, { en: "Blood in occipital horn", az: "Ənsə buynuzunda qan" }]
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
