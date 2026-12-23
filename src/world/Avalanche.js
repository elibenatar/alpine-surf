import * as THREE from 'three';
import { WORLD } from '../config.js';

const GROUND_SAMPLE_COUNT = 15;
const GROUND_HALF_SPAN = 52.0;
const GROUND_STEP = (GROUND_HALF_SPAN * 2.0) / (GROUND_SAMPLE_COUNT - 1);

const MOUND_SEGS_X = 28;
const MOUND_SEGS_Z = 10;
const MOUND_WIDTH = 96.0;
const MOUND_HALF_WIDTH = MOUND_WIDTH * 0.5;
const MOUND_APEX_HEIGHT = 20.5;

const SLAB_COUNT_ENHANCED = 120;
const SLAB_COUNT_CLASSIC = 78;

const CLOD_COUNT_ENHANCED = 100;
const CLOD_COUNT_CLASSIC = 65;

const DEBRIS_COUNT_ENHANCED = 34;
const DEBRIS_COUNT_CLASSIC = 22;

const LOG_COUNT_ENHANCED = 12;
const LOG_COUNT_CLASSIC = 8;

const SPRAY_COUNT_ENHANCED = 65;
const SPRAY_COUNT_CLASSIC = 42;

// 11 cross-section rows (iz = 0..10) sculpting a solid terraced 3D snow-pile wedge:
// front ground-buried toe -> protruding stepped debris snout -> fractured shelves ->
// jagged 20m crown apex -> sloping back ramp pouring down from uphill (+Z).
const MOUND_ROW_Z = [-8.6, -6.7, -3.7, -1.5, 1.9, 4.5, 8.8, 13.8, 19.2, 24.8, 30.6];
const MOUND_ROW_H = [-0.08, 0.25, 0.35, 0.64, 0.74, 0.97, 1.0, 0.82, 0.56, 0.26, -0.07];
const MOUND_ROW_LOBE = [0.65, 1.0, 0.92, 0.85, 0.72, 0.6, 0.44, 0.28, 0.16, 0.08, 0.0];
const MOUND_ROW_SURGE = [0.18, 1.0, 0.9, 0.78, 0.58, 0.42, 0.28, 0.14, 0.06, 0.02, 0.0];

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

/**
 * Deterministic lightweight hash in [0, 1).
 */
function hash3(x, y, z) {
  const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

/**
 * Shared snow-pile lateral profile helpers so the solid base mound and all
 * cascading block layers align cohesively across the valley width.
 */
function evalArchFactor(xn) {
  const ax = Math.min(1.0, Math.abs(xn));
  return Math.max(0.0, 1.0 - Math.pow(ax, 2.25) * 0.84);
}

function evalEdgeTaper(xn) {
  const ax = Math.min(1.0, Math.abs(xn));
  const t = clamp((1.0 - ax) / 0.14, 0.0, 1.0);
  return t * t * (3.0 - 2.0 * t);
}

function evalLobeFactor(xn) {
  const waveA = 0.5 + 0.5 * Math.cos(xn * 11.2 + Math.sin(xn * 3.8) * 0.55);
  const waveB = 0.5 + 0.5 * Math.cos(xn * 20.5 - 0.85);
  const centerBias = 1.0 - xn * xn * 0.45;
  return (waveA * 0.72 + waveB * 0.28) * centerBias;
}

function evalHorseshoeZ(xn) {
  return xn * xn * 14.5;
}

/**
 * Builds a watertight, chiseled blocky cube/slab BufferGeometry starting from
 * BoxGeometry(1, 1, 1, 2, 2, 2). Vertices are displaced strictly by quantized
 * position so shared box edges stay welded with zero cracks.
 */
function createChiseledBlockGeometry(seed, bevel = 0.09, jitter = 0.24) {
  const geo = new THREE.BoxGeometry(1, 1, 1, 2, 2, 2);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);

    // Quantize position to weld face-duplicated corner/edge vertices identically
    const qx = Math.round(x * 10);
    const qy = Math.round(y * 10);
    const qz = Math.round(z * 10);

    const ox = (hash3(qx + seed * 7.13, qy + 3.17, qz + 5.71) - 0.5) * jitter;
    const oy = (hash3(qx + 11.31, qy + seed * 9.73, qz + 2.39) - 0.5) * jitter;
    const oz = (hash3(qx + 4.91, qy + 8.37, qz + seed * 13.19) - 0.5) * jitter;

    const isCorner = Math.abs(x) > 0.45 && Math.abs(y) > 0.45 && Math.abs(z) > 0.45;
    const scale = isCorner ? 1.0 - bevel : 1.0;

    pos.setXYZ(i, x * scale + ox, y * scale + oy, z * scale + oz);
  }

  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/**
 * Merges an array of simple BufferGeometries into a single non-indexed BufferGeometry
 * and disposes the temporary source geometries.
 */
