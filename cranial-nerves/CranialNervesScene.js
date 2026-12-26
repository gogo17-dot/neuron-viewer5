import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import {
  CRANIAL_NERVES_GLB_FILES,
  resolveCranialNerveAsset,
  isGhostContextKey,
  ghostOpacityForKey,
  isPassthroughContextKey,
} from './cranialNervesManifest.js?v=2';
import cranialNervesStructures from './cranialNervesStructures.js';
import {
  createViewer,
  centerSceneOnce,
  frameObject,
  disposeScene,
  resizeViewer,
} from './viewer.js';
import { THEME_COLORS } from './theme.js';
import { modelUrl } from './paths.js';

const FADED_OPACITY = 0.14;
const EMISSIVE_BASE = 0.14;
const EMISSIVE_HOVER = 0.38;
const EMISSIVE_SELECTED = 0.55;

const SPECIAL_COLORS = {
  '01_CN_I_Olfactory_L': { dark: 0xe8d4a8, light: 0xFF7A00 },
  '01_CN_I_Olfactory_R': { dark: 0xe8d4a8, light: 0xFF1A1A },
  '02_CN_II_Optic_L': { dark: 0xf0e6c8, light: 0x0055FF },
  '02_CN_II_Optic_R': { dark: 0xf0e6c8, light: 0xFF8C00 },
  '03_CN_III_Oculomotor_L': { dark: 0xe0d4bc, light: 0x1A8CFF },
  '03_CN_III_Oculomotor_R': { dark: 0xe0d4bc, light: 0xE02828 },
  '04_CN_IV_Trochlear_L': { dark: 0xd8ccb4, light: 0x00A86B },
  '04_CN_IV_Trochlear_R': { dark: 0xd8ccb4, light: 0x7A3CFF },
  '05_CN_V_Trigeminal_L': { dark: 0xf0e0b0, light: 0xFF5A00 },
  '05_CN_V_Trigeminal_R': { dark: 0xf0e0b0, light: 0x0066CC },
  '06_CN_VI_Abducens_L': { dark: 0xe4d8c0, light: 0xFF7A00 },
  '06_CN_VI_Abducens_R': { dark: 0xe4d8c0, light: 0xFF1A1A },
  '07_CN_VII_Facial_L': { dark: 0xecdcc0, light: 0x0055FF },
  '07_CN_VII_Facial_R': { dark: 0xecdcc0, light: 0xFF8C00 },
  '08_CN_VIII_Vestibulocochlear_L': { dark: 0xe8dcc8, light: 0x1A8CFF },
  '08_CN_VIII_Vestibulocochlear_R': { dark: 0xe8dcc8, light: 0xE02828 },
  '09_CN_IX_Glossopharyngeal_L': { dark: 0xe0d0b8, light: 0x00A86B },
  '09_CN_IX_Glossopharyngeal_R': { dark: 0xe0d0b8, light: 0x7A3CFF },
  '10_CN_X_Vagus_L': { dark: 0xdcc8a8, light: 0xFF5A00 },
  '10_CN_X_Vagus_R': { dark: 0xdcc8a8, light: 0x0066CC },
  '11_CN_XI_Accessory_L': { dark: 0xd4c4a8, light: 0xFF7A00 },
  '11_CN_XI_Accessory_R': { dark: 0xd4c4a8, light: 0xFF1A1A },
  '12_CN_XII_Hypoglossal_L': { dark: 0xe4d0b0, light: 0x0055FF },
  '12_CN_XII_Hypoglossal_R': { dark: 0xe4d0b0, light: 0xFF8C00 },
  // Shared ghost context — skull bone tone; not pickable
  Brainstem: { dark: 0x9a9088, light: 0x7a7068 },
  '00_Skull_context': { dark: 0x9a9088, light: 0x7a7068 },
};

