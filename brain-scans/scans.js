import NiiVue, {
  SLICE_TYPE,
  MULTIPLANAR_TYPE,
  SHOW_RENDER,
  DRAG_MODE,
  VOLUME_RENDER_MODE,
} from 'https://cdn.jsdelivr.net/npm/@niivue/niivue@1.0.0-rc.369/dist/standalone/niivue.js';
import { initTheme, getTheme } from './theme.js';
import { initLang, t, onLangChange, syncFromSiteShell } from './lang.js';
import {
  resolveScanQuery,
  cortexUrlForLabel,
} from './scanBridge.js';

const REMOTE_BASE = 'https://niivue.github.io/niivue-demo-images';
const LOCAL_BASE = './scans-data';
const TIP_KEY = 'scans-viewer-tip-v1';
const DEFAULT_OPACITY = 0.65;

/** Files mirrored under scans-data/ (offline-friendly teaching set). */
const LOCAL_FILES = new Set([
  'mni152.nii.gz',
  'spmMotor.nii.gz',
  'pcasl.nii.gz',
  'chris_t1.nii.gz',
  'chris_t2.nii.gz',
  'CT_AVM.nii.gz',
  'chris_MRA.nii.gz',
  'chris_PD.nii.gz',
  'MR_Gd.nii.gz',
  'register/FLAIR_2D.nii.gz',
  'register/dwi.nii.gz',
  'CIT168/CIT168.nii.gz',
  'CIT168/CIT168.json',
  'Cerebellum/atl-Anatom.nii.gz',
  'Cerebellum/atl-Anatom.json',
  'PD25/PD25-subcortical-1mm.nii.gz',
  'PD25/PD25-subcortical.json',
  'Juelich31/JulichBrainAtlas31_LH.nii.gz',
  'Juelich31/JulichBrainAtlas31_RH.nii.gz',
  'Juelich31/Julich.json',
]);

function assetUrl(rel) {
  return LOCAL_FILES.has(rel) ? `${LOCAL_BASE}/${rel}` : `${REMOTE_BASE}/${rel}`;
}

const NV_BG = {
  dark: [0.0078, 0.0314, 0.0627, 1],
  light: [0.9804, 0.9725, 0.9569, 1],
};

const SCANS = [
  { id: 'mni152', file: 'mni152.nii.gz', atlasSpace: true, primary: true },
  { id: 't1', file: 'chris_t1.nii.gz', primary: true },
  { id: 't2', file: 'chris_t2.nii.gz', primary: true },
  { id: 'flair', file: 'register/FLAIR_2D.nii.gz', primary: true },
  { id: 'ct', file: 'CT_AVM.nii.gz', colormap: 'ct_bones', primary: true },
  { id: 'mra', file: 'chris_MRA.nii.gz', prefer: 'render' },
  { id: 'pd', file: 'chris_PD.nii.gz' },
  { id: 'gd', file: 'MR_Gd.nii.gz' },
  { id: 'dwi', file: 'register/dwi.nii.gz', colormap: 'hot' },
  {
    id: 'activation',
    file: 'spmMotor.nii.gz',
    colormap: 'warm',
    atlasSpace: true,
    prefer: 'axial',
  },
  { id: 'asl', file: 'pcasl.nii.gz', is4D: true },
];

const ATLASES = [
  { id: 'none', files: null, labels: null },
  {
    id: 'cit',
    files: ['CIT168/CIT168.nii.gz'],
    labels: 'CIT168/CIT168.json',
  },
  {
    id: 'cereb',
    files: ['Cerebellum/atl-Anatom.nii.gz'],
    labels: 'Cerebellum/atl-Anatom.json',
  },
  {
    id: 'pd25',
    files: ['PD25/PD25-subcortical-1mm.nii.gz'],
    labels: 'PD25/PD25-subcortical.json',
  },
  {
    id: 'jul',
    files: [
      'Juelich31/JulichBrainAtlas31_LH.nii.gz',
      'Juelich31/JulichBrainAtlas31_RH.nii.gz',
    ],
    labels: 'Juelich31/Julich.json',
  },
];

/**
 * Per-atlas cold-start targets (first match wins).
 * Avoid Accumbens / vague early hits that short-circuit teaching value.
 */
const ATLAS_SEED_PREFS = {
  cit: [/putamen/i, /caudate/i],
  pd25: [/red nucleus/i, /substantia nigra/i, /subthalamic/i, /putamen/i],
  cereb: [/Dentate/i, /CrusI(?!I)/i, /Left_VI\b/i, /I_IV/i],
  jul: [/FuP|putamen/i, /hOc1|V1|CalcS/i, /Area 4[ap]?\b/i, /Te 1\./i],
};