function mergePartGeometries(parts) {
  const nonIndexed = [];
  let totalVerts = 0;

  for (let i = 0; i < parts.length; i++) {
    const src = parts[i];
    const g = src.index ? src.toNonIndexed() : src;
    nonIndexed.push(g);
    totalVerts += g.attributes.position.count;
    if (g !== src) src.dispose();
  }

  const positions = new Float32Array(totalVerts * 3);
  let offset = 0;
  for (let i = 0; i < nonIndexed.length; i++) {
    const arr = nonIndexed[i].attributes.position.array;
    positions.set(arr, offset);
    offset += arr.length;
    nonIndexed[i].dispose();
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  merged.computeVertexNormals();
  return merged;
}

/**
 * Builds a single low-poly snapped alpine pine log with jagged broken ends,
 * root flare, and short angled branch stubs (base length ~6.0m along Y).
 */
function createSnappedLogGeometry() {
  const parts = [];

  // Main slightly bent tapered pine trunk (6.0m tall)
  const trunk = new THREE.CylinderGeometry(0.22, 0.34, 6.0, 7, 5);
  const tPos = trunk.attributes.position;
  for (let i = 0; i < tPos.count; i++) {
    const x = tPos.getX(i);
    const y = tPos.getY(i);
    const z = tPos.getZ(i);
    const yn = y / 3.0; // -1..1
    const bendX = Math.sin(yn * 1.45) * 0.16;
    const bendZ = Math.cos(yn * 1.2) * 0.11;
    // Jagged snapped bark tips at top & bottom
    let snapY = y;
    if (Math.abs(yn) > 0.94) {
      const ang = Math.atan2(z, x);
      snapY += Math.sign(yn) * (0.14 + 0.18 * Math.sin(ang * 3.0 + yn * 2.0));
    }
    const qx = Math.round(x * 20);
    const qy = Math.round(y * 10);
    const qz = Math.round(z * 20);
    const bark = 0.92 + hash3(qx + 1.7, qy + 4.3, qz + 9.1) * 0.18;
    tPos.setXYZ(i, x * bark + bendX, snapY, z * bark + bendZ);
  }
  parts.push(trunk);

  // Three snapped stub branches jutting from the trunk
  const stubs = [
    { len: 1.35, rTop: 0.05, rBot: 0.12, y: 1.15, rz: 0.92, ry: 0.4 },
    { len: 1.15, rTop: 0.04, rBot: 0.11, y: -0.35, rz: -0.98, ry: 2.3 },
    { len: 1.05, rTop: 0.04, rBot: 0.10, y: 2.05, rz: 0.78, ry: -1.6 },
  ];
  for (let i = 0; i < stubs.length; i++) {
    const s = stubs[i];
    const br = new THREE.CylinderGeometry(s.rTop, s.rBot, s.len, 5, 1);
    br.translate(0, s.len * 0.5, 0);
    br.rotateZ(s.rz);
    br.rotateY(s.ry);
    br.translate(0, s.y, 0);
    parts.push(br);
  }

  // Torn root nubs at the lower snapped base
  const rootA = new THREE.ConeGeometry(0.24, 0.95, 5);
  rootA.rotateZ(2.45);
  rootA.rotateY(0.7);
  rootA.translate(0.28, -2.85, 0.14);
  parts.push(rootA);

  const rootB = new THREE.ConeGeometry(0.20, 0.85, 5);
  rootB.rotateZ(-2.55);
  rootB.rotateY(2.1);
  rootB.translate(-0.24, -2.82, -0.18);
  parts.push(rootB);

  return mergePartGeometries(parts);
}

/**
 * Generates a tight, crisp 64x64 bright white snow-puff sprite texture for
 * localized bottom-toe impact kicks (NOT a giant blurry fog cloud).
 */
function createCrispSnowPuffTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const imgData = ctx.createImageData(size, size);
  const data = imgData.data;

  for (let py = 0; py < size; py++) {
    const ny = (py / (size - 1)) * 2.0 - 1.0;
    for (let px = 0; px < size; px++) {
      const nx = (px / (size - 1)) * 2.0 - 1.0;
      const dist = Math.sqrt(nx * nx + ny * ny);
      const ang = Math.atan2(ny, nx);

      // Subtle faceted snow-burst perimeter so kicks look crisp & punchy
      const edgeJitter = 0.84 + 0.10 * Math.cos(ang * 5.0 + 0.6) + 0.06 * Math.sin(ang * 7.0 - 1.1);
      const t = clamp((edgeJitter - dist) / 0.34, 0.0, 1.0);
      const alpha = t * t * (3.0 - 2.0 * t);

      const shade = clamp(0.90 + (1.0 - dist) * 0.14 - ny * 0.06, 0.78, 1.0);
      const idx = (py * size + px) * 4;
      data[idx] = Math.round(236 + shade * 19);
      data[idx + 1] = Math.round(244 + shade * 11);
      data[idx + 2] = 255;
      data[idx + 3] = Math.round(alpha * 255);
    }
  }

  ctx.putImageData(imgData, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Solid, opaque, chunky blocky-ish fractured snow-pile avalanche rushing down
 * the mountain (matching ALPINE SURF's crisp faceted 3D art style).
 *
 * Architecture (zero foggy mist curtains; 100% solid tactile 3D snow geometry +
 * crisp localized ground-impact snow kicks):
 *  - Solid Opaque Terraced Snow-Pile Base Mound (28x10 faceted vertex-colored wedge)
 *  - InstancedMesh Layer A: 120 Large Fractured Snow Slab Blocks cascading down face
 *  - InstancedMesh Layer B: 100 Fast Leading Bouncing Snow Clods hugging real terrain
 *  - InstancedMesh Layer C: 34 Contrast Debris Blocks (alpine slate rocks & glacier ice)
 *  - InstancedMesh Layer D: 12 Snapped Pine Logs pitching & rolling in the rubble
 *  - Localized Crisp Impact Powder Kicks (65 tight bottom-toe snow-puff particles)
 */
export class Avalanche {
  constructor(scene, terrain, course) {
    this.scene = scene;
    this.terrain = terrain;
    this.course = course;

    this.graphicsMode = 'enhanced';
    this.visible = true;
    this.z = 36;
    this.gap = 36;
    this.prevGap = 36;
    this.intensity = 0.7;
    this.time = 0;
    this.introTime = 0;
    this.flowSpeed = 1.8;
    this.flowPhase = 0;

    this._currentX = 0;
    this._currentY = 0;
    this._currentYaw = 0;
    this._slopeGrade = this.terrain?.map?.slopeGrade ?? WORLD.SLOPE_GRADE;
    this._initialized = false;

    this._sunDir = new THREE.Vector3(-0.35, 0.72, 0.6).normalize();
    this._fogColor = new THREE.Color(0x9ed0f0);

    // Terrain-hugging lateral offsets sampled across -52m..+52m (15 columns)
    this._groundOffsets = new Float32Array(GROUND_SAMPLE_COUNT);
    this._groundTargets = new Float32Array(GROUND_SAMPLE_COUNT);
    this._colGroundY = new Float32Array(MOUND_SEGS_X + 1);

    // Pre-allocated scratch objects (zero per-frame heap allocations)
    this._dummyPos = new THREE.Vector3();
    this._dummyQuat = new THREE.Quaternion();
    this._dummyEuler = new THREE.Euler();
    this._dummyScale = new THREE.Vector3();
    this._dummyMat = new THREE.Matrix4();

    this.group = new THREE.Group();
    this.group.name = 'avalanche_pile';
    this.group.frustumCulled = false;

    this._geometries = [];
    this._materials = [];
    this._textures = [];

    this._buildSolidSnowMound();
    this._buildInstancedDebrisLayers();
    this._buildImpactPowderKicks();

    this.setGraphicsMode('enhanced');
    this.scene.add(this.group);
  }

  /**
   * Fast CPU smooth interpolation across the 15 terrain-hugging lateral columns.
   */
  _sampleGroundOffsetLocal(localX) {
    const t =
      clamp((localX + GROUND_HALF_SPAN) / (GROUND_HALF_SPAN * 2.0), 0.0, 1.0) *
      (GROUND_SAMPLE_COUNT - 1);
    const i0 = Math.min(GROUND_SAMPLE_COUNT - 2, Math.floor(t));
    const f = t - i0;
    const s = f * f * (3.0 - 2.0 * f);
    return this._groundOffsets[i0] + (this._groundOffsets[i0 + 1] - this._groundOffsets[i0]) * s;
  }

  /**
   * 1. Solid Opaque Cascading Snow-Pile Base Mound:
   * 28x10 grid (319 vertices) sculpted into a 96m-wide x 20.5m-tall x ~39m-deep
   * jagged terraced fractured snow-pile wedge with bright sunlit ridges and
   * cool alpine shadow-blue crevices.
   */
  _buildSolidSnowMound() {
    const cols = MOUND_SEGS_X + 1; // 29
    const rows = MOUND_SEGS_Z + 1; // 11
    const vertCount = cols * rows; // 319

    const positions = new Float32Array(vertCount * 3);
    const colors = new Float32Array(vertCount * 3);

    // Base rest coordinates & per-vertex surge weights for zero-GC live heaving
    this._moundBaseX = new Float32Array(vertCount);
    this._moundBaseY = new Float32Array(vertCount);
    this._moundBaseZ = new Float32Array(vertCount);
    this._moundSurgeAmp = new Float32Array(vertCount);
    this._moundSurgePhase = new Float32Array(vertCount);

    const colBrightWhite = new THREE.Color(0xffffff);
    const colSunSnow = new THREE.Color(0xedf6ff);
    const colShadowMid = new THREE.Color(0x7aa8d6);
    const colShadowDeep = new THREE.Color(0x4f7eb0);
    const tmpCol = new THREE.Color();

    for (let iz = 0; iz < rows; iz++) {
      const zRowBase = MOUND_ROW_Z[iz];
      const hRowFrac = MOUND_ROW_H[iz];
      const lobeRowW = MOUND_ROW_LOBE[iz];
      const surgeRowW = MOUND_ROW_SURGE[iz];
      const isEdgeRow = iz === 0 || iz === rows - 1;
      const isRiser = iz === 1 || iz === 3 || iz === 5;
      const isShelf = iz === 2 || iz === 4 || iz === 6 || iz === 7;

      for (let ix = 0; ix < cols; ix++) {
        const idx = iz * cols + ix;
        const u = ix / MOUND_SEGS_X; // 0..1
        const xn = u * 2.0 - 1.0; // -1..1
        const isEdgeCol = ix === 0 || ix === cols - 1;

        const arch = evalArchFactor(xn);
        const edgeTaper = evalEdgeTaper(xn);
        const lobe = evalLobeFactor(xn);
        const cleft = clamp(1.0 - lobe, 0.0, 1.0);
        const horseshoe = evalHorseshoeZ(xn);

        // Chunky faceted block offsets (zeroed on buried perimeter edges)
        const interiorMask = isEdgeRow || isEdgeCol ? 0.0 : 1.0;
        const jx = (hash3(ix * 1.73, iz * 2.91, 4.1) - 0.5) * 2.4 * interiorMask;
        const jy = (hash3(ix * 3.19, iz * 1.47, 8.7) - 0.5) * 3.1 * interiorMask;
        const jz = (hash3(ix * 2.41, iz * 4.13, 2.5) - 0.5) * 2.2 * interiorMask;

        const bx = xn * MOUND_HALF_WIDTH + jx;

        // Protruding jagged front tongues + stepped fractured profile
        const lobeForwardZ = -lobe * 5.6 * lobeRowW;
        const bz = zRowBase + horseshoe + lobeForwardZ + jz;

        let by;
        if (isEdgeRow) {
          // Bury front toe and uphill tail cleanly beneath terrain surface
          by = -1.6;
        } else {
          const lobeLift = lobe * 3.2 * (0.35 + hRowFrac * 0.65);
          by = (hRowFrac * MOUND_APEX_HEIGHT + lobeLift + jy) * arch * edgeTaper - (1.0 - edgeTaper) * 1.4;
        }

        this._moundBaseX[idx] = bx;
        this._moundBaseY[idx] = by;
        this._moundBaseZ[idx] = bz;
        this._moundSurgeAmp[idx] = surgeRowW * edgeTaper * (0.55 + lobe * 0.75);
        this._moundSurgePhase[idx] = xn * 6.4 + iz * 0.52 + hash3(ix, iz, 9.3) * 1.4;

        positions[idx * 3] = bx;
        positions[idx * 3 + 1] = by;
        positions[idx * 3 + 2] = bz;

        // Crisp high-contrast snow-slab vertex coloring:
        // Bright sunlit snow on upper ridges & terrace shelves; cool alpine shadow blue
        // in lower undercuts, risers, and lobe clefts.
        const facetNoise = (hash3(ix * 5.1, iz * 6.7, 1.9) - 0.5) * 0.16;
        const lightMetric = clamp(
          hRowFrac * 0.72 +
            (isShelf ? 0.22 : 0.0) -
            (isRiser ? 0.16 : 0.0) +
            lobe * 0.22 -
            cleft * 0.28 +
            facetNoise,
          0.0,
          1.0
        );

        if (lightMetric < 0.36) {
          tmpCol.lerpColors(colShadowDeep, colShadowMid, lightMetric / 0.36);
        } else if (lightMetric < 0.74) {
          tmpCol.lerpColors(colShadowMid, colSunSnow, (lightMetric - 0.36) / 0.38);
        } else {
          tmpCol.lerpColors(colSunSnow, colBrightWhite, (lightMetric - 0.74) / 0.26);
        }

        colors[idx * 3] = tmpCol.r;
        colors[idx * 3 + 1] = tmpCol.g;
        colors[idx * 3 + 2] = tmpCol.b;
      }
    }

    // Build triangle indices with outward normals facing +Y (up) and -Z (toward player)
    const indices = [];
    for (let iz = 0; iz < MOUND_SEGS_Z; iz++) {
      for (let ix = 0; ix < MOUND_SEGS_X; ix++) {
        const i00 = iz * cols + ix;
        const i10 = i00 + 1;
        const i01 = i00 + cols;
        const i11 = i01 + 1;
        // Alternate quad diagonal subtly for more natural fractured snow facets
        if ((ix + iz) % 2 === 0) {
          indices.push(i00, i01, i10, i10, i01, i11);
        } else {
          indices.push(i00, i01, i11, i00, i11, i10);
        }
      }
    }

    const geo = new THREE.BufferGeometry();
    this._moundPosAttr = new THREE.BufferAttribute(positions, 3);
    this._moundPosAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('position', this._moundPosAttr);
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    this._geometries.push(geo);
    this._moundGeo = geo;

    const mat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      roughness: 0.78,
      metalness: 0.04,
      flatShading: true,
      transparent: false,
      depthWrite: true,
      emissive: new THREE.Color(0x163252),
      emissiveIntensity: 0.11,
    });
    this._materials.push(mat);

    this._moundMesh = new THREE.Mesh(geo, mat);
    this._moundMesh.name = 'avalanche_solid_mound';
    this._moundMesh.frustumCulled = false;
    this.group.add(this._moundMesh);
  }

  /**
   * 2. Dense Granular-Flow Cascade of Blocky Tumbling Snow & Debris
   * Exactly 4 InstancedMesh draw calls, zero GC per frame:
   *  - Layer A: 120 Large Fractured Snow Slab Blocks (scale 2.0-5.2m)
   *  - Layer B: 100 Fast Leading Snow Clods & Bouncing Blocks (scale 0.8-2.1m)
   *  - Layer C: 34 Contrast Debris Blocks (alpine slate rocks & glacier ice, 0.9-2.6m)
   *  - Layer D: 12 Snapped Pine Logs / Uprooted Timber (4.5-8.0m)
   */
  _buildInstancedDebrisLayers() {
    const slabBlockGeo = createChiseledBlockGeometry(1.7, 0.09, 0.24);
    const clodBlockGeo = createChiseledBlockGeometry(5.3, 0.12, 0.30);
    const rockIceGeo = createChiseledBlockGeometry(11.9, 0.15, 0.36);
    const logGeo = createSnappedLogGeometry();
    this._geometries.push(slabBlockGeo, clodBlockGeo, rockIceGeo, logGeo);

    // Layer A Material: crisp white/ice-blue snow slabs
    const slabMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.75,
      metalness: 0.04,
      flatShading: true,
      emissive: new THREE.Color(0x1b3a5e),
      emissiveIntensity: 0.10,
    });

    // Layer B Material: bright energetic leading snow clods
    const clodMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.70,
      metalness: 0.05,
      flatShading: true,
      emissive: new THREE.Color(0x1f436b),
      emissiveIntensity: 0.12,
    });

    // Layer C Material: contrast slate rocks & glacial ice slabs
    const debrisMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.50,
      metalness: 0.14,
      flatShading: true,
      emissive: new THREE.Color(0x102438),
      emissiveIntensity: 0.13,
    });

    // Layer D Material: warm dark alpine pine bark
    const logMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.90,
      metalness: 0.02,
      flatShading: true,
      emissive: new THREE.Color(0x1c1108),
      emissiveIntensity: 0.08,
    });

    this._materials.push(slabMat, clodMat, debrisMat, logMat);

    this._slabMesh = new THREE.InstancedMesh(slabBlockGeo, slabMat, SLAB_COUNT_ENHANCED);
    this._clodMesh = new THREE.InstancedMesh(clodBlockGeo, clodMat, CLOD_COUNT_ENHANCED);
    this._debrisMesh = new THREE.InstancedMesh(rockIceGeo, debrisMat, DEBRIS_COUNT_ENHANCED);
    this._logMesh = new THREE.InstancedMesh(logGeo, logMat, LOG_COUNT_ENHANCED);

    this._slabMesh.name = 'avalanche_snow_slabs';
    this._clodMesh.name = 'avalanche_leading_clods';
    this._debrisMesh.name = 'avalanche_rock_ice_debris';
    this._logMesh.name = 'avalanche_pine_logs';

    this._slabMesh.frustumCulled = false;
    this._clodMesh.frustumCulled = false;
    this._debrisMesh.frustumCulled = false;
    this._logMesh.frustumCulled = false;

    this.group.add(this._slabMesh, this._clodMesh, this._debrisMesh, this._logMesh);

    const tmpColor = new THREE.Color();

    // --- Layer A: 120 Large Fractured Snow Slab Blocks ---
    const slabPalette = [0xffffff, 0xf2f8ff, 0xe4f1ff, 0xcbe3fa, 0xb0d3f5, 0x99c2ea];
    this._slabs = new Array(SLAB_COUNT_ENHANCED);
    for (let i = 0; i < SLAB_COUNT_ENHANCED; i++) {
      // Golden-ratio quasi-random X distribution so classic mode's 65% prefix covers full width evenly
      const u = (i * 0.61803398875 + 0.13) % 1.0;
      const laneX = (u * 2.0 - 1.0) * 45.5 + (hash3(i, 1.3, 4.7) - 0.5) * 3.0;
      const isFlatPlate = i % 3 !== 0; // Mix of flat fractured snowpack plates & chunky cubes
      const baseScale = 2.0 + hash3(i, 2.7, 8.1) * 3.2; // 2.0..5.2m

      const sx = baseScale * (isFlatPlate ? 0.92 + hash3(i, 3.1, 6.2) * 0.34 : 0.80 + hash3(i, 3.1, 6.2) * 0.32);
      const sy = baseScale * (isFlatPlate ? 0.36 + hash3(i, 5.4, 2.9) * 0.24 : 0.72 + hash3(i, 5.4, 2.9) * 0.34);
      const sz = baseScale * (isFlatPlate ? 0.78 + hash3(i, 7.8, 1.4) * 0.34 : 0.78 + hash3(i, 7.8, 1.4) * 0.32);

      this._slabs[i] = {
        laneX: clamp(laneX, -46.0, 46.0),
        driftX: (hash3(i, 8.3, 2.1) - 0.5) * 4.5,
        phase: (i * 0.61803398875 + hash3(i, 4.9, 7.3) * 0.2) % 1.0,
        speed: 0.24 + hash3(i, 6.2, 3.5) * 0.20,
        heightBias: 0.4 + hash3(i, 1.9, 9.4) * 2.4,
        zBias: (hash3(i, 9.1, 5.2) - 0.5) * 3.8,
        hopAmp: 0.6 + hash3(i, 3.7, 7.9) * 1.6,
        hopFreq: 2.0 + hash3(i, 5.1, 1.8) * 1.8,
        sx,
        sy,
        sz,
        rotX: hash3(i, 2.2, 6.6) * Math.PI * 2,
        rotY: hash3(i, 4.4, 8.8) * Math.PI * 2,
        rotZ: hash3(i, 6.6, 2.2) * Math.PI * 2,
        spinX: 1.6 + hash3(i, 7.3, 4.1) * 2.8,
        spinY: (hash3(i, 2.8, 9.5) - 0.5) * 2.2,
        spinZ: (hash3(i, 8.6, 3.3) - 0.5) * 2.2,
      };

      const hex = slabPalette[Math.floor(hash3(i, 9.7, 1.1) * slabPalette.length)];
      tmpColor.setHex(hex);
      this._slabMesh.setColorAt(i, tmpColor);
    }
    this._slabMesh.instanceColor.needsUpdate = true;

    // --- Layer B: 100 Fast Leading Snow Clods & Bouncing Blocks ---
    const clodPalette = [0xffffff, 0xedf7ff, 0xd8ecff, 0xbedbf8];
    this._clods = new Array(CLOD_COUNT_ENHANCED);
    for (let i = 0; i < CLOD_COUNT_ENHANCED; i++) {
      const u = (i * 0.61803398875 + 0.37) % 1.0;
      const laneX = (u * 2.0 - 1.0) * 45.0 + (hash3(i, 4.1, 7.2) - 0.5) * 3.5;
      const s = 0.8 + hash3(i, 2.3, 9.4) * 1.3; // 0.8..2.1m

      this._clods[i] = {
        laneX: clamp(laneX, -46.0, 46.0),
        driftX: (hash3(i, 8.1, 1.5) - 0.5) * 5.5,
        phase: (i * 0.381966011 + hash3(i, 6.2, 3.7) * 0.25) % 1.0,
        speed: 0.44 + hash3(i, 1.8, 5.4) * 0.36,
        zStart: -1.8 - hash3(i, 5.7, 2.3) * 2.4,
        reachZ: 6.5 + hash3(i, 7.6, 2.9) * 5.2, // stays tightly clustered along leading debris tongue
        bounceAmp: 0.95 + hash3(i, 3.2, 6.1) * 2.25,
        bounceFreq: 2.0 + hash3(i, 9.0, 4.6) * 2.2,
        sx: s * (0.80 + hash3(i, 1.2, 8.3) * 0.44),
        sy: s * (0.64 + hash3(i, 5.5, 2.1) * 0.42),
        sz: s * (0.78 + hash3(i, 3.8, 7.7) * 0.44),
        rotX: hash3(i, 1.5, 4.9) * Math.PI * 2,
        rotY: hash3(i, 3.5, 6.9) * Math.PI * 2,
        rotZ: hash3(i, 5.5, 8.9) * Math.PI * 2,
        spinX: 3.4 + hash3(i, 2.9, 4.3) * 4.8,
        spinY: (hash3(i, 6.4, 8.1) - 0.5) * 4.6,
        spinZ: (hash3(i, 7.1, 3.5) - 0.5) * 4.4,
      };

      const hex = clodPalette[Math.floor(hash3(i, 3.3, 8.7) * clodPalette.length)];
      tmpColor.setHex(hex);
      this._clodMesh.setColorAt(i, tmpColor);
    }
    this._clodMesh.instanceColor.needsUpdate = true;

    // --- Layer C: 34 Contrast Debris Blocks (Glacial Ice Slabs & Alpine Slate Rocks) ---
    const rockColors = [0x48596e, 0x5e7188, 0x3e4d60, 0x52657b];
    const iceColors = [0x6ec8ff, 0x3e9de0, 0x57b8f5, 0x82d6ff];
    this._debris = new Array(DEBRIS_COUNT_ENHANCED);
    for (let i = 0; i < DEBRIS_COUNT_ENHANCED; i++) {
      const isIce = i % 2 === 1;
      const isToeRunner = i % 3 === 0; // 1/3 bouncing out at toe, 2/3 tumbling through mid/lower pile
      const u = (i * 0.61803398875 + 0.61) % 1.0;
      const laneX = (u * 2.0 - 1.0) * 41.0 + (hash3(i, 7.4, 2.6) - 0.5) * 3.5;
      const s = 0.9 + hash3(i, 4.3, 8.9) * 1.7; // 0.9..2.6m

      this._debris[i] = {
        isIce,
        isToeRunner,
        laneX: clamp(laneX, -42.0, 42.0),
        driftX: (hash3(i, 6.1, 9.2) - 0.5) * 4.0,
        phase: (i * 0.754877666 + hash3(i, 2.1, 5.9) * 0.2) % 1.0,
        speed: isToeRunner ? 0.38 + hash3(i, 3.4, 7.8) * 0.28 : 0.25 + hash3(i, 3.4, 7.8) * 0.18,
        bounceAmp: 0.9 + hash3(i, 8.2, 1.9) * 1.9,
        bounceFreq: 1.8 + hash3(i, 5.3, 6.4) * 1.7,
        sx: s * (0.82 + hash3(i, 9.1, 3.2) * 0.45),
        sy: s * (isIce ? 0.52 + hash3(i, 2.4, 6.8) * 0.36 : 0.72 + hash3(i, 2.4, 6.8) * 0.36),
        sz: s * (0.80 + hash3(i, 6.7, 1.5) * 0.44),
        rotX: hash3(i, 4.1, 2.3) * Math.PI * 2,
        rotY: hash3(i, 6.1, 4.3) * Math.PI * 2,
        rotZ: hash3(i, 8.1, 6.3) * Math.PI * 2,
        spinX: 2.2 + hash3(i, 5.8, 3.1) * 3.8,
        spinY: (hash3(i, 1.9, 7.4) - 0.5) * 3.4,
        spinZ: (hash3(i, 4.2, 8.6) - 0.5) * 3.4,
      };

      const palette = isIce ? iceColors : rockColors;
      tmpColor.setHex(palette[Math.floor(hash3(i, 8.8, 4.4) * palette.length)]);
      this._debrisMesh.setColorAt(i, tmpColor);
    }
    this._debrisMesh.instanceColor.needsUpdate = true;

    // --- Layer D: 12 Snapped Pine Logs / Uprooted Timber ---
    const barkColors = [0x5a3d28, 0x4f3522, 0x67462e, 0x543824];
    this._logs = new Array(LOG_COUNT_ENHANCED);
    for (let i = 0; i < LOG_COUNT_ENHANCED; i++) {
      const u = (i * 0.61803398875 + 0.29) % 1.0;
      const laneX = (u * 2.0 - 1.0) * 37.0 + (hash3(i, 2.9, 6.1) - 0.5) * 3.5;
      // Base geometry is 6.0m long -> uniform scale 0.75..1.33 yields 4.5..8.0m logs
      const uniformScale = 0.75 + hash3(i, 5.3, 1.7) * 0.58;

      this._logs[i] = {
        laneX: clamp(laneX, -38.0, 38.0),
        driftX: (hash3(i, 7.2, 4.8) - 0.5) * 3.6,
        phase: (i / LOG_COUNT_ENHANCED + hash3(i, 3.6, 8.2) * 0.12) % 1.0,
        speed: 0.21 + hash3(i, 4.4, 9.1) * 0.14,
        scale: uniformScale,
        heightOffset: 1.4 + hash3(i, 8.5, 2.7) * 1.8,
        rotX: hash3(i, 1.1, 7.7) * Math.PI * 2,
        rotY: hash3(i, 3.3, 5.5) * Math.PI * 2,
        rotZ: Math.PI * 0.35 + (hash3(i, 6.6, 2.2) - 0.5) * 1.4,
        spinX: 1.4 + hash3(i, 9.3, 3.8) * 2.1,
        spinY: (hash3(i, 2.5, 6.4) - 0.5) * 2.4,
        spinZ: (hash3(i, 7.8, 1.9) - 0.5) * 2.8,
      };

      tmpColor.setHex(barkColors[i % barkColors.length]);
      this._logMesh.setColorAt(i, tmpColor);
    }
    this._logMesh.instanceColor.needsUpdate = true;
  }

  /**
   * 3. Tight Crisp Impact Powder Kicks (ONLY small secondary bursts at the bottom toe,
   * NO translucent mist curtain or blurry giant cloud sprites).
   */
  _buildImpactPowderKicks() {
    this._puffTex = createCrispSnowPuffTexture();
    this._textures.push(this._puffTex);

    const positions = new Float32Array(SPRAY_COUNT_ENHANCED * 3);
    this._spray = new Array(SPRAY_COUNT_ENHANCED);

    for (let i = 0; i < SPRAY_COUNT_ENHANCED; i++) {
      const u = (i * 0.61803398875 + 0.73) % 1.0;
      const laneX = (u * 2.0 - 1.0) * 44.0 + (hash3(i, 3.7, 8.5) - 0.5) * 3.0;
      this._spray[i] = {
        laneX: clamp(laneX, -45.0, 45.0),
        driftX: (hash3(i, 6.3, 1.9) - 0.5) * 3.8,
        zOrigin: -5.0 - hash3(i, 2.4, 7.1) * 7.5,
        zKick: 3.5 + hash3(i, 8.9, 4.2) * 4.5,
        yPeak: 1.6 + hash3(i, 5.1, 3.3) * 2.6,
        phase: hash3(i, 9.4, 6.6),
        speed: 0.72 + hash3(i, 1.6, 4.8) * 0.58,
      };
    }

    const geo = new THREE.BufferGeometry();
    this._sprayPosAttr = new THREE.BufferAttribute(positions, 3);
    this._sprayPosAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('position', this._sprayPosAttr);
    this._geometries.push(geo);
    this._sprayGeo = geo;

    this._sprayMat = new THREE.PointsMaterial({
      color: 0xffffff,
      map: this._puffTex,
      size: 4.5,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      alphaTest: 0.04,
    });
    this._materials.push(this._sprayMat);

    this._sprayPoints = new THREE.Points(geo, this._sprayMat);
    this._sprayPoints.name = 'avalanche_toe_powder_kicks';
    this._sprayPoints.frustumCulled = false;
    this.group.add(this._sprayPoints);
  }

  _sampleGroundY(x, z) {
    const isSurf = this.course?.getChunkAtZ?.(z)?.kind === 'surf';
    if (isSurf) {
      return z * this._slopeGrade;
    }
    if (typeof this.terrain?.getHeight === 'function') {
      return this.terrain.getHeight(x, z);
    }
    return z * this._slopeGrade;
  }

  _updateGroundOffsets(dt, snap = false) {
    const cosY = Math.cos(this._currentYaw);
    const sinY = Math.sin(this._currentYaw);
    const blend = snap ? 1.0 : 1.0 - Math.exp(-8.0 * dt);

    for (let i = 0; i < GROUND_SAMPLE_COUNT; i++) {
      const lx = -GROUND_HALF_SPAN + i * GROUND_STEP;
      const wx = this._currentX + lx * cosY;
      const wz = this.z - lx * sinY;
      const wy = this._sampleGroundY(wx, wz);
      const rel = clamp(wy - this._currentY, -14.0, 34.0);
      this._groundTargets[i] = rel;
      this._groundOffsets[i] += (rel - this._groundOffsets[i]) * blend;
    }
  }

  /**
   * Conforms the 319-vertex solid snow-pile base mound smoothly to terrain columns
   * and applies a living forward-heaving surge undulation along the front tongue.
   */
  _updateSolidMound(animIntensity) {
    const cols = MOUND_SEGS_X + 1;
    const rows = MOUND_SEGS_Z + 1;

    for (let ix = 0; ix < cols; ix++) {
      const xn = (ix / MOUND_SEGS_X) * 2.0 - 1.0;
      this._colGroundY[ix] = this._sampleGroundOffsetLocal(xn * MOUND_HALF_WIDTH);
    }

    const posArr = this._moundPosAttr.array;
    const baseX = this._moundBaseX;
    const baseY = this._moundBaseY;
    const baseZ = this._moundBaseZ;
    const surgeAmp = this._moundSurgeAmp;
    const surgePhase = this._moundSurgePhase;
    const grade = this._slopeGrade;
    const heaveScale = 0.72 + animIntensity * 0.58;
    const phaseA = this.flowPhase * 1.85;
    const phaseB = this.flowPhase * 3.1;

    for (let iz = 0; iz < rows; iz++) {
      const rowOffset = iz * cols;
      for (let ix = 0; ix < cols; ix++) {
        const idx = rowOffset + ix;
        const amp = surgeAmp[idx];
        const ph = surgePhase[idx];

        const heave = amp > 0.001
          ? (Math.sin(phaseA + ph) * 0.70 + Math.cos(phaseB - ph * 1.35) * 0.30) * amp * heaveScale
          : 0.0;

        const x = baseX[idx];
        const z = baseZ[idx] - heave * 1.45;
        const y = this._colGroundY[ix] + baseY[idx] + heave * 0.72 + z * grade;

        const p3 = idx * 3;
        posArr[p3] = x;
        posArr[p3 + 1] = y;
        posArr[p3 + 2] = z;
      }
    }

    this._moundPosAttr.needsUpdate = true;
  }

  /**
   * Updates all 4 InstancedMesh granular-flow layers with zero heap allocations.
   */
  _updateInstancedLayers(dt, animIntensity) {
    const grade = this._slopeGrade;
    const cosY = Math.cos(this._currentYaw);
    const sinY = Math.sin(this._currentYaw);
    const speedMul = 0.72 + this.flowSpeed * 0.34 + animIntensity * 0.40;

    const pos = this._dummyPos;
    const quat = this._dummyQuat;
    const euler = this._dummyEuler;
    const scale = this._dummyScale;
    const mat = this._dummyMat;

    // --- Layer A: Large Fractured Snow Slab Blocks ---
    const slabCount = this._slabMesh.count;
    for (let i = 0; i < slabCount; i++) {
      const s = this._slabs[i];
      s.phase += s.speed * speedMul * dt;
      if (s.phase >= 1.0) s.phase -= Math.floor(s.phase);

      const t = s.phase;
      const x = s.laneX + s.driftX * t;
      const xn = clamp(x / MOUND_HALF_WIDTH, -1.0, 1.0);
      const arch = evalArchFactor(xn);
      const lobe = evalLobeFactor(xn);
      const horseshoe = evalHorseshoeZ(xn);

      // Piecewise downhill cascade along the snow-pile crest & front face
      let zLocal;
      let hAboveGround;
      if (t < 0.26) {
        const u = t / 0.26;
        zLocal = 19.5 - u * u * 14.0;
        hAboveGround = (0.56 + 0.45 * Math.sin(u * Math.PI * 0.5)) * (MOUND_APEX_HEIGHT + lobe * 3.0) * arch;
      } else if (t < 0.80) {
        const u = (t - 0.26) / 0.54;
        const accel = u * (0.64 + 0.36 * u);
        zLocal = 5.5 - accel * 13.8 - lobe * 4.8 * u;
        const drop = Math.cos(u * Math.PI * 0.5);
        hAboveGround = (0.14 + 0.87 * Math.pow(drop, 1.18)) * (MOUND_APEX_HEIGHT + lobe * 3.0) * arch;
      } else {
        const u = (t - 0.80) / 0.20;
        zLocal = -8.3 - lobe * 4.8 - u * 4.4;
        hAboveGround = (1.0 - u * 0.70) * 2.8 * arch;
      }

      const z = zLocal + horseshoe + s.zBias;
      const groundY = this._sampleGroundOffsetLocal(x);
      const bounce = Math.abs(Math.sin(t * Math.PI * s.hopFreq)) * s.hopAmp * (t > 0.22 ? 1.0 : 0.35);
      const y = groundY + hAboveGround + s.heightBias * arch + bounce + z * grade;

      // Smooth scale-in at crown & bury scale-out at toe (no abrupt popping)
      const fadeIn = t < 0.10 ? t / 0.10 : 1.0;
      const fadeOut = t > 0.88 ? (1.0 - t) / 0.12 : 1.0;
      const lifeScale = Math.max(0.01, fadeIn * fadeOut);

      // Head-over-heels downhill tumble (negative rotX pitches forward toward -Z)
      const tumbleBoost = t > 0.24 ? 1.35 : 0.65;
      s.rotX -= s.spinX * speedMul * tumbleBoost * dt;
      s.rotY += s.spinY * speedMul * dt;
      s.rotZ += s.spinZ * speedMul * dt;

      pos.set(x, y, z);
      euler.set(s.rotX, s.rotY, s.rotZ);
      quat.setFromEuler(euler);
      scale.set(s.sx * lifeScale, s.sy * lifeScale, s.sz * lifeScale);
      mat.compose(pos, quat, scale);
      this._slabMesh.setMatrixAt(i, mat);
    }
    this._slabMesh.instanceMatrix.needsUpdate = true;

    // --- Layer B: Fast Leading Snow Clods & Bouncing Blocks (real terrain height) ---
    const clodCount = this._clodMesh.count;
    for (let i = 0; i < clodCount; i++) {
      const c = this._clods[i];
      c.phase += c.speed * speedMul * dt;
      if (c.phase >= 1.0) c.phase -= Math.floor(c.phase);

      const t = c.phase;
      const x = c.laneX + c.driftX * t;
      const xn = clamp(x / MOUND_HALF_WIDTH, -1.0, 1.0);
      const lobe = evalLobeFactor(xn);
      const horseshoe = evalHorseshoeZ(xn);

      // Racing ahead along the leading debris tongue (zOff -2..-16m ahead of pile core)
      const z = c.zStart + horseshoe - lobe * 4.5 - t * c.reachZ;

      // Sample real world terrain height directly underneath this bouncing block
      const wx = this._currentX + x * cosY + z * sinY;
      const wz = this.z - x * sinY + z * cosY;
      const localGroundY = this._sampleGroundY(wx, wz) - this._currentY;

      // Crisp parabolic hop arcs decaying gently as the block runs out ahead
      const hopU = (t * c.bounceFreq) % 1.0;
      const parabola = 4.0 * hopU * (1.0 - hopU);
      const hopHeight = parabola * c.bounceAmp * (1.0 - t * 0.36);

      const fadeIn = t < 0.08 ? t / 0.08 : 1.0;
      const fadeOut = t > 0.88 ? (1.0 - t) / 0.12 : 1.0;
      const lifeScale = Math.max(0.01, fadeIn * fadeOut);
      const y = localGroundY + hopHeight + c.sy * 0.44 * lifeScale;

      c.rotX -= c.spinX * speedMul * dt;
      c.rotY += c.spinY * speedMul * dt;
      c.rotZ += c.spinZ * speedMul * dt;

      pos.set(x, y, z);
      euler.set(c.rotX, c.rotY, c.rotZ);
      quat.setFromEuler(euler);
      scale.set(c.sx * lifeScale, c.sy * lifeScale, c.sz * lifeScale);
      mat.compose(pos, quat, scale);
      this._clodMesh.setMatrixAt(i, mat);
    }
    this._clodMesh.instanceMatrix.needsUpdate = true;

    // --- Layer C: Contrast Debris Blocks (Glacial Ice Slabs & Alpine Slate Rocks) ---
    const debrisCount = this._debrisMesh.count;
    for (let i = 0; i < debrisCount; i++) {
      const d = this._debris[i];
      d.phase += d.speed * speedMul * dt;
      if (d.phase >= 1.0) d.phase -= Math.floor(d.phase);

      const t = d.phase;
      const x = d.laneX + d.driftX * t;
      const xn = clamp(x / MOUND_HALF_WIDTH, -1.0, 1.0);
      const arch = evalArchFactor(xn);
      const lobe = evalLobeFactor(xn);
      const horseshoe = evalHorseshoeZ(xn);

      let z;
      let y;
      if (d.isToeRunner) {
        // Heavy rocks & glacier ice crashing out ahead at the rubble toe on real ground
        z = -4.2 + horseshoe - lobe * 4.6 - t * 11.2;
        const wx = this._currentX + x * cosY + z * sinY;
        const wz = this.z - x * sinY + z * cosY;
        const localGroundY = this._sampleGroundY(wx, wz) - this._currentY;
        const hopU = (t * d.bounceFreq) % 1.0;
        const parabola = 4.0 * hopU * (1.0 - hopU);
        y = localGroundY + parabola * d.bounceAmp * (1.0 - t * 0.3) + d.sy * 0.45;
      } else {
        // Tumbling visibly down the middle & lower front snow wall for crisp contrast
        const accel = t * (0.60 + 0.40 * t);
        z = 8.0 - accel * 18.5 - lobe * 4.5 * t + horseshoe;
        const drop = Math.cos(Math.min(1.0, t * 1.08) * Math.PI * 0.5);
        const hWall = (0.08 + 0.88 * Math.pow(Math.max(0.0, drop), 1.15)) * (MOUND_APEX_HEIGHT + lobe * 2.5) * arch;
        const groundY = this._sampleGroundOffsetLocal(x);
        const hop = Math.abs(Math.sin(t * Math.PI * d.bounceFreq)) * d.bounceAmp * 0.65;
        y = groundY + hWall + hop + d.sy * 0.5 + z * grade;
      }

      const fadeIn = t < 0.08 ? t / 0.08 : 1.0;
      const fadeOut = t > 0.89 ? (1.0 - t) / 0.11 : 1.0;
      const lifeScale = Math.max(0.01, fadeIn * fadeOut);

      d.rotX -= d.spinX * speedMul * dt;
      d.rotY += d.spinY * speedMul * dt;
      d.rotZ += d.spinZ * speedMul * dt;

      pos.set(x, y, z);
      euler.set(d.rotX, d.rotY, d.rotZ);
      quat.setFromEuler(euler);
      scale.set(d.sx * lifeScale, d.sy * lifeScale, d.sz * lifeScale);
      mat.compose(pos, quat, scale);
      this._debrisMesh.setMatrixAt(i, mat);
    }
    this._debrisMesh.instanceMatrix.needsUpdate = true;

    // --- Layer D: Snapped Pine Logs / Uprooted Timber ---
    const logCount = this._logMesh.count;
    for (let i = 0; i < logCount; i++) {
      const l = this._logs[i];
      l.phase += l.speed * speedMul * dt;
      if (l.phase >= 1.0) l.phase -= Math.floor(l.phase);

      const t = l.phase;
      const x = l.laneX + l.driftX * t;
      const xn = clamp(x / MOUND_HALF_WIDTH, -1.0, 1.0);
      const arch = evalArchFactor(xn);
      const lobe = evalLobeFactor(xn);
      const horseshoe = evalHorseshoeZ(xn);

      // Pitching & rolling across the crest and steep front rubble of the avalanche
      const accel = t * (0.62 + 0.38 * t);
      const z = 11.0 - accel * 21.5 - lobe * 4.6 * t + horseshoe;
      const drop = Math.cos(Math.min(1.0, t * 1.04) * Math.PI * 0.5);
      const hWall = (0.14 + 0.90 * Math.pow(Math.max(0.0, drop), 1.1)) * (MOUND_APEX_HEIGHT + lobe * 2.8) * arch;
      const groundY = this._sampleGroundOffsetLocal(x);
      const pitchBounce = Math.abs(Math.sin(t * Math.PI * 2.2 + i)) * 1.45;
      const y = groundY + hWall + l.heightOffset + pitchBounce + z * grade;

      const fadeIn = t < 0.10 ? t / 0.10 : 1.0;
      const fadeOut = t > 0.88 ? (1.0 - t) / 0.12 : 1.0;
      const s = Math.max(0.01, l.scale * fadeIn * fadeOut);

      l.rotX -= l.spinX * speedMul * dt;
      l.rotY += l.spinY * speedMul * dt;
      l.rotZ += l.spinZ * speedMul * dt;

      pos.set(x, y, z);
      euler.set(l.rotX, l.rotY, l.rotZ);
      quat.setFromEuler(euler);
      scale.set(s, s, s);
      mat.compose(pos, quat, scale);
      this._logMesh.setMatrixAt(i, mat);
    }
    this._logMesh.instanceMatrix.needsUpdate = true;
  }

  /**
   * Updates localized crisp white snow-puff kicks along the ground-impact toe.
   */
  _updateImpactPowderKicks(dt, animIntensity) {
    const arr = this._sprayPosAttr.array;
    const activeCount = this._activeSprayCount;
    const speedMul = 0.78 + this.flowSpeed * 0.34 + animIntensity * 0.45;
    const grade = this._slopeGrade;

    for (let i = 0; i < activeCount; i++) {
      const p = this._spray[i];
      p.phase += p.speed * speedMul * dt;
      if (p.phase >= 1.0) p.phase -= Math.floor(p.phase);

      const t = p.phase;
      const x = p.laneX + p.driftX * t;
      const xn = clamp(x / MOUND_HALF_WIDTH, -1.0, 1.0);
      const lobe = evalLobeFactor(xn);
      const horseshoe = evalHorseshoeZ(xn);

      // Kick forward & upward right from where leading snow blocks slam into the slope
      const z = p.zOrigin + horseshoe - lobe * 4.6 - t * p.zKick;
      const groundY = this._sampleGroundOffsetLocal(x);
      const kickArc = 4.0 * t * (1.0 - t); // crisp ballistic burst up & down
      const y = groundY + 0.45 + kickArc * p.yPeak * (0.8 + animIntensity * 0.35) + z * grade;

      const idx = i * 3;
      arr[idx] = x;
      arr[idx + 1] = y;
      arr[idx + 2] = z;
    }

    this._sprayPosAttr.needsUpdate = true;
    this._sprayMat.opacity = clamp(0.68 + animIntensity * 0.24, 0.58, 0.92);
  }

  setSunDirection(dir) {
    if (!dir) return;
    if (Number.isFinite(dir.x) && Number.isFinite(dir.y) && Number.isFinite(dir.z)) {
      this._sunDir.set(dir.x, dir.y, dir.z);
      if (this._sunDir.lengthSq() > 1e-5) {
        this._sunDir.normalize();
      }
    }
  }

  reset(playerZ = 0, startGap = 36) {
    this._slopeGrade = this.terrain?.map?.slopeGrade ?? WORLD.SLOPE_GRADE;
    this.gap = clamp(startGap, 18, 96);
    this.prevGap = this.gap;
    this.z = playerZ + this.gap;
    this.intensity = clamp(1 - (this.gap - 20) / 54, 0, 1);
    this.time = 0;
    this.introTime = 0;
    this.flowSpeed = 1.8;
    this.flowPhase = 0;

    const targetX =
      typeof this.terrain?.getValleyCenterX === 'function'
        ? this.terrain.getValleyCenterX(this.z)
        : 0;
    const targetY = this._sampleGroundY(targetX, this.z);

    this._currentX = targetX;
    this._currentY = targetY;
    this._initialized = true;
    this.group.position.set(targetX, targetY, this.z);

    const xAhead =
      typeof this.terrain?.getValleyCenterX === 'function'
        ? this.terrain.getValleyCenterX(this.z - 12)
        : targetX;
    this._currentYaw = Math.atan2(xAhead - targetX, -12) * 0.35;
    this.group.rotation.set(0, this._currentYaw, 0);

    this._updateGroundOffsets(0, true);
    this._updateSolidMound(this.intensity);
    this._updateInstancedLayers(0, this.intensity);
    this._updateImpactPowderKicks(0, this.intensity);

    this.setVisible(true);
  }

  setVisible(flag) {
    this.visible = !!flag;
    this.group.visible = this.visible;
  }

  setGraphicsMode(mode) {
    const next = mode === 'classic' ? 'classic' : 'enhanced';
    this.graphicsMode = next;
    const isEnhanced = next === 'enhanced';

    this._slabMesh.count = isEnhanced ? SLAB_COUNT_ENHANCED : SLAB_COUNT_CLASSIC;
    this._clodMesh.count = isEnhanced ? CLOD_COUNT_ENHANCED : CLOD_COUNT_CLASSIC;
    this._debrisMesh.count = isEnhanced ? DEBRIS_COUNT_ENHANCED : DEBRIS_COUNT_CLASSIC;
    this._logMesh.count = isEnhanced ? LOG_COUNT_ENHANCED : LOG_COUNT_CLASSIC;

    this._activeSprayCount = isEnhanced ? SPRAY_COUNT_ENHANCED : SPRAY_COUNT_CLASSIC;
    this._sprayGeo.setDrawRange(0, this._activeSprayCount);

    if (this._initialized) {
      this._updateInstancedLayers(0, this.intensity);
      this._updateImpactPowderKicks(0, this.intensity);
    }
  }

  update(dt, playerPos, playerSpeed = 0, opts = {}) {
    const isIntro = !!opts.isIntro;
    const isCrashed = !!opts.isCrashed;
    const isPaused = !!opts.isPaused;

    if (isPaused || !this.visible) {
      return { z: this.z, gap: this.gap, intensity: this.intensity };
    }

    const safeDt = clamp(dt || 0, 0, 0.08);
    this.time += safeDt;

    if (opts.sunDir) {
      this.setSunDirection(opts.sunDir);
    }
    if (opts.fogColor && typeof opts.fogColor.r === 'number') {
      this._fogColor.copy(opts.fogColor);
    } else if (this.scene?.fog?.color) {
      this._fogColor.copy(this.scene.fog.color);
    }

    this._slopeGrade = this.terrain?.map?.slopeGrade ?? WORLD.SLOPE_GRADE;
    const pZ = playerPos && Number.isFinite(playerPos.z) ? playerPos.z : 0;
    const speed = Number.isFinite(playerSpeed) ? Math.max(0, playerSpeed) : 0;

    if (!this._initialized) {
      this.reset(pZ, this.gap);
    }

    // Distance dynamics across intro, crash, slow cruise, and high-speed riding
    let targetGap = 46;
    let lerpRate = 1.05;

    if (isIntro) {
      // Start around ~34m behind and rush menacingly to ~22-25m to fill camera view
      if (this.introTime === 0 && this.gap > 35.0) {
        this.gap = 34.5;
      }
      this.introTime += safeDt;
      targetGap = 22.4 + 11.6 * Math.exp(-this.introTime * 0.95) + Math.sin(this.time * 1.15) * 0.7;
      lerpRate = 2.6;
    } else if (isCrashed) {
      targetGap = 32.0 + Math.sin(this.time * 2.2) * 1.0;
      lerpRate = 2.2;
    } else if (speed < 18) {
      const t = speed / 18;
      targetGap = 37.0 + t * 8.0; // 37..45m menacing surge without invading chase camera
      lerpRate = 2.2;
    } else if (speed < 45) {
      const t = (speed - 18) / (45 - 18);
      targetGap = 45.0 + t * 21.0; // 45..66m
      lerpRate = 1.45;
    } else {
      const t = clamp((speed - 45) / 30, 0, 1);
      targetGap = 66.0 + t * 18.0; // 66..84m pushed back by fast riding
      lerpRate = 1.05;
    }

    this.prevGap = this.gap;
    const gapBlend = 1 - Math.exp(-lerpRate * safeDt);
    this.gap = clamp(this.gap + (targetGap - this.gap) * gapBlend, isIntro ? 18 : 34, 96);
    this.z = pZ + this.gap;

    // Hard chase-camera clearance guardrail whenever the camera is behind the rider:
    // keeps mound lobes & leading clods strictly behind the camera lens so they never block view!
    if (opts.cameraPos && Number.isFinite(opts.cameraPos.z) && opts.cameraPos.z > pZ + 2.0) {
      const minSafeZ = opts.cameraPos.z + (isCrashed ? 18.0 : 21.5);
      if (this.z < minSafeZ) {
        this.z = minSafeZ;
        this.gap = clamp(this.z - pZ, 18, 96);
      }
    }

    this.intensity = isIntro
      ? clamp(1 - (this.gap - 20) / 54, 0, 1)
      : clamp(1 - (this.gap - 34) / 48, 0, 1);

    // Real integrated granular downhill flow velocity & phase
    const closingRate = safeDt > 1e-4 ? clamp((this.prevGap - this.gap) / safeDt, -12, 24) : 0;
    const slopePressure = clamp(this._slopeGrade / 0.215, 0.85, 1.38);
    const animIntensity = isIntro
      ? Math.max(this.intensity, 0.90)
      : isCrashed
        ? Math.max(this.intensity, 0.94)
        : this.intensity;
    const targetFlowSpeed =
      (1.25 + animIntensity * 1.65 + Math.max(0, closingRate) * 0.10) * slopePressure;
    this.flowSpeed += (targetFlowSpeed - this.flowSpeed) * (1 - Math.exp(-3.8 * safeDt));
    this.flowPhase += this.flowSpeed * safeDt;

    // Track valley centerline smoothly & hug ground elevation
    const targetX =
      typeof this.terrain?.getValleyCenterX === 'function'
        ? this.terrain.getValleyCenterX(this.z)
        : 0;
    const targetY = this._sampleGroundY(targetX, this.z);

    const posBlend = 1 - Math.exp(-5.0 * safeDt);
    this._currentX += (targetX - this._currentX) * posBlend;
    this._currentY += (targetY - this._currentY) * (1 - Math.exp(-8.0 * safeDt));
    this.group.position.set(this._currentX, this._currentY, this.z);

    const xAhead =
      typeof this.terrain?.getValleyCenterX === 'function'
        ? this.terrain.getValleyCenterX(this.z - 12)
        : targetX;
    const targetYaw = Math.atan2(xAhead - targetX, -12) * 0.35;
    this._currentYaw += (targetYaw - this._currentYaw) * posBlend;
    this.group.rotation.y = this._currentYaw;

    // Update terrain profile, solid snow-pile mound, 4 instanced debris layers & toe powder kicks
    this._updateGroundOffsets(safeDt, false);
    this._updateSolidMound(animIntensity);
    this._updateInstancedLayers(safeDt, animIntensity);
    this._updateImpactPowderKicks(safeDt, animIntensity);

    return { z: this.z, gap: this.gap, intensity: this.intensity };
  }

  getPosition() {
    return this.group.position;
  }

  getGap() {
    return this.gap;
  }

  getIntensity() {
    return this.intensity;
  }

  dispose() {
    if (this.group.parent) {
      this.group.parent.remove(this.group);
    }
    for (let i = 0; i < this._geometries.length; i++) {
      this._geometries[i].dispose();
    }
    for (let i = 0; i < this._materials.length; i++) {
      this._materials[i].dispose();
    }
    for (let i = 0; i < this._textures.length; i++) {
      this._textures[i].dispose();
    }
    this._geometries.length = 0;
    this._materials.length = 0;
    this._textures.length = 0;
  }
}
