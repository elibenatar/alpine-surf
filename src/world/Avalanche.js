import * as THREE from 'three';
import { WORLD } from '../config.js';

const GROUND_SAMPLE_COUNT = 13;
const GROUND_HALF_SPAN = 54.0;
const GROUND_STEP = (GROUND_HALF_SPAN * 2.0) / (GROUND_SAMPLE_COUNT - 1); // 9.0m

const BILLOW_POOL_ENHANCED = 42;
const BILLOW_POOL_CLASSIC = 22;
const CLOD_COUNT = 24;
const SPINDRIFT_COUNT = 150;

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

/**
 * Deterministic lightweight hash for repeatable procedural bills, clods & spray.
 */
function hash3(x, y, z) {
  const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

/**
 * Smooth 2D value noise for generating a rich turbulent fractal cloud puff texture.
 */
function valueNoise2D(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3.0 - 2.0 * fx);
  const uy = fy * fy * (3.0 - 2.0 * fy);

  const a = hash3(ix, iy, 1.37);
  const b = hash3(ix + 1, iy, 1.37);
  const c = hash3(ix, iy + 1, 1.37);
  const d = hash3(ix + 1, iy + 1, 1.37);

  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm2D(x, y) {
  let sum = 0.0;
  let amp = 0.5;
  let freq = 1.0;
  for (let o = 0; o < 4; o++) {
    sum += valueNoise2D(x * freq, y * freq) * amp;
    freq *= 2.03;
    amp *= 0.5;
    x += 13.7;
    y += 7.9;
  }
  return sum;
}

/**
 * Generates a rich 256x256 multi-lobe turbulent fractal snow-cloud puff CanvasTexture.
 * Crisp internal billow shading + deeply eroded organic wispy perimeter (no smooth circle).
 */
function createTurbulentCloudTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const imgData = ctx.createImageData(size, size);
  const data = imgData.data;

  // Multi-lobe puff centers for an authentic Kelvin-Helmholtz cloud silhouette
  const lobes = [
    [0.0, 0.04, 0.44, 0.95],
    [-0.28, -0.05, 0.36, 0.85],
    [0.27, -0.03, 0.35, 0.82],
    [-0.12, -0.26, 0.33, 0.90],
    [0.14, -0.24, 0.31, 0.86],
    [-0.24, 0.20, 0.30, 0.68],
    [0.25, 0.21, 0.29, 0.66],
    [0.0, 0.22, 0.34, 0.72],
  ];

  for (let py = 0; py < size; py++) {
    const ny = (py / (size - 1)) * 2.0 - 1.0; // -1..1 (top is -1)
    for (let px = 0; px < size; px++) {
      const nx = (px / (size - 1)) * 2.0 - 1.0;
      const radialDist = Math.sqrt(nx * nx + ny * ny);

      let idx = (py * size + px) * 4;
      if (radialDist > 0.99) {
        data[idx] = 255;
        data[idx + 1] = 255;
        data[idx + 2] = 255;
        data[idx + 3] = 0;
        continue;
      }

      // Accumulate soft organic sub-lobes
      let lobeMask = 0.0;
      for (let i = 0; i < lobes.length; i++) {
        const l = lobes[i];
        const dx = nx - l[0];
        const dy = ny - l[1];
        const d = Math.sqrt(dx * dx + dy * dy) / l[2];
        if (d < 1.0) {
          const w = 1.0 - d * d;
          const contrib = w * w * l[3];
          lobeMask = Math.max(lobeMask, contrib) + contrib * 0.16;
        }
      }

      // Domain-warped fractal turbulence erodes the edges and sculpts internal puffs
      const warpX = fbm2D(nx * 2.3 + 4.1, ny * 2.3 + 1.9) - 0.5;
      const warpY = fbm2D(nx * 2.3 + 9.2, ny * 2.3 + 6.3) - 0.5;
      const turb = fbm2D((nx + warpX * 0.45) * 3.8 + 2.0, (ny + warpY * 0.45) * 3.8 + 5.0);
      const fine = valueNoise2D(nx * 10.5 + 1.7, ny * 10.5 + 3.4);

      const rawDensity = lobeMask * (0.58 + turb * 0.62) + (fine - 0.46) * 0.14;
      const edgeFade = clamp((0.96 - radialDist) / 0.28, 0.0, 1.0);
      const smoothEdge = edgeFade * edgeFade * (3.0 - 2.0 * edgeFade);
      const alpha = clamp((rawDensity - 0.14) * 1.45, 0.0, 1.0) * smoothEdge;

      // Internal self-shadowing: bright crests at top/upper-lobes, soft cool shadow underneath
      const topShade = clamp(0.58 - ny * 0.48 + (turb - 0.5) * 0.52, 0.0, 1.0);
      const coreBright = clamp(rawDensity * 0.65, 0.0, 1.0);
      const lit = clamp(topShade * 0.72 + coreBright * 0.34, 0.0, 1.0);

      // Tint subtly blue in crevices so overlapping puffs carry crisp volume
      const r = Math.round(172 + lit * 83);
      const g = Math.round(202 + lit * 53);
      const b = Math.round(230 + lit * 25);

      data[idx] = r;
      data[idx + 1] = g;
      data[idx + 2] = b;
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
 * Shared GLSL-ES-1.00-safe terrain offset interpolator + fast procedural fBm noise.
 * Uses unrolled constant array indices for rock-solid WebGL1/WebGL2 portability.
 */
const GLSL_GROUND_AND_NOISE = /* glsl */ `
uniform float uGroundOffsets[13];

float sampleGroundOffset(float x) {
  float t = clamp((x + 54.0) / 108.0, 0.0, 1.0) * 12.0;
  float res = uGroundOffsets[0];
  res = (t >= 0.0  && t < 1.0)  ? mix(uGroundOffsets[0],  uGroundOffsets[1],  smoothstep(0.0, 1.0, t))        : res;
  res = (t >= 1.0  && t < 2.0)  ? mix(uGroundOffsets[1],  uGroundOffsets[2],  smoothstep(0.0, 1.0, t - 1.0))  : res;
  res = (t >= 2.0  && t < 3.0)  ? mix(uGroundOffsets[2],  uGroundOffsets[3],  smoothstep(0.0, 1.0, t - 2.0))  : res;
  res = (t >= 3.0  && t < 4.0)  ? mix(uGroundOffsets[3],  uGroundOffsets[4],  smoothstep(0.0, 1.0, t - 3.0))  : res;
  res = (t >= 4.0  && t < 5.0)  ? mix(uGroundOffsets[4],  uGroundOffsets[5],  smoothstep(0.0, 1.0, t - 4.0))  : res;
  res = (t >= 5.0  && t < 6.0)  ? mix(uGroundOffsets[5],  uGroundOffsets[6],  smoothstep(0.0, 1.0, t - 5.0))  : res;
  res = (t >= 6.0  && t < 7.0)  ? mix(uGroundOffsets[6],  uGroundOffsets[7],  smoothstep(0.0, 1.0, t - 6.0))  : res;
  res = (t >= 7.0  && t < 8.0)  ? mix(uGroundOffsets[7],  uGroundOffsets[8],  smoothstep(0.0, 1.0, t - 7.0))  : res;
  res = (t >= 8.0  && t < 9.0)  ? mix(uGroundOffsets[8],  uGroundOffsets[9],  smoothstep(0.0, 1.0, t - 8.0))  : res;
  res = (t >= 9.0  && t < 10.0) ? mix(uGroundOffsets[9],  uGroundOffsets[10], smoothstep(0.0, 1.0, t - 9.0))  : res;
  res = (t >= 10.0 && t < 11.0) ? mix(uGroundOffsets[10], uGroundOffsets[11], smoothstep(0.0, 1.0, t - 10.0)) : res;
  res = (t >= 11.0)             ? mix(uGroundOffsets[11], uGroundOffsets[12], smoothstep(0.0, 1.0, t - 11.0)) : res;
  return res;
}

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

float fbm2(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  v += a * vnoise(p);
  p = p * 2.04 + vec2(7.1, 3.7);
  a *= 0.5;
  v += a * vnoise(p);
  return v;
}

float fbm4(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  v += a * vnoise(p);
  p = p * 2.02 + vec2(11.3, 5.7);
  a *= 0.5;
  v += a * vnoise(p);
  p = p * 2.05 + vec2(3.9, 13.1);
  a *= 0.5;
  v += a * vnoise(p);
  p = p * 2.03 + vec2(17.2, 2.3);
  a *= 0.5;
  v += a * vnoise(p);
  return v;
}
`;

/**
 * Layer 1 vertex shader: sculpts a wide PlaneGeometry into a terrain-hugging,
 * forward-curling powder snow avalanche (PSA) density-current head with
 * Rayleigh-Taylor Lobes & Clefts and Kelvin-Helmholtz boiling billows.
 */
const CLOUD_VERTEX_SHADER = /* glsl */ `
uniform float uTime;
uniform float uFlowPhase;
uniform float uIntensity;
uniform float uSlopeGrade;
uniform float uShellLayer; // 0.0 = dense inner core, 1.0 = outer aerosol veil

varying vec2 vUv;
varying float vLobeMask;
varying float vCleftAO;
varying float vCrestHeight;
varying float vShellDepth;
varying float vFogDepth;
varying vec3 vWorldNormal;
varying vec3 vWorldPos;

${GLSL_GROUND_AND_NOISE}

void main() {
  vUv = uv;

  // Plane was rotated PI around Y so front face aims toward -Z (the player).
  float widthScale = mix(1.0, 1.07, uShellLayer);
  float x = position.x * widthScale;
  float xn = clamp(x / 58.0, -1.0, 1.0); // -1..1
  float yn = uv.y;                        // 0 (ground) .. 1 (top crown)

  // Wrap cleanly up valley walls and settle into chutes via sampled terrain profile
  float groundY = sampleGroundOffset(x);

  // Arch profile: tallest boiling head across center, tapering naturally into flanks
  float archProfile = 1.0 - pow(abs(xn), 2.15) * 0.48;
  float heightScale = mix(1.0, 1.17, uShellLayer);
  float baseHeight = 33.5 * heightScale * archProfile;

  // Rayleigh-Taylor Lobes & Clefts: bold bulbous central & flanking fingers + deep V-clefts
  float phaseShift = uFlowPhase * 0.16 + uShellLayer * 0.9;
  float lobeWaveA = abs(cos(xn * 9.4 + sin(xn * 3.1 + phaseShift) * 0.42 + uTime * 0.24));
  float lobeWaveB = abs(cos(xn * 17.2 - uFlowPhase * 0.12 + 0.8));
  float lobeShape = pow(lobeWaveA, 0.56) * 0.72 + pow(lobeWaveB, 0.65) * 0.28;
  // Center lobes surge slightly bolder than outer wing flanks
  float centerBias = 1.0 - xn * xn * 0.52;
  float lobeFactor = lobeShape * centerBias;

  // Deep cleft indentation mask (1.0 in deep V-clefts, 0.0 on protruding lobes)
  float cleftMask = clamp((1.0 - lobeShape) * (1.0 - xn * xn * 0.35), 0.0, 1.0);

  // Animated boiling displacement scrolling downward/forward over the cloud front
  vec2 boilUv = vec2(x * 0.048 + uShellLayer * 1.9, yn * 2.1 - uFlowPhase * 0.58);
  float boilN = fbm2(boilUv);
  float rollWave = sin(yn * 8.4 - uFlowPhase * 1.95 + x * 0.11 + uShellLayer * 1.4);
  float boilAmp = (0.75 + uIntensity * 0.45) * mix(1.0, 1.32, uShellLayer);

  // Sculpted height with boiling lobes at top crown
  float yLocal = yn * baseHeight - 2.6;
  yLocal += lobeFactor * (3.2 + yn * 5.8) * (0.85 + boilN * 0.35);
  yLocal += (boilN - 0.5) * 5.8 * boilAmp * (0.28 + yn * 0.85);
  yLocal += rollWave * 1.25 * boilAmp * yn;

  // Enveloping horseshoe bend: center surges forward (-Z), flanks sweep back (+Z)
  // giving rich 3D volume from both look-back intro AND 180-degree side whip swing!
  float horseshoeZ = xn * xn * 20.5;
  // Gravity-current overhanging nose: lower toe pushes forward, mid-belly bulges,
  // top crest curls strongly forward toward -Z like a breaking snow tsunami
  float overhangZ = -sin(yn * 2.15) * 7.8 - smoothstep(0.42, 0.96, yn) * 5.8;
  float crestCurlDrop = smoothstep(0.84, 1.0, yn) * 2.8;
  yLocal -= crestCurlDrop * (0.65 + lobeFactor * 0.55);

  float lobeSurgeZ = -lobeFactor * (8.5 + (1.0 - yn * 0.35) * 4.2) * (0.78 + uIntensity * 0.38);
  float shellZOff = mix(1.4, -3.9, uShellLayer);
  float billowZ = -(boilN - 0.4) * 5.6 * boilAmp - rollWave * 1.95 * boilAmp;

  float zLocal = horseshoeZ + overhangZ + lobeSurgeZ + shellZOff + billowZ;
  // Subtle forward lateral spread of bursting billows near top & outer flanks
  float xSpread = xn * (boilN - 0.45) * 4.2 * yn + sin(yn * 4.5 + uFlowPhase * 1.2 + xn * 6.0) * 0.9 * boilAmp;
  float xLocal = x + xSpread;

  // Match the downhill slope grade under the overhanging front nose
  float slopeY = zLocal * uSlopeGrade;
  vec3 displaced = vec3(xLocal, groundY + yLocal + slopeY, zLocal);

  // Smooth analytic surface normal bias (facing -Z & slightly upward for sky bounce,
  // curving outward along horseshoe flanks and across each lobe/cleft wall)
  float lobeSlopeX = -sin(xn * 9.4 + uTime * 0.24) * 0.55;
  vec3 approxN = normalize(vec3(
    -xn * 0.42 + lobeSlopeX,
    0.36 + yn * 0.52 + rollWave * 0.14,
    -0.86 + smoothstep(0.75, 1.0, yn) * 0.28
  ));
  vWorldNormal = normalize(mat3(modelMatrix) * approxN);

  vLobeMask = lobeFactor;
  vCleftAO = cleftMask;
  vCrestHeight = clamp(yn + lobeFactor * 0.24 - cleftMask * 0.18, 0.0, 1.0);
  vShellDepth = uShellLayer;

  vec4 worldPosition = modelMatrix * vec4(displaced, 1.0);
  vWorldPos = worldPosition.xyz;
  vec4 mvPosition = viewMatrix * worldPosition;
  vFogDepth = -mvPosition.z;
  gl_Position = projectionMatrix * mvPosition;
}
`;

/**
 * Layer 1 fragment shader: physical powder-snow aerosol lighting with domain-warped
 * 4-octave fBm billowing turbulence, deep glacial-blue cleft shadows, backlit
 * silver-lining scattering, soft feathered borders (zero hard edges!), and fog blend.
 */
const CLOUD_FRAGMENT_SHADER = /* glsl */ `
uniform float uTime;
uniform float uFlowPhase;
uniform float uIntensity;
uniform float uShellLayer;
uniform float uOpacityScale;
uniform vec3 uSunDir;
uniform vec3 uFogColor;
uniform float uFogDensity;

varying vec2 vUv;
varying float vLobeMask;
varying float vCleftAO;
varying float vCrestHeight;
varying float vShellDepth;
varying float vFogDepth;
varying vec3 vWorldNormal;
varying vec3 vWorldPos;

${GLSL_GROUND_AND_NOISE}

void main() {
  float xn = (vUv.x - 0.5) * 2.0; // -1..1
  float yn = vUv.y;               // 0..1

  // Continuous rolling vortex UV advection driven by real integrated flowPhase
  float scrollY = uFlowPhase * mix(0.68, 0.86, uShellLayer);
  vec2 baseUv = vec2(vUv.x * 5.2 + uShellLayer * 1.73, yn * 2.75 - scrollY);

  // Domain-warped 4-octave fBm for turbulent powder-cloud density & fine wisps
  vec2 warp = vec2(
    fbm2(baseUv * 0.85 + vec2(uTime * 0.08, -scrollY * 0.35)),
    fbm2(baseUv * 0.85 + vec2(4.7, 2.3 - scrollY * 0.25))
  ) - 0.5;
  vec2 warpedUv = baseUv + warp * mix(0.62, 0.92, uShellLayer);
  float nMain = fbm4(warpedUv);
  float nFine = fbm2(warpedUv * 2.7 + vec2(-uTime * 0.14, -scrollY * 0.85));

  // Finite-difference normal perturbation for rich 3D billowing self-relief
  float eps = 0.06;
  float nxSample = fbm2(warpedUv + vec2(eps, 0.0)) - nMain;
  float nySample = fbm2(warpedUv + vec2(0.0, eps)) - nMain;
  vec3 N = normalize(vWorldNormal + vec3(-nxSample * 3.1, -nySample * 3.4, 0.0));
  vec3 sunD = normalize(uSunDir);
  vec3 viewDir = normalize(cameraPosition - vWorldPos);

  // Soft aerosol density profile — thick opaque core, airy billowing wisps at crest
  float density = nMain * 0.72 + nFine * 0.28 + vLobeMask * 0.26 - vCleftAO * 0.16;
  density = clamp(density + (1.0 - yn) * 0.28 - uShellLayer * 0.18, 0.0, 1.0);

  // Border feathering: NO rectangular plane edges ever visible!
  float sideFeather = 1.0 - smoothstep(0.62, 0.985, abs(xn) + (0.5 - nMain) * 0.20);
  // Top edge dissolves organically into turbulent cloud tendrils
  float topThreshold = 0.56 + vLobeMask * 0.14 - (0.5 - nMain) * 0.26;
  float topFeather = 1.0 - smoothstep(topThreshold, 0.995, yn);
  // Gentle bottom edge fade so the cloud blends cleanly into the basal surge skirt
  float botFeather = smoothstep(0.0, 0.08, yn);

  float coreAlpha = mix(
    smoothstep(0.14, 0.54, density) * 0.96,
    smoothstep(0.24, 0.74, density) * 0.66,
    uShellLayer
  );
  float alpha = coreAlpha * sideFeather * topFeather * botFeather * uOpacityScale;
  if (alpha < 0.008) discard;

  // Physical powder-snow aerosol lighting palette:
  // Deep cold glacial-blue cleft shadows -> crisp alpine steel-blue -> bright sunlit snow crest
  vec3 deepCleftCol = vec3(0.149, 0.302, 0.471);  // #264d78
  vec3 midCloudCol  = vec3(0.361, 0.573, 0.769);  // #5c92c4
  vec3 litSnowCol   = vec3(0.933, 0.965, 1.000);  // #eef6ff

  // Balanced wrap diffuse + strong zenith sky bounce so avalanche never turns flat/muddy
  // regardless of time-of-day sun azimuth
  float ndl = dot(N, sunD);
  float wrapDiff = clamp((ndl + 0.65) / 1.65, 0.0, 1.0);
  float skyBounce = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
  float sunFrontBoost = clamp(0.42 + max(sunD.y, 0.0) * 0.35, 0.0, 0.85);

  float billowLight = clamp(
    vCrestHeight * 0.54 +
    nMain * 0.34 +
    wrapDiff * 0.30 * sunFrontBoost +
    skyBounce * 0.18 -
    vCleftAO * 0.46 -
    (1.0 - yn) * 0.18 +
    uShellLayer * 0.14,
    0.0,
    1.0
  );

  // Smooth 3-stop snow cloud color ramp
  vec3 col = mix(deepCleftCol, midCloudCol, smoothstep(0.06, 0.48, billowLight));
  col = mix(col, litSnowCol, smoothstep(0.42, 0.90, billowLight));

  // Subtle backlit silver-lining rim scattering on thin aerosol edges
  float rimEdge = pow(clamp(1.0 - density, 0.0, 1.0), 2.0);
  float backLight = pow(clamp(dot(-viewDir, sunD) * 0.5 + 0.5, 0.0, 1.0), 2.0);
  float crestGlow = smoothstep(0.45, 0.95, yn) * (0.45 + 0.55 * backLight);
  col += vec3(0.90, 0.96, 1.0) * rimEdge * (0.20 + crestGlow * 0.34 + uIntensity * 0.08);

  // Slight warm-cool contrast tint inside deepest inner rolling pockets when looming close
  col *= mix(0.92, 1.06, clamp(nFine * 0.8 + yn * 0.4, 0.0, 1.0));

  // Exponential scene fog matching main.js FogExp2
  float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  col = mix(col, uFogColor, clamp(fogFactor * 0.88, 0.0, 0.92));

  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.98));
}
`;

/**
 * Layer 3a: Ground-hugging basal dense granular surge skirt rushing along the slope
 * ahead of the main cloud face, sculpted by the exact same terrain offset profile.
 */
const SKIRT_VERTEX_SHADER = /* glsl */ `
uniform float uSlopeGrade;
varying vec2 vUv;
varying float vFogDepth;

${GLSL_GROUND_AND_NOISE}

void main() {
  vUv = uv;
  // uv.y = 0 at leading edge (-Z far ahead), uv.y = 1 at base tucked inside cloud toe
  float x = position.x;
  float z = mix(-20.0, 1.5, uv.y);
  float groundY = sampleGroundOffset(x);
  float lift = mix(0.32, 2.8, uv.y * uv.y);
  vec3 pos = vec3(x, groundY + z * uSlopeGrade + lift, z);

  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
  vFogDepth = -mvPos.z;
  gl_Position = projectionMatrix * mvPos;
}
`;

const SKIRT_FRAGMENT_SHADER = /* glsl */ `
uniform float uFlowPhase;
uniform float uIntensity;
uniform float uOpacityScale;
uniform vec3 uFogColor;
uniform float uFogDensity;

varying vec2 vUv;
varying float vFogDepth;

${GLSL_GROUND_AND_NOISE}

void main() {
  float xn = (vUv.x - 0.5) * 2.0;
  // Rush rapidly toward the leading edge (-Z)
  vec2 st = vec2(vUv.x * 7.5, vUv.y * 2.6 + uFlowPhase * 1.15);
  float n1 = fbm2(st);
  float n2 = vnoise(st * 3.1 + vec2(0.0, uFlowPhase * 1.7));
  float streak = n1 * 0.68 + n2 * 0.32;

  float sideFade = 1.0 - smoothstep(0.58, 0.98, abs(xn) + (0.5 - n1) * 0.16);
  float leadFade = smoothstep(0.0, 0.52, vUv.y + (n1 - 0.45) * 0.32);
  float backFade = 1.0 - smoothstep(0.84, 1.0, vUv.y);
  float alpha = streak * sideFade * leadFade * backFade * (0.48 + uIntensity * 0.24) * uOpacityScale;
  if (alpha < 0.01) discard;

  // Cooler glacier-blue tucked near the cloud toe, bright white-out spray at the leading lip
  vec3 col = mix(vec3(0.86, 0.94, 1.0), vec3(0.36, 0.57, 0.78), smoothstep(0.25, 0.95, vUv.y));
  float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  col = mix(col, uFogColor, clamp(fogFactor * 0.85, 0.0, 0.9));

  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.78));
}
`;

/**
 * Creates a small irregular gritty snow/ice clod geometry (NO smooth giant spheres/dodecahedrons).
 */
function createIrregularClodGeometry() {
  const geo = new THREE.IcosahedronGeometry(1.0, 1);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const j = 0.72 + hash3(x * 4.3, y * 3.7, z * 5.1) * 0.52;
    const flatten = 0.78 + hash3(x * 1.9, z * 2.3, y * 1.5) * 0.32;
    pos.setXYZ(i, x * j, y * j * flatten, z * j * 0.95);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Physically-grounded powder snow avalanche (PSA) two-phase flow system.
 * Combines:
 *  - Layer 1: Dual stacked custom-GLSL volumetric Lobes & Clefts surge clouds
 *  - Layer 2: 42 pooled Kelvin-Helmholtz rolling fractal cloud billow sprites
 *  - Layer 3: Basal ground-hugging surge skirt + 24 small tumbling snow/ice clods
 *  - Layer 4: 150 hurricane windblast spindrift spray streaks
 */
export class Avalanche {
  constructor(scene, terrain, course) {
    this.scene = scene;
    this.terrain = terrain;
    this.course = course;

    this.graphicsMode = 'enhanced';
    this.visible = true;
    this.z = 48;
    this.gap = 48;
    this.prevGap = 48;
    this.intensity = 0.49;
    this.time = 0;
    this.introTime = 0;
    this.flowSpeed = 1.65;
    this.flowPhase = 0;

    this._currentX = 0;
    this._currentY = 0;
    this._currentYaw = 0;
    this._slopeGrade = this.terrain?.map?.slopeGrade ?? WORLD.SLOPE_GRADE;
    this._initialized = false;

    this._sunDir = new THREE.Vector3(-0.35, 0.72, 0.6).normalize();
    this._fogColor = new THREE.Color(0x9ed0f0);
    this._fogDensity = 0.0022;

    // Terrain-hugging lateral offsets sampled across -54m..+54m (13 columns)
    this._groundOffsets = new Float32Array(GROUND_SAMPLE_COUNT);
    this._groundTargets = new Float32Array(GROUND_SAMPLE_COUNT);

    // Pre-allocated scratch objects (zero per-frame heap allocations)
    this._tmpMat4 = new THREE.Matrix4();
    this._tmpPos = new THREE.Vector3();
    this._tmpQuat = new THREE.Quaternion();
    this._tmpEuler = new THREE.Euler();
    this._tmpScale = new THREE.Vector3();

    this.group = new THREE.Group();
    this.group.name = 'avalanche_wall';
    this.group.frustumCulled = false;

    this._geometries = [];
    this._materials = [];
    this._textures = [];

    this._cloudTex = createTurbulentCloudTexture();
    this._textures.push(this._cloudTex);

    this._buildVolumetricCloudShells();
    this._buildKelvinHelmholtzBillows();
    this._buildBasalSkirtAndClods();
    this._buildSpindriftStreaks();

    this.setGraphicsMode('enhanced');
    this.scene.add(this.group);
  }

  /**
   * Fast CPU interpolation matching the shader's uGroundOffsets[13] profile.
   */
  _sampleGroundOffsetLocal(localX) {
    const t = clamp((localX + GROUND_HALF_SPAN) / (GROUND_HALF_SPAN * 2.0), 0.0, 1.0) * (GROUND_SAMPLE_COUNT - 1);
    const i0 = Math.min(GROUND_SAMPLE_COUNT - 2, Math.floor(t));
    const f = t - i0;
    const s = f * f * (3.0 - 2.0 * f);
    return this._groundOffsets[i0] + (this._groundOffsets[i0 + 1] - this._groundOffsets[i0]) * s;
  }

  _buildVolumetricCloudShells() {
    const cloudGeo = new THREE.PlaneGeometry(116, 36, 72, 28);
    // Rotate PI around Y so front normals point toward -Z (facing the player)
    cloudGeo.rotateY(Math.PI);
    this._geometries.push(cloudGeo);

    this._shellMats = [];
    for (let layer = 0; layer < 2; layer++) {
      const mat = new THREE.ShaderMaterial({
        vertexShader: CLOUD_VERTEX_SHADER,
        fragmentShader: CLOUD_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        uniforms: {
          uTime: { value: 0 },
          uFlowPhase: { value: 0 },
          uIntensity: { value: this.intensity },
          uSlopeGrade: { value: this._slopeGrade },
          uShellLayer: { value: layer },
          uOpacityScale: { value: 1.0 },
          uSunDir: { value: this._sunDir.clone() },
          uFogColor: { value: this._fogColor.clone() },
          uFogDensity: { value: this._fogDensity },
          uGroundOffsets: { value: this._groundOffsets },
        },
      });
      this._materials.push(mat);
      this._shellMats.push(mat);

      const mesh = new THREE.Mesh(cloudGeo, mat);
      mesh.name = layer === 0 ? 'avalanche_cloud_core' : 'avalanche_cloud_veil';
      mesh.frustumCulled = false;
      mesh.renderOrder = layer === 0 ? 1 : 2;
      this.group.add(mesh);
    }
  }

  _buildKelvinHelmholtzBillows() {
    this._billows = new Array(BILLOW_POOL_ENHANCED);
    this._activeBillowCount = BILLOW_POOL_ENHANCED;
    this._billowOpacityScale = 1.0;

    // 6 lobe emitter zones across the horseshoe width for cohesive eruption clusters
    const lobeAnchors = [-41, -24, -8.5, 8.5, 24, 41];

    for (let i = 0; i < BILLOW_POOL_ENHANCED; i++) {
      const isUpper = i % 3 !== 0; // 2/3 bright upper billows, 1/3 cool lower/inner shadows
      const baseColor = isUpper
        ? new THREE.Color().setRGB(
            0.90 + hash3(i, 1.1, 2.3) * 0.10,
            0.94 + hash3(i, 2.2, 3.4) * 0.06,
            1.0
          )
        : new THREE.Color().setRGB(
            0.34 + hash3(i, 4.1, 1.9) * 0.24,
            0.54 + hash3(i, 5.2, 2.8) * 0.22,
            0.74 + hash3(i, 6.3, 3.7) * 0.18
          );

      const mat = new THREE.SpriteMaterial({
        map: this._cloudTex,
        color: baseColor,
        transparent: true,
        opacity: 0.0,
        depthWrite: false,
        rotation: hash3(i, 7.7, 1.2) * Math.PI * 2,
      });
      this._materials.push(mat);

      const sprite = new THREE.Sprite(mat);
      sprite.frustumCulled = false;
      sprite.renderOrder = isUpper ? 4 : 3;
      this.group.add(sprite);

      const anchorX = lobeAnchors[i % lobeAnchors.length];
      const baseX = anchorX + (hash3(i, 3.4, 8.1) - 0.5) * 14.0;
      const xn = clamp(baseX / 54.0, -1, 1);
      const arch = 1.0 - xn * xn * 0.44;

      this._billows[i] = {
        sprite,
        mat,
        isUpper,
        baseX,
        xn,
        baseY: (isUpper ? 13.0 + hash3(i, 2.7, 5.5) * 11.5 : 4.5 + hash3(i, 6.1, 4.2) * 8.5) * arch,
        baseZ: xn * xn * 18.0 - (isUpper ? 5.2 : 7.8) + (hash3(i, 8.3, 1.6) - 0.5) * 4.5,
        baseSize: (isUpper ? 11.5 : 13.0) + hash3(i, 5.9, 9.1) * 7.5,
        arcLift: (isUpper ? 9.5 : 6.0) + hash3(i, 1.4, 7.3) * 6.5,
        surgeForward: (isUpper ? 11.0 : 15.0) + hash3(i, 4.8, 3.1) * 9.0,
        driftX: (hash3(i, 9.2, 2.4) - 0.5) * 7.0,
        life: i / BILLOW_POOL_ENHANCED,
        speed: 0.24 + hash3(i, 3.9, 6.7) * 0.20,
        spinDir: baseX < 0 ? 1 : -1,
        spinSpeed: 0.38 + hash3(i, 7.2, 8.8) * 0.55,
        baseOpacity: isUpper ? 0.42 + hash3(i, 2.1, 4.4) * 0.20 : 0.36 + hash3(i, 6.5, 1.3) * 0.18,
      };
    }
  }

  _buildBasalSkirtAndClods() {
    // Ground-hugging white-out surge skirt
    const skirtGeo = new THREE.PlaneGeometry(110, 12, 48, 2);
    // Rotate flat along X-Z plane (front side up)
    skirtGeo.rotateX(-Math.PI / 2);
    this._geometries.push(skirtGeo);

    this._skirtMat = new THREE.ShaderMaterial({
      vertexShader: SKIRT_VERTEX_SHADER,
      fragmentShader: SKIRT_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uFlowPhase: { value: 0 },
        uIntensity: { value: this.intensity },
        uSlopeGrade: { value: this._slopeGrade },
        uOpacityScale: { value: 1.0 },
        uFogColor: { value: this._fogColor.clone() },
        uFogDensity: { value: this._fogDensity },
        uGroundOffsets: { value: this._groundOffsets },
      },
    });
    this._materials.push(this._skirtMat);

    const skirtMesh = new THREE.Mesh(skirtGeo, this._skirtMat);
    skirtMesh.name = 'avalanche_basal_skirt';
    skirtMesh.frustumCulled = false;
    skirtMesh.renderOrder = 2;
    this.group.add(skirtMesh);

    // 24 small gritty irregular snow & ice clods (InstancedMesh, only 2 draw calls!)
    const clodGeo = createIrregularClodGeometry();
    this._geometries.push(clodGeo);

    const snowClodMat = new THREE.MeshStandardMaterial({
      color: 0xe6f3ff,
      emissive: new THREE.Color(0x284b73),
      emissiveIntensity: 0.22,
      roughness: 0.86,
      metalness: 0.02,
      flatShading: true,
    });
    const iceClodMat = new THREE.MeshStandardMaterial({
      color: 0x6298cc,
      emissive: new THREE.Color(0x1f4978),
      emissiveIntensity: 0.30,
      roughness: 0.42,
      metalness: 0.12,
      flatShading: true,
    });
    this._materials.push(snowClodMat, iceClodMat);

    this._snowClodCount = 16;
    this._iceClodCount = CLOD_COUNT - this._snowClodCount;
    this._snowClods = new THREE.InstancedMesh(clodGeo, snowClodMat, this._snowClodCount);
    this._iceClods = new THREE.InstancedMesh(clodGeo, iceClodMat, this._iceClodCount);
    this._snowClods.frustumCulled = false;
    this._iceClods.frustumCulled = false;
    this.group.add(this._snowClods, this._iceClods);

    this._clods = new Array(CLOD_COUNT);
    for (let i = 0; i < CLOD_COUNT; i++) {
      const isIce = i >= this._snowClodCount;
      const laneX = ((i + 0.5) / CLOD_COUNT - 0.5) * 84.0 + (hash3(i, 4.1, 7.2) - 0.5) * 5.0;
      const s = 0.35 + hash3(i, 2.3, 9.4) * 0.70; // realistic 0.35..1.05m debris
      this._clods[i] = {
        isIce,
        instIdx: isIce ? i - this._snowClodCount : i,
        laneX,
        driftX: (hash3(i, 8.1, 1.5) - 0.5) * 3.8,
        phase: hash3(i, 6.2, 3.7),
        speed: 0.48 + hash3(i, 1.8, 5.4) * 0.38,
        reachZ: 10.5 + hash3(i, 7.6, 2.9) * 8.5,
        bounceAmp: 0.55 + hash3(i, 3.2, 6.1) * 1.45,
        bounceFreq: 1.8 + hash3(i, 9.0, 4.6) * 1.6,
        scaleX: s * (0.85 + hash3(i, 1.2, 8.3) * 0.40),
        scaleY: s * (0.68 + hash3(i, 5.5, 2.1) * 0.42),
        scaleZ: s * (0.82 + hash3(i, 3.8, 7.7) * 0.42),
        rotX: 0,
        rotY: 0,
        rotZ: 0,
        spinX: 3.8 + hash3(i, 2.9, 4.3) * 5.2,
        spinY: (hash3(i, 6.4, 8.1) - 0.5) * 5.0,
        spinZ: (hash3(i, 7.1, 3.5) - 0.5) * 4.8,
      };
    }
  }

  _buildSpindriftStreaks() {
    const positions = new Float32Array(SPINDRIFT_COUNT * 2 * 3);
    const colors = new Float32Array(SPINDRIFT_COUNT * 2 * 3);

    this._driftX = new Float32Array(SPINDRIFT_COUNT);
    this._driftYOff = new Float32Array(SPINDRIFT_COUNT);
    this._driftZ = new Float32Array(SPINDRIFT_COUNT);
    this._driftSpeed = new Float32Array(SPINDRIFT_COUNT);
    this._driftLen = new Float32Array(SPINDRIFT_COUNT);
    this._driftPhase = new Float32Array(SPINDRIFT_COUNT);

    for (let i = 0; i < SPINDRIFT_COUNT; i++) {
      this._driftX[i] = (hash3(i, 1.7, 8.3) - 0.5) * 86.0;
      this._driftYOff[i] = 0.25 + hash3(i, 3.1, 5.9) * 3.8;
      this._driftZ[i] = 8.0 + hash3(i, 6.4, 2.2) * 26.0; // leading 8..34m ahead (-Z)
      this._driftSpeed[i] = 28.0 + hash3(i, 4.5, 9.7) * 34.0;
      this._driftLen[i] = 1.6 + hash3(i, 8.8, 1.4) * 3.4;
      this._driftPhase[i] = hash3(i, 2.6, 7.1) * Math.PI * 2;

      const cIdx = i * 6;
      // Head (forward -Z): bright icy white spray
      colors[cIdx] = 0.94;
      colors[cIdx + 1] = 0.98;
      colors[cIdx + 2] = 1.0;
      // Tail (back +Z): soft glacial fade
      colors[cIdx + 3] = 0.42;
      colors[cIdx + 4] = 0.68;
      colors[cIdx + 5] = 0.92;
    }

    const geo = new THREE.BufferGeometry();
    this._spindriftPosAttr = new THREE.BufferAttribute(positions, 3);
    this._spindriftPosAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('position', this._spindriftPosAttr);
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    this._geometries.push(geo);

    this._spindriftMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.46,
      depthWrite: false,
    });
    this._materials.push(this._spindriftMat);

    this._spindriftLines = new THREE.LineSegments(geo, this._spindriftMat);
    this._spindriftLines.name = 'avalanche_spindrift';
    this._spindriftLines.frustumCulled = false;
    this._spindriftLines.renderOrder = 5;
    this.group.add(this._spindriftLines);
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
    const blend = snap ? 1.0 : 1.0 - Math.exp(-7.5 * dt);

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

  _updateBillows(dt, animIntensity) {
    const active = this._activeBillowCount;
    const speedMul = (0.72 + this.flowSpeed * 0.28) * (0.85 + animIntensity * 0.35);

    for (let i = 0; i < this._billows.length; i++) {
      const b = this._billows[i];
      if (i >= active) {
        b.sprite.visible = false;
        continue;
      }
      b.sprite.visible = true;

      b.life += b.speed * speedMul * dt;
      if (b.life >= 1.0) b.life -= Math.floor(b.life);

      const t = b.life;
      const easeOut = 1.0 - (1.0 - t) * (1.0 - t);
      const groundY = this._sampleGroundOffsetLocal(b.baseX);

      // Erupt upward from the lobe crest, arc forward (-Z), expand 1.0->2.1x, fade gently
      const x = b.baseX + b.driftX * t + Math.sin(this.time * 1.4 + i) * 1.4 * t;
      const z = b.baseZ - easeOut * b.surgeForward;
      const y = groundY + b.baseY + Math.sin(t * Math.PI * 0.88) * b.arcLift + z * this._slopeGrade;

      const scale = b.baseSize * (1.0 + t * 1.10);
      b.sprite.position.set(x, y, z);
      b.sprite.scale.set(scale * 1.12, scale * 0.94, 1.0);

      b.mat.rotation += b.spinDir * b.spinSpeed * (0.7 + animIntensity * 0.6) * dt;
      const fade = Math.sin(t * Math.PI);
      b.mat.opacity = b.baseOpacity * fade * this._billowOpacityScale * (0.78 + animIntensity * 0.34);
    }
  }

  _updateClods(dt, animIntensity) {
    const speedMul = 0.78 + this.flowSpeed * 0.26 + animIntensity * 0.42;

    for (let i = 0; i < CLOD_COUNT; i++) {
      const c = this._clods[i];
      c.phase += c.speed * speedMul * dt;
      if (c.phase >= 1.0) c.phase -= Math.floor(c.phase);

      const t = c.phase;
      const x = c.laneX + c.driftX * t;
      const xn = clamp(x / 54.0, -1.0, 1.0);
      const zBase = xn * xn * 17.0 - 2.0;
      const z = zBase - t * c.reachZ;
      const groundY = this._sampleGroundOffsetLocal(x);

      // Bounce low along the terrain contour right at the toe of the lobes
      const hop = Math.abs(Math.sin(t * Math.PI * c.bounceFreq)) * c.bounceAmp * (1.0 - t * 0.45);
      const y = groundY + z * this._slopeGrade + hop + c.scaleY * 0.42;

      c.rotX -= c.spinX * speedMul * dt;
      c.rotY += c.spinY * dt;
      c.rotZ += c.spinZ * dt;

      this._tmpPos.set(x, y, z);
      this._tmpEuler.set(c.rotX, c.rotY, c.rotZ);
      this._tmpQuat.setFromEuler(this._tmpEuler);
      this._tmpScale.set(c.scaleX, c.scaleY, c.scaleZ);
      this._tmpMat4.compose(this._tmpPos, this._tmpQuat, this._tmpScale);

      if (c.isIce) {
        this._iceClods.setMatrixAt(c.instIdx, this._tmpMat4);
      } else {
        this._snowClods.setMatrixAt(c.instIdx, this._tmpMat4);
      }
    }

    this._snowClods.instanceMatrix.needsUpdate = true;
    this._iceClods.instanceMatrix.needsUpdate = true;
  }

  _updateSpindrift(dt, animIntensity) {
    const arr = this._spindriftPosAttr.array;
    const speedMul = 0.72 + animIntensity * 1.15;
    const lenMul = 0.85 + animIntensity * 1.25;
    const activeStreaks = this.graphicsMode === 'enhanced' ? SPINDRIFT_COUNT : 92;

    for (let i = 0; i < SPINDRIFT_COUNT; i++) {
      const idx = i * 6;
      if (i >= activeStreaks) {
        arr[idx] = arr[idx + 1] = arr[idx + 2] = 0;
        arr[idx + 3] = arr[idx + 4] = arr[idx + 5] = 0;
        continue;
      }

      let distAhead = this._driftZ[i] + this._driftSpeed[i] * speedMul * dt;
      if (distAhead > 34.0) {
        distAhead = 8.0 + (distAhead - 34.0) % 26.0;
      }
      this._driftZ[i] = distAhead;

      const x = this._driftX[i] + Math.sin(this.time * 2.4 + this._driftPhase[i]) * 1.6;
      const xn = clamp(x / 54.0, -1.0, 1.0);
      const zHead = -(distAhead - xn * xn * 10.5);
      const len = this._driftLen[i] * lenMul;
      const zTail = zHead + len;

      const groundY = this._sampleGroundOffsetLocal(x);
      const yBase = groundY + this._driftYOff[i];

      arr[idx] = x;
      arr[idx + 1] = yBase + zHead * this._slopeGrade;
      arr[idx + 2] = zHead;

      arr[idx + 3] = x * 1.006;
      arr[idx + 4] = yBase + zTail * this._slopeGrade + 0.14;
      arr[idx + 5] = zTail;
    }

    this._spindriftPosAttr.needsUpdate = true;
    const baseOp = this.graphicsMode === 'enhanced' ? 0.24 : 0.18;
    this._spindriftMat.opacity = clamp(baseOp + animIntensity * 0.46, 0.15, 0.78);
  }

  _syncShaderUniforms(animIntensity) {
    for (let i = 0; i < this._shellMats.length; i++) {
      const u = this._shellMats[i].uniforms;
      u.uTime.value = this.time;
      u.uFlowPhase.value = this.flowPhase;
      u.uIntensity.value = animIntensity;
      u.uSlopeGrade.value = this._slopeGrade;
      u.uSunDir.value.copy(this._sunDir);
      u.uFogColor.value.copy(this._fogColor);
      u.uFogDensity.value = this._fogDensity;
    }

    const su = this._skirtMat.uniforms;
    su.uFlowPhase.value = this.flowPhase;
    su.uIntensity.value = animIntensity;
    su.uSlopeGrade.value = this._slopeGrade;
    su.uFogColor.value.copy(this._fogColor);
    su.uFogDensity.value = this._fogDensity;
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

  reset(playerZ = 0, startGap = 48) {
    this._slopeGrade = this.terrain?.map?.slopeGrade ?? WORLD.SLOPE_GRADE;
    this.gap = clamp(startGap, 18, 96);
    this.prevGap = this.gap;
    this.z = playerZ + this.gap;
    this.intensity = clamp(1 - (this.gap - 20) / 55, 0, 1);
    this.time = 0;
    this.introTime = 0;
    this.flowSpeed = 1.65;
    this.flowPhase = 0;

    const targetX = typeof this.terrain?.getValleyCenterX === 'function'
      ? this.terrain.getValleyCenterX(this.z)
      : 0;
    const targetY = this._sampleGroundY(targetX, this.z);

    this._currentX = targetX;
    this._currentY = targetY;
    this._initialized = true;
    this.group.position.set(targetX, targetY, this.z);

    const xAhead = typeof this.terrain?.getValleyCenterX === 'function'
      ? this.terrain.getValleyCenterX(this.z - 12)
      : targetX;
    this._currentYaw = Math.atan2(xAhead - targetX, -12) * 0.35;
    this.group.rotation.set(0, this._currentYaw, 0);

    this._updateGroundOffsets(0, true);
    this._syncShaderUniforms(this.intensity);
    this._updateBillows(0, this.intensity);
    this._updateClods(0, this.intensity);
    this._updateSpindrift(0, this.intensity);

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

    this._activeBillowCount = isEnhanced ? BILLOW_POOL_ENHANCED : BILLOW_POOL_CLASSIC;
    this._billowOpacityScale = isEnhanced ? 1.0 : 0.72;

    for (let i = 0; i < this._shellMats.length; i++) {
      this._shellMats[i].uniforms.uOpacityScale.value = isEnhanced ? 1.0 : 0.88;
    }
    this._skirtMat.uniforms.uOpacityScale.value = isEnhanced ? 1.0 : 0.76;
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
    if (typeof this.scene?.fog?.density === 'number') {
      this._fogDensity = this.scene.fog.density;
    }

    this._slopeGrade = this.terrain?.map?.slopeGrade ?? WORLD.SLOPE_GRADE;
    const pZ = playerPos && Number.isFinite(playerPos.z) ? playerPos.z : 0;
    const speed = Number.isFinite(playerSpeed) ? Math.max(0, playerSpeed) : 0;

    if (!this._initialized) {
      this.reset(pZ, this.gap);
    }

    // Distance dynamics: thrilling chase across intro, slow, fast, and crash states
    let targetGap = 48;
    let lerpRate = 1.0;

    if (isIntro) {
      this.introTime += safeDt;
      targetGap = 35 + 8.5 * Math.exp(-this.introTime * 0.24) + Math.sin(this.time * 0.95) * 1.1;
      lerpRate = 1.25;
    } else if (isCrashed) {
      targetGap = 21 + Math.sin(this.time * 2.2) * 1.2;
      lerpRate = 1.9;
    } else if (speed < 18) {
      const t = speed / 18;
      targetGap = 22 + t * 9; // 22..31m menacing surge
      lerpRate = 1.45;
    } else if (speed < 45) {
      const t = (speed - 18) / (45 - 18);
      targetGap = 31 + t * 25; // 31..56m
      lerpRate = 1.05;
    } else {
      const t = clamp((speed - 45) / 30, 0, 1);
      targetGap = 56 + t * 22; // 56..78m pushed back by fast riding
      lerpRate = 0.9;
    }

    this.prevGap = this.gap;
    const gapBlend = 1 - Math.exp(-lerpRate * safeDt);
    this.gap = clamp(this.gap + (targetGap - this.gap) * gapBlend, 18, 96);
    this.z = pZ + this.gap;
    this.intensity = clamp(1 - (this.gap - 20) / 55, 0, 1);

    // Real integrated surge flow velocity & rolling vortex phase
    const closingRate = safeDt > 1e-4 ? clamp((this.prevGap - this.gap) / safeDt, -12, 24) : 0;
    const slopePressure = clamp(this._slopeGrade / 0.215, 0.85, 1.35);
    const animIntensity = isIntro ? Math.max(this.intensity, 0.88) : isCrashed ? Math.max(this.intensity, 0.92) : this.intensity;
    const targetFlowSpeed = (1.15 + animIntensity * 1.55 + Math.max(0, closingRate) * 0.08) * slopePressure;
    this.flowSpeed += (targetFlowSpeed - this.flowSpeed) * (1 - Math.exp(-3.5 * safeDt));
    this.flowPhase += this.flowSpeed * safeDt;

    // Track valley centerline smoothly & hug ground elevation
    const targetX = typeof this.terrain?.getValleyCenterX === 'function'
      ? this.terrain.getValleyCenterX(this.z)
      : 0;
    const targetY = this._sampleGroundY(targetX, this.z);

    const posBlend = 1 - Math.exp(-5.0 * safeDt);
    this._currentX += (targetX - this._currentX) * posBlend;
    this._currentY += (targetY - this._currentY) * (1 - Math.exp(-8.0 * safeDt));
    this.group.position.set(this._currentX, this._currentY, this.z);

    const xAhead = typeof this.terrain?.getValleyCenterX === 'function'
      ? this.terrain.getValleyCenterX(this.z - 12)
      : targetX;
    const targetYaw = Math.atan2(xAhead - targetX, -12) * 0.35;
    this._currentYaw += (targetYaw - this._currentYaw) * posBlend;
    this.group.rotation.y = this._currentYaw;

    // Update 13 terrain-hugging lateral columns & drive all 4 PSA layers
    this._updateGroundOffsets(safeDt, false);
    this._syncShaderUniforms(animIntensity);
    this._updateBillows(safeDt, animIntensity);
    this._updateClods(safeDt, animIntensity);
    this._updateSpindrift(safeDt, animIntensity);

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