const SEED_LABEL_PREFS = ATLAS_SEED_PREFS.cit;

const REGION_NOTES = [
  { match: /putamen/i, key: 'note.putamen' },
  { match: /caudate/i, key: 'note.caudate' },
  { match: /accumbens/i, key: 'note.accumbens' },
  { match: /pallidus|pallidum/i, key: 'note.pallidum' },
  { match: /substantia nigra|snc|snr/i, key: 'note.sn' },
  { match: /subthalamic|stn/i, key: 'note.stn' },
  { match: /red nucleus|NRp|NRm/i, key: 'note.red' },
  { match: /thalamus|pulvinar|VPL|VPM|MD\b|VA\b|VL/i, key: 'note.thalamus' },
  { match: /hippocamp|ca1|ca2|ca3|dentate gyrus|\bdg\b|subic/i, key: 'note.hippo' },
  { match: /amygdala|Astr|VTM|\bLB\b|\bCM\b|\bSF\b|\bMF\b|\bIF\b/i, key: 'note.amygdala' },
  { match: /hOc1|V1|CalcS/i, key: 'note.v1' },
  { match: /hOc2|V2/i, key: 'note.v2' },
  { match: /Te 1\.|HESCHL/i, key: 'note.a1' },
  { match: /Area 4[ap]?\b|PreCG/i, key: 'note.m1' },
  { match: /Area 3[ab]|Area 1\b|Area 2\b|PostCG|PostCS/i, key: 'note.s1' },
  { match: /Area 44|Area 45|IFG/i, key: 'note.broca' },
  { match: /insula|Ig\d|Id\d|Ia\d/i, key: 'note.insula' },
  { match: /Fo\d|OFC|orbito/i, key: 'note.ofc' },
  { match: /cingul|p24|s24|p32|s32|Area 25|Area 33/i, key: 'note.cingulate' },
  { match: /IPL|PFm|PGa|PGp|PF\b|PFt|PFcm|PFop/i, key: 'note.ipl' },
  { match: /SPL|7A|7P|7M|7PC|5M|5L/i, key: 'note.spl' },
  { match: /crus|vermis|cerebell|fastigial|interposed|dentate|Ndent|Nfast|Ninterp/i, key: 'note.cerebellum' },
  { match: /hypothalam|mammillar/i, key: 'note.hypothalamus' },
  { match: /habenul/i, key: 'note.habenula' },
  { match: /parabrachial/i, key: 'note.parabrachial' },
  { match: /ventral tegmental|VTA/i, key: 'note.vta' },
];

const VIEWS = ['multi', 'axial', 'coronal', 'sagittal', 'render'];

const $ = (id) => document.getElementById(id);

let nv = null;
let scanId = 'mni152';
let atlasId = 'cit';
let viewId = 'multi';
let atlasLabels = null;
let atlasCmap = null;
let busy = false;
let lastRegionName = null;
let showMoreScans = false;
let cinematic = false;
/** Last locationChange detail from NiiVue. */
let lastLocation = null;
/** Inbound deep-link from 3D / ?region= (consumed by seedLocation). */
let deepLinkTarget = resolveScanQuery();

function currentScan() {
  return SCANS.find((s) => s.id === scanId);
}

function overlaysAllowed() {
  return Boolean(currentScan()?.atlasSpace);
}

function showOverlay(text, isError = false) {
  const overlay = $('overlay');
  const overlayMsg = $('overlay-msg');
  overlayMsg.textContent = text;
  overlay.classList.toggle('err', isError);
  overlay.hidden = false;
}

function hideOverlay() {
  $('overlay').hidden = true;
}

function makePill(text, pressed, onClick, { warm = false, disabled = false, title = '', cls = '' } = {}) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'pill' + (warm ? ' warm' : '') + (cls ? ` ${cls}` : '');
  b.textContent = text;
  b.setAttribute('aria-pressed', String(pressed));
  if (title) b.title = title;
  if (disabled) {
    b.disabled = true;
    b.setAttribute('aria-disabled', 'true');
  } else {
    b.addEventListener('click', onClick);
  }
  return b;
}

function visibleScans() {
  if (showMoreScans) return SCANS;
  const primary = SCANS.filter((s) => s.primary);
  const active = currentScan();
  if (active && !active.primary && !primary.some((s) => s.id === active.id)) {
    return [...primary, active];
  }
  return primary;
}

