/**
 * Merging two copies of a student's progress (this device + the cloud) so
 * nothing is lost: answer logs are combined, best scores keep the higher one,
 * per-question schedules keep the copy with more history. Pure functions,
 * no storage access, so they can be tested on their own.
 */
export const SYNC_KEYS = [
  "bb_practice_attempts",
  "bb_practice_reviews",
  "bb_habit",
  "neyron_bb_progress",
  "axon_exam_history_v1",
  "axon_histo_best",
  "axon_histo_misses",
  "axon_lezyon_best",
  "neyron_bb_live_best",
  "axon_spec_best",
  "axon_cs_best",
  "axon_slab_best",
];

function parse(raw) {
  if (raw == null || raw === "") return null;
  try {
    return JSON.parse(raw);
  } catch (e) {
    return raw;
  }
}

function num(v) {
  const n = typeof v === "number" ? v : parseFloat(v);
  return isNaN(n) ? 0 : n;
}

function unionBy(a, b, keyOf, sortKey) {
  const map = new Map();
  for (const x of [...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])]) {
    if (!x || typeof x !== "object") continue;
    const k = keyOf(x);
    if (!map.has(k)) map.set(k, x);
  }
  const out = [...map.values()];
  if (sortKey) out.sort((x, y) => String(sortKey(x)).localeCompare(String(sortKey(y))));
  return out;
}

function reviewWeight(r) {
  return r ? num(r.repetitions) + num(r.lapses) : -1;
}

function mergeReviews(a, b) {
  const out = { ...(a || {}) };
  for (const [id, r] of Object.entries(b || {})) {
    const mine = out[id];
    if (!mine) { out[id] = r; continue; }
    const wa = reviewWeight(mine), wb = reviewWeight(r);
    if (wb > wa || (wb === wa && String(r.dueDate) > String(mine.dueDate))) out[id] = r;
  }
  return out;
}

function mergeMaxMap(a, b) {
  const out = { ...(a || {}) };
  for (const [k, v] of Object.entries(b || {})) out[k] = Math.max(num(out[k]), num(v));
  return out;
}

function mergeHabit(a, b) {
  if (!a) return b;
  if (!b) return a;
  const later = String(b.lastDay || "") > String(a.lastDay || "") ? b : a;
  const out = { ...a, ...b, ...later };
  out.best = Math.max(num(a.best), num(b.best));
  out.bestDayCorrect = Math.max(num(a.bestDayCorrect), num(b.bestDayCorrect));
  out.opened = mergeMaxMap(a.opened, b.opened);
  out.done = mergeMaxMap(a.done, b.done);
  const lessonFrom = num(b.lastLessonAt) > num(a.lastLessonAt) ? b : a;
  out.lastLessonId = lessonFrom.lastLessonId || "";
  out.lastLessonAt = num(lessonFrom.lastLessonAt);
  const dayFrom = String(b.todayCorrectDay || "") > String(a.todayCorrectDay || "") ? b
    : String(a.todayCorrectDay || "") > String(b.todayCorrectDay || "") ? a
    : (num(b.todayCorrect) > num(a.todayCorrect) ? b : a);
  out.todayCorrectDay = dayFrom.todayCorrectDay || "";
  out.todayCorrect = num(dayFrom.todayCorrect);
  return out;
}

function mergeRecords(a, b) {
  const out = { ...(a || {}) };
  for (const [id, r] of Object.entries(b || {})) {
    if (!out[id] || num(r && r.seen) > num(out[id].seen)) out[id] = r;
  }
  return out;
}

function mergeStructures(a, b) {
  if (!a) return b;
  if (!b) return a;
  return { ...a, ...b, q: mergeRecords(a.q, b.q), s: mergeRecords(a.s, b.s) };
}

function attemptKey(x) {
  return (x.questionId || "") + "|" + (x.timestamp || x.answeredAt || "");
}

/** Merge one key. a and b are the parsed values (or null). Returns the parsed merged value or null. */
export function mergeKey(key, a, b) {
  if (a == null) return b == null ? null : b;
  if (b == null) return a;
  switch (key) {
    case "bb_practice_attempts":
      return unionBy(a, b, attemptKey, (x) => x.timestamp || x.answeredAt || "");
    case "axon_exam_history_v1":
      return unionBy(a, b, (x) => String(x.at), (x) => x.at);
    case "bb_practice_reviews":
      return mergeReviews(a, b);
    case "bb_habit":
      return mergeHabit(a, b);
    case "neyron_bb_progress":
      return mergeStructures(a, b);
    case "axon_histo_misses":
      return mergeMaxMap(a, b);
    case "axon_histo_best":
    case "axon_lezyon_best":
    case "neyron_bb_live_best":
    case "axon_spec_best":
    case "axon_cs_best":
    case "axon_slab_best":
      return Math.max(num(a), num(b));
    default:
      return b;
  }
}

/** local: { key: rawString|null }, remote: { key: parsedValue } -> { key: rawString } for keys with a value. */
export function mergeAll(localRaw, remote) {
  const out = {};
  for (const key of SYNC_KEYS) {
    const merged = mergeKey(key, parse(localRaw[key]), remote ? remote[key] ?? null : null);
    if (merged == null) continue;
    out[key] = typeof merged === "string" ? merged : JSON.stringify(merged);
  }
  return out;
}

export function toRemote(raw) {
  const out = {};
  for (const key of SYNC_KEYS) {
    const v = parse(raw[key]);
    if (v != null) out[key] = v;
  }
  return out;
}
