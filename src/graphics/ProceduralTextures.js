import * as THREE from 'three';

// ---------------------------------------------------------------------------
// Deterministic PRNG & seamless periodic noise helpers (zero external assets)
// ---------------------------------------------------------------------------

function hash2Periodic(ix, iy, px, py, seed) {
  const x = ((ix % px) + px) % px;
  const y = ((iy % py) + py) % py;
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) | 0;
  n = Math.imul(n, 1274126177) | 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function fade(t) {
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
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
    value += amp * periodicNoise(u, v, px, py, seed + i * 31);
    norm += amp;
    amp *= 0.5;
    px *= 2;
    py *= 2;
  }
  return value / norm;
}

/**
 * Tileable Voronoi / cellular edge distance (d2 - d1) for rock fractures.
 */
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

function createCanvas(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return canvas;
}

function configureTileTexture(canvas, isColor = false) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function configureSpriteTexture(canvas) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// ---------------------------------------------------------------------------
// 1. Tileable snow ripples + crystal grain PBR maps (256x256)
// ---------------------------------------------------------------------------

export function createSnowMaps() {
  const size = 256;
  const bumpCanvas = createCanvas(size, size);
  const roughCanvas = createCanvas(size, size);
  const bumpCtx = bumpCanvas.getContext('2d');
  const roughCtx = roughCanvas.getContext('2d');
  const bumpImg = bumpCtx.createImageData(size, size);
  const roughImg = roughCtx.createImageData(size, size);
  const bData = bumpImg.data;
  const rData = roughImg.data;
  const rng = mulberry32(104729);

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const idx = (y * size + x) * 4;

      // Diagonal wind-scoured sastrugi ripples (seamless periodic warp)
      const warp = periodicFbm(u, v, 3, 3, 3, 11) * 0.22;
      const rippleWave = 0.5 + 0.5 * Math.sin((u * 4.0 + v * 2.0 + warp * 3.0) * Math.PI * 2.0);
      const crossWave = 0.5 + 0.5 * Math.sin((u * 2.0 - v * 3.0 + warp * 2.0) * Math.PI * 2.0);
      const ridge = Math.pow(rippleWave, 1.35) * 0.7 + crossWave * 0.3;

      const drift = periodicFbm(u, v, 6, 3, 4, 47);
      const fine = periodicNoise(u, v, 48, 48, 89);

      // Subtle sparkling snow crystal facets
      const sparkleRoll = rng();
      const sparkle = sparkleRoll > 0.992 ? 1.0 : sparkleRoll > 0.96 ? 0.38 : 0.0;

      const h = clamp01(ridge * 0.48 + drift * 0.38 + fine * 0.14 + sparkle * 0.08);
      // Powdery snow sits high roughness (~0.66-0.88), crystal flecks glint sharply (~0.20)
      const rough = clamp01(0.76 - ridge * 0.10 + (1.0 - fine) * 0.10 - sparkle * 0.54);

      const bv = (h * 255) | 0;
      const rv = (rough * 255) | 0;

      bData[idx] = bv;
      bData[idx + 1] = bv;
      bData[idx + 2] = bv;
      bData[idx + 3] = 255;

      rData[idx] = rv;
      rData[idx + 1] = rv;
      rData[idx + 2] = rv;
      rData[idx + 3] = 255;
    }
  }

  bumpCtx.putImageData(bumpImg, 0, 0);
  roughCtx.putImageData(roughImg, 0, 0);

  return {
    bumpMap: configureTileTexture(bumpCanvas, false),
    roughnessMap: configureTileTexture(roughCanvas, false),
  };
}

// ---------------------------------------------------------------------------
// 2. Tileable fractured alpine granite PBR maps (256x256)
// ---------------------------------------------------------------------------