function renderControls() {
  const allowOverlay = overlaysAllowed();

  const rs = $('row-scan');
  rs.querySelectorAll('button').forEach((n) => n.remove());
  for (const s of visibleScans()) {
    rs.appendChild(
      makePill(t(`scan.${s.id}`), s.id === scanId, () => {
        if (busy || s.id === scanId) return;
        scanId = s.id;
        if (s.prefer && s.prefer !== viewId) viewId = s.prefer;
        if (!s.atlasSpace && atlasId !== 'none') atlasId = 'none';
        renderControls();
        load();
      }),
    );
  }
  rs.appendChild(
    makePill(
      showMoreScans ? t('scans.less') : t('scans.more'),
      false,
      () => {
        showMoreScans = !showMoreScans;
        renderControls();
      },
      { cls: 'pill--more' },
    ),
  );

  const ra = $('row-atlas');
  ra.querySelectorAll('button').forEach((n) => n.remove());
  for (const a of ATLASES) {
    const isNone = a.id === 'none';
    const disabled = !isNone && !allowOverlay;
    ra.appendChild(
      makePill(
        t(`atlas.${a.id}`),
        a.id === atlasId,
        () => {
          if (busy || a.id === atlasId) return;
          atlasId = a.id;
          renderControls();
          load();
        },
        {
          warm: true,
          disabled,
          title: disabled ? t('scans.overlayLocked') : '',
        },
      ),
    );
  }

  const rv = $('row-view');
  rv.replaceChildren();
  for (const id of VIEWS) {
    rv.appendChild(
      makePill(t(`view.${id}`), id === viewId, () => {
        if (busy || id === viewId) return;
        viewId = id;
        renderControls();
        applyView();
      }),
    );
  }
  if (viewId === 'render') {
    rv.appendChild(
      makePill(t('view.cinematic'), cinematic, () => {
        if (busy) return;
        cinematic = !cinematic;
        renderControls();
        applyRenderMode();
      }, { warm: true, title: t('view.cinematicTip') }),
    );
  }

  $('opacity-wrap').hidden = atlasId === 'none';
  updateSpaceNotice();
  updateRegionNote(lastRegionName);
}

function updateSpaceNotice() {
  const notice = $('space-notice');
  if (!notice) return;
  const show = !overlaysAllowed();
  notice.hidden = !show;
  if (show) notice.textContent = t('scans.overlayLocked');
}

function applyView() {
  if (!nv) return;
  const map = {
    multi: SLICE_TYPE.MULTIPLANAR,
    axial: SLICE_TYPE.AXIAL,
    coronal: SLICE_TYPE.CORONAL,
    sagittal: SLICE_TYPE.SAGITTAL,
    render: SLICE_TYPE.RENDER,
  };
  const sliceType = map[viewId];
  if (sliceType !== undefined) nv.sliceType = sliceType;
  if (viewId === 'multi') fitMultiplanarLayout();
  applyRenderMode();
  // Re-fit tiles after layout changes
  requestAnimationFrame(() => {
    try {
      nv.resize();
    } catch {
      /* ignore */
    }
  });
}

/**
 * Atlases the path tracer can draw as labels: one label volume. Since
 * 1.0.0-rc.369 that includes PAQD (CIT168, cerebellum); Julich is two volumes.
 */
const CINEMATIC_LABEL_ATLASES = new Set(['pd25', 'cit', 'cereb']);

function cinematicZoomed(v) {
  const z = Number(v.scaleMultiplier) || 1;
  return Math.abs(z - 2.2) < 1e-6 || Math.abs(z - 1.5) < 1e-6;
}

/** Path-traced ("cinematic") 3D only in the 3D view, where it is worth the cost. */
function applyRenderMode() {
  if (!nv) return;
  const want =
    cinematic && viewId === 'render'
      ? VOLUME_RENDER_MODE.CINEMATIC
      : VOLUME_RENDER_MODE.COMPOSITE;
  try {
    if (want === VOLUME_RENDER_MODE.CINEMATIC) {
      // The path tracer takes one plain label volume. With such an atlas on,
      // trace only the labelled structures as solid objects (the cortex would
      // hide them); otherwise trace the brain surface itself.
      const labelsOnly = CINEMATIC_LABEL_ATLASES.has(atlasId) && overlaysAllowed();
      const labelMode = labelsOnly ? 'only' : 'none';
      if (nv.volumeCinematic?.labelMode !== labelMode) nv.volumeCinematic = { labelMode };
      // PD25's midbrain nuclei are tiny: zoom in. CIT168 and the cerebellum
      // atlas (PAQD, traced inside the translucent brain) fit at normal size.
      const zoom = !labelsOnly ? 1 : atlasId === 'pd25' ? 2.2 : 1.5;
      if (nv.scaleMultiplier !== zoom) nv.scaleMultiplier = zoom;
    } else if (cinematicZoomed(nv)) {
      nv.scaleMultiplier = 1;
    }
    if (nv.volumeRenderMode !== want) nv.volumeRenderMode = want;
  } catch {
    /* ignore */
  }
}

