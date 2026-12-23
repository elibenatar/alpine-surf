import * as THREE from 'three';
import { WORLD } from '../config.js';

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

/**
 * Deterministic lightweight hash for repeatable sculpted snow billows & chunks.
 */
function hash3(x, y, z) {
  const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

/**
 * Generates a soft 128x128 radial snow-billow CanvasTexture (zero external assets).
 */
function createSnowBillowTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, size, size);

  // Soft outer ice-blue billow halo
  const baseGrad = ctx.createRadialGradient(64, 66, 6, 64, 64, 60);
  baseGrad.addColorStop(0.0, 'rgba(255, 255, 255, 0.95)');
  baseGrad.addColorStop(0.42, 'rgba(222, 240, 255, 0.68)');
  baseGrad.addColorStop(0.74, 'rgba(154, 200, 240, 0.24)');
  baseGrad.addColorStop(1.0, 'rgba(120, 172, 224, 0.0)');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, size, size);

  // Overlapping puffy sub-lobes for billowing cloud silhouette
  const lobes = [
    [46, 54, 30, 0.72],
    [82, 56, 28, 0.68],
    [64, 42, 26, 0.76],
    [42, 74, 24, 0.42],
    [86, 76, 24, 0.42],
    [64, 72, 32, 0.50],
  ];
  for (let i = 0; i < lobes.length; i++) {
    const [cx, cy, r, a] = lobes[i];
    const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, r);
    g.addColorStop(0.0, `rgba(255, 255, 255, ${a})`);
    g.addColorStop(0.55, `rgba(216, 236, 255, ${a * 0.42})`);
    g.addColorStop(1.0, 'rgba(160, 204, 244, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Creates a displaced, vertex-colored low-poly snow billow sphere.
 * Sunlit snow-white tops contrast sharply against deep glacial-blue shadow cores
 * so the wave pops dramatically on both bright snow and dark sky/night chasms.
 */
function createBillowGeometry(detail, seed, isCrestCurl) {
  const geo = new THREE.IcosahedronGeometry(1.0, detail);
  const pos = geo.attributes.position;
  const count = pos.count;
  const colors = new Float32Array(count * 3);

  const topColor = new THREE.Color(0xffffff);
  const midColor = new THREE.Color(0xd2e9ff);
  const shadowColor = new THREE.Color(isCrestCurl ? 0x5089c6 : 0x3b6ea8);
  const deepColor = new THREE.Color(0x284f82);
  const tmpColor = new THREE.Color();

  for (let i = 0; i < count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const n1 = Math.sin(x * 3.1 + seed) * Math.cos(y * 2.7 - seed * 0.7) * Math.sin(z * 2.9 + seed * 1.3);
    const n2 = (hash3(x * 2.3 + seed, y * 2.3, z * 2.3) - 0.5) * 0.24;
    const disp = 1.0 + n1 * 0.17 + n2;

    x *= disp * 1.08;
    y *= disp * (isCrestCurl ? 0.92 : 0.96);
    z *= disp * 1.02;

    // Slight forward curl lip bias for tumbling wave energy
    if (isCrestCurl && y > 0.15) {
      z -= y * 0.36;
    }
    pos.setXYZ(i, x, y, z);

    // Bright sunlit snow on top/back crown, deep ominous glacial blue on undercut
    const ny = clamp((y + 1.0) * 0.5, 0, 1);
    const frontFace = clamp((-z + 0.15) * 0.55, 0, 1);
    const lightMask = clamp(ny * 0.88 - frontFace * 0.28 + n1 * 0.12 + 0.1, 0, 1);

    if (lightMask < 0.34) {
      tmpColor.lerpColors(deepColor, shadowColor, lightMask / 0.34);
    } else if (lightMask < 0.68) {
      tmpColor.lerpColors(shadowColor, midColor, (lightMask - 0.34) / 0.34);
    } else {
      tmpColor.lerpColors(midColor, topColor, (lightMask - 0.68) / 0.32);
    }

    colors[i * 3] = tmpColor.r;
    colors[i * 3 + 1] = tmpColor.g;
    colors[i * 3 + 2] = tmpColor.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates a solid, curved glacial backing ridge tucked behind the billows
 * so no horizon slivers ever peek through the base of the rolling wave.
 */
function createCoreWallGeometry() {
  const segX = 14;
  const segY = 3;
  const width = 84;
  const height = 16.5;
  const geo = new THREE.PlaneGeometry(width, height, segX, segY);
  // Flip plane so front face & normals point toward -Z (toward the player)
  geo.rotateY(Math.PI);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);

  const botColor = new THREE.Color(0x284e80);
  const midColor = new THREE.Color(0x3b6ea8);
  const topColor = new THREE.Color(0xcde5ff);
  const tmpColor = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const xn = x / (width * 0.5); // -1..1
    const yn = (y + height * 0.5) / height; // 0..1

    // Taller arched center sloping cleanly into valley walls
    const arch = 1.0 - xn * xn * 0.44;
    const ny = yn * height * arch;
    // Slight enveloping horseshoe bend + forward upper lean
    const curveZ = 2.6 - xn * xn * 3.8 - yn * 2.2;
    const ridgeNoise = Math.sin(x * 0.16) * 0.9;

    pos.setXYZ(i, x, ny - 1.5, curveZ + ridgeNoise);

    if (yn < 0.45) {
      tmpColor.lerpColors(botColor, midColor, yn / 0.45);
    } else {
      tmpColor.lerpColors(midColor, topColor, (yn - 0.45) / 0.55);
    }
    colors[i * 3] = tmpColor.r;
    colors[i * 3 + 1] = tmpColor.g;
    colors[i * 3 + 2] = tmpColor.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return geo;
}

/**
 * Dramatic, menacing, zero-GC 3D rolling Avalanche wall that chases uphill (+Z)
 * behind the player across both snowy trails and suspended CS-surf chasms.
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
    this.intensity = 0.49;
    this.time = 0;
    this.introTime = 0;
    this._currentX = 0;
    this._currentY = 0;
    this._initialized = false;

    this.group = new THREE.Group();
    this.group.name = 'avalanche_wall';
    this.group.frustumCulled = false;

    this._geometries = [];
    this._materials = [];
    this._textures = [];

    this._billowTex = createSnowBillowTexture();
    this._textures.push(this._billowTex);

    this._buildCoreWave();
    this._buildRollerMist();
    this._buildTumblingBoulders();
    this._buildPowderPlume();

    this.setGraphicsMode('enhanced');
    this.scene.add(this.group);
  }

  _buildCoreWave() {
    this.waveMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.72,
      metalness: 0.05,
      emissive: new THREE.Color(0x1e4473),
      emissiveIntensity: 0.34,
      flatShading: true,
    });
    this._materials.push(this.waveMat);

    // Backing wall seals horizon gaps between rolling billows
    const coreWallGeo = createCoreWallGeometry();
    this._geometries.push(coreWallGeo);
    const coreWall = new THREE.Mesh(coreWallGeo, this.waveMat);
    coreWall.frustumCulled = false;
    this.group.add(coreWall);

    // Two sculpted main billow variants + one forward-curling crest variant
    const bodyGeoA = createBillowGeometry(2, 1.3, false);
    const bodyGeoB = createBillowGeometry(2, 4.7, false);
    const crestGeo = createBillowGeometry(2, 8.9, true);
    this._geometries.push(bodyGeoA, bodyGeoB, crestGeo);

    // 13 overlapping billows: 9 spanning ~86m base/mid wave + 4 towering forward crest curls
    const specs = [
      // Base / body row (9 billows spanning x = -41..+41)
      { x: -41, y: 5.5, z: -2.0, sx: 11.5, sy: 8.8, sz: 9.0, speed: 1.55, amp: 0.75, phase: 0.2, crest: false },
      { x: -31, y: 7.4, z: -0.2, sx: 11.8, sy: 10.6, sz: 9.8, speed: 1.72, amp: 0.85, phase: 1.1, crest: false },
      { x: -21, y: 9.0, z: 0.8, sx: 12.2, sy: 12.0, sz: 10.6, speed: 1.88, amp: 0.95, phase: 2.0, crest: false },
      { x: -10.5, y: 10.4, z: 1.2, sx: 12.8, sy: 13.4, sz: 11.4, speed: 2.05, amp: 1.05, phase: 2.9, crest: false },
      { x: 0, y: 11.2, z: 1.4, sx: 13.6, sy: 14.2, sz: 11.8, speed: 2.15, amp: 1.1, phase: 3.7, crest: false },
      { x: 10.5, y: 10.3, z: 1.1, sx: 12.6, sy: 13.2, sz: 11.2, speed: 1.98, amp: 1.0, phase: 4.5, crest: false },
      { x: 21, y: 8.9, z: 0.6, sx: 12.0, sy: 11.9, sz: 10.4, speed: 1.82, amp: 0.9, phase: 5.3, crest: false },
      { x: 31, y: 7.2, z: -0.4, sx: 11.6, sy: 10.4, sz: 9.6, speed: 1.66, amp: 0.82, phase: 0.8, crest: false },
      { x: 41, y: 5.4, z: -2.2, sx: 11.2, sy: 8.6, sz: 8.8, speed: 1.52, amp: 0.72, phase: 1.9, crest: false },

      // Towering curling crest row overhanging forward toward -Z (total apex ~25.5m)
      { x: -21, y: 15.6, z: -3.2, sx: 10.8, sy: 7.2, sz: 8.6, speed: 2.35, amp: 0.9, phase: 0.6, crest: true },
      { x: -7.5, y: 18.2, z: -4.2, sx: 11.8, sy: 8.2, sz: 9.4, speed: 2.6, amp: 1.05, phase: 2.3, crest: true },
      { x: 7.5, y: 18.0, z: -4.0, sx: 11.6, sy: 8.0, sz: 9.2, speed: 2.52, amp: 1.0, phase: 4.1, crest: true },
      { x: 21, y: 15.4, z: -3.0, sx: 10.6, sy: 7.0, sz: 8.4, speed: 2.3, amp: 0.88, phase: 5.6, crest: true },
    ];

    this._billows = new Array(specs.length);
    for (let i = 0; i < specs.length; i++) {
      const s = specs[i];
      const geo = s.crest ? crestGeo : i % 2 === 0 ? bodyGeoA : bodyGeoB;
      const mesh = new THREE.Mesh(geo, this.waveMat);
      mesh.position.set(s.x, s.y, s.z);
      mesh.scale.set(s.sx, s.sy, s.sz);
      mesh.rotation.set(s.phase, (i % 3 - 1) * 0.16, (i % 2 === 0 ? 1 : -1) * 0.08);
      mesh.frustumCulled = false;
      this.group.add(mesh);

      this._billows[i] = {
        mesh,
        baseX: s.x,
        baseY: s.y,
        baseZ: s.z,
        baseSx: s.sx,
        baseSy: s.sy,
        baseSz: s.sz,
        speed: s.speed,
        amp: s.amp,
        phase: s.phase,
        crest: s.crest,
      };
    }
  }

  _buildRollerMist() {
    const mistGeo = new THREE.PlaneGeometry(1, 1);
    this._geometries.push(mistGeo);

    const count = 14;
    this._mistPuffs = new Array(count);

    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: this._billowTex,
        color: i % 3 === 0 ? 0xcde6ff : 0xf0f8ff,
        transparent: true,
        opacity: 0.56,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      this._materials.push(mat);

      const mesh = new THREE.Mesh(mistGeo, mat);
      mesh.frustumCulled = false;
      // Tilt slightly backward so billboards read lush from both chase-cam and look-back angles
      mesh.rotation.x = -0.22;
      this.group.add(mesh);

      const t = i / (count - 1);
      const baseX = (t - 0.5) * 80 + (hash3(i, 2.1, 0.7) - 0.5) * 6;
      const life = hash3(i, 9.3, 1.4);
      const speed = 0.28 + hash3(i, 4.7, 3.2) * 0.2;
      const width = 18 + hash3(i, 6.5, 5.1) * 14;
      const height = 8 + hash3(i, 1.8, 8.2) * 5.5;

      this._mistPuffs[i] = {
        mesh,
        mat,
        baseX,
        life,
        speed,
        width,
        height,
        swayPhase: i * 1.37,
        baseOpacity: 0.48 + hash3(i, 3.3, 7.7) * 0.22,
      };
    }

    this._resetMistPositions();
  }

  _buildTumblingBoulders() {
    const chunkGeo = new THREE.DodecahedronGeometry(1.0, 0);
    // Subtle irregular angular facet tweak
    const pos = chunkGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const s = 0.84 + hash3(x * 3.1, y * 2.9, z * 3.7) * 0.34;
      pos.setXYZ(i, x * s, y * s * 0.88, z * s);
    }
    chunkGeo.computeVertexNormals();
    this._geometries.push(chunkGeo);

    this._snowChunkMat = new THREE.MeshStandardMaterial({
      color: 0xe6f3ff,
      emissive: new THREE.Color(0x284e7d),
      emissiveIntensity: 0.22,
      roughness: 0.78,
      metalness: 0.04,
      flatShading: true,
    });
    this._iceChunkMat = new THREE.MeshStandardMaterial({
      color: 0x5c96d4,
      emissive: new THREE.Color(0x204d80),
      emissiveIntensity: 0.35,
      roughness: 0.36,
      metalness: 0.16,
      flatShading: true,
    });
    this._materials.push(this._snowChunkMat, this._iceChunkMat);

    const count = 16;
    this._boulders = new Array(count);

    for (let i = 0; i < count; i++) {
      const isIce = i % 3 === 1;
      const mesh = new THREE.Mesh(chunkGeo, isIce ? this._iceChunkMat : this._snowChunkMat);
      mesh.frustumCulled = false;

      const scale = (isIce ? 0.95 : 1.2) + hash3(i, 5.2, 1.9) * 1.35;
      mesh.scale.set(
        scale * (0.85 + hash3(i, 1.1, 2.2) * 0.35),
        scale * (0.78 + hash3(i, 3.3, 4.4) * 0.35),
        scale * (0.85 + hash3(i, 5.5, 6.6) * 0.35)
      );
      this.group.add(mesh);

      this._boulders[i] = {
        mesh,
        laneX: ((i + 0.5) / count - 0.5) * 76,
        phase: hash3(i, 7.1, 2.8),
        speed: 0.34 + hash3(i, 8.3, 4.1) * 0.24,
        arcPeak: 14 + hash3(i, 2.4, 9.5) * 9,
        reachZ: 13 + hash3(i, 6.7, 3.9) * 9,
        rotX: 2.2 + hash3(i, 1.9, 5.3) * 3.4,
        rotY: (hash3(i, 4.2, 7.4) - 0.5) * 4.0,
        rotZ: (hash3(i, 6.1, 8.8) - 0.5) * 3.8,
        driftX: (hash3(i, 3.7, 1.2) - 0.5) * 6.0,
      };
    }

    this._updateBoulders(0, 0.5);
  }

  _buildPowderPlume() {
    const count = 140;
    this._plumeCount = count;

    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    this._plumeLife = new Float32Array(count);
    this._plumeSpeed = new Float32Array(count);
    this._plumeBaseX = new Float32Array(count);
    this._plumeBaseY = new Float32Array(count);
    this._plumeBaseZ = new Float32Array(count);
    this._plumeVx = new Float32Array(count);
    this._plumeVy = new Float32Array(count);
    this._plumeVz = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      this._initPlumeParticle(i, true);
      positions[i * 3] = this._plumeBaseX[i];
      positions[i * 3 + 1] = this._plumeBaseY[i];
      positions[i * 3 + 2] = this._plumeBaseZ[i];

      const whiteMix = 0.55 + hash3(i, 8.8, 3.1) * 0.45;
      colors[i * 3] = 0.68 + 0.32 * whiteMix;
      colors[i * 3 + 1] = 0.84 + 0.16 * whiteMix;
      colors[i * 3 + 2] = 1.0;
    }

    this._plumeGeo = new THREE.BufferGeometry();
    this._plumePosAttr = new THREE.BufferAttribute(positions, 3);
    this._plumePosAttr.setUsage(THREE.DynamicDrawUsage);
    this._plumeGeo.setAttribute('position', this._plumePosAttr);
    this._plumeGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    this._geometries.push(this._plumeGeo);

    this._plumeMat = new THREE.PointsMaterial({
      map: this._billowTex,
      vertexColors: true,
      size: 13.0,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
    });
    this._materials.push(this._plumeMat);

    this._plumePoints = new THREE.Points(this._plumeGeo, this._plumeMat);
    this._plumePoints.frustumCulled = false;
    this.group.add(this._plumePoints);
  }

  _initPlumeParticle(i, randomizeLife) {
    const u = hash3(i, 1.3 + this.time * 0.01, 4.7);
    const x = (u - 0.5) * 86;
    const xn = x / 43;
    const arch = 1.0 - xn * xn * 0.42;

    this._plumeBaseX[i] = x;
    this._plumeBaseY[i] = (12.0 + hash3(i, 3.7, 2.9) * 10.5) * arch;
    this._plumeBaseZ[i] = -3.8 + hash3(i, 5.1, 6.3) * 7.0;
    this._plumeVx[i] = (hash3(i, 7.3, 1.7) - 0.5) * 6.5;
    this._plumeVy[i] = 7.5 + hash3(i, 2.5, 8.9) * 10.0;
    this._plumeVz[i] = -(11.0 + hash3(i, 9.1, 4.2) * 13.0); // Streams forward toward player
    this._plumeSpeed[i] = 0.45 + hash3(i, 6.4, 5.8) * 0.42;
    this._plumeLife[i] = randomizeLife ? hash3(i, 4.9, 9.2) : 0;
  }

  _resetMistPositions() {
    for (let i = 0; i < this._mistPuffs.length; i++) {
      const p = this._mistPuffs[i];
      p.life = (i * 0.273) % 1.0;
      const zOff = -5.5 - p.life * 14.5;
      const yOff = 2.6 + Math.sin(p.life * Math.PI) * 3.8;
      p.mesh.position.set(p.baseX, yOff, zOff);
      const scaleMul = 0.8 + p.life * 0.55;
      p.mesh.scale.set(p.width * scaleMul, p.height * scaleMul, 1);
      p.mat.opacity = p.baseOpacity * Math.sin(p.life * Math.PI);
    }
  }

  _sampleGroundY(x, z) {
    const isSurf = this.course?.getChunkAtZ?.(z)?.kind === 'surf';
    if (isSurf) {
      const slopeGrade = this.terrain?.map?.slopeGrade ?? WORLD.SLOPE_GRADE;
      return z * slopeGrade;
    }
    if (typeof this.terrain?.getHeight === 'function') {
      return this.terrain.getHeight(x, z);
    }
    const slopeGrade = this.terrain?.map?.slopeGrade ?? WORLD.SLOPE_GRADE;
    return z * slopeGrade;
  }

  reset(playerZ = 0, startGap = 48) {
    this.gap = clamp(startGap, 18, 96);
    this.z = playerZ + this.gap;
    this.intensity = clamp(1 - (this.gap - 20) / 55, 0, 1);
    this.time = 0;
    this.introTime = 0;

    const targetX = typeof this.terrain?.getValleyCenterX === 'function'
      ? this.terrain.getValleyCenterX(this.z)
      : 0;
    const targetY = this._sampleGroundY(targetX, this.z);

    this._currentX = targetX;
    this._currentY = targetY;
    this._initialized = true;
    this.group.position.set(targetX, targetY, this.z);

    // Align slightly with valley meander curve so the wide wall frames the canyon naturally
    const xAhead = typeof this.terrain?.getValleyCenterX === 'function'
      ? this.terrain.getValleyCenterX(this.z - 12)
      : targetX;
    this.group.rotation.set(0, Math.atan2(xAhead - targetX, -12) * 0.35, 0);

    for (let i = 0; i < this._billows.length; i++) {
      const b = this._billows[i];
      b.mesh.position.set(b.baseX, b.baseY, b.baseZ);
      b.mesh.scale.set(b.baseSx, b.baseSy, b.baseSz);
      b.mesh.rotation.x = b.phase;
    }

    this._resetMistPositions();
    this._updateBoulders(0, this.intensity);

    for (let i = 0; i < this._plumeCount; i++) {
      this._initPlumeParticle(i, true);
    }
    this._updatePlume(0, this.intensity);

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

    this._mistScale = isEnhanced ? 1.0 : 0.76;
    this._plumeBaseOpacity = isEnhanced ? 0.62 : 0.40;
    this._plumeMat.size = isEnhanced ? 13.0 : 9.2;
    this._plumeMat.opacity = this._plumeBaseOpacity;
    this.waveMat.emissiveIntensity = isEnhanced ? 0.34 : 0.28;
  }

  _updateBoulders(dt, intensity) {
    const speedMul = 0.85 + intensity * 0.65;
    for (let i = 0; i < this._boulders.length; i++) {
      const b = this._boulders[i];
      b.phase += b.speed * speedMul * dt;
      if (b.phase >= 1.0) b.phase -= Math.floor(b.phase);

      const t = b.phase;
      // Parabolic launch over the crest cascading down the -Z front face
      const x = b.laneX + Math.sin(t * Math.PI * 2 + i) * 1.4 + b.driftX * t;
      const y = (1.0 - t) * (1.0 - t) * b.arcPeak + Math.sin(t * Math.PI) * 5.2 + 0.6;
      const z = -2.2 - t * b.reachZ;

      b.mesh.position.set(x, y, z);
      b.mesh.rotation.x -= b.rotX * speedMul * dt;
      b.mesh.rotation.y += b.rotY * dt;
      b.mesh.rotation.z += b.rotZ * dt;
    }
  }

  _updatePlume(dt, intensity) {
    const arr = this._plumePosAttr.array;
    const speedMul = 0.82 + intensity * 0.68;
    const activeCount = this._plumeCount;

    for (let i = 0; i < activeCount; i++) {
      let life = this._plumeLife[i] + this._plumeSpeed[i] * speedMul * dt;
      if (life >= 1.0) life -= Math.floor(life);
      this._plumeLife[i] = life;

      const t = life;
      const arcUp = t * (1.0 - 0.35 * t);
      const idx = i * 3;
      arr[idx] = this._plumeBaseX[i] + this._plumeVx[i] * t + Math.sin(this.time * 2.2 + i) * 1.2 * t;
      arr[idx + 1] = this._plumeBaseY[i] + this._plumeVy[i] * arcUp;
      arr[idx + 2] = this._plumeBaseZ[i] + this._plumeVz[i] * t;
    }

    this._plumePosAttr.needsUpdate = true;
    this._plumeMat.opacity = this._plumeBaseOpacity * (0.85 + intensity * 0.25);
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

    const pZ = playerPos && Number.isFinite(playerPos.z) ? playerPos.z : 0;
    const speed = Number.isFinite(playerSpeed) ? Math.max(0, playerSpeed) : 0;

    if (!this._initialized) {
      this.reset(pZ, this.gap);
    }

    // Distance dynamics
    let targetGap = 48;
    let lerpRate = 1.0;

    if (isIntro) {
      this.introTime += safeDt;
      // Hold at dramatic looming gap (~36-46m), creeping slowly closer while churning intensely
      targetGap = 36 + 9.5 * Math.exp(-this.introTime * 0.22) + Math.sin(this.time * 0.9) * 1.1;
      lerpRate = 1.2;
    } else if (isCrashed) {
      targetGap = 23 + Math.sin(this.time * 2.2) * 1.2;
      lerpRate = 1.85;
    } else if (speed < 18) {
      const t = speed / 18;
      targetGap = 22 + t * 10; // 22..32m menacing surge
      lerpRate = 1.45;
    } else if (speed < 45) {
      const t = (speed - 18) / (45 - 18);
      targetGap = 32 + t * 28; // 32..60m
      lerpRate = 1.05;
    } else {
      const t = clamp((speed - 45) / 30, 0, 1);
      targetGap = 60 + t * 22; // 60..82m pushed back by fast riding
      lerpRate = 0.9;
    }

    const gapBlend = 1 - Math.exp(-lerpRate * safeDt);
    this.gap = clamp(this.gap + (targetGap - this.gap) * gapBlend, 18, 96);
    this.z = pZ + this.gap;
    this.intensity = clamp(1 - (this.gap - 20) / 55, 0, 1);

    // Track valley centerline smoothly & stay cleanly grounded across snow & surf chasms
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
    this.group.rotation.y += (targetYaw - this.group.rotation.y) * posBlend;

    // Visual churn intensity increases strongly during intro or when closing in
    const animIntensity = isIntro ? Math.max(this.intensity, 0.85) : this.intensity;
    const churnMul = 0.8 + animIntensity * 0.75;

    // 1. Roll core snow billows forward (-Z) and breathe organically
    for (let i = 0; i < this._billows.length; i++) {
      const b = this._billows[i];
      b.mesh.rotation.x -= b.speed * churnMul * safeDt;
      const pulse = Math.sin(this.time * 2.6 + b.phase);
      const bob = Math.cos(this.time * 2.1 + b.phase * 1.3);
      b.mesh.position.y = b.baseY + bob * b.amp * (b.crest ? 1.15 : 0.72);
      b.mesh.position.z = b.baseZ - Math.abs(pulse) * (b.crest ? 1.6 : 0.8) * (0.6 + animIntensity * 0.6);
      const s = 1.0 + pulse * 0.045;
      b.mesh.scale.set(b.baseSx * s, b.baseSy * (1.0 - pulse * 0.03), b.baseSz * s);
    }

    // Subtle emissive swell when looming right on top of the player
    this.waveMat.emissiveIntensity =
      (this.graphicsMode === 'enhanced' ? 0.34 : 0.28) + animIntensity * 0.14;

    // 2. Leading roller mist surging along snow floor toward -Z
    const mistScaleMode = this._mistScale;
    for (let i = 0; i < this._mistPuffs.length; i++) {
      const p = this._mistPuffs[i];
      p.life += p.speed * churnMul * safeDt;
      if (p.life >= 1.0) p.life -= Math.floor(p.life);

      const t = p.life;
      const zOff = -5.5 - t * 15.5;
      const yOff = 2.5 + Math.sin(t * Math.PI) * 4.1;
      const xOff = p.baseX + Math.sin(this.time * 1.8 + p.swayPhase) * 2.2;
      const scaleMul = (0.78 + t * 0.62) * mistScaleMode;

      p.mesh.position.set(xOff, yOff, zOff);
      p.mesh.scale.set(p.width * scaleMul, p.height * scaleMul, 1);
      p.mat.opacity = p.baseOpacity * mistScaleMode * Math.sin(t * Math.PI) * (0.85 + animIntensity * 0.25);
    }

    // 3. Tumbling snow & ice boulders cascading over the front crest
    this._updateBoulders(safeDt, animIntensity);

    // 4. Roaring powder plume curtain
    this._updatePlume(safeDt, animIntensity);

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
