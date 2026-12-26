/**
 * AXON accounts: sign-in (email code or Google) and progress sync.
 * Progress still lives in localStorage, so every page keeps working the way
 * it always has; when a student is signed in, those keys are merged with
 * their copy in Supabase on page load and uploaded a few seconds after
 * every change. Off entirely while axon-auth-config.js has no url/key.
 */
import { SYNC_KEYS, mergeAll, toRemote } from "./axon-merge.js?v=1";

const C = window.AXON_AUTH || {};
export const enabled = Boolean(C.url && C.key);

let sb = null;
async function client() {
  if (!enabled) return null;
  if (sb) return sb;
  const { createClient } = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm");
  sb = createClient(C.url, C.key, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: "pkce" },
  });
  return sb;
}

const rawSet = Storage.prototype.setItem;
const rawRemove = Storage.prototype.removeItem;

function readLocal() {
  const out = {};
  for (const k of SYNC_KEYS) out[k] = localStorage.getItem(k);
  return out;
}

function writeLocal(map) {
  let changed = false;
  for (const [k, v] of Object.entries(map)) {
    if (localStorage.getItem(k) !== v) { rawSet.call(localStorage, k, v); changed = true; }
  }
  return changed;
}

let user = null;
let pushTimer = null;
let pushing = false;

export async function getUser() {
  const c = await client();
  if (!c) return null;
  const { data } = await c.auth.getSession();
  user = data && data.session ? data.session.user : null;
  return user;
}

/** Pull the cloud copy, merge it with this device, save both. */
export async function syncNow() {
  const c = await client();
  if (!c || !(await getUser())) return false;
  const { data, error } = await c.from("progress").select("data").eq("user_id", user.id).maybeSingle();
  if (error) throw error;
  const merged = mergeAll(readLocal(), data ? data.data : null);
  const changed = writeLocal(merged);
  await push();
  return changed;
}

/* Read the cloud copy, merge it with this device, then save the merge to both.
   Merging before every upload means two devices signed in at once never overwrite each other. */
async function push() {
  const c = await client();
  if (!c || !user) return false;
  if (pushing) { schedulePush(); return false; }
  pushing = true;
  try {
    const { data, error } = await c.from("progress").select("data").eq("user_id", user.id).maybeSingle();
    if (error) throw error;
    const merged = mergeAll(readLocal(), data ? data.data : null);
    writeLocal(merged);
    const { error: upErr } = await c.from("progress").upsert({ user_id: user.id, data: toRemote(merged), updated_at: new Date().toISOString() });
    if (upErr) throw upErr;
    return true;
  } catch (e) {
    /* offline: the next change or page load tries again */
    return false;
  } finally {
    pushing = false;
  }
}

function schedulePush() {
  clearTimeout(pushTimer);
  pushTimer = setTimeout(push, 3000);
}

function watchStorage() {
  Storage.prototype.setItem = function (k, v) {
    rawSet.call(this, k, v);
    if (this === window.localStorage && user && SYNC_KEYS.includes(k)) schedulePush();
  };
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden" && pushTimer) { clearTimeout(pushTimer); push(); }
  });
}

export async function sendCode(email) {
  const c = await client();
  const { error } = await c.auth.signInWithOtp({ email, options: { shouldCreateUser: true, emailRedirectTo: location.origin + "/signin.html" } });
  if (error) throw error;
}

export async function verifyCode(email, token) {
  const c = await client();
  const { data, error } = await c.auth.verifyOtp({ email, token, type: "email" });
  if (error) throw error;
  user = data.user;
  return user;
}

export async function signInWithGoogle(next) {
  const c = await client();
  const { error } = await c.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: location.origin + "/signin.html?next=" + encodeURIComponent(next || "brain-bee.html") },
  });
  if (error) throw error;
}