/**
 * Pick a tile layout that fills the stage given multiplanarEqualSize.
 * With equal tiles: ROW needs ~3:1, COLUMN ~1:3, otherwise GRID (~1:1).
 * GRID always includes the 3D render tile so the stage has no empty quadrant.
 */
function fitMultiplanarLayout() {
  if (!nv || viewId !== 'multi') return;
  const canvas = $('gl');
  const w = canvas?.clientWidth || 1;
  const h = canvas?.clientHeight || 1;
  const ratio = w / h;
  let layout = MULTIPLANAR_TYPE.GRID;
  if (ratio >= 2.4) layout = MULTIPLANAR_TYPE.ROW;
  else if (ratio <= 0.45) layout = MULTIPLANAR_TYPE.COLUMN;
  try {
    nv.showRender = SHOW_RENDER.ALWAYS; // fill the 4th cell (or 4th in row/col)
    nv.isEqualSize = true;
    nv.tileMargin = 0;
    nv.multiplanarType = layout;
  } catch {
    /* ignore */
  }
}

function applyNvTheme(theme = getTheme()) {
  const bg = NV_BG[theme] || NV_BG.dark;
  const stage = document.querySelector('.page--scans .stage');
  // Keep the stage behind the canvas the same colour while NiiVue loads
  if (stage) {
    const [r, g, b] = bg;
    stage.style.backgroundColor = `rgb(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)})`;
  }
  if (!nv) return;
  try {
    nv.backgroundColor = bg.slice();
  } catch {
    /* ignore */
  }
}

/** Size the WebGL buffer to the stage and reflow multiplanar tiles. */
let _nvStageW = 0;
let _nvStageH = 0;
let _nvRefitTimer = 0;
function refitNvStage(force = false) {
  if (!nv) return;
  const stage = document.querySelector('.page--scans .stage');
  if (stage) {
    const w = Math.round(stage.clientWidth);
    const h = Math.round(stage.clientHeight);
    if (!force && w === _nvStageW && h === _nvStageH) return;
    _nvStageW = w;
    _nvStageH = h;
  }
  try {
    fitMultiplanarLayout();
    nv.resize();
  } catch {
    /* ignore */
  }
}

function scheduleRefitNvStage() {
  if (_nvRefitTimer) cancelAnimationFrame(_nvRefitTimer);
  _nvRefitTimer = requestAnimationFrame(() => {
    _nvRefitTimer = 0;
    refitNvStage(false);
  });
}

async function fetchAtlasMeta(path) {
  try {
    const r = await fetch(assetUrl(path));
    if (!r.ok) throw new Error(String(r.status));
    const j = await r.json();
    if (Array.isArray(j.labels)) return { labels: j.labels, cmap: j };
    if (Array.isArray(j)) return { labels: j, cmap: null };
    return { labels: null, cmap: null };
  } catch {
    return { labels: null, cmap: null };
  }
}

function fmt(n, digits = 1) {
  if (n === undefined || n === null || Number.isNaN(n)) return '—';
  const v = Number(n);
  const s = v.toFixed(digits);
  if (s === '-0' || s === '0') return digits === 0 ? '0' : Number(0).toFixed(digits);
  return (v > 0 ? '+' : '') + s;
}

function readValue(entry) {
  if (entry == null) return null;
  if (typeof entry === 'object') return entry.value;
  return entry;
}

function regionNoteKey(name) {
  if (!name) return null;
  for (const rule of REGION_NOTES) {
    if (rule.match.test(name)) return rule.key;
  }
  return 'note.generic';
}

function updateRegionNote(name) {
  const el = $('region-note');
  const link = $('region-3d-link');
  if (!el) return;
  if (!name) {
    el.hidden = true;
    el.textContent = '';
    if (link) {
      link.hidden = true;
      link.removeAttribute('href');
    }
    return;
  }
  const key = regionNoteKey(name);
  el.hidden = false;
  el.textContent = t(key, { name });
  const href = cortexUrlForLabel(name);
  if (link) {
    if (href) {
      link.href = href;
      link.textContent = t('scans.open3d');
      link.hidden = false;
    } else {
      link.hidden = true;
      link.removeAttribute('href');
    }
  }
}

/** Atlas label of one locationChange value, from NiiVue's label or our LUT. */
function labelOfValue(entry) {
  if (!entry) return null;
  if (entry.label && String(entry.label).trim()) return String(entry.label).trim();
  const raw = Number(Array.isArray(entry.value) ? entry.value[0] : entry.value);
  const idx = Math.round(raw);
  if (!atlasLabels || !Number.isFinite(idx) || idx <= 0) return null;
  return atlasLabels[idx] || null;
}

