import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {
  createGodRaysPass,
  updateGodRaysUniforms,
} from './VolumetricLighting.js';
import { createContactShadowTexture } from './ProceduralTextures.js';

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
// Deterministic seamless noise & Sobel height -> tangent-space normal baker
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
    value += amp * periodicNoise(u, v, px, py, seed + i * 37);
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
  return { edge: Math.sqrt(d2) - Math.sqrt(d1), cellId };
}

/**
 * Generates a tileable tangent-space Normal Map (via 3x3 Sobel gradient) and
 * Linear Roughness Map from a procedural (u, v) => { h, r } surface sampler.
 */
function bakeNormalAndRoughness(size, sampleFn, normalStrength = 2.6, repeat = 1) {
  const heights = new Float32Array(size * size);
  const roughData = new Uint8Array(size * size * 4);

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const res = sampleFn(u, v, x, y);
      const p = y * size + x;
      heights[p] = clamp01(res.h);
      const rv = Math.round(clamp01(res.r) * 255);
      const o = p * 4;
      roughData[o] = rv;
      roughData[o + 1] = rv;
      roughData[o + 2] = rv;
      roughData[o + 3] = 255;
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

  const normalMap = new THREE.DataTexture(normData, size, size, THREE.RGBAFormat);
  normalMap.wrapS = THREE.RepeatWrapping;
  normalMap.wrapT = THREE.RepeatWrapping;
  normalMap.repeat.set(repeat, repeat);
  normalMap.anisotropy = 8;
  normalMap.magFilter = THREE.LinearFilter;
  normalMap.minFilter = THREE.LinearMipmapLinearFilter;
  normalMap.generateMipmaps = true;
  normalMap.colorSpace = THREE.NoColorSpace;
  normalMap.needsUpdate = true;

  const roughnessMap = new THREE.DataTexture(roughData, size, size, THREE.RGBAFormat);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(repeat, repeat);
  roughnessMap.anisotropy = 8;
  roughnessMap.magFilter = THREE.LinearFilter;
  roughnessMap.minFilter = THREE.LinearMipmapLinearFilter;
  roughnessMap.generateMipmaps = true;
  roughnessMap.colorSpace = THREE.NoColorSpace;
  roughnessMap.needsUpdate = true;

  return { normalMap, roughnessMap };
}

/**
 * Builds the 7-archetype seamless Normal + Roughness PBR map library for "Super" mode.
 * Lazily invoked only when entering "Super" mode.
 */
function createSuperPbrLibrary() {
  const S = 256;

  // 1. Snow / Powder: wind-scoured sastrugi ripples + micro-crystal facets
  const snowRng = mulberry32(9901);
  const snow = bakeNormalAndRoughness(
    S,
    (u, v) => {
      const warp = periodicFbm(u, v, 3, 3, 3, 13) * 0.22;
      const sastrugi = 0.5 + 0.5 * Math.sin((u * 4.0 + v * 2.0 + warp * 3.1) * Math.PI * 2);
      const cross = 0.5 + 0.5 * Math.sin((u * 2.0 - v * 3.0 + warp * 2.0) * Math.PI * 2);
      const drift = periodicFbm(u, v, 7, 4, 4, 53);
      const grain = periodicNoise(u, v, 48, 48, 97);
      const glint = snowRng() > 0.991 ? 1.0 : 0.0;
      const h = Math.pow(sastrugi, 1.3) * 0.44 + cross * 0.16 + drift * 0.30 + grain * 0.10;
      const r = 0.78 - sastrugi * 0.14 + (1 - grain) * 0.10 - glint * 0.58;
      return { h, r };
    },
    2.4,
    1
  );

  // 2. Alpine Granite / Rock: fractured Voronoi plates + crevices + quartz specks
  const macroCells = buildPeriodicCells(5, 5, 2207);
  const microCells = buildPeriodicCells(12, 12, 4931);
  const rock = bakeNormalAndRoughness(
    S,
    (u, v) => {
      const wx = (periodicFbm(u, v, 4, 4, 3, 19) - 0.5) * 0.08;
      const wy = (periodicFbm(u, v, 4, 4, 3, 79) - 0.5) * 0.08;
      const wu = (u + wx + 1) % 1;
      const wv = (v + wy + 1) % 1;
      const cM = sampleCellEdge(wu, wv, 5, 5, macroCells);
      const cS = sampleCellEdge(wu, wv, 12, 12, microCells);
      const crackM = clamp01(cM.edge / 0.11);
      const crackS = clamp01(cS.edge / 0.15);
      const plate = ((cM.cellId * 17) % 11) / 10;
      const grain = periodicFbm(u, v, 16, 16, 3, 137);
      const speck = periodicNoise(u, v, 64, 64, 211);
      const quartz = speck > 0.86 ? 0.28 : 0.0;
      const h = (0.30 + plate * 0.26 + grain * 0.28 + speck * 0.16) * (0.20 + 0.80 * crackM) * (0.70 + 0.30 * crackS);
      const r = 0.93 - crackM * 0.16 - grain * 0.09 - quartz;
      return { h, r };
    },
    3.6,
    1
  );

  // 3. Wood / Pine & Birch Bark: vertical furrowed bark & fibrous grain
  const wood = bakeNormalAndRoughness(
    S,
    (u, v) => {
      const sway = (periodicFbm(u, v, 3, 2, 2, 311) - 0.5) * 0.06;
      const su = (u + sway + 1) % 1;
      const primary = periodicFbm(su, v, 14, 3, 4, 421);
      const ridge = Math.pow(clamp01(Math.abs(primary * 2 - 1) * 1.18), 0.72);
      const plate = clamp01(Math.abs(periodicNoise(su, v, 10, 12, 523) - 0.5) * 6.0);
      const fiber = periodicNoise(su, v, 64, 8, 619);
      const h = (ridge * 0.72 + fiber * 0.28) * (0.64 + 0.36 * plate);
      const r = 0.96 - h * 0.24;
      return { h, r };
    },
    3.2,
    1
  );

  // 4. Brushed Steel / Metal: fine anisotropic brushed streaks + edge polish
  const metalRng = mulberry32(8209);
  const rowBase = new Float32Array(S);
  for (let y = 0; y < S; y++) rowBase[y] = metalRng();
  const metal = bakeNormalAndRoughness(
    S,
    (u, v, _x, y) => {
      const longStreak = periodicNoise(u, v, 2, 64, 719);
      const fineStreak = periodicNoise(u, v, 4, 128, 827);
      const wear = periodicFbm(u, v, 3, 4, 2, 929);
      const h = 0.28 + rowBase[y] * 0.15 + longStreak * 0.35 + fineStreak * 0.22;
      const r = 0.15 + (1 - longStreak) * 0.15 + wear * 0.10;
      return { h, r };
    },
    1.8,
    1
  );

  // 5. Evergreen Foliage / Pine Needles: overlapping bough needle clusters
  const foliage = bakeNormalAndRoughness(
    S,
    (u, v) => {
      const cluster = periodicFbm(u, v, 10, 10, 3, 1013);
      const needleA = periodicNoise(u, v, 40, 16, 1103);
      const needleB = periodicNoise(u, v, 16, 40, 1217);
      const h = cluster * 0.48 + Math.max(needleA, needleB) * 0.52;
      const r = 0.86 - h * 0.28;
      return { h, r };
    },
    2.9,
    2
  );

  // 6. Technical Fabric / Ski Shell / Banners: fine ripstop weave
  const fabric = bakeNormalAndRoughness(
    S,
    (u, v) => {
      const warpLine = Math.abs(Math.sin(u * 48 * Math.PI));
      const weftLine = Math.abs(Math.sin(v * 48 * Math.PI));
      const grid = (warpLine > 0.92 || weftLine > 0.92) ? 0.22 : 0.0;
      const weave = 0.5 + 0.5 * Math.sin(u * 64 * Math.PI) * Math.sin(v * 64 * Math.PI);
      const fold = periodicFbm(u, v, 4, 4, 3, 1307);
      const h = weave * 0.35 + grid + fold * 0.43;
      const r = 0.66 - weave * 0.12 - grid * 0.14 + (1 - fold) * 0.08;
      return { h, r };
    },
    1.5,
    2
  );

  // 7. Glacial Ice / Surf Ramps: carved ski-edge striations + glossy crystal facets
  const ice = bakeNormalAndRoughness(
    S,
    (u, v) => {
      const striations = periodicNoise(u, v, 3, 48, 1423);
      const facet = periodicFbm(u, v, 8, 8, 4, 1543);
      const frost = periodicNoise(u, v, 32, 32, 1609);
      const h = striations * 0.42 + facet * 0.42 + frost * 0.16;
      const r = 0.08 + (1 - facet) * 0.14 + frost * 0.10;
      return { h, r };
    },
    1.6,
    1
  );

  return { snow, rock, wood, metal, foliage, fabric, ice };
}