function baseColorForStructure(key, theme) {
  if (SPECIAL_COLORS[key]) {
    return new THREE.Color(SPECIAL_COLORS[key][theme] ?? SPECIAL_COLORS[key].dark);
  }
  return new THREE.Color(theme === 'light' ? 0xc8bca0 : 0xe0d4bc);
}

function isAuthoredPaintColor(color) {
  if (!color) return false;
  const max = Math.max(color.r, color.g, color.b);
  const min = Math.min(color.r, color.g, color.b);
  const sat = max - min;
  const lum = 0.2126 * color.r + 0.7152 * color.g + 0.0722 * color.b;
  if (sat > 0.04) return true;
  return lum > 0.12 && lum < 0.9;
}

function resolveStructurePaint(source, structureKey, theme) {
  // Teaching palette (incl. grey brainstem) over authored atlas paints.
  if (SPECIAL_COLORS[structureKey] || isGhostContextKey(structureKey)) {
    return baseColorForStructure(structureKey, theme);
  }
  const authored = source?.color?.clone?.() ?? null;
  if (source?.map) return authored ?? new THREE.Color(0xffffff);
  if (isAuthoredPaintColor(authored)) return authored;
  return baseColorForStructure(structureKey, theme);
}

function forEachMaterial(material, fn) {
  if (Array.isArray(material)) material.forEach(fn);
  else fn(material);
}

function prepareMeshMaterial(material, structureKey, theme) {
  const sources = Array.isArray(material) ? material : [material];
  const isGhost = isGhostContextKey(structureKey);
  const ghostOpacity = ghostOpacityForKey(structureKey);

  const prepared = sources.map((source) => {
    const mat = source.clone();
    const baseColor = resolveStructurePaint(source, structureKey, theme);
    mat.side = THREE.DoubleSide;
    mat.color.copy(baseColor);
    mat.emissive = baseColor.clone().multiplyScalar(isGhost ? 0.04 : 0.08);
    mat.emissiveIntensity = isGhost ? 0.06 : EMISSIVE_BASE;
    mat.metalness = isGhost ? 0.05 : 0;
    mat.roughness = isGhost ? 0.9 : 0.72;
    mat.transparent = isGhost;
    mat.opacity = ghostOpacity;
    mat.depthWrite = !isGhost;
    mat.userData.baseColor = baseColor.clone();
    mat.userData.structureKey = structureKey;
    mat.userData.isGhostContext = isGhost;
    mat.userData.baseOpacity = ghostOpacity;
    mat.userData.baseEmissiveIntensity = mat.emissiveIntensity;
    mat.userData.usesAuthoredPaint =
      Boolean(source?.map) || isAuthoredPaintColor(source?.color);
    return mat;
  });

  return Array.isArray(material) ? prepared : prepared[0];
}

function resolveStructureName(object, group) {
  let node = object;
  while (node && node !== group) {
    if (node.name && cranialNervesStructures[node.name]) return node.name;
    node = node.parent;
  }
  return null;
}

function displayTitleForKey(key, rawTitle) {
  const source = rawTitle || key.replace(/^\d+_/, '').replace(/_/g, ' ');
  return source
    .toLowerCase()
    .replace(/\b\w/g, (ch) => ch.toUpperCase())
    .replace(/\bCn\b/g, 'CN')
    .replace(/\bViii\b/g, 'VIII')
    .replace(/\bVii\b/g, 'VII')
    .replace(/\bIii\b/g, 'III')
    .replace(/\bIi\b/g, 'II')
    .replace(/\bIv\b/g, 'IV')
    .replace(/\bVi\b/g, 'VI')
    .replace(/\bIx\b/g, 'IX')
    .replace(/\bXii\b/g, 'XII')
    .replace(/\bXi\b/g, 'XI');
}