function onLocation(data) {
  if (!data) return;
  lastLocation = data;

  const mm = data.mm;
  $('out-mm').textContent = mm
    ? `${fmt(mm[0], 0)} ${fmt(mm[1], 0)} ${fmt(mm[2], 0)}`
    : '—';

  const vals = Array.isArray(data.values) ? data.values : [];
  const vox = vals[0]?.vox || data.vox;
  $('out-vox').textContent = vox
    ? `${Math.round(vox[0])} ${Math.round(vox[1])} ${Math.round(vox[2])}`
    : '—';

  const bgVal = vals.length ? readValue(vals[0]) : null;
  $('out-val').textContent =
    bgVal === undefined || bgVal === null || !Number.isFinite(Number(bgVal))
      ? '—'
      : Number(bgVal).toFixed(1);

  const labelEl = $('out-label');
  if (atlasId === 'none' || !atlasLabels) {
    lastRegionName = null;
    labelEl.textContent =
      atlasId === 'none' ? '—' : t('scans.labelsUnavailable');
    labelEl.className = 'v dim';
    updateRegionNote(null);
    return;
  }

  let name = null;
  for (let i = 1; i < vals.length && !name; i++) name = labelOfValue(vals[i]);

  lastRegionName = name;
  labelEl.textContent = name || '—';
  labelEl.className = 'v ' + (name ? 'accent' : 'dim');
  updateRegionNote(name);
}

function setOverlayOpacity(opacity) {
  if (!nv?.volumes) return;
  for (let i = 1; i < nv.volumes.length; i++) {
    nv.setVolume(i, { opacity }).catch(() => {});
  }
}

/** Register the atlas JSON (R, G, B, labels) as a NiiVue label colormap. */
function registerAtlasColormap() {
  if (!nv || !atlasCmap?.R || !atlasCmap?.G || !atlasCmap?.B) return null;
  const name = `axon-${atlasId}`;
  try {
    if (!nv.hasColormap(name)) nv.addColormap(name, atlasCmap);
    return name;
  } catch {
    return null;
  }
}

/** [nx, ny, nz] of a volume in its stored (native) voxel order. */
function volumeDims(vol) {
  const d = vol?.hdr?.dims || vol?.dims;
  if (!d || d.length < 4) return null;
  return [d[1], d[2], d[3]];
}

/** Native voxel → world mm through the NIfTI header affine. */
function nativeVox2mm(vol, v) {
  const a = vol?.hdr?.affine;
  if (!a || a.length < 3) return null;
  const mm = [0, 1, 2].map(
    (r) => a[r][0] * v[0] + a[r][1] * v[1] + a[r][2] * v[2] + a[r][3],
  );
  return mm.every(Number.isFinite) ? mm : null;
}

/** World mm → nearest native voxel (inverse of the header affine). */
function mm2nativeVox(vol, mm) {
  const a = vol?.hdr?.affine;
  if (!a || a.length < 3) return null;
  const [[a0, a1, a2], [b0, b1, b2], [c0, c1, c2]] = a;
  const det =
    a0 * (b1 * c2 - b2 * c1) - a1 * (b0 * c2 - b2 * c0) + a2 * (b0 * c1 - b1 * c0);
  if (!det) return null;
  const x = mm[0] - a[0][3];
  const y = mm[1] - a[1][3];
  const z = mm[2] - a[2][3];
  const inv = [
    [(b1 * c2 - b2 * c1) / det, (a2 * c1 - a1 * c2) / det, (a1 * b2 - a2 * b1) / det],
    [(b2 * c0 - b0 * c2) / det, (a0 * c2 - a2 * c0) / det, (a2 * b0 - a0 * b2) / det],
    [(b0 * c1 - b1 * c0) / det, (a1 * c0 - a0 * c1) / det, (a0 * b1 - a1 * b0) / det],
  ];
  return inv.map((r) => Math.round(r[0] * x + r[1] * y + r[2] * z));
}

/**
 * Label index stored at a native voxel. Plain label volumes hold one value per
 * voxel; RGBA / PAQD packs (CIT168, cerebellum) hold the label in the first byte.
 */
function labelIndexAtVox(vol, v) {
  const dims = volumeDims(vol);
  const img = vol?.img;
  if (!dims || !img || !v) return 0;
  const [nx, ny, nz] = dims;
  const [x, y, z] = v;
  if (x < 0 || y < 0 || z < 0 || x >= nx || y >= ny || z >= nz) return 0;
  const nVox = nx * ny * nz;
  const stride = img.length >= nVox * 3 ? Math.round(img.length / nVox) : 1;
  return Math.round(Number(img[(x + nx * (y + ny * z)) * stride]) || 0);
}