/** Signing out clears this device's copy, so the next person on a shared computer starts clean. */
export async function signOut() {
  const c = await client();
  clearTimeout(pushTimer);
  /* Upload first. If that fails (offline), keep this device's copy so nothing is lost;
     it merges back in at the next sign-in. */
  const saved = user ? await push() : true;
  if (c) await c.auth.signOut().catch(() => {});
  user = null;
  if (saved) for (const k of SYNC_KEYS) rawRemove.call(localStorage, k);
}

export async function deleteAccount() {
  const c = await client();
  const { error } = await c.rpc("delete_my_account");
  if (error) throw error;
  await c.auth.signOut().catch(() => {});
  user = null;
  for (const k of SYNC_KEYS) rawRemove.call(localStorage, k);
}

/* ---------- small account box: <div data-axon-account></div> ---------- */
const T = {
  signedIn: { en: "Signed in as", az: "Daxil olmusunuz:" },
  signOut: { en: "Sign out", az: "Çıxış" },
  signIn: { en: "Sign in to save your progress", az: "İrəliləyişi saxlamaq üçün daxil olun" },
  del: { en: "Delete my account", az: "Hesabımı sil" },
  delAsk: {
    en: "Delete your AXON account and all saved progress? This cannot be undone.",
    az: "AXON hesabınız və bütün saxlanmış irəliləyiş silinsin? Bunu geri qaytarmaq olmaz.",
  },
  delFail: { en: "Could not delete the account. Please write to info@axon.az.", az: "Hesabı silmək alınmadı. Zəhmət olmasa info@axon.az ünvanına yazın." },
};
const lang = () => (document.documentElement.getAttribute("lang") === "az" ? "az" : "en");
const t = (k) => T[k][lang()];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function renderBoxes() {
  document.querySelectorAll("[data-axon-account]").forEach((el) => {
    if (!enabled) { el.hidden = true; return; }
    el.hidden = false;
    const full = el.hasAttribute("data-full");
    if (user) {
      el.innerHTML =
        '<span class="axon-acct__who">' + esc(t("signedIn")) + " <b>" + esc(user.email || "") + "</b></span> " +
        '<button type="button" class="axon-acct__btn" data-act="out">' + esc(t("signOut")) + "</button>" +
        (full ? ' <button type="button" class="axon-acct__btn axon-acct__btn--danger" data-act="del">' + esc(t("del")) + "</button>" : "");
    } else {
      const next = encodeURIComponent((location.pathname.split("/").pop() || "brain-bee.html") + location.search);
      el.innerHTML = '<a class="axon-acct__btn" href="signin.html?next=' + next + '">' + esc(t("signIn")) + "</a>";
    }
  });
}

document.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-axon-account] [data-act]");
  if (!b) return;
  if (b.dataset.act === "out") {
    await signOut();
    location.href = "brain-bee.html";
  } else if (b.dataset.act === "del") {
    if (!confirm(t("delAsk"))) return;
    try {
      await deleteAccount();
      location.href = "brain-bee.html";
    } catch (err) {
      alert(t("delFail"));
    }
  }
});

window.AXON_ACCOUNT = { enabled, getUser, syncNow, sendCode, verifyCode, signInWithGoogle, signOut, deleteAccount, renderBoxes };

if (enabled) {
  watchStorage();
  getUser()
    .then((u) => {
      renderBoxes();
      if (u && !document.documentElement.hasAttribute("data-no-autosync")) return syncNow();
    })
    .then((changed) => {
      if (!changed) return;
      document.dispatchEvent(new CustomEvent("axon:synced"));
      /* this device just received progress from another one: reload once so the page shows it */
      if (!/signin\.html$/.test(location.pathname) && !sessionStorage.getItem("axon_synced_reload")) {
        sessionStorage.setItem("axon_synced_reload", "1");
        location.reload();
      }
    })
    .catch(() => renderBoxes());
  const prev = window.__neyronAfterSetLang;
  window.__neyronAfterSetLang = function () {
    if (typeof prev === "function") prev.apply(this, arguments);
    renderBoxes();
  };
} else {
  renderBoxes();
}
