import * as THREE from 'three';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

// Module-level scratch objects (zero per-frame allocations)
const _scratchSunDir = new THREE.Vector3();
const _scratchSunWorld = new THREE.Vector3();
const _scratchSunNdc = new THREE.Vector3();
const _scratchCamFwd = new THREE.Vector3();
const _scratchQuat = new THREE.Quaternion();
const _scratchColor = new THREE.Color();
const _scratchMistColor = new THREE.Color();
const _upAxis = new THREE.Vector3(0, 1, 0);
const _defaultMistTint = new THREE.Color(0xcde2f7);

function clamp(v, min, max) {
  return v < min ? min : (v > max ? max : v);
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function seededRand(seed) {
  let s = (seed >>> 0) || 1;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ============================================================================
// Screen-Space Crepuscular God-Rays ShaderPass (WebGL1 & WebGL2 Safe)
// ============================================================================

const GodRaysShader = {
  uniforms: {
    tDiffuse: { value: null },
    uSunScreen: { value: new THREE.Vector2(0.5, 0.72) },
    uSunColor: { value: new THREE.Color(0xffe6bd) },
    uIntensity: { value: 0.28 },
    uTime: { value: 0 },
  },

  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,

  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform vec2 uSunScreen;
    uniform vec3 uSunColor;
    uniform float uIntensity;
    uniform float uTime;

    varying vec2 vUv;

    #define NUM_SAMPLES 9

    // Interleaved gradient noise (static spatially -> zero banding, zero flicker)
    float interleavedGradientNoise(vec2 px) {
      return fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715))));
    }

    void main() {
      vec4 base = texture2D(tDiffuse, vUv);

      if (uIntensity <= 0.0005 || uSunScreen.y < -0.32) {
        gl_FragColor = base;
        return;
      }

      // Early-exit on very dark ground / void pixels
      float baseLuma = dot(base.rgb, vec3(0.2126, 0.7152, 0.0722));
      if (baseLuma < 0.025) {
        gl_FragColor = base;
        return;
      }

      vec2 toSun = uSunScreen - vUv;
      float sunDist = length(toSun * vec2(1.12, 1.0));
      float radialFalloff = smoothstep(1.38, 0.04, sunDist);

      if (radialFalloff <= 0.001) {
        gl_FragColor = base;
        return;
      }

      // Cap ray span slightly for crisp dramatic streaks without edge smear
      float rayLen = length(toSun);
      vec2 stepVec = (rayLen > 0.0001)
        ? (toSun / rayLen) * (min(rayLen, 0.88) / float(NUM_SAMPLES))
        : vec2(0.0);

      float dither = interleavedGradientNoise(gl_FragCoord.xy) - 0.5;
      vec2 sampleUv = vUv + stepVec * (dither * 1.25);

      float illuminationDecay = 1.0;
      float decay = 0.86;
      float weightSum = 0.0;
      vec3 acc = vec3(0.0);

      for (int i = 0; i < NUM_SAMPLES; i++) {
        sampleUv += stepVec;

        float inBounds =
          step(0.0, sampleUv.x) * step(sampleUv.x, 1.0) *
          step(0.0, sampleUv.y) * step(sampleUv.y, 1.0);

        vec2 clampedUv = clamp(sampleUv, vec2(0.002), vec2(0.998));
        vec3 col = texture2D(tDiffuse, clampedUv).rgb;

        float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
        // Clean sky-only threshold so snowy ground never washes out
        float skyMask = smoothstep(0.66, 0.98, luma);

        float w = illuminationDecay * inBounds;
        acc += mix(col, uSunColor, 0.58) * (skyMask * w);
        weightSum += w;
        illuminationDecay *= decay;
      }

      acc /= max(weightSum, 1.0);

      // Delicate slow angular shimmer across ridge-occluded shafts
      float angle = atan(toSun.y, toSun.x);
      float shimmer = 0.92 + 0.08 * sin(angle * 9.0 + uTime * 0.34) * cos(angle * 5.0 - uTime * 0.21);

      vec3 rays = acc * (uIntensity * radialFalloff * shimmer * 1.65);

      // Soft highlight clamp so whites & snow stay crisp and high-contrast
      rays = min(rays, vec3(0.36));
      float headroom = 1.0 - smoothstep(0.72, 1.38, baseLuma) * 0.55;

      gl_FragColor = vec4(base.rgb + rays * headroom, base.a);
    }
  `,
};

/**
 * Creates a WebGL1/2-safe crepuscular god-rays ShaderPass.
 */
export function createGodRaysPass() {
  const pass = new ShaderPass(GodRaysShader);
  pass.renderToScreen = false;
  return pass;
}

/**
 * Updates god-rays pass uniforms from the active camera and sun direction.
 * Zero allocations; smoothly fades to 0 when the sun moves behind camera or off-screen.
 */
export function updateGodRaysUniforms(pass, camera, sunDir, sunColor, baseIntensity, time) {
  if (!pass || !pass.uniforms) return;

  const uniforms = pass.uniforms;
  uniforms.uTime.value = typeof time === 'number' ? time : 0;

  if (!camera || !sunDir || !baseIntensity || baseIntensity <= 0.0005) {
    uniforms.uIntensity.value = 0;
    return;
  }

  _scratchSunDir.copy(sunDir);
  if (_scratchSunDir.lengthSq() < 1e-6) {
    uniforms.uIntensity.value = 0;
    return;
  }
  _scratchSunDir.normalize();

  // Compute forward dot product so rays fade cleanly & skip projection when sun is behind camera
  camera.getWorldDirection(_scratchCamFwd);
  const forwardDot = _scratchCamFwd.dot(_scratchSunDir);
  if (forwardDot <= 0.02) {
    uniforms.uIntensity.value = 0;
    return;
  }
  const facingFade = smoothstep(0.02, 0.38, forwardDot);

  // Project distant point along sun direction into NDC
  _scratchSunWorld.copy(camera.position).addScaledVector(_scratchSunDir, 600);
  _scratchSunNdc.copy(_scratchSunWorld).project(camera);

  const sx = _scratchSunNdc.x * 0.5 + 0.5;
  const sy = _scratchSunNdc.y * 0.5 + 0.5;

  // Fade smoothly as sun leaves the visible screen frustum
  const offX = Math.max(0, Math.abs(sx - 0.5) - 0.46);
  const offY = Math.max(0, Math.abs(sy - 0.5) - 0.46);
  const offDist = Math.hypot(offX, offY);
  const screenFade = 1.0 - smoothstep(0.0, 0.58, offDist);

  // Keep uSunScreen bounded so radial vectors remain numerically crisp
  uniforms.uSunScreen.value.set(clamp(sx, -0.35, 1.35), clamp(sy, -0.35, 1.35));

  if (sunColor !== undefined && sunColor !== null) {
    if (sunColor.isColor) {
      uniforms.uSunColor.value.copy(sunColor);
    } else {
      uniforms.uSunColor.value.set(sunColor);
    }
  }

  const scaled = clamp(baseIntensity, 0, 0.38) * facingFade * screenFade;
  uniforms.uIntensity.value = scaled;
}

// ============================================================================
// 3D Volumetric Sunbeam Shafts & Drifting Alpine Mist Pool
// ============================================================================

const SHAFT_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying float vCamDist;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vec3 toCam = cameraPosition - worldPos.xyz;
    vCamDist = length(toCam);
    vViewDir = toCam / max(vCamDist, 0.001);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const SHAFT_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uTime;
  uniform float uPhase;

  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying float vCamDist;

  void main() {
    // Soft Fresnel edge fade eliminates all hard cone silhouettes
    float ndv = abs(dot(normalize(vNormalW), normalize(vViewDir)));
    float edgeFade = pow(ndv, 1.9);

    // Silky vertical fade top and bottom
    float vFade = smoothstep(0.0, 0.28, vUv.y) * smoothstep(1.0, 0.56, vUv.y);

    // Gentle internal streak modulation for atmospheric dust feel
    float streakA = 0.78 + 0.22 * sin(vUv.x * 18.84955 + uPhase * 2.1);
    float streakB = 0.85 + 0.15 * sin(vUv.y * 7.5 - uTime * 0.42 + uPhase * 3.7);
    float dustPulse = 0.90 + 0.10 * sin(uTime * 0.6 + uPhase * 6.2831);

    // Never clip harshly near camera; melt gently into distant fog
    float nearFade = smoothstep(18.0, 56.0, vCamDist);
    float farFade = 1.0 - smoothstep(260.0, 460.0, vCamDist);

    float alpha = edgeFade * vFade * streakA * streakB * dustPulse * nearFade * farFade * uOpacity;
    if (alpha <= 0.001) discard;

    gl_FragColor = vec4(uColor * alpha, alpha);
  }
`;