// ---------------------------------------------------------------------------
// True Linear HDR Equirectangular HDRI Generator -> PMREM IBL
// Uses HalfFloatType + THREE.DataUtils.toHalfFloat for universal WebGL2 support!
// ---------------------------------------------------------------------------

const _cTop = new THREE.Color();
const _cMid = new THREE.Color();
const _cHor = new THREE.Color();
const _cSun = new THREE.Color();
const _cGnd = new THREE.Color();
const _vSun = new THREE.Vector3();

function generateSuperHDRI(renderer, palette = {}) {
  const W = 256;
  const H = 128;
  const data = new Uint16Array(W * H * 4);
  const toHalf = THREE.DataUtils.toHalfFloat;

  _cTop.set(palette.top ?? 0x164e94);
  _cMid.set(palette.mid ?? 0x6cb8ed);
  _cHor.set(palette.horizon ?? 0xffe0b2);
  _cSun.set(palette.sun ?? 0xfff1dc);
  _cGnd.copy(_cHor).lerp(_cMid, 0.42).multiplyScalar(0.68);

  if (palette.sunDir && palette.sunDir.isVector3) {
    _vSun.copy(palette.sunDir).normalize();
  } else if (Array.isArray(palette.sunDir) && palette.sunDir.length >= 3) {
    _vSun.set(palette.sunDir[0], palette.sunDir[1], palette.sunDir[2]).normalize();
  } else {
    _vSun.set(0.46, 0.36, -0.81).normalize();
  }
  const sunLift = Math.max(0.18, _vSun.y);
  const isNight = (_cTop.r + _cTop.g + _cTop.b) < 0.08;
  const hdrSunPeak = isNight ? 6.5 : 18.0;
  const hdrCoronaPeak = isNight ? 1.5 : 3.8;

  // Deepen zenith sky slightly so HDRI reflections carry crisp alpine contrast instead of milky haze
  _cTop.r = Math.pow(Math.max(0, _cTop.r), 1.18);
  _cTop.g = Math.pow(Math.max(0, _cTop.g), 1.18);
  _cTop.b = Math.pow(Math.max(0, _cTop.b), 1.12);
  _cGnd.copy(_cHor).lerp(_cMid, 0.52).multiplyScalar(0.46);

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
        const tMid = clamp01(dy / 0.34);
        const smMid = tMid * tMid * (3 - 2 * tMid);
        const tTop = clamp01((dy - 0.24) / 0.68);
        const smTop = tTop * tTop * (3 - 2 * tTop);

        r = lerp(lerp(_cHor.r, _cMid.r, smMid), _cTop.r, smTop);
        g = lerp(lerp(_cHor.g, _cMid.g, smMid), _cTop.g, smTop);
        b = lerp(lerp(_cHor.b, _cMid.b, smMid), _cTop.b, smTop);

        // Distant snow-capped alpine mountain ring near horizon for physical reflections
        const ridgeH =
          0.032 +
          0.028 * Math.abs(Math.sin(theta * 5.0 + 0.7)) +
          0.018 * Math.abs(Math.sin(theta * 11.0 - 1.2)) +
          0.012 * Math.sin(theta * 19.0 + 2.1);
        if (dy < ridgeH) {
          const snowLine = smoothstepVal(ridgeH * 0.42, ridgeH * 0.86, dy);
          const mR = lerp(_cMid.r * 0.42, _cHor.r * 1.05 + 0.22, snowLine);
          const mG = lerp(_cMid.g * 0.48, _cHor.g * 1.05 + 0.24, snowLine);
          const mB = lerp(_cMid.b * 0.62, _cHor.b * 1.08 + 0.28, snowLine);
          const edgeBlend = 1 - smoothstepVal(ridgeH - 0.012, ridgeH, dy);
          r = lerp(r, mR, edgeBlend);
          g = lerp(g, mG, edgeBlend);
          b = lerp(b, mB, edgeBlend);
        }

        // Soft upper-sky sunlit cirrus luminance bands
        if (dy > 0.10) {
          const cloud = Math.sin(theta * 3.0 + dy * 14.0) * Math.cos(theta * 5.0 - dy * 9.0);
          const w = clamp01((cloud - 0.15) * 0.55) * smoothstepVal(0.10, 0.35, dy) * (1 - smoothstepVal(0.70, 0.95, dy));
          const cBoost = isNight ? 0.25 : 0.75;
          r += (_cSun.r * 0.6 + 0.35) * w * cBoost;
          g += (_cSun.g * 0.6 + 0.38) * w * cBoost;
          b += (_cSun.b * 0.6 + 0.42) * w * cBoost;
        }
      } else {
        const tG = clamp01(-dy / 0.58);
        const smG = tG * tG * (3 - 2 * tG);
        const bounceBoost = isNight ? 0.42 : 0.64;
        r = lerp(_cHor.r * 0.68, _cGnd.r * bounceBoost, smG);
        g = lerp(_cHor.g * 0.68, _cGnd.g * bounceBoost, smG);
        b = lerp(_cHor.b * 0.74, _cGnd.b * bounceBoost, smG);
      }

      const sunDot = Math.max(0, dx * _vSun.x + dy * _vSun.y + dz * _vSun.z);
      if (sunDot > 0.001) {
        const broad = Math.pow(sunDot, 5.0) * 0.42 * sunLift;
        const corona = Math.pow(sunDot, 42.0) * hdrCoronaPeak;
        const disc = Math.pow(sunDot, 420.0) * hdrSunPeak;
        const vis = smoothstepVal(-0.12, 0.08, dy);
        const sunE = (broad + corona + disc) * vis;
        r += _cSun.r * sunE;
        g += _cSun.g * sunE;
        b += _cSun.b * sunE;
      }

      const horBand = Math.exp(-Math.abs(dy) * 9.0) * (isNight ? 0.12 : 0.26);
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
// SuperStage1Pass:
//   Step A: Jittered Linear HDR Scene Render into isolated `_sceneRT` (+ DepthTexture)
//   Step B: Shared Screen-Space Camera Velocity Buffer into `_velocityRT` (used by BOTH TAA & Motion Blur!)
//   Step C: Single-pass Contact Shadows/AO + Physically Based Screen-Space Reflections (SSR)
//           + Depth-Based Linear HDR Atmospheric Perspective into `_litRT`
//   Step D: Temporal Anti-Aliasing (TAA) with YCoCg Variance Clamping into `_taaHistory[write]`
//   Step E: Subtle Velocity-Based Motion Blur (reading shared `_velocityRT`) into `composer.readBuffer`
//
// Every RT is strictly read-only OR write-only per draw -> ZERO WebGL feedback loops!
// Every shader loop is constant-count & branchless -> ZERO ANGLE/D3D11 X3595 warnings!
// ---------------------------------------------------------------------------

