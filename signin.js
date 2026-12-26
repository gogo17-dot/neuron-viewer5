import "/axon-account.js?v=2";

const A = window.AXON_ACCOUNT;
const C = window.AXON_AUTH || {};
const $ = (id) => document.getElementById(id);

const T = {
  badEmail: { en: "Please type a valid email address.", az: "Zəhmət olmasa düzgün e-poçt ünvanı yazın." },
  needAge: { en: "Please confirm you are 13 or older.", az: "Zəhmət olmasa 13 yaşınız olduğunu təsdiqləyin." },
  sending: { en: "Sending…", az: "Göndərilir…" },
  codeFor: { en: "Enter the code we sent to {e}", az: "{e} ünvanına göndərdiyimiz kodu yazın" },
  checkSpam: { en: "It can take a minute. Check your spam folder too.", az: "Bir dəqiqə çəkə bilər. Spam qovluğunu da yoxlayın." },
  tooMany: { en: "Too many tries. Wait a minute and try again.", az: "Çox cəhd oldu. Bir dəqiqə gözləyib yenidən cəhd edin." },
  sendFail: { en: "Couldn't send a code to that address. Check it and try again.", az: "Bu ünvana kod göndərmək alınmadı. Yoxlayıb yenidən cəhd edin." },
  badCode: { en: "That code didn't work. Check it, or send a new one.", az: "Bu kod işləmədi. Yoxlayın və ya yenisini göndərin." },
  saving: { en: "Signed in. Saving your progress…", az: "Daxil oldunuz. İrəliləyişiniz saxlanılır…" },
  who: { en: "You're signed in as {e}.", az: "{e} kimi daxil olmusunuz." },
};
const lang = () => (document.documentElement.getAttribute("lang") === "az" ? "az" : "en");
const t = (k, e) => T[k][lang()].replace("{e}", e || "");

function safeNext() {
  const raw = new URLSearchParams(location.search).get("next") || "brain-bee.html";
  if (/^[a-z0-9][a-z0-9\-_.\/]*\.html([?#].*)?$/i.test(raw) && raw.indexOf("//") < 0) return raw;
  return "brain-bee.html";
}
const next = safeNext();

function show(id) {
  for (const s of ["si-off", "si-in", "si-email", "si-code", "si-down"]) $(s).hidden = s !== id;
}
function msg(el, key, isErr, extra) {
  const m = $(el);
  m.textContent = key ? t(key, extra) : "";
  m.classList.toggle("is-err", Boolean(isErr));
}

let email = "";
let stage = "";

async function finish() {
  show("si-code");
  msg("si-msg-2", "saving");
  try { await A.syncNow(); } catch (e) { /* progress uploads on the next page */ }
  location.replace(next);
}

function isDown(err) {
  const s = err && (err.status || err.code);
  return !s || s >= 500 || err.name === "TypeError" || /fetch|network/i.test(String(err && err.message));
}

async function start() {
  $("si-off-go").href = next;
  $("si-in-go").href = next;
  if (!A || !A.enabled) { show("si-off"); return; }
  $("si-google-wrap").hidden = !C.google;
  let user = null;
  try { user = await A.getUser(); } catch (e) { /* fall through to the form */ }
  if (user) {
    if (new URLSearchParams(location.search).has("code")) return finish(); // back from Google
    stage = "in";
    $("si-in-who").textContent = t("who", user.email);
    show("si-in");
    return;
  }
  stage = "email";
  show("si-email");
}

$("si-email").addEventListener("submit", async (e) => {
  e.preventDefault();
  email = $("si-email-input").value.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return msg("si-msg-1", "badEmail", true);
  if (!$("si-age").checked) return msg("si-msg-1", "needAge", true);
  $("si-send").disabled = true;
  msg("si-msg-1", "sending");
  try {
    await A.sendCode(email);
    stage = "code";
    $("si-code-label").textContent = t("codeFor", email);
    msg("si-msg-2", "checkSpam");
    show("si-code");
    $("si-code-input").focus();
  } catch (err) {
    if ((err && err.status) === 429) msg("si-msg-1", "tooMany", true);
    else if (isDown(err)) show("si-down");
    else msg("si-msg-1", "sendFail", true);
  } finally {
    $("si-send").disabled = false;
  }
});

$("si-code").addEventListener("submit", async (e) => {
  e.preventDefault();
  const code = $("si-code-input").value.replace(/\D/g, "");
  if (code.length < 6) return msg("si-msg-2", "badCode", true);
  $("si-verify").disabled = true;
  try {
    await A.verifyCode(email, code);
    await finish();
  } catch (err) {
    if (isDown(err)) show("si-down");
    else msg("si-msg-2", "badCode", true);
  } finally {
    $("si-verify").disabled = false;
  }
});

$("si-back").addEventListener("click", () => {
  stage = "email";
  $("si-code-input").value = "";
  msg("si-msg-1", "");
  show("si-email");
});

$("si-google").addEventListener("click", async () => {
  if (!$("si-age").checked) return msg("si-msg-1", "needAge", true);
  try { await A.signInWithGoogle(next); } catch (err) { show("si-down"); }
});

$("si-guest").addEventListener("click", () => {
  try { localStorage.setItem("axon_guest_until", String(Date.now() + 24 * 3600 * 1000)); } catch (e) {}
  location.replace(next);
});

const prev = window.__neyronAfterSetLang;
window.__neyronAfterSetLang = function () {
  if (typeof prev === "function") prev.apply(this, arguments);
  if (stage === "code") $("si-code-label").textContent = t("codeFor", email);
};

start();