const MIST_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying float vCamDist;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vCamDist = length(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const MIST_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uTime;
  uniform float uPhase;

  varying vec2 vUv;
  varying float vCamDist;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm3(vec2 p) {
    float v = 0.0;
    float amp = 0.52;
    v += amp * valueNoise(p);
    p = p * 2.03 + vec2(17.1, 31.7);
    amp *= 0.5;
    v += amp * valueNoise(p);
    p = p * 2.05 + vec2(9.2, 13.4);
    amp *= 0.5;
    v += amp * valueNoise(p);
    return v;
  }

  void main() {
    vec2 centered = vUv - 0.5;
    float radial = smoothstep(0.50, 0.14, length(centered));
    if (radial <= 0.001) discard;

    vec2 drift = vec2(uTime * 0.032 + uPhase * 5.0, -uTime * 0.018 + uPhase * 3.1);
    float n = fbm3(vUv * 3.6 + drift);
    float wisps = smoothstep(0.28, 0.82, n);

    float nearFade = smoothstep(20.0, 62.0, vCamDist);
    float farFade = 1.0 - smoothstep(260.0, 500.0, vCamDist);

    float alpha = radial * wisps * nearFade * farFade * uOpacity;
    if (alpha <= 0.001) discard;

    gl_FragColor = vec4(uColor, alpha);
  }
`;

const SHAFT_COUNT = 7;
const MIST_COUNT = 5;
const VALLEY_SLOPE_EST = 0.17; // Approx downhill grade for seamless floating height anchor

export class VolumetricAtmosphere {
  /**
   * @param {THREE.Scene} scene
   */
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.group.name = 'VolumetricAtmosphere';

    this.shaftGroup = new THREE.Group();
    this.shaftGroup.name = 'VolumetricSunShafts';
    this.mistGroup = new THREE.Group();
    this.mistGroup.name = 'AlpineMistLayers';

    this.group.add(this.shaftGroup);
    this.group.add(this.mistGroup);
    this.scene.add(this.group);

    this._enabled = true;
    this._time = 0;
    this._hasMoodSnap = false;
    this._initializedPool = false;
    this._lastPlayerZ = 0;
    this._rng = seededRand(20261223);

    // Current and target mood parameters
    this._curSunDir = new THREE.Vector3(0.46, 0.36, -0.81).normalize();
    this._targetSunDir = this._curSunDir.clone();
    this._curShaftColor = new THREE.Color(0xffe6bd);
    this._targetShaftColor = this._curShaftColor.clone();
    this._curMistColor = new THREE.Color(0xcde2f7);
    this._targetMistColor = this._curMistColor.clone();
    this._curIntensity = 1.0;
    this._targetIntensity = 1.0;

    // Shared geometries (disposed cleanly in dispose())
    this._shaftGeo = new THREE.CylinderGeometry(0.28, 1.0, 1.0, 14, 1, true);
    this._mistGeo = new THREE.PlaneGeometry(1, 1, 1, 1);

    this._shafts = [];
    this._mists = [];

    this._buildShaftPool();
    this._buildMistPool();
    this._updateShaftOrientations();
  }

  _buildShaftPool() {
    for (let i = 0; i < SHAFT_COUNT; i++) {
      const mat = new THREE.ShaderMaterial({
        uniforms: {
          uColor: { value: this._curShaftColor.clone() },
          uOpacity: { value: 0.065 },
          uTime: { value: 0 },
          uPhase: { value: this._rng() * Math.PI * 2 },
        },
        vertexShader: SHAFT_VERTEX_SHADER,
        fragmentShader: SHAFT_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      });

      const mesh = new THREE.Mesh(this._shaftGeo, mat);
      mesh.frustumCulled = false;
      mesh.renderOrder = 8;

      const baseOpacity = 0.052 + this._rng() * 0.036;
      const radius = 11 + this._rng() * 14;
      const length = 115 + this._rng() * 75;
      mesh.scale.set(radius, length, radius);

      this.shaftGroup.add(mesh);
      this._shafts.push({
        mesh,
        mat,
        baseOpacity,
        radius,
        length,
        relYOffset: 16 + this._rng() * 24,
        fadeIn: 1.0,
        driftPhase: this._rng() * Math.PI * 2,
      });
    }
  }

  _buildMistPool() {
    for (let i = 0; i < MIST_COUNT; i++) {
      const mat = new THREE.ShaderMaterial({
        uniforms: {
          uColor: { value: this._curMistColor.clone() },
          uOpacity: { value: 0.14 },
          uTime: { value: 0 },
          uPhase: { value: this._rng() },
        },
        vertexShader: MIST_VERTEX_SHADER,
        fragmentShader: MIST_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
        side: THREE.DoubleSide,
      });

      const mesh = new THREE.Mesh(this._mistGeo, mat);
      mesh.frustumCulled = false;
      mesh.renderOrder = 7;

      const width = 95 + this._rng() * 75;
      const depth = 65 + this._rng() * 55;
      mesh.scale.set(width, depth, 1);

      const lane = i % 3; // 0 = left shoulder, 1 = right shoulder, 2 = low chasm rim
      const baseOpacity = lane === 2 ? 0.14 + this._rng() * 0.06 : 0.10 + this._rng() * 0.06;

      this.mistGroup.add(mesh);
      this._mists.push({
        mesh,
        mat,
        lane,
        baseOpacity,
        driftSpeed: (0.8 + this._rng() * 1.4) * (this._rng() < 0.5 ? -1 : 1),
        baseX: 0,
        relYOffset: lane === 2 ? -(10 + this._rng() * 14) : -(1.5 + this._rng() * 6.5),
        fadeIn: 1.0,
        tiltZ: (this._rng() - 0.5) * 0.08,
        phase: this._rng() * Math.PI * 2,
      });
    }
  }

  _placeShaft(slot, playerPos, zMin, zMax, sideIndex, instantFade) {
    const r = this._rng;
    const z = playerPos.z - (zMin + r() * (zMax - zMin));
    const dz = z - playerPos.z; // negative ahead of rider

    // Frame both valley shoulders gracefully without blocking dead center
    const side = (sideIndex % 2 === 0) ? -1 : 1;
    const x = playerPos.x + side * (16 + r() * 56);
    const y = playerPos.y + dz * VALLEY_SLOPE_EST + slot.relYOffset;

    slot.mesh.position.set(x, y, z);
    slot.radius = 11 + r() * 14;
    slot.length = 115 + r() * 75;
    slot.mesh.scale.set(slot.radius, slot.length, slot.radius);
    slot.fadeIn = instantFade ? 1.0 : 0.0;
  }

  _placeMist(slot, playerPos, zMin, zMax, instantFade) {
    const r = this._rng;
    const z = playerPos.z - (zMin + r() * (zMax - zMin));
    const dz = z - playerPos.z;

    let xOffset;
    if (slot.lane === 0) {
      xOffset = -(26 + r() * 54);
    } else if (slot.lane === 1) {
      xOffset = 26 + r() * 54;
    } else {
      xOffset = (r() - 0.5) * 44;
    }

    slot.baseX = playerPos.x + xOffset;
    const y = playerPos.y + dz * VALLEY_SLOPE_EST + slot.relYOffset;

    slot.mesh.position.set(slot.baseX, y, z);
    // Align mist sheet gently with downhill slope
    slot.mesh.rotation.set(-Math.PI / 2 + 0.14, 0, slot.tiltZ);
    slot.fadeIn = instantFade ? 1.0 : 0.0;
  }

  _seedPoolAround(playerPos) {
    for (let i = 0; i < this._shafts.length; i++) {
      const bandStart = 20 + (i / this._shafts.length) * 340;
      const bandEnd = bandStart + 42;
      this._placeShaft(this._shafts[i], playerPos, bandStart, bandEnd, i, true);
    }
    for (let i = 0; i < this._mists.length; i++) {
      const bandStart = 18 + (i / this._mists.length) * 360;
      const bandEnd = bandStart + 52;
      this._placeMist(this._mists[i], playerPos, bandStart, bandEnd, true);
    }
    this._initializedPool = true;
    this._lastPlayerZ = playerPos.z;
  }

  _updateShaftOrientations() {
    _scratchQuat.setFromUnitVectors(_upAxis, this._curSunDir);
    for (let i = 0; i < this._shafts.length; i++) {
      this._shafts[i].mesh.quaternion.copy(_scratchQuat);
    }
  }

  /**
   * Toggle between 'classic' (hidden) and 'enhanced' (visible).
   * @param {'classic'|'enhanced'} mode
   */
  setGraphicsMode(mode) {
    this._enabled = mode !== 'classic';
    this.group.visible = this._enabled;
  }

  /**
   * Update atmospheric lighting mood (sun direction, shaft tint, mist tint, intensity).
   * @param {{ sunDir?: THREE.Vector3, sunColor?: THREE.Color|number, fogColor?: THREE.Color|number, intensity?: number }} params
   */
  setMood({ sunDir, sunColor, fogColor, intensity = 1.0 } = {}) {
    if (sunDir && sunDir.lengthSq && sunDir.lengthSq() > 1e-6) {
      this._targetSunDir.copy(sunDir).normalize();
    }

    if (sunColor !== undefined && sunColor !== null) {
      if (sunColor.isColor) {
        this._targetShaftColor.copy(sunColor);
      } else {
        this._targetShaftColor.set(sunColor);
      }
    }

    if (fogColor !== undefined && fogColor !== null) {
      if (fogColor.isColor) {
        _scratchColor.copy(fogColor);
      } else {
        _scratchColor.set(fogColor);
      }
      // Subtle cool alpine blue-white mist softly tinted by fog + hint of sun
      this._targetMistColor
        .copy(_defaultMistTint)
        .lerp(_scratchColor, 0.62)
        .lerp(this._targetShaftColor, 0.14);
    } else {
      this._targetMistColor.copy(_defaultMistTint).lerp(this._targetShaftColor, 0.16);
    }

    this._targetIntensity = clamp(typeof intensity === 'number' ? intensity : 1.0, 0, 1.5);

    if (!this._hasMoodSnap) {
      this._curSunDir.copy(this._targetSunDir);
      this._curShaftColor.copy(this._targetShaftColor);
      this._curMistColor.copy(this._targetMistColor);
      this._curIntensity = this._targetIntensity;
      this._updateShaftOrientations();
      this._hasMoodSnap = true;
    }
  }

  /**
   * Advance drift animation, mood smoothing, and downhill recycling.
   * @param {THREE.Vector3} playerPos
   * @param {number} dt
   */
  update(playerPos, dt) {
    if (!this._enabled || !playerPos) return;

    const safeDt = clamp(typeof dt === 'number' && dt > 0 ? dt : 0.016, 0, 0.05);
    this._time += safeDt;

    // Reseed pool on first tick or large jump (e.g. race restart)
    if (!this._initializedPool || Math.abs(playerPos.z - this._lastPlayerZ) > 120) {
      this._seedPoolAround(playerPos);
    }
    this._lastPlayerZ = playerPos.z;

    // Smooth mood interpolation (zero allocation)
    const lerpAlpha = 1.0 - Math.exp(-safeDt * 2.2);
    this._curSunDir.lerp(this._targetSunDir, lerpAlpha).normalize();
    this._curShaftColor.lerp(this._targetShaftColor, lerpAlpha);
    this._curMistColor.lerp(this._targetMistColor, lerpAlpha);
    this._curIntensity += (this._targetIntensity - this._curIntensity) * lerpAlpha;

    this._updateShaftOrientations();

    const shaftScale = clamp(this._curIntensity, 0, 1.5);
    const mistScale = clamp(0.35 + this._curIntensity * 0.65, 0.25, 1.25);

    // Update & recycle 3D volumetric sunbeams
    for (let i = 0; i < this._shafts.length; i++) {
      const slot = this._shafts[i];
      if (slot.mesh.position.z > playerPos.z + 36) {
        this._placeShaft(slot, playerPos, 290, 410, i, false);
      }

      if (slot.fadeIn < 1.0) {
        slot.fadeIn = Math.min(1.0, slot.fadeIn + safeDt * 0.72);
      }

      slot.mat.uniforms.uColor.value.copy(this._curShaftColor);
      slot.mat.uniforms.uOpacity.value = slot.baseOpacity * shaftScale * slot.fadeIn;
      slot.mat.uniforms.uTime.value = this._time;
    }

    // Update & recycle drifting alpine mist layers
    _scratchMistColor.copy(this._curMistColor);
    for (let i = 0; i < this._mists.length; i++) {
      const slot = this._mists[i];
      if (slot.mesh.position.z > playerPos.z + 44) {
        this._placeMist(slot, playerPos, 300, 430, false);
      }

      if (slot.fadeIn < 1.0) {
        slot.fadeIn = Math.min(1.0, slot.fadeIn + safeDt * 0.65);
      }

      // Gentle lateral breeze drift across valley shoulders
      slot.mesh.position.x = slot.baseX + Math.sin(this._time * 0.14 + slot.phase) * 9.0 * Math.sign(slot.driftSpeed);

      slot.mat.uniforms.uColor.value.copy(_scratchMistColor);
      slot.mat.uniforms.uOpacity.value = slot.baseOpacity * mistScale * slot.fadeIn;
      slot.mat.uniforms.uTime.value = this._time;
    }
  }

  /**
   * Cleanly dispose geometries, materials, and detach from scene.
   */
  dispose() {
    for (let i = 0; i < this._shafts.length; i++) {
      this._shafts[i].mat.dispose();
    }
    this._shafts.length = 0;

    for (let i = 0; i < this._mists.length; i++) {
      this._mists[i].mat.dispose();
    }
    this._mists.length = 0;

    if (this._shaftGeo) {
      this._shaftGeo.dispose();
      this._shaftGeo = null;
    }
    if (this._mistGeo) {
      this._mistGeo.dispose();
      this._mistGeo = null;
    }

    if (this.group && this.group.parent) {
      this.group.parent.remove(this.group);
    }
  }
}
