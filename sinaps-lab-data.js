/**
 * Sinaps və dərmanlar (Synapse & drug lab) — systems and drugs.
 *
 * The model is qualitative, not a pharmacokinetic simulation: each impulse
 * releases a puff of transmitter, the cleft is cleared at a rate set by the
 * transporter or enzyme, and receptor activation follows occupancy. A drug
 * changes only the step it really acts on:
 *   release  × factor  (vesicle release per impulse)
 *   clear    × factor  (transporter or enzyme clearance)
 *   efflux   per second (transmitter pushed out with no impulse)
 *   kd       × factor  (competitive receptor blocker: needs more transmitter)
 *   gain     × factor  (positive modulator: more effect from the same binding)
 */
var SLAB = {
  systems: [
    {
      id: "ser",
      name: { en: "Serotonin", az: "Serotonin" },
      role: { en: "mood, sleep, appetite", az: "əhval, yuxu, iştah" },
      clearBy: "transporter",
      clearer: { en: "SERT", az: "SERT" },
      clear: 6,
      kd: 5,
      color: "#4fa8ff",
      normal: {
        en: "Each impulse releases serotonin into the cleft. The serotonin transporter (SERT) pulls it back into the terminal to be reused.",
        az: "Hər impuls serotonini sinaptik yarığa buraxır. Serotonin daşıyıcısı (SERT) onu təkrar istifadə üçün sinir ucuna geri çəkir.",
      },
      drugs: ["ssri", "maoi"],
    },
    {
      id: "da",
      name: { en: "Dopamine", az: "Dopamin" },
      role: { en: "reward, motivation, movement", az: "mükafat, motivasiya, hərəkət" },
      clearBy: "transporter",
      clearer: { en: "DAT", az: "DAT" },
      clear: 6,
      kd: 2,
      color: "#ff8a3d",
      normal: {
        en: "Each impulse releases dopamine. The dopamine transporter (DAT) clears it back into the terminal.",
        az: "Hər impuls dopamin buraxır. Dopamin daşıyıcısı (DAT) onu sinir ucuna geri çəkərək yarığı təmizləyir.",
      },
      drugs: ["cocaine", "amph", "ldopa", "halo"],
    },
    {
      id: "gaba",
      name: { en: "GABA", az: "GABA" },
      role: { en: "the brain's main brake", az: "beynin əsas əyləci" },
      clearBy: "transporter",
      clearer: { en: "GAT", az: "GAT" },
      clear: 7,
      kd: 2,
      color: "#3fd18a",
      inhibitory: true,
      normal: {
        en: "GABA opens chloride channels on the next neuron and makes it harder to fire. GABA transporters (GAT) clear it.",
        az: "GABA növbəti neyronda xlor kanallarını açır və onun impuls verməsini çətinləşdirir. GABA daşıyıcıları (GAT) onu təmizləyir.",
      },
      drugs: ["benzo", "bicuc"],
    },
    {
      id: "ach",
      name: { en: "Acetylcholine", az: "Asetilxolin" },
      role: { en: "nerve to muscle", az: "sinirdən əzələyə" },
      clearBy: "enzyme",
      clearer: { en: "AChE", az: "AChE" },
      clear: 20,
      kd: 0.8,
      color: "#e15bd0",
      muscle: true,
      normal: {
        en: "At the neuromuscular junction acetylcholine opens nicotinic receptors on the muscle. Acetylcholinesterase (AChE) in the cleft destroys it within milliseconds.",
        az: "Sinir-əzələ birləşməsində asetilxolin əzələdəki nikotin reseptorlarını açır. Yarıqdakı asetilxolinesteraza (AChE) onu millisaniyələr ərzində parçalayır.",
      },
      drugs: ["botox", "curare", "neostig"],
    },
  ],

  drugs: {
    ssri: {
      mech: "reuptake",
      name: { en: "SSRI", az: "SSRİ" },
      example: { en: "fluoxetine, sertraline", az: "fluoksetin, sertralin" },
      target: "transporter",
      fx: { clear: 0.25 },
      what: {
        en: "Blocks the serotonin transporter (SERT), so serotonin is cleared more slowly and stays in the cleft longer.",
        az: "Serotonin daşıyıcısını (SERT) bloklayır, ona görə serotonin yarıqdan daha yavaş təmizlənir və orada daha uzun qalır.",
      },
      clinic: {
        en: "First-line treatment for depression, anxiety and OCD. The transporter is blocked within hours, but mood improves only after 2–6 weeks, as receptors adapt. Combining several serotonergic drugs can cause serotonin syndrome.",
        az: "Depressiya, narahatlıq və obsessiv-kompulsiv pozuntunun birinci sıra müalicəsidir. Daşıyıcı bir neçə saata bloklanır, lakin əhval yalnız 2–6 həftədən sonra, reseptorlar uyğunlaşdıqca yaxşılaşır. Bir neçə serotonergik dərmanın birlikdə qəbulu serotonin sindromuna səbəb ola bilər.",
      },
    },
    maoi: {
      mech: "release_up",
      name: { en: "MAO inhibitor", az: "MAO inhibitoru" },
      example: { en: "phenelzine", az: "fenelzin" },
      target: "vesicles",
      fx: { release: 1.7 },
      what: {
        en: "Blocks monoamine oxidase, the enzyme that breaks down serotonin inside the nerve terminal, so more serotonin is stored and released with each impulse.",
        az: "Sinir ucunun daxilində serotonini parçalayan monoaminoksidaza fermentini bloklayır, ona görə hər impulsla daha çox serotonin toplanır və azad olur.",
      },
      clinic: {
        en: "An older antidepressant. Patients must avoid foods rich in tyramine, such as aged cheese: with MAO blocked, tyramine is no longer broken down and blood pressure can rise dangerously.",
        az: "Köhnə antidepressantdır. Xəstələr tiraminlə zəngin qidalardan, məsələn yetişdirilmiş pendirdən çəkinməlidir: MAO bloklandıqda tiramin parçalanmır və qan təzyiqi təhlükəli dərəcədə qalxa bilər.",
      },
    },
    cocaine: {
      mech: "reuptake",
      name: { en: "Cocaine", az: "Kokain" },
      example: null,
      target: "transporter",
      fx: { clear: 0.2 },
      what: {
        en: "Blocks the dopamine transporter (DAT), so dopamine piles up in the cleft after each impulse.",
        az: "Dopamin daşıyıcısını (DAT) bloklayır, ona görə hər impulsdan sonra dopamin yarıqda toplanır.",
      },
      clinic: {
        en: "The surge of dopamine in the reward pathway (VTA to nucleus accumbens) drives its euphoria and its high risk of addiction. It also blocks noradrenaline reuptake, which raises heart rate and blood pressure.",
        az: "Mükafat yolunda (VTA-dan nucleus accumbens-ə) dopaminin kəskin artması eyforiyaya və yüksək asılılıq riskinə səbəb olur. O, noradrenalinin geri sorulmasını da bloklayır, bu da ürək döyüntüsünü və qan təzyiqini artırır.",
      },
    },
    amph: {
      mech: "reverse",
      name: { en: "Amphetamine", az: "Amfetamin" },
      example: null,
      target: "transporter",
      reverse: true,
      fx: { clear: 0.3, efflux: 3 },
      what: {
        en: "Enters the terminal through the dopamine transporter and makes it run backwards, pushing dopamine out even when the neuron is not firing.",
        az: "Dopamin daşıyıcısı vasitəsilə sinir ucuna daxil olur və daşıyıcını əks istiqamətdə işlədir: neyron impuls vermədikdə belə dopamin xaricə çıxır.",
      },
      clinic: {
        en: "At prescribed doses (for ADHD) it improves attention. At high doses it releases far more dopamine than normal firing and is strongly addictive; long-term misuse can cause psychosis.",
        az: "Təyin olunmuş dozalarda (DEHS üçün) diqqəti yaxşılaşdırır. Yüksək dozalarda normal impulslardan qat-qat çox dopamin azad edir və güclü asılılıq yaradır; uzunmüddətli sui-istifadə psixoza səbəb ola bilər.",
      },
    },
    ldopa: {
      mech: "release_up",
      name: { en: "L-DOPA", az: "L-DOPA" },
      example: { en: "levodopa", az: "levodopa" },
      target: "vesicles",
      fx: { release: 1.8 },
      what: {
        en: "The building block of dopamine. Neurons turn it into dopamine, so each impulse releases more.",
        az: "Dopaminin xammalıdır. Neyronlar onu dopaminə çevirir, ona görə hər impulsla daha çox dopamin azad olur.",
      },
      clinic: {
        en: "The main treatment for Parkinson's disease, in which the dopamine neurons of the substantia nigra die. Dopamine itself cannot cross the blood–brain barrier, but L-DOPA can.",
        az: "Qara maddənin dopamin neyronlarının məhv olduğu Parkinson xəstəliyinin əsas müalicəsidir. Dopaminin özü hematoensefalik baryeri keçə bilmir, L-DOPA isə keçir.",
      },
    },
    halo: {
      mech: "blocker",
      name: { en: "Haloperidol", az: "Haloperidol" },
      example: null,
      target: "receptor",
      fx: { kd: 6 },
      what: {
        en: "Blocks dopamine D2 receptors. Dopamine is released normally but cannot activate the receptor.",
        az: "Dopaminin D2 reseptorlarını bloklayır. Dopamin normal azad olur, lakin reseptoru aktivləşdirə bilmir.",
      },
      clinic: {
        en: "An antipsychotic for schizophrenia, where too much dopamine signalling in the mesolimbic pathway is linked to hallucinations and delusions. Blocking D2 in the nigrostriatal pathway causes Parkinson-like stiffness and tremor as a side effect.",
        az: "Şizofreniyada istifadə olunan antipsixotikdir; mezolimbik yolda həddindən artıq dopamin siqnalı hallüsinasiya və sayıqlamalarla əlaqələndirilir. Nigrostriatal yolda D2-nin bloklanması əlavə təsir kimi Parkinsona bənzər rigidlik və tremor yaradır.",
      },
    },
    benzo: {
      mech: "boost",
      name: { en: "Benzodiazepine", az: "Benzodiazepin" },
      example: { en: "diazepam", az: "diazepam" },
      target: "receptor",
      modulator: true,
      fx: { gain: 1.9 },
      what: {
        en: "Binds the GABA-A receptor at its own site and makes the chloride channel open more often whenever GABA is bound. Without GABA it does nothing.",
        az: "GABA-A reseptoruna öz sahəsində birləşir və GABA bağlı olduqda xlor kanalının daha tez-tez açılmasını təmin edir. GABA olmadan heç bir təsiri yoxdur.",
      },
      clinic: {
        en: "Used for anxiety, seizures and alcohol withdrawal. Combined with alcohol or opioids it can stop breathing, and long-term use leads to tolerance and dependence.",
        az: "Narahatlıq, qıcolmalar və alkoqoldan imtina sindromunda istifadə olunur. Alkoqol və ya opioidlərlə birlikdə tənəffüsü dayandıra bilər; uzunmüddətli istifadə tolerantlıq və asılılıq yaradır.",
      },
    },
    bicuc: {
      mech: "blocker",
      name: { en: "Bicuculline", az: "Bikukullin" },
      example: { en: "research compound", az: "tədqiqat maddəsi" },
      target: "receptor",
      fx: { kd: 10 },
      what: {
        en: "Blocks GABA-A receptors, so GABA can no longer inhibit the next neuron.",
        az: "GABA-A reseptorlarını bloklayır, ona görə GABA növbəti neyronu tormozlaya bilmir.",
      },
      clinic: {
        en: "Not a medicine. Scientists use it to trigger seizures in brain slices, which shows how much the brain depends on inhibition to stay stable.",
        az: "Dərman deyil. Alimlər ondan beyin kəsiklərində qıcolma yaratmaq üçün istifadə edirlər; bu, beynin sabit qalmaq üçün tormozlanmadan nə qədər asılı olduğunu göstərir.",
      },
    },
    botox: {
      mech: "release_block",
      name: { en: "Botulinum toxin", az: "Botulinum toksini" },
      example: { en: "Botox", az: "Botoks" },
      target: "vesicles",
      blocksRelease: true,
      fx: { release: 0.05 },
      what: {
        en: "Cuts the SNARE proteins that fuse vesicles with the membrane, so acetylcholine cannot be released.",
        az: "Vezikulları membranla birləşdirən SNARE zülallarını kəsir, ona görə asetilxolin azad ola bilmir.",
      },
      clinic: {
        en: "In food poisoning (botulism) it causes a descending, floppy paralysis. In tiny local doses it treats spasticity, chronic migraine and excessive sweating, and it is used cosmetically to relax the muscles that make wrinkles.",
        az: "Qida zəhərlənməsində (botulizm) yuxarıdan aşağı yayılan süst iflic yaradır. Çox kiçik yerli dozalarda spastiklik, xroniki miqren və həddindən artıq tərləmənin müalicəsində, kosmetologiyada isə qırış əmələ gətirən əzələləri boşaltmaq üçün istifadə olunur.",
      },
    },
    curare: {
      mech: "blocker",
      name: { en: "Curare", az: "Kurare" },
      example: { en: "tubocurarine", az: "tubokurarin" },
      target: "receptor",
      fx: { kd: 8 },
      what: {
        en: "Sits on the muscle's nicotinic receptor without opening it, so acetylcholine cannot reach the receptor.",
        az: "Əzələnin nikotin reseptoruna oturur, lakin onu açmır, ona görə asetilxolin reseptora çata bilmir.",
      },
      clinic: {
        en: "Once used on arrow tips in South America. Drugs that work the same way relax the muscles during surgery; the patient needs a ventilator, because the breathing muscles stop too.",
        az: "Vaxtilə Cənubi Amerikada ox uclarında istifadə olunub. Eyni cür təsir edən dərmanlar cərrahiyyə zamanı əzələləri boşaldır; tənəffüs əzələləri də dayandığı üçün xəstəyə süni ventilyasiya lazımdır.",
      },
    },
    neostig: {
      mech: "reuptake",
      name: { en: "Neostigmine", az: "Neostiqmin" },
      example: null,
      target: "enzyme",
      fx: { clear: 0.15 },
      what: {
        en: "Blocks acetylcholinesterase, the enzyme that destroys acetylcholine in the cleft, so each release acts for longer.",
        az: "Yarıqda asetilxolini parçalayan asetilxolinesteraza fermentini bloklayır, ona görə hər azad olma daha uzun təsir edir.",
      },
      clinic: {
        en: "Used in myasthenia gravis, where antibodies destroy acetylcholine receptors, and to reverse curare-like muscle relaxants after surgery.",
        az: "Anticisimlərin asetilxolin reseptorlarını məhv etdiyi miasteniya qravisdə və cərrahiyyədən sonra kurareyəbənzər miorelaksantların təsirini aradan qaldırmaq üçün istifadə olunur.",
      },
    },
  },

  mechs: {
    reuptake: { en: "Blocks clearance (reuptake or breakdown)", az: "Təmizlənməni bloklayır (geri sorulma və ya parçalanma)" },
    release_up: { en: "Increases release per impulse", az: "Hər impulsda azad olmanı artırır" },
    reverse: { en: "Pushes transmitter out with no impulse", az: "İmpuls olmadan mediatoru xaricə çıxarır" },
    blocker: { en: "Blocks the receptor", az: "Reseptoru bloklayır" },
    boost: { en: "Makes the receptor respond more strongly", az: "Reseptorun cavabını gücləndirir" },
    release_block: { en: "Stops release", az: "Azad olmanı dayandırır" },
  },

  // Notes for pairs worth knowing. Key: the two drug ids sorted and joined with "+".
  combos: {
    "maoi+ssri": {
      danger: true,
      en: "Serotonin syndrome. Release goes up and clearance goes down at the same time, so serotonin floods the synapse: fever, agitation, muscle twitching, and it can kill. The two are never combined; after stopping fluoxetine, doctors wait about five weeks before starting an MAO inhibitor.",
      az: "Serotonin sindromu. Azad olma artır, təmizlənmə isə eyni vaxtda azalır və serotonin sinapsı doldurur: qızdırma, həyəcan, əzələ seğirmələri; ölümcül ola bilər. Bu iki dərman heç vaxt birlikdə verilmir; fluoksetin dayandırıldıqdan sonra MAO inhibitoruna başlamazdan əvvəl təxminən beş həftə gözlənilir.",
    },
    "curare+neostig": {
      en: "The reversal used at the end of surgery. Neostigmine lets acetylcholine build up, and the extra acetylcholine outcompetes curare for the receptor, so the muscle works again.",
      az: "Cərrahiyyənin sonunda istifadə olunan bərpa üsulu. Neostiqmin asetilxolinin toplanmasına imkan verir, artıq asetilxolin isə reseptor uğrunda kurare ilə rəqabətdə qalib gəlir və əzələ yenidən işləyir.",
    },
    "botox+neostig": {
      en: "Neostigmine barely helps here: it slows the breakdown of acetylcholine, but almost none is being released. Botulism is treated with antitoxin and breathing support instead.",
      az: "Neostiqmin burada demək olar ki, kömək etmir: asetilxolinin parçalanmasını yavaşladır, lakin demək olar ki, heç asetilxolin azad olmur. Botulizm bunun əvəzinə antitoksin və tənəffüs dəstəyi ilə müalicə olunur.",
    },
    "halo+ldopa": {
      en: "They cancel out. L-DOPA raises dopamine, haloperidol blocks the receptor it acts on. This is why typical antipsychotics are avoided in Parkinson's disease.",
      az: "Bir-birini neytrallaşdırır. L-DOPA dopamini artırır, haloperidol isə onun təsir etdiyi reseptoru bloklayır. Buna görə Parkinson xəstəliyində tipik antipsixotiklərdən qaçılır.",
    },
    "cocaine+halo": {
      en: "Dopamine still piles up in the cleft, but the blocked D2 receptors cannot respond to it. The cleft graph goes up while receptor activation stays low.",
      az: "Dopamin yarıqda yenə toplanır, lakin bloklanmış D2 reseptorları ona cavab verə bilmir. Yarıq qrafiki qalxır, reseptor aktivliyi isə aşağı qalır.",
    },
    "amph+halo": {
      en: "Amphetamine still pushes dopamine out, but haloperidol blocks the receptors. Antipsychotics are used to treat amphetamine-induced psychosis for this reason.",
      az: "Amfetamin dopamini yenə xaricə çıxarır, lakin haloperidol reseptorları bloklayır. Buna görə antipsixotiklər amfetaminin yaratdığı psixozun müalicəsində istifadə olunur.",
    },
    "benzo+bicuc": {
      en: "The benzodiazepine has little left to work on: it only boosts GABA that is bound to the receptor, and bicuculline keeps GABA off.",
      az: "Benzodiazepinin təsir edəcəyi az şey qalır: o, yalnız reseptora bağlanmış GABA-nın təsirini gücləndirir, bikukullin isə GABA-nı reseptordan uzaq saxlayır.",
    },
  },
};