/** Centre-most voxel carrying a label index (native order), or null. */
function findVoxelForLabel(vol, labelIdx) {
  const dims = volumeDims(vol);
  const img = vol?.img;
  if (!dims || !img || labelIdx == null) return null;
  const [nx, ny, nz] = dims;
  const nVox = nx * ny * nz;
  const stride = img.length >= nVox * 3 ? Math.round(img.length / nVox) : 1;
  const margin = Math.min(2, Math.floor(Math.min(nx, ny, nz) / 8));
  const hits = [];
  for (let z = margin; z < nz - margin; z++) {
    for (let y = margin; y < ny - margin; y++) {
      for (let x = margin; x < nx - margin; x++) {
        if (Number(img[(x + nx * (y + ny * z)) * stride]) === labelIdx) hits.push([x, y, z]);
      }
    }
  }
  return hits.length ? centroidVoxel(hits) : null;
}

function centroidVoxel(hits) {
  let cx = 0;
  let cy = 0;
  let cz = 0;
  for (const h of hits) {
    cx += h[0];
    cy += h[1];
    cz += h[2];
  }
  const n = hits.length;
  cx /= n;
  cy /= n;
  cz /= n;
  let best = hits[0];
  let bestD = Infinity;
  for (const h of hits) {
    const d = (h[0] - cx) ** 2 + (h[1] - cy) ** 2 + (h[2] - cz) ** 2;
    if (d < bestD) {
      bestD = d;
      best = h;
    }
  }
  return best;
}

function labelIndexMatching(re) {
  if (!atlasLabels || !re) return null;
  const i = atlasLabels.findIndex((l) => l && re.test(l));
  return i > 0 ? i : null;
}

function preferredLabelIndex() {
  if (!atlasLabels) return null;
  const prefs = ATLAS_SEED_PREFS[atlasId] || SEED_LABEL_PREFS;
  for (const re of prefs) {
    const i = labelIndexMatching(re);
    if (i) return i;
  }
  const i = atlasLabels.findIndex(
    (l, idx) => idx > 0 && l && String(l).trim() && !/^na$/i.test(l) && !/^air$/i.test(l),
  );
  return i > 0 ? i : null;
}

/** Atlas region name at a world-mm point, read straight from the overlay data. */
function overlayLabelAtMM(mm) {
  if (!nv?.volumes || !atlasLabels || !mm) return null;
  for (let i = 1; i < nv.volumes.length; i++) {
    const vol = nv.volumes[i];
    const idx = labelIndexAtVox(vol, mm2nativeVox(vol, mm));
    if (idx > 0 && atlasLabels[idx]) return atlasLabels[idx];
  }
  return null;
}

/** Move the crosshair to a world-mm point (NiiVue emits locationChange). */
function moveCrosshairMM(mm) {
  if (!nv || !mm || !mm.every(Number.isFinite)) return false;
  try {
    nv.setCrosshairPos([mm[0], mm[1], mm[2]]);
    return true;
  } catch {
    return false;
  }
}

function fireLocation() {
  if (!nv) return;
  try {
    nv.createOnLocationChange();
  } catch {
    /* ignore */
  }
}

/** Atlas-aware mm fallbacks when voxel search fails. */
const SEED_MM_BY_ATLAS = {
  cit: [
    [6, 0, 9],
    [-6, 0, 9],
    [8, 2, 6],
    [-8, 2, 6],
  ],
  pd25: [
    [-5, -16, -8],
    [5, -16, -8],
    [-8, -12, -6],
    [0, -14, -10],
  ],
  cereb: [
    [0, -56, -30],
    [-20, -60, -32],
    [20, -60, -32],
    [-12, -52, -28],
  ],
  jul: [
    [-6, 0, 9],
    [-10, -18, 8],
    [-8, -80, 8],
    [-48, 12, 20],
  ],
};

const SEED_MM_CANDIDATES = SEED_MM_BY_ATLAS.cit;

/**
 * Move crosshair onto a preferred labelled voxel, then refresh readout.
 * Honours inbound deepLinkTarget from ?structure= / ?region=.
 */
