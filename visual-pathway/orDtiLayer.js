/**
 * Optional optic-radiation DTI layer (HCP-1065 OR_L / OR_R) via NiiVue overlay.
 * Anatomical pathway GLBs stay in Three.js; streamlines are MNI-space measured fibres.
 */

import NiiVue, { SLICE_TYPE } from 'https://cdn.jsdelivr.net/npm/@niivue/niivue@1.0.0-rc.367/dist/standalone/niivue.js';

const MNI_URL = '../brain-scans/scans-data/mni152.nii.gz';
const OR_TRACTS = [
  { url: 'tracts/OR_L.trk.gz', rgba255: [251, 191, 36, 255] },
  { url: 'tracts/OR_R.trk.gz', rgba255: [251, 191, 36, 255] },
];

let nv = null;
const L = (en, az) => (document.documentElement.lang === 'az' ? az : en);
let loadPromise = null;

function ensureDom() {
  let panel = document.getElementById('or-dti-panel');
  if (panel) return panel;

  panel = document.createElement('div');
  panel.id = 'or-dti-panel';
  panel.className = 'or-dti-panel';
  panel.hidden = true;
  panel.innerHTML = `
    <div class="or-dti-panel__head">
      <strong data-en="Optic radiation (DTI)" data-az="Optik radiasiya (DTI)">${L('Optic radiation (DTI)', 'Optik radiasiya (DTI)')}</strong>
      <button type="button" class="or-dti-panel__close" id="or-dti-close" aria-label="${L('Close', 'Bağla')}">×</button>
    </div>
    <canvas id="or-dti-gl" class="or-dti-panel__canvas"></canvas>
    <p class="or-dti-panel__status" id="or-dti-status">${L('Loading…', 'Yüklənir…')}</p>
    <p class="or-dti-panel__attr"
      data-en="Tractography from the HCP-1065 population-averaged atlas (Yeh, 2022), derived from Human Connectome Project data, licensed CC BY-SA 4.0."
      data-az="Traktoqrafiya: HCP-1065 populyasiya üzrə orta atlas (Yeh, 2022), Human Connectome Project məlumatları əsasında, CC BY-SA 4.0 lisenziyası ilə.">${L(
        'Tractography from the HCP-1065 population-averaged atlas (Yeh, 2022), derived from Human Connectome Project data, licensed CC BY-SA 4.0.',
        'Traktoqrafiya: HCP-1065 populyasiya üzrə orta atlas (Yeh, 2022), Human Connectome Project məlumatları əsasında, CC BY-SA 4.0 lisenziyası ilə.'
      )}</p>
  `;
  const host = document.getElementById('app') || document.body;
  host.appendChild(panel);

  document.getElementById('or-dti-close')?.addEventListener('click', () => {
    setOrLayerVisible(false);
    const tog = document.getElementById('tog-or-dti');
    if (tog) tog.checked = false;
  });

  return panel;
}

async function ensureLoaded() {
  if (nv) return nv;
  if (loadPromise) return loadPromise;

  loadPromise = (async () => {
    const panel = ensureDom();
    const status = document.getElementById('or-dti-status');
    const canvas = document.getElementById('or-dti-gl');
    if (!canvas) throw new Error('OR DTI canvas missing');

    // Panel must be visible for WebGL size
    panel.hidden = false;
    nv = new NiiVue({
      backgroundColor: [0.027, 0.031, 0.039, 1],
      is3DCrosshairVisible: false,
      isColorbarVisible: false,
      isLegendVisible: false,
      isOrientCubeVisible: false,
      sliceType: SLICE_TYPE.RENDER,
      // Fibres sit inside the brain: let them show through the translucent MNI
      meshXRay: 0.6,
    });
    await nv.attachToCanvas(canvas);
    if (status) status.textContent = L('Loading MNI152…', 'MNI152 yüklənir…');
    await nv.loadVolumes([{ url: MNI_URL, opacity: 0.28, colormap: 'gray' }]);
    nv.sliceType = SLICE_TYPE.RENDER;

    if (status) status.textContent = L('Loading optic radiation…', 'Optik radiasiya yüklənir…');
    await nv.loadMeshes(
      OR_TRACTS.map((spec) => ({
        url: spec.url,
        tractOptions: {
          colorBy: 'fixed',
          fixedColor: spec.rgba255,
          fiberRadius: 0.12,
        },
      })),
    );
    if (status) status.hidden = true;
    return nv;
  })().catch((err) => {
    loadPromise = null;
    nv = null;
    const status = document.getElementById('or-dti-status');
    if (status) {
      status.hidden = false;
      status.textContent = L('Could not load. Please try again.', 'Yükləmək olmadı. Yenidən cəhd edin.');
    }
    throw err;
  });

  return loadPromise;
}

export async function setOrLayerVisible(visible) {
  const panel = ensureDom();
  const tog = document.getElementById('tog-or-dti');
  if (tog) tog.checked = !!visible;

  if (!visible) {
    panel.hidden = true;
    return;
  }

  panel.hidden = false;
  await ensureLoaded();
  nv?.resize();
}

export function initOrDtiToggle() {
  ensureDom();
  let control = document.getElementById('or-dti-control');
  if (!control) {
    control = document.createElement('label');
    control.id = 'or-dti-control';
    control.className = 'or-dti-control';
    control.innerHTML = `
      <input type="checkbox" id="tog-or-dti" />
      <span data-en="Optic radiation (DTI)" data-az="Optik radiasiya (DTI)">${L('Optic radiation (DTI)', 'Optik radiasiya (DTI)')}</span>
    `;
    const tip = document.getElementById('viewer-tip');
    const app = document.getElementById('app');
    if (tip?.parentNode) tip.parentNode.insertBefore(control, tip);
    else app?.appendChild(control);
  }

  document.getElementById('tog-or-dti')?.addEventListener('change', (ev) => {
    setOrLayerVisible(ev.target.checked).catch((err) => console.error(err));
  });
}