export class CranialNervesScene {
  constructor(canvas, {
    onSelect,
    onLoadProgress,
    onSelectionChange,
    onReady,
    theme = 'dark',
    interactive = true,
  } = {}) {
    this.canvas = canvas;
    this.onSelect = onSelect;
    this.onLoadProgress = onLoadProgress;
    this.onSelectionChange = onSelectionChange;
    this.onReady = onReady;
    this.theme = theme;
    this.interactive = interactive;

    this.assemblyRoot = new THREE.Group();
    this.assemblyRoot.name = 'assemblyRoot';
    this.cranialNervesGroup = new THREE.Group();
    this.cranialNervesGroup.name = 'cranialNervesGroup';
    this.assemblyRoot.add(this.cranialNervesGroup);

    this.structures = new Map();
    this.centerState = { centered: false };
    this.labelEl = null;
    this._labelWorld = new THREE.Vector3();
    this._labelNdc = new THREE.Vector3();

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.lastFrontName = null;
    this.clickDepth = 0;
    this.selectedName = null;
    this.hoveredName = null;
    this.pendingHoverEvent = null;
    this.hoverDirty = false;
    this.pendingLoads = CRANIAL_NERVES_GLB_FILES.length;
    this.loadedCount = 0;
    this.failedLoads = 0;
    this.loader = new GLTFLoader();
    this.disposed = false;

    const colors = THEME_COLORS[theme] ?? THEME_COLORS.dark;
    const viewer = createViewer(canvas, colors.scene);
    this.scene = viewer.scene;
    this.camera = viewer.camera;
    this.renderer = viewer.renderer;
    this.controls = viewer.controls;
    this.scene.add(this.assemblyRoot);

    this.loadAllModels();
    if (this.interactive) this.bindInteraction();
    this.animate();
    window.addEventListener('resize', () => this.onResize());
    window.addEventListener('beforeunload', () => this.dispose());
  }

  setLabelElement(el) {
    this.labelEl = el;
  }

  getLabelText(name) {
    if (!name) return '';
    const data = cranialNervesStructures[name];
    if (document.documentElement.lang === 'az' && data?.titleAz) return data.titleAz;
    return displayTitleForKey(name, data?.title);
  }

  frameStructure(name) {
    const entry = this.structures.get(name);
    if (!entry?.root?.visible) {
      frameObject(this.camera, this.controls, this.assemblyRoot);
      return;
    }
    frameObject(this.camera, this.controls, entry.root);
  }

  notifySelectionChange() {
    this.onSelectionChange?.(this.selectedName);
  }

  projectStructureToCanvas(name, out = this._labelNdc) {
    const entry = this.structures.get(name);
    if (!entry?.root?.visible) return null;

    const box = new THREE.Box3().setFromObject(entry.root, true);
    if (box.isEmpty()) return null;

    this._labelWorld.set(
      (box.min.x + box.max.x) * 0.5,
      box.max.y,
      (box.min.z + box.max.z) * 0.5,
    );
    out.copy(this._labelWorld).project(this.camera);
    if (out.z > 1) return null;

    const rect = this.canvas.getBoundingClientRect();
    return {
      x: (out.x * 0.5 + 0.5) * rect.width,
      y: (-out.y * 0.5 + 0.5) * rect.height,
      rect,
    };
  }

  updateFloatingLabel(labelEl) {
    if (!labelEl) return;
    const name = this.hoveredName || this.selectedName;
    if (!name) {
      labelEl.hidden = true;
      return;
    }

    const projected = this.projectStructureToCanvas(name);
    if (!projected) {
      labelEl.hidden = true;
      return;
    }

    labelEl.hidden = false;
    labelEl.textContent = this.getLabelText(name);
    labelEl.style.transform = `translate(${projected.x}px, ${projected.y}px) translate(-50%, -130%)`;
  }

  setTheme(theme) {
    this.theme = theme;
    const colors = THEME_COLORS[theme] ?? THEME_COLORS.dark;
    this.scene.background = new THREE.Color(colors.scene);
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.renderer.toneMappingExposure = 1;
    this.applyThemeColors();
    this.applySelectionVisuals();
  }

