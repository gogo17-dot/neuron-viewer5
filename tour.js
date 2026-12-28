/*
 * AXON guided tour — step-by-step help bubbles for the harder pages.
 * Use: <script src="tour.js?v=1" data-tour="hh" defer></script>
 * The tour opens once on a visitor’s first visit; the “Guide” button replays it.
 * Steps whose element is missing or hidden are skipped automatically.
 */
(function () {
  "use strict";

  var T = {
    hh: [
      { t: ["A neuron you can test", "Sınaya biləcəyin neyron"],
        x: ["This is a working model of one neuron. You give it a small electric push and watch it fire an action potential — the signal neurons use to talk to each other. This short guide shows what each part does.",
            "Bu, bir neyronun işləyən modelidir. Ona kiçik elektrik təkani verirsən və onun fəaliyyət potensialı yaratmasını izləyirsən — neyronların bir-biri ilə danışmaq üçün istifadə etdiyi siqnal. Bu qısa bələdçi hər hissənin nə etdiyini göstərir."] },
      { el: "#hh-plot",
        t: ["The graph", "Qrafik"],
        x: ["Top panel: the voltage across the membrane (V). Bottom panel: the “gates” of the ion channels — m (sodium gate that opens fast), h (sodium gate that closes) and n (potassium gate that opens slowly). Time runs from left to right.",
            "Üst panel: membrandakı gərginlik (V). Alt panel: ion kanallarının “qapıları” — m (sürətlə açılan natrium qapısı), h (bağlanan natrium qapısı) və n (yavaş açılan kalium qapısı). Zaman soldan sağa axır."] },
      { el: ".hh-stage__meta",
        t: ["Live numbers", "Canlı rəqəmlər"],
        x: ["The current values of V, m, h and n, and whether the neuron is resting or firing right now.",
            "V, m, h və n-in hazırkı qiymətləri və neyronun indi sakit olduğu, yoxsa siqnal verdiyi."] },
      { el: "#hh-inject",
        t: ["Give it a push", "Təkan ver"],
        x: ["Press Inject to send one short pulse of current. With the default settings the neuron fires one spike — watch V shoot up and fall back, and the gates move in the bottom panel.",
            "Qısa cərəyan impulsu göndərmək üçün “Ver” düyməsini bas. Standart ayarlarla neyron bir dəfə siqnal verir — V-nin sürətlə qalxıb enməsinə və alt paneldə qapıların hərəkətinə bax."] },
      { el: "#hh-amp", up: 1,
        t: ["How strong, how long", "Nə qədər güclü, nə qədər uzun"],
        x: ["Amplitude sets how strong the push is, Duration how long it lasts. Make it too weak and nothing happens — the neuron only fires once it passes its threshold. Try lowering it step by step.",
            "Amplituda təkanın gücünü, Müddət isə nə qədər davam etdiyini təyin edir. Çox zəif etsən heç nə baş vermir — neyron yalnız həddini keçəndə siqnal verir. Onu addım-addım azaltmağı sına."] },
      { el: "#hh-paired",
        t: ["Two pushes in a row", "Ardıcıl iki təkan"],
        x: ["Paired pulse sends two pushes, separated by the Pair interval. When they come too close, the second spike fails: the sodium gate h has not recovered yet. This is the refractory period.",
            "Cüt impuls “Cüt interval” qədər aralı iki təkan göndərir. Onlar çox yaxın olanda ikinci siqnal alınmır: natrium qapısı h hələ bərpa olunmayıb. Bu, refrakter dövrdür."] },
      { el: "#hh-ttx", up: 1,
        t: ["Block the channels", "Kanalları blokla"],
        x: ["TTX (a puffer-fish toxin) blocks sodium channels, so no spike can start. TEA blocks potassium channels, so the voltage comes back down much more slowly. Turn one on, press Inject and compare.",
            "TTX (kirpi balığı zəhəri) natrium kanallarını bloklayır, ona görə siqnal başlaya bilmir. TEA kalium kanallarını bloklayır, ona görə gərginlik daha yavaş enir. Birini aç, “Ver” bas və müqayisə et."] },
      { el: ".hh-model",
        t: ["Which neuron?", "Hansı neyron?"],
        x: ["Squid axon uses the original 1952 Hodgkin–Huxley equations from the squid’s giant nerve fibre. Mammalian-like uses faster settings, closer to neurons in our own cortex.",
            "Kalamar aksonu kalamarın nəhəng sinir lifindən alınmış orijinal 1952 Hodgkin–Huxley tənliklərini istifadə edir. Məməlilərə oxşar rejim bizim beyin qabığımızdakı neyronlara daha yaxın, daha sürətli ayarlardır."] },
      { el: "#hh-temp-wrap",
        t: ["Temperature", "Temperatur"],
        x: ["Warmer channels open and close faster, so the spike gets shorter. The squid lives in cold water — try warming it up.",
            "İsti olanda kanallar daha tez açılıb-bağlanır, ona görə siqnal qısalır. Kalamar soyuq suda yaşayır — onu qızdırmağı sına."] },
      { el: ".hh-prose",
        t: ["Why it looks like that", "Niyə belə görünür"],
        x: ["Below the simulator, this section explains each phase of the spike in plain words. Read it after you have played with the buttons. That’s it — enjoy experimenting!",
            "Simulyatorun altında bu bölmə siqnalın hər mərhələsini sadə dillə izah edir. Düymələrlə oynadıqdan sonra oxu. Hamısı budur — təcrübələrdən zövq al!"] },
    ],

    lif: [
      { t: ["The simplest spiking neuron", "Ən sadə siqnal verən neyron"],
        x: ["This model treats a neuron like a leaky bucket: current fills it up, charge slowly leaks out, and when the level reaches a threshold the neuron fires and resets. Here is how to use it.",
            "Bu model neyronu deşik vedrə kimi təsvir edir: cərəyan onu doldurur, yük yavaş-yavaş axıb gedir, səviyyə həddə çatanda isə neyron siqnal verib sıfırlanır. Ondan necə istifadə edəcəyin budur."] },
      { el: "#ndyn-plot",
        t: ["The graph", "Qrafik"],
        x: ["The membrane voltage over time. Each time it reaches the threshold you see a spike, then it drops back and starts climbing again.",
            "Zamanla membran gərginliyi. Hər dəfə həddə çatanda siqnal görürsən, sonra gərginlik düşür və yenidən qalxmağa başlayır."] },
      { el: "#ndyn-i",
        t: ["Injected current", "Verilən cərəyan"],
        x: ["Drag this to the right. Small currents only nudge the voltage up; a bigger current pushes it over the threshold and the neuron starts firing — and the stronger the current, the faster it fires.",
            "Bunu sağa çək. Kiçik cərəyan gərginliyi bir az qaldırır; daha böyük cərəyan onu həddən keçirir və neyron siqnal verməyə başlayır — cərəyan nə qədər güclüdürsə, bir o qədər tez-tez."] },
      { el: "#ndyn-th",
        t: ["Threshold", "Hədd"],
        x: ["The voltage at which the neuron fires. A lower threshold makes it fire more easily.",
            "Neyronun siqnal verdiyi gərginlik. Hədd aşağı olanda neyron daha asan siqnal verir."] },
      { el: "#ndyn-spikes",
        t: ["Spike counter", "Siqnal sayğacı"],
        x: ["Counts how many times the neuron has fired.", "Neyronun neçə dəfə siqnal verdiyini sayır."] },
      { el: "#ndyn-toggle",
        t: ["Pause and reset", "Fasilə və sıfırlama"],
        x: ["Pause freezes the graph so you can look closely; Reset starts again from rest.",
            "Fasilə qrafiki dondurur ki, diqqətlə baxasan; Sıfırla sakit vəziyyətdən yenidən başladır."] },
      { el: "#ndyn-overview",
        t: ["What you are seeing", "Nə görürsən"],
        x: ["A short explanation of the model. When you are ready for real ion channels, open the Neuron simulator. Have fun!",
            "Modelin qısa izahı. Əsl ion kanallarına hazır olanda Neyron simulyatorunu aç. Uğurlar!"] },
    ],

    scans: [
      { t: ["Real brain scans", "Əsl beyin skanları"],
        x: ["Real MRI and CT scans of the human brain that you can move through slice by slice, with an optional coloured atlas on top. Here is how it works.",
            "İnsan beyninin əsl MRT və KT skanları — onları kəsik-kəsik vərəqləyə, üstünə rəngli atlas qoya bilərsən. Necə işlədiyi budur."] },
      { el: "#row-scan",
        t: ["Choose a scan", "Skan seç"],
        x: ["T1, T2, FLAIR, CT, angiography and more: each type shows the brain’s tissues and blood vessels in a different way. “More” opens extra scans.",
            "T1, T2, FLAIR, KT, angioqrafiya və s.: hər növ beyin toxumalarını və damarlarını fərqli göstərir. “Daha çox” əlavə skanları açır."] },
      { el: "#row-atlas",
        t: ["Add an atlas", "Atlas əlavə et"],
        x: ["An atlas colours in the brain regions on top of the scan, so you can see where each structure is.",
            "Atlas beyin nahiyələrini skanın üstündə rəngləyir ki, hər strukturun harada olduğunu görəsən."] },
      { el: "#opacity-wrap",
        t: ["Atlas opacity", "Atlasın şəffaflığı"],
        x: ["Make the colours stronger or fainter to see the scan underneath.",
            "Altındakı skanı görmək üçün rəngləri gücləndir və ya zəiflət."] },
      { el: "#row-view",
        t: ["Change the view", "Görünüşü dəyiş"],
        x: ["Axial looks from above, coronal from the front, sagittal from the side. Multiplanar shows all three at once, and 3D shows a volume.",
            "Aksial yuxarıdan, koronal öndən, sagittal yandan baxır. Multiplanar üçünü birdən, 3D isə həcmi göstərir."] },
      { el: "#gl",
        t: ["Click on the brain", "Beynə toxun"],
        x: ["Click or tap anywhere on the scan to move the crosshair there. With an atlas on, the name of the region under the crosshair appears below. Explore!",
            "Nişangahı ora aparmaq üçün skanın istənilən yerinə toxun. Atlas açıqdırsa, nişangahın altındakı nahiyənin adı aşağıda görünür. Kəşf et!"] },
    ],

    cortex: [
      { t: ["The 3D cerebral cortex", "3D beyin qabığı"],
        x: ["A 3D model of the brain’s surface and the structures beneath it. A few quick tips to get around.",
            "Beyin səthinin və altındakı strukturların 3D modeli. Rahat istifadə üçün bir neçə qısa məsləhət."] },
      { el: "#scene",
        t: ["Turn and zoom", "Fırlat və böyüt"],
        x: ["Drag to rotate the brain. Scroll or pinch to zoom. Tap any part to see its name and what it does.",
            "Beyni fırlatmaq üçün sürüşdür. Böyütmək üçün təkərlə və ya iki barmaqla. Adını və funksiyasını görmək üçün istənilən hissəyə toxun."] },
      { el: "#structure-browser-toggle",
        t: ["Find a structure", "Struktur tap"],
        x: ["Open the list to search for a structure by name and jump straight to it.",
            "Strukturu adına görə axtarmaq və birbaşa ona keçmək üçün siyahını aç."] },
      { el: "#explode-control",
        t: ["Isolate", "Ayır"],
        x: ["Slide this to pull the layers apart and see what is hidden inside.",
            "İçəridə gizlənəni görmək üçün qatları bir-birindən aralamaq üçün bunu sürüşdür."] },
      { el: "#reset-view",
        t: ["Reset the view", "Görünüşü sıfırla"],
        x: ["Lost? This puts the brain back to the starting position. When you open a structure, “View on MRI” shows it on a real scan. Enjoy exploring!",
            "Azdın? Bu, beyni başlanğıc vəziyyətinə qaytarır. Bir struktur açanda “MRT-də bax” onu əsl skanda göstərir. Kəşfdən zövq al!"] },
    ],

    synapse: [
      { t: ["Inside a synapse", "Sinapsın içində"],
        x: ["A synapse is the tiny gap where one neuron passes its message to the next. This 3D model lets you set one off and watch it work.",
            "Sinaps bir neyronun mesajını növbətiyə ötürdüyü kiçik boşluqdur. Bu 3D model onu işə salıb necə işlədiyini izləməyə imkan verir."] },
      { el: "#canvas-container",
        t: ["Look around", "Ətrafa bax"],
        x: ["Drag to rotate and zoom. Tap any part — vesicles, receptors, channels — to read what it does.",
            "Fırlatmaq və böyütmək üçün sürüşdür. Nə iş gördüyünü oxumaq üçün istənilən hissəyə — veziküllərə, reseptorlara, kanallara — toxun."] },
      { el: "#btn-fire",
        t: ["Activate the synapse", "Sinapsı aktivləşdir"],
        x: ["Press to send a signal: watch the vesicles release neurotransmitter into the gap and the receptors on the other side respond.",
            "Siqnal göndərmək üçün bas: veziküllərin boşluğa neyromediator buraxmasına və qarşı tərəfdəki reseptorların cavab verməsinə bax."] },
      { el: "#auto-signal",
        t: ["Automatic", "Avtomatik"],
        x: ["Tick “auto” to keep firing again and again on its own.", "Siqnalın özü-özünə təkrarlanması üçün “avto”nu işarələ."] },
      { el: "#btn-synapse-help",
        t: ["More information", "Ətraflı məlumat"],
        x: ["Info explains step by step what happens when the synapse is activated. Enjoy!",
            "“Məlumat” sinaps aktivləşəndə nə baş verdiyini addım-addım izah edir. Zövq al!"] },
    ],
  };

  T.lezyon = [
    { t: ["Think like a neurologist", "Nevroloq kimi düşün"],
      x: ["You read a patient’s story, then tap the spot on the 3D brain where the damage must be. Ten patients, 30 seconds each. Here is how to play.",
          "Pasiyentin hekayəsini oxuyursan, sonra 3D beyində zədənin olmalı olduğu yerə toxunursan. On pasiyent, hər biri 30 saniyə. Necə oynanılır:"] },
    { el: ".lz-start",
      t: ["Start the round", "Raunda başla"],
      x: ["Press this when you are ready. The timer starts with the first patient — the faster you find the lesion, the more points you get.",
          "Hazır olanda bunu bas. Taymer ilk pasiyentlə başlayır — zədəni nə qədər tez tapsan, bir o qədər çox xal alırsan."] },
    { el: "#lz-stage",
      t: ["The brain", "Beyin"],
      x: ["Drag to turn it, pinch or scroll to zoom, and tap where you think the damage is. The “Left” and “Right” labels mark the brain’s sides — remember, the left brain controls the right side of the body.",
          "Fırlatmaq üçün sürüşdür, böyütmək üçün çimdiklə və ya təkəri çevir, zədənin olduğunu düşündüyün yerə toxun. “Sol” və “Sağ” işarələri beynin tərəflərini göstərir — unutma, beynin sol tərəfi bədənin sağ tərəfini idarə edir."] },
    { el: "#lz-tools",
      t: ["Surface or deep", "Səth və ya dərinlik"],
      x: ["“Surface” shows the cortex. “Deep” hides it so you can reach the thalamus, basal ganglia and ventricles. “Reset view” brings the brain back if you get lost. Good luck!",
          "“Səth” qabığı göstərir. “Dərin” onu gizlədir ki, talamusa, bazal nüvələrə və mədəciklərə çata biləsən. Azsan, “Görünüşü sıfırla” beyni geri qaytarır. Uğurlar!"] },
  ];

  T.practice = [
    { t: ["Practice, one question at a time", "Bir-bir sual ilə məşq"],
      x: ["Answer a question, then read why the answer is right before you move on. The site remembers what you got wrong and brings it back later.",
          "Suala cavab ver, sonra növbətiyə keçməzdən əvvəl cavabın niyə düz olduğunu oxu. Sayt səhv etdiklərini yadda saxlayır və sonra yenidən qarşına çıxarır."] },
    { el: ".bb-quiz-filters",
      t: ["Choose a mode", "Rejim seç"],
      x: ["Learn: new questions, easiest first. Review: questions that are due again for repetition. Mixed: some new and some review. Mock: a timed test, like the real exam.",
          "Öyrən: yeni suallar, ən asanından başlayaraq. Təkrar: yenidən təkrarlanma vaxtı çatmış suallar. Qarışıq: həm yeni, həm təkrar. Sınaq: əsl imtahan kimi vaxtlı test."] },
    { el: ".bb-topic-line",
      t: ["Pick a topic", "Mövzu seç"],
      x: ["Practise everything, or press “Change” to focus on one module — for example the eye, memory or movement.",
          "Hamısını məşq et və ya bir modula — məsələn, gözə, yaddaşa və ya hərəkətə — fokuslanmaq üçün “Dəyiş”i bas."] },
    { el: ".bb-actions",
      t: ["Start", "Başla"],
      x: ["Start a session of questions. Your score and streak appear at the top of the card.",
          "Suallar sessiyasına başla. Xalın və seriyan kartın yuxarısında görünür."] },
    { el: "#bb-mistakes-link",
      t: ["Mistake log", "Səhv jurnalı"],
      x: ["Every question you get wrong is saved here, so you can go back to exactly what you still need to learn. Good luck!",
          "Səhv cavab verdiyin hər sual burada saxlanılır ki, hələ öyrənməli olduğun şeyə dəqiq qayıdasan. Uğurlar!"] },
  ];

  T.diagnosis = [
    { t: ["Diagnose a patient", "Pasiyentə diaqnoz qoy"],
      x: ["This works like the patient-diagnosis part of the Brain Bee exam: you get a story and an examination, choose tests, and then name the disorder yourself.",
          "Bu, Brain Bee imtahanının pasiyent diaqnozu hissəsi kimi işləyir: hekayə və müayinə nəticəsini alırsan, testlər seçirsən, sonra pozğunluğun adını özün yazırsan."] },
    { el: ".bb-panel",
      t: ["Read the case", "Halı oxu"],
      x: ["Start with the history (what the patient tells you) and the presentation (what the doctor finds). Look for the side, the speed of onset and which functions are lost.",
          "Tarixçədən (pasiyentin danışdıqları) və müayinədən (həkimin tapdıqları) başla. Tərəfə, başlanğıcın sürətinə və hansı funksiyaların itdiyinə diqqət et."] },
    { el: ".bb-test-group",
      t: ["Choose exactly three tests", "Düz üç test seç"],
      x: ["Pick the three tests that will help most — CT, MRI, EEG, nerve studies and others. You only see the results of the tests you choose, so choose carefully.",
          "Ən çox kömək edəcək üç testi seç — KT, MRT, EEG, sinir tədqiqatları və s. Yalnız seçdiyin testlərin nəticələrini görürsən, ona görə diqqətlə seç."] },
    { el: "#bb-score",
      t: ["Name the disorder", "Pozğunluğu adlandır"],
      x: ["Then type the diagnosis — there is no list to choose from, just like the real exam. Your score is kept here. Good luck, doctor!",
          "Sonra diaqnozu yaz — əsl imtahandakı kimi seçmək üçün siyahı yoxdur. Xalın burada saxlanılır. Uğurlar, həkim!"] },
  ];

  T.basal = [
    { t: ["The basal ganglia in 3D", "3D bazal nüvələr"],
      x: ["Deep structures that help start and smooth out movement, shown with the brainstem. You can also light up the brain’s chemical pathways.",
          "Hərəkəti başlatmağa və hamarlaşdırmağa kömək edən dərin strukturlar, beyin gövdəsi ilə birlikdə. Beynin kimyəvi yollarını da işıqlandıra bilərsən."] },
    { el: "#scene",
      t: ["Turn and tap", "Fırlat və toxun"],
      x: ["Drag to rotate, pinch or scroll to zoom. Tap a structure to read what it does.",
          "Fırlatmaq üçün sürüşdür, böyütmək üçün çimdiklə və ya təkəri çevir. Nə iş gördüyünü oxumaq üçün struktura toxun."] },
    { el: ".nt-panel",
      t: ["Neurotransmitter pathways", "Neyromediator yolları"],
      x: ["Tap a pathway to see where it starts and where it goes: four dopamine pathways, plus serotonin, noradrenaline and acetylcholine. The arrows are a simplified sketch, not exact fibre routes. Enjoy!",
          "Harada başladığını və hara getdiyini görmək üçün yola toxun: dörd dopamin yolu, həmçinin serotonin, noradrenalin və asetilxolin. Oxlar sadələşdirilmiş sxemdir, dəqiq lif yolları deyil. Zövq al!"] },
  ];

  T.anatomy = [
    { t: ["Name the lit-up structure", "İşıqlanan strukturu adlandır"],
      x: ["This drill works like the identification round of the Brain Bee: one structure lights up on a 3D model and you type its name — no list to choose from.",
          "Bu məşq Brain Bee-nin tanıma turu kimi işləyir: 3D modeldə bir struktur işıqlanır və sən onun adını yazırsan — seçmək üçün siyahı yoxdur."] },
    { el: "#bb-anatomy-head .articles-topics",
      t: ["Pick a region", "Nahiyə seç"],
      x: ["Choose which part of the brain to practise: brainstem, cranial nerves, limbic system and more. “All structures” mixes everything; “Review missed” brings back only the ones you got wrong.",
          "Beynin hansı hissəsini məşq edəcəyini seç: beyin gövdəsi, kəllə sinirləri, limbik sistem və s. “Bütün strukturlar” hamısını qarışdırır; “Səhvləri təkrarla” yalnız səhv etdiklərini qaytarır."] },
    { el: ".bb-score",
      t: ["Your progress", "İrəliləyişin"],
      x: ["How many structures in this region you have named correctly so far.",
          "Bu nahiyədə indiyədək neçə strukturu düzgün adlandırdığın."] },
    { el: "#bb-anatomy-start",
      t: ["Start the drill", "Məşqə başla"],
      x: ["The 3D model loads, one structure lights up, and you type what it is. English, Azerbaijani and Latin names all count, and small spelling slips are forgiven.",
          "3D model yüklənir, bir struktur işıqlanır və sən onun nə olduğunu yazırsan. İngilis, Azərbaycan və latın adları hamısı qəbul olunur, kiçik yazı xətaları bağışlanır."] },
    { el: "#bb-anatomy-reset",
      t: ["Start over", "Yenidən başla"],
      x: ["Clears your progress for a fresh start. Good luck!",
          "Təzə başlamaq üçün irəliləyişini silir. Uğurlar!"] },
  ];

  T.exam = [
    { t: ["A real exam rehearsal", "Əsl imtahan məşqi"],
      x: ["Fifty random questions from the whole bank and 25 minutes on the clock — like the written round of the Brain Bee.",
          "Bütün bankdan təsadüfi 50 sual və 25 dəqiqə — Brain Bee-nin yazılı turu kimi."] },
    { el: "#bb-exam-start",
      t: ["Start when ready", "Hazır olanda başla"],
      x: ["The timer starts as soon as you press this. You can move between questions and change answers until time runs out.",
          "Bunu basan kimi taymer başlayır. Vaxt bitənədək suallar arasında keçə və cavabları dəyişə bilərsən."] },
    { t: ["No hints until the end", "Sonadək ipucu yoxdur"],
      x: ["Nothing is marked until you finish — then you see your score and every explanation. Use Practice for learning, and this page to test yourself. Good luck!",
          "Bitirənədək heç nə yoxlanılmır — sonra xalını və bütün izahları görürsən. Öyrənmək üçün “Məşq”dən, özünü yoxlamaq üçün bu səhifədən istifadə et. Uğurlar!"] },
  ];
  T.mp = [
    { t: ["Why −65 mV?", "Niyə −65 mV?"],
      x: ["Every neuron sits at a negative voltage before it ever fires. This lab shows where that number comes from: the ions on each side of the membrane, and how easily each one can cross.",
          "Hər neyron impuls verməzdən əvvəl mənfi gərginlikdə durur. Bu laboratoriya həmin rəqəmin haradan gəldiyini göstərir: membranın hər iki tərəfindəki ionlar və hər birinin nə qədər asan keçə bilməsi."] },
    { el: ".mp-read",
      t: ["The numbers", "Rəqəmlər"],
      x: ["Membrane potential is the cell's actual voltage. Each “E” is an equilibrium potential: the voltage that ion alone would pull the cell to (the Nernst equation). K⁺ pulls negative, Na⁺ pulls positive.",
          "Membran potensialı hüceyrənin real gərginliyidir. Hər “E” tarazlıq potensialıdır: o ion təkbaşına hüceyrəni hansı gərginliyə çəkərdi (Nernst tənliyi). K⁺ mənfiyə, Na⁺ müsbətə çəkir."] },
    { el: "#mp-svg",
      t: ["The picture", "Şəkil"],
      x: ["Top: the ions outside and inside the cell. Bottom: a voltage scale with each E and the real voltage (green). The green line always lands between the Es — closest to the ion that crosses most easily.",
          "Yuxarıda: hüceyrənin xaricində və içində ionlar. Aşağıda: hər E və real gərginlik (yaşıl) olan gərginlik şkalası. Yaşıl xətt həmişə E-lərin arasında olur — ən asan keçən iona ən yaxın."] },
    { el: ".hh-controls .hh-speed",
      t: ["Try a situation", "Vəziyyət seç"],
      x: ["Start here. “Spike peak” shows the moment Na⁺ channels fly open. “High blood K⁺” shows why too much potassium in the blood is dangerous for the heart and nerves. Tap one and watch the green line move.",
          "Buradan başla. “Spike zirvəsi” Na⁺ kanallarının birdən açıldığı anı göstərir. “Qanda yüksək K⁺” qanda çox kaliumun ürək və sinirlər üçün niyə təhlükəli olduğunu göstərir. Birinə toxun və yaşıl xəttin hərəkətinə bax."] },
    { el: "#mp-ko", up: 1,
      t: ["Change the ions", "İonları dəyiş"],
      x: ["Move “K⁺ outside” up. E for K⁺ rises, and so does the cell's voltage, because at rest the membrane is mostly open to K⁺. That is depolarisation.",
          "“K⁺ xaricdə”ni artır. K⁺ üçün E qalxır, onunla birlikdə hüceyrənin gərginliyi də, çünki sakit halda membran əsasən K⁺ üçün açıqdır. Bu, depolyarizasiyadır."] },
    { el: "#mp-pna", up: 1,
      t: ["Open the channels", "Kanalları aç"],
      x: ["This sets how easily Na⁺ crosses compared with K⁺. Drag it up and the voltage swings towards E for Na⁺ — that is exactly what happens during an action potential.",
          "Bu, Na⁺-un K⁺ ilə müqayisədə nə qədər asan keçdiyini təyin edir. Onu artır və gərginlik Na⁺ üçün E-yə doğru gedir — fəaliyyət potensialı zamanı məhz bu baş verir."] },
    { el: "#mp-reset",
      t: ["Start again", "Yenidən başla"],
      x: ["Reset puts everything back to a normal resting neuron.",
          "“Sıfırla” hər şeyi normal sakit neyron halına qaytarır."] },
    { el: ".hh-prose",
      t: ["The maths", "Riyaziyyat"],
      x: ["Below are the Nernst and Goldman (GHK) equations the lab uses, with a short explanation. For Brain Bee, remember the idea: resting potential is near E for K⁺ because K⁺ leaks the most.",
          "Aşağıda laboratoriyanın istifadə etdiyi Nernst və Goldman (GHK) tənlikləri qısa izahla verilib. Brain Bee üçün ideyanı yadda saxla: sakit potensial K⁺ üçün E-yə yaxındır, çünki ən çox K⁺ sızır."] },
  ];

  T.slab = [
    { t: ["Drugs at the synapse", "Sinapsda dərmanlar"],
      x: ["Almost every drug that acts on the brain works at the synapse. Here you pick a transmitter, add a drug, and see exactly which step it changes.",
          "Beyinə təsir edən demək olar ki, hər dərman sinapsda işləyir. Burada mediator seçir, dərman əlavə edir və onun məhz hansı addımı dəyişdiyini görürsən."] },
    { el: ".sl-modes",
      t: ["Two modes", "İki rejim"],
      x: ["Lab is for exploring. Guess the drug hides the drug's name: you read the graphs and work out what it does. Try it once you know the drugs.",
          "Laboratoriya öyrənmək üçündür. “Dərmanı tap” dərmanın adını gizlədir: qrafikləri oxuyub onun nə etdiyini tapırsan. Dərmanları öyrənəndən sonra sına."] },
    { el: ".sl-tabs",
      t: ["Pick a transmitter", "Mediator seç"],
      x: ["Serotonin, dopamine, GABA or acetylcholine. Each one has its own receptors, its own way of being cleared, and its own drugs.",
          "Serotonin, dopamin, GABA və ya asetilxolin. Hər birinin öz reseptorları, öz təmizlənmə yolu və öz dərmanları var."] },
    { el: ".sl-drugs",
      t: ["Add a drug", "Dərman əlavə et"],
      x: ["Tap a drug to add it. Tap a second one to combine them — some combinations are dangerous, and the lab will warn you in red.",
          "Əlavə etmək üçün dərmana toxun. Birləşdirmək üçün ikincisinə də toxun — bəzi birləşmələr təhlükəlidir və laboratoriya səni qırmızı ilə xəbərdar edəcək."] },
    { el: ".sl-panel",
      t: ["What it does", "Nə edir"],
      x: ["This card explains the drug: what it acts on (transporter, enzyme, receptor or release) and what that means for the patient.",
          "Bu kart dərmanı izah edir: nəyə təsir edir (daşıyıcı, ferment, reseptor və ya azad olma) və bunun pasiyent üçün nə demək olduğu."] },
    { el: "#sl-syn",
      t: ["The synapse", "Sinaps"],
      x: ["Each impulse releases vesicles of transmitter into the cleft. A transporter or an enzyme clears it, and receptors on the next cell respond. Watch which part the drug changes.",
          "Hər impuls mediatorlu vezikulları sinaptik yarığa buraxır. Daşıyıcı və ya ferment onu təmizləyir, növbəti hüceyrənin reseptorları isə cavab verir. Dərmanın hansı hissəni dəyişdiyinə bax."] },
    { el: "#sl-plot",
      t: ["Read the graphs", "Qrafikləri oxu"],
      x: ["Top: how much transmitter is in the cleft. Bottom: how strongly the receptors are activated. The dashed line is the same synapse without the drug, so you can compare.",
          "Yuxarı: yarıqda nə qədər mediator var. Aşağı: reseptorlar nə qədər güclü aktivləşir. Qırıq xətt eyni sinapsın dərmansız halıdır, belə ki, müqayisə edə bilərsən."] },
    { el: ".sl-controls",
      t: ["Speed and pause", "Sürət və fasilə"],
      x: ["Change how often the neuron fires, or pause to look closely. That's it — start with SSRI on serotonin!",
          "Neyronun nə qədər tez-tez impuls verdiyini dəyiş və ya yaxından baxmaq üçün dayandır. Hamısı budur — serotoninlə SSRİ-dən başla!"] },
  ];

  T.cv = [
    { t: ["A race between two axons", "İki akson arasında yarış"],
      x: ["Both axons are the same thickness. The top one is bare; the bottom one is wrapped in myelin. Every time you change something, a signal is fired down both and you see which arrives first.",
          "Hər iki akson eyni qalınlıqdadır. Yuxarıdakı çılpaqdır, aşağıdakı mielinlə örtülüdür. Hər dəfə nəyisə dəyişəndə hər ikisinə siqnal göndərilir və hansının əvvəl çatdığını görürsən."] },
    { el: ".cv-read",
      t: ["The speeds", "Sürətlər"],
      x: ["How fast each axon conducts, how long it takes to cover 10 cm, and how many times faster myelin makes it.",
          "Hər aksonun nə qədər sürətlə keçirdiyi, 10 sm-i nə qədər vaxtda qət etdiyi və mielinin onu neçə dəfə sürətləndirdiyi."] },
    { el: "#cv-svg",
      t: ["Watch it move", "Hərəkətinə bax"],
      x: ["On the bare axon the signal crawls smoothly. On the myelinated one it jumps from one node of Ranvier to the next — saltatory conduction. It is shown in slow motion; the real thing takes milliseconds.",
          "Çılpaq aksonda siqnal hamar sürünür. Mielinlidə isə bir Ranvier düyünündən digərinə tullanır — saltatorik keçirilmə. Yavaş çəkilişdə göstərilir; real halda millisaniyələr çəkir."] },
    { el: ".cv-presets",
      t: ["Real nerve fibres", "Real sinir lifləri"],
      x: ["Try a slow pain fibre, a fast motor fibre, or the squid's giant axon, which gets its speed from sheer size.",
          "Yavaş ağrı lifini, sürətli hərəki lifi və ya sürətini sadəcə ölçüsündən alan kalmarın nəhəng aksonunu sına."] },
    { el: "#cv-dmg", up: 1,
      t: ["Damage the myelin", "Mielini zədələ"],
      x: ["This is what multiple sclerosis does. A little damage slows the signal; too much stops it completely (conduction block).",
          "Dağınıq skleroz məhz bunu edir. Az zədə siqnalı yavaşladır; həddən çox zədə isə onu tamamilə dayandırır (keçirilmə bloku)."] },
    { el: "#cv-fire",
      t: ["Fire again", "Yenidən impuls"],
      x: ["Missed it? Send the signal again. Read the explanation under the picture after each change — and the full story is further down the page.",
          "Görə bilmədin? Siqnalı yenidən göndər. Hər dəyişiklikdən sonra şəklin altındakı izahı oxu — tam izah isə səhifədə aşağıdadır."] },
  ];

  T.vf = [
    { t: ["Be the neurologist", "Nevroloq ol"],
      x: ["Damage to the visual pathway causes a very specific hole in vision depending on where it is. Learn the pattern here, then test yourself.",
          "Görmə yolunun zədəsi harada olmasından asılı olaraq görmədə çox spesifik boşluq yaradır. Burada qanunauyğunluğu öyrən, sonra özünü yoxla."] },
    { el: "#vf-svg",
      t: ["The pathway from above", "Yuxarıdan görmə yolu"],
      x: ["Eyes at the top, visual cortex at the bottom. Blue fibres carry the left half of the world, orange the right. See how they sort themselves at the chiasm so each side of the brain gets the opposite half.",
          "Gözlər yuxarıda, görmə qabığı aşağıda. Mavi liflər dünyanın sol yarısını, narıncı liflər sağ yarısını daşıyır. Xiazmada necə düzüldüklərinə bax: beynin hər tərəfi əks yarını alır."] },
    { el: ".vf-sites",
      t: ["Cut somewhere", "Bir yerdən kəs"],
      x: ["Pick a place to cut, and the side below. You can also tap the red dots on the diagram. Cut fibres turn grey.",
          "Kəsmək üçün yer seç, aşağıda isə tərəfi. Diaqramdakı qırmızı nöqtələrə də toxuna bilərsən. Kəsilmiş liflər boz olur."] },
    { el: ".vf-fieldbox",
      t: ["What the patient sees", "Pasiyentin gördüyü"],
      x: ["Each circle is one eye's view of the world, as the patient sees it: the left of the world on the left. Black means blind. The name of the defect and its usual causes appear underneath.",
          "Hər dairə bir gözün dünyanı görməsidir, pasiyentin gördüyü kimi: dünyanın solu solda. Qara — kor sahə deməkdir. Defektin adı və adi səbəbləri aşağıda çıxır."] },
    { el: ".vf-modes",
      t: ["Diagnose mode", "Diaqnoz rejimi"],
      x: ["In Diagnose you only see the field defect. Tap where you think the lesion is. Get five in a row and you've mastered a favourite Brain Bee topic.",
          "Diaqnoz rejimində yalnız görmə sahəsi defektini görürsən. Zədənin olduğunu düşündüyün yerə toxun. Ardıcıl beş düz cavab ver — Brain Bee-nin sevimli mövzularından birini mənimsəmiş olacaqsan."] },
  ];

  T.sm = [
    { t: ["How a neuron decides", "Neyron necə qərar verir"],
      x: ["A neuron gets input from thousands of synapses. Each one only nudges the voltage a little. Here you control five of them and watch whether their nudges add up to a spike.",
          "Neyron minlərlə sinapsdan giriş alır. Hər biri gərginliyi yalnız bir az tərpədir. Burada onlardan beşini idarə edirsən və onların təsirinin toplanıb impuls yaradıb-yaratmadığına baxırsan."] },
    { el: "#sm-svg",
      t: ["The neuron", "Neyron"],
      x: ["Green dots are excitatory synapses, red ones inhibitory. Some sit close to the soma, some far out on the dendrites. Tap any of them to fire it, and watch the signal travel to the soma.",
          "Yaşıl nöqtələr oyadıcı, qırmızılar tormozlayıcı sinapslardır. Bəziləri somaya yaxın, bəziləri dendritlərin uzaq ucundadır. İşə salmaq üçün istənilənə toxun və siqnalın somaya necə getdiyinə bax."] },
    { el: "#sm-trace",
      t: ["The voltage", "Gərginlik"],
      x: ["This is the voltage at the soma over time, slowed 40 times. The red dashed line is threshold. Get the voltage above it at the axon hillock and the neuron fires.",
          "Bu, zamanla somadakı gərginlikdir, 40 dəfə yavaşladılıb. Qırmızı qırıq xətt həddir. Gərginliyi akson təpəciyində onun üstünə qaldır — neyron impuls verəcək."] },
    { el: ".sm-presets",
      t: ["Ready-made patterns", "Hazır nümunələr"],
      x: ["Start here: one EPSP, then spatial and temporal summation, then see how inhibition on the soma differs from inhibition far away.",
          "Buradan başla: bir EPSP, sonra məkan və zaman toplanması, sonra somadakı tormozlanmanın uzaqdakından necə fərqləndiyinə bax."] },
    { el: ".sm-fires",
      t: ["Or play it yourself", "Və ya özün oyna"],
      x: ["Fire single synapses by hand. Try tapping E1 three times quickly, then three times slowly. That's it — have fun!",
          "Sinapsları əllə bir-bir işə sal. O1-ə üç dəfə tez, sonra üç dəfə yavaş toxunmağı sına. Hamısı budur — uğurlar!"] },
  ];

  T.bss = [
    { t: ["Slice through the brainstem", "Beyin gövdəsini kəs"],
      x: ["Nine cross-sections from the midbrain to the lumbar cord, the levels exam questions love. Each is drawn with the back of the brainstem at the top.",
          "Orta beyindən bel onurğa beyninə qədər doqquz kəsik — imtahan suallarının sevdiyi səviyyələr. Hər biri beyin gövdəsinin arxası yuxarıda olmaqla çəkilib."] },
    { el: ".bs-nav",
      t: ["Pick a level", "Səviyyə seç"],
      x: ["Jump between midbrain, pons, medulla and spinal cord here — or use the ↑ ↓ arrows next to the title.",
          "Orta beyin, körpü, uzunsov beyin və onurğa beyni arasında buradan keç — və ya başlığın yanındakı ↑ ↓ oxlarından istifadə et."] },
    { el: "#bs-svg",
      t: ["Tap a structure", "Struktura toxun"],
      x: ["Tap any nucleus or tract. It lights up on both sides, and the card below tells you what it does and what happens when it is damaged.",
          "İstənilən nüvəyə və ya yola toxun. O hər iki tərəfdə işıqlanır, aşağıdakı kart isə onun nə etdiyini və zədələnəndə nə baş verdiyini deyir."] },
    { el: ".bs-modes",
      t: ["Test yourself", "Özünü yoxla"],
      x: ["“Find it” names a structure and you tap it. “Name it” highlights one and you pick its name. Tick “Mix all levels” for exam-style practice.",
          "“Tap” rejimində struktur adlanır, sən ona toxunursan. “Adını de” rejimində biri işıqlanır, sən adını seçirsən. İmtahan tipli məşq üçün “Bütün səviyyələr”i seç."] },
  ];

  T.lc = [
    { t: ["Think like a neurologist", "Nevroloq kimi düşün"],
      x: ["Each case is a short patient story. Your job: work out where in the nervous system the damage is.",
          "Hər hal qısa pasiyent hekayəsidir. Sənin işin: zədənin sinir sisteminin harasında olduğunu tapmaq."] },
    { el: ".lc-filters",
      t: ["Pick a topic", "Mövzu seç"],
      x: ["Practise everything mixed, or focus on the brainstem, the spinal cord, or the brain and vision.",
          "Hamısını qarışıq məşq et və ya beyin gövdəsinə, onurğa beyninə, ya da beyin və görməyə fokuslan."] },
    { el: "#lc-box",
      t: ["Answer, then explore", "Cavab ver, sonra araşdır"],
      x: ["After you answer, read why — then tap the buttons to see the lesion highlighted in the section atlas, the pathway tracer or the visual field lab.",
          "Cavab verdikdən sonra səbəbini oxu — sonra düymələrə toxunaraq zədəni kəsiklər atlasında, sinir yollarında və ya görmə sahəsi laboratoriyasında işıqlanmış gör."] },
  ];


  T.cs = [
    { t: ["One lesion, three tracts", "Bir zədə, üç yol"],
      x: ["Pick a syndrome. The damaged tracts turn red on the cross-section, and the body maps show what the patient loses: movement, pain and temperature, vibration and position.",
          "Sindrom seç. Zədələnmiş yollar kəsikdə qırmızı olur, bədən xəritələri isə pasiyentin nəyi itirdiyini göstərir: hərəkət, ağrı və temperatur, vibrasiya və vəziyyət hissi."] },
    { el: "#cs-body",
      t: ["Read the sides", "Tərəfləri oxu"],
      x: ["In every picture the patient's left is on your right, as on a scan. Red is spastic weakness, orange is flaccid weakness with wasting.",
          "Bütün şəkillərdə, skanda olduğu kimi, pasiyentin solu sizin sağınızdadır. Qırmızı spastik zəiflik, narıncı isə atrofiyalı süst zəiflikdir."] },
    { el: ".cs-modes",
      t: ["Test yourself", "Özünü yoxla"],
      x: ["Case quiz gives you a patient story. Picture quiz shows only the damage. Name the syndrome.",
          "Hal testi sənə pasiyent hekayəsi verir. Şəkil testi yalnız zədəni göstərir. Sindromu adlandır."] },
  ];

  T.cn = [
    { t: ["Break a reflex", "Refleksi qır"],
      x: ["Pick a reflex, cut one nerve with the scissors buttons, then test each side. Blue is the sensory (afferent) path, orange the motor (efferent) path.",
          "Refleks seç, qayçı düymələri ilə bir siniri kəs, sonra hər tərəfi yoxla. Mavi hissi (afferent), narıncı hərəki (efferent) yoldur."] },
    { el: ".cn-modes",
      t: ["Then read it backwards", "Sonra tərsinə oxu"],
      x: ["Reflex quiz shows only the responses: find the cut nerve. Lesion cases give a patient and a drawing: name the nerve and the side.",
          "Refleks testi yalnız reaksiyaları göstərir: kəsilmiş siniri tap. Zədə hallarında pasiyent və şəkil verilir: siniri və tərəfi adlandır."] },
  ];

  T.bv = [
    { t: ["Pick an artery", "Arteriya seç"],
      x: ["Start with the overview to see how the ACA, MCA and PCA share the brain, then pick an artery to see its territory and the syndrome when it is blocked.",
          "ACA, MCA və PCA-nın beyni necə bölüşdüyünü görmək üçün ümumi baxışdan başla, sonra arteriya seç: sahəsini və tıxananda yaranan sindromu gör."] },
    { el: "#bv-views",
      t: ["Read the pictures", "Şəkilləri oxu"],
      x: ["The shaded area is what dies. The glowing vessel on the base view is the one that is blocked. Brainstem strokes show the damaged nuclei and tracts on a cross-section.",
          "Rənglənmiş sahə məhv olan yerdir. Əsas görünüşdə parlayan damar tıxanmış damardır. Beyin gövdəsi insultlarında zədələnmiş nüvələr və yollar kəsikdə göstərilir."] },
    { el: ".bv-modes",
      t: ["Test yourself", "Özünü yoxla"],
      x: ["Case quiz gives you a patient; picture quiz shows only the territory. Name the artery.",
          "Hal testi sənə pasiyent verir; şəkil testi yalnız sahəni göstərir. Arteriyanı adlandır."] },
  ];

  T.ct = [
    { t: ["Real patients, real bleeds", "Real xəstələr, real qansızmalar"],
      x: ["Fourteen real head CTs. Start with case 1, the normal brain, then open the bleeds one by one.",
          "On dörd real baş KT-si. Normal beyin olan hal 1-dən başla, sonra qansızmaları bir-bir aç."] },
    { el: "#ct-wrap",
      t: ["Scroll and look", "Vərəqlə və bax"],
      x: ["Drag up and down to move through the head. The red outline is the blood, the green arrow points at it. The patient's left is on your right.",
          "Başın içində hərəkət etmək üçün yuxarı-aşağı sürüşdür. Qırmızı kontur qandır, yaşıl ox onu göstərir. Pasiyentin solu sizin sağınızdadır."] },
    { el: ".ct-mode[data-mode=quiz]",
      t: ["Name the bleed", "Qansızmanı adlandır"],
      x: ["A random scan, no outline, no name. Say which bleed it is from its shape and place.",
          "Təsadüfi skan, kontursuz və adsız. Forması və yerinə görə hansı qansızma olduğunu de."] },
  ];

  T.mri = [
    { t: ["Scroll like a radiologist", "Radioloq kimi vərəqlə"],
      x: ["Pick a plane, then drag up and down on the scan (or use the slider) to move through the brain slice by slice.",
          "Müstəvi seç, sonra beyində kəsik-kəsik hərəkət etmək üçün skanın üzərində yuxarı-aşağı sürüşdür (və ya sürgüdən istifadə et)."] },
    { el: "#mri-wrap",
      t: ["Tap a dot", "Nöqtəyə toxun"],
      x: ["Each dot marks a structure. Tap it to read what it does, or type a name in the search box to jump to it. The patient's left is on your right.",
          "Hər nöqtə bir strukturu göstərir. Nə etdiyini oxumaq üçün ona toxun və ya ona keçmək üçün axtarışa adını yaz. Pasiyentin solu sizin sağınızdadır."] },
    { el: ".mri-mode[data-mode=quiz]",
      t: ["Name the pin", "Sancağı adlandır"],
      x: ["A pin lands on a random structure. Name it: the same skill as the MRI station at the Brain Bee practical.",
          "Sancaq təsadüfi bir struktura düşür. Onu adlandır: Brain Bee praktikasındakı MRT stansiyası ilə eyni bacarıq."] },
  ];

  T.sp = [
    { t: ["Real brains, real pins", "Real beyinlər, real sancaqlar"],
      x: ["These are photographs of real dissected human brains. Pick a specimen and tap any numbered pin to see its name.",
          "Bunlar real disseksiya edilmiş insan beyinlərinin fotolarıdır. Preparat seç və adını görmək üçün istənilən nömrəli sancağa toxun."] },
    { el: ".sp-modes",
      t: ["Then sit the practical", "Sonra praktikadan keç"],
      x: ["Quick quiz gives four options. Timed practical is the real thing: 20 pins, 30 seconds each, and you type the name yourself.",
          "Sürətli testdə dörd variant olur. Vaxtlı praktika isə realdır: 20 sancaq, hər biri 30 saniyə, adı özün yazırsan."] },
  ];

  var UI = {
    next: ["Next", "Növbəti"],
    back: ["Back", "Geri"],
    done: ["OK, got it", "Oldu, başa düşdüm"],
    skip: ["Skip", "Keç"],
    guide: ["Guide", "Bələdçi"],
    step: ["{i} of {n}", "{i} / {n}"],
  };

  var me = document.currentScript;
  var name = me && me.getAttribute("data-tour");
  var raw = T[name];
  if (!raw) return;
  var KEY = "axon_tour_" + name;

  function L() { return document.documentElement.lang === "az" ? 1 : 0; }
  function u(k) { return UI[k][L()]; }
  function seen() { try { return localStorage.getItem(KEY) === "1"; } catch (e) { return true; } }
  function markSeen() { try { localStorage.setItem(KEY, "1"); } catch (e) {} }

  var css =
    ".ax-tour-btn{position:absolute;right:14px;top:72px;z-index:900;display:inline-flex;align-items:center;gap:.4rem;padding:.5rem .85rem;border:1px solid var(--accent,#00ff8c);border-radius:999px;background:var(--card-bg,#06141c);color:var(--accent,#00ff8c);font:600 .8rem Inter,system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.35)}" +
    ".ax-tour-btn b{display:grid;place-items:center;width:1.2rem;height:1.2rem;border-radius:50%;background:var(--accent,#00ff8c);color:#02100a;font-size:.75rem}" +
    ".ax-tour{position:fixed;inset:0;z-index:2000}" +
    ".ax-tour__shade{position:fixed;inset:0;background:rgba(2,10,16,.72)}" +
    ".ax-tour__hole{position:fixed;border-radius:12px;box-shadow:0 0 0 200vmax rgba(2,10,16,.72);outline:2px solid var(--accent,#00ff8c);outline-offset:2px;transition:all .3s ease;pointer-events:none}" +
    ".ax-tour__box{position:fixed;width:min(360px,calc(100vw - 24px));box-sizing:border-box;padding:1rem 1.1rem .9rem;border:1px solid var(--accent,#00ff8c);border-radius:14px;background:var(--card-bg,#06141c);color:var(--text,#e8fff5);box-shadow:0 18px 50px rgba(0,0,0,.5);font-family:Inter,system-ui,sans-serif;transition:top .3s ease,left .3s ease}" +
    "html[data-theme=day] .ax-tour__box{background:#fffaf2}" +
    ".ax-tour__n{margin:0 0 .25rem;font-size:.7rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--accent,#00ff8c)}" +
    ".ax-tour__t{margin:0 0 .4rem;font-size:1.05rem;font-weight:700}" +
    ".ax-tour__x{margin:0;font-size:.9rem;line-height:1.5;color:var(--text,#e8fff5)}" +
    ".ax-tour__bar{display:flex;align-items:center;gap:.5rem;margin-top:.9rem}" +
    ".ax-tour__bar button{font:600 .82rem Inter,system-ui,sans-serif;border-radius:999px;padding:.45rem .9rem;cursor:pointer}" +
    ".ax-tour__skip{margin-right:auto;border:0;background:none;color:var(--text-muted,#8aa)}" +
    ".ax-tour__back{border:1px solid var(--border,rgba(255,255,255,.2));background:none;color:var(--text,#e8fff5)}" +
    ".ax-tour__next{border:0;background:var(--accent,#00ff8c);color:#02100a}" +
    ".ax-tour__dots{display:flex;gap:4px;margin-top:.7rem}.ax-tour__dots i{width:6px;height:6px;border-radius:50%;background:var(--border,rgba(255,255,255,.25))}.ax-tour__dots i.on{background:var(--accent,#00ff8c)}" +
    "@media (max-width:640px){.ax-tour-btn{right:10px;top:66px;padding:.35rem}.ax-tour-btn span{display:none}.ax-tour-btn b{width:1.5rem;height:1.5rem;font-size:.9rem}}" +
    "@media (prefers-reduced-motion:reduce){.ax-tour__hole,.ax-tour__box{transition:none}}";

  var root, hole, box, steps, i, raf, hidden = [];

  function find(s) {
    var el = s.el && document.querySelector(s.el);
    for (var k = 0; el && k < (s.up || 0); k++) el = el.parentElement;
    return el;
  }
  function visible(el) {
    if (!el) return false;
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== "hidden";
  }
  function buildSteps() {
    return raw.filter(function (s) { return !s.el || visible(find(s)); });
  }

  function start() {
    steps = buildSteps();
    if (!steps.length) return;
    i = 0;
    root = document.createElement("div");
    root.className = "ax-tour";
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-modal", "true");
    root.setAttribute("aria-label", u("guide"));
    root.innerHTML = '<div class="ax-tour__shade"></div><div class="ax-tour__hole" hidden></div><div class="ax-tour__box" aria-live="polite"></div>';
    document.body.appendChild(root);
    hole = root.querySelector(".ax-tour__hole");
    box = root.querySelector(".ax-tour__box");
    root.querySelector(".ax-tour__shade").addEventListener("click", function () {});
    document.addEventListener("keydown", onKey, true);
    hidden = [].slice.call(document.querySelectorAll("#viewer-tip,.viewer-tip")).filter(function (e) { return e.style.display !== "none"; });
    hidden.forEach(function (e) { e.style.display = "none"; });
    show();
  }

  function finish() {
    markSeen();
    cancelAnimationFrame(raf);
    document.removeEventListener("keydown", onKey, true);
    if (root) root.remove();
    root = null;
    hidden.forEach(function (e) { e.style.display = ""; });
    hidden = [];
  }

  function onKey(e) {
    if (!root) return;
    if (e.key === "Escape") { e.preventDefault(); finish(); }
    else if (e.key === "ArrowRight" || e.key === "Enter") { e.preventDefault(); go(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
  }

  function go(d) {
    if (i + d >= steps.length) { finish(); return; }
    if (i + d < 0) return;
    i += d;
    show();
  }

  function show() {
    var s = steps[i], l = L(), last = i === steps.length - 1;
    var dots = steps.map(function (_, k) { return "<i" + (k === i ? ' class="on"' : "") + "></i>"; }).join("");
    box.innerHTML =
      '<p class="ax-tour__n">' + u("step").replace("{i}", i + 1).replace("{n}", steps.length) + "</p>" +
      '<p class="ax-tour__t"></p><p class="ax-tour__x"></p>' +
      '<div class="ax-tour__bar">' +
      (last ? "" : '<button type="button" class="ax-tour__skip">' + u("skip") + "</button>") +
      (i > 0 ? '<button type="button" class="ax-tour__back">' + u("back") + "</button>" : "") +
      '<button type="button" class="ax-tour__next">' + (last ? u("done") : u("next") + " →") + "</button></div>" +
      '<div class="ax-tour__dots">' + dots + "</div>";
    box.querySelector(".ax-tour__t").textContent = s.t[l];
    box.querySelector(".ax-tour__x").textContent = s.x[l];
    if (last) box.querySelector(".ax-tour__bar").style.justifyContent = "flex-end";
    var sk = box.querySelector(".ax-tour__skip"); if (sk) sk.onclick = finish;
    var bk = box.querySelector(".ax-tour__back"); if (bk) bk.onclick = function () { go(-1); };
    var nx = box.querySelector(".ax-tour__next"); nx.onclick = function () { go(1); };
    setTimeout(function () { try { nx.focus({ preventScroll: true }); } catch (e) {} }, 0);

    var el = find(s);
    root.querySelector(".ax-tour__shade").style.display = el ? "none" : "block";
    hole.hidden = !el;
    if (el) {
      var r = el.getBoundingClientRect();
      if (r.top < 70 || r.bottom > innerHeight - 20) el.scrollIntoView({ block: "center", behavior: "smooth" });
    }
    cancelAnimationFrame(raf);
    (function track() { place(el); raf = requestAnimationFrame(track); })();
  }

  function place(el) {
    var bw = box.offsetWidth, bh = box.offsetHeight, W = innerWidth, H = innerHeight, gap = 12;
    if (!el) {
      box.style.left = Math.max(12, (W - bw) / 2) + "px";
      box.style.top = Math.max(12, (H - bh) / 2) + "px";
      return;
    }
    var r = el.getBoundingClientRect(), pad = 6;
    var top = Math.max(4, r.top - pad), left = Math.max(4, r.left - pad);
    var bottom = Math.min(H - 4, r.bottom + pad), right = Math.min(W - 4, r.right + pad);
    hole.style.top = top + "px"; hole.style.left = left + "px";
    hole.style.width = Math.max(0, right - left) + "px"; hole.style.height = Math.max(0, bottom - top) + "px";
    var y;
    if (bottom + gap + bh < H - 8) y = bottom + gap;
    else if (top - gap - bh > 8) y = top - gap - bh;
    else y = H - bh - 12; /* big element: sit at the bottom of the screen over it */
    var x = Math.min(Math.max(12, r.left + r.width / 2 - bw / 2), W - bw - 12);
    box.style.top = y + "px"; box.style.left = x + "px";
  }

  function addButton() {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "ax-tour-btn";
    b.innerHTML = "<b>?</b><span></span>";
    var label = function () { b.querySelector("span").textContent = u("guide"); b.setAttribute("aria-label", u("guide")); };
    label();
    b.addEventListener("click", function () { if (!root) start(); });
    document.body.appendChild(b);
    new MutationObserver(function () { label(); if (root) show(); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }

  function init() {
    var st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);
    addButton();
    /* On 3D pages, wait until the model has loaded (the loading card is gone). Give up if 3D failed. */
    var tries = 0;
    function tryStart() {
      if (root || seen()) return;
      if (document.querySelector(".axl--fail")) return;
      if (document.querySelector(".axl") && tries++ < 90) { setTimeout(tryStart, 1000); return; }
      start();
    }
    setTimeout(tryStart, 2000);
  }

  window.AxonTour = { start: function () { if (!root) start(); } };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