function seedLocation() {
  if (!nv) return;
  try {
    const overlay = nv.volumes?.[1];
    const prefs = ATLAS_SEED_PREFS[atlasId] || SEED_LABEL_PREFS;
    const mmList = SEED_MM_BY_ATLAS[atlasId] || SEED_MM_CANDIDATES;

    // 0) Deep-link from 3D mesh / region query
    if (deepLinkTarget) {
      if (deepLinkTarget.mm) {
        const name = overlayLabelAtMM(deepLinkTarget.mm);
        if (name && (!deepLinkTarget.label || deepLinkTarget.label.test(name))) {
          moveCrosshairMM(deepLinkTarget.mm);
          return;
        }
      }
      if (deepLinkTarget.label && overlay) {
        const idx = labelIndexMatching(deepLinkTarget.label);
        const vox = idx ? findVoxelForLabel(overlay, idx) : null;
        if (vox && moveCrosshairMM(nativeVox2mm(overlay, vox))) return;
      }
    }

    // 1) Search overlay for preferred label (atlas-specific)
    const labelIdx = preferredLabelIndex();
    if (labelIdx && overlay) {
      const vox = findVoxelForLabel(overlay, labelIdx);
      if (vox && moveCrosshairMM(nativeVox2mm(overlay, vox))) return;
    }

    // 2) Curated mm points
    let anyLabelMM = null;
    for (const mm of mmList) {
      const name = overlayLabelAtMM(mm);
      if (!name) continue;
      if (prefs.some((re) => re.test(name))) {
        moveCrosshairMM(mm);
        return;
      }
      if (!anyLabelMM) anyLabelMM = mm;
    }
    if (anyLabelMM && moveCrosshairMM(anyLabelMM)) return;
  } catch {
    /* keep default crosshair */
  }
  fireLocation();
}

function syncFrameControls() {
  const wrap = $('frame-wrap');
  if (!wrap || !nv?.volumes?.length) {
    if (wrap) wrap.hidden = true;
    return;
  }

  const vol = nv.volumes[0];
  const n = Number(vol.nFrame4D) || 1;
  const wants4D = Boolean(currentScan()?.is4D) && n > 1;
  wrap.hidden = !wants4D;
  if (!wants4D) return;

  const slider = $('frame');
  const valEl = $('frame-val');
  slider.max = String(n - 1);
  const cur = Math.min(Math.max(0, Number(vol.frame4D) || 0), n - 1);
  slider.value = String(cur);
  valEl.textContent = t('scans.frameVal', { frame: cur + 1, total: n });
}

async function setFrame(frame) {
  if (!nv?.volumes?.length) return;
  const vol = nv.volumes[0];
  const n = Number(vol.nFrame4D) || 1;
  if (n <= 1) return;
  const clamped = Math.min(Math.max(0, Math.round(frame)), n - 1);
  $('frame-val').textContent = t('scans.frameVal', {
    frame: clamped + 1,
    total: n,
  });
  try {
    await nv.setFrame4D(vol.id, clamped);
  } catch {
    /* ignore */
  }
  fireLocation();
}

async function load() {
  if (!nv) return;
  busy = true;
  const scan = currentScan();
  const atlas = ATLASES.find((a) => a.id === atlasId);
  const useAtlas = atlas?.files && overlaysAllowed();
  showOverlay(t('scans.loading', { name: t(`scan.${scan.id}`).toLowerCase() }));

  atlasLabels = null;
  atlasCmap = null;
  lastRegionName = null;
  updateRegionNote(null);
  try {
    // Labels first: the overlay needs its label colormap at load time
    if (useAtlas && atlas.labels) {
      const meta = await fetchAtlasMeta(atlas.labels);
      atlasLabels = meta.labels;
      atlasCmap = meta.cmap;
    }
    const cmapName = useAtlas ? registerAtlasColormap() : null;
    const opacity = Number($('opacity').value) || DEFAULT_OPACITY;
    const list = [
      { url: assetUrl(scan.file), colormap: scan.colormap || 'gray' },
    ];
    if (useAtlas) {
      for (const file of atlas.files) {
        const spec = { url: assetUrl(file), opacity };
        if (cmapName) spec.colormap = cmapName;
        list.push(spec);
      }
    }
    await nv.loadVolumes(list);

    // Volumes are on screen — never report later UI/seed issues as a load failure
    try {
      applyView();
      syncFrameControls();
      await ensureMriVisible();
    } catch {
      /* non-fatal display tweaks */
    }
    hideOverlay();
    requestAnimationFrame(() => {
      try {
        seedLocation();
      } catch {
        /* non-fatal */
      }
    });
  } catch (e) {
    showOverlay(
      t('scans.loadError', {
        file: scan.file,
        error: e.message || e,
      }),
      true,
    );
  } finally {
    busy = false;
  }
}

function initTip() {
  const tip = $('viewer-tip');
  const dismiss = $('tip-dismiss');
  if (!tip) return;

  let seen = false;
  try {
    seen = localStorage.getItem(TIP_KEY) === '1';
  } catch {
    /* ignore */
  }

  if (seen) {
    tip.hidden = true;
    return;
  }

  tip.hidden = false;
  tip.classList.add('is-visible');

  const hide = () => {
    tip.hidden = true;
    tip.classList.remove('is-visible');
    try {
      localStorage.setItem(TIP_KEY, '1');
    } catch {
      /* ignore */
    }
  };

  dismiss?.addEventListener('click', hide);
  // Dismiss on any stage interaction so the tip never eats drags
  document.querySelector('.page--scans .stage')?.addEventListener(
    'pointerdown',
    hide,
    { once: true, capture: true },
  );
}

