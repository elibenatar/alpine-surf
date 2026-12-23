import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import {
  createGodRaysPass,
  updateGodRaysUniforms,
} from './VolumetricLighting.js';
import { createContactShadowTexture } from './ProceduralTextures.js';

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
      const r = 0.17 + (1 - longStreak) * 0.16 + wear * 0.11;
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

  // 7. Glacial Ice / Surf Ramps: carved ski-edge striations + frozen crystal facets
  const ice = bakeNormalAndRoughness(
    S,
    (u, v) => {
      const striations = periodicNoise(u, v, 3, 48, 1423);
      const facet = periodicFbm(u, v, 8, 8, 4, 1543);
      const frost = periodicNoise(u, v, 32, 32, 1609);
      const h = striations * 0.42 + facet * 0.42 + frost * 0.16;
      const r = 0.10 + (1 - facet) * 0.16 + frost * 0.12;
      return { h, r };
    },
    1.7,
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
  // Bright alpine snow ground bounce (physically reflects sky + sun upward)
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
  const hdrSunPeak = isNight ? 5.5 : 14.5;
  const hdrCoronaPeak = isNight ? 1.4 : 3.2;

  for (let y = 0; y < H; y++) {
    // v=0 is bottom (-PI/2), v=1 is top (+PI/2) for DataTexture equirectangular
    const v = (y + 0.5) / H;
    const phi = (v - 0.5) * Math.PI; // -PI/2 .. +PI/2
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

        // Distant snow-capped alpine mountain ring near horizon (visible in chrome/goggle reflections)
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
        // Bright sunlit snow bounce in lower hemisphere
        const bounceBoost = isNight ? 0.55 : 1.08;
        r = lerp(_cHor.r * 0.92, _cGnd.r * bounceBoost, smG);
        g = lerp(_cHor.g * 0.92, _cGnd.g * bounceBoost, smG);
        b = lerp(_cHor.b * 0.96, _cGnd.b * bounceBoost, smG);
      }

      // Linear HDR Sun Disc + Circumsolar Mie Corona + Broad Sky Scatter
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

      // Subtle horizon Rayleigh scatter lift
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

  return envRT; // caller keeps RT to dispose cleanly when done
}

function smoothstepVal(edge0, edge1, x) {
  const t = clamp01((x - edge0) / Math.max(1e-6, edge1 - edge0));
  return t * t * (3 - 2 * t);
}

// ---------------------------------------------------------------------------
// Dedicated Linear HDR Scene + Contact Shadows + Atmospheric Depth Pass
// Renders (scene, camera) into an isolated HalfFloat + DepthTexture FBO
// (`sceneRT`) that is NEVER used as a composer writeBuffer, making WebGL
// framebuffer feedback loops mathematically impossible!
// Uses strictly constant-iteration branchless loops -> zero ANGLE/D3D11 X3595 warnings!
// ---------------------------------------------------------------------------