  applyThemeColors() {
    for (const [key, entry] of this.structures) {
      for (const mesh of entry.meshes) {
        forEachMaterial(mesh.material, (mat) => {
          if (mat.userData.usesAuthoredPaint) return;
          const baseColor = baseColorForStructure(key, this.theme);
          mat.color.copy(baseColor);
          mat.emissive.copy(baseColor).multiplyScalar(0.08);
          mat.userData.baseColor = baseColor.clone();
        });
      }
    }
  }

  loadAllModels() {
    this.onLoadProgress?.(0, CRANIAL_NERVES_GLB_FILES.length);

    for (const entry of CRANIAL_NERVES_GLB_FILES) {
      const { file, folder, key } = resolveCranialNerveAsset(entry);
      const url = modelUrl(file, folder);
      let settled = false;

      const finish = (success) => {
        if (settled || this.disposed) return;
        settled = true;
        window.clearTimeout(loadTimeout);
        this.onModelLoaded(success);
      };

      const loadTimeout = window.setTimeout(() => {
        this.failedLoads += 1;
        finish(false);
      }, 45000);

      this.loader.load(
        url,
        (gltf) => {
          const root = gltf.scene;
          root.name = key;
          const meshes = [];

          root.traverse((child) => {
            if (!child.isMesh) return;
            child.material = prepareMeshMaterial(child.material, key, this.theme);
            child.frustumCulled = false;
            if (isPassthroughContextKey(key)) {
              child.raycast = () => {};
            }
            meshes.push(child);
          });

          this.structures.set(key, { root, meshes });
          this.cranialNervesGroup.add(root);
          finish(true);
        },
        undefined,
        () => {
          this.failedLoads += 1;
          finish(false);
        },
      );
    }
  }

  onModelLoaded(success) {
    this.pendingLoads -= 1;
    if (success) this.loadedCount += 1;
    this.onLoadProgress?.(
      this.loadedCount,
      CRANIAL_NERVES_GLB_FILES.length,
      false,
      this.failedLoads,
    );

    if (this.pendingLoads > 0) return;

    centerSceneOnce(this.assemblyRoot, this.centerState);
    frameObject(this.camera, this.controls, this.assemblyRoot);
    resizeViewer(this.camera, this.renderer, this.canvas);
    frameObject(this.camera, this.controls, this.assemblyRoot);

    this.onLoadProgress?.(
      CRANIAL_NERVES_GLB_FILES.length,
      CRANIAL_NERVES_GLB_FILES.length,
      true,
      this.failedLoads,
    );
    this.onReady?.();
  }

  selectStructure(name, { frame = false, emit = false } = {}) {
    if (!this.structures.has(name) || isPassthroughContextKey(name)) return;

    this.selectedName = name;
    this.applySelectionVisuals();
    this.notifySelectionChange();

    if (frame) this.frameStructure(name);
    if (emit) {
      const data = cranialNervesStructures[name];
      if (data) this.onSelect?.({ key: name, ...data });
    }
  }

  clearSelection() {
    this.selectedName = null;
    this.lastFrontName = null;
    this.clickDepth = 0;
    this.applySelectionVisuals();
    this.notifySelectionChange();
  }

