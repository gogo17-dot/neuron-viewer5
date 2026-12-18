var EXAM_LENGTH = 50;
var EXAM_SECONDS = 25 * 60;

var T = {
  intro: {
    en: "Fifty questions drawn at random from the whole bank, twenty-five minutes on the clock, and no feedback until you finish. Move freely between questions and change answers while time remains.",
    az: "Bütün bankdan təsadüfi seçilmiş əlli sual, saatda iyirmi beş dəqiqə və bitirənə qədər heç bir geri bildirim. Vaxt qaldıqca suallar arasında sərbəst gəzin və cavabları dəyişin.",
  },
  start: { en: "Start exam", az: "İmtahana başla" },
  q: { en: "Question", az: "Sual" },
  of: { en: "of", az: "/" },
  answered: { en: "answered", az: "cavablandı" },
  back: { en: "Back", az: "Geri" },
  next: { en: "Next", az: "Növbəti" },
  finish: { en: "Finish", az: "Bitir" },
  finishAsk: {
    en: "Finish the exam and see your score?",
    az: "İmtahanı bitirib nəticəni görmək istəyirsiniz?",
  },
  timeUp: { en: "Time is up. The exam was submitted automatically.", az: "Vaxt bitdi. İmtahan avtomatik təhvil verildi." },
  result: { en: "Result", az: "Nəticə" },
  breakdown: { en: "By topic", az: "Mövzular üzrə" },
  mistakes: { en: "What you missed", az: "Səhv etdikləriniz" },
  correctIs: { en: "Correct answer", az: "Düzgün cavab" },
  yourAnswer: { en: "Your answer", az: "Sizin cavabınız" },
  blank: { en: "left blank", az: "boş buraxıldı" },
  again: { en: "New exam", az: "Yeni imtahan" },
  perfect: { en: "Nothing missed. Every question correct.", az: "Səhv yoxdur. Bütün suallar düzgündür." },
  resumeTitle: { en: "Unfinished exam", az: "Bitməmiş imtahan" },
  resumeText: {
    en: "You left an exam part-way through. The clock kept running while you were away.",
    az: "İmtahanı yarımçıq qoymusunuz. Siz yoxkən saat işləməyə davam edib.",
  },
  left: { en: "left", az: "qalıb" },
  resume: { en: "Resume", az: "Davam et" },
  discard: { en: "Start over", az: "Yenidən başla" },
  history: { en: "Your exams", az: "İmtahanlarınız" },
  best: { en: "Best", az: "Ən yaxşı" },
  last: { en: "Last", az: "Sonuncu" },
  attempts: { en: "Attempts", az: "Cəhdlər" },
  newBest: { en: "New personal best!", az: "Yeni şəxsi rekord!" },
  vsLast: { en: "vs last exam", az: "əvvəlki imtahana görə" },
  practise: { en: "Practise", az: "Məşq et" },
  share: { en: "Share result", az: "Nəticəni paylaş" },
  shareMade: { en: "Image saved. Post it to your story and tag @axon.azerbaijan.", az: "Şəkil yadda saxlandı. Story-də paylaş və @axon.azerbaijan-ı etiketlə." },
  cardKicker: { en: "BRAIN BEE MOCK EXAM", az: "BRAIN BEE SINAQ İMTAHANI" },
  cardTime: { en: "min", az: "dəq" },
  cardBest: { en: "Strongest topics", az: "Ən güclü mövzular" },
  cardCta: { en: "How many can you get?", az: "Sən neçə toplaya bilərsən?" },
  weakest: {
    en: "Weakest topics first — take those into the practice drills.",
    az: "Ən zəif mövzular əvvəldədir — onları məşq tapşırıqlarına aparın.",
  },
};

var state = "intro";
var deck = [];
var answers = [];
var qi = 0;
var remaining = EXAM_SECONDS;
var ticker = null;
var autoSubmitted = false;
var endAt = 0;
var usedSecs = 0;
var lastResult = null;

var RUN_KEY = "axon_exam_run_v1";
var HIST_KEY = "axon_exam_history_v1";