export function createRockMaps() {
  const size = 256;
  const bumpCanvas = createCanvas(size, size);
  const roughCanvas = createCanvas(size, size);
  const bumpCtx = bumpCanvas.getContext('2d');
  const roughCtx = roughCanvas.getContext('2d');
  const bumpImg = bumpCtx.createImageData(size, size);
  const roughImg = roughCtx.createImageData(size, size);
  const bData = bumpImg.data;
  const rData = roughImg.data;

  const macroCells = buildPeriodicCells(5, 5, 2203);
  const microCells = buildPeriodicCells(11, 11, 4919);

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const idx = (y * size + x) * 4;

      const warpX = (periodicFbm(u, v, 4, 4, 3, 17) - 0.5) * 0.08;
      const warpY = (periodicFbm(u, v, 4, 4, 3, 73) - 0.5) * 0.08;
      const wu = (u + warpX + 1.0) % 1.0;
      const wv = (v + warpY + 1.0) % 1.0;

      const cMacro = sampleCellEdge(wu, wv, 5, 5, macroCells);
      const cMicro = sampleCellEdge(wu, wv, 11, 11, microCells);

      const macroCrack = clamp01(cMacro.edge / 0.11);
      const microCrack = clamp01(cMicro.edge / 0.16);
      const facetLift = ((cMacro.cellId * 17) % 11) / 10.0;

      const grain = periodicFbm(u, v, 16, 16, 3, 131);
      const speck = periodicNoise(u, v, 64, 64, 211);
      const quartz = speck > 0.86 ? 0.25 : 0.0;

      const h = clamp01(
        (0.32 + facetLift * 0.26 + grain * 0.26 + speck * 0.16) *
          (0.18 + 0.82 * macroCrack) *
          (0.68 + 0.32 * microCrack)
      );

      // Deep cracks are very matte; quartz specks catch crisp light
      const rough = clamp01(0.92 - macroCrack * 0.14 - grain * 0.08 - quartz);

      const bv = (h * 255) | 0;
      const rv = (rough * 255) | 0;

      bData[idx] = bv;
      bData[idx + 1] = bv;
      bData[idx + 2] = bv;
      bData[idx + 3] = 255;

      rData[idx] = rv;
      rData[idx + 1] = rv;
      rData[idx + 2] = rv;
      rData[idx + 3] = 255;
    }
  }

  bumpCtx.putImageData(bumpImg, 0, 0);
  roughCtx.putImageData(roughImg, 0, 0);

  return {
    bumpMap: configureTileTexture(bumpCanvas, false),
    roughnessMap: configureTileTexture(roughCanvas, false),
  };
}

// ---------------------------------------------------------------------------
// 3. Tileable vertical alpine pine bark ridges PBR maps (256x256)
// ---------------------------------------------------------------------------

export function createBarkMaps() {
  const size = 256;
  const bumpCanvas = createCanvas(size, size);
  const roughCanvas = createCanvas(size, size);
  const bumpCtx = bumpCanvas.getContext('2d');
  const roughCtx = roughCanvas.getContext('2d');
  const bumpImg = bumpCtx.createImageData(size, size);
  const roughImg = roughCtx.createImageData(size, size);
  const bData = bumpImg.data;
  const rData = roughImg.data;

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const idx = (y * size + x) * 4;

      // Gently wandering vertical bark furrows
      const sway = (periodicFbm(u, v, 3, 2, 2, 307) - 0.5) * 0.06;
      const su = (u + sway + 1.0) % 1.0;

      const primary = periodicFbm(su, v, 14, 3, 4, 419);
      const ridgeShape = Math.pow(clamp01(Math.abs(primary * 2.0 - 1.0) * 1.15), 0.72);

      // Subtle horizontal bark plate breaks
      const plateNoise = periodicNoise(su, v, 10, 12, 521);
      const plateBreak = clamp01(Math.abs(plateNoise - 0.5) * 6.0);

      // Fine fibrous wood grain along vertical axis
      const fiber = periodicNoise(su, v, 64, 8, 617);
      const h = clamp01((ridgeShape * 0.72 + fiber * 0.28) * (0.65 + 0.35 * plateBreak));

      // Furrows are deeply matte (0.96); outer bark crests slightly smoother (0.74)
      const rough = clamp01(0.96 - h * 0.22);

      const bv = (h * 255) | 0;
      const rv = (rough * 255) | 0;

      bData[idx] = bv;
      bData[idx + 1] = bv;
      bData[idx + 2] = bv;
      bData[idx + 3] = 255;

      rData[idx] = rv;
      rData[idx + 1] = rv;
      rData[idx + 2] = rv;
      rData[idx + 3] = 255;
    }
  }

  bumpCtx.putImageData(bumpImg, 0, 0);
  roughCtx.putImageData(roughImg, 0, 0);

  return {
    bumpMap: configureTileTexture(bumpCanvas, false),
    roughnessMap: configureTileTexture(roughCanvas, false),
  };
}

// ---------------------------------------------------------------------------
// 4. Tileable anisotropic brushed steel streaks PBR maps (256x256)
// ---------------------------------------------------------------------------

