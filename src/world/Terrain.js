import * as THREE from 'three';
import { WORLD, MAPS } from '../config.js';

/**
 * Deterministic smooth alpine mountain terrain supporting per-map biomes:
 * - Custom slope grade, valley meander amplitude, and roller intensity per map
 * - Custom snow/ice/rock/peak vertex color palettes per biome
 * - Chunked streaming mesh + dramatic flanking mountain peaks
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
    this.segX = 48;
    this.segZ = 34;

    this.terrainMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.72,
      metalness: 0.05,
      flatShading: true,
    });

    this.peakMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.85,
      metalness: 0.04,
      flatShading: true,
    });
  }

  setMap(mapConfig) {
    this.map = mapConfig || MAPS.glacier;
    this.reset();
  }

  setChunkProvider(fn) {
    this.chunkProvider = fn;
  }

  getValleyCenterX(z) {
    const a1 = this.map.valleyAmp1 ?? 24;
    const a2 = this.map.valleyAmp2 ?? 16;
    return Math.sin(z * 0.0042) * a1 + Math.sin(z * 0.0017 + 1.3) * a2;
  }

  getValleySlopeX(z) {
    const a1 = this.map.valleyAmp1 ?? 24;
    const a2 = this.map.valleyAmp2 ?? 16;
    return Math.cos(z * 0.0042) * a1 * 0.0042 + Math.cos(z * 0.0017 + 1.3) * a2 * 0.0017;
  }

  getHeight(x, z) {
    const grade = this.map.slopeGrade ?? WORLD.SLOPE_GRADE;
    const baseSlope = z * grade;

    const centerX = this.getValleyCenterX(z);
    const dx = x - centerX;
    const absDx = Math.abs(dx);

    const rScale = this.map.rollerScale ?? 1.0;
    const rollers =
      (Math.sin(z * 0.018 + dx * 0.014) * 1.05 +
        Math.cos(dx * 0.05 + z * 0.012) * 0.8 +
        Math.sin(dx * 0.1 - z * 0.025) * 0.28) *
      rScale;

    const bowlNorm = dx / WORLD.CANYON_HALF_WIDTH;
    const bowl = bowlNorm * bowlNorm * 7.5;

    let wall = 0;
    const wallStart = WORLD.CANYON_HALF_WIDTH - 10;
    if (absDx > wallStart) {
      const over = absDx - wallStart;
      wall = Math.pow(over, 1.52) * 0.42 + Math.sin(z * 0.045 + x * 0.08) * Math.min(over * 0.15, 4.5);
    }

    const startFlatten = Math.exp(-Math.pow(z / 30, 2));
    const finalRollers = rollers * (1 - startFlatten * 0.75);

    // On staged maps (Alpine Gauntlet), drop the valley floor sharply into a deep -72m chasm
    // across the exact [zStart, zEnd] span of each variable-length Pure Surf chunk (700-1300m)!
    let gorgeDrop = 0;
    if (this.map.mode === 'staged' && this.chunkProvider && z < -20) {
      const ch = this.chunkProvider(z);
      if (ch && ch.kind === 'surf') {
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

    return baseSlope + finalRollers + bowl + wall + gorgeDrop;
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

    const tc = this.map.terrainColors;
    const colorSnowBright = new THREE.Color(tc.bright);
    const colorSnowShadow = new THREE.Color(tc.shadow);
    const colorIceTrack = new THREE.Color(tc.track);
    const colorRock = new THREE.Color(tc.rock);
    const colorAbyssCloud = new THREE.Color(0x1f3654);
    const colorAbyssNeon = new THREE.Color(0x190b33);
    const colorAbyssLava = new THREE.Color(0x6b180c);
    const colorAbyssAurora = new THREE.Color(0x093b39);
    const colorTmp = new THREE.Color();

    let ptr = 0;
    for (let r = 0; r < rows; r++) {
      const tz = r / this.segZ;
      const z = zStart - tz * this.chunkLength;
      const valleyX = this.getValleyCenterX(z);
      const grade = this.map.slopeGrade ?? WORLD.SLOPE_GRADE;

      for (let c = 0; c < cols; c++) {
        const tx = c / this.segX;
        const localX = (tx - 0.5) * this.width;
        const x = valleyX + localX;
        const y = this.getHeight(x, z);

        positions[ptr * 3] = x;
        positions[ptr * 3 + 1] = y;
        positions[ptr * 3 + 2] = z;

        const absLocal = Math.abs(localX);
        const sparkle = Math.sin(x * 0.17 + z * 0.19) * 0.5 + 0.5;
        const nominalY = z * grade;
        const dropBelowSlope = nominalY - y;

        if (this.map.mode === 'staged' && dropBelowSlope > 10) {
          // Deep abyssal chasm shading — reads exact themeIdx from the active variable-length surf chunk!
          const ch = this.chunkProvider ? this.chunkProvider(z) : null;
          const themeIdx = ch && ch.surfThemeIdx !== undefined ? ch.surfThemeIdx : 0;
          const abyssCol =
            themeIdx === 0
              ? colorAbyssCloud
              : themeIdx === 1
              ? colorAbyssNeon
              : themeIdx === 2
              ? colorAbyssLava
              : colorAbyssAurora;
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

        colors[ptr * 3] = colorTmp.r;
        colors[ptr * 3 + 1] = colorTmp.g;
        colors[ptr * 3 + 2] = colorTmp.b;
        ptr++;
      }
    }

    const indices = [];
    for (let r = 0; r < this.segZ; r++) {
      for (let c = 0; c < this.segX; c++) {
        const a = r * cols + c;
        const b = a + 1;
        const d = (r + 1) * cols + c;
        const e = d + 1;
        indices.push(a, b, d);
        indices.push(b, e, d);
      }
    }

    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geom.setIndex(indices);
    geom.computeVertexNormals();

    const mesh = new THREE.Mesh(geom, this.terrainMat);
    mesh.receiveShadow = true;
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
        group.add(mesh);
      }
    }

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