class SuperSceneAtmospherePass extends Pass {
  constructor(scene, camera, sceneRT) {
    super();
    this.scene = scene;
    this.camera = camera;
    this.sceneRT = sceneRT;
    this.needsSwap = false;

    this._sunViewDir = new THREE.Vector3();
    this._normalMat3 = new THREE.Matrix3();

    this.uniforms = {
      tDiffuse: { value: sceneRT.texture },
      tDepth: { value: sceneRT.depthTexture },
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
      uDensity: { value: 0.0021 },
      uHeightFalloff: { value: 0.024 },
      uMieStrength: { value: 0.34 },
      uAoStrength: { value: 0.52 },
      uContactShadowStrength: { value: 0.36 },
    };

    this.material = new THREE.ShaderMaterial({
      name: 'SuperSceneAtmosphereShader',
      uniforms: this.uniforms,
      depthTest: false,
      depthWrite: false,
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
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

          // Reconstruct view-space & world-space position (safe even for sky via branchless mix at end)
          float safeDepth = min(depth, 0.9997);
          vec3 viewPos = reconstructViewPos(vUv, safeDepth);
          float viewDist = length(viewPos);

          // Crisp geometric view normal via screen-space derivatives (outside any loop -> zero X3595 warnings!)
          vec3 dPdx = dFdx(viewPos);
          vec3 dPdy = dFdy(viewPos);
          vec3 rawCross = cross(dPdx, dPdy);
          float crossLen = length(rawCross);
          vec3 viewNormal = crossLen > 1e-6 ? (rawCross / crossLen) : vec3(0.0, 1.0, 0.0);

          // ---------------------------------------------------------------
          // 1. Tight Screen-Space Contact AO (8 constant Vogel-disk samples)
          // ---------------------------------------------------------------
          float aoFade = (1.0 - isSky) * smoothstep(95.0, 22.0, viewDist) * uAoStrength;
          float angle0 = ign(gl_FragCoord.xy) * 6.2831853;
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
            float dist2 = dot(diff, diff);
            float dist = sqrt(max(dist2, 1e-6));
            float ndotl = max(0.0, dot(viewNormal, diff / dist) - 0.12);
            float rangeCheck = smoothstep(2.6, 0.15, dist) * (1.0 - step(0.99975, sd));
            occ += ndotl * rangeCheck;
          }
          float aoFactor = 1.0 - clamp((occ / 8.0) * 1.85, 0.0, 0.72) * aoFade;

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
            float rd = texture2D(tDepth, clamp(ruv, vec2(0.001), vec2(0.999))).r;
            vec3 sampleVp = reconstructViewPos(clamp(ruv, vec2(0.001), vec2(0.999)), min(rd, 0.9997));
            // In view space, closer to camera means LARGER z (less negative)
            float deltaZ = sampleVp.z - rayVp.z;
            float hit = step(0.055, deltaZ) * step(deltaZ, 1.15) * inBounds * (1.0 - step(0.99975, rd));
            contactHit = max(contactHit, hit);
          }
          float contactFactor = 1.0 - contactHit * csFade * sunFacing;

          // Apply crisp cool alpine bounce tint to occluded contact crevices
          float shade = clamp(aoFactor * contactFactor, 0.35, 1.0);
          vec3 litCol = base.rgb * mix(vec3(0.68, 0.80, 0.96), vec3(1.0), shade);

          // ---------------------------------------------------------------
          // 3. Depth-Based Linear HDR Atmospheric Perspective & Valley Haze
          // ---------------------------------------------------------------
          vec4 worldPos = uCameraWorld * vec4(viewPos, 1.0);
          vec3 toFrag = worldPos.xyz - uCameraPos;
          float dist = length(toFrag);
          vec3 rayDir = toFrag / max(dist, 0.0001);

          float relH = worldPos.y - (uRefHeight - 16.0);
          float heightFactor = exp(-uHeightFalloff * max(0.0, relH));
          float valleyBoost = mix(0.55, 1.48, clamp(heightFactor, 0.0, 1.0));

          float effDist = max(0.0, dist - 18.0);
          float opticalDepth = effDist * uDensity * valleyBoost;
          float fogAmount = 1.0 - exp(-opticalDepth * (1.0 + opticalDepth * 0.14));
          fogAmount = clamp(fogAmount, 0.0, 0.84);

          float elevT = clamp(rayDir.y * 1.6 + 0.15, 0.0, 1.0);
          vec3 scatterCol = mix(uHorizonColor, uZenithColor, elevT * 0.45);
          float cosTheta = max(0.0, dot(rayDir, normalize(uSunDir)));
          float miePhase = pow(cosTheta, 6.0) * 0.62 + pow(cosTheta, 28.0) * 1.12;
          vec3 inScatter = scatterCol + uSunColor * (miePhase * uMieStrength);

          vec3 geoOut = mix(litCol, inScatter, fogAmount);
          vec3 finalCol = mix(geoOut, base.rgb, isSky);
          gl_FragColor = vec4(finalCol, base.a);
        }
      `,
    });

    this.fsQuad = new FullScreenQuad(this.material);
  }

  updateAtmosphere({ camera, sunDir, horizonColor, zenithColor, sunColor, refHeight, fogDensity, isMobile }) {
    this.camera = camera;
    this.camera.updateMatrixWorld();
    this.uniforms.uProjection.value.copy(camera.projectionMatrix);
    this.uniforms.uInvProjection.value.copy(camera.projectionMatrixInverse);
    this.uniforms.uCameraWorld.value.copy(camera.matrixWorld);
    this.uniforms.uCameraPos.value.copy(camera.position);
    this.uniforms.uResolution.value.set(this.sceneRT.width, this.sceneRT.height);
    if (sunDir) {
      this.uniforms.uSunDir.value.copy(sunDir).normalize();
      this._normalMat3.getNormalMatrix(camera.matrixWorldInverse);
      this._sunViewDir.copy(this.uniforms.uSunDir.value).applyMatrix3(this._normalMat3).normalize();
      this.uniforms.uSunViewDir.value.copy(this._sunViewDir);
    }
    if (horizonColor) this.uniforms.uHorizonColor.value.copy(horizonColor);
    if (zenithColor) this.uniforms.uZenithColor.value.copy(zenithColor);
    if (sunColor) this.uniforms.uSunColor.value.copy(sunColor);
    this.uniforms.uRefHeight.value = Number.isFinite(refHeight) ? refHeight : 0;
    this.uniforms.uDensity.value = Math.max(0.0012, Math.min(0.0042, (fogDensity || 0.0024) * 0.82));
    this.uniforms.uAoStrength.value = isMobile ? 0.36 : 0.52;
    this.uniforms.uContactShadowStrength.value = isMobile ? 0.24 : 0.38;
  }

  render(renderer, _writeBuffer, readBuffer) {
    // Step A: Render Linear HDR 3D scene + Hardware DepthTexture into isolated sceneRT
    const oldAutoClear = renderer.autoClear;
    renderer.autoClear = false;
    renderer.setRenderTarget(this.sceneRT);
    renderer.clear(true, true, true);
    renderer.render(this.scene, this.camera);
    renderer.autoClear = oldAutoClear;

    // Step B: Composite Contact Shadows + Atmospheric Depth into composer's readBuffer (distinct FBO!)
    this.uniforms.tDiffuse.value = this.sceneRT.texture;
    this.uniforms.tDepth.value = this.sceneRT.depthTexture;
    renderer.setRenderTarget(this.renderToScreen ? null : readBuffer);
    this.fsQuad.render(renderer);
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

const PBR_PRESETS = {
  snow: { normalScale: 0.72, roughness: 0.92, metalness: 0.04, envMapIntensity: 1.15 },
  rock: { normalScale: 0.95, roughness: 0.98, metalness: 0.05, envMapIntensity: 0.95 },
  wood: { normalScale: 0.90, roughness: 1.0, metalness: 0.0, envMapIntensity: 0.78 },
  metal: { normalScale: 0.55, roughness: 0.95, metalness: 0.84, envMapIntensity: 1.48 },
  foliage: { normalScale: 0.85, roughness: 0.96, metalness: 0.02, envMapIntensity: 0.88 },
  fabric: { normalScale: 0.45, roughness: 0.92, metalness: 0.04, envMapIntensity: 1.05 },
  ice: { normalScale: 0.50, roughness: 0.88, metalness: 0.18, envMapIntensity: 1.42 },
};

function classifyMaterial(mat, mesh) {
  if (mat.userData?.superPbrKind && PBR_PRESETS[mat.userData.superPbrKind]) {
    return mat.userData.superPbrKind;
  }

  // Terrain / vertex-colored snow & mountain peaks
  if (mat.vertexColors) {
    return mat.flatShading && (mat.roughness ?? 0.8) >= 0.76 ? 'rock' : 'snow';
  }

  const col = mat.color;
  if (col) col.getHSL(_tmpHsl);
  const { h, s, l } = _tmpHsl;
  const rgh = mat.roughness ?? 0.5;
  const met = mat.metalness ?? 0.0;

  // Metallic rails, posts, goggles, rocket housings, stadium steel
  if (met >= 0.42) return 'metal';

  // Glossy icy surf ramps, ice crystals, glacial erratics
  if (rgh <= 0.34 && (h >= 0.45 && h <= 0.66 || mat.transparent)) return 'ice';

  // Bright neutral/cool snow caps, snow mounds, helmets, white signage
  if (l >= 0.78 && s <= 0.28) return 'snow';

  // Evergreen pine / spruce / fir / birch canopy foliage
  if (h >= 0.18 && h <= 0.48 && s >= 0.18 && l >= 0.08 && l <= 0.62) return 'foliage';

  // Warm brown wood / bark / chalets / fallen logs
  if (h >= 0.03 && h <= 0.14 && s >= 0.15 && l >= 0.10 && l <= 0.52 && rgh >= 0.68) return 'wood';

  // Saturated jackets, sponsor banners, awnings, rings, flags
  if (s >= 0.42 && rgh < 0.80) return 'fabric';

  // Matte slate/granite rocks, dark cliffs, boulders
  if (rgh >= 0.72) return 'rock';

  // Default sleek equipment / painted alpine surfaces
  return mesh?.isInstancedMesh ? 'snow' : 'fabric';
}

// ---------------------------------------------------------------------------
// SuperPipeline: Self-Contained Linear HDR / HDRI / PBR / Contact Shadow Engine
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
    this.composer = null;
    this.sceneAtmospherePass = null;
    this.bloomPass = null;
    this.godRaysPass = null;
    this.outputPass = null;

    this._pbrLib = null;
    this._hdriCache = new Map(); // moodKey -> WebGLRenderTarget (PMREM)
    this._activeHdriKey = null;

    // Exact pre-Super restoration records
    this._savedMats = new Map(); // Material -> original fields snapshot
    this._savedPointMats = new Map(); // PointsMaterial -> original color/opacity
    this._savedState = null;

    // Throttled scene material sync
    this._lastSyncTime = -1;
    this._lastChildCount = -1;

    // Grounded dynamic rider contact shadow decal (active in Super mode only)
    this._riderShadowMesh = null;
    this._riderShadowTex = null;
    this._riderShadowMat = null;
  }

  _lazyInit(isMobile = false) {
    if (this._initialized) return;
    this._initialized = true;

    // 1. Lazily bake 7-archetype seamless Normal + Roughness PBR maps
    this._pbrLib = createSuperPbrLibrary();

    // 2. Lazily build isolated Linear HDR Scene RT (HalfFloatType + DepthTexture)
    //    plus separate ping-pong Linear HDR EffectComposer (NO shared depthTexture -> zero feedback loops!)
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

    const composerRT = new THREE.WebGLRenderTarget(rw, rh, {
      type: THREE.HalfFloatType,
      format: THREE.RGBAFormat,
      colorSpace: THREE.LinearSRGBColorSpace,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: false,
      stencilBuffer: false,
    });
    composerRT.texture.name = 'SuperHDR.composer';

    this.composer = new EffectComposer(this.renderer, composerRT);
    this.composer.setPixelRatio(dpr);
    this.composer.setSize(w, h);

    // Pass 1: Linear HDR Scene Render + Tight Screen-Space Contact Shadows/AO + Atmospheric Depth
    this.sceneAtmospherePass = new SuperSceneAtmospherePass(this.scene, this.camera, this._sceneRT);
    this.composer.addPass(this.sceneAtmospherePass);

    // Pass 2: Subtle Physical Linear HDR Bloom (threshold > 1.0 so snow never washes out!)
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 0.22, 0.42, 1.04);
    this.composer.addPass(this.bloomPass);

    // Pass 3: Subtle Crepuscular Sun Shafts in Linear HDR space (before tone mapping)
    this.godRaysPass = createGodRaysPass();
    this.godRaysPass.enabled = !isMobile;
    this.composer.addPass(this.godRaysPass);

    // Pass 4: Cinematic AgX Tone Mapping + Linear-to-sRGB Output (strictly LAST!)
    this.outputPass = new OutputPass();
    this.composer.addPass(this.outputPass);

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

  activate({ isMobile = false, palette = null, moodKey = 'default' } = {}) {
    this._lazyInit(isMobile);

    if (!this.active) {
      // Snapshot pre-Super renderer & shadow state so deactivation restores exact lower-mode behavior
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

    // Linear HDR + Cinematic AgX Tone Mapping (applied in OutputPass after bloom!)
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.AgXToneMapping;
    this.renderer.toneMappingExposure = 1.04;

    // High-resolution crisp contact shadows on directional sun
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

    // Restore every upgraded material back to its exact pre-Super state
    this.restoreSceneMaterials();

    if (this._riderShadowMesh) {
      this._riderShadowMesh.visible = false;
    }

    // Restore renderer, environment intensity & shadow state exactly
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
      this.scene.environmentIntensity = 1.24;
      return;
    }

    let envRT = this._hdriCache.get(key);
    if (!envRT) {
      // Keep cache bounded to avoid excessive VRAM across long multi-stage runs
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
    this.scene.environmentIntensity = 1.24;
  }

  /**
   * Consistently upgrades every MeshStandardMaterial / MeshPhysicalMaterial in the scene
   * with tangent-space normal maps & physical roughness maps.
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
      // Lift unlit NormalBlending snow/spray PointsMaterials to match sunlit Linear HDR snow radiance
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

      // Ensure geometry has valid UVs before binding tangent-space normal & roughness maps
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

    // Rider feet sit ~0.92m below physics.pos.y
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

    if (this._sceneRT) {
      this._sceneRT.setSize(rw, rh);
    }
    this.composer.setPixelRatio(dpr);
    this.composer.setSize(w, h);

    if (this.bloomPass) {
      this.bloomPass.setSize(w, h);
    }
  }

  render({ nowSec, sunDir, horizonColor, zenithColor, sunColor, refHeight, fogDensity, godRayIntensity }) {
    if (!this.active || !this.composer) return false;

    // Keep newly streamed chunks / finish arenas / remote riders upgraded consistently
    this.syncSceneMaterials(false, nowSec);

    if (this.sceneAtmospherePass) {
      this.sceneAtmospherePass.updateAtmosphere({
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
        (godRayIntensity || 0.24) * 0.72,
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
    if (this.sceneAtmospherePass) this.sceneAtmospherePass.dispose();
    if (this.bloomPass) this.bloomPass.dispose();
    if (this.outputPass) this.outputPass.dispose();
    if (this._sceneRT) {
      this._sceneRT.depthTexture?.dispose();
      this._sceneRT.dispose();
      this._sceneRT = null;
    }
    if (this.composer) {
      this.composer.dispose();
    }
    this._initialized = false;
  }
}