function readJson(key, fallback) {
  try {
    var raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}
function writeJson(key, val) {
  try {
    if (val == null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(val));
  } catch (e) {}
}

// The run in progress is saved after every answer, so leaving the page (or a
// phone locking) loses nothing. The clock is wall-clock time, so it keeps
// running while the student is away, as it would in the exam hall.
function saveRun() {
  if (state !== "running") return;
  writeJson(RUN_KEY, {
    ids: deck.map(function (it) {
      return it.q.id;
    }),
    orders: deck.map(function (it) {
      return it.order;
    }),
    answers: answers,
    qi: qi,
    endAt: endAt,
  });
}

function loadRun() {
  var run = readJson(RUN_KEY, null);
  if (!run || !run.ids || typeof BB_QUESTIONS === "undefined") return null;
  var byId = {};
  BB_QUESTIONS.forEach(function (q) {
    byId[q.id] = q;
  });
  var items = [];
  for (var i = 0; i < run.ids.length; i++) {
    var q = byId[run.ids[i]];
    var order = run.orders[i];
    if (!q || !order || order.length !== q.choices.length) return null;
    items.push({ q: q, order: order, correct: order.indexOf(q.answer) });
  }
  return { deck: items, answers: run.answers || [], qi: run.qi || 0, endAt: run.endAt || 0 };
}

function history() {
  var h = readJson(HIST_KEY, []);
  return Array.isArray(h) ? h : [];
}

function t(key) {
  return BB.loc(T[key]);
}

function root() {
  return document.getElementById("bb-exam");
}

function clock(secs) {
  var m = Math.floor(secs / 60);
  var s = secs % 60;
  return m + ":" + (s < 10 ? "0" + s : s);
}

function startExam() {
  deck = BB.deckFrom(BB_QUESTIONS).slice(0, EXAM_LENGTH);
  answers = deck.map(function () {
    return null;
  });
  qi = 0;
  endAt = Date.now() + EXAM_SECONDS * 1000;
  remaining = EXAM_SECONDS;
  autoSubmitted = false;
  lastResult = null;
  state = "running";
  saveRun();
  stopTicker();
  ticker = window.setInterval(tick, 1000);
  render();
}

function resumeRun(run) {
  deck = run.deck;
  answers = deck.map(function (_, i) {
    return run.answers[i] == null ? null : run.answers[i];
  });
  qi = Math.min(Math.max(0, run.qi), deck.length - 1);
  endAt = run.endAt;
  autoSubmitted = false;
  lastResult = null;
  state = "running";
  remaining = Math.max(0, Math.round((endAt - Date.now()) / 1000));
  if (remaining <= 0) {
    autoSubmitted = true;
    finish();
    return;
  }
  stopTicker();
  ticker = window.setInterval(tick, 1000);
  render();
}

function stopTicker() {
  if (ticker) {
    window.clearInterval(ticker);
    ticker = null;
  }
}

function tick() {
  remaining = Math.max(0, Math.round((endAt - Date.now()) / 1000));
  if (remaining <= 0) {
    remaining = 0;
    autoSubmitted = true;
    finish();
    return;
  }
  var el = document.getElementById("bb-timer");
  if (el) el.textContent = clock(remaining);
}

function finish() {
  stopTicker();
  deck.forEach(function (item, i) {
    if (answers[i] != null) BB.record(item.q.id, answers[i] === item.correct);
  });
  usedSecs = Math.min(EXAM_SECONDS, EXAM_SECONDS - Math.max(0, Math.round((endAt - Date.now()) / 1000)));
  var r = scoreRun();
  var past = history();
  var prevBest = past.reduce(function (m, h) {
    return Math.max(m, h.score / h.total);
  }, -1);
  var prev = past.length ? past[past.length - 1] : null;
  lastResult = {
    score: r.score,
    total: deck.length,
    newBest: past.length > 0 && r.score / deck.length > prevBest,
    delta: prev ? Math.round((r.score / deck.length - prev.score / prev.total) * deck.length) : null,
  };
  past.push({ at: Date.now(), score: r.score, total: deck.length, secs: usedSecs });
  writeJson(HIST_KEY, past.slice(-30));
  writeJson(RUN_KEY, null);
  state = "done";
  render();
}

function scoreRun() {
  var score = 0;
  var bySub = {};
  var missed = [];
  deck.forEach(function (item, i) {
    var sub = item.q.sub;
    if (!bySub[sub]) bySub[sub] = { right: 0, total: 0 };
    bySub[sub].total += 1;
    if (answers[i] === item.correct) {
      score += 1;
      bySub[sub].right += 1;
    } else {
      missed.push({ item: item, given: answers[i] });
    }
  });
  return { score: score, bySub: bySub, missed: missed };
}

function answeredCount() {
  return answers.filter(function (a) {
    return a != null;
  }).length;
}

function historyHtml() {
  var h = history();
  if (!h.length) return "";
  var best = h.reduce(function (m, x) {
    return x.score / x.total > m.score / m.total ? x : m;
  }, h[0]);
  var last = h[h.length - 1];
  var html = '<article class="bb-panel"><h2 class="bb-panel__title">' + BB.esc(t("history")) + "</h2>";
  html += '<div class="bb-exam-stats">';
  html += '<p><span class="bb-exam-stats__k">' + BB.esc(t("best")) + '</span><span class="bb-exam-stats__v">' + best.score + " / " + best.total + "</span></p>";
  html += '<p><span class="bb-exam-stats__k">' + BB.esc(t("last")) + '</span><span class="bb-exam-stats__v">' + last.score + " / " + last.total + "</span></p>";
  html += '<p><span class="bb-exam-stats__k">' + BB.esc(t("attempts")) + '</span><span class="bb-exam-stats__v">' + h.length + "</span></p>";
  html += "</div>";
  var recent = h.slice(-12);
  html += '<div class="bb-exam-trend" role="img" aria-label="' + BB.esc(recent.map(function (x) {
    return x.score + "/" + x.total;
  }).join(", ")) + '">';
  recent.forEach(function (x, i) {
    var pct = Math.round((x.score / x.total) * 100);
    html += '<span class="bb-exam-trend__bar' + (i === recent.length - 1 ? " is-last" : "") + '" style="height:' + Math.max(4, pct) + '%" title="' + x.score + " / " + x.total + '"></span>';
  });
  html += "</div></article>";
  return html;
}

function renderIntro() {
  var html = "";
  var run = loadRun();
  if (run) {
    var left = Math.max(0, Math.round((run.endAt - Date.now()) / 1000));
    var done = run.answers.filter(function (a) {
      return a != null;
    }).length;
    html += '<article class="bb-panel bb-exam-resume"><h2 class="bb-panel__title">' + BB.esc(t("resumeTitle")) + "</h2>";
    html += '<p class="bb-panel__text">' + BB.esc(t("resumeText")) + "</p>";
    html += '<p class="bb-panel__text"><strong>' + done + " / " + run.deck.length + "</strong> " + BB.esc(t("answered")) + " · <strong>" + clock(left) + "</strong> " + BB.esc(t("left")) + "</p>";
    html += '<div class="bb-actions"><button type="button" class="about-action" id="bb-exam-resume">' + BB.esc(t("resume")) + '</button><button type="button" class="about-action about-action--ghost" id="bb-exam-discard">' + BB.esc(t("discard")) + "</button></div></article>";
  } else {
    html += '<article class="bb-panel"><p class="bb-panel__text">' + BB.esc(t("intro")) + "</p>";
    html +=
      '<div class="bb-actions"><button type="button" class="about-action" id="bb-exam-start">' +
      BB.esc(t("start")) +
      "</button></div></article>";
  }
  html += historyHtml();
  root().innerHTML = html;
  var startBtn = document.getElementById("bb-exam-start");
  if (startBtn) startBtn.addEventListener("click", startExam);
  var res = document.getElementById("bb-exam-resume");
  if (res)
    res.addEventListener("click", function () {
      var r = loadRun();
      if (r) resumeRun(r);
      else render();
    });
  var dis = document.getElementById("bb-exam-discard");
  if (dis)
    dis.addEventListener("click", function () {
      writeJson(RUN_KEY, null);
      startExam();
    });
}

function renderRunning() {
  var item = deck[qi];
  var q = item.q;
  var html = "";

  html +=
    '<div class="bb-toolbar"><p class="bb-score">' +
    BB.esc(t("q")) +
    " " +
    (qi + 1) +
    " " +
    BB.esc(t("of")) +
    " " +
    deck.length +
    '</p><p class="bb-score bb-score--muted"><span class="bb-score__n">' +
    answeredCount() +
    " / " +
    deck.length +
    "</span> " +
    BB.esc(t("answered")) +
    '</p><p class="bb-score bb-clock"><span class="bb-score__n" id="bb-timer">' +
    clock(remaining) +
    "</span></p></div>";

  html += '<p class="bb-quiz-q">' + BB.esc(BB.loc(q.q)) + "</p>";
  html += '<div class="bb-choice-list">';
  item.order.forEach(function (originalIndex, displayIndex) {
    html +=
      '<button type="button" class="bb-choice' +
      (answers[qi] === displayIndex ? " is-on" : "") +
      '" data-i="' +
      displayIndex +
      '">' +
      BB.esc(BB.loc(q.choices[originalIndex])) +
      "</button>";
  });
  html += "</div>";

  html += '<div class="bb-actions">';
  if (qi > 0) {
    html += '<button type="button" class="about-action about-action--ghost" id="bb-exam-back">' + BB.esc(t("back")) + "</button>";
  }
  if (qi < deck.length - 1) {
    html += '<button type="button" class="about-action" id="bb-exam-next">' + BB.esc(t("next")) + "</button>";
  }
  html += '<button type="button" class="about-action" id="bb-exam-finish">' + BB.esc(t("finish")) + "</button>";
  html += "</div>";

  root().innerHTML = html;

  root().querySelectorAll(".bb-choice").forEach(function (btn) {
    btn.addEventListener("click", function () {
      answers[qi] = parseInt(btn.getAttribute("data-i"), 10);
      saveRun();
      render();
    });
  });
  var back = document.getElementById("bb-exam-back");
  if (back) {
    back.addEventListener("click", function () {
      qi -= 1;
      saveRun();
      render();
    });
  }
  var next = document.getElementById("bb-exam-next");
  if (next) {
    next.addEventListener("click", function () {
      qi += 1;
      saveRun();
      render();
    });
  }
  document.getElementById("bb-exam-finish").addEventListener("click", function () {
    if (!window.confirm(t("finishAsk"))) return;
    finish();
  });
}

function renderDone() {
  var r = scoreRun();
  var score = r.score;
  var bySub = r.bySub;
  var missed = r.missed;

  var html = "";
  if (autoSubmitted) html += '<p class="bb-hint">' + BB.esc(t("timeUp")) + "</p>";
  if (lastResult && lastResult.newBest) html += '<p class="bb-exam-best">' + BB.esc(t("newBest")) + "</p>";

  html +=
    '<div class="bb-toolbar"><p class="bb-score">' +
    BB.esc(t("result")) +
    ' <span class="bb-score__n">' +
    score +
    " / " +
    deck.length +
    '</span></p><p class="bb-score bb-score--muted"><span class="bb-score__n">' +
    Math.round((score / deck.length) * 100) +
    "%</span></p>" +
    (lastResult && lastResult.delta
      ? '<p class="bb-score bb-score--muted"><span class="bb-score__n">' + (lastResult.delta > 0 ? "+" : "") + lastResult.delta + "</span> " + BB.esc(t("vsLast")) + "</p>"
      : "") +
    "</div>";

  html +=
    '<div class="bb-actions bb-exam-share"><button type="button" class="about-action" id="bb-exam-share">' +
    BB.esc(t("share")) +
    '</button><p class="bb-hint" id="bb-exam-share-msg" role="status"></p></div>';

  var subs = Object.keys(bySub).sort(function (a, b) {
    return bySub[a].right / bySub[a].total - bySub[b].right / bySub[b].total;
  });
  html += '<article class="bb-panel"><h2 class="bb-panel__title">' + BB.esc(t("breakdown")) + "</h2>";
  html += '<p class="bb-panel__text">' + BB.esc(t("weakest")) + "</p>";
  html += '<ul class="bb-breakdown">';
  subs.forEach(function (sub) {
    var row = bySub[sub];
    var pct = Math.round((row.right / row.total) * 100);
    html +=
      '<li class="bb-breakdown__row"><a class="bb-breakdown__name bb-link" href="brain-bee.html?sub=' +
      encodeURIComponent(sub) +
      '#bb-quiz" title="' +
      BB.esc(t("practise")) +
      '">' +
      BB.esc(BB.loc(BB.subLabel(sub))) +
      " →</a>" +
      '<span class="bb-breakdown__bar" aria-hidden="true"><span style="width:' +
      pct +
      '%"></span></span><span class="bb-breakdown__n">' +
      row.right +
      " / " +
      row.total +
      "</span></li>";
  });
  html += "</ul></article>";

  html += '<article class="bb-panel"><h2 class="bb-panel__title">' + BB.esc(t("mistakes")) + "</h2>";
  if (!missed.length) {
    html += '<p class="bb-panel__text">' + BB.esc(t("perfect")) + "</p>";
  } else {
    missed.forEach(function (entry) {
      var q = entry.item.q;
      var rightText = BB.loc(q.choices[q.answer]);
      var givenText =
        entry.given == null ? t("blank") : BB.loc(q.choices[entry.item.order[entry.given]]);
      html += '<div class="bb-missed">';
      html += '<p class="bb-missed__q">' + BB.esc(BB.loc(q.q)) + "</p>";
      html +=
        '<p class="bb-missed__line"><span class="bb-missed__tag">' +
        BB.esc(t("correctIs")) +
        "</span> " +
        BB.esc(rightText) +
        "</p>";
      html +=
        '<p class="bb-missed__line bb-missed__line--dim"><span class="bb-missed__tag">' +
        BB.esc(t("yourAnswer")) +
        "</span> " +
        BB.esc(givenText) +
        "</p>";
      html += '<p class="bb-missed__why">' + BB.whyHtml(BB.loc(q.why)) + "</p>";
      if (q.see) {
        html +=
          '<p class="bb-see"><a class="bb-link" href="' +
          BB.esc(q.see.href) +
          '">' +
          BB.esc(BB.loc(q.see)) +
          "</a></p>";
      }
      html += "</div>";
    });
  }
  html += "</article>";

  html +=
    '<div class="bb-actions"><button type="button" class="about-action" id="bb-exam-again">' +
    BB.esc(t("again")) +
    "</button></div>";

  root().innerHTML = html;
  document.getElementById("bb-exam-again").addEventListener("click", startExam);
  document.getElementById("bb-exam-share").addEventListener("click", function () {
    shareCard(score, deck.length, bySub);
  });
}

/* ---------- Result card (1080×1350 PNG for an Instagram story or post) ---------- */

function loadImg(src) {
  return new Promise(function (res) {
    var im = new Image();
    im.onload = function () {
      res(im);
    };
    im.onerror = function () {
      res(null);
    };
    im.src = src;
  });
}

function drawCard(score, total, bySub) {
  var W = 1080;
  var H = 1350;
  var c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  var x = c.getContext("2d");
  var green = "#00ff8c";
  var text = "#e6f7ef";
  var dim = "rgba(200,240,224,0.72)";
  var serif = "'Cormorant Garamond', Georgia, serif";
  var sans = "Inter, system-ui, sans-serif";
  var fonts = [
    "700 260px 'Cormorant Garamond'",
    "700 52px 'Cormorant Garamond'",
    "600 26px Inter",
    "400 30px Inter",
    "700 38px Inter",
  ];
  var ready = document.fonts && document.fonts.load
    ? Promise.all(fonts.map(function (f) {
        return document.fonts.load(f, "Qəğ0123456789");
      })).catch(function () {})
    : Promise.resolve();
  return Promise.all([ready, loadImg("logo-light.png")]).then(function (res) {
    var logo = res[1];
    x.fillStyle = "#020810";
    x.fillRect(0, 0, W, H);
    // axon line with myelin segments
    x.strokeStyle = "rgba(0,255,140,0.14)";
    x.lineWidth = 2;
    x.beginPath();
    x.moveTo(-40, 1080);
    x.bezierCurveTo(260, 1000, 420, 1160, 660, 1100);
    x.bezierCurveTo(860, 1050, 980, 1010, 1120, 1040);
    x.stroke();

    var pad = 140;
    var top = 165;
    if (logo) x.drawImage(logo, pad, top - 8, 56, 56);
    x.fillStyle = green;
    x.font = "700 52px " + serif;
    x.textBaseline = "middle";
    x.fillText("AXON", pad + (logo ? 74 : 0), top + 20);

    x.textBaseline = "alphabetic";
    x.fillStyle = dim;
    x.font = "600 26px " + sans;
    var kick = t("cardKicker");
    var lx = pad;
    for (var i = 0; i < kick.length; i++) {
      x.fillText(kick[i], lx, top + 150);
      lx += x.measureText(kick[i]).width + 5;
    }

    x.fillStyle = green;
    x.font = "700 260px " + serif;
    var big = String(score);
    x.fillText(big, pad - 6, top + 390);
    var bw = x.measureText(big).width;
    x.fillStyle = text;
    x.font = "700 120px " + serif;
    x.fillText("/ " + total, pad + bw + 16, top + 390);

    x.fillStyle = dim;
    x.font = "400 30px " + sans;
    var mins = Math.max(1, Math.round(usedSecs / 60));
    x.fillText(Math.round((score / total) * 100) + "%  ·  " + mins + " " + t("cardTime"), pad, top + 450);

    // strongest topics (at least 2 questions), up to 3
    var rows = Object.keys(bySub)
      .filter(function (s) {
        return bySub[s].total >= 2 && bySub[s].right > 0;
      })
      .sort(function (a, b) {
        return bySub[b].right / bySub[b].total - bySub[a].right / bySub[a].total || bySub[b].total - bySub[a].total;
      })
      .slice(0, 3);
    var y = top + 560;
    if (rows.length) {
      x.fillStyle = dim;
      x.font = "600 22px " + sans;
      x.fillText(t("cardBest").toLocaleUpperCase(BB.lang && BB.lang() === "az" ? "az" : "en"), pad, y);
      y += 46;
      rows.forEach(function (s) {
        var r = bySub[s];
        x.fillStyle = text;
        x.font = "400 30px " + sans;
        x.fillText(BB.loc(BB.subLabel(s)), pad, y);
        x.textAlign = "right";
        x.fillStyle = green;
        x.font = "700 30px " + sans;
        x.fillText(r.right + " / " + r.total, W - pad, y);
        x.textAlign = "left";
        y += 18;
        x.fillStyle = "rgba(200,240,224,0.16)";
        x.fillRect(pad, y, W - 2 * pad, 8);
        x.fillStyle = green;
        x.fillRect(pad, y, (W - 2 * pad) * (r.right / r.total), 8);
        y += 58;
      });
    }

    var fy = H - 165;
    x.fillStyle = "rgba(200,240,224,0.16)";
    x.fillRect(pad, fy - 70, W - 2 * pad, 1);
    x.fillStyle = text;
    x.font = "400 30px " + sans;
    x.fillText(t("cardCta"), pad, fy);
    x.textAlign = "right";
    x.fillStyle = green;
    x.font = "700 38px " + sans;
    x.fillText("axon.az", W - pad, fy);
    x.textAlign = "left";
    return c;
  });
}

function shareCard(score, total, bySub) {
  var msg = document.getElementById("bb-exam-share-msg");
  drawCard(score, total, bySub).then(function (c) {
    c.toBlob(function (blob) {
      if (!blob) return;
      var name = "axon-brain-bee-" + score + "-of-" + total + ".png";
      var file = typeof File === "function" ? new File([blob], name, { type: "image/png" }) : null;
      if (window.goatcounter && window.goatcounter.count) {
        try {
          window.goatcounter.count({ path: "exam-share-" + score + "of" + total, title: "Exam share", event: true });
        } catch (e) {}
      }
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], text: t("cardCta") + " axon.az/brain-bee-exam.html" }).catch(function () {});
        return;
      }
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 4000);
      if (msg) msg.textContent = t("shareMade");
    }, "image/png");
  });
}

function render() {
  if (!root()) return;
  if (state === "intro") return renderIntro();
  if (state === "running") return renderRunning();
  return renderDone();
}

window.__neyronAfterSetLang = function () {
  render();
};

function boot() {
  var run = loadRun();
  if (run && run.endAt <= Date.now()) {
    resumeRun(run);
    return;
  }
  render();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