export function createBrushedMetalMaps() {
  const size = 256;
  const bumpCanvas = createCanvas(size, size);
  const roughCanvas = createCanvas(size, size);
  const bumpCtx = bumpCanvas.getContext('2d');
  const roughCtx = roughCanvas.getContext('2d');
  const bumpImg = bumpCtx.createImageData(size, size);
  const roughImg = roughCtx.createImageData(size, size);
  const bData = bumpImg.data;
  const rData = roughImg.data;
  const rng = mulberry32(8191);

  // Seamless 1D streak profiles across Y so horizontal brushing wraps cleanly
  const rowBase = new Float32Array(size);
  const rowSheen = new Float32Array(size);
  for (let y = 0; y < size; y++) {
    rowBase[y] = rng();
    rowSheen[y] = 0.5 + 0.5 * Math.sin((y / size) * Math.PI * 2 * 6.0);
  }

  for (let y = 0; y < size; y++) {
    const v = y / size;
    const base = rowBase[y];
    const sheen = rowSheen[y];
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const idx = (y * size + x) * 4;

      // Very stretched horizontal brushed lines + subtle cross-wear polish
      const longStreak = periodicNoise(u, v, 2, 64, 709);
      const fineStreak = periodicNoise(u, v, 4, 128, 823);
      const macroWear = periodicFbm(u, v, 3, 4, 2, 919);

      const h = clamp01(0.28 + base * 0.16 + longStreak * 0.34 + fineStreak * 0.22);
      // Anisotropic machined steel roughness range (~0.18–0.46)
      const rough = clamp01(0.20 + (1.0 - longStreak) * 0.14 + sheen * 0.05 + macroWear * 0.09);

      const bv = (h * 255) | 0;
      const rv = (rough * 255) | 0;

      bData[idx] = bv;
      bData[idx + 1] = bv;
      bData[idx + 2] = bv;
      bData[idx + 3] = 255;

      rData[idx] = rv;
      rData[idx + 1] = rv;
      rData[idx + 2] = rv;
      rData[idx + 3] = 255;
    }
  }

  bumpCtx.putImageData(bumpImg, 0, 0);
  roughCtx.putImageData(roughImg, 0, 0);

  return {
    bumpMap: configureTileTexture(bumpCanvas, false),
    roughnessMap: configureTileTexture(roughCanvas, false),
  };
}

// ---------------------------------------------------------------------------
// 5. Soft cool-blue-slate radial AO contact shadow decal (128x128)
// ---------------------------------------------------------------------------