const FULLSCREEN_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

class SuperDeferredCorePass extends Pass {
  constructor(scene, camera, targets) {
    super();
    this.scene = scene;
    this.camera = camera;
    this.targets = targets; // { sceneRT, velocityRT, litRT, taaHistory: [rt0, rt1] }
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

    // -----------------------------------------------------------------------
    // Material 1: Shared Camera Motion / Velocity Buffer (`_velocityRT`)
    // RG = jitter-free screen-space velocity (currUV - prevUV), B = linear view depth, A = sky mask (1 = sky)
    // -----------------------------------------------------------------------
    this._velMat = new THREE.ShaderMaterial({
      name: 'SuperVelocityShader',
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

    // -----------------------------------------------------------------------
    // Material 2: Contact Shadows + Physically Based SSR + Linear HDR Atmosphere (`_litRT`)
    // -----------------------------------------------------------------------
    this._litMat = new THREE.ShaderMaterial({
      name: 'SuperContactReflectAtmosShader',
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
        uMieStrength: { value: 0.16 },
        uAoStrength: { value: 0.54 },
        uContactShadowStrength: { value: 0.42 },
        uSsrStrength: { value: 0.66 },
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

          // Crisp geometric view-space normal outside any loop -> zero X3595 warnings!
          vec3 dPdx = dFdx(viewPos);
          vec3 dPdy = dFdy(viewPos);
          vec3 rawCross = cross(dPdx, dPdy);
          float crossLen = length(rawCross);
          vec3 viewNormal = crossLen > 1e-6 ? (rawCross / crossLen) : vec3(0.0, 1.0, 0.0);
          // Ensure normal faces the camera hemisphere
          viewNormal *= (dot(viewNormal, viewDir) < 0.0 ? -1.0 : 1.0);

          float dither = ign(gl_FragCoord.xy);

          // ---------------------------------------------------------------
          // 1. Tight Screen-Space Contact AO (8 constant Vogel-disk samples)
          // ---------------------------------------------------------------
          float aoFade = (1.0 - isSky) * smoothstep(95.0, 22.0, viewDist) * uAoStrength;
          float angle0 = dither * 6.2831853;
          float screenRadius = clamp(1.35 / max(viewDist, 2.0), 0.003, 0.028);
          float aspect = uResolution.x / max(uResolution.y, 1.0);
          vec2 radVec = vec2(screenRadius / aspect, screenRadius);

          float occ = 0.0;
          for (int i = 0; i < 8; i++) {
            float fi = float(i);
            float r = sqrt((fi + 0.5) / 8.0);
            float ang = angle0 + fi * 2.39996323;
            vec2 off = vec2(cos(ang), sin(ang)) * (r * radVec);
            vec2 suv = clamp(vUv + off, vec2(0.001), vec2(0.999));
            float sd = texture2D(tDepth, suv).r;
            vec3 sp = reconstructViewPos(suv, min(sd, 0.9997));
            vec3 diff = sp - viewPos;
            float dist = sqrt(max(dot(diff, diff), 1e-6));
            float ndotl = max(0.0, dot(viewNormal, diff / dist) - 0.12);
            float rangeCheck = smoothstep(2.6, 0.15, dist) * (1.0 - step(0.99975, sd));
            occ += ndotl * rangeCheck;
          }
          float aoFactor = 1.0 - clamp((occ / 8.0) * 1.85, 0.0, 0.70) * aoFade;

          // ---------------------------------------------------------------
          // 2. Micro Screen-Space Contact Shadows toward Sun (4 constant steps)
          // ---------------------------------------------------------------
          float csFade = (1.0 - isSky) * smoothstep(65.0, 12.0, viewDist) * uContactShadowStrength;
          vec3 sunV = normalize(uSunViewDir);
          float sunFacing = smoothstep(0.02, 0.25, dot(viewNormal, sunV));
          float contactHit = 0.0;
          for (int s = 1; s <= 4; s++) {
            float stepDist = float(s) * 0.34;
            vec3 rayVp = viewPos + sunV * stepDist;
            vec4 clip = uProjection * vec4(rayVp, 1.0);
            vec2 ruv = (clip.xy / max(abs(clip.w), 1e-5)) * 0.5 + 0.5;
            float inBounds = step(0.001, ruv.x) * step(ruv.x, 0.999) * step(0.001, ruv.y) * step(ruv.y, 0.999);
            vec2 cuv = clamp(ruv, vec2(0.001), vec2(0.999));
            float rd = texture2D(tDepth, cuv).r;
            vec3 sampleVp = reconstructViewPos(cuv, min(rd, 0.9997));
            float deltaZ = sampleVp.z - rayVp.z;
            float hit = step(0.055, deltaZ) * step(deltaZ, 1.15) * inBounds * (1.0 - step(0.99975, rd));
            contactHit = max(contactHit, hit);
          }
          float contactFactor = 1.0 - contactHit * csFade * sunFacing;

          float shade = clamp(aoFactor * contactFactor, 0.30, 1.0);
          vec3 litCol = base.rgb * mix(vec3(0.36, 0.48, 0.68), vec3(1.0), shade);

          // ---------------------------------------------------------------
          // 3. Physically Accurate Screen-Space Reflections (8 constant steps)
          //    Schlick Fresnel grazing reflection + energy-conserving linear HDR blend
          // ---------------------------------------------------------------
          float ndotv = clamp(dot(viewNormal, viewDir), 0.0, 1.0);
          // Dielectric ice/packed snow F0 (~0.04) boosted on glossy cyan ice ramps & bright metallic highlights
          // Guard dark shadows/foliage/tree trunks with lumaFloor so SSR NEVER washes out black levels!
          float maxC = max(base.r, max(base.g, base.b));
          float minC = min(base.r, min(base.g, base.b));
          float chroma = (maxC - minC) / max(maxC, 0.001);
          float lumaFloor = smoothstep(0.10, 0.32, maxC);
          // Cool glossy ice / surf walls (blue/cyan sheen) and sunlit grazing snow reflect cleanly; matte dark trunks/pines stay crisp!
          float iceCue = smoothstep(0.10, 0.48, (base.b - base.r) / max(maxC, 0.1)) * smoothstep(0.08, 0.42, chroma);
          float snowSheen = smoothstep(0.45, 0.95, maxC) * (1.0 - smoothstep(0.18, 0.45, chroma)) * 0.24;
          float glossMask = clamp((0.05 + iceCue * 0.78 + snowSheen) * lumaFloor, 0.0, 0.92);
          float fresnel = 0.03 + (1.0 - 0.03) * pow(1.0 - ndotv, 4.4);

          vec3 reflDir = normalize(reflect(-viewDir, viewNormal));
          // Avoid reflecting rays pointing back toward the camera lens
          float forwardRay = smoothstep(-0.15, 0.25, -reflDir.z);
          float ssrDistFade = (1.0 - isSky) * smoothstep(130.0, 16.0, viewDist) * forwardRay;

          vec3 ssrAccum = vec3(0.0);
          float ssrWeight = 0.0;
          float stepBase = 1.45 + viewDist * 0.045;
          for (int k = 1; k <= 8; k++) {
            float fk = float(k) - 0.35 + dither * 0.55;
            float marchDist = fk * fk * 0.42 * stepBase;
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
            float thickness = 0.45 + marchDist * 0.16;
            float isHit = step(0.03, dz) * step(dz, thickness) * (1.0 - step(0.99975, rd));
            float w = isHit * edgeMask * (1.0 - ssrWeight);
            vec3 reflSample = texture2D(tDiffuse, clampedUv).rgb;
            // Clamp fireflies slightly so SSR never causes specular aliasing spikes
            reflSample = min(reflSample, vec3(3.2));
            ssrAccum += reflSample * w;
            ssrWeight = clamp(ssrWeight + w, 0.0, 1.0);
          }

          // Energy-conserving Fresnel reflection blend (subtle grazing reflections on snow, crisp on ice & steel)
          float reflFactor = clamp(fresnel * glossMask * uSsrStrength * ssrDistFade * ssrWeight, 0.0, 0.46);
          litCol = mix(litCol, ssrAccum, reflFactor);

          // ---------------------------------------------------------------
          // 4. Depth-Based Linear HDR Atmospheric Perspective (distant depth only -> crisp foreground blacks!)
          // ---------------------------------------------------------------
          vec4 worldPos = uCameraWorld * vec4(viewPos, 1.0);
          vec3 toFrag = worldPos.xyz - uCameraPos;
          float dist = length(toFrag);
          vec3 rayDir = toFrag / max(dist, 0.0001);

          float relH = worldPos.y - (uRefHeight - 16.0);
          float heightFactor = exp(-uHeightFalloff * max(0.0, relH));
          float valleyBoost = mix(0.62, 1.16, clamp(heightFactor, 0.0, 1.0));

          // Start aerial haze past 58m so foreground/midground trees, rocks, rails & rider keep rich dark contrast
          float effDist = max(0.0, dist - 58.0);
          float opticalDepth = effDist * uDensity * valleyBoost;
          float fogAmount = 1.0 - exp(-opticalDepth * (1.0 + opticalDepth * 0.10));
          fogAmount = clamp(fogAmount, 0.0, 0.52);

          float elevT = clamp(rayDir.y * 1.6 + 0.15, 0.0, 1.0);
          vec3 scatterCol = mix(uHorizonColor, uZenithColor, elevT * 0.55);
          float cosTheta = max(0.0, dot(rayDir, normalize(uSunDir)));
          float miePhase = pow(cosTheta, 7.0) * 0.48 + pow(cosTheta, 32.0) * 0.90;
          vec3 inScatter = scatterCol + uSunColor * (miePhase * uMieStrength);

          vec3 geoOut = mix(litCol, inScatter, fogAmount);
          vec3 finalCol = mix(geoOut, base.rgb, isSky);
          gl_FragColor = vec4(finalCol, base.a);
        }
      `,
    });

    // -----------------------------------------------------------------------
    // Material 3: Temporal Anti-Aliasing (TAA) with 3x3 Closest-Depth Velocity
    //             Dilation & Tone-Weighted YCoCg Variance History Clamping
    // -----------------------------------------------------------------------
    this._taaMat = new THREE.ShaderMaterial({
      name: 'SuperTAAShader',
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
          // Sample un-jittered center coordinate for crisp sub-pixel stability
          vec2 centerUv = clamp(vUv - uJitterUv, vec2(0.0005), vec2(0.9995));
          vec3 currCenter = max(texture2D(tCurrent, centerUv).rgb, vec3(0.0));

          // 3x3 neighborhood stats in tone-weighted YCoCg space + closest-depth velocity dilation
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
          // Tight variance box (gamma = 1.15) clamped to exact 3x3 min/max kills ghosting on moving riders/trees!
          vec3 boxMin = max(minC, mean - sigma * 1.15);
          vec3 boxMax = min(maxC, mean + sigma * 1.15);

          vec2 prevUv = vUv - bestVel;
          float offScreen = 1.0 - step(0.001, prevUv.x) * step(prevUv.x, 0.999) * step(0.001, prevUv.y) * step(prevUv.y, 0.999);

          vec3 histRgb = max(texture2D(tHistory, clamp(prevUv, vec2(0.0005), vec2(0.9995))).rgb, vec3(0.0));
          vec3 histYcc = clamp(rgbToYCoCg(tonemapWeight(histRgb)), boxMin, boxMax);
          vec3 currYcc = rgbToYCoCg(tonemapWeight(currCenter));

          // Adaptive temporal blend: smooth 0.11 when steady, rises up to 0.36 during fast camera sweeps
          float speed = length(bestVel);
          float alpha = clamp(mix(0.11, 0.36, smoothstep(0.0015, 0.028, speed)), 0.11, 0.38);
          alpha = max(alpha, max(uReset, offScreen));

          vec3 resolvedYcc = mix(histYcc, currYcc, alpha);
          vec3 resolvedRgb = max(invTonemapWeight(yCoCgToRgb(resolvedYcc)), vec3(0.0));

          gl_FragColor = vec4(resolvedRgb, 1.0);
        }
      `,
    });

    // -----------------------------------------------------------------------
    // Material 4: Subtle Velocity-Based Motion Blur (reads shared `_velocityRT`)
    // Tasteful peripheral speed blur with rider clarity protection!
    // -----------------------------------------------------------------------
    this._mbMat = new THREE.ShaderMaterial({
      name: 'SuperMotionBlurShader',
      depthTest: false,
      depthWrite: false,
      uniforms: {
        tDiffuse: { value: targets.taaHistory[0].texture },
        tVelocity: { value: targets.velocityRT.texture },
        uBlurScale: { value: 0.28 },
        uMaxBlur: { value: 0.0135 },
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

          // Keep immediate center-screen rider & landing zone razor-sharp!
          vec2 toCenter = (vUv - vec2(0.5, 0.44)) * vec2(1.45, 1.15);
          float centerMask = smoothstep(0.14, 0.38, length(toCenter));
          float nearRiderShield = mix(centerMask, 1.0, smoothstep(11.0, 22.0, dist));

          // Tasteful low-speed deadzone so slow gliding / menus have zero blur
          float rawSpeed = length(vel);
          float deadzone = smoothstep(0.0018, 0.0075, rawSpeed);
          float clampedSpeed = min(rawSpeed, uMaxBlur) * deadzone * nearRiderShield * (1.0 - isSky);
          vec2 blurVec = (rawSpeed > 1e-5) ? (vel / rawSpeed) * clampedSpeed : vec2(0.0);

          float jitter = ign(gl_FragCoord.xy) - 0.5;
          vec3 centerCol = texture2D(tDiffuse, vUv).rgb;
          vec3 acc = centerCol * 1.4;
          float wSum = 1.4;

          // 6 symmetric directional samples (constant loop, zero early return -> zero X3595 warnings!)
          for (int i = -3; i <= 3; i++) {
            if (i == 0) continue;
            float fi = (float(i) + jitter * 0.7) / 3.5;
            vec2 suv = clamp(vUv + blurVec * fi, vec2(0.001), vec2(0.999));
            vec4 sv = texture2D(tVelocity, suv);
            // Depth-aware weight prevents foreground objects from bleeding across background silhouette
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

  updateParams({ camera, sunDir, horizonColor, zenithColor, sunColor, refHeight, fogDensity, isMobile }) {
    this.camera = camera;
    this.camera.updateMatrixWorld();

    // Detect large camera jump (respawn / teleport / intro cut) and reset TAA history cleanly
    if (this._hasPrevViewProj && camera.position.distanceTo(this._prevCamPos) > 12.0) {
      this._resetHistory = true;
    }

    const { sceneRT } = this.targets;
    this._litMat.uniforms.uProjection.value.copy(camera.projectionMatrix);
    this._litMat.uniforms.uInvProjection.value.copy(camera.projectionMatrixInverse);
    this._litMat.uniforms.uCameraWorld.value.copy(camera.matrixWorld);
    this._litMat.uniforms.uCameraPos.value.copy(camera.position);
    this._litMat.uniforms.uResolution.value.set(sceneRT.width, sceneRT.height);

    this._velMat.uniforms.uInvProjection.value.copy(camera.projectionMatrixInverse);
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
    this._litMat.uniforms.uDensity.value = Math.max(0.0005, Math.min(0.0017, (fogDensity || 0.0024) * 0.42));
    this._litMat.uniforms.uAoStrength.value = isMobile ? 0.38 : 0.54;
    this._litMat.uniforms.uContactShadowStrength.value = isMobile ? 0.28 : 0.42;
    this._litMat.uniforms.uSsrStrength.value = isMobile ? 0.46 : 0.66;
    this._mbMat.uniforms.uBlurScale.value = isMobile ? 0.18 : 0.28;
  }

  render(renderer, _writeBuffer, readBuffer) {
    const { sceneRT, velocityRT, litRT, taaHistory } = this.targets;
    const cam = this.camera;

    // Save clean unjittered projection matrices & compute unjittered viewProj
    this._savedProj.copy(cam.projectionMatrix);
    this._savedInvProj.copy(cam.projectionMatrixInverse);
    this._currViewProj.multiplyMatrices(this._savedProj, cam.matrixWorldInverse);

    if (!this._hasPrevViewProj || this._resetHistory) {
      this._prevViewProj.copy(this._currViewProj);
    }

    // Apply sub-pixel Halton (2, 3) projection jitter ONLY for the scene render pass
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

    // Step A: Render Linear HDR Scene + DepthTexture into isolated `sceneRT`
    const oldAutoClear = renderer.autoClear;
    renderer.autoClear = false;
    renderer.setRenderTarget(sceneRT);
    renderer.clear(true, true, true);
    renderer.render(this.scene, cam);
    renderer.autoClear = oldAutoClear;

    // Restore clean unjittered camera projection immediately!
    cam.projectionMatrix.copy(this._savedProj);
    cam.projectionMatrixInverse.copy(this._savedInvProj);

    const resetFlag = this._resetHistory ? 1.0 : 0.0;

    // Step B: Shared Velocity Buffer (`sceneRT.depth` -> `velocityRT`)
    // Uses exact jittered inverse projection + unjittered curr/prev ViewProj -> 100% jitter-free velocity!
    this._velMat.uniforms.tDepth.value = sceneRT.depthTexture;
    this._velMat.uniforms.uInvProjection.value.copy(this._jitteredInvProj);
    this._velMat.uniforms.uCurrViewProj.value.copy(this._currViewProj);
    this._velMat.uniforms.uPrevViewProj.value.copy(this._prevViewProj);
    this._velMat.uniforms.uReset.value = resetFlag;
    renderer.setRenderTarget(velocityRT);
    this._velQuad.render(renderer);

    // Step C: Contact Shadows + Physically Accurate SSR + Linear HDR Atmosphere (`sceneRT` -> `litRT`)
    // Uses exact jittered projection matrices matching `sceneRT.depthTexture` for sub-pixel-accurate SSR/AO!
    this._litMat.uniforms.tDiffuse.value = sceneRT.texture;
    this._litMat.uniforms.tDepth.value = sceneRT.depthTexture;
    this._litMat.uniforms.uProjection.value.copy(this._jitteredProj);
    this._litMat.uniforms.uInvProjection.value.copy(this._jitteredInvProj);
    renderer.setRenderTarget(litRT);
    this._litQuad.render(renderer);

    // Step D: TAA Resolve (`litRT` + `velocityRT` + `taaHistory[read]` -> `taaHistory[write]`)
    const writeIdx = this._taaWriteIdx;
    const readIdx = 1 - writeIdx;
    this._taaMat.uniforms.tCurrent.value = litRT.texture;
    this._taaMat.uniforms.tHistory.value = taaHistory[readIdx].texture;
    this._taaMat.uniforms.tVelocity.value = velocityRT.texture;
    this._taaMat.uniforms.uJitterUv.value.set(jitterUvX, jitterUvY);
    this._taaMat.uniforms.uReset.value = resetFlag;
    renderer.setRenderTarget(taaHistory[writeIdx]);
    this._taaQuad.render(renderer);

    // Step E: Subtle Velocity-Based Motion Blur (`taaHistory[write]` + `velocityRT` -> composer `readBuffer`)
    this._mbMat.uniforms.tDiffuse.value = taaHistory[writeIdx].texture;
    this._mbMat.uniforms.tVelocity.value = velocityRT.texture;
    this._mbMat.uniforms.uReset.value = resetFlag;
    renderer.setRenderTarget(this.renderToScreen ? null : readBuffer);
    this._mbQuad.render(renderer);

    // Advance temporal history state for next frame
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
// SuperOutputPass:
//   Strictly LAST in the Linear HDR chain (after HDR lighting, SSR, TAA,
//   Motion Blur, HDR Bloom, and God Rays!):
//   1. Ringing-free tone-weighted Contrast-Adaptive Micro-Sharpening (CAS)
//   2. Official Three.js AgX Cinematic Tone Mapping
//   3. Linear -> sRGB Transfer
//   4. Subtle alpine color split + ultra-gentle edge vignette + 1-LSB IGN dither
// ---------------------------------------------------------------------------

class SuperOutputPass extends Pass {
  constructor() {
    super();
    this.needsSwap = false;

    this.uniforms = {
      tDiffuse: { value: null },
      toneMappingExposure: { value: 1.38 },
      uTexelSize: { value: new THREE.Vector2(1 / 1280, 1 / 720) },
      uSharpen: { value: 0.24 },
      uVignette: { value: 0.075 },
      uContrastPow: { value: 1.20 },
      uSaturation: { value: 1.22 },
    };

    this.material = new THREE.RawShaderMaterial({
      name: 'SuperOutputShader',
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

          // 1. Lightweight ringing-free Contrast-Adaptive Micro-Sharpening (counters TAA softness cleanly!)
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
          // Adaptively soften sharpening on already-high-contrast edges to prevent halos
          float localContrast = length(max5 - min5);
          float adapt = uSharpen * (1.0 - smoothstep(0.28, 0.72, localContrast));
          vec3 sharpC = clamp(cc + (cc - avg4) * adapt, min5, max5);
          float sharpL = clamp(dot(sharpC, vec3(0.2126, 0.7152, 0.0722)), 0.0, 0.985);
          vec3 hdrCol = max(sharpC / max(1.0 - sharpL, 0.015), vec3(0.0));

          // 2. Cinematic AgX Tone Mapping (strictly AFTER Linear HDR lighting, SSR, TAA, Motion Blur & Bloom!)
          vec3 mapped = AgXToneMapping(hdrCol);

          // 3. AgX "Punchy" Filmic Look: rich blacks, crisp micro-contrast & vibrant true-hue saturation
          //    Applied in linear space strictly BEFORE sRGB transfer (zero double gamma!).
          mapped = pow(max(mapped, vec3(0.0)), vec3(uContrastPow));
          // Gentle toe anchor for rich deep pine/rock shadows without crushing dark details
          mapped = max(mapped - vec3(0.006), vec3(0.0)) * 1.028;

          // Vibrance-aware saturation: lifts muted midtones cleanly while protecting already-vivid neon hues
          float luma = dot(mapped, vec3(0.2126, 0.7152, 0.0722));
          float maxCh = max(mapped.r, max(mapped.g, mapped.b));
          float minCh = min(mapped.r, min(mapped.g, mapped.b));
          float curSat = (maxCh - minCh) / max(maxCh, 0.001);
          float dynSat = mix(uSaturation, 1.08, smoothstep(0.65, 0.98, curSat));
          mapped = mix(vec3(luma), mapped, dynSat);

          // Subtle alpine split tone (crisp cool shadows, clean warm sunlit highlights)
          float shadowMask = smoothstep(0.38, 0.03, luma);
          float hiMask = smoothstep(0.58, 0.96, luma);
          mapped *= mix(vec3(1.0), vec3(0.955, 0.99, 1.045), shadowMask * 0.42);
          mapped *= mix(vec3(1.0), vec3(1.025, 1.008, 0.98), hiMask * 0.36);

          // 4. Single exact Linear -> sRGB OETF transfer
          vec4 outCol = sRGBTransferOETF(vec4(clamp(mapped, 0.0, 1.0), base.a));

          // 5. Ultra-subtle edge optical vignette (keeps center completely clear) + 1-LSB anti-banding dither
          vec2 centered = vUv - 0.5;
          float vig = 1.0 - dot(centered, centered) * (uVignette * 2.2);
          outCol.rgb *= clamp(vig, 0.88, 1.0);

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
// UV & Material Classification Helpers for Consistent Scene-Wide PBR
// ---------------------------------------------------------------------------

const _tmpHsl = { h: 0, s: 0, l: 0 };

/**
 * Generates clean box-projected UVs on custom BufferGeometries lacking a `uv` attribute,
 * guaranteeing zero WebGL attribute warnings when applying tangent-space normal maps.
 */
function ensureGeometryUVs(geo) {
  if (!geo || geo.attributes?.uv || geo.userData?._superUvChecked) return;
  geo.userData = geo.userData || {};
  geo.userData._superUvChecked = true;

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

// Calibrated physical roughness, metalness & HDRI reflection response per surface class
// Tuned so sunlit snow sparkles, ice/steel gleam, and foliage/rock/jackets stay rich rather than chalky matte!
const PBR_PRESETS = {
  snow: { normalScale: 0.72, roughness: 0.68, metalness: 0.04, envMapIntensity: 1.04 },
  rock: { normalScale: 0.96, roughness: 0.78, metalness: 0.05, envMapIntensity: 0.78 },
  wood: { normalScale: 0.92, roughness: 0.80, metalness: 0.0, envMapIntensity: 0.65 },
  metal: { normalScale: 0.52, roughness: 0.48, metalness: 0.88, envMapIntensity: 1.72 },
  foliage: { normalScale: 0.84, roughness: 0.72, metalness: 0.0, envMapIntensity: 0.70 },
  fabric: { normalScale: 0.44, roughness: 0.62, metalness: 0.04, envMapIntensity: 0.98 },
  ice: { normalScale: 0.46, roughness: 0.42, metalness: 0.16, envMapIntensity: 1.65 },
};

function classifyMaterial(mat, mesh) {
  if (mat.userData?.superPbrKind && PBR_PRESETS[mat.userData.superPbrKind]) {
    return mat.userData.superPbrKind;
  }

  if (mat.vertexColors) {
    return mat.flatShading && (mat.roughness ?? 0.8) >= 0.76 ? 'rock' : 'snow';
  }

  const col = mat.color;
  if (col) col.getHSL(_tmpHsl);
  const { h, s, l } = _tmpHsl;
  const rgh = mat.roughness ?? 0.5;
  const met = mat.metalness ?? 0.0;

  if (met >= 0.42) return 'metal';
  if (rgh <= 0.34 && ((h >= 0.45 && h <= 0.66) || mat.transparent)) return 'ice';
  if (l >= 0.78 && s <= 0.28) return 'snow';
  if (h >= 0.18 && h <= 0.48 && s >= 0.18 && l >= 0.08 && l <= 0.62) return 'foliage';
  if (h >= 0.03 && h <= 0.14 && s >= 0.15 && l >= 0.10 && l <= 0.52 && rgh >= 0.68) return 'wood';
  if (s >= 0.42 && rgh < 0.80) return 'fabric';
  if (rgh >= 0.72) return 'rock';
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
// SuperPipeline: Complete Linear HDR / HDRI / PBR / Contact Shadows / SSR /
//                TAA / Velocity Motion Blur / AgX Final Grade Engine
// Zero GPU resources allocated until activate() is called!
// ---------------------------------------------------------------------------

export class SuperPipeline {
  constructor(renderer, scene, camera, sunLight) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    this.sunLight = sunLight;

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

    this._pbrLib = null;
    this._hdriCache = new Map();
    this._activeHdriKey = null;

    // Exact pre-Super restoration records
    this._savedMats = new Map();
    this._savedPointMats = new Map();
    this._savedState = null;

    // Throttled scene material sync
    this._lastSyncTime = -1;
    this._lastChildCount = -1;

    // Grounded dynamic rider contact shadow decal (Super mode only)
    this._riderShadowMesh = null;
    this._riderShadowTex = null;
    this._riderShadowMat = null;
  }

  _lazyInit(isMobile = false) {
    if (this._initialized) return;
    this._initialized = true;

    // 1. Lazily bake 7-archetype seamless Normal + Roughness PBR maps
    this._pbrLib = createSuperPbrLibrary();

    // 2. Lazily allocate isolated Linear HDR render targets (strictly zero shared depth -> zero feedback loops!)
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75);
    const rw = Math.max(1, Math.round(w * dpr));
    const rh = Math.max(1, Math.round(h * dpr));
    this._isMobile = Boolean(isMobile);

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
    this._sceneRT.texture.name = 'SuperHDR.scene';

    this._velocityRT = makeLinearRT(rw, rh, 'SuperHDR.velocity');
    this._litRT = makeLinearRT(rw, rh, 'SuperHDR.lit');
    this._taaHistory = [
      makeLinearRT(rw, rh, 'SuperHDR.taaA'),
      makeLinearRT(rw, rh, 'SuperHDR.taaB'),
    ];

    const composerRT = makeLinearRT(rw, rh, 'SuperHDR.composer');
    this.composer = new EffectComposer(this.renderer, composerRT);
    this.composer.setPixelRatio(dpr);
    this.composer.setSize(w, h);

    // Pass 1: Jittered Scene -> Velocity -> Contact Shadows/SSR/Atmosphere -> TAA -> Subtle Motion Blur
    this.corePass = new SuperDeferredCorePass(this.scene, this.camera, {
      sceneRT: this._sceneRT,
      velocityRT: this._velocityRT,
      litRT: this._litRT,
      taaHistory: this._taaHistory,
    });
    this.composer.addPass(this.corePass);

    // Pass 2: Subtle Physical Linear HDR Bloom (threshold > 1.18 so sunlit snow stays crisp & high-contrast!)
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 0.16, 0.38, 1.18);
    this.composer.addPass(this.bloomPass);

    // Pass 3: Subtle Crepuscular Sun Shafts in Linear HDR space (before tone mapping)
    this.godRaysPass = createGodRaysPass();
    this.godRaysPass.enabled = !isMobile;
    this.composer.addPass(this.godRaysPass);

    // Pass 4: CAS Micro-Sharpening -> AgX Cinematic Tone Mapping -> sRGB -> Subtle Vignette & Dither
    this.outputPass = new SuperOutputPass();
    this.composer.addPass(this.outputPass);
    this.outputPass.setSize(rw, rh);

    // 3. Soft dynamic grounded contact shadow decal under the rider
    this._riderShadowTex = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(2.8, 3.6);
    shadowGeo.rotateX(-Math.PI / 2);
    this._riderShadowMat = new THREE.MeshBasicMaterial({
      map: this._riderShadowTex,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    this._riderShadowMesh = new THREE.Mesh(shadowGeo, this._riderShadowMat);
    this._riderShadowMesh.userData.isContactShadow = true;
    this._riderShadowMesh.renderOrder = 1;
    this._riderShadowMesh.visible = false;
    this.scene.add(this._riderShadowMesh);
  }

  resetTemporalHistory() {
    if (this.corePass) {
      this.corePass.resetTemporalHistory();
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
      };
    }

    this.active = true;
    // Always reset TAA & velocity history on mode switch so zero stale frames or flicker occur!
    this.resetTemporalHistory();

    // Linear HDR + Cinematic AgX Punchy Tone Mapping (applied in SuperOutputPass strictly AFTER bloom!)
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.AgXToneMapping;
    this.renderer.toneMappingExposure = 1.38;

    if (this.sunLight && this.sunLight.shadow) {
      const targetSize = isMobile ? 1024 : 2048;
      if (this.sunLight.shadow.mapSize.width !== targetSize) {
        this.sunLight.shadow.mapSize.set(targetSize, targetSize);
        if (this.sunLight.shadow.map) {
          this.sunLight.shadow.map.dispose();
          this.sunLight.shadow.map = null;
        }
      }
      this.sunLight.shadow.bias = -0.00022;
      this.sunLight.shadow.normalBias = 0.032;
      const d = 52;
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

    // Reset temporal history immediately so re-entering Super later starts completely fresh
    this.resetTemporalHistory();
    this.restoreSceneMaterials();

    if (this._riderShadowMesh) {
      this._riderShadowMesh.visible = false;
    }

    if (this._savedState) {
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
      this.scene.environmentIntensity = 0.88;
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
      envRT = generateSuperHDRI(this.renderer, palette);
      this._hdriCache.set(key, envRT);
    }

    this._activeHdriKey = key;
    this.scene.environment = envRT.texture;
    this.scene.environmentIntensity = 0.88;
  }

  /**
   * Consistently upgrades every MeshStandardMaterial / MeshPhysicalMaterial in the scene
   * with tangent-space normal maps, physical roughness maps, and calibrated reflection response.
   */
  syncSceneMaterials(force = false, nowSec = 0) {
    if (!this.active || !this._pbrLib) return;
    const childCount = this.scene.children.length;
    if (!force && childCount === this._lastChildCount && nowSec - this._lastSyncTime < 0.35) {
      return;
    }
    this._lastSyncTime = nowSec;
    this._lastChildCount = childCount;

    this.scene.traverse((obj) => {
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

        const kind = classifyMaterial(mat, obj);
        const maps = this._pbrLib[kind];
        const preset = PBR_PRESETS[kind];
        if (!maps || !preset) continue;

        let changed = false;
        if (hasUv) {
          if (mat.normalMap !== maps.normalMap) {
            mat.normalMap = maps.normalMap;
            changed = true;
          }
          if (mat.normalScale) {
            mat.normalScale.set(preset.normalScale, preset.normalScale);
          }
          if (mat.bumpMap !== null) {
            mat.bumpMap = null;
            mat.bumpScale = 0;
            changed = true;
          }
          if (mat.roughnessMap !== maps.roughnessMap) {
            mat.roughnessMap = maps.roughnessMap;
            changed = true;
          }
        }

        const orig = this._savedMats.get(mat);
        const targetRough = hasUv ? preset.roughness : orig.roughness;
        const targetMetal = Math.max(orig.metalness ?? 0, preset.metalness);
        mat.roughness = targetRough;
        mat.metalness = targetMetal;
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
    this._riderShadowMat.opacity = 0.56 * contactT;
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

  render({ nowSec, sunDir, horizonColor, zenithColor, sunColor, refHeight, fogDensity, godRayIntensity }) {
    if (!this.active || !this.composer) return false;

    this.syncSceneMaterials(false, nowSec);

    if (this.corePass) {
      this.corePass.updateParams({
        camera: this.camera,
        sunDir,
        horizonColor,
        zenithColor,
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
        (godRayIntensity || 0.24) * 0.40,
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
    if (this._pbrLib) {
      for (const pair of Object.values(this._pbrLib)) {
        pair.normalMap.dispose();
        pair.roughnessMap.dispose();
      }
      this._pbrLib = null;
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
