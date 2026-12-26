/**
 * Renders BB_LESSONS (brain-bee-lessons-data.js) as an index (grouped by
 * part → chapter) or, with ?lesson=<id>, a single lesson. Plain script,
 * same convention as brain-bee-quiz.js — no build step, no ES module.
 *
 * A lesson with an empty `body` is a real roadmap row, not a bug: it is
 * shown disabled on the index and, if reached directly, as an honest
 * "not written yet" state. Never fill it with placeholder text.
 */
(function () {
  var UI = {
    title: { en: "Brain Bee lessons", az: "Brain Bee dərsləri" },
    lead: {
      en: "Short lessons, one chapter at a time. Read first, then practice that chapter — every chapter has a drill.",
      az: "Qısa dərslər, hər dəfə bir fəsil. Əvvəl oxuyun, sonra həmin fəsli məşq edin — hər fəslin məşqi var.",
    },
    notWritten: { en: "Not written yet", az: "Hələ yazılmayıb" },
    figHint: { en: "Swipe sideways to see the whole diagram, or tap to open it full size.", az: "Diaqramın hamısını görmək üçün yana sürüşdürün və ya tam ölçüdə açmaq üçün toxunun." },
    noPractice: {
      en: "No practice content exists for this chapter yet.",
      az: "Bu fəsil üçün hələ məşq materialı yoxdur.",
    },
    sharedDx: {
      en: "Practice for this chapter shares the patient-diagnosis pool — not every case belongs here.",
      az: "Bu fəslin məşqi pasiyent-diaqnoz hovuzunu paylaşır — hər hal buraya aid deyil.",
    },
    highlighted: {
      en: "Lessons for this practice topic are highlighted.",
      az: "Bu məşq mövzusunun dərsləri işarələnib.",
    },
    showAll: { en: "Show all lessons", az: "Bütün dərsləri göstər" },
    practiceThis: { en: "Practice this →", az: "Bunu məşq et →" },
    watchEn: { en: "Watch further (external, English)", az: "Ətraflı bax (xarici, ingiliscə)" },
    watchAz: { en: "Watch further (Azerbaijani)", az: "Ətraflı bax (Azərbaycan dilində)" },
    back: { en: "← All lessons", az: "← Bütün dərslər" },
    notFound: { en: "Lesson not found.", az: "Dərs tapılmadı." },
  };

  var app = document.getElementById("bb-lessons-app");
  var lessons = typeof BB_LESSONS === "undefined" ? [] : BB_LESSONS;

  function lang() {
    return document.documentElement.getAttribute("lang") === "az" ? "az" : "en";
  }

  function pick(value) {
    if (value == null) return "";
    if (typeof value === "object") return value[lang()] || value.en || "";
    return value;
  }

  function t(key) {
    return pick(UI[key]) || key;
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }


  /* Which chapter of Brain Facts (SfN, 2018 edition) each lesson covers. */
  var BF_CH = { 1: ["Brain Basics", "Beyin əsasları"], 2: ["Senses & Perception", "Hisslər və qavrayış"], 3: ["Movement", "Hərəkət"], 4: ["Learning, Memory & Emotions", "Öyrənmə, yaddaş və emosiyalar"], 5: ["Thinking, Planning & Language", "Düşünmə, planlaşdırma və dil"], 6: ["The Developing Brain", "İnkişaf edən beyin"], 7: ["Infant, Child & Adolescent Brain", "Körpə, uşaq və yeniyetmə beyni"], 8: ["Adult & Aging Brain", "Yetkin və qocalan beyin"], 9: ["Brain States", "Beyin halları"], 10: ["The Body in Balance", "Tarazlıqda bədən"], 11: ["Childhood Disorders", "Uşaqlıq pozğunluqları"], 12: ["Psychiatric Disorders", "Psixiatrik pozğunluqlar"], 13: ["Addiction", "Asılılıq"], 14: ["Injury & Illness", "Zədə və xəstəlik"], 15: ["Neurodegenerative Diseases", "Neyrodegenerativ xəstəliklər"], 16: ["Kinds of Research", "Tədqiqat növləri"], 17: ["Solving Human Problems", "İnsan problemlərinin həlli"], 18: ["Neuroscience in Society", "Cəmiyyətdə neyroelm"] };
  var BF_MAP = { "neuron-structure": [1], "neuron-action-potential": [1], "neuron-conduction": [1], "synapse-transmitters": [1], "brain-overview": [1], "cortex-lobes": [1], "diencephalon": [1], "limbic-system": [1, 4], "basal-ganglia": [3], "brainstem": [1], "cranial-nerves": [1, 2], "cerebellum": [3], "white-matter": [1], "neural-development": [6], "critical-periods": [6, 7], "neuroplasticity": [4, 6], "vision": [2], "hearing-balance": [2], "taste-smell-touch-pain": [2], "learning-memory": [4], "language-brain": [5], "movement": [3], "sleep": [9], "attention-emotion": [4, 5], "stress": [10], "aging": [8], "kinds-of-research": [16], "childhood-disorders": [11], "addiction": [13], "degenerative-disorders": [15], "psychiatric-disorders": [12], "injury-illness": [14], "potential-therapies": [17], "neuroethics": [18] };
  function bfHtml(lesson) {
    var chs = BF_MAP[lesson.id]; if (!chs) return "";
    var az = document.documentElement.lang === "az";
    var txt = chs.map(function (c) { return (az ? "Fəsil " + c + ": " : "Chapter " + c + ": ") + BF_CH[c][az ? 1 : 0]; }).join(" · ");
    return '<p class="bb-bf"><span>' + (az ? "Brain Facts kitabında" : "In the Brain Facts book") + ':</span> ' + esc(txt) +
      ' · <a href="https://www.brainfacts.org/book" target="_blank" rel="noopener">' + (az ? "pulsuz PDF" : "free PDF") + " ↗</a></p>";
  }

  function currentLessonId() {
    return new URLSearchParams(location.search).get("lesson");
  }

  function currentModuleId() {
    return new URLSearchParams(location.search).get("module");
  }

  function renderIndex() {
    var moduleFilter = currentModuleId();
    var html =
      '<div class="tag" data-en="Curriculum" data-az="Kurikulum">' + (document.documentElement.lang === "az" ? "Kurikulum" : "Curriculum") + "</div>" +
      '<h1 class="section-title about-title">' + esc(t("title")) + "</h1>" +
      '<p class="section-desc about-lead">' + esc(t("lead")) + "</p>" +
      '<div data-bb-habit="compact"></div>';

    if (moduleFilter) {
      html +=
        '<p class="bb-hint">' +
        esc(t("highlighted")) +
        ' <a href="brain-bee-lessons.html">' +
        esc(t("showAll")) +
        "</a></p>";
    }

    var seenParts = {};
    var seenChapters = {};
    lessons.forEach(function (lesson) {
      var partKey = pick(lesson.part);
      if (!seenParts[partKey]) {
        seenParts[partKey] = true;
        html += '<h2 class="about-block__title" style="margin-top:2rem">' + esc(partKey) + "</h2>";
      }
      var chapterKey = partKey + "::" + pick(lesson.chapterTitle);
      if (!seenChapters[chapterKey]) {
        seenChapters[chapterKey] = true;
        html += '<p class="bb-hint" style="margin-top:0.75rem">' + esc(pick(lesson.chapterTitle)) + "</p>";
        html += '<div class="atlas-choice-grid bb-section-grid">';
      }
      var written = lesson.body && lesson.body.length > 0;
      var cardClass = window.BBProgress
        ? window.BBProgress.cardClass(lesson.id, "atlas-choice-card")
        : "atlas-choice-card";
      if (moduleFilter && lesson.moduleId === moduleFilter) cardClass += " is-lesson-match";
      if (written) {
        html +=
          '<a class="' +
          cardClass +
          '" id="bb-lesson-' +
          esc(lesson.id) +
          '" href="brain-bee-lessons.html?lesson=' +
          esc(lesson.id) +
          '"><h3 class="atlas-choice-card__title">' +
          esc(lesson.chapter) +
          " " +
          esc(pick(lesson.title)) +
          "</h3>";
        if (!lesson.moduleId) {
          html += '<p class="atlas-choice-card__hint">' + esc(t("noPractice")) + "</p>";
        }
        if (window.BBProgress) html += window.BBProgress.cardExtrasHtml(lesson.id);
        html += "</a>";
      } else {
        html +=
          '<div class="atlas-choice-card atlas-choice-card--soon"><h3 class="atlas-choice-card__title">' +
          esc(lesson.chapter) +
          " " +
          esc(pick(lesson.title)) +
          '</h3><p class="atlas-choice-card__hint">' +
          esc(t("notWritten")) +
          "</p></div>";
      }
      var isLastInChapter =
        lessons.indexOf(lesson) === lessons.length - 1 ||
        pick(lessons[lessons.indexOf(lesson) + 1].part) + "::" + pick(lessons[lessons.indexOf(lesson) + 1].chapterTitle) !== chapterKey;
      if (isLastInChapter) html += "</div>";
    });

    app.innerHTML = html;
    var match = app.querySelector(".is-lesson-match");
    if (match) match.scrollIntoView({ block: "center" });
  }

  /* Display-only: break a long paragraph into short chunks of whole
     sentences (~2-3 each). The lesson text itself is unchanged. */
  function sentences(text) {
    var out = [], start = 0, m;
    var re = /[.!?](?=\s+["“(]?[A-ZÀ-ÖØ-ÞÇƏĞİÖŞÜ0-9])/g;
    while ((m = re.exec(text))) {
      var piece = text.slice(start, m.index + 1);
      var word = (piece.match(/(\S+)$/) || [""])[0];
      if (/^(e\.g|i\.e|vs|approx|cf|etc|Dr|St|Mr|Ms|No|Fig|ca)\.$/i.test(word)) continue;
      if (/\.[A-Za-z]\.$/.test(word)) continue;
      out.push(piece.trim());
      start = m.index + 1;
    }
    var rest = text.slice(start).trim();
    if (rest) out.push(rest);
    return out;
  }

  function chunks(text) {
    var words = function (x) { return x.split(/\s+/).filter(Boolean).length; };
    if (words(text) <= 45) return [text];
    var groups = [], cur = [];
    sentences(text).forEach(function (sn) {
      cur.push(sn);
      if (words(cur.join(" ")) >= 30) { groups.push(cur.join(" ")); cur = []; }
    });
    if (cur.length) {
      if (groups.length && words(cur.join(" ")) < 15) groups[groups.length - 1] += " " + cur.join(" ");
      else groups.push(cur.join(" "));
    }
    return groups;
  }

  function bodyHtml(lesson) {
    var html = '<div class="about-block bb-lesson-body">';
    (lesson.body || []).forEach(function (block) {
      if (block.type === "p") {
        chunks(String(pick(block.text) || "")).forEach(function (c) {
          html += "<p>" + esc(c) + "</p>";
        });
      } else if (block.type === "fig") {
        var src = "lesson-figs/" + block.name + (lang() === "az" ? "-az" : "") + ".svg";
        var cap = String(pick(block.caption) || "");
        html +=
          '<figure class="bb-lesson-fig"><a href="' + esc(src) + '" target="_blank" rel="noopener">' +
          '<img src="' + esc(src) + '" alt="' + esc(cap) + '" loading="lazy"></a>' +
          "<figcaption>" + esc(cap) + '<span class="bb-lesson-fig__hint">' + esc(t("figHint")) + "</span></figcaption></figure>";
      }
    });
    html += "</div>";
    return html;
  }

  function seeHtml(lesson) {
    if (!lesson.see) return "";
    return '<p class="bb-hint"><a href="' + esc(lesson.see.href) + '">' + esc(pick(lesson.see)) + "</a></p>";
  }

  function oneVideoHtml(video, summaryKey) {
    if (!video || !video.youtubeId) return "";
    return (
      '<details class="bb-lesson-video"><summary>' +
      esc(t(summaryKey)) +
      '</summary><div class="bb-lesson-video__frame"><iframe src="https://www.youtube-nocookie.com/embed/' +
      esc(video.youtubeId) +
      '" title="' +
      esc(pick(video.title)) +
      '" loading="lazy" allowfullscreen></iframe></div><p class="bb-hint">' +
      esc(pick(video.title)) +
      "</p></details>"
    );
  }

  function videoHtml(lesson) {
    var en = oneVideoHtml(lesson.video, "watchEn");
    var az = oneVideoHtml(lesson.videoAz, "watchAz");
    if (!en && !az) return "";
    if (lang() === "az" && az) return az + en;
    return en + az;
  }

  function practiceHtml(lesson) {
    if (!lesson.moduleId) {
      return '<p class="bb-hint">' + esc(t("noPractice")) + "</p>";
    }
    var note =
      lesson.moduleId === "diagnosis"
        ? '<p class="bb-hint">' + esc(t("sharedDx")) + "</p>"
        : "";
    return (
      note +
      '<div class="bb-actions"><a class="about-action" href="practice.html?module=' +
      esc(lesson.moduleId) +
      '" data-bb-done="' +
      esc(lesson.id) +
      '">' +
      esc(t("practiceThis")) +
      "</a></div>"
    );
  }

  function renderDetail(lesson) {
    if (!lesson) {
      app.innerHTML = '<p class="bb-hint">' + esc(t("notFound")) + '</p><p><a class="about-action about-action--ghost" href="brain-bee-lessons.html">' + esc(t("back")) + "</a></p>";
      return;
    }
    var html =
      '<div class="tag">' + esc(pick(lesson.part)) + " · " + esc(pick(lesson.chapterTitle)) + "</div>" +
      '<h1 class="section-title about-title">' + esc(lesson.chapter) + " " + esc(pick(lesson.title)) + "</h1>" + bfHtml(lesson);

    if (lesson.body && lesson.body.length) {
      html += bodyHtml(lesson) + seeHtml(lesson) + videoHtml(lesson) +
        '<div id="bb-lesson-check" data-lesson="' + esc(lesson.id) + '"></div>' + practiceHtml(lesson);
    } else {
      html += '<p class="bb-hint">' + esc(t("notWritten")) + "</p>";
    }
    html += '<p><a class="about-action about-action--ghost" href="brain-bee-lessons.html">' + esc(t("back")) + "</a></p>";
    app.innerHTML = html;
    if (window.AXON_lessonCheck) window.AXON_lessonCheck();
  }

  function render() {
    var id = currentLessonId();
    if (id) {
      var lesson = lessons.filter(function (l) {
        return l.id === id;
      })[0];
      if (lesson && window.BBProgress) window.BBProgress.markLessonOpened(lesson.id);
      renderDetail(lesson);
    } else {
      renderIndex();
    }
    if (window.BBProgress) window.BBProgress.mount();
  }

  window.__neyronAfterSetLang = render;
  app.addEventListener("click", function (e) {
    var link = e.target.closest("a[data-bb-done]");
    if (!link || !window.BBProgress) return;
    window.BBProgress.markLessonDone(link.getAttribute("data-bb-done"));
  });
  render();
})();
