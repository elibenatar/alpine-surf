import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {
  createGodRaysPass,
  updateGodRaysUniforms,
} from './VolumetricLighting.js';
import { createContactShadowTexture } from './ProceduralTextures.js';
import { WORLD } from '../config.js';

// ---------------------------------------------------------------------------
// Halton (2, 3) 8-point low-discrepancy sub-pixel jitter sequence for TAA
// ---------------------------------------------------------------------------

const HALTON_JITTER = [
  [0.5 - 0.5, 0.3333333 - 0.5],
  [0.25 - 0.5, 0.6666667 - 0.5],
  [0.75 - 0.5, 0.1111111 - 0.5],
  [0.125 - 0.5, 0.4444444 - 0.5],
  [0.625 - 0.5, 0.7777778 - 0.5],
  [0.375 - 0.5, 0.2222222 - 0.5],
  [0.875 - 0.5, 0.5555556 - 0.5],
  [0.0625 - 0.5, 0.8888889 - 0.5],
];

// ---------------------------------------------------------------------------
// Deterministic seamless noise, Voronoi & PBR Resource-Pack Baker
// ---------------------------------------------------------------------------

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function fade(t) {
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstepVal(edge0, edge1, x) {
  const t = clamp01((x - edge0) / Math.max(1e-6, edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function hash2Periodic(ix, iy, px, py, seed) {
  const x = ((ix % px) + px) % px;
  const y = ((iy % py) + py) % py;
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) | 0;
  n = Math.imul(n, 1274126177) | 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function periodicNoise(u, v, px, py, seed) {
  const x = u * px;
  const y = v * py;
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = fade(x - x0);
  const fy = fade(y - y0);

  const n00 = hash2Periodic(x0, y0, px, py, seed);
  const n10 = hash2Periodic(x0 + 1, y0, px, py, seed);
  const n01 = hash2Periodic(x0, y0 + 1, px, py, seed);
  const n11 = hash2Periodic(x0 + 1, y0 + 1, px, py, seed);

  return lerp(lerp(n00, n10, fx), lerp(n01, n11, fx), fy);
}

function periodicFbm(u, v, basePx, basePy, octaves, seed) {
  let value = 0;
  let amp = 0.5;
  let norm = 0;
  let px = basePx;
  let py = basePy;
  for (let i = 0; i < octaves; i++) {
    value += amp * periodicNoise(u, v, px, py, seed + i * 41);
    norm += amp;
    amp *= 0.5;
    px *= 2;
    py *= 2;
  }
  return value / norm;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildPeriodicCells(cellsX, cellsY, seed) {
  const rng = mulberry32(seed);
  const pts = new Float32Array(cellsX * cellsY * 2);
  for (let cy = 0; cy < cellsY; cy++) {
    for (let cx = 0; cx < cellsX; cx++) {
      const idx = (cy * cellsX + cx) * 2;
      pts[idx] = cx + 0.14 + rng() * 0.72;
      pts[idx + 1] = cy + 0.14 + rng() * 0.72;
    }
  }
  return pts;
}

function sampleCellEdge(u, v, cellsX, cellsY, pts) {
  const x = u * cellsX;
  const y = v * cellsY;
  const gx = Math.floor(x);
  const gy = Math.floor(y);
  let d1 = 1e9;
  let d2 = 1e9;
  let cellId = 0;

  for (let oy = -1; oy <= 1; oy++) {
    for (let ox = -1; ox <= 1; ox++) {
      const nx = ((gx + ox) % cellsX + cellsX) % cellsX;
      const ny = ((gy + oy) % cellsY + cellsY) % cellsY;
      const idx = (ny * cellsX + nx) * 2;
      const px = pts[idx] - nx + gx + ox;
      const py = pts[idx + 1] - ny + gy + oy;
      const dx = x - px;
      const dy = y - py;
      const d = dx * dx + dy * dy;
      if (d < d1) {
        d2 = d1;
        d1 = d;
        cellId = ny * cellsX + nx;
      } else if (d < d2) {
        d2 = d;
      }
    }
  }
  return { edge: Math.sqrt(d2) - Math.sqrt(d1), d1: Math.sqrt(d1), cellId };
}

/**
 * Computes a smooth chamfered block-edge bevel height profile for tiled voxel/block geometry,
 * softening harsh 90-degree edges via procedural normal maps without altering collision geometry.
 */
function tileBevelHeight(u, v, cellsU, cellsV, bevelWidth = 0.08) {
  const fu = (u * cellsU) % 1;
  const fv = (v * cellsV) % 1;
  const du = Math.min(fu, 1 - fu);
  const dv = Math.min(fv, 1 - fv);
  const bu = smoothstepVal(0, bevelWidth, du);
  const bv = smoothstepVal(0, bevelWidth, dv);
  return Math.min(bu, bv);
}

/**
 * Bakes a full 4-map procedural PBR set:
 *   - albedoMap    (THREE.SRGBColorSpace) — rich micro-detail normalized to preserve biome tint
 *   - normalMap    (THREE.NoColorSpace)   — 3x3 Sobel tangent-space normals + optional block bevel
 *   - roughnessMap (THREE.NoColorSpace)   — physical glossy-vs-matte micro-roughness
 *   - heightMap    (THREE.NoColorSpace)   — linear elevation / bump map
 */
function bakeExtremePbrSet(size, sampleFn, { normalStrength = 3.0, repeat = 1 } = {}) {
  const heights = new Float32Array(size * size);
  const albedoData = new Uint8Array(size * size * 4);
  const roughData = new Uint8Array(size * size * 4);
  const heightData = new Uint8Array(size * size * 4);

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const res = sampleFn(u, v, x, y);
      const p = y * size + x;
      const h = clamp01(res.h);
      heights[p] = h;

      const o = p * 4;
      albedoData[o] = Math.round(clamp01(res.cr) * 255);
      albedoData[o + 1] = Math.round(clamp01(res.cg) * 255);
      albedoData[o + 2] = Math.round(clamp01(res.cb) * 255);
      albedoData[o + 3] = 255;

      const rv = Math.round(clamp01(res.r) * 255);
      roughData[o] = rv;
      roughData[o + 1] = rv;
      roughData[o + 2] = rv;
      roughData[o + 3] = 255;

      const hv = Math.round(h * 255);
      heightData[o] = hv;
      heightData[o + 1] = hv;
      heightData[o + 2] = hv;
      heightData[o + 3] = 255;
    }
  }

  const normData = new Uint8Array(size * size * 4);
  const hAt = (x, y) => heights[((y + size) % size) * size + ((x + size) % size)];

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const tl = hAt(x - 1, y - 1);
      const t = hAt(x, y - 1);
      const tr = hAt(x + 1, y - 1);
      const l = hAt(x - 1, y);
      const r = hAt(x + 1, y);
      const bl = hAt(x - 1, y + 1);
      const b = hAt(x, y + 1);
      const br = hAt(x + 1, y + 1);

      const dX = (tr + 2 * r + br) - (tl + 2 * l + bl);
      const dY = (bl + 2 * b + br) - (tl + 2 * t + tr);

      let nx = -dX * normalStrength;
      let ny = -dY * normalStrength;
      let nz = 1.0;
      const invLen = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz);
      nx *= invLen;
      ny *= invLen;
      nz *= invLen;

      const o = (y * size + x) * 4;
      normData[o] = Math.round((nx * 0.5 + 0.5) * 255);
      normData[o + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      normData[o + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      normData[o + 3] = 255;
    }
  }

  const configureTex = (data, isSrgb) => {
    const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat, repeat);
    tex.anisotropy = 8;
    tex.magFilter = THREE.LinearFilter;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.generateMipmaps = true;
    tex.colorSpace = isSrgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tex.needsUpdate = true;
    return tex;
  };

  return {
    albedoMap: configureTex(albedoData, true),
    normalMap: configureTex(normData, false),
    roughnessMap: configureTex(roughData, false),
    heightMap: configureTex(heightData, false),
  };
}

/**
 * Lazily builds the high-res 8-archetype photorealistic PBR resource pack for "Extreme" mode.
 * Albedo maps are strictly sRGB; Normal, Roughness & Height maps are strictly Linear (NoColorSpace).
 */
function createExtremePbrPack(isMobile = false) {
  const S = isMobile ? 256 : 512;

  // 1. Snow: wind-carved sastrugi drifts, cool micro-troughs, crystalline crust & diamond glints
  const snowRng = mulberry32(4101);
  const snow = bakeExtremePbrSet(
    S,
    (u, v) => {
      const warp = periodicFbm(u, v, 4, 4, 3, 17) * 0.24;
      const sastrugi = 0.5 + 0.5 * Math.sin((u * 5.0 + v * 2.0 + warp * 3.4) * Math.PI * 2);
      const cross = 0.5 + 0.5 * Math.sin((u * 2.0 - v * 4.0 + warp * 2.2) * Math.PI * 2);
      const drift = periodicFbm(u, v, 8, 5, 4, 61);
      const crystal = periodicNoise(u, v, 64, 64, 109);
      const glint = snowRng() > 0.992 ? 1.0 : 0.0;

      const h = Math.pow(sastrugi, 1.28) * 0.42 + cross * 0.16 + drift * 0.30 + crystal * 0.12;
      // Neutral-bright snow albedo with subtle icy-blue micro-troughs & crisp sunlit crests
      const crest = 0.87 + h * 0.13;
      const troughBlue = (1.0 - h) * 0.045;
      const cr = crest - troughBlue * 0.65 + glint * 0.06;
      const cg = crest - troughBlue * 0.22 + glint * 0.06;
      const cb = crest + troughBlue * 0.55 + glint * 0.08;
      // Glazed wind-crust ridges are glossier; powder troughs stay soft
      const r = 0.72 - Math.pow(sastrugi, 1.5) * 0.26 + (1 - crystal) * 0.09 - glint * 0.56;
      return { h, cr, cg, cb, r };
    },
    { normalStrength: 3.1, repeat: 2 }
  );

  // 2. Stone: stratified granite blocks, chamfered bevel seams, quartz crystal flecks & subtle lichen
  const stoneMacro = buildPeriodicCells(4, 4, 2311);
  const stoneMicro = buildPeriodicCells(12, 12, 5171);
  const stone = bakeExtremePbrSet(
    S,
    (u, v) => {
      const wx = (periodicFbm(u, v, 4, 4, 3, 29) - 0.5) * 0.075;
      const wy = (periodicFbm(u, v, 4, 4, 3, 83) - 0.5) * 0.075;
      const wu = (u + wx + 1) % 1;
      const wv = (v + wy + 1) % 1;
      const cM = sampleCellEdge(wu, wv, 4, 4, stoneMacro);
      const cS = sampleCellEdge(wu, wv, 12, 12, stoneMicro);
      const crackM = smoothstepVal(0.0, 0.12, cM.edge);
      const crackS = smoothstepVal(0.0, 0.14, cS.edge);
      const plateTone = (((cM.cellId * 19) % 13) / 12) * 0.22;
      const strata = 0.5 + 0.5 * Math.sin((v * 14.0 + wx * 8.0) * Math.PI * 2);
      const grain = periodicFbm(u, v, 20, 20, 4, 151);
      const mica = periodicNoise(u, v, 96, 96, 233);
      const quartz = mica > 0.88 ? 1.0 : 0.0;
      const bevel = tileBevelHeight(u, v, 2, 2, 0.075);

      const rawH =
        (0.28 + plateTone + strata * 0.14 + grain * 0.26 + mica * 0.10) *
        (0.22 + 0.78 * crackM) *
        (0.74 + 0.26 * crackS);
      const h = rawH * (0.76 + 0.24 * bevel);

      // Rich chiseled granite albedo (crevice AO baked cleanly + warm/cool mineral speckling)
      const ao = (0.52 + 0.48 * crackM) * (0.82 + 0.18 * crackS) * (0.86 + 0.14 * bevel);
      const baseLum = (0.72 + plateTone * 0.65 + grain * 0.20 + quartz * 0.18) * ao;
      const lichen = smoothstepVal(0.68, 0.85, periodicFbm(u, v, 6, 6, 3, 307)) * crackM * 0.16;
      const cr = baseLum * (0.98 - lichen * 0.25);
      const cg = baseLum * (0.99 + lichen * 0.18);
      const cb = baseLum * (1.02 - lichen * 0.35);
      const r = 0.86 - crackM * 0.14 - grain * 0.10 - quartz * 0.52;
      return { h, cr, cg, cb, r };
    },
    { normalStrength: 4.2, repeat: 1 }
  );

  // 3. Dirt: rich damp alpine mountain soil, frost-heaved gravel pebbles & fibrous loam
  const dirtPebbles = buildPeriodicCells(14, 14, 6131);
  const dirt = bakeExtremePbrSet(
    S,
    (u, v) => {
      const loam = periodicFbm(u, v, 8, 8, 4, 349);
      const grit = periodicNoise(u, v, 64, 64, 431);
      const peb = sampleCellEdge(u, v, 14, 14, dirtPebbles);
      const isPeb = smoothstepVal(0.05, 0.22, peb.edge) * (((peb.cellId * 7) % 5) === 0 ? 1.0 : 0.35);
      const moisture = periodicFbm(u, v, 5, 5, 3, 509);

      const h = loam * 0.56 + grit * 0.18 + isPeb * 0.26;
      const shade = 0.66 + h * 0.34 - (1 - moisture) * 0.08;
      const cr = shade * (1.04 - isPeb * 0.06);
      const cg = shade * (0.92 + isPeb * 0.04);
      const cb = shade * (0.80 + isPeb * 0.10);
      const r = 0.86 - moisture * 0.24 - isPeb * 0.10;
      return { h, cr, cg, cb, r };
    },
    { normalStrength: 3.4, repeat: 2 }
  );

  // 4. Wood: deeply furrowed alpine pine bark, vertical fibers, warm heartwood & chamfered plank/log bevel
  const wood = bakeExtremePbrSet(
    S,
    (u, v) => {
      const sway = (periodicFbm(u, v, 3, 2, 2, 313) - 0.5) * 0.055;
      const su = (u + sway + 1) % 1;
      const furrow = periodicFbm(su, v, 16, 3, 4, 439);
      const ridge = Math.pow(clamp01(Math.abs(furrow * 2 - 1) * 1.22), 0.68);
      const crossSplit = smoothstepVal(0.0, 0.12, Math.abs(periodicNoise(su, v, 8, 12, 541) - 0.5));
      const fiber = periodicNoise(su, v, 80, 10, 641);
      const bevel = tileBevelHeight(u, v, 2, 1, 0.055);

      const h = (ridge * 0.72 + fiber * 0.28) * (0.62 + 0.38 * crossSplit) * (0.82 + 0.18 * bevel);
      const ao = 0.54 + 0.46 * ridge * (0.78 + 0.22 * crossSplit);
      const warm = 0.74 + h * 0.32;
      const cr = warm * ao * 1.06;
      const cg = warm * ao * 0.94;
      const cb = warm * ao * 0.80;
      const r = 0.90 - h * 0.28;
      return { h, cr, cg, cb, r };
    },
    { normalStrength: 3.8, repeat: 1 }
  );

  // 5. Metal: brushed forged steel, chamfered 45-degree panel bevels & polished grind streaks
  const metalRng = mulberry32(8317);
  const rowBase = new Float32Array(S);
  for (let y = 0; y < S; y++) rowBase[y] = metalRng();
  const metal = bakeExtremePbrSet(
    S,
    (u, v, _x, y) => {
      const longStreak = periodicNoise(u, v, 3, 96, 727);
      const fineStreak = periodicNoise(u, v, 6, 160, 839);
      const wear = periodicFbm(u, v, 4, 4, 3, 941);
      const bevel = tileBevelHeight(u, v, 2, 2, 0.065);

      const h = (0.30 + rowBase[y] * 0.14 + longStreak * 0.34 + fineStreak * 0.22) * (0.72 + 0.28 * bevel);
      const edgeHighlight = (1.0 - bevel) * 0.14;
      const sheen = 0.80 + longStreak * 0.16 + wear * 0.08 - edgeHighlight;
      const cr = sheen * 0.97;
      const cg = sheen * 0.99;
      const cb = sheen * 1.03;
      const r = 0.12 + (1 - longStreak) * 0.16 + wear * 0.12 + (1 - bevel) * 0.12;
      return { h, cr, cg, cb, r };
    },
    { normalStrength: 2.5, repeat: 1 }
  );

  // 6. Grass / Foliage: dense layered evergreen pine needles & alpine tuft variation with waxy sheen
  const grass = bakeExtremePbrSet(
    S,
    (u, v) => {
      const cluster = periodicFbm(u, v, 10, 10, 4, 1031);
      const nA = periodicNoise(u, v, 48, 16, 1129);
      const nB = periodicNoise(u, v, 16, 48, 1237);
      const blades = Math.max(nA, nB);
      const micro = periodicNoise(u, v, 96, 96, 1327);

      const h = cluster * 0.44 + blades * 0.44 + micro * 0.12;
      const tipLift = smoothstepVal(0.45, 0.92, h);
      const ao = 0.56 + 0.44 * h;
      const cr = ao * (0.86 + tipLift * 0.20);
      const cg = ao * (1.02 + tipLift * 0.14);
      const cb = ao * (0.84 + tipLift * 0.08);
      // Waxy pine-needle & blade tips catch crisp sunlight; deep shadows stay matte
      const r = 0.78 - tipLift * 0.30;
      return { h, cr, cg, cb, r };
    },
    { normalStrength: 3.4, repeat: 2 }
  );

  // 7. Fabric: crisp woven technical ripstop ski-shell / banner cloth with stitched seam bevels
  const fabric = bakeExtremePbrSet(
    S,
    (u, v) => {
      const warpLine = Math.abs(Math.sin(u * 56 * Math.PI));
      const weftLine = Math.abs(Math.sin(v * 56 * Math.PI));
      const ripstop = (warpLine > 0.93 || weftLine > 0.93) ? 0.24 : 0.0;
      const weave = 0.5 + 0.5 * Math.sin(u * 80 * Math.PI) * Math.sin(v * 80 * Math.PI);
      const fold = periodicFbm(u, v, 5, 5, 3, 1409);
      const bevel = tileBevelHeight(u, v, 2, 2, 0.045);

      const h = (weave * 0.32 + ripstop + fold * 0.44) * (0.85 + 0.15 * bevel);
      const lum = 0.86 + weave * 0.08 + ripstop * 0.10 - (1 - bevel) * 0.10;
      const r = 0.58 - weave * 0.12 - ripstop * 0.14 + (1 - fold) * 0.08;
      return { h, cr: lum, cg: lum, cb: lum * 1.01, r };
    },
    { normalStrength: 2.0, repeat: 2 }
  );

  // 8. Ice / Water: glacial flow ripples, caustic crystalline veins & glossy roughness variation
  const ice_water = bakeExtremePbrSet(
    S,
    (u, v) => {
      const w1 = 0.5 + 0.5 * Math.sin((u * 3.0 + v * 6.0 + periodicFbm(u, v, 4, 4, 3, 1511) * 1.8) * Math.PI * 2);
      const w2 = 0.5 + 0.5 * Math.sin((u * 7.0 - v * 4.0 + periodicFbm(u, v, 6, 6, 3, 1601) * 1.4) * Math.PI * 2);
      const striations = periodicNoise(u, v, 4, 56, 1709);
      const crystal = periodicFbm(u, v, 10, 10, 4, 1811);
      const frost = periodicNoise(u, v, 48, 48, 1907);

      const h = w1 * 0.32 + w2 * 0.24 + striations * 0.22 + crystal * 0.22;
      const caustic = Math.pow(w1 * w2, 1.8) * 0.20;
      const cr = 0.82 + caustic * 0.6 + frost * 0.08;
      const cg = 0.94 + caustic * 0.7 + crystal * 0.05;
      const cb = 1.00;
      // Mirror-glossy wet glacial ripples (0.06) contrasted with frosted ski-scratched bands (0.32)
      const r = 0.05 + (1 - crystal) * 0.14 + frost * 0.11 + striations * 0.08;
      return { h, cr, cg, cb, r };
    },
    { normalStrength: 2.2, repeat: 1 }
  );

  return { snow, stone, dirt, wood, metal, grass, fabric, ice_water };
}

// ---------------------------------------------------------------------------
// High-Contrast Physical Linear HDRI Generator -> PMREM IBL
// ---------------------------------------------------------------------------

const _cTop = new THREE.Color();
const _cMid = new THREE.Color();
const _cHor = new THREE.Color();
const _cSun = new THREE.Color();
const _cGnd = new THREE.Color();
const _vSun = new THREE.Vector3();

function generateExtremeHDRI(renderer, palette = {}) {
  const W = 256;
  const H = 128;
  const data = new Uint16Array(W * H * 4);
  const toHalf = THREE.DataUtils.toHalfFloat;

  _cTop.set(palette.top ?? 0x0d47a1);
  _cMid.set(palette.mid ?? 0x54a8eb);
  _cHor.set(palette.horizon ?? 0xffdda8);
  _cSun.set(palette.sun ?? 0xfff3dc);

  // Rich Rayleigh zenith saturation so sky reflections on water, ice & steel pop vibrantly
  _cTop.r = Math.pow(Math.max(0, _cTop.r), 1.22);
  _cTop.g = Math.pow(Math.max(0, _cTop.g), 1.20);
  _cTop.b = Math.pow(Math.max(0, _cTop.b), 1.12);
  _cGnd.copy(_cHor).lerp(_cMid, 0.55).multiplyScalar(0.42);

  if (palette.sunDir && palette.sunDir.isVector3) {
    _vSun.copy(palette.sunDir).normalize();
  } else if (Array.isArray(palette.sunDir) && palette.sunDir.length >= 3) {
    _vSun.set(palette.sunDir[0], palette.sunDir[1], palette.sunDir[2]).normalize();
  } else {
    _vSun.set(0.46, 0.36, -0.81).normalize();
  }
  const sunLift = Math.max(0.18, _vSun.y);
  const isNight = (_cTop.r + _cTop.g + _cTop.b) < 0.08;
  const hdrSunPeak = isNight ? 7.5 : 22.0;
  const hdrCoronaPeak = isNight ? 1.8 : 4.6;

  for (let y = 0; y < H; y++) {
    const v = (y + 0.5) / H;
    const phi = (v - 0.5) * Math.PI;
    const sinPhi = Math.sin(phi);
    const cosPhi = Math.cos(phi);

    for (let x = 0; x < W; x++) {
      const u = (x + 0.5) / W;
      const theta = u * Math.PI * 2;
      const dx = Math.cos(theta) * cosPhi;
      const dy = sinPhi;
      const dz = Math.sin(theta) * cosPhi;

      let r = 0;
      let g = 0;
      let b = 0;

      if (dy >= 0) {
        const tMid = clamp01(dy / 0.32);
        const smMid = tMid * tMid * (3 - 2 * tMid);
        const tTop = clamp01((dy - 0.22) / 0.68);
        const smTop = tTop * tTop * (3 - 2 * tTop);

        r = lerp(lerp(_cHor.r, _cMid.r, smMid), _cTop.r, smTop);
        g = lerp(lerp(_cHor.g, _cMid.g, smMid), _cTop.g, smTop);
        b = lerp(lerp(_cHor.b, _cMid.b, smMid), _cTop.b, smTop);

        // Snow-capped alpine ridge silhouette in the reflection horizon
        const ridgeH =
          0.036 +
          0.032 * Math.abs(Math.sin(theta * 5.0 + 0.7)) +
          0.020 * Math.abs(Math.sin(theta * 11.0 - 1.2)) +
          0.012 * Math.sin(theta * 19.0 + 2.1);
        if (dy < ridgeH) {
          const snowLine = smoothstepVal(ridgeH * 0.45, ridgeH * 0.85, dy);
          const mR = lerp(_cMid.r * 0.34, _cHor.r * 1.06 + 0.24, snowLine);
          const mG = lerp(_cMid.g * 0.40, _cHor.g * 1.06 + 0.26, snowLine);
          const mB = lerp(_cMid.b * 0.54, _cHor.b * 1.10 + 0.30, snowLine);
          const edgeBlend = 1 - smoothstepVal(ridgeH - 0.012, ridgeH, dy);
          r = lerp(r, mR, edgeBlend);
          g = lerp(g, mG, edgeBlend);
          b = lerp(b, mB, edgeBlend);
        }

        // Backlit high-altitude cloud bands for crisp specular reflections on ice/water
        if (dy > 0.08) {
          const cloud = Math.sin(theta * 3.0 + dy * 14.0) * Math.cos(theta * 5.0 - dy * 9.0);
          const w = clamp01((cloud - 0.12) * 0.62) * smoothstepVal(0.08, 0.32, dy) * (1 - smoothstepVal(0.72, 0.96, dy));
          const cBoost = isNight ? 0.28 : 0.92;
          r += (_cSun.r * 0.62 + 0.36) * w * cBoost;
          g += (_cSun.g * 0.62 + 0.38) * w * cBoost;
          b += (_cSun.b * 0.62 + 0.42) * w * cBoost;
        }
      } else {
        const tG = clamp01(-dy / 0.58);
        const smG = tG * tG * (3 - 2 * tG);
        const bounceBoost = isNight ? 0.38 : 0.58;
        r = lerp(_cHor.r * 0.62, _cGnd.r * bounceBoost, smG);
        g = lerp(_cHor.g * 0.62, _cGnd.g * bounceBoost, smG);
        b = lerp(_cHor.b * 0.68, _cGnd.b * bounceBoost, smG);
      }

      const sunDot = Math.max(0, dx * _vSun.x + dy * _vSun.y + dz * _vSun.z);
      if (sunDot > 0.001) {
        const broad = Math.pow(sunDot, 5.0) * 0.46 * sunLift;
        const corona = Math.pow(sunDot, 44.0) * hdrCoronaPeak;
        const disc = Math.pow(sunDot, 460.0) * hdrSunPeak;
        const vis = smoothstepVal(-0.12, 0.08, dy);
        const sunE = (broad + corona + disc) * vis;
        r += _cSun.r * sunE;
        g += _cSun.g * sunE;
        b += _cSun.b * sunE;
      }

      const horBand = Math.exp(-Math.abs(dy) * 9.5) * (isNight ? 0.10 : 0.24);
      r += _cHor.r * horBand;
      g += _cHor.g * horBand;
      b += _cHor.b * horBand;

      const idx = (y * W + x) * 4;
      data[idx] = toHalf(Math.max(0, Math.min(64.0, r)));
      data[idx + 1] = toHalf(Math.max(0, Math.min(64.0, g)));
      data[idx + 2] = toHalf(Math.max(0, Math.min(64.0, b)));
      data[idx + 3] = toHalf(1.0);
    }
  }

  const hdrTex = new THREE.DataTexture(data, W, H, THREE.RGBAFormat, THREE.HalfFloatType);
  hdrTex.mapping = THREE.EquirectangularReflectionMapping;
  hdrTex.colorSpace = THREE.LinearSRGBColorSpace;
  hdrTex.magFilter = THREE.LinearFilter;
  hdrTex.minFilter = THREE.LinearFilter;
  hdrTex.generateMipmaps = false;
  hdrTex.needsUpdate = true;

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envRT = pmrem.fromEquirectangular(hdrTex);

  hdrTex.dispose();
  pmrem.dispose();

  return envRT;
}

// ---------------------------------------------------------------------------
// Dedicated Physical Rayleigh + Mie Atmospheric Sky Dome (Extreme Mode Only)
// ---------------------------------------------------------------------------

function createExtremeSkyDome() {
  const geo = new THREE.SphereGeometry(740, 40, 24);
  const mat = new THREE.ShaderMaterial({
    name: 'ExtremePhysicalSkyShader',
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      uTopColor: { value: new THREE.Color(0x0f56b8) },
      uMidColor: { value: new THREE.Color(0x58b5f5) },
      uHorizonColor: { value: new THREE.Color(0xffe0b2) },
      uSunColor: { value: new THREE.Color(0xfff1dc) },
      uSunDir: { value: new THREE.Vector3(0.46, 0.36, -0.81).normalize() },
      uTime: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldDir;
      void main() {
        vWorldDir = normalize(position);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunColor;
      uniform vec3 uSunDir;
      uniform float uTime;
      varying vec3 vWorldDir;

      float hash21(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.53);
        return fract(p.x * p.y);
      }

      float noise2(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      float fbmCloud(vec2 p) {
        float v = 0.0;
        float a = 0.52;
        mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
        for (int i = 0; i < 5; i++) {
          v += a * noise2(p);
          p = rot * p * 2.04 + vec2(13.7, 29.1);
          a *= 0.49;
        }
        return v;
      }

      float hgPhase(float cosTheta, float g) {
        float g2 = g * g;
        return (1.0 - g2) / (4.0 * 3.14159265 * pow(max(1.0 + g2 - 2.0 * g * cosTheta, 0.001), 1.5));
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        vec3 sunD = normalize(uSunDir);
        float h = dir.y;
        float sunDot = max(dot(dir, sunD), 0.0);

        // 1. Rich Rayleigh atmospheric gradient (deep crisp alpine zenith -> radiant horizon)
        vec3 richTop = pow(max(uTopColor, vec3(0.0)), vec3(1.24));
        vec3 richMid = pow(max(uMidColor, vec3(0.0)), vec3(1.16));
        vec3 richHor = pow(max(uHorizonColor, vec3(0.0)), vec3(1.08));

        float rayleighT = pow(clamp(h, 0.0, 1.0), 0.58);
        vec3 sky = mix(richHor, richMid, smoothstep(-0.04, 0.24, h));
        sky = mix(sky, richTop, smoothstep(0.18, 0.84, rayleighT));

        // 2. Physical Henyey-Greenstein Mie solar aureole & horizon glow
        float isNight = 1.0 - smoothstep(0.04, 0.16, dot(uTopColor, vec3(0.333)));
        float mieBroad = hgPhase(sunDot, 0.56) * 0.42;
        float mieTight = hgPhase(sunDot, 0.88) * 0.26;
        float horizonGlow = exp(-abs(h - 0.01) * 7.2);
        sky += uSunColor * (mieBroad + mieTight * 0.35) * smoothstep(-0.12, 0.10, h) * mix(1.0, 0.32, isNight);
        sky = mix(sky, mix(richHor, uSunColor, 0.42), horizonGlow * 0.24 * (1.0 - isNight * 0.5));

        // 3. Multi-layered backlit 3D volumetric alpine cumulus & high cirrus clouds
        float cloudMask = smoothstep(0.03, 0.18, h) * smoothstep(0.96, 0.28, h);
        vec2 cloudPlane = dir.xz / (max(h, 0.035) + 0.16);
        vec2 uvMain = cloudPlane * 0.92 + vec2(uTime * 0.009, -uTime * 0.005);
        vec2 uvLit  = uvMain + sunD.xz * 0.085;

        float nBase = fbmCloud(uvMain);
        float nSun  = fbmCloud(uvLit);
        float density = smoothstep(0.47, 0.79, nBase) * cloudMask;

        // Cloud self-shadowing (directional Beer-Lambert approximation toward sun) + silver lining!
        float litSide = clamp(1.0 - (nSun - nBase) * 2.8, 0.18, 1.35);
        float silverLining = pow(sunDot, 10.0) * smoothstep(0.35, 0.72, density) * (1.0 - density * 0.45);
        vec3 cloudShadow = mix(richMid * 0.52, richTop * 0.65, 0.45);
        vec3 cloudSunlit = mix(vec3(1.04, 1.03, 1.01), uSunColor * 1.18, 0.48) * mix(1.0, 0.38, isNight);
        vec3 cloudCol = mix(cloudShadow, cloudSunlit, clamp(litSide * 0.78 + 0.15, 0.0, 1.0));
        cloudCol += uSunColor * silverLining * 1.15;
        sky = mix(sky, cloudCol, density * 0.68);

        // Subtle crisp starfield on night biomes
        float starCell = hash21(floor(dir.xz / max(abs(dir.y) + 0.25, 0.25) * 140.0));
        float star = step(0.9965, starCell) * smoothstep(0.15, 0.65, h) * isNight * (1.0 - density);
        sky += vec3(0.85, 0.92, 1.0) * star * 1.4;

        // 4. Physical HDR Solar Disc + tight atmospheric corona
        float disc = smoothstep(0.9974, 0.9990, sunDot);
        float corona = pow(sunDot, 68.0) * 1.35;
        sky += uSunColor * corona * smoothstep(-0.04, 0.06, h);
        sky += (uSunColor * 3.4 + vec3(0.85)) * disc * smoothstep(-0.02, 0.04, h);

        gl_FragColor = vec4(max(sky, vec3(0.0)), 1.0);
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'ExtremePhysicalSkyDome';
  mesh.userData.isExtremeHelper = true;
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return mesh;
}

// ---------------------------------------------------------------------------
// Dedicated Animated Glacial Meltwater & Reflective Pool Material
// Features: Dual-octave scrolling normal ripples, true Schlick Fresnel
// reflection/transparency, glossy roughness variation, sun specular glints!
// ---------------------------------------------------------------------------

function createExtremeWaterMaterial() {
  return new THREE.ShaderMaterial({
    name: 'ExtremeWaterShader',
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
    uniforms: {
      uTime: { value: 0 },
      uSunDir: { value: new THREE.Vector3(0.46, 0.36, -0.81).normalize() },
      uSunColor: { value: new THREE.Color(0xfff1dc) },
      uSkyTop: { value: new THREE.Color(0x0f56b8) },
      uSkyHorizon: { value: new THREE.Color(0xffe0b2) },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying vec2 vLocalUv;
      void main() {
        vLocalUv = uv;
        vec4 wp = vec4(position, 1.0);
        vec3 wn = normal;
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
          wn = mat3(instanceMatrix) * wn;
        #endif
        wp = modelMatrix * wp;
        vWorldPos = wp.xyz;
        vWorldNorm = normalize(mat3(modelMatrix) * wn);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uSkyTop;
      uniform vec3 uSkyHorizon;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying vec2 vLocalUv;

      float waveH(vec2 p, float t) {
        float w1 = sin(p.x * 2.4 + p.y * 1.9 + t * 2.2) * 0.45;
        float w2 = sin(p.x * -3.7 + p.y * 4.3 - t * 2.9) * 0.30;
        float w3 = cos(p.x * 7.8 + p.y * -6.4 + t * 4.1) * 0.16;
        float w4 = sin(p.x * 13.5 + p.y * 11.2 - t * 5.3) * 0.09;
        return w1 + w2 + w3 + w4;
      }

      void main() {
        // Organic melted-ice shoreline mask from local quad UVs
        vec2 centered = vLocalUv * 2.0 - 1.0;
        float radial = length(centered);
        float edgeWarp = sin(atan(centered.y, centered.x) * 5.0 + vWorldPos.z * 0.25) * 0.12
                       + cos(atan(centered.y, centered.x) * 3.0 - vWorldPos.x * 0.3) * 0.09;
        float poolMask = 1.0 - smoothstep(0.56 + edgeWarp, 0.94 + edgeWarp, radial);
        if (poolMask < 0.01) discard;

        // Animated 2-octave procedural ripple normal perturbation
        vec2 wp = vWorldPos.xz;
        float eps = 0.08;
        float hC = waveH(wp, uTime);
        float hX = waveH(wp + vec2(eps, 0.0), uTime);
        float hZ = waveH(wp + vec2(0.0, eps), uTime);
        vec3 ripple = vec3((hC - hX) * 0.24, 1.0, (hC - hZ) * 0.24);

        // Frozen glassy rim transitions smoothly into rippling liquid meltwater center
        float liquidCore = smoothstep(0.15, 0.65, poolMask);
        vec3 N = normalize(mix(vWorldNorm, normalize(vWorldNorm + ripple * 0.48), liquidCore));
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uSunDir);
        vec3 R = reflect(-V, N);

        // Physical water Schlick Fresnel (F0 = 0.025)
        float ndotv = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = 0.025 + (1.0 - 0.025) * pow(1.0 - ndotv, 5.0);

        // Reflected physical sky + mountain gradient + animated sun glints
        float reflH = clamp(R.y, 0.0, 1.0);
        vec3 skyRefl = mix(uSkyHorizon * 0.95, uSkyTop * 1.15, pow(reflH, 0.62));

        // Glossy roughness variation: mirror-smooth liquid core vs slightly frosted rim
        float specPow = mix(42.0, 260.0, liquidCore);
        vec3 H = normalize(L + V);
        float spec = pow(max(dot(N, H), 0.0), specPow) * mix(0.9, 3.6, liquidCore);
        vec3 sunGlint = uSunColor * spec;

        // Shallow turquoise glacial refraction + animated underwater caustics
        float caustic = pow(clamp(0.5 + 0.5 * hC, 0.0, 1.0), 3.0) * 0.28 * liquidCore;
        vec3 deepWater = vec3(0.04, 0.34, 0.54) + vec3(0.14, 0.42, 0.52) * caustic;
        vec3 rimFrost = vec3(0.68, 0.86, 0.98);
        vec3 waterBody = mix(rimFrost, deepWater, liquidCore);

        vec3 col = mix(waterBody, skyRefl, clamp(fresnel * 1.18 + 0.14, 0.0, 0.94)) + sunGlint;
        float alpha = poolMask * clamp(mix(0.46, 0.88, fresnel + (1.0 - liquidCore) * 0.25), 0.35, 0.92);

        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

// ---------------------------------------------------------------------------
// ExtremeClutterSystem: 100% Visual / Zero-Collision Instanced 3D Detail
//   1. Swaying alpine grass/tussock tufts along valley edges & snowlines
//   2. Faceted beveled granite scree & small alpine rock clusters
//   3. Sculpted wind-carved snow drift mounds
//   4. Animated glacial meltwater reflective pools in terrain hollows
// Strictly 4 InstancedMesh draw calls, streamed lazily around player Z!
// ---------------------------------------------------------------------------

function hash11(n) {
  let x = Math.imul(n | 0, 374761393);
  x = (x ^ (x >>> 13)) | 0;
  x = Math.imul(x, 1274126177) | 0;
  return ((x ^ (x >>> 16)) >>> 0) / 4294967295;
}

function buildCrossedGrassTuftGeometry() {
  // 3 crossed slightly arched tapered blades per tuft (18 tris total -> super fast GPU instancing!)
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  let vOff = 0;

  const bladeAngles = [0, Math.PI / 3, (2 * Math.PI) / 3, Math.PI * 0.18, Math.PI * 0.82];
  for (let b = 0; b < bladeAngles.length; b++) {
    const ang = bladeAngles[b];
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const w0 = 0.095;
    const w1 = 0.045;
    const h1 = 0.24 + (b % 2) * 0.06;
    const h2 = 0.46 + (b % 3) * 0.09;
    const bend = 0.11 + (b % 2) * 0.05;
    const ox = ca * 0.04;
    const oz = sa * 0.04;

    // 5 verts: baseL, baseR, midL, midR, tip
    const pts = [
      [ox - sa * w0, 0.0, oz + ca * w0, 0, 0],
      [ox + sa * w0, 0.0, oz - ca * w0, 1, 0],
      [ox + ca * bend * 0.4 - sa * w1, h1, oz + sa * bend * 0.4 + ca * w1, 0.15, 0.55],
      [ox + ca * bend * 0.4 + sa * w1, h1, oz + sa * bend * 0.4 - ca * w1, 0.85, 0.55],
      [ox + ca * bend, h2, oz + sa * bend, 0.5, 1.0],
    ];
    for (const p of pts) {
      positions.push(p[0], p[1], p[2]);
      normals.push(0, 1, 0);
      uvs.push(p[3], p[4]);
    }
    indices.push(
      vOff + 0, vOff + 1, vOff + 2,
      vOff + 1, vOff + 3, vOff + 2,
      vOff + 2, vOff + 3, vOff + 4
    );
    vOff += 5;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

class ExtremeClutterSystem {
  constructor(scene, pbrPack, isMobile = false) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.group.name = 'ExtremeSurfaceClutter';
    this.group.userData.isExtremeHelper = true;
    this.group.visible = false;
    this.scene.add(this.group);

    this._lastBand = null;
    this._bandSize = 18;
    this._dummy = new THREE.Object3D();
    this._up = new THREE.Vector3(0, 1, 0);
    this._nrm = new THREE.Vector3();
    this._quat = new THREE.Quaternion();
    this._col = new THREE.Color();
    this._windUniform = { value: 0 };

    const scaleCap = isMobile ? 0.55 : 1.0;
    this._maxGrass = Math.round(460 * scaleCap);
    this._maxRocks = Math.round(320 * scaleCap);
    this._maxDrifts = Math.round(200 * scaleCap);
    this._maxPools = Math.round(78 * scaleCap);

    // 1. Swaying Alpine Grass & Tussock Tufts (zero collision!)
    const grassGeo = buildCrossedGrassTuftGeometry();
    this._grassMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: pbrPack.grass.albedoMap,
      normalMap: pbrPack.grass.normalMap,
      normalScale: new THREE.Vector2(0.75, 0.75),
      roughnessMap: pbrPack.grass.roughnessMap,
      roughness: 0.68,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });
    this._grassMat.onBeforeCompile = (shader) => {
      shader.uniforms.uWindTime = this._windUniform;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>\nuniform float uWindTime;`)
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
           float wHeight = clamp(position.y * 2.1, 0.0, 1.0);
           vec3 instOrigin = vec3(0.0);
           #ifdef USE_INSTANCING
             instOrigin = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
           #endif
           float sway = sin(uWindTime * 2.4 + instOrigin.x * 0.25 + instOrigin.z * 0.18) * 0.085 * wHeight * wHeight;
           transformed.x += sway;
           transformed.z += sway * 0.45;`
        );
    };
    this._grassMesh = new THREE.InstancedMesh(grassGeo, this._grassMat, this._maxGrass);
    this._grassMesh.castShadow = false;
    this._grassMesh.receiveShadow = true;
    this._grassMesh.frustumCulled = false;
    this._grassMesh.userData.isExtremeHelper = true;
    this._grassMesh.setColorAt(0, this._col.setRGB(0.32, 0.54, 0.28));
    this._grassMesh.count = 0;
    this.group.add(this._grassMesh);

    // 2. Faceted Beveled Granite Scree & Small Alpine Rocks
    const rockGeo = new THREE.DodecahedronGeometry(0.42, 0);
    rockGeo.scale(1.25, 0.62, 1.05);
    this._rockMat = new THREE.MeshStandardMaterial({
      color: 0x768599,
      map: pbrPack.stone.albedoMap,
      normalMap: pbrPack.stone.normalMap,
      normalScale: new THREE.Vector2(1.05, 1.05),
      roughnessMap: pbrPack.stone.roughnessMap,
      roughness: 0.78,
      metalness: 0.05,
    });
    this._rockMesh = new THREE.InstancedMesh(rockGeo, this._rockMat, this._maxRocks);
    this._rockMesh.castShadow = true;
    this._rockMesh.receiveShadow = true;
    this._rockMesh.frustumCulled = false;
    this._rockMesh.userData.isExtremeHelper = true;
    this._rockMesh.setColorAt(0, this._col.setRGB(0.75, 0.78, 0.84));
    this._rockMesh.count = 0;
    this.group.add(this._rockMesh);

    // 3. Sculpted Wind-Carved Snow Drift Mounds (surface silhouette variation)
    const driftGeo = new THREE.IcosahedronGeometry(1.1, 1);
    driftGeo.scale(1.65, 0.24, 0.95);
    this._driftMat = new THREE.MeshStandardMaterial({
      color: 0xeaf4ff,
      map: pbrPack.snow.albedoMap,
      normalMap: pbrPack.snow.normalMap,
      normalScale: new THREE.Vector2(0.82, 0.82),
      roughnessMap: pbrPack.snow.roughnessMap,
      roughness: 0.64,
      metalness: 0.04,
    });
    this._driftMesh = new THREE.InstancedMesh(driftGeo, this._driftMat, this._maxDrifts);
    this._driftMesh.castShadow = false;
    this._driftMesh.receiveShadow = true;
    this._driftMesh.frustumCulled = false;
    this._driftMesh.userData.isExtremeHelper = true;
    this._driftMesh.count = 0;
    this.group.add(this._driftMesh);

    // 4. Animated Glacial Meltwater & Reflective Ice Pools
    const poolGeo = new THREE.PlaneGeometry(5.6, 4.4, 1, 1);
    poolGeo.rotateX(-Math.PI / 2);
    this.waterMat = createExtremeWaterMaterial();
    this._poolMesh = new THREE.InstancedMesh(poolGeo, this.waterMat, this._maxPools);
    this._poolMesh.castShadow = false;
    this._poolMesh.receiveShadow = false;
    this._poolMesh.frustumCulled = false;
    this._poolMesh.renderOrder = 2;
    this._poolMesh.userData.isExtremeHelper = true;
    this._poolMesh.count = 0;
    this.group.add(this._poolMesh);
  }

  setVisible(visible) {
    this.group.visible = Boolean(visible);
    if (!visible) {
      this._lastBand = null;
    }
  }

  invalidate() {
    this._lastBand = null;
  }

  update({ playerZ, terrain, course, nowSec, sunDir, sunColor, skyTop, skyHorizon }) {
    if (!this.group.visible || !terrain) return;

    this._windUniform.value = nowSec || 0;
    this.waterMat.uniforms.uTime.value = nowSec || 0;
    if (sunDir) this.waterMat.uniforms.uSunDir.value.copy(sunDir).normalize();
    if (sunColor) this.waterMat.uniforms.uSunColor.value.copy(sunColor);
    if (skyTop) this.waterMat.uniforms.uSkyTop.value.copy(skyTop);
    if (skyHorizon) this.waterMat.uniforms.uSkyHorizon.value.copy(skyHorizon);

    const band = Math.floor(-playerZ / this._bandSize);
    if (band === this._lastBand) return;
    this._lastBand = band;

    let gCount = 0;
    let rCount = 0;
    let dCount = 0;
    let pCount = 0;

    const hw = (WORLD.CANYON_HALF_WIDTH || 52) - 4;
    const minBand = band - 1;
    const maxBand = band + 10;

    for (let b = minBand; b <= maxBand; b++) {
      const zCenter = -b * this._bandSize;
      // Never place ground clutter inside open surf chasms!
      const ch = course && typeof course.getChunkAtZ === 'function' ? course.getChunkAtZ(zCenter) : null;
      if (ch && ch.kind === 'surf') continue;

      const bandSeed = b * 7919 + 31337;

      // Place alpine grass/tussock tufts along scenic trail shoulders & rock borders
      const tuftsPerBand = 38;
      for (let i = 0; i < tuftsPerBand && gCount < this._maxGrass; i++) {
        const s = bandSeed + i * 97;
        const r1 = hash11(s);
        const r2 = hash11(s + 13);
        const r3 = hash11(s + 29);
        const r4 = hash11(s + 47);

        const z = zCenter - (r1 - 0.5) * this._bandSize;
        const side = r2 < 0.5 ? -1 : 1;
        // Favor picturesque flanks & edges (leave central carving lane super clean and readable!)
        const lateral = side * (9.5 + Math.pow(r3, 0.72) * (hw - 9.5));
        const x = terrain.getValleyCenterX(z) + lateral;
        const y = terrain.getHeight(x, z);
        if (course && typeof course.getMaxRampSurfaceY === 'function') {
          const rampY = course.getMaxRampSurfaceY(x, z, 1.5);
          if (rampY !== null && rampY > y - 0.4) continue;
        }

        terrain.getNormal(x, z, this._nrm);
        if (this._nrm.y < 0.62) continue;

        this._quat.setFromUnitVectors(this._up, this._nrm);
        this._dummy.position.set(x, y - 0.03, z);
        this._dummy.quaternion.copy(this._quat);
        this._dummy.rotateY(r4 * Math.PI * 2);
        const sc = 0.75 + r4 * 0.95;
        this._dummy.scale.set(sc, sc * (0.85 + r1 * 0.55), sc);
        this._dummy.updateMatrix();
        this._grassMesh.setMatrixAt(gCount, this._dummy.matrix);

        // Varied alpine tussock palette: evergreen pine-green, sage, and golden frost-kissed sedge!
        if (r4 < 0.42) {
          this._col.setRGB(0.26 + r1 * 0.08, 0.48 + r2 * 0.14, 0.24 + r3 * 0.06);
        } else if (r4 < 0.76) {
          this._col.setRGB(0.44 + r1 * 0.12, 0.50 + r2 * 0.10, 0.24 + r3 * 0.08);
        } else {
          this._col.setRGB(0.66 + r1 * 0.12, 0.54 + r2 * 0.10, 0.28 + r3 * 0.08);
        }
        this._grassMesh.setColorAt(gCount, this._col);
        gCount++;
      }

      // Place faceted granite scree & small alpine rocks along shoulders and canyon base
      const rocksPerBand = 26;
      for (let i = 0; i < rocksPerBand && rCount < this._maxRocks; i++) {
        const s = bandSeed + 1000 + i * 131;
        const r1 = hash11(s);
        const r2 = hash11(s + 17);
        const r3 = hash11(s + 37);
        const r4 = hash11(s + 59);

        const z = zCenter - (r1 - 0.5) * this._bandSize;
        const side = r2 < 0.5 ? -1 : 1;
        const lateral = side * (11.5 + Math.pow(r3, 0.68) * (hw - 7.5));
        const x = terrain.getValleyCenterX(z) + lateral;
        const y = terrain.getHeight(x, z);
        if (course && typeof course.getMaxRampSurfaceY === 'function') {
          const rampY = course.getMaxRampSurfaceY(x, z, 1.5);
          if (rampY !== null && rampY > y - 0.4) continue;
        }

        terrain.getNormal(x, z, this._nrm);
        if (this._nrm.y < 0.48) continue;

        this._quat.setFromUnitVectors(this._up, this._nrm);
        this._dummy.position.set(x, y - 0.05, z);
        this._dummy.quaternion.copy(this._quat);
        this._dummy.rotateY(r4 * Math.PI * 2);
        this._dummy.rotateX((r1 - 0.5) * 0.45);
        const sc = 0.45 + Math.pow(r4, 1.35) * 1.45;
        this._dummy.scale.set(sc * (0.8 + r2 * 0.5), sc * (0.65 + r3 * 0.5), sc * (0.8 + r1 * 0.5));
        this._dummy.updateMatrix();
        this._rockMesh.setMatrixAt(rCount, this._dummy.matrix);

        const gTone = 0.62 + r3 * 0.36;
        this._col.setRGB(gTone * 0.92, gTone * 0.96, gTone * 1.05);
        this._rockMesh.setColorAt(rCount, this._col);
        rCount++;
      }

      // Place sculpted wind-carved snow drift mounds for rich silhouette variation
      const driftsPerBand = 16;
      for (let i = 0; i < driftsPerBand && dCount < this._maxDrifts; i++) {
        const s = bandSeed + 2000 + i * 163;
        const r1 = hash11(s);
        const r2 = hash11(s + 19);
        const r3 = hash11(s + 41);
        const r4 = hash11(s + 71);

        const z = zCenter - (r1 - 0.5) * this._bandSize;
        const lateral = (r2 * 2 - 1) * (hw - 8);
        const x = terrain.getValleyCenterX(z) + lateral;
        const y = terrain.getHeight(x, z);
        if (course && typeof course.getMaxRampSurfaceY === 'function') {
          const rampY = course.getMaxRampSurfaceY(x, z, 2.2);
          if (rampY !== null && rampY > y - 0.4) continue;
        }

        terrain.getNormal(x, z, this._nrm);
        if (this._nrm.y < 0.72) continue;

        this._quat.setFromUnitVectors(this._up, this._nrm);
        this._dummy.position.set(x, y - 0.08, z);
        this._dummy.quaternion.copy(this._quat);
        this._dummy.rotateY((r4 - 0.5) * 0.9);
        const sx = 0.9 + r3 * 1.5;
        const sy = 0.55 + r4 * 0.75;
        const sz = 1.0 + r1 * 1.6;
        this._dummy.scale.set(sx, sy, sz);
        this._dummy.updateMatrix();
        this._driftMesh.setMatrixAt(dCount, this._dummy.matrix);
        dCount++;
      }

      // Place animated glacial meltwater & wet ice-mirror pools along scenic valley flats
      const poolsPerBand = 6;
      for (let i = 0; i < poolsPerBand && pCount < this._maxPools; i++) {
        const s = bandSeed + 3000 + i * 197;
        const r1 = hash11(s);
        const r2 = hash11(s + 23);
        const r3 = hash11(s + 53);
        const r4 = hash11(s + 89);

        const z = zCenter - (r1 - 0.5) * this._bandSize;
        const side = r2 < 0.5 ? -1 : 1;
        const lateral = side * (6.0 + r3 * 22.0);
        const x = terrain.getValleyCenterX(z) + lateral;
        const y = terrain.getHeight(x, z);
        if (course && typeof course.getMaxRampSurfaceY === 'function') {
          const rampY = course.getMaxRampSurfaceY(x, z, 3.0);
          if (rampY !== null && rampY > y - 0.4) continue;
        }

        terrain.getNormal(x, z, this._nrm);
        if (this._nrm.y < 0.80) continue;

        this._quat.setFromUnitVectors(this._up, this._nrm);
        this._dummy.position.set(x, y + 0.075, z);
        this._dummy.quaternion.copy(this._quat);
        this._dummy.rotateY(r4 * Math.PI * 2);
        const sx = 0.75 + r3 * 1.35;
        const sz = 0.85 + r1 * 1.55;
        this._dummy.scale.set(sx, 1.0, sz);
        this._dummy.updateMatrix();
        this._poolMesh.setMatrixAt(pCount, this._dummy.matrix);
        pCount++;
      }
    }

    this._grassMesh.count = gCount;
    this._grassMesh.instanceMatrix.needsUpdate = true;
    if (this._grassMesh.instanceColor) this._grassMesh.instanceColor.needsUpdate = true;

    this._rockMesh.count = rCount;
    this._rockMesh.instanceMatrix.needsUpdate = true;
    if (this._rockMesh.instanceColor) this._rockMesh.instanceColor.needsUpdate = true;

    this._driftMesh.count = dCount;
    this._driftMesh.instanceMatrix.needsUpdate = true;

    this._poolMesh.count = pCount;
    this._poolMesh.instanceMatrix.needsUpdate = true;
  }

  dispose() {
    this.scene.remove(this.group);
    this._grassMesh.geometry.dispose();
    this._grassMat.dispose();
    this._rockMesh.geometry.dispose();
    this._rockMat.dispose();
    this._driftMesh.geometry.dispose();
    this._driftMat.dispose();
    this._poolMesh.geometry.dispose();
    this.waterMat.dispose();
  }
}

// ---------------------------------------------------------------------------
// ExtremeDeferredCorePass:
//   Step A: Halton-jittered Linear HDR Scene Render into isolated `_sceneRT` (+ DepthTexture)
//   Step B: 100% Jitter-Free Shared Velocity Buffer (`_velocityRT`)
//   Step C: Dual-Radius Block-Crease SSAO + Sun Contact Shadows + Indirect Bounce GI
//           + Screen-Space Block-Edge Bevel Catchlight + 10-Step Animated SSR
//           + Distance-Gated Volumetric Haze (`_litRT`)
//   Step D: TAA with 3x3 Closest-Depth Dilation & YCoCg Variance Clamping (`_taaHistory`)
//   Step E: Subtle Peripheral Velocity Motion Blur (`composer.readBuffer`)
//
// Strictly isolated targets (zero WebGL feedback loops) & constant branchless loops (zero X3595)!
// ---------------------------------------------------------------------------

const FULLSCREEN_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

class ExtremeDeferredCorePass extends Pass {
  constructor(scene, camera, targets) {
    super();
    this.scene = scene;
    this.camera = camera;
    this.targets = targets;
    this.needsSwap = false;

    this._taaWriteIdx = 0;
    this._jitterIdx = 0;
    this._resetHistory = true;
    this._hasPrevViewProj = false;

    this._savedProj = new THREE.Matrix4();
    this._savedInvProj = new THREE.Matrix4();
    this._jitteredProj = new THREE.Matrix4();
    this._jitteredInvProj = new THREE.Matrix4();
    this._currViewProj = new THREE.Matrix4();
    this._prevViewProj = new THREE.Matrix4();
    this._prevCamPos = new THREE.Vector3();
    this._sunViewDir = new THREE.Vector3();
    this._normalMat3 = new THREE.Matrix3();

    // 1. Shared Jitter-Free Camera Velocity Buffer
    this._velMat = new THREE.ShaderMaterial({
      name: 'ExtremeVelocityShader',
      depthTest: false,
      depthWrite: false,
      uniforms: {
        tDepth: { value: targets.sceneRT.depthTexture },
        uInvProjection: { value: new THREE.Matrix4() },
        uCameraWorld: { value: new THREE.Matrix4() },
        uCurrViewProj: { value: new THREE.Matrix4() },
        uPrevViewProj: { value: new THREE.Matrix4() },
        uReset: { value: 1.0 },
      },
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: /* glsl */ `
        uniform sampler2D tDepth;
        uniform mat4 uInvProjection;
        uniform mat4 uCameraWorld;
        uniform mat4 uCurrViewProj;
        uniform mat4 uPrevViewProj;
        uniform float uReset;
        varying vec2 vUv;

        void main() {
          float depth = texture2D(tDepth, vUv).r;
          float isSky = step(0.99975, depth);
          float safeDepth = min(depth, 0.9997);

          vec4 ndc = vec4(vUv * 2.0 - 1.0, safeDepth * 2.0 - 1.0, 1.0);
          vec4 vp = uInvProjection * ndc;
          vec3 viewPos = vp.xyz / max(abs(vp.w), 1e-5) * sign(vp.w == 0.0 ? 1.0 : vp.w);
          float linearDist = length(viewPos);

          vec4 worldPos = uCameraWorld * vec4(viewPos, 1.0);
          vec4 currClip = uCurrViewProj * worldPos;
          vec4 prevClip = uPrevViewProj * worldPos;
          vec2 currUv = (currClip.xy / max(abs(currClip.w), 1e-5)) * 0.5 + 0.5;
          vec2 prevUv = (prevClip.xy / max(abs(prevClip.w), 1e-5)) * 0.5 + 0.5;
          float validPrev = step(0.0001, currClip.w) * step(0.0001, prevClip.w) * (1.0 - isSky) * (1.0 - uReset);

          vec2 vel = (currUv - prevUv) * validPrev;
          vel = clamp(vel, vec2(-0.18), vec2(0.18));

          gl_FragColor = vec4(vel, linearDist, isSky);
        }
      `,
    });

    // 2. Dual-Radius Block-Crease SSAO + Contact Shadows + Indirect Bounce + Edge Bevel + 10-Step SSR + Volumetric Fog
    this._litMat = new THREE.ShaderMaterial({
      name: 'ExtremeLightingShader',
      depthTest: false,
      depthWrite: false,
      uniforms: {
        tDiffuse: { value: targets.sceneRT.texture },
        tDepth: { value: targets.sceneRT.depthTexture },
        uProjection: { value: new THREE.Matrix4() },
        uInvProjection: { value: new THREE.Matrix4() },
        uCameraWorld: { value: new THREE.Matrix4() },
        uCameraPos: { value: new THREE.Vector3() },
        uResolution: { value: new THREE.Vector2(1280, 720) },
        uSunDir: { value: new THREE.Vector3(0.46, 0.36, -0.81).normalize() },
        uSunViewDir: { value: new THREE.Vector3(0.46, 0.36, -0.81).normalize() },
        uHorizonColor: { value: new THREE.Color(0x9ed0f0) },
        uZenithColor: { value: new THREE.Color(0x2d6cb5) },
        uSunColor: { value: new THREE.Color(0xffe8c6) },
        uRefHeight: { value: 0.0 },
        uDensity: { value: 0.0010 },
        uHeightFalloff: { value: 0.028 },
        uMieStrength: { value: 0.22 },
        uAoStrength: { value: 0.64 },
        uContactShadowStrength: { value: 0.48 },
        uSsrStrength: { value: 0.72 },
        uTime: { value: 0.0 },
      },
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: /* glsl */ `
        uniform sampler2D tDiffuse;
        uniform sampler2D tDepth;
        uniform mat4 uProjection;
        uniform mat4 uInvProjection;
        uniform mat4 uCameraWorld;
        uniform vec3 uCameraPos;
        uniform vec2 uResolution;
        uniform vec3 uSunDir;
        uniform vec3 uSunViewDir;
        uniform vec3 uHorizonColor;
        uniform vec3 uZenithColor;
        uniform vec3 uSunColor;
        uniform float uRefHeight;
        uniform float uDensity;
        uniform float uHeightFalloff;
        uniform float uMieStrength;
        uniform float uAoStrength;
        uniform float uContactShadowStrength;
        uniform float uSsrStrength;
        uniform float uTime;

        varying vec2 vUv;

        vec3 reconstructViewPos(vec2 uv, float depthVal) {
          vec4 ndc = vec4(uv * 2.0 - 1.0, depthVal * 2.0 - 1.0, 1.0);
          vec4 vp = uInvProjection * ndc;
          return vp.xyz / max(abs(vp.w), 1e-5) * sign(vp.w == 0.0 ? 1.0 : vp.w);
        }

        float ign(vec2 p) {
          return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
        }

        void main() {
          vec4 base = texture2D(tDiffuse, vUv);
          float depth = texture2D(tDepth, vUv).r;
          float isSky = step(0.99975, depth);
          float safeDepth = min(depth, 0.9997);

          vec3 viewPos = reconstructViewPos(vUv, safeDepth);
          float viewDist = length(viewPos);
          vec3 viewDir = -viewPos / max(viewDist, 1e-4);

          // Geometric view-space normal outside loops -> zero X3595 warnings!
          vec3 dPdx = dFdx(viewPos);
          vec3 dPdy = dFdy(viewPos);
          vec3 rawCross = cross(dPdx, dPdy);
          float crossLen = length(rawCross);
          vec3 viewNormal = crossLen > 1e-6 ? (rawCross / crossLen) : vec3(0.0, 1.0, 0.0);
          viewNormal *= (dot(viewNormal, viewDir) < 0.0 ? -1.0 : 1.0);

          // Screen-space geometric edge curvature for subtle 90-degree block edge bevel catchlights!
          vec3 dNdx = dFdx(viewNormal);
          vec3 dNdy = dFdy(viewNormal);
          float edgeCurvature = clamp((length(dNdx) + length(dNdy)) * 0.55, 0.0, 1.0);
          float edgeFade = (1.0 - isSky) * smoothstep(55.0, 8.0, viewDist);

          float dither = ign(gl_FragCoord.xy);
          float angle0 = dither * 6.2831853;
          float aspect = uResolution.x / max(uResolution.y, 1.0);

          // ---------------------------------------------------------------
          // 1. Dual-Radius Block-Crease & Canopy SSAO (12 constant samples)
          //    Samples 0..5: Tight micro-crease radius (0.55m) for 90-deg block seams
          //    Samples 6..11: Medium alpine bounce radius (2.6m) for trees/cliffs/stands
          // ---------------------------------------------------------------
          float aoFade = (1.0 - isSky) * smoothstep(105.0, 20.0, viewDist) * uAoStrength;
          float tightRad = clamp(0.62 / max(viewDist, 1.8), 0.0022, 0.016);
          float wideRad  = clamp(2.10 / max(viewDist, 2.2), 0.0055, 0.036);
          vec2 tightVec = vec2(tightRad / aspect, tightRad);
          vec2 wideVec  = vec2(wideRad / aspect, wideRad);

          float occTight = 0.0;
          float occWide = 0.0;
          for (int i = 0; i < 6; i++) {
            float fi = float(i);
            float r = sqrt((fi + 0.5) / 6.0);
            float ang = angle0 + fi * 2.39996323;
            vec2 dir2 = vec2(cos(ang), sin(ang));

            vec2 suvT = clamp(vUv + dir2 * (r * tightVec), vec2(0.001), vec2(0.999));
            float sdT = texture2D(tDepth, suvT).r;
            vec3 spT = reconstructViewPos(suvT, min(sdT, 0.9997));
            vec3 diffT = spT - viewPos;
            float distT = sqrt(max(dot(diffT, diffT), 1e-6));
            float ndotlT = max(0.0, dot(viewNormal, diffT / distT) - 0.10);
            occTight += ndotlT * smoothstep(1.15, 0.08, distT) * (1.0 - step(0.99975, sdT));

            vec2 suvW = clamp(vUv + dir2 * (r * wideVec), vec2(0.001), vec2(0.999));
            float sdW = texture2D(tDepth, suvW).r;
            vec3 spW = reconstructViewPos(suvW, min(sdW, 0.9997));
            vec3 diffW = spW - viewPos;
            float distW = sqrt(max(dot(diffW, diffW), 1e-6));
            float ndotlW = max(0.0, dot(viewNormal, diffW / distW) - 0.14);
            occWide += ndotlW * smoothstep(3.4, 0.25, distW) * (1.0 - step(0.99975, sdW));
          }
          float combinedOcc = clamp((occTight / 6.0) * 1.45 + (occWide / 6.0) * 0.95, 0.0, 0.80);
          float aoFactor = 1.0 - combinedOcc * aoFade;

          // ---------------------------------------------------------------
          // 2. Crisp Screen-Space Contact Shadows toward Sun (5 constant steps)
          // ---------------------------------------------------------------
          float csFade = (1.0 - isSky) * smoothstep(75.0, 12.0, viewDist) * uContactShadowStrength;
          vec3 sunV = normalize(uSunViewDir);
          float sunFacing = smoothstep(0.02, 0.26, dot(viewNormal, sunV));
          float contactHit = 0.0;
          for (int s = 1; s <= 5; s++) {
            float stepDist = (float(s) - 0.3 + dither * 0.45) * 0.30;
            vec3 rayVp = viewPos + sunV * stepDist;
            vec4 clip = uProjection * vec4(rayVp, 1.0);
            vec2 ruv = (clip.xy / max(abs(clip.w), 1e-5)) * 0.5 + 0.5;
            float inBounds = step(0.001, ruv.x) * step(ruv.x, 0.999) * step(0.001, ruv.y) * step(ruv.y, 0.999);
            vec2 cuv = clamp(ruv, vec2(0.001), vec2(0.999));
            float rd = texture2D(tDepth, cuv).r;
            vec3 sampleVp = reconstructViewPos(cuv, min(rd, 0.9997));
            float deltaZ = sampleVp.z - rayVp.z;
            float hit = step(0.045, deltaZ) * step(deltaZ, 1.25) * inBounds * (1.0 - step(0.99975, rd));
            contactHit = max(contactHit, hit);
          }
          float contactFactor = 1.0 - contactHit * csFade * sunFacing;

          float shade = clamp(aoFactor * contactFactor, 0.26, 1.0);
          vec3 litCol = base.rgb * mix(vec3(0.32, 0.45, 0.66), vec3(1.0), shade);

          // Subtle indirect alpine snow/sun bounce GI in occluded shadow cavities so blacks feel dimensional
          vec4 worldPos = uCameraWorld * vec4(viewPos, 1.0);
          vec3 worldNormal = normalize(mat3(uCameraWorld) * viewNormal);
          float bounceUp = smoothstep(-0.25, 0.75, -worldNormal.y) * 0.55 + (1.0 - abs(worldNormal.y)) * 0.45;
          vec3 bounceLight = mix(uHorizonColor, uSunColor, 0.40) * (0.065 * bounceUp * (1.0 - shade) * (1.0 - isSky));
          litCol += base.rgb * bounceLight;

          // Subtle chamfered block-edge micro-bevel catchlight on sunlit sharp 90-degree edges!
          float bevelRim = edgeCurvature * edgeFade * pow(1.0 - clamp(dot(viewNormal, viewDir), 0.0, 1.0), 1.6);
          float bevelSun = smoothstep(-0.15, 0.65, dot(viewNormal, sunV));
          litCol += uSunColor * (bevelRim * bevelSun * 0.16 * shade);

          // ---------------------------------------------------------------
          // 3. Physically Accurate Screen-Space Reflections (10 constant steps)
          //    Includes animated ripple distortion on glossy cyan ice/water surfaces!
          // ---------------------------------------------------------------
          float ndotv = clamp(dot(viewNormal, viewDir), 0.0, 1.0);
          float maxC = max(base.r, max(base.g, base.b));
          float minC = min(base.r, min(base.g, base.b));
          float chroma = (maxC - minC) / max(maxC, 0.001);
          float lumaFloor = smoothstep(0.10, 0.32, maxC);
          float iceWaterCue = smoothstep(0.08, 0.44, (base.b - base.r) / max(maxC, 0.1)) * smoothstep(0.07, 0.38, chroma);
          float snowSheen = smoothstep(0.45, 0.95, maxC) * (1.0 - smoothstep(0.18, 0.45, chroma)) * 0.24;
          float glossMask = clamp((0.05 + iceWaterCue * 0.85 + snowSheen) * lumaFloor, 0.0, 0.95);
          float fresnel = 0.028 + (1.0 - 0.028) * pow(1.0 - ndotv, 4.4);

          // Gentle animated normal ripple on glossy ice/water pixels for living shimmering reflections
          float rWaveX = sin(worldPos.x * 2.1 + worldPos.z * 1.4 + uTime * 2.4) * 0.018 * iceWaterCue;
          float rWaveY = cos(worldPos.x * 1.7 - worldPos.z * 2.3 - uTime * 2.0) * 0.018 * iceWaterCue;
          vec3 reflNormal = normalize(viewNormal + vec3(rWaveX, rWaveY, 0.0));
          vec3 reflDir = normalize(reflect(-viewDir, reflNormal));
          float forwardRay = smoothstep(-0.15, 0.25, -reflDir.z);
          float ssrDistFade = (1.0 - isSky) * smoothstep(140.0, 14.0, viewDist) * forwardRay;

          vec3 ssrAccum = vec3(0.0);
          float ssrWeight = 0.0;
          float stepBase = 1.25 + viewDist * 0.042;
          for (int k = 1; k <= 10; k++) {
            float fk = float(k) - 0.35 + dither * 0.55;
            float marchDist = fk * fk * 0.34 * stepBase;
            vec3 rayVp = viewPos + reflDir * marchDist;
            vec4 rClip = uProjection * vec4(rayVp, 1.0);
            vec2 rUv = (rClip.xy / max(abs(rClip.w), 1e-5)) * 0.5 + 0.5;
            float validW = step(0.001, rClip.w);
            float edgeX = smoothstep(0.0, 0.08, rUv.x) * smoothstep(1.0, 0.92, rUv.x);
            float edgeY = smoothstep(0.0, 0.08, rUv.y) * smoothstep(1.0, 0.92, rUv.y);
            float edgeMask = edgeX * edgeY * validW;

            vec2 clampedUv = clamp(rUv, vec2(0.002), vec2(0.998));
            float rd = texture2D(tDepth, clampedUv).r;
            vec3 sampleVp = reconstructViewPos(clampedUv, min(rd, 0.9997));
            float dz = sampleVp.z - rayVp.z;
            float thickness = 0.42 + marchDist * 0.15;
            float isHit = step(0.028, dz) * step(dz, thickness) * (1.0 - step(0.99975, rd));
            float w = isHit * edgeMask * (1.0 - ssrWeight);
            vec3 reflSample = min(texture2D(tDiffuse, clampedUv).rgb, vec3(3.4));
            ssrAccum += reflSample * w;
            ssrWeight = clamp(ssrWeight + w, 0.0, 1.0);
          }

          float reflFactor = clamp(fresnel * glossMask * uSsrStrength * ssrDistFade * ssrWeight, 0.0, 0.52);
          litCol = mix(litCol, ssrAccum, reflFactor);

          // ---------------------------------------------------------------
          // 4. Subtle Distance-Gated Volumetric Fog & Mie Sun Inscatter
          //    Starts past 52m so foreground/midground black levels stay rich & crisp!
          // ---------------------------------------------------------------
          vec3 toFrag = worldPos.xyz - uCameraPos;
          float dist = length(toFrag);
          vec3 rayDir = toFrag / max(dist, 0.0001);

          float relH = worldPos.y - (uRefHeight - 16.0);
          float heightFactor = exp(-uHeightFalloff * max(0.0, relH));
          float valleyBoost = mix(0.62, 1.18, clamp(heightFactor, 0.0, 1.0));

          float effDist = max(0.0, dist - 52.0);
          float opticalDepth = effDist * uDensity * valleyBoost;
          float fogAmount = 1.0 - exp(-opticalDepth * (1.0 + opticalDepth * 0.10));
          fogAmount = clamp(fogAmount, 0.0, 0.48);

          float elevT = clamp(rayDir.y * 1.6 + 0.15, 0.0, 1.0);
          vec3 scatterCol = mix(uHorizonColor, uZenithColor, elevT * 0.55);
          float cosTheta = max(0.0, dot(rayDir, normalize(uSunDir)));
          float miePhase = pow(cosTheta, 6.0) * 0.52 + pow(cosTheta, 30.0) * 0.96;
          vec3 inScatter = scatterCol + uSunColor * (miePhase * uMieStrength);

          vec3 geoOut = mix(litCol, inScatter, fogAmount);
          vec3 finalCol = mix(geoOut, base.rgb, isSky);
          gl_FragColor = vec4(finalCol, base.a);
        }
      `,
    });

    // 3. Temporal Anti-Aliasing (TAA) with 3x3 Closest-Depth Dilation & YCoCg Variance Clamping
    this._taaMat = new THREE.ShaderMaterial({
      name: 'ExtremeTAAShader',
      depthTest: false,
      depthWrite: false,
      uniforms: {
        tCurrent: { value: targets.litRT.texture },
        tHistory: { value: targets.taaHistory[0].texture },
        tVelocity: { value: targets.velocityRT.texture },
        uTexelSize: { value: new THREE.Vector2(1 / 1280, 1 / 720) },
        uJitterUv: { value: new THREE.Vector2(0, 0) },
        uReset: { value: 1.0 },
      },
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: /* glsl */ `
        uniform sampler2D tCurrent;
        uniform sampler2D tHistory;
        uniform sampler2D tVelocity;
        uniform vec2 uTexelSize;
        uniform vec2 uJitterUv;
        uniform float uReset;
        varying vec2 vUv;

        vec3 rgbToYCoCg(vec3 c) {
          float Y  =  0.25 * c.r + 0.5 * c.g + 0.25 * c.b;
          float Co =  0.5  * c.r             - 0.5  * c.b;
          float Cg = -0.25 * c.r + 0.5 * c.g - 0.25 * c.b;
          return vec3(Y, Co, Cg);
        }

        vec3 yCoCgToRgb(vec3 c) {
          float tmp = c.x - c.z;
          return vec3(tmp + c.y, c.x + c.z, tmp - c.y);
        }

        vec3 tonemapWeight(vec3 c) {
          float luma = max(dot(c, vec3(0.2126, 0.7152, 0.0722)), 0.0);
          return c / (1.0 + luma);
        }

        vec3 invTonemapWeight(vec3 c) {
          float luma = clamp(dot(c, vec3(0.2126, 0.7152, 0.0722)), 0.0, 0.985);
          return c / max(1.0 - luma, 0.015);
        }

        void main() {
          vec2 centerUv = clamp(vUv - uJitterUv, vec2(0.0005), vec2(0.9995));
          vec3 currCenter = max(texture2D(tCurrent, centerUv).rgb, vec3(0.0));

          vec3 m1 = vec3(0.0);
          vec3 m2 = vec3(0.0);
          vec3 minC = vec3(1e5);
          vec3 maxC = vec3(-1e5);

          float bestDist = 1e9;
          vec2 bestVel = vec2(0.0);

          for (int y = -1; y <= 1; y++) {
            for (int x = -1; x <= 1; x++) {
              vec2 off = vec2(float(x), float(y)) * uTexelSize;
              vec2 suv = clamp(vUv + off, vec2(0.0005), vec2(0.9995));
              vec3 sRgb = max(texture2D(tCurrent, clamp(centerUv + off, vec2(0.0005), vec2(0.9995))).rgb, vec3(0.0));
              vec3 sYcc = rgbToYCoCg(tonemapWeight(sRgb));
              m1 += sYcc;
              m2 += sYcc * sYcc;
              minC = min(minC, sYcc);
              maxC = max(maxC, sYcc);

              vec4 vData = texture2D(tVelocity, suv);
              float d = vData.b + vData.a * 10000.0;
              if (d < bestDist) {
                bestDist = d;
                bestVel = vData.xy;
              }
            }
          }

          vec3 mean = m1 / 9.0;
          vec3 variance = max(m2 / 9.0 - mean * mean, vec3(0.0));
          vec3 sigma = sqrt(variance);
          vec3 boxMin = max(minC, mean - sigma * 1.12);
          vec3 boxMax = min(maxC, mean + sigma * 1.12);

          vec2 prevUv = vUv - bestVel;
          float offScreen = 1.0 - step(0.001, prevUv.x) * step(prevUv.x, 0.999) * step(0.001, prevUv.y) * step(prevUv.y, 0.999);

          vec3 histRgb = max(texture2D(tHistory, clamp(prevUv, vec2(0.0005), vec2(0.9995))).rgb, vec3(0.0));
          vec3 histYcc = clamp(rgbToYCoCg(tonemapWeight(histRgb)), boxMin, boxMax);
          vec3 currYcc = rgbToYCoCg(tonemapWeight(currCenter));

          float speed = length(bestVel);
          float alpha = clamp(mix(0.11, 0.36, smoothstep(0.0015, 0.028, speed)), 0.11, 0.38);
          alpha = max(alpha, max(uReset, offScreen));

          vec3 resolvedYcc = mix(histYcc, currYcc, alpha);
          vec3 resolvedRgb = max(invTonemapWeight(yCoCgToRgb(resolvedYcc)), vec3(0.0));

          gl_FragColor = vec4(resolvedRgb, 1.0);
        }
      `,
    });

    // 4. Subtle Peripheral Velocity Motion Blur (shares `_velocityRT`, shields rider clarity)
    this._mbMat = new THREE.ShaderMaterial({
      name: 'ExtremeMotionBlurShader',
      depthTest: false,
      depthWrite: false,
      uniforms: {
        tDiffuse: { value: targets.taaHistory[0].texture },
        tVelocity: { value: targets.velocityRT.texture },
        uBlurScale: { value: 0.24 },
        uMaxBlur: { value: 0.012 },
        uReset: { value: 1.0 },
      },
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: /* glsl */ `
        uniform sampler2D tDiffuse;
        uniform sampler2D tVelocity;
        uniform float uBlurScale;
        uniform float uMaxBlur;
        uniform float uReset;
        varying vec2 vUv;

        float ign(vec2 p) {
          return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
        }

        void main() {
          vec4 vData = texture2D(tVelocity, vUv);
          vec2 vel = vData.xy * uBlurScale * (1.0 - uReset);
          float dist = vData.b;
          float isSky = vData.a;

          vec2 toCenter = (vUv - vec2(0.5, 0.44)) * vec2(1.45, 1.15);
          float centerMask = smoothstep(0.15, 0.40, length(toCenter));
          float nearRiderShield = mix(centerMask, 1.0, smoothstep(11.0, 22.0, dist));

          float rawSpeed = length(vel);
          float deadzone = smoothstep(0.0020, 0.0080, rawSpeed);
          float clampedSpeed = min(rawSpeed, uMaxBlur) * deadzone * nearRiderShield * (1.0 - isSky);
          vec2 blurVec = (rawSpeed > 1e-5) ? (vel / rawSpeed) * clampedSpeed : vec2(0.0);

          float jitter = ign(gl_FragCoord.xy) - 0.5;
          vec3 centerCol = texture2D(tDiffuse, vUv).rgb;
          vec3 acc = centerCol * 1.45;
          float wSum = 1.45;

          for (int i = -3; i <= 3; i++) {
            if (i == 0) continue;
            float fi = (float(i) + jitter * 0.7) / 3.5;
            vec2 suv = clamp(vUv + blurVec * fi, vec2(0.001), vec2(0.999));
            vec4 sv = texture2D(tVelocity, suv);
            float depthGuard = smoothstep(14.0, 2.5, abs(sv.b - dist)) * (1.0 - sv.a);
            float w = (1.0 - abs(fi) * 0.45) * mix(0.25, 1.0, depthGuard);
            acc += texture2D(tDiffuse, suv).rgb * w;
            wSum += w;
          }

          gl_FragColor = vec4(acc / wSum, 1.0);
        }
      `,
    });

    this._velQuad = new FullScreenQuad(this._velMat);
    this._litQuad = new FullScreenQuad(this._litMat);
    this._taaQuad = new FullScreenQuad(this._taaMat);
    this._mbQuad = new FullScreenQuad(this._mbMat);
  }

  resetTemporalHistory() {
    this._resetHistory = true;
    this._hasPrevViewProj = false;
    this._jitterIdx = 0;
  }

  updateParams({ camera, nowSec, sunDir, horizonColor, zenithColor, sunColor, refHeight, fogDensity, isMobile }) {
    this.camera = camera;
    this.camera.updateMatrixWorld();

    if (this._hasPrevViewProj && camera.position.distanceTo(this._prevCamPos) > 12.0) {
      this._resetHistory = true;
    }

    const { sceneRT } = this.targets;
    this._litMat.uniforms.uCameraWorld.value.copy(camera.matrixWorld);
    this._litMat.uniforms.uCameraPos.value.copy(camera.position);
    this._litMat.uniforms.uResolution.value.set(sceneRT.width, sceneRT.height);
    this._litMat.uniforms.uTime.value = nowSec || 0;

    this._velMat.uniforms.uCameraWorld.value.copy(camera.matrixWorld);
    this._taaMat.uniforms.uTexelSize.value.set(1 / Math.max(1, sceneRT.width), 1 / Math.max(1, sceneRT.height));

    if (sunDir) {
      this._litMat.uniforms.uSunDir.value.copy(sunDir).normalize();
      this._normalMat3.getNormalMatrix(camera.matrixWorldInverse);
      this._sunViewDir.copy(this._litMat.uniforms.uSunDir.value).applyMatrix3(this._normalMat3).normalize();
      this._litMat.uniforms.uSunViewDir.value.copy(this._sunViewDir);
    }
    if (horizonColor) this._litMat.uniforms.uHorizonColor.value.copy(horizonColor);
    if (zenithColor) this._litMat.uniforms.uZenithColor.value.copy(zenithColor);
    if (sunColor) this._litMat.uniforms.uSunColor.value.copy(sunColor);
    this._litMat.uniforms.uRefHeight.value = Number.isFinite(refHeight) ? refHeight : 0;
    this._litMat.uniforms.uDensity.value = Math.max(0.00045, Math.min(0.0016, (fogDensity || 0.0024) * 0.40));
    this._litMat.uniforms.uAoStrength.value = isMobile ? 0.44 : 0.64;
    this._litMat.uniforms.uContactShadowStrength.value = isMobile ? 0.30 : 0.48;
    this._litMat.uniforms.uSsrStrength.value = isMobile ? 0.50 : 0.72;
    this._mbMat.uniforms.uBlurScale.value = isMobile ? 0.16 : 0.24;
  }

  render(renderer, _writeBuffer, readBuffer) {
    const { sceneRT, velocityRT, litRT, taaHistory } = this.targets;
    const cam = this.camera;

    this._savedProj.copy(cam.projectionMatrix);
    this._savedInvProj.copy(cam.projectionMatrixInverse);
    this._currViewProj.multiplyMatrices(this._savedProj, cam.matrixWorldInverse);

    if (!this._hasPrevViewProj || this._resetHistory) {
      this._prevViewProj.copy(this._currViewProj);
    }

    const [jxPx, jyPx] = HALTON_JITTER[this._jitterIdx % HALTON_JITTER.length];
    const jitterNdcX = (jxPx * 2.0) / Math.max(1, sceneRT.width);
    const jitterNdcY = (jyPx * 2.0) / Math.max(1, sceneRT.height);
    const jitterUvX = jxPx / Math.max(1, sceneRT.width);
    const jitterUvY = jyPx / Math.max(1, sceneRT.height);
    this._jitterIdx = (this._jitterIdx + 1) % HALTON_JITTER.length;

    cam.projectionMatrix.elements[8] += jitterNdcX;
    cam.projectionMatrix.elements[9] += jitterNdcY;
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    this._jitteredProj.copy(cam.projectionMatrix);
    this._jitteredInvProj.copy(cam.projectionMatrixInverse);

    // Step A: Jittered Linear HDR Scene + Depth Render
    const oldAutoClear = renderer.autoClear;
    renderer.autoClear = false;
    renderer.setRenderTarget(sceneRT);
    renderer.clear(true, true, true);
    renderer.render(this.scene, cam);
    renderer.autoClear = oldAutoClear;

    cam.projectionMatrix.copy(this._savedProj);
    cam.projectionMatrixInverse.copy(this._savedInvProj);

    const resetFlag = this._resetHistory ? 1.0 : 0.0;

    // Step B: Jitter-Free Shared Velocity Buffer
    this._velMat.uniforms.tDepth.value = sceneRT.depthTexture;
    this._velMat.uniforms.uInvProjection.value.copy(this._jitteredInvProj);
    this._velMat.uniforms.uCurrViewProj.value.copy(this._currViewProj);
    this._velMat.uniforms.uPrevViewProj.value.copy(this._prevViewProj);
    this._velMat.uniforms.uReset.value = resetFlag;
    renderer.setRenderTarget(velocityRT);
    this._velQuad.render(renderer);

    // Step C: Dual-Radius Crease SSAO + Contact Shadows + Bounce GI + Bevel Catchlight + SSR + Volumetric Fog
    this._litMat.uniforms.tDiffuse.value = sceneRT.texture;
    this._litMat.uniforms.tDepth.value = sceneRT.depthTexture;
    this._litMat.uniforms.uProjection.value.copy(this._jitteredProj);
    this._litMat.uniforms.uInvProjection.value.copy(this._jitteredInvProj);
    renderer.setRenderTarget(litRT);
    this._litQuad.render(renderer);

    // Step D: TAA Resolve
    const writeIdx = this._taaWriteIdx;
    const readIdx = 1 - writeIdx;
    this._taaMat.uniforms.tCurrent.value = litRT.texture;
    this._taaMat.uniforms.tHistory.value = taaHistory[readIdx].texture;
    this._taaMat.uniforms.tVelocity.value = velocityRT.texture;
    this._taaMat.uniforms.uJitterUv.value.set(jitterUvX, jitterUvY);
    this._taaMat.uniforms.uReset.value = resetFlag;
    renderer.setRenderTarget(taaHistory[writeIdx]);
    this._taaQuad.render(renderer);

    // Step E: Subtle Velocity-Based Motion Blur
    this._mbMat.uniforms.tDiffuse.value = taaHistory[writeIdx].texture;
    this._mbMat.uniforms.tVelocity.value = velocityRT.texture;
    this._mbMat.uniforms.uReset.value = resetFlag;
    renderer.setRenderTarget(this.renderToScreen ? null : readBuffer);
    this._mbQuad.render(renderer);

    this._taaWriteIdx = readIdx;
    this._prevViewProj.copy(this._currViewProj);
    this._prevCamPos.copy(cam.position);
    this._hasPrevViewProj = true;
    this._resetHistory = false;
  }

  dispose() {
    this._velMat.dispose();
    this._litMat.dispose();
    this._taaMat.dispose();
    this._mbMat.dispose();
    this._velQuad.dispose();
    this._litQuad.dispose();
    this._taaQuad.dispose();
    this._mbQuad.dispose();
  }
}

// ---------------------------------------------------------------------------
// ExtremeOutputPass:
//   Strictly LAST in the Linear HDR chain (after HDR lighting, SSR, TAA,
//   Motion Blur, Bloom & God Rays!):
//   1. Ringing-free Contrast-Adaptive Micro-Sharpening (CAS)
//   2. Official Three.js AgX Tone Mapping
//   3. Punchy Photorealistic Look (rich blacks, crisp contrast, true-hue vibrance)
//   4. Single exact Linear -> sRGB OETF transfer (zero double gamma!)
//   5. Ultra-subtle edge vignette + 1-LSB triangular IGN anti-banding dither
// ---------------------------------------------------------------------------

class ExtremeOutputPass extends Pass {
  constructor() {
    super();
    this.needsSwap = false;

    this.uniforms = {
      tDiffuse: { value: null },
      toneMappingExposure: { value: 1.40 },
      uTexelSize: { value: new THREE.Vector2(1 / 1280, 1 / 720) },
      uSharpen: { value: 0.26 },
      uVignette: { value: 0.072 },
      uContrastPow: { value: 1.18 },
      uSaturation: { value: 1.20 },
    };

    this.material = new THREE.RawShaderMaterial({
      name: 'ExtremeOutputShader',
      defines: {
        AGX_TONE_MAPPING: '',
        SRGB_TRANSFER: '',
      },
      uniforms: this.uniforms,
      depthTest: false,
      depthWrite: false,
      vertexShader: /* glsl */ `
        precision highp float;
        uniform mat4 modelViewMatrix;
        uniform mat4 projectionMatrix;
        attribute vec3 position;
        attribute vec2 uv;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        precision highp float;

        uniform sampler2D tDiffuse;
        uniform vec2 uTexelSize;
        uniform float uSharpen;
        uniform float uVignette;
        uniform float uContrastPow;
        uniform float uSaturation;

        #include <tonemapping_pars_fragment>
        #include <colorspace_pars_fragment>

        varying vec2 vUv;

        float ign(vec2 p) {
          return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
        }

        vec3 compress(vec3 c) {
          float l = max(dot(c, vec3(0.2126, 0.7152, 0.0722)), 0.0);
          return c / (1.0 + l);
        }

        void main() {
          vec4 base = texture2D(tDiffuse, vUv);
          vec3 c = max(base.rgb, vec3(0.0));

          // 1. Ringing-free tone-weighted Contrast-Adaptive Micro-Sharpening (CAS)
          vec3 n = max(texture2D(tDiffuse, vUv + vec2(0.0, uTexelSize.y)).rgb, vec3(0.0));
          vec3 s = max(texture2D(tDiffuse, vUv - vec2(0.0, uTexelSize.y)).rgb, vec3(0.0));
          vec3 e = max(texture2D(tDiffuse, vUv + vec2(uTexelSize.x, 0.0)).rgb, vec3(0.0));
          vec3 w = max(texture2D(tDiffuse, vUv - vec2(uTexelSize.x, 0.0)).rgb, vec3(0.0));

          vec3 cc = compress(c);
          vec3 cn = compress(n);
          vec3 cs = compress(s);
          vec3 ce = compress(e);
          vec3 cw = compress(w);

          vec3 min5 = min(cc, min(min(cn, cs), min(ce, cw)));
          vec3 max5 = max(cc, max(max(cn, cs), max(ce, cw)));
          vec3 avg4 = 0.25 * (cn + cs + ce + cw);
          float localContrast = length(max5 - min5);
          float adapt = uSharpen * (1.0 - smoothstep(0.28, 0.74, localContrast));
          vec3 sharpC = clamp(cc + (cc - avg4) * adapt, min5, max5);
          float sharpL = clamp(dot(sharpC, vec3(0.2126, 0.7152, 0.0722)), 0.0, 0.985);
          vec3 hdrCol = max(sharpC / max(1.0 - sharpL, 0.015), vec3(0.0));

          // 2. Cinematic AgX Tone Mapping (strictly AFTER Linear HDR lighting, SSR, TAA, Blur, Bloom & God Rays)
          vec3 mapped = AgXToneMapping(hdrCol);

          // 3. Punchy Photorealistic Look (rich black levels, crisp contrast & true-hue vibrance)
          mapped = pow(max(mapped, vec3(0.0)), vec3(uContrastPow));
          mapped = max(mapped - vec3(0.005), vec3(0.0)) * 1.024;

          float luma = dot(mapped, vec3(0.2126, 0.7152, 0.0722));
          float maxCh = max(mapped.r, max(mapped.g, mapped.b));
          float minCh = min(mapped.r, min(mapped.g, mapped.b));
          float curSat = (maxCh - minCh) / max(maxCh, 0.001);
          float dynSat = mix(uSaturation, 1.08, smoothstep(0.66, 0.98, curSat));
          mapped = mix(vec3(luma), mapped, dynSat);

          float shadowMask = smoothstep(0.38, 0.03, luma);
          float hiMask = smoothstep(0.58, 0.96, luma);
          mapped *= mix(vec3(1.0), vec3(0.955, 0.99, 1.045), shadowMask * 0.40);
          mapped *= mix(vec3(1.0), vec3(1.028, 1.010, 0.982), hiMask * 0.36);

          // 4. Single exact Linear -> sRGB OETF transfer
          vec4 outCol = sRGBTransferOETF(vec4(clamp(mapped, 0.0, 1.0), base.a));

          // 5. Gentle edge optical vignette + 1-LSB IGN dither
          vec2 centered = vUv - 0.5;
          float vig = 1.0 - dot(centered, centered) * (uVignette * 2.2);
          outCol.rgb *= clamp(vig, 0.89, 1.0);

          float dither = (ign(gl_FragCoord.xy) - 0.5) / 255.0;
          outCol.rgb = clamp(outCol.rgb + dither, 0.0, 1.0);

          gl_FragColor = outCol;
        }
      `,
    });

    this.fsQuad = new FullScreenQuad(this.material);
  }

  setSize(width, height) {
    this.uniforms.uTexelSize.value.set(1 / Math.max(1, width), 1 / Math.max(1, height));
  }

  render(renderer, writeBuffer, readBuffer) {
    this.uniforms.tDiffuse.value = readBuffer.texture;
    this.uniforms.toneMappingExposure.value = renderer.toneMappingExposure;

    if (this.renderToScreen) {
      renderer.setRenderTarget(null);
      this.fsQuad.render(renderer);
    } else {
      renderer.setRenderTarget(writeBuffer);
      if (this.clear) renderer.clear();
      this.fsQuad.render(renderer);
    }
  }

  dispose() {
    this.material.dispose();
    this.fsQuad.dispose();
  }
}

// ---------------------------------------------------------------------------
// UV Generation & Material Archetype Classification for Extreme PBR Pack
// ---------------------------------------------------------------------------

const _tmpHsl = { h: 0, s: 0, l: 0 };

function ensureGeometryUVs(geo) {
  if (!geo || geo.attributes?.uv || geo.userData?._extremeUvChecked) return;
  geo.userData = geo.userData || {};
  geo.userData._extremeUvChecked = true;

  const pos = geo.attributes?.position;
  if (!pos || pos.count <= 0) return;

  if (!geo.attributes.normal) {
    geo.computeVertexNormals();
  }
  const nrm = geo.attributes.normal;
  const uvs = new Float32Array(pos.count * 2);
  const scale = 0.25;

  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i);
    const py = pos.getY(i);
    const pz = pos.getZ(i);
    const ax = nrm ? Math.abs(nrm.getX(i)) : 0;
    const ay = nrm ? Math.abs(nrm.getY(i)) : 1;
    const az = nrm ? Math.abs(nrm.getZ(i)) : 0;

    if (ay >= ax && ay >= az) {
      uvs[i * 2] = px * scale;
      uvs[i * 2 + 1] = pz * scale;
    } else if (ax >= az) {
      uvs[i * 2] = pz * scale;
      uvs[i * 2 + 1] = py * scale;
    } else {
      uvs[i * 2] = px * scale;
      uvs[i * 2 + 1] = py * scale;
    }
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
}

const EXTREME_PBR_PRESETS = {
  snow: { normalScale: 0.92, roughness: 0.64, metalness: 0.04, envMapIntensity: 1.08, applyAlbedo: true },
  stone: { normalScale: 1.15, roughness: 0.76, metalness: 0.05, envMapIntensity: 0.80, applyAlbedo: true },
  dirt: { normalScale: 1.05, roughness: 0.82, metalness: 0.02, envMapIntensity: 0.70, applyAlbedo: true },
  wood: { normalScale: 1.10, roughness: 0.78, metalness: 0.0, envMapIntensity: 0.68, applyAlbedo: true },
  metal: { normalScale: 0.68, roughness: 0.42, metalness: 0.90, envMapIntensity: 1.80, applyAlbedo: true },
  grass: { normalScale: 1.02, roughness: 0.68, metalness: 0.0, envMapIntensity: 0.74, applyAlbedo: true },
  fabric: { normalScale: 0.54, roughness: 0.58, metalness: 0.04, envMapIntensity: 1.00, applyAlbedo: true },
  ice_water: { normalScale: 0.64, roughness: 0.34, metalness: 0.18, envMapIntensity: 1.76, applyAlbedo: false },
};

function classifyExtremeMaterial(mat, mesh) {
  if (mat.userData?.extremePbrKind && EXTREME_PBR_PRESETS[mat.userData.extremePbrKind]) {
    return mat.userData.extremePbrKind;
  }

  if (mat.vertexColors) {
    return mat.flatShading && (mat.roughness ?? 0.8) >= 0.74 ? 'stone' : 'snow';
  }

  const col = mat.color;
  if (col) col.getHSL(_tmpHsl);
  const { h, s, l } = _tmpHsl;
  const rgh = mat.roughness ?? 0.5;
  const met = mat.metalness ?? 0.0;

  if (met >= 0.42) return 'metal';
  if (rgh <= 0.34 && ((h >= 0.44 && h <= 0.67) || mat.transparent)) return 'ice_water';
  if (l >= 0.78 && s <= 0.28) return 'snow';
  if (h >= 0.18 && h <= 0.48 && s >= 0.18 && l >= 0.08 && l <= 0.62) return 'grass';
  if (h >= 0.03 && h <= 0.14 && s >= 0.15 && l >= 0.10 && l <= 0.52 && rgh >= 0.68) {
    return l < 0.22 && s < 0.32 ? 'dirt' : 'wood';
  }
  if (s >= 0.42 && rgh < 0.80) return 'fabric';
  if (rgh >= 0.72) return 'stone';
  return mesh?.isInstancedMesh ? 'snow' : 'fabric';
}

function makeLinearRT(rw, rh, name) {
  const rt = new THREE.WebGLRenderTarget(rw, rh, {
    type: THREE.HalfFloatType,
    format: THREE.RGBAFormat,
    colorSpace: THREE.LinearSRGBColorSpace,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    depthBuffer: false,
    stencilBuffer: false,
  });
  rt.texture.name = name;
  return rt;
}

// ---------------------------------------------------------------------------
// ExtremePipeline: Dedicated Photorealistic Voxel Shader + PBR Resource Pack
//   - Zero GPU allocations until activate() is called!
//   - Completely isolated from Classic, Enhanced & Super modes!
// ---------------------------------------------------------------------------

export class ExtremePipeline {
  constructor(renderer, scene, camera, sunLight, baseSkyDome = null) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    this.sunLight = sunLight;
    this.baseSkyDome = baseSkyDome;

    this.active = false;
    this._initialized = false;
    this._isMobile = false;

    this._sceneRT = null;
    this._velocityRT = null;
    this._litRT = null;
    this._taaHistory = null;
    this.composer = null;
    this.corePass = null;
    this.bloomPass = null;
    this.godRaysPass = null;
    this.outputPass = null;

    this._pbrPack = null;
    this._hdriCache = new Map();
    this._activeHdriKey = null;

    this._extremeSkyMesh = null;
    this._clutter = null;

    // Exact pre-Extreme restoration records
    this._savedMats = new Map();
    this._savedPointMats = new Map();
    this._savedState = null;

    this._lastSyncTime = -1;
    this._lastChildCount = -1;
    this._lastFrameSec = 0;

    // Grounded dynamic rider contact shadow decal (Extreme mode only)
    this._riderShadowMesh = null;
    this._riderShadowTex = null;
    this._riderShadowMat = null;
  }

  _lazyInit(isMobile = false) {
    if (this._initialized) return;
    this._initialized = true;
    this._isMobile = Boolean(isMobile);

    // 1. Lazily bake high-res 8-archetype sRGB Albedo + Linear Normal/Roughness/Height PBR pack
    this._pbrPack = createExtremePbrPack(this._isMobile);

    // 2. Lazily allocate isolated Linear HDR render targets
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, this._isMobile ? 1.25 : 1.75);
    const rw = Math.max(1, Math.round(w * dpr));
    const rh = Math.max(1, Math.round(h * dpr));

    const depthTex = new THREE.DepthTexture(rw, rh);
    depthTex.type = THREE.UnsignedIntType;
    depthTex.format = THREE.DepthFormat;
    depthTex.minFilter = THREE.NearestFilter;
    depthTex.magFilter = THREE.NearestFilter;
    depthTex.generateMipmaps = false;

    this._sceneRT = new THREE.WebGLRenderTarget(rw, rh, {
      type: THREE.HalfFloatType,
      format: THREE.RGBAFormat,
      colorSpace: THREE.LinearSRGBColorSpace,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: true,
      stencilBuffer: false,
      depthTexture: depthTex,
    });
    this._sceneRT.texture.name = 'ExtremeHDR.scene';

    this._velocityRT = makeLinearRT(rw, rh, 'ExtremeHDR.velocity');
    this._litRT = makeLinearRT(rw, rh, 'ExtremeHDR.lit');
    this._taaHistory = [
      makeLinearRT(rw, rh, 'ExtremeHDR.taaA'),
      makeLinearRT(rw, rh, 'ExtremeHDR.taaB'),
    ];

    const composerRT = makeLinearRT(rw, rh, 'ExtremeHDR.composer');
    this.composer = new EffectComposer(this.renderer, composerRT);
    this.composer.setPixelRatio(dpr);
    this.composer.setSize(w, h);

    // Pass 1: Jittered Scene -> Velocity -> Dual-Radius Crease SSAO / Contact Shadows / GI / Bevel / SSR / Fog -> TAA -> Blur
    this.corePass = new ExtremeDeferredCorePass(this.scene, this.camera, {
      sceneRT: this._sceneRT,
      velocityRT: this._velocityRT,
      litRT: this._litRT,
      taaHistory: this._taaHistory,
    });
    this.composer.addPass(this.corePass);

    // Pass 2: Subtle Physical Linear HDR Bloom (sunlight, ice glints & rings glow cleanly!)
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 0.18, 0.40, 1.16);
    this.composer.addPass(this.bloomPass);

    // Pass 3: Subtle Volumetric Crepuscular God Rays in Linear HDR space
    this.godRaysPass = createGodRaysPass();
    this.godRaysPass.enabled = !this._isMobile;
    this.composer.addPass(this.godRaysPass);

    // Pass 4: CAS Micro-Sharpening -> AgX Punchy Cinematic Tone Mapping -> Single sRGB Transfer
    this.outputPass = new ExtremeOutputPass();
    this.composer.addPass(this.outputPass);
    this.outputPass.setSize(rw, rh);

    // 3. Dedicated Physical Rayleigh+Mie Sky Dome (hidden when Extreme is inactive)
    this._extremeSkyMesh = createExtremeSkyDome();
    this._extremeSkyMesh.visible = false;
    this.scene.add(this._extremeSkyMesh);

    // 4. Dedicated Collision-Free Instanced 3D Surface Clutter (grass, rocks, drifts, animated meltwater pools)
    this._clutter = new ExtremeClutterSystem(this.scene, this._pbrPack, this._isMobile);

    // 5. Soft grounded rider contact shadow decal
    this._riderShadowTex = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(2.8, 3.6);
    shadowGeo.rotateX(-Math.PI / 2);
    this._riderShadowMat = new THREE.MeshBasicMaterial({
      map: this._riderShadowTex,
      transparent: true,
      opacity: 0.56,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    this._riderShadowMesh = new THREE.Mesh(shadowGeo, this._riderShadowMat);
    this._riderShadowMesh.userData.isContactShadow = true;
    this._riderShadowMesh.userData.isExtremeHelper = true;
    this._riderShadowMesh.renderOrder = 1;
    this._riderShadowMesh.visible = false;
    this.scene.add(this._riderShadowMesh);
  }

  resetTemporalHistory() {
    if (this.corePass) {
      this.corePass.resetTemporalHistory();
    }
    if (this._clutter) {
      this._clutter.invalidate();
    }
  }

  activate({ isMobile = false, palette = null, moodKey = 'default' } = {}) {
    this._lazyInit(isMobile);

    if (!this.active) {
      this._savedState = {
        toneMapping: this.renderer.toneMapping,
        toneMappingExposure: this.renderer.toneMappingExposure,
        environmentIntensity: this.scene.environmentIntensity ?? 1.0,
        shadowWidth: this.sunLight?.shadow?.mapSize?.width ?? 1024,
        shadowBias: this.sunLight?.shadow?.bias ?? -0.0005,
        shadowNormalBias: this.sunLight?.shadow?.normalBias ?? 0,
        shadowExtent: this.sunLight?.shadow?.camera?.right ?? 58,
        baseSkyVisible: this.baseSkyDome ? this.baseSkyDome.visible : true,
      };
    }

    this.active = true;
    this.resetTemporalHistory();

    // Linear HDR + AgX Punchy (applied strictly once in ExtremeOutputPass)
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.AgXToneMapping;
    this.renderer.toneMappingExposure = 1.40;

    if (this.baseSkyDome) {
      this.baseSkyDome.visible = false;
    }
    if (this._extremeSkyMesh) {
      this._extremeSkyMesh.visible = true;
    }
    if (this._clutter) {
      this._clutter.setVisible(true);
    }

    if (this.sunLight && this.sunLight.shadow) {
      const targetSize = isMobile ? 1024 : 2048;
      if (this.sunLight.shadow.mapSize.width !== targetSize) {
        this.sunLight.shadow.mapSize.set(targetSize, targetSize);
        if (this.sunLight.shadow.map) {
          this.sunLight.shadow.map.dispose();
          this.sunLight.shadow.map = null;
        }
      }
      this.sunLight.shadow.bias = -0.0002;
      this.sunLight.shadow.normalBias = 0.030;
      const d = 54;
      this.sunLight.shadow.camera.left = -d;
      this.sunLight.shadow.camera.right = d;
      this.sunLight.shadow.camera.top = d;
      this.sunLight.shadow.camera.bottom = -d;
      this.sunLight.shadow.camera.updateProjectionMatrix();
    }

    this._isMobile = Boolean(isMobile);
    if (this.godRaysPass) {
      this.godRaysPass.enabled = !isMobile;
    }

    this.resize(window.innerWidth, window.innerHeight, isMobile);
    if (palette) {
      this.updateHDRI(moodKey, palette);
    }
    this.syncSceneMaterials(true);
  }

  deactivate() {
    if (!this.active) return;
    this.active = false;

    this.resetTemporalHistory();
    this.restoreSceneMaterials();

    if (this._extremeSkyMesh) {
      this._extremeSkyMesh.visible = false;
    }
    if (this._clutter) {
      this._clutter.setVisible(false);
    }
    if (this._riderShadowMesh) {
      this._riderShadowMesh.visible = false;
    }

    if (this._savedState) {
      if (this.baseSkyDome) {
        this.baseSkyDome.visible = this._savedState.baseSkyVisible;
      }
      this.renderer.toneMapping = this._savedState.toneMapping;
      this.renderer.toneMappingExposure = this._savedState.toneMappingExposure;
      this.scene.environmentIntensity = this._savedState.environmentIntensity;

      if (this.sunLight && this.sunLight.shadow) {
        const s = this._savedState.shadowWidth;
        if (this.sunLight.shadow.mapSize.width !== s) {
          this.sunLight.shadow.mapSize.set(s, s);
          if (this.sunLight.shadow.map) {
            this.sunLight.shadow.map.dispose();
            this.sunLight.shadow.map = null;
          }
        }
        this.sunLight.shadow.bias = this._savedState.shadowBias;
        this.sunLight.shadow.normalBias = this._savedState.shadowNormalBias;
        const d = this._savedState.shadowExtent;
        this.sunLight.shadow.camera.left = -d;
        this.sunLight.shadow.camera.right = d;
        this.sunLight.shadow.camera.top = d;
        this.sunLight.shadow.camera.bottom = -d;
        this.sunLight.shadow.camera.updateProjectionMatrix();
      }
      this._savedState = null;
    }
    this._activeHdriKey = null;
  }

  updateHDRI(moodKey, palette) {
    if (!this.active || !this._initialized) return;
    const key = String(moodKey || 'default');
    if (key === this._activeHdriKey && this._hdriCache.has(key)) {
      this.scene.environment = this._hdriCache.get(key).texture;
      this.scene.environmentIntensity = 0.90;
      return;
    }

    let envRT = this._hdriCache.get(key);
    if (!envRT) {
      if (this._hdriCache.size >= 8) {
        const oldestKey = this._hdriCache.keys().next().value;
        const oldestRT = this._hdriCache.get(oldestKey);
        if (oldestRT) oldestRT.dispose();
        this._hdriCache.delete(oldestKey);
      }
      envRT = generateExtremeHDRI(this.renderer, palette);
      this._hdriCache.set(key, envRT);
    }

    this._activeHdriKey = key;
    this.scene.environment = envRT.texture;
    this.scene.environmentIntensity = 0.90;
  }

  /**
   * Consistently applies the Extreme photorealistic PBR resource pack (sRGB albedo + linear normal,
   * roughness & height maps) across all scene objects while recording exact originals for restore.
   */
  syncSceneMaterials(force = false, nowSec = 0) {
    if (!this.active || !this._pbrPack) return;
    const childCount = this.scene.children.length;
    if (!force && childCount === this._lastChildCount && nowSec - this._lastSyncTime < 0.35) {
      return;
    }
    this._lastSyncTime = nowSec;
    this._lastChildCount = childCount;

    this.scene.traverse((obj) => {
      if (obj.userData?.isExtremeHelper) return;

      if (obj.isPoints && obj.material && obj.material.isPointsMaterial && obj.material.blending === THREE.NormalBlending) {
        const pm = obj.material;
        if (!this._savedPointMats.has(pm)) {
          this._savedPointMats.set(pm, {
            r: pm.color.r,
            g: pm.color.g,
            b: pm.color.b,
            opacity: pm.opacity,
          });
        }
        pm.color.setRGB(1.55, 1.60, 1.68);
        pm.opacity = Math.min(pm.opacity, 0.82);
        return;
      }

      if (!obj.isMesh) return;
      if (obj.userData?.isContactShadow || obj.userData?.isRemoteFx || obj.userData?.isRemoteBeacon) {
        return;
      }

      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      let hasPbr = false;
      for (let i = 0; i < mats.length; i++) {
        const m = mats[i];
        if (m && (m.isMeshStandardMaterial || m.isMeshPhysicalMaterial)) {
          hasPbr = true;
          break;
        }
      }
      if (!hasPbr) return;

      if (obj.geometry && !obj.geometry.attributes?.uv) {
        ensureGeometryUVs(obj.geometry);
      }
      const hasUv = Boolean(obj.geometry?.attributes?.uv);

      for (let i = 0; i < mats.length; i++) {
        const mat = mats[i];
        if (!mat || !(mat.isMeshStandardMaterial || mat.isMeshPhysicalMaterial)) continue;
        if (mat.blending === THREE.AdditiveBlending) continue;

        if (!this._savedMats.has(mat)) {
          this._savedMats.set(mat, {
            map: mat.map,
            normalMap: mat.normalMap,
            normalScaleX: mat.normalScale ? mat.normalScale.x : 1,
            normalScaleY: mat.normalScale ? mat.normalScale.y : 1,
            bumpMap: mat.bumpMap,
            bumpScale: mat.bumpScale,
            roughnessMap: mat.roughnessMap,
            roughness: mat.roughness,
            metalness: mat.metalness,
            envMapIntensity: mat.envMapIntensity,
          });
        }

        const orig = this._savedMats.get(mat);
        const kind = classifyExtremeMaterial(mat, obj);
        const maps = this._pbrPack[kind];
        const preset = EXTREME_PBR_PRESETS[kind];
        if (!maps || !preset) continue;

        let changed = false;
        if (hasUv) {
          // Only attach procedural sRGB albedo when the mesh doesn't already own a custom canvas/sign/chevron map!
          if (preset.applyAlbedo && !orig.map && mat.map !== maps.albedoMap) {
            mat.map = maps.albedoMap;
            changed = true;
          }
          if (mat.normalMap !== maps.normalMap) {
            mat.normalMap = maps.normalMap;
            changed = true;
          }
          if (mat.normalScale) {
            mat.normalScale.set(preset.normalScale, preset.normalScale);
          }
          if (mat.roughnessMap !== maps.roughnessMap) {
            mat.roughnessMap = maps.roughnessMap;
            changed = true;
          }
          if (mat.bumpMap !== maps.heightMap) {
            mat.bumpMap = maps.heightMap;
            mat.bumpScale = 0.14;
            changed = true;
          }
        }

        mat.roughness = hasUv ? preset.roughness : orig.roughness;
        mat.metalness = Math.max(orig.metalness ?? 0, preset.metalness);
        mat.envMapIntensity = preset.envMapIntensity;

        if (changed) {
          mat.needsUpdate = true;
        }
      }
    });
  }

  restoreSceneMaterials() {
    for (const [mat, orig] of this._savedMats.entries()) {
      if (!mat) continue;
      mat.map = orig.map;
      mat.normalMap = orig.normalMap;
      if (mat.normalScale) {
        mat.normalScale.set(orig.normalScaleX, orig.normalScaleY);
      }
      mat.bumpMap = orig.bumpMap;
      mat.bumpScale = orig.bumpScale;
      mat.roughnessMap = orig.roughnessMap;
      mat.roughness = orig.roughness;
      mat.metalness = orig.metalness;
      mat.envMapIntensity = orig.envMapIntensity;
      mat.needsUpdate = true;
    }
    this._savedMats.clear();

    for (const [pm, orig] of this._savedPointMats.entries()) {
      if (!pm) continue;
      pm.color.setRGB(orig.r, orig.g, orig.b);
      pm.opacity = orig.opacity;
    }
    this._savedPointMats.clear();
    this._lastChildCount = -1;
  }

  updateRiderContactShadow(physics, terrain, course) {
    if (!this.active || !this._riderShadowMesh || !physics || !terrain) return;
    if (physics.crashed) {
      this._riderShadowMesh.visible = false;
      return;
    }

    const px = physics.pos.x;
    const py = physics.pos.y;
    const pz = physics.pos.z;
    let groundY = terrain.getHeight(px, pz);
    if (course && typeof course.getMaxRampSurfaceY === 'function') {
      const rampY = course.getMaxRampSurfaceY(px, pz, 0.35);
      if (rampY !== null && rampY > groundY && rampY <= py + 0.6) {
        groundY = rampY;
      }
    }

    const footY = py - 0.9;
    const altitude = Math.max(0, footY - groundY);
    if (altitude > 10.5) {
      this._riderShadowMesh.visible = false;
      return;
    }

    const contactT = Math.exp(-altitude * 0.42);
    this._riderShadowMesh.visible = true;
    this._riderShadowMesh.position.set(px, groundY + 0.055, pz);
    this._riderShadowMesh.rotation.y = physics.yaw || 0;
    const spread = 1.0 + altitude * 0.16;
    this._riderShadowMesh.scale.set(spread, 1, spread);
    this._riderShadowMat.opacity = 0.60 * contactT;
  }

  resize(width, height, isMobile = false) {
    if (!this._initialized || !this.composer) return;
    const w = Math.max(1, width);
    const h = Math.max(1, height);
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75);
    const rw = Math.max(1, Math.round(w * dpr));
    const rh = Math.max(1, Math.round(h * dpr));
    this._isMobile = Boolean(isMobile);

    const sizeChanged = !this._sceneRT || this._sceneRT.width !== rw || this._sceneRT.height !== rh;
    if (this._sceneRT) this._sceneRT.setSize(rw, rh);
    if (this._velocityRT) this._velocityRT.setSize(rw, rh);
    if (this._litRT) this._litRT.setSize(rw, rh);
    if (this._taaHistory) {
      this._taaHistory[0].setSize(rw, rh);
      this._taaHistory[1].setSize(rw, rh);
    }

    this.composer.setPixelRatio(dpr);
    this.composer.setSize(w, h);

    if (this.bloomPass) {
      this.bloomPass.setSize(w, h);
    }
    if (this.outputPass) {
      this.outputPass.setSize(rw, rh);
    }
    if (sizeChanged) {
      this.resetTemporalHistory();
    }
  }

  render({
    nowSec,
    sunDir,
    topColor,
    midColor,
    horizonColor,
    zenithColor,
    sunColor,
    refHeight,
    fogDensity,
    godRayIntensity,
    playerPos,
    terrain,
    course,
  }) {
    if (!this.active || !this.composer) return false;

    const dt = Math.max(0, Math.min(0.1, (nowSec || 0) - this._lastFrameSec));
    this._lastFrameSec = nowSec || 0;

    // Gently animate ice/water normal ripples on glossy glacial surf ramps & reflective surfaces!
    if (this._pbrPack?.ice_water) {
      const iw = this._pbrPack.ice_water;
      iw.normalMap.offset.y = (iw.normalMap.offset.y - dt * 0.085) % 1;
      iw.normalMap.offset.x = Math.sin((nowSec || 0) * 0.45) * 0.03;
      iw.roughnessMap.offset.copy(iw.normalMap.offset);
    }

    // Keep physical sky dome centered on camera and synced with active stage mood
    if (this._extremeSkyMesh && this._extremeSkyMesh.visible) {
      this._extremeSkyMesh.position.copy(this.camera.position);
      const u = this._extremeSkyMesh.material.uniforms;
      u.uTime.value = nowSec || 0;
      if (topColor) u.uTopColor.value.copy(topColor);
      else if (zenithColor) u.uTopColor.value.copy(zenithColor);
      if (midColor) u.uMidColor.value.copy(midColor);
      if (horizonColor) u.uHorizonColor.value.copy(horizonColor);
      if (sunColor) u.uSunColor.value.copy(sunColor);
      if (sunDir) u.uSunDir.value.copy(sunDir).normalize();
    }

    // Update collision-free instanced 3D surface clutter (grass, rocks, drifts, animated meltwater pools)
    if (this._clutter && playerPos && terrain) {
      this._clutter.update({
        playerZ: playerPos.z,
        terrain,
        course,
        nowSec,
        sunDir,
        sunColor,
        skyTop: topColor || zenithColor,
        skyHorizon: horizonColor,
      });
    }

    this.syncSceneMaterials(false, nowSec);

    if (this.corePass) {
      this.corePass.updateParams({
        camera: this.camera,
        nowSec,
        sunDir,
        horizonColor,
        zenithColor: topColor || zenithColor,
        sunColor,
        refHeight,
        fogDensity,
        isMobile: this._isMobile,
      });
    }

    if (this.godRaysPass && this.godRaysPass.enabled) {
      updateGodRaysUniforms(
        this.godRaysPass,
        this.camera,
        sunDir,
        sunColor,
        (godRayIntensity || 0.24) * 0.44,
        nowSec
      );
    }

    this.composer.render();
    return true;
  }

  dispose() {
    this.deactivate();
    for (const rt of this._hdriCache.values()) {
      rt.dispose();
    }
    this._hdriCache.clear();
    if (this._pbrPack) {
      for (const set of Object.values(this._pbrPack)) {
        set.albedoMap.dispose();
        set.normalMap.dispose();
        set.roughnessMap.dispose();
        set.heightMap.dispose();
      }
      this._pbrPack = null;
    }
    if (this._extremeSkyMesh) {
      this.scene.remove(this._extremeSkyMesh);
      this._extremeSkyMesh.geometry.dispose();
      this._extremeSkyMesh.material.dispose();
      this._extremeSkyMesh = null;
    }
    if (this._clutter) {
      this._clutter.dispose();
      this._clutter = null;
    }
    if (this._riderShadowMesh) {
      this.scene.remove(this._riderShadowMesh);
      this._riderShadowMesh.geometry.dispose();
      this._riderShadowMat.dispose();
      this._riderShadowTex.dispose();
      this._riderShadowMesh = null;
    }
    if (this.corePass) this.corePass.dispose();
    if (this.bloomPass) this.bloomPass.dispose();
    if (this.outputPass) this.outputPass.dispose();
    if (this._sceneRT) {
      this._sceneRT.depthTexture?.dispose();
      this._sceneRT.dispose();
      this._sceneRT = null;
    }
    if (this._velocityRT) {
      this._velocityRT.dispose();
      this._velocityRT = null;
    }
    if (this._litRT) {
      this._litRT.dispose();
      this._litRT = null;
    }
    if (this._taaHistory) {
      this._taaHistory[0].dispose();
      this._taaHistory[1].dispose();
      this._taaHistory = null;
    }
    if (this.composer) {
      this.composer.dispose();
    }
    this._initialized = false;
  }
}