async function ensureMriVisible() {
  if (!nv?.volumes?.length) return;
  const base = nv.volumes[0];
  const update = { opacity: 1 };
  // Recover if a contrast-drag crushed the window to flat/black
  const gmin = Number(base?.globalMin);
  const gmax = Number(base?.globalMax);
  const cmin = Number(base?.calMin);
  const cmax = Number(base?.calMax);
  if (
    Number.isFinite(cmin) &&
    Number.isFinite(cmax) &&
    cmax - cmin < 1e-3 &&
    Number.isFinite(gmin) &&
    Number.isFinite(gmax) &&
    gmax > gmin
  ) {
    update.calMin = gmin;
    update.calMax = gmax;
  }
  try {
    await nv.setVolume(0, update);
  } catch {
    /* ignore */
  }
}

async function main() {
  initTheme((theme) => applyNvTheme(theme));
  initLang(() => {
    renderControls();
    syncFrameControls();
    updateRegionNote(lastRegionName);
    const tipText = $('tip-text');
    if (tipText) tipText.textContent = t('scans.tip');
    const msg = $('overlay-msg');
    if (!$('overlay').hidden && !$('overlay').classList.contains('err')) {
      const scan = currentScan();
      if (scan) msg.textContent = t('scans.loading', { name: t(`scan.${scan.id}`).toLowerCase() });
    }
  });
  onLangChange(() => {
    renderControls();
    syncFrameControls();
    updateRegionNote(lastRegionName);
  });

  // Honour ?structure= / ?region= before first load
  if (deepLinkTarget?.atlas) {
    scanId = 'mni152';
    atlasId = deepLinkTarget.atlas;
    viewId = 'multi';
  }

  try {
    nv = new NiiVue({
      backgroundColor: NV_BG[getTheme()] || NV_BG.dark,
      crosshairColor: [0.13, 0.83, 0.93, 1],
      is3DCrosshairVisible: true,
      isColorbarVisible: false,
      isLegendVisible: false,
      isOrientCubeVisible: false,
      placeholderText: '',
      // Fill the stage: equal tiles + always show 3D in the 4th cell
      sliceType: SLICE_TYPE.MULTIPLANAR,
      multiplanarType: MULTIPLANAR_TYPE.AUTO,
      showRender: SHOW_RENDER.ALWAYS,
      isEqualSize: true,
      tileMargin: 0,
      // Primary pointer / single touch moves the crosshair; right drag sets contrast
      primaryDragMode: DRAG_MODE.crosshair,
      secondaryDragMode: DRAG_MODE.contrast,
      // Probabilistic (PAQD) atlases: same easing as the 0.69 viewer, so the
      // label colours stay as bright as before
      volumePaqdUniforms: [0.3, 0.5, 0.5, 1],
      // Gentle path-tracing defaults for the optional cinematic 3D view
      volumeCinematic: { maxFrames: 256 },
    });
    nv.addEventListener('locationChange', (ev) => onLocation(ev.detail));
    window.__axonNv = nv;
    const canvas = $('gl');
    canvas.style.touchAction = 'none';
    await nv.attachToCanvas(canvas);
    applyNvTheme(getTheme());
    // Window resize only — NiiVue already observes the canvas parent.
    // Extra stage ResizeObserver + scrollIntoView caused a grow/zoom loop while dragging.
    window.addEventListener('resize', scheduleRefitNvStage);
    refitNvStage(true);
    requestAnimationFrame(() => {
      refitNvStage(true);
      requestAnimationFrame(() => refitNvStage(true));
    });
  } catch {
    showOverlay(t('scans.webglError'), true);
    return;
  }

  const opacityEl = $('opacity');
  opacityEl.value = String(DEFAULT_OPACITY);
  $('opacity-val').textContent = DEFAULT_OPACITY.toFixed(2);
  opacityEl.addEventListener('input', (ev) => {
    const v = Number(ev.target.value);
    $('opacity-val').textContent = v.toFixed(2);
    setOverlayOpacity(v);
  });

  $('frame')?.addEventListener('input', (ev) => {
    setFrame(Number(ev.target.value));
  });

  initTip();
  renderControls();
  await load();
}

main();

window.__neyronAfterSetLang = function (lang) {
  try { syncFromSiteShell(lang); } catch (_) {}
};