export function createContactShadowTexture() {
  const size = 128;
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const c = size * 0.5;

  ctx.clearRect(0, 0, size, size);
  const grad = ctx.createRadialGradient(c, c, size * 0.04, c, c, size * 0.48);
  grad.addColorStop(0.0, 'rgba(20, 42, 78, 0.58)');
  grad.addColorStop(0.32, 'rgba(28, 54, 94, 0.40)');
  grad.addColorStop(0.62, 'rgba(42, 74, 118, 0.16)');
  grad.addColorStop(0.84, 'rgba(54, 88, 134, 0.04)');
  grad.addColorStop(1.0, 'rgba(54, 88, 134, 0.0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  return configureSpriteTexture(canvas);
}

// ---------------------------------------------------------------------------
// 6. Soft billowing irregular cloud puff sprite for snow spray (64x64)
// ---------------------------------------------------------------------------

export function createPowderSpriteTexture() {
  const size = 64;
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, size, size);

  const puffs = [
    { x: 32, y: 32, r: 22, a: 0.72 },
    { x: 23, y: 30, r: 15, a: 0.52 },
    { x: 41, y: 33, r: 16, a: 0.54 },
    { x: 30, y: 22, r: 14, a: 0.46 },
    { x: 35, y: 41, r: 13, a: 0.40 },
    { x: 25, y: 40, r: 11, a: 0.32 },
    { x: 42, y: 24, r: 11, a: 0.30 },
  ];

  for (let i = 0; i < puffs.length; i++) {
    const p = puffs[i];
    const g = ctx.createRadialGradient(p.x, p.y, p.r * 0.08, p.x, p.y, p.r);
    g.addColorStop(0.0, `rgba(255, 255, 255, ${p.a})`);
    g.addColorStop(0.45, `rgba(236, 248, 255, ${(p.a * 0.62).toFixed(3)})`);
    g.addColorStop(0.8, `rgba(205, 234, 255, ${(p.a * 0.16).toFixed(3)})`);
    g.addColorStop(1.0, 'rgba(205, 234, 255, 0.0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }

  return configureSpriteTexture(canvas);
}

// ---------------------------------------------------------------------------
// 7. Bright hot-core star/glint flare sprite for sparks (64x64)
// ---------------------------------------------------------------------------

export function createSparkSpriteTexture() {
  const size = 64;
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const c = size * 0.5;
  ctx.clearRect(0, 0, size, size);

  // Outer warm glow halo
  const halo = ctx.createRadialGradient(c, c, 0, c, c, 30);
  halo.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  halo.addColorStop(0.16, 'rgba(255, 248, 214, 0.92)');
  halo.addColorStop(0.42, 'rgba(255, 200, 110, 0.34)');
  halo.addColorStop(0.75, 'rgba(255, 140, 48, 0.08)');
  halo.addColorStop(1.0, 'rgba(255, 120, 32, 0.0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, size, size);

  // Primary 4-point star flare spikes
  ctx.save();
  ctx.translate(c, c);
  for (let i = 0; i < 4; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 2);
    const spike = ctx.createLinearGradient(0, 0, 29, 0);
    spike.addColorStop(0.0, 'rgba(255, 255, 255, 0.95)');
    spike.addColorStop(0.45, 'rgba(255, 232, 168, 0.48)');
    spike.addColorStop(1.0, 'rgba(255, 200, 120, 0.0)');
    ctx.fillStyle = spike;
    ctx.beginPath();
    ctx.moveTo(0, -2.1);
    ctx.lineTo(29, 0);
    ctx.lineTo(0, 2.1);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Subtle diagonal secondary glint spikes
  for (let i = 0; i < 4; i++) {
    ctx.save();
    ctx.rotate(Math.PI / 4 + (i * Math.PI) / 2);
    const spike = ctx.createLinearGradient(0, 0, 16, 0);
    spike.addColorStop(0.0, 'rgba(255, 255, 255, 0.65)');
    spike.addColorStop(1.0, 'rgba(255, 225, 160, 0.0)');
    ctx.fillStyle = spike;
    ctx.beginPath();
    ctx.moveTo(0, -1.2);
    ctx.lineTo(16, 0);
    ctx.lineTo(0, 1.2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  // Tight white-hot core dot
  const core = ctx.createRadialGradient(c, c, 0, c, c, 5.5);
  core.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  core.addColorStop(0.65, 'rgba(255, 252, 238, 0.85)');
  core.addColorStop(1.0, 'rgba(255, 240, 190, 0.0)');
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(c, c, 5.5, 0, Math.PI * 2);
  ctx.fill();

  return configureSpriteTexture(canvas);
}

// ---------------------------------------------------------------------------
// 8. PMREM sky environment map generator (disposes all temp resources cleanly)
// ---------------------------------------------------------------------------

export function createSkyEnvMap(renderer, { top = 0x164c8c, mid = 0x7ac1eb, horizon = 0xffe1c2, sun = 0xfff1dc } = {}) {
  const pmrem = new THREE.PMREMGenerator(renderer);

  const envScene = new THREE.Scene();
  const geo = new THREE.SphereGeometry(12, 24, 16);
  const cTop = new THREE.Color(top);
  const cMid = new THREE.Color(mid);
  const cHorizon = new THREE.Color(horizon);
  const cSun = new THREE.Color(sun);
  const cGround = cHorizon.clone().lerp(cMid, 0.55).multiplyScalar(0.72);

  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTop: { value: cTop },
      uMid: { value: cMid },
      uHorizon: { value: cHorizon },
      uGround: { value: cGround },
      uSun: { value: cSun },
      uSunDir: { value: new THREE.Vector3(0.42, 0.56, -0.71).normalize() },
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uTop;
      uniform vec3 uMid;
      uniform vec3 uHorizon;
      uniform vec3 uGround;
      uniform vec3 uSun;
      uniform vec3 uSunDir;
      varying vec3 vDir;

      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col;
        if (h >= 0.0) {
          float tMid = smoothstep(0.0, 0.34, h);
          float tTop = smoothstep(0.28, 0.92, h);
          col = mix(uHorizon, uMid, tMid);
          col = mix(col, uTop, tTop);
        } else {
          float tG = smoothstep(0.0, 0.55, -h);
          col = mix(uHorizon, uGround, tG);
        }
        float sunDot = max(dot(d, normalize(uSunDir)), 0.0);
        float halo = pow(max(sunDot, 0.0001), 10.0) * 0.45;
        float core = pow(max(sunDot, 0.0001), 96.0) * 1.45;
        col += uSun * (halo + core);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  const dome = new THREE.Mesh(geo, mat);
  envScene.add(dome);

  const envRT = pmrem.fromScene(envScene, 0.04);

  envScene.remove(dome);
  geo.dispose();
  mat.dispose();
  pmrem.dispose();

  return envRT.texture;
}

// ---------------------------------------------------------------------------
// 9. Animated chasm GLSL ShaderMaterials (themes 0..3, WebGL1 + WebGL2 safe)
// ---------------------------------------------------------------------------

const CHASM_VERTEX_SHADER = /* glsl */ `
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const GLSL_NOISE_LIB = /* glsl */ `
  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm4(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * vnoise(p);
      p = rot * p * 2.02 + vec2(11.3, 7.1);
      a *= 0.5;
    }
    return v;
  }
`;

// Theme 0: Cloud Chasm — undulating sunlit billowing cloud tops with cool shadow troughs
const CLOUD_CHASM_FRAG = /* glsl */ `
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${GLSL_NOISE_LIB}

  float cloudHeight(vec2 p, float t) {
    vec2 drift1 = vec2(t * 0.14, -t * 0.09);
    vec2 drift2 = vec2(-t * 0.08, -t * 0.16);
    float base = fbm4(p + drift1);
    float puffs = fbm4(p * 1.85 + drift2 + base * 0.65);
    return clamp(mix(base, puffs, 0.52), 0.0, 1.0);
  }

  void main() {
    vec2 p = vWorldPos.xz * 0.015;
    float t = uTime;

    float h = cloudHeight(p, t);
    float hx = cloudHeight(p + vec2(0.18, 0.0), t);
    float hz = cloudHeight(p + vec2(0.0, 0.18), t);
    vec3 n = normalize(vec3((h - hx) * 4.5, 1.0, (h - hz) * 4.5));
    vec3 sunDir = normalize(vec3(0.45, 0.72, -0.52));
    float ndl = clamp(dot(n, sunDir), 0.0, 1.0);

    float billow = smoothstep(0.22, 0.80, h);
    vec3 troughCol = vec3(0.28, 0.44, 0.66);
    vec3 midCol = vec3(0.66, 0.80, 0.94);
    vec3 crestCol = vec3(1.0, 0.96, 0.90);

    vec3 col = mix(troughCol, midCol, billow);
    col = mix(col, crestCol, smoothstep(0.32, 0.95, billow * 0.68 + ndl * 0.52));

    // Soft silver-gold sunlit rim peeking across cloud tops
    float rim = pow(max(billow * ndl, 0.0001), 3.0) * 0.18;
    col += vec3(1.0, 0.92, 0.76) * rim;

    float dist = length(vWorldPos - cameraPosition);
    float fogT = smoothstep(130.0, 440.0, dist);
    col = mix(col, vec3(0.66, 0.82, 0.95), fogT);

    gl_FragColor = vec4(col, 1.0);
  }
`;

// Theme 1: Neon Void — scrolling synthwave magenta/cyan energy grid with glowing horizon pulse
const NEON_VOID_FRAG = /* glsl */ `
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${GLSL_NOISE_LIB}

  float gridLine(vec2 coord, float width) {
    vec2 g = abs(fract(coord - 0.5) - 0.5);
    float line = min(g.x, g.y);
    return 1.0 - smoothstep(0.0, width, line);
  }

  void main() {
    float t = uTime;
    vec2 worldXZ = vWorldPos.xz;
    float dist = length(vWorldPos - cameraPosition);

    // Subtle plasma nebula beneath the grid
    float plasma = fbm4(worldXZ * 0.012 + vec2(0.0, -t * 0.18));
    vec3 baseCol = mix(vec3(0.03, 0.02, 0.10), vec3(0.16, 0.04, 0.28), plasma);

    // Scrolling primary & fine energy grids (width scales softly with distance to avoid aliasing)
    float wScale = clamp(0.028 + dist * 0.00022, 0.028, 0.12);
    vec2 uvMain = worldXZ * 0.055 + vec2(0.0, -t * 0.95);
    vec2 uvSub = worldXZ * 0.22 + vec2(0.0, -t * 3.8);

    float gMain = gridLine(uvMain, wScale);
    float gMainGlow = gridLine(uvMain, clamp(wScale * 3.2, 0.05, 0.28));
    float gSub = gridLine(uvSub, clamp(wScale * 1.1, 0.03, 0.15)) * (1.0 - smoothstep(90.0, 260.0, dist));

    // Traveling glowing pulse wave sweeping across the chasm
    float wavePos = sin(worldXZ.y * 0.035 - t * 2.1 + sin(worldXZ.x * 0.025) * 1.4);
    float pulse = smoothstep(0.68, 0.98, wavePos);
    float laneGlow = exp(-abs(worldXZ.x) * 0.018);

    vec3 cyan = vec3(0.14, 0.95, 1.0);
    vec3 magenta = vec3(1.0, 0.20, 0.80);

    vec3 gridCol = mix(magenta, cyan, smoothstep(-0.2, 0.8, sin(worldXZ.y * 0.018 - t * 0.7) * 0.5 + 0.5));
    vec3 col = baseCol;
    col += cyan * gSub * 0.22;
    col += mix(magenta, cyan, laneGlow) * gMainGlow * 0.45;
    col += mix(gridCol, vec3(0.92, 0.98, 1.0), 0.35) * gMain * 1.25;
    col += magenta * pulse * (0.28 + gMain * 0.85);
    col += mix(magenta, cyan, 0.45) * laneGlow * 0.16;

    // Horizon energy haze
    float fogT = smoothstep(130.0, 440.0, dist);
    col = mix(col, vec3(0.28, 0.07, 0.36), fogT);

    gl_FragColor = vec4(col, 1.0);
  }
`;

// Theme 2: Lava Rift — flowing molten orange/yellow magma cracks dividing dark cooled basalt crust
const LAVA_RIFT_FRAG = /* glsl */ `
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${GLSL_NOISE_LIB}

  void main() {
    float t = uTime;
    vec2 p = vWorldPos.xz * 0.032;

    // Domain-warped flow for crust plates and glowing molten rivers
    vec2 flow = vec2(t * 0.08, -t * 0.22);
    float w1 = fbm4(p * 0.9 + flow * 0.65);
    float w2 = fbm4(p * 1.5 - flow * 0.45 + vec2(w1 * 1.35, -w1 * 0.95));

    // Ridge function forms sharp branching magma fissures separating cooled crust
    float ridge1 = 1.0 - abs(fbm4(p * 1.15 + vec2(w1, w2) * 0.85 + flow * 0.3) * 2.0 - 1.0);
    float ridge2 = 1.0 - abs(fbm4(p * 2.35 - vec2(w2, w1) * 0.70 + flow * 0.55) * 2.0 - 1.0);

    float fissure = clamp(max(pow(max(ridge1, 0.0001), 5.0), pow(max(ridge2, 0.0001), 6.2) * 0.82), 0.0, 1.0);
    float river = smoothstep(0.56, 0.92, w2) * 0.55;
    float heat = clamp(max(fissure, river), 0.0, 1.0);

    // Breathing molten pulse
    float pulse = 0.86 + 0.14 * sin(t * 2.2 + p.x * 2.4 - p.y * 1.7 + w1 * 5.0);
    float magma = clamp(heat * pulse, 0.0, 1.0);

    // Cooled dark basalt crust with faint rocky grain
    float crustGrain = fbm4(p * 4.2 + vec2(3.1, 8.7));
    vec3 basalt = mix(vec3(0.06, 0.045, 0.05), vec3(0.16, 0.10, 0.09), crustGrain);
    vec3 ember = vec3(0.88, 0.18, 0.02);
    vec3 molten = vec3(1.0, 0.58, 0.08);
    vec3 whiteHot = vec3(1.0, 0.95, 0.62);

    vec3 col = mix(basalt, ember, smoothstep(0.08, 0.42, magma));
    col = mix(col, molten, smoothstep(0.36, 0.74, magma));
    col = mix(col, whiteHot, smoothstep(0.72, 0.98, magma));

    // Subtle ember glow radiating onto nearby basalt edges
    col += vec3(0.55, 0.12, 0.02) * smoothstep(0.0, 0.30, heat) * 0.45;

    float dist = length(vWorldPos - cameraPosition);
    float fogT = smoothstep(130.0, 440.0, dist);
    col = mix(col, vec3(0.32, 0.09, 0.06), fogT);

    gl_FragColor = vec4(col, 1.0);
  }
`;

// Theme 3: Aurora Abyss — shimmering teal/emerald/cobalt northern-lights energy currents
const AURORA_ABYSS_FRAG = /* glsl */ `
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${GLSL_NOISE_LIB}

  void main() {
    float t = uTime;
    vec2 p = vWorldPos.xz * 0.016;

    // Deep arctic abyss backdrop
    float deepNoise = fbm4(p * 0.8 + vec2(t * 0.04, -t * 0.07));
    vec3 abyss = mix(vec3(0.01, 0.04, 0.10), vec3(0.03, 0.11, 0.22), deepNoise);

    // Sweeping sinuous ribbon currents
    float warp = fbm4(p * 1.15 + vec2(t * 0.09, -t * 0.14)) * 2.4;
    float s1 = sin(p.x * 2.3 + p.y * 0.55 + warp + t * 0.65);
    float s2 = sin(p.x * 1.65 - p.y * 0.85 - warp * 0.9 + t * 0.48 + 1.8);
    float s3 = sin(p.x * 3.1 + p.y * 1.1 + warp * 0.7 - t * 0.82 + 3.7);

    float band1 = pow(max(1.0 - abs(s1), 0.0001), 4.2);
    float band2 = pow(max(1.0 - abs(s2), 0.0001), 3.6);
    float band3 = pow(max(1.0 - abs(s3), 0.0001), 5.0);

    // Delicate shimmering curtain rays along each band
    float shimmer = 0.68 + 0.32 * sin(p.y * 14.0 - t * 3.2 + warp * 4.0);
    float fineRay = 0.75 + 0.25 * fbm4(vec2(p.x * 6.0, p.y * 2.2 - t * 0.45));

    vec3 cobalt = vec3(0.06, 0.30, 0.85);
    vec3 teal = vec3(0.08, 0.82, 0.78);
    vec3 emerald = vec3(0.22, 1.0, 0.68);
    vec3 violet = vec3(0.46, 0.30, 0.95);

    vec3 col = abyss;
    col += mix(cobalt, teal, smoothstep(-1.0, 1.0, sin(p.y * 0.9 + t * 0.3))) * band1 * shimmer * 1.15;
    col += mix(teal, emerald, fineRay) * band2 * (0.65 + 0.35 * shimmer) * 0.95;
    col += mix(emerald, violet, smoothstep(0.35, 0.9, deepNoise)) * band3 * 0.65;

    // Soft icy star-glint reflections inside the abyss troughs
    float starRoll = hash21(floor(vWorldPos.xz * 0.25));
    float twinkle = 0.5 + 0.5 * sin(t * 2.8 + starRoll * 30.0);
    float stars = step(0.986, starRoll) * twinkle * 0.55;
    col += vec3(0.75, 0.95, 1.0) * stars;

    float dist = length(vWorldPos - cameraPosition);
    float fogT = smoothstep(130.0, 440.0, dist);
    col = mix(col, vec3(0.04, 0.19, 0.25), fogT);

    gl_FragColor = vec4(col, 1.0);
  }
`;

// Theme 4: Sky Bridge — golden/peach stratospheric cloud sea, warm crests, periwinkle troughs
const SKY_BRIDGE_FRAG = /* glsl */ `
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${GLSL_NOISE_LIB}

  float skyH(vec2 p, float t) {
    float a = fbm4(p + vec2(t * 0.10, -t * 0.06));
    float b = fbm4(p * 1.9 + vec2(-t * 0.07, t * 0.12) + a * 0.7);
    return clamp(mix(a, b, 0.5), 0.0, 1.0);
  }

  void main() {
    vec2 p = vWorldPos.xz * 0.013;
    float t = uTime;
    float h = skyH(p, t);
    float hx = skyH(p + vec2(0.16, 0.0), t);
    float hz = skyH(p + vec2(0.0, 0.16), t);
    vec3 n = normalize(vec3((h - hx) * 4.5, 1.0, (h - hz) * 4.5));
    vec3 sunDir = normalize(vec3(0.3, 0.45, -0.85));
    float ndl = clamp(dot(n, sunDir), 0.0, 1.0);

    float billow = smoothstep(0.2, 0.82, h);
    vec3 trough = vec3(0.50, 0.55, 0.86);
    vec3 mid = vec3(1.0, 0.76, 0.64);
    vec3 crest = vec3(1.0, 0.90, 0.62);
    vec3 col = mix(trough, mid, billow);
    col = mix(col, crest, smoothstep(0.35, 0.95, billow * 0.65 + ndl * 0.55));
    col += vec3(1.0, 0.82, 0.5) * pow(max(billow * ndl, 0.0001), 3.0) * 0.25;

    float dist = length(vWorldPos - cameraPosition);
    float fogT = smoothstep(130.0, 440.0, dist);
    col = mix(col, vec3(1.0, 0.84, 0.70), fogT);
    gl_FragColor = vec4(col, 1.0);
  }
`;

// Theme 5: Crystal Canyon — prismatic Voronoi crystal facets
const CRYSTAL_CANYON_FRAG = /* glsl */ `
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${GLSL_NOISE_LIB}

  vec2 hash22(vec2 p) {
    return vec2(hash21(p + 1.7), hash21(p + 41.3));
  }

  void main() {
    float t = uTime;
    vec2 p = vWorldPos.xz * 0.05;
    vec2 ip = floor(p);
    vec2 fp = fract(p);
    float d1 = 8.0;
    float d2 = 8.0;
    vec2 cell = vec2(0.0);
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 g = vec2(float(i), float(j));
        vec2 o = hash22(ip + g);
        o = 0.5 + 0.4 * sin(t * 0.5 + 6.2831 * o);
        float d = length(g + o - fp);
        if (d < d1) { d2 = d1; d1 = d; cell = ip + g; }
        else if (d < d2) { d2 = d; }
      }
    }
    float id = hash21(cell);
    float edge = 1.0 - smoothstep(0.0, 0.09, d2 - d1);

    vec3 magenta = vec3(0.95, 0.22, 0.80);
    vec3 cyan = vec3(0.18, 0.88, 0.98);
    vec3 violet = vec3(0.45, 0.28, 0.95);
    vec3 col = mix(violet, magenta, smoothstep(0.0, 0.5, id));
    col = mix(col, cyan, smoothstep(0.5, 1.0, id));
    col *= 0.35 + 0.55 * (1.0 - d1);
    float glint = pow(max(0.0, sin(t * 1.6 + id * 40.0)), 12.0);
    col += vec3(1.0) * glint * 0.35;
    col += vec3(0.8, 0.95, 1.0) * edge * 0.7;
    col += vec3(0.05, 0.02, 0.12);

    float dist = length(vWorldPos - cameraPosition);
    float fogT = smoothstep(130.0, 440.0, dist);
    col = mix(col, vec3(0.20, 0.12, 0.38), fogT);
    gl_FragColor = vec4(col, 1.0);
  }
`;

// Theme 6: Storm Abyss — slate-indigo storm clouds with cyan lightning veins
const STORM_ABYSS_FRAG = /* glsl */ `
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${GLSL_NOISE_LIB}

  void main() {
    float t = uTime;
    vec2 p = vWorldPos.xz * 0.014;
    float a = fbm4(p + vec2(t * 0.12, -t * 0.05));
    float b = fbm4(p * 1.8 + vec2(-t * 0.09, t * 0.1) + a);
    float h = mix(a, b, 0.55);
    vec3 dark = vec3(0.06, 0.07, 0.15);
    vec3 light = vec3(0.30, 0.34, 0.54);
    vec3 col = mix(dark, light, smoothstep(0.2, 0.85, h));

    // Lightning veins along ridged noise
    float w = fbm4(p * 2.6 + vec2(t * 0.05, 0.0));
    float vein = pow(max(1.0 - abs(w - 0.5) * 7.0, 0.0001), 6.0);
    float pulse = pow(max(0.0, sin(t * 1.9 + floor(vWorldPos.x * 0.004) * 3.0)), 10.0);
    pulse = 0.18 + 0.82 * pulse;
    col += vec3(0.30, 0.90, 1.0) * vein * pulse * 0.8;
    col += vec3(0.15, 0.35, 0.55) * pulse * smoothstep(0.5, 0.9, h) * 0.12;

    float dist = length(vWorldPos - cameraPosition);
    float fogT = smoothstep(130.0, 440.0, dist);
    col = mix(col, vec3(0.12, 0.14, 0.26), fogT);
    gl_FragColor = vec4(col, 1.0);
  }
`;

// Theme 7: Golden Spiral — amber/terracotta/gold sunset mist waves
const GOLDEN_SPIRAL_FRAG = /* glsl */ `
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${GLSL_NOISE_LIB}

  void main() {
    float t = uTime;
    vec2 p = vWorldPos.xz * 0.016;
    float warp = fbm4(p * 1.1 + vec2(t * 0.06, -t * 0.09)) * 2.6;
    float w1 = 0.5 + 0.5 * sin(p.x * 2.2 + p.y * 0.9 + warp + t * 0.5);
    float w2 = 0.5 + 0.5 * sin(p.x * 1.4 - p.y * 1.3 - warp * 0.8 - t * 0.35 + 2.0);
    float mist = fbm4(p * 0.9 + vec2(-t * 0.05, t * 0.04));

    vec3 terracotta = vec3(0.55, 0.20, 0.14);
    vec3 amber = vec3(0.98, 0.58, 0.16);
    vec3 gold = vec3(1.0, 0.86, 0.40);
    vec3 col = mix(terracotta, amber, w1);
    col = mix(col, gold, pow(w2, 3.0) * 0.8);
    col = mix(col, col * 1.15 + vec3(0.12, 0.05, 0.02), mist * 0.5);
    col += gold * pow(w1 * w2, 4.0) * 0.3;

    float dist = length(vWorldPos - cameraPosition);
    float fogT = smoothstep(130.0, 440.0, dist);
    col = mix(col, vec3(0.95, 0.55, 0.30), fogT);
    gl_FragColor = vec4(col, 1.0);
  }
`;

// Theme 8: Zero-G Rings — starfield and drifting cosmic nebula
const ZERO_G_RINGS_FRAG = /* glsl */ `
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${GLSL_NOISE_LIB}

  void main() {
    float t = uTime;
    vec2 p = vWorldPos.xz * 0.011;
    float n1 = fbm4(p + vec2(t * 0.02, t * 0.015));
    float n2 = fbm4(p * 1.7 + vec2(-t * 0.025, t * 0.02) + n1 * 1.2);
    vec3 col = vec3(0.01, 0.01, 0.05);
    col += vec3(0.16, 0.10, 0.52) * smoothstep(0.30, 0.80, n1) * 0.9;
    col += vec3(0.04, 0.50, 0.55) * smoothstep(0.35, 0.85, n2) * 0.7;
    col += vec3(0.45, 0.18, 0.70) * pow(smoothstep(0.4, 0.9, n1 * n2 * 1.8), 2.0) * 0.6;

    // Twinkling stars at two scales
    vec2 sp = vWorldPos.xz * 0.35;
    float r1 = hash21(floor(sp));
    float tw1 = 0.5 + 0.5 * sin(t * 3.0 + r1 * 60.0);
    col += vec3(0.85, 0.92, 1.0) * step(0.985, r1) * tw1;
    vec2 sp2 = vWorldPos.xz * 0.9;
    float r2 = hash21(floor(sp2) + 17.0);
    float tw2 = 0.5 + 0.5 * sin(t * 4.5 + r2 * 90.0);
    col += vec3(1.0, 0.9, 0.8) * step(0.993, r2) * tw2 * 0.8;

    float dist = length(vWorldPos - cameraPosition);
    float fogT = smoothstep(130.0, 440.0, dist);
    col = mix(col, vec3(0.04, 0.04, 0.16), fogT);
    gl_FragColor = vec4(col, 1.0);
  }
`;

const CHASM_FRAG_SHADERS = [
  CLOUD_CHASM_FRAG,
  NEON_VOID_FRAG,
  LAVA_RIFT_FRAG,
  AURORA_ABYSS_FRAG,
  SKY_BRIDGE_FRAG,
  CRYSTAL_CANYON_FRAG,
  STORM_ABYSS_FRAG,
  GOLDEN_SPIRAL_FRAG,
  ZERO_G_RINGS_FRAG,
];

export function createChasmShaderMaterial(themeIdx = 0) {
  const safeIdx = Number.isInteger(themeIdx) && themeIdx >= 0 && themeIdx < CHASM_FRAG_SHADERS.length
    ? themeIdx
    : 0;

  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
    },
    vertexShader: CHASM_VERTEX_SHADER,
    fragmentShader: CHASM_FRAG_SHADERS[safeIdx],
    side: THREE.DoubleSide,
    depthWrite: true,
  });
}