  applySelectionVisuals() {
    for (const [key, { meshes }] of this.structures) {
      const isSelected = key === this.selectedName;
      const isHovered = key === this.hoveredName && !isSelected;
      const isFaded = this.selectedName != null && !isSelected;
      const isGhost = isGhostContextKey(key);
      const baseOpacity = ghostOpacityForKey(key);

      for (const mesh of meshes) {
        forEachMaterial(mesh.material, (mat) => {
          const base = mat.userData.baseColor ?? mat.color;

          if (isSelected) {
            mat.transparent = isGhost;
            mat.opacity = isGhost ? Math.min(1, baseOpacity + 0.4) : 1;
            mat.depthWrite = !isGhost;
            mat.emissive.copy(base);
            mat.emissiveIntensity = EMISSIVE_SELECTED;
          } else if (isHovered) {
            mat.transparent = isGhost;
            mat.opacity = isGhost ? Math.min(1, baseOpacity + 0.2) : 1;
            mat.depthWrite = !isGhost;
            mat.emissive.copy(base);
            mat.emissiveIntensity = EMISSIVE_HOVER;
          } else if (isFaded) {
            mat.transparent = true;
            mat.opacity = isGhost
              ? Math.min(FADED_OPACITY, baseOpacity * 0.5)
              : FADED_OPACITY;
            mat.depthWrite = false;
            mat.emissive.setHex(0x000000);
            mat.emissiveIntensity = 0;
          } else {
            mat.transparent = isGhost;
            mat.opacity = baseOpacity;
            mat.depthWrite = !isGhost;
            mat.emissive.copy(base).multiplyScalar(isGhost ? 0.04 : 0.08);
            mat.emissiveIntensity =
              mat.userData.baseEmissiveIntensity ?? EMISSIVE_BASE;
          }
        });
      }
    }
  }

  getHits(event) {
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);

    const intersections = this.raycaster.intersectObject(this.cranialNervesGroup, true);
    const hits = [];
    const seen = new Set();

    for (const hit of intersections) {
      const name = resolveStructureName(hit.object, this.cranialNervesGroup);
      if (!name || seen.has(name)) continue;
      if (isPassthroughContextKey(name)) continue;
      seen.add(name);
      hits.push({ name, distance: hit.distance, point: hit.point });
    }

    return hits;
  }

  handleClick(event) {
    const hits = this.getHits(event);
    if (!hits.length) {
      this.clearSelection();
      return;
    }

    const frontName = hits[0].name;
    let selected;

    if (frontName === this.lastFrontName) {
      this.clickDepth += 1;
      selected = hits[this.clickDepth % hits.length];
    } else {
      this.clickDepth = 0;
      this.lastFrontName = frontName;
      selected = hits[0];
    }

    const data = cranialNervesStructures[selected.name];
    if (!data) return;

    this.selectStructure(selected.name);
    this.onSelect?.({ key: selected.name, ...data });
  }

  handleHover(event) {
    this.pendingHoverEvent = event;
    this.hoverDirty = true;
  }

  flushHover() {
    if (!this.hoverDirty || !this.pendingHoverEvent) return;
    this.hoverDirty = false;

    const hits = this.getHits(this.pendingHoverEvent);
    const next = hits[0]?.name ?? null;
    if (next === this.hoveredName) return;
    this.hoveredName = next;
    this.applySelectionVisuals();
  }

  bindInteraction() {
    this.canvas.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      this._pointerDown = { x: e.clientX, y: e.clientY };
    });

    this.canvas.addEventListener('pointerup', (e) => {
      if (e.button !== 0 || !this._pointerDown) return;
      const dx = e.clientX - this._pointerDown.x;
      const dy = e.clientY - this._pointerDown.y;
      this._pointerDown = null;
      if (dx * dx + dy * dy > 36) return;
      this.handleClick(e);
    });

    this.canvas.addEventListener('pointermove', (e) => this.handleHover(e));
    this.canvas.addEventListener('pointerleave', () => {
      this.hoveredName = null;
      this.hoverDirty = false;
      this.applySelectionVisuals();
    });
  }

  onResize() {
    resizeViewer(this.camera, this.renderer, this.canvas);
  }

  animate() {
    if (this.disposed) return;
    requestAnimationFrame(() => this.animate());
    this.flushHover();
    this.controls.update();
    this.updateFloatingLabel(this.labelEl);
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    disposeScene(this.assemblyRoot);
    this.renderer.dispose();
  }
}
