import * as THREE from 'three';
import { WORLD, MAPS } from '../config.js';
import { createSnowMaps } from '../graphics/ProceduralTextures.js';

/**
 * Deterministic smooth alpine mountain terrain supporting per-map biomes:
 * - Custom slope grade, valley meander amplitude, and roller intensity per map
 * - Custom snow/ice/rock/peak vertex color palettes per biome
 * - Chunked streaming mesh + dramatic flanking mountain peaks
 * - Live 'classic' vs 'enhanced' graphics modes (world-tiled snow PBR maps + subtle crystal sparkle)
 */
export class AlpineTerrain {
  constructor(scene) {
    this.scene = scene;
    this.map = MAPS.glacier;
    this.chunkProvider = null; // Callback: (z) => { kind, zStart, zEnd, surfThemeIdx } | null
    this.chunks = new Map();
    this.peakGroups = new Map();
    this.chunkLength = WORLD.CHUNK_LENGTH;
    this.width = WORLD.CANYON_HALF_WIDTH * 2 + 120;
    this.segX = 40;
    this.segZ = 28;

    this.graphicsMode = 'enhanced';
    this.runSeed = 0;

    // Classic faceted alpine materials
    this.classicTerrainMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.72,
      metalness: 0.05,
      flatShading: true,
    });

    this.classicPeakMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.85,
      metalness: 0.04,
      flatShading: true,
    });

    // Enhanced smooth rolling powder + world-tiled snow bump/roughness + subtle micro-sparkle glint
    this.snowMaps = createSnowMaps();
    this.enhancedTerrainMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.62,
      metalness: 0.08,
      flatShading: false,
      bumpMap: this.snowMaps.bumpMap,
      bumpScale: 0.28,
      roughnessMap: this.snowMaps.roughnessMap,
    });
    this._applySnowSparkleShader(this.enhancedTerrainMat);

    // Keep dramatic alpine rock crags crisp in both modes
    this.enhancedPeakMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.78,
      metalness: 0.05,
      flatShading: true,
    });

    // Active material pointers used for newly streamed chunks & peaks
    this.terrainMat = this.enhancedTerrainMat;
    this.peakMat = this.enhancedPeakMat;
  }

  _applySnowSparkleShader(material) {
    material.customProgramCacheKey = () => 'alpine-terrain-sparkle-v1';
    material.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
varying vec3 vSparkleWorldPos;
varying vec3 vSparkleWorldNormal;`
        )
        .replace(
          '#include <worldpos_vertex>',
          `#include <worldpos_vertex>
vec4 spkWp = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
  spkWp = instanceMatrix * spkWp;
#endif
spkWp = modelMatrix * spkWp;
vSparkleWorldPos = spkWp.xyz;
vSparkleWorldNormal = normalize( mat3( modelMatrix ) * normal );`
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
varying vec3 vSparkleWorldPos;
varying vec3 vSparkleWorldNormal;

float _spkHash13( vec3 p3 ) {
  p3 = fract( p3 * 0.1031 );
  p3 += dot( p3, p3.zyx + 31.32 );
  return fract( ( p3.x + p3.y ) * p3.z );
}

vec3 _spkHash33( vec3 p3 ) {
  p3 = fract( p3 * vec3( 0.1031, 0.1030, 0.0973 ) );
  p3 += dot( p3, p3.yxz + 33.33 );
  return fract( ( p3.xxy + p3.yxx ) * p3.zyx );
}`
        )
        .replace(
          '#include <emissivemap_fragment>',
          `#include <emissivemap_fragment>
{
  vec3 spkToCam = cameraPosition - vSparkleWorldPos;
  float spkDist = length( spkToCam );
  float spkDistFade = smoothstep( 84.0, 14.0, spkDist );
  float spkLuma = dot( diffuseColor.rgb, vec3( 0.299, 0.587, 0.114 ) );
  float spkSnowMask = smoothstep( 0.30, 0.62, spkLuma ) * smoothstep( 0.56, 0.88, normalize( vSparkleWorldNormal ).y );
  float spkMask = spkDistFade * spkSnowMask;
  if ( spkMask > 0.004 ) {
    vec3 spkV = spkToCam / max( spkDist, 0.001 );

    // Octave 1: delicate sunlit snow crystal glints
    vec3 spkP1 = vSparkleWorldPos * 2.35;
    vec3 spkCell1 = floor( spkP1 );
    vec3 spkF1 = fract( spkP1 );
    vec3 spkRnd1 = _spkHash33( spkCell1 );
    float spkPick1 = _spkHash13( spkCell1 + 11.3 );
    float spkDot1 = 1.0 - smoothstep( 0.05, 0.23, length( spkF1 - ( 0.24 + spkRnd1 * 0.52 ) ) );
    vec3 spkNrm1 = normalize( vec3( ( spkRnd1.x - 0.5 ) * 1.15, 0.68 + spkRnd1.y * 0.52, ( spkRnd1.z - 0.5 ) * 1.15 ) );
    float spkSpec1 = pow( max( dot( spkV, spkNrm1 ), 0.0 ), 34.0 ) * step( 0.72, spkPick1 ) * spkDot1;

    // Octave 2: tighter fine diamond micro-glints near the rider
    vec3 spkP2 = vSparkleWorldPos * 5.1;
    vec3 spkCell2 = floor( spkP2 );
    vec3 spkF2 = fract( spkP2 );
    vec3 spkRnd2 = _spkHash33( spkCell2 + 19.7 );
    float spkPick2 = _spkHash13( spkCell2 + 3.41 );
    float spkDot2 = 1.0 - smoothstep( 0.05, 0.24, length( spkF2 - ( 0.22 + spkRnd2 * 0.56 ) ) );
    vec3 spkNrm2 = normalize( vec3( ( spkRnd2.x - 0.5 ) * 1.35, 0.6 + spkRnd2.y * 0.6, ( spkRnd2.z - 0.5 ) * 1.35 ) );
    float spkNear = smoothstep( 46.0, 8.0, spkDist );
    float spkSpec2 = pow( max( dot( spkV, spkNrm2 ), 0.0 ), 46.0 ) * step( 0.76, spkPick2 ) * spkDot2 * spkNear;

    float spkGlint = ( spkSpec1 * 0.75 + spkSpec2 * 0.95 ) * spkMask;
    totalEmissiveRadiance += vec3( 0.86, 0.96, 1.0 ) * ( spkGlint * 0.24 );
  }
}`
        );
    };
  }

  setGraphicsMode(mode) {
    const next = mode === 'classic' ? 'classic' : 'enhanced';
    this.graphicsMode = next;
    this.terrainMat = next === 'enhanced' ? this.enhancedTerrainMat : this.classicTerrainMat;
    this.peakMat = next === 'enhanced' ? this.enhancedPeakMat : this.classicPeakMat;

    for (const mesh of this.chunks.values()) {
      mesh.material = this.terrainMat;
    }
    for (const grp of this.peakGroups.values()) {
      grp.traverse((child) => {
        if (child.isMesh) {
          child.material = this.peakMat;
        }
      });
    }
  }

  setMap(mapConfig) {
    this.map = mapConfig || MAPS.glacier;
    this.reset();
  }

  setChunkProvider(fn) {
    this.chunkProvider = fn;
  }

  setSeed(seed) {
    const next = Number.isFinite(seed) ? seed : 0;
    if (next === this.runSeed) return;
    this.runSeed = next;
    this.reset();
  }

  _sp() {
    // Bounded phase derived from the run seed
    return ((this.runSeed % 1000) + 1000) % 1000 * 0.137;
  }

  getValleyCenterX(z) {
    const a1 = this.map.valleyAmp1 ?? 24;
    const a2 = this.map.valleyAmp2 ?? 16;
    const s = this._sp();
    const zw = z + Math.sin(z * 0.0021 + s * 1.7) * 55;
    let c =
      Math.sin(zw * 0.0042 + s) * a1 * 0.62 +
      Math.sin(zw * 0.0017 + 1.3 + s * 0.7) * a2 * 0.9 +
      Math.sin(zw * 0.0095 + s * 2.3) * 7;
    const fade = 1 - Math.exp(-Math.pow(z / 70, 2));
    c *= fade;
    return Math.max(-48, Math.min(48, c));
  }

  getValleySlopeX(z) {
    return this.getValleyCenterX(z + 0.5) - this.getValleyCenterX(z - 0.5);
  }

  _chunkSculpt(dx, z, ch, rollers) {
    // Returns { add, rollMul } for the active staged downhill chunk, blended by a 28m envelope
    const theme = ch.downhillThemeIdx;
    if (theme === undefined || theme === null || ch.kind === 'surf') return null;
    const dIn = ch.zStart - z;
    const dOut = z - ch.zEnd;
    const e = Math.max(0, Math.min(1, Math.min(dIn, dOut) / 28));
    const env = e * e * (3 - 2 * e);
    if (env <= 0) return null;
    const ad = Math.abs(dx);
    const ss = (a, b, v) => {
      const t = Math.max(0, Math.min(1, (v - a) / (b - a)));
      return t * t * (3 - 2 * t);
    };
    const hw = WORLD.CANYON_HALF_WIDTH;
    let add = 0;
    let rollMul = 1;
    if (theme === 1) {
      rollMul = 1 - 0.7 * ss(16, 6, ad);
      add = ss(14, 26, ad) * 2.4 * ss(hw, 22, ad);
    } else if (theme === 2) {
      // BOULDER RUN: Raised central granite spine ridge dividing twin carved backcountry chutes + stepped ledges
      const spine = Math.exp(-Math.pow(ad / 9.2, 2)) * 4.2;
      const chute = -Math.exp(-Math.pow((ad - 20.5) / 8.5, 2)) * 1.9;
      const outerBank = ss(28, 44, ad) * 3.2 * ss(hw * 0.96, 46, ad);
      const terrace = Math.sin(z * 0.042) * 0.78 + Math.cos(z * 0.019 + dx * 0.03) * 0.48;
      add = spine + chute + outerBank + terrace;
      rollMul = 0.62;
    } else if (theme === 3) {
      // Sculpted Olympic Superpipe cross-section:
      // Glassy flat bottom trough (|dx| <= 10.5m) -> steep U-curve transition (10.5..28.5m) -> elevated flat deck (>28.5m)
      const u = Math.max(0, Math.min(1, (ad - 10.5) / 18.0));
      const pipeCurve = u * u * (2.2 - 1.2 * u);
      const rawPipe = -3.4 + 11.6 * pipeCurve;
      // Hold elevated decks cleanly past the coping rim (38m+), easing only into the outer canyon cliffs
      const outerFade = ss(hw * 0.98, 44, ad);
      add = rawPipe * outerFade - 0.18 * Math.cos(z * 0.02);
      // Keep the pipe trough glassy smooth (0.12x rollers) while outer decks keep gentle snow variation
      rollMul = 0.12 + 0.55 * ss(26, 40, ad);
    } else if (theme === 4) {
      const m = Math.sin(z * 0.19) * Math.sin(dx * 0.23 + Math.sin(z * 0.05) * 1.6);
      add = m * 1.5 * ss(hw, 10, ad);
      rollMul = 0.5;
    } else if (theme === 7) {
      add = ss(18, hw - 4, ad) * 5.5;
      rollMul = 0.6;
    } else if (theme === 8) {
      // TIMBER LABYRINTH: Soft natural forest swells & gentle braided gully ripples
      add = Math.sin(dx * 0.11 + z * 0.015) * 1.1 + Math.cos(z * 0.026 - dx * 0.05) * 0.7;
      rollMul = 0.82;
    } else if (theme === 9) {
      // CITYSCAPE PARK: Smooth sunken urban park promenade (|dx| <= 18m) -> stepped sidewalk terrace -> elevated townhome hillside
      const sidewalkStep = ss(17.5, 22.5, ad) * 2.4;
      const townhomeTerrace = ss(28.0, 38.0, ad) * 3.4;
      const outerFade = ss(hw * 0.98, 52, ad);
      add = (-1.6 + sidewalkStep + townhomeTerrace) * outerFade;
      // Glassy smooth architectural promenade & staircases; gentle lawn variation only outside sidewalks
      rollMul = 0.08 + 0.32 * ss(20, 34, ad);
    } else if (theme === 10) {
      // SKATING PROMENADE: Glassy sunken frozen ice canal (|dx| <= 19m) -> stone quay step -> elevated waterfront townhome embankments
      const quayWall = ss(19.0, 24.0, ad) * 2.6;
      const embankment = ss(29.0, 39.0, ad) * 3.2;
      const outerFade = ss(hw * 0.98, 54, ad);
      add = (-1.9 + quayWall + embankment) * outerFade;
      // Ultra-smooth frozen ice surface across center canal + side skating lanes
      rollMul = 0.05 + 0.35 * ss(21, 35, ad);
    } else if (theme === 5) {
      add = -ss(hw * 0.9, 0, ad) * 3.2;
      rollMul = 0.7;
    } else {
      add = Math.sin(z * 0.031 + dx * 0.03) * 1.3 + Math.sin(dx * 0.06 - z * 0.017) * 0.7;
      rollMul = 1.25;
    }
    return { add: add * env, rollMul: 1 + (rollMul - 1) * env };
  }

  getHeight(x, z) {
    const grade = this.map.slopeGrade ?? WORLD.SLOPE_GRADE;
    const baseSlope = z * grade;

    const centerX = this.getValleyCenterX(z);
    const dx = x - centerX;
    const absDx = Math.abs(dx);

    const rScale = this.map.rollerScale ?? 1.0;
    const sp = this._sp();
    const wx = dx + Math.sin(z * 0.011 + sp) * 6 + Math.sin(dx * 0.03 + z * 0.006) * 3;
    const wz = z + Math.cos(dx * 0.021 + sp * 1.3) * 9 + Math.sin(z * 0.008 + dx * 0.012) * 5;
    const rollers =
      (Math.sin(wz * 0.018 + wx * 0.014) * 1.05 +
        Math.cos(wx * 0.05 + wz * 0.012) * 0.8 +
        Math.sin(wx * 0.1 - wz * 0.025) * 0.28) *
      rScale;

    const bowlNorm = dx / WORLD.CANYON_HALF_WIDTH;
    const bowl = bowlNorm * bowlNorm * 7.5;

    let wall = 0;
    const wallStart =
      WORLD.CANYON_HALF_WIDTH - 10 + Math.sin(z * 0.013 + sp * 0.9) * 4 + Math.sin(z * 0.037 + sp) * 1.8;
    if (absDx > wallStart) {
      const over = absDx - wallStart;
      wall = Math.pow(over, 1.52) * 0.42 + Math.sin(z * 0.045 + x * 0.08) * Math.min(over * 0.15, 4.5);
    }

    const startFlatten = Math.exp(-Math.pow(z / 30, 2));
    let finalRollers = rollers * (1 - startFlatten * 0.75);

    let sculpt = 0;
    let ch = null;
    if (this.map.mode === 'staged' && this.chunkProvider && z < -20) {
      ch = this.chunkProvider(z);
      if (ch && ch.kind !== 'surf') {
        const s = this._chunkSculpt(dx, z, ch, rollers);
        if (s) {
          sculpt = s.add;
          finalRollers *= s.rollMul;
        }
      }
    }

    // On staged maps (Alpine Gauntlet), drop the valley floor sharply into a deep -72m chasm
    // across the exact [zStart, zEnd] span of each variable-length Pure Surf chunk (490-910m)!
    let gorgeDrop = 0;
    if (ch && ch.kind === 'surf') {
      {
        const distInto = ch.zStart - z; // 0 at cliff entry -> ch.length at exit cliff
        const distFromEnd = z - ch.zEnd;
        if (distInto > 2 && distFromEnd > 6) {
          const edgeIn = Math.min(1, (distInto - 2) / 12);
          const edgeOut = Math.min(1, (distFromEnd - 6) / 16);
          const env = Math.min(edgeIn, edgeOut);
          const smoothEnv = env * env * (3 - 2 * env);
          const valleyMask = Math.max(0, 1 - Math.pow(dx / (WORLD.CANYON_HALF_WIDTH * 1.15), 4));
          gorgeDrop = -72.0 * smoothEnv * valleyMask;
        }
      }
    }

    return baseSlope + finalRollers + bowl + wall + gorgeDrop + sculpt;
  }

  getNormal(x, z, out = new THREE.Vector3()) {
    const eps = 0.65;
    const hL = this.getHeight(x - eps, z);
    const hR = this.getHeight(x + eps, z);
    const hD = this.getHeight(x, z - eps);
    const hU = this.getHeight(x, z + eps);

    out.set(hL - hR, 2 * eps, hD - hU).normalize();
    return out;
  }

  update(playerZ) {
    const currentChunk = Math.floor(-playerZ / this.chunkLength);
    const minChunk = currentChunk - WORLD.CHUNKS_BEHIND;
    const maxChunk = currentChunk + WORLD.CHUNKS_AHEAD;

    for (const [idx, mesh] of this.chunks.entries()) {
      if (idx < minChunk || idx > maxChunk) {
        this.scene.remove(mesh);
        mesh.geometry.dispose();
        this.chunks.delete(idx);

        const peaks = this.peakGroups.get(idx);
        if (peaks) {
          this.scene.remove(peaks);
          peaks.traverse((c) => {
            if (c.geometry) c.geometry.dispose();
          });
          this.peakGroups.delete(idx);
        }
      }
    }

    for (let idx = minChunk; idx <= maxChunk; idx++) {
      if (!this.chunks.has(idx)) {
        this._createChunk(idx);
      }
    }
  }

  _createChunk(chunkIdx) {
    const zStart = -chunkIdx * this.chunkLength;
    const zEnd = zStart - this.chunkLength;
    const zMid = (zStart + zEnd) * 0.5;
    const centerMidX = this.getValleyCenterX(zMid);

    const geom = new THREE.BufferGeometry();
    const cols = this.segX + 1;
    const rows = this.segZ + 1;
    const vertCount = cols * rows;

    const positions = new Float32Array(vertCount * 3);
    const colors = new Float32Array(vertCount * 3);
    const uvs = new Float32Array(vertCount * 2);

    const tc = this.map.terrainColors;
    const colorSnowBright = new THREE.Color(tc.bright);
    const colorSnowShadow = new THREE.Color(tc.shadow);
    const colorIceTrack = new THREE.Color(tc.track);
    const colorRock = new THREE.Color(tc.rock);
    const colorAbyssCloud = new THREE.Color(0x1f3654);
    const colorAbyssNeon = new THREE.Color(0x190b33);
    const colorAbyssLava = new THREE.Color(0x6b180c);
    const colorAbyssAurora = new THREE.Color(0x093b39);
    const abyssPalette = [
      colorAbyssCloud, // 0
      colorAbyssNeon, // 1
      colorAbyssLava, // 2
      colorAbyssAurora, // 3
      new THREE.Color(0x2a4a78), // 4 Sky Bridge golden-blue
      new THREE.Color(0x3a2a6e), // 5 Crystal Canyon violet-cyan
      new THREE.Color(0x0d0f33), // 6 Storm Abyss dark indigo
      new THREE.Color(0x6e4a10), // 7 Golden Spiral deep amber
      new THREE.Color(0x151047), // 8 Zero-G cosmic indigo
    ];
    const colorTmp = new THREE.Color();

    const grade = this.map.slopeGrade ?? WORLD.SLOPE_GRADE;
    const isStaged = this.map.mode === 'staged';

    // Pass 1: compute heights ONCE per grid vertex and populate positions & UVs
    let ptr = 0;
    for (let r = 0; r < rows; r++) {
      const tz = r / this.segZ;
      const z = zStart - tz * this.chunkLength;
      const valleyX = this.getValleyCenterX(z);

      for (let c = 0; c < cols; c++) {
        const tx = c / this.segX;
        const localX = (tx - 0.5) * this.width;
        const x = valleyX + localX;
        const y = this.getHeight(x, z);

        positions[ptr * 3] = x;
        positions[ptr * 3 + 1] = y;
        positions[ptr * 3 + 2] = z;
        uvs[ptr * 2] = localX / 22;
        uvs[ptr * 2 + 1] = z / 22;
        ptr++;
      }
    }

    // Pass 2: shade vertices & bake height-curvature AO directly from adjacent grid heights (0 extra getHeight calls)
    ptr = 0;
    const maxCol = this.segX;
    const maxRow = this.segZ;
    for (let r = 0; r < rows; r++) {
      const rU = r > 0 ? r - 1 : 0;
      const rD = r < maxRow ? r + 1 : maxRow;
      const tz = r / this.segZ;
      const z = zStart - tz * this.chunkLength;
      const nominalY = z * grade;
      const rowChunk = isStaged && this.chunkProvider ? this.chunkProvider(z) : null;
      const rowThemeIdx = rowChunk && rowChunk.surfThemeIdx !== undefined ? rowChunk.surfThemeIdx : 0;
      const abyssCol = abyssPalette[Math.max(0, Math.min(8, rowThemeIdx | 0))];

      for (let c = 0; c < cols; c++) {
        const p3 = ptr * 3;
        const x = positions[p3];
        const y = positions[p3 + 1];
        const tx = c / this.segX;
        const localX = (tx - 0.5) * this.width;
        const absLocal = Math.abs(localX);
        const sparkle = Math.sin(x * 0.17 + z * 0.19) * 0.5 + 0.5;
        const dropBelowSlope = nominalY - y;

        if (isStaged && dropBelowSlope > 10) {
          // Deep abyssal chasm shading — reads exact themeIdx from the active variable-length surf chunk!
          const depthMix = Math.min(1, (dropBelowSlope - 10) / 36);
          colorTmp.copy(colorRock).lerp(abyssCol, depthMix);
        } else if (absLocal > WORLD.CANYON_HALF_WIDTH + 6) {
          const rockMix = Math.min(1, (absLocal - (WORLD.CANYON_HALF_WIDTH + 6)) / 24);
          colorTmp.copy(colorSnowShadow).lerp(colorRock, rockMix * (0.55 + sparkle * 0.35));
        } else if (absLocal < 14) {
          colorTmp.copy(colorSnowBright).lerp(colorIceTrack, 0.2 + sparkle * 0.14);
        } else {
          colorTmp.copy(colorSnowBright).lerp(colorSnowShadow, sparkle * 0.38);
        }

        // Zero-cost baked height-curvature Ambient Occlusion from clamped interior neighbor heights
        const cL = c > 0 ? c - 1 : 0;
        const cR = c < maxCol ? c + 1 : maxCol;
        const avgNeighborY =
          (positions[(r * cols + cL) * 3 + 1] +
            positions[(r * cols + cR) * 3 + 1] +
            positions[(rU * cols + c) * 3 + 1] +
            positions[(rD * cols + c) * 3 + 1]) *
          0.25;
        const concavity = Math.max(0, avgNeighborY - y);
        const aoK = isStaged && dropBelowSlope > 4 ? 0.13 : 0.11;
        const ao = Math.max(0.72, Math.min(1.0, 1.0 - concavity * aoK));
        const aoShade = 1.0 - ao;
        colorTmp.r *= ao * (1.0 - aoShade * 0.22);
        colorTmp.g *= ao * (1.0 - aoShade * 0.08);
        colorTmp.b *= ao * (1.0 + aoShade * 0.1);

        colors[p3] = colorTmp.r;
        colors[p3 + 1] = colorTmp.g;
        colors[p3 + 2] = colorTmp.b;
        ptr++;
      }
    }

    const indices = new Uint16Array(this.segZ * this.segX * 6);
    let iPtr = 0;
    for (let r = 0; r < this.segZ; r++) {
      for (let c = 0; c < this.segX; c++) {
        const a = r * cols + c;
        const b = a + 1;
        const d = (r + 1) * cols + c;
        const e = d + 1;
        indices[iPtr++] = a;
        indices[iPtr++] = b;
        indices[iPtr++] = d;
        indices[iPtr++] = b;
        indices[iPtr++] = e;
        indices[iPtr++] = d;
      }
    }

    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geom.setIndex(new THREE.BufferAttribute(indices, 1));
    geom.computeVertexNormals();

    const mesh = new THREE.Mesh(geom, this.terrainMat);
    mesh.receiveShadow = true;
    mesh.updateMatrix();
    mesh.matrixAutoUpdate = false;
    this.scene.add(mesh);
    this.chunks.set(chunkIdx, mesh);

    const peakGroup = this._createFlankPeaks(chunkIdx, zMid, centerMidX);
    this.scene.add(peakGroup);
    this.peakGroups.set(chunkIdx, peakGroup);
  }

  _createFlankPeaks(chunkIdx, zMid) {
    const group = new THREE.Group();
    const seedBase = Math.abs(chunkIdx * 73856093 + 19349663);
    const grade = this.map.slopeGrade ?? WORLD.SLOPE_GRADE;
    const tc = this.map.terrainColors;

    const rand = (offset) => {
      const s = Math.sin(seedBase + offset * 127.1) * 43758.5453;
      return s - Math.floor(s);
    };

    for (let side = -1; side <= 1; side += 2) {
      for (let i = 0; i < 2; i++) {
        const z = zMid + (rand(side * 10 + i * 3) - 0.5) * this.chunkLength;
        const dist = WORLD.CANYON_HALF_WIDTH + 95 + rand(side * 20 + i * 7) * 90;
        const x = this.getValleyCenterX(z) + side * dist;
        const baseY = z * grade - 15;

        const radius = 58 + rand(side * 30 + i * 5) * 48;
        const height = 115 + rand(side * 40 + i * 11) * 110;

        const cone = new THREE.ConeGeometry(radius, height, 6, 3);
        const pos = cone.attributes.position;
        const cols = new Float32Array(pos.count * 3);

        const snowCol = new THREE.Color(tc.peakSnow);
        const tintCol = new THREE.Color(tc.peakTint);
        const slateCol = new THREE.Color(tc.rock);
        const tmp = new THREE.Color();

        for (let v = 0; v < pos.count; v++) {
          const vx = pos.getX(v);
          const vy = pos.getY(v);
          const vz = pos.getZ(v);
          const hNorm = (vy + height * 0.5) / height;
          if (hNorm < 0.96 && hNorm > 0.05) {
            const jitter = Math.sin(vx * 0.13 + vz * 0.17 + i) * 0.12 * radius * (1 - hNorm);
            pos.setX(v, vx + jitter);
            pos.setZ(v, vz - jitter * 0.7);
          }

          if (hNorm > 0.58) {
            tmp.copy(snowCol).lerp(tintCol, (hNorm - 0.58) * 0.75);
          } else {
            tmp.copy(slateCol).lerp(snowCol, Math.max(0, (hNorm - 0.32) / 0.26));
          }
          cols[v * 3] = tmp.r;
          cols[v * 3 + 1] = tmp.g;
          cols[v * 3 + 2] = tmp.b;
        }
        cone.setAttribute('color', new THREE.BufferAttribute(cols, 3));
        cone.computeVertexNormals();

        const mesh = new THREE.Mesh(cone, this.peakMat);
        mesh.position.set(x, baseY + height * 0.42, z);
        mesh.rotation.y = rand(side * 50 + i) * Math.PI;
        mesh.updateMatrix();
        mesh.matrixAutoUpdate = false;
        group.add(mesh);
      }
    }

    group.updateMatrix();
    group.matrixAutoUpdate = false;
    return group;
  }

  reset() {
    for (const mesh of this.chunks.values()) {
      this.scene.remove(mesh);
      mesh.geometry.dispose();
    }
    this.chunks.clear();
    for (const grp of this.peakGroups.values()) {
      this.scene.remove(grp);
      grp.traverse((c) => {
        if (c.geometry) c.geometry.dispose();
      });
    }
    this.peakGroups.clear();
  }
}
