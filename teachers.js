/* AXON teachers page: share message in the current language, with copy button. */
(function () {
  var MSG = {
    en: "Preparing for the Brain Bee? AXON is a free site with practice questions, a timed mock exam, 3D brain atlases, neurohistology slides and patient cases for every round. No sign-up needed.\n\nStart here: https://axon.az/brain-bee.html",
    az: "Brain Bee-yə hazırlaşırsan? AXON hər tur üçün məşq sualları, vaxtla sınaq imtahanı, 3D beyin atlasları, neyrohistologiya preparatları və xəstə halları olan pulsuz saytdır. Qeydiyyat lazım deyil.\n\nBuradan başla: https://axon.az/brain-bee.html",
  };
  var box = document.getElementById("tc-msg");
  var btn = document.getElementById("tc-copy");
  if (!box || !btn) return;
  function lang() { return document.documentElement.lang === "az" ? "az" : "en"; }
  function render() { box.textContent = MSG[lang()]; }
  btn.addEventListener("click", function () {
    var text = MSG[lang()];
    var done = function () {
      var old = btn.textContent;
      btn.textContent = lang() === "az" ? "Kopyalandı ✓" : "Copied ✓";
      setTimeout(function () { btn.textContent = old; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { fallback(text); done(); });
    else { fallback(text); done(); }
  });
  function fallback(text) {
    var ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "absolute"; ta.style.left = "-9999px";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }
  var prev = window.__neyronAfterSetLang;
  window.__neyronAfterSetLang = function (l) { if (typeof prev === "function") prev(l); render(); };
  render();
})();
