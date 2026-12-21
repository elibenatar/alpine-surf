import * as THREE from 'three';
import { WORLD, MAPS } from '../config.js';

/**
 * Generates and manages map-themed CS-Surf courses:
 * - Elevated start drop-in launch platform themed to the active map
 * - 8 distinct, shuffled non-repeating setpiece archetypes tailored per map
 * - Biome-themed ramps (Glacial Cyan, Neon Magenta/Cyan, Sunset Gold, Aurora Emerald)
 * - Biome-themed obstacles (Alpine Pines, Cyber Crystal Monoliths, Volcanic Spires, Arctic Ice)
 * - Exact analytical local-space collision ("no ramp bugs")
 */
export class SurfCourse {
  constructor(scene, terrain) {
    this.scene = scene;
    this.terrain = terrain;
    this.map = MAPS.glacier;

    this.startPlatform = null;
    this.ramps = [];
    this.rings = [];
    this.obstacles = [];
    this.decorations = []; // Visual trail ribbons, stage portal arches, abyss backdrops
    this.slalomGates = []; // Interactive flagged trail gates!
    this.stagePortals = []; // { z, stageNum, zone: 'surf' | 'downhill', downhillTheme, surfTheme, passed }
    this.nextSpawnZ = -22;
    this.nextStageIdx = 0;
    this.patternIndex = 0;
    this.patternBag = [];
    this.runSeed = Math.random() * 10000;

    this._initMaterials();
    this._initSharedGeometries();
    this._applyMapMaterials();
  }

  setMap(mapConfig) {
    this.map = mapConfig || MAPS.glacier;
    this._applyMapMaterials();
    this.reset();
  }

  _buildSurfTexture(rc) {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 256, 0);
    grad.addColorStop(0, rc.grad0);
    grad.addColorStop(0.5, rc.grad1);
    grad.addColorStop(1, rc.grad2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 512);

    ctx.strokeStyle = rc.chevron;
    ctx.lineWidth = 6;
    for (let y = 32; y < 512; y += 64) {
      ctx.beginPath();
      ctx.moveTo(28, y + 22);
      ctx.lineTo(128, y - 14);
      ctx.lineTo(228, y + 22);
      ctx.stroke();
    }

    ctx.fillStyle = rc.rail;
    ctx.fillRect(0, 0, 12, 512);
    ctx.fillRect(244, 0, 12, 512);

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(1, 3);
    return tex;
  }

  _initMaterials() {
    this.surfTex = null;

    this.surfIceMat = new THREE.MeshStandardMaterial({
      roughness: 0.15,
      metalness: 0.2,
      emissive: new THREE.Color(0x0c4264),
      emissiveIntensity: 0.48,
    });

    this.surfEdgeMat = new THREE.MeshStandardMaterial({
      color: 0x62f2ff,
      emissive: 0x26d8ff,
      emissiveIntensity: 0.9,
      roughness: 0.2,
    });

    this.surfBaseMat = new THREE.MeshStandardMaterial({
      color: 0x5c8fb3,
      roughness: 0.65,
      metalness: 0.08,
      flatShading: true,
      side: THREE.DoubleSide,
    });

    this.deckMat = new THREE.MeshStandardMaterial({
      color: 0xdceeff,
      roughness: 0.35,
      metalness: 0.15,
    });

    this.deckFrameMat = new THREE.MeshStandardMaterial({
      color: 0x1e354f,
      roughness: 0.55,
      metalness: 0.35,
    });

    this.kickerMat = new THREE.MeshStandardMaterial({
      color: 0xeef7ff,
      roughness: 0.55,
      flatShading: true,
      side: THREE.DoubleSide,
    });

    this.kickerLipMat = new THREE.MeshStandardMaterial({
      color: 0xff8c2b,
      emissive: 0xff6200,
      emissiveIntensity: 0.45,
      roughness: 0.35,
    });

    this.ringMat = new THREE.MeshStandardMaterial({
      color: 0xffcf40,
      emissive: 0xff9d00,
      emissiveIntensity: 0.85,
      roughness: 0.2,
      metalness: 0.4,
    });

    this.ringHitMat = new THREE.MeshStandardMaterial({
      color: 0x4dffb8,
      emissive: 0x22ffaa,
      emissiveIntensity: 1.0,
      roughness: 0.2,
    });

    // Obstacle materials (updated dynamically per biome)
    this.trunkMat = new THREE.MeshStandardMaterial({ color: 0x4b3426, roughness: 0.9 });
    this.pineMat = new THREE.MeshStandardMaterial({ color: 0x1d4d3e, roughness: 0.82, flatShading: true });
    this.pineSnowMat = new THREE.MeshStandardMaterial({ color: 0xeef7ff, roughness: 0.72, flatShading: true });
    this.rockMat = new THREE.MeshStandardMaterial({ color: 0x5c6b7c, roughness: 0.88, flatShading: true });
    this.crystalMat = new THREE.MeshStandardMaterial({
      color: 0xff4fd8,
      emissive: 0x7c15a8,
      emissiveIntensity: 0.55,
      roughness: 0.18,
      metalness: 0.35,
      flatShading: true,
    });
    this.iceCrystalMat = new THREE.MeshStandardMaterial({
      color: 0x55ffd0,
      emissive: 0x0f7a68,
      emissiveIntensity: 0.48,
      roughness: 0.18,
      metalness: 0.3,
      flatShading: true,
    });

    // Rotating Abyss Backdrop Materials for Alpine Gauntlet Pure Surf Chasms
    this.cloudMat = new THREE.MeshStandardMaterial({
      color: 0xf4f9ff,
      emissive: 0x8cb8e0,
      emissiveIntensity: 0.28,
      roughness: 0.9,
      flatShading: true,
      transparent: true,
      opacity: 0.88,
    });
    this.neonVoidMat = new THREE.MeshStandardMaterial({
      color: 0x240b4a,
      emissive: 0xb81fff,
      emissiveIntensity: 0.55,
      roughness: 0.25,
      transparent: true,
      opacity: 0.82,
    });
    this.lavaMat = new THREE.MeshStandardMaterial({
      color: 0xff4500,
      emissive: 0xff3b00,
      emissiveIntensity: 0.92,
      roughness: 0.35,
    });
    this.auroraVoidMat = new THREE.MeshStandardMaterial({
      color: 0x0b3d3a,
      emissive: 0x1ee69a,
      emissiveIntensity: 0.58,
      roughness: 0.25,
      transparent: true,
      opacity: 0.82,
    });
    this.trailRibbonMat = new THREE.MeshBasicMaterial({
      color: 0x62f2ff,
      transparent: true,
      opacity: 0.28,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.floatingHullMat = new THREE.MeshStandardMaterial({
      color: 0x162b42,
      emissive: 0x0d2b45,
      emissiveIntensity: 0.35,
      roughness: 0.4,
      metalness: 0.45,
      flatShading: true,
      side: THREE.DoubleSide,
    });
  }

  _applyMapMaterials() {
    const rc = this.map.rampColors;
    if (this.surfTex) this.surfTex.dispose();
    this.surfTex = this._buildSurfTexture(rc);
    this.surfIceMat.map = this.surfTex;
    this.surfIceMat.emissive.setHex(rc.emissive);
    this.surfIceMat.needsUpdate = true;

    this.surfEdgeMat.color.setHex(rc.edge);
    this.surfEdgeMat.emissive.setHex(rc.edgeEmissive);
    this.surfBaseMat.color.setHex(rc.base);

    this.ringMat.color.setHex(this.map.ringColor);
    this.ringMat.emissive.setHex(this.map.ringEmissive);

    // Biome-tuned snow kicker, deck & foliage colors
    this.kickerMat.color.setHex(this.map.terrainColors.bright);
    this.deckMat.color.setHex(this.map.terrainColors.bright);
    this.rockMat.color.setHex(this.map.terrainColors.rock);
    this.pineSnowMat.color.setHex(this.map.terrainColors.bright);

    if (this.map.obstacleTheme === 'canyon') {
      this.pineMat.color.setHex(0x3a4a2e);
      this.kickerLipMat.color.setHex(0xffd166);
      this.kickerLipMat.emissive.setHex(0xff8800);
    } else if (this.map.obstacleTheme === 'arctic') {
      this.pineMat.color.setHex(0x13424a);
      this.kickerLipMat.color.setHex(0x4dffb8);
      this.kickerLipMat.emissive.setHex(0x16b87c);
    } else if (this.map.obstacleTheme === 'crystal') {
      this.pineMat.color.setHex(0x2d1a54);
      this.kickerLipMat.color.setHex(0xff4fd8);
      this.kickerLipMat.emissive.setHex(0xc81ea8);
    } else {
      this.pineMat.color.setHex(0x1d4d3e);
      this.kickerLipMat.color.setHex(0xff8c2b);
      this.kickerLipMat.emissive.setHex(0xff6200);
    }
  }

  _initSharedGeometries() {
    this.ringGeo = new THREE.TorusGeometry(4.6, 0.32, 10, 28);
    this.trunkGeo = new THREE.CylinderGeometry(0.32, 0.62, 5.4, 6);
    this.cone1Geo = new THREE.ConeGeometry(2.6, 4.4, 7);
    this.cone2Geo = new THREE.ConeGeometry(2.05, 3.8, 7);
    this.cone3Geo = new THREE.ConeGeometry(1.35, 3.0, 7);
    this.rockGeo = new THREE.DodecahedronGeometry(1.0, 0);
    this.spireGeo = new THREE.ConeGeometry(1.4, 9.5, 5);
  }

  reset() {
    if (this.startPlatform) {
      this.scene.remove(this.startPlatform.mesh);
      this.startPlatform.mesh.traverse((c) => {
        if (c.geometry && !this._isSharedGeo(c.geometry)) c.geometry.dispose();
      });
      this.startPlatform = null;
    }

    for (const r of this.ramps) {
      this.scene.remove(r.mesh);
      r.mesh.traverse((c) => {
        if (c.geometry && !this._isSharedGeo(c.geometry)) c.geometry.dispose();
      });
    }
    for (const ring of this.rings) {
      this.scene.remove(ring.mesh);
    }
    for (const obs of this.obstacles) {
      this.scene.remove(obs.mesh);
    }
    for (const dec of this.decorations) {
      this.scene.remove(dec.mesh);
      dec.mesh.traverse((c) => {
        if (c.geometry && !this._isSharedGeo(c.geometry)) c.geometry.dispose();
      });
    }
    this.ramps = [];
    this.rings = [];
    this.obstacles = [];
    this.decorations = [];
    this.slalomGates = [];
    this.stagePortals = [];
    this.nextSpawnZ = this.map.mode === 'staged' ? 0 : -22;
    this.nextStageIdx = 0;
    this.patternIndex = 0;
    this.patternBag = [];
    this.runSeed = Math.floor(Math.random() * 100000);

    if (this.map.mode === 'staged') {
      // Staged Gauntlet starts right on the snowy mountain summit trail with a downhill start gate!
      this._addStagePortal(this.terrain.getValleyCenterX(-6), -6, 'downhill');
    } else {
      this._buildStartPlatform();
    }
  }

  _isSharedGeo(geo) {
    return (
      geo === this.ringGeo ||
      geo === this.trunkGeo ||
      geo === this.cone1Geo ||
      geo === this.cone2Geo ||
      geo === this.cone3Geo ||
      geo === this.rockGeo ||
      geo === this.spireGeo
    );
  }

  _buildStartPlatform() {
    const x = this.terrain.getValleyCenterX(0);
    const zStart = 6;
    const zEnd = -15;
    const length = zStart - zEnd;
    const halfWidth = 6.2;

    const groundAt0 = this.terrain.getHeight(x, 0);
    const yStart = groundAt0 + 10.6;
    const slope = -0.12;

    const evalDeckY = (z) => yStart + (zStart - z) * slope;

    const group = new THREE.Group();

    const yMid = evalDeckY((zStart + zEnd) * 0.5);
    const deckAngle = Math.atan(-slope);
    const slab = new THREE.Mesh(
      new THREE.BoxGeometry(halfWidth * 2, 0.75, length),
      this.deckMat
    );
    slab.position.set(x, yMid - 0.375, (zStart + zEnd) * 0.5);
    slab.rotation.x = -deckAngle;
    slab.receiveShadow = true;
    slab.castShadow = true;
    group.add(slab);

    for (const s of [-1, 1]) {
      const rail = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.35, length),
        this.surfEdgeMat
      );
      rail.position.set(x + s * (halfWidth - 0.12), yMid + 0.16, (zStart + zEnd) * 0.5);
      rail.rotation.x = -deckAngle;
      group.add(rail);
    }

    const lipY = evalDeckY(zEnd);
    const launchLip = new THREE.Mesh(
      new THREE.BoxGeometry(halfWidth * 2, 0.25, 0.5),
      this.surfEdgeMat
    );
    launchLip.position.set(x, lipY + 0.04, zEnd + 0.1);
    group.add(launchLip);

    const pillarGeo = new THREE.BoxGeometry(0.95, 24, 0.95);
    for (const pz of [zStart - 2.5, zEnd + 2.5]) {
      const py = evalDeckY(pz);
      for (const sx of [-1, 1]) {
        const px = x + sx * (halfWidth - 1.0);
        const pillar = new THREE.Mesh(pillarGeo, this.deckFrameMat);
        pillar.position.set(px, py - 12.2, pz);
        pillar.castShadow = true;
        group.add(pillar);
      }
    }

    const archZ = zEnd + 1.5;
    const archY = evalDeckY(archZ);
    const postGeo = new THREE.BoxGeometry(0.42, 5.2, 0.42);
    for (const sx of [-1, 1]) {
      const post = new THREE.Mesh(postGeo, this.deckFrameMat);
      post.position.set(x + sx * (halfWidth - 0.2), archY + 2.5, archZ);
      group.add(post);
    }
    const crossBar = new THREE.Mesh(
      new THREE.BoxGeometry(halfWidth * 2, 0.45, 0.45),
      this.surfEdgeMat
    );
    crossBar.position.set(x, archY + 5.1, archZ);
    group.add(crossBar);

    this.scene.add(group);

    const normal = new THREE.Vector3(0, 1, slope).normalize();

    this.startPlatform = {
      x,
      zStart,
      zEnd,
      halfWidth,
      yStart,
      slope,
      normal,
      evalY: evalDeckY,
      mesh: group,
    };
  }

  getSpawnPoint() {
    if (this.map.mode === 'staged') {
      const x = this.terrain.getValleyCenterX(0);
      const y = this.terrain.getHeight(x, 0) + 0.92;
      return new THREE.Vector3(x, y, 2.0);
    }
    if (!this.startPlatform) this._buildStartPlatform();
    const sp = this.startPlatform;
    const spawnZ = 1.5;
    return new THREE.Vector3(sp.x, sp.evalY(spawnZ) + 0.92, spawnZ);
  }

  /**
   * Returns current stage number & zone for staged maps ('downhill' | 'surf'), or null for endless maps.
   */
  /**
   * Linear difficulty progression from 0.0 (easy/welcoming start) -> 1.0+ (expert deep run).
   * - Staged map: +0.16 linearly per stage (Stage 1 = 0.0, Stage 7 = 0.96, capped at 1.25 for fair playability)
   * - Endless maps: +0.20 linearly per 700m traveled
   */
  getDifficultyAtZ(z) {
    const dist = Math.max(0, -z);
    if (this.map.mode === 'staged') {
      const stageIdx = Math.floor(dist / 700);
      return Math.min(1.25, stageIdx * 0.16);
    }
    return Math.min(1.25, (dist / 700) * 0.18);
  }

  getCurrentStageInfo(playerZ) {
    const dist = Math.max(0, -playerZ);
    const level = Math.floor(dist / 700) + 1;
    if (this.map.mode !== 'staged') {
      return {
        staged: false,
        stageNum: level,
        zone: 'endless',
        diffPct: Math.round(Math.min(100, (this.getDifficultyAtZ(playerZ) / 1.0) * 100)),
      };
    }
    const cycle = 700;
    const stageIdx = Math.floor(dist / cycle);
    const stageNum = stageIdx + 1;
    const inCycle = dist % cycle;
    const zone = inCycle < 322 ? 'downhill' : 'surf';
    const downhillThemes = ['TIMBERLINE GLADES', 'BOULDER RUN', 'POWDER BOWL', 'CHUTE SLALOM'];
    const surfThemes = ['CLOUD CHASM', 'NEON VOID', 'LAVA RIFT', 'AURORA ABYSS'];
    return {
      staged: true,
      stageNum,
      zone,
      downhillTheme: downhillThemes[stageIdx % 4],
      surfTheme: surfThemes[stageIdx % 4],
      diffPct: Math.round(Math.min(100, (this.getDifficultyAtZ(playerZ) / 1.0) * 100)),
    };
  }

  /**
   * Returns void fall kill threshold when rider is over a suspended Pure Surf chasm,
   * or null during downhill snow sections / non-staged maps.
   */
  getAbyssKillInfo(pos) {
    if (this.map.mode !== 'staged') return null;
    const dist = -pos.z;
    if (dist < 330) return null;
    const cycle = 700;
    const stageIdx = Math.floor(dist / cycle);
    const inCycle = dist % cycle;
    if (inCycle <= 332 || inCycle >= 674) return null;

    const grade = this.map.slopeGrade ?? WORLD.SLOPE_GRADE;
    const nominalY = pos.z * grade;
    const killY = nominalY - 19.5;
    const reasons = [
      'LOST IN THE CLOUDS',
      'FELL INTO THE NEON VOID',
      'FELL INTO THE LAVA RIFT',
      'FELL INTO THE AURORA ABYSS',
    ];
    return { killY, reason: reasons[stageIdx % 4] };
  }

  /**
   * Checks interactive flagged trail gates!
   * Passing cleanly between a gate's twin flags returns { hit: true, gate }.
   * Passing a row outside all gates in that row returns { hit: false, gate } (resets streak).
   */
  checkSlalomGates(pos) {
    for (let i = 0; i < this.slalomGates.length; i++) {
      const g = this.slalomGates[i];
      if (g.passed || g.missed) continue;
      if (pos.z > g.z) continue;

      // Gather sibling gates in the same Z row (supports split trails like Boulder Run!)
      const row = [g];
      for (let j = i + 1; j < this.slalomGates.length; j++) {
        const other = this.slalomGates[j];
        if (!other.passed && !other.missed && Math.abs(other.z - g.z) < 4.0) {
          row.push(other);
        }
      }

      let hitGate = null;
      for (const rg of row) {
        if (Math.abs(pos.x - rg.x) <= rg.halfWidth + 1.35) {
          hitGate = rg;
          break;
        }
      }

      if (hitGate) {
        for (const rg of row) {
          rg.passed = true;
        }
        for (const m of hitGate.meshes) {
          m.material = this.ringHitMat;
        }
        return { hit: true, gate: hitGate };
      } else {
        for (const rg of row) {
          rg.missed = true;
        }
        return { hit: false, gate: g };
      }
    }
    return null;
  }

  /**
   * Checks if player just crossed a stage transition portal archway.
   */
  checkStageTransition(playerZ) {
    for (const p of this.stagePortals) {
      if (!p.passed && playerZ <= p.z) {
        p.passed = true;
        return p;
      }
    }
    return null;
  }

  queryStartPlatform(pos, radius = 0.9) {
    const sp = this.startPlatform;
    if (!sp) return null;
    if (pos.z > sp.zStart + 0.5 || pos.z < sp.zEnd - 0.2) return null;
    if (Math.abs(pos.x - sp.x) > sp.halfWidth + 0.4) return null;

    const surfY = sp.evalY(pos.z);
    const dy = pos.y - surfY;
    if (dy <= radius && dy >= -2.2) {
      return { surfY, normal: sp.normal };
    }
    return null;
  }

  update(playerZ, dt) {
    const spawnHorizon = playerZ - 640;
    if (this.map.mode === 'staged') {
      while (this.nextSpawnZ > spawnHorizon) {
        this._spawnStagedCycle();
      }
    } else {
      while (this.nextSpawnZ > spawnHorizon) {
        this._spawnNextSetpiece();
      }
    }

    for (const ring of this.rings) {
      ring.mesh.rotation.z += dt * (ring.collected ? 6.5 : 1.5);
      if (ring.collected) {
        ring.mesh.scale.multiplyScalar(1 + dt * 2.8);
      }
    }

    const cleanupZ = playerZ + 110;
    this.ramps = this.ramps.filter((r) => {
      if (r.endZ > cleanupZ) {
        this.scene.remove(r.mesh);
        r.mesh.traverse((c) => {
          if (c.geometry && !this._isSharedGeo(c.geometry)) c.geometry.dispose();
        });
        return false;
      }
      return true;
    });

    this.rings = this.rings.filter((ring) => {
      if (ring.z > cleanupZ || (ring.collected && ring.mesh.scale.x > 2.2)) {
        this.scene.remove(ring.mesh);
        return false;
      }
      return true;
    });

    this.obstacles = this.obstacles.filter((o) => {
      if (o.z > cleanupZ) {
        this.scene.remove(o.mesh);
        return false;
      }
      return true;
    });

    this.decorations = this.decorations.filter((d) => {
      if (d.z > cleanupZ) {
        this.scene.remove(d.mesh);
        d.mesh.traverse((c) => {
          if (c.geometry && !this._isSharedGeo(c.geometry)) c.geometry.dispose();
        });
        return false;
      }
      return true;
    });

    this.stagePortals = this.stagePortals.filter((p) => p.z <= cleanupZ);
    this.slalomGates = this.slalomGates.filter((g) => g.z <= cleanupZ);
  }

  /**
   * Generates one complete 700m ALPINE GAUNTLET cycle:
   * - Part A (0..325m): Pure Downhill Freeride — pine glades, boulder lines, slalom ski gates & kickers (ZERO surf ramps)
   * - Transition (310..330m): Glowing Cyan SURF ZONE portal arch + cliff drop-in launch ramp
   * - Part B (330..700m): Pure Unobstructed CS-Surf Chasm — 4 chained surf ramps + boost rings (ZERO trees/boulders!)
   * - Exit (694m): Glowing Gold DOWNHILL STAGE portal arch leading cleanly into the next mountain forest descent
   */
  _spawnStagedCycle() {
    const stageIdx = this.nextStageIdx++;
    const stageNum = stageIdx + 1;
    const zBase = -stageIdx * 700; // Matches Terrain.js 700m cycle exactly!

    const rand = (k) => {
      const s = Math.sin(this.runSeed + stageIdx * 131.7 + k * 47.9) * 43758.5453;
      return s - Math.floor(s);
    };

    // =========================================================================
    // PART A: 4 DISTINCT DOWNHILL TERRAIN STAGES (zBase down to zBase - 294)
    // Rotates cleanly across:
    //   0: TIMBERLINE GLADES (dense pine woods + sinuous flagged trail)
    //   1: BOULDER RUN       (granite avalanche boulders + split dual flagged trails)
    //   2: POWDER BOWL       (open big-air terrain park with 4 trail kickers + tree borders)
    //   3: CHUTE SLALOM      (tight pine-walled speed chute + rapid close-spaced gates)
    // =========================================================================
    const downhillThemeIdx = stageIdx % 4;
    const downhillThemes = ['TIMBERLINE GLADES', 'BOULDER RUN', 'POWDER BOWL', 'CHUTE SLALOM'];
    // Linear difficulty 0.0 (Stage 1: wide, open, forgiving) -> 1.0+ (deep stages: dense, tight, technical!)
    const diff = Math.min(1.2, stageIdx * 0.16);
    const safeStart = stageIdx === 0 ? 36 : 18;
    let curSide = rand(1) > 0.5 ? 1 : -1;

    const trailCorridors = []; // Array of trails; each trail is [{ x, z, halfWidth }]

    if (downhillThemeIdx === 0) {
      // TIMBERLINE GLADES: Starts breezy on Stage 1, linearly thickens & narrows into dense pro timber!
      const mainTrail = [];
      const gateStep = Math.round(42 - diff * 10); // 42m easy -> 30m fast slalom
      const gateHalf = Math.max(4.8, 7.6 - diff * 2.3);
      const swingBase = 7.5 + diff * 8.0;
      for (let d = safeStart; d <= 272; d += gateStep) {
        const gz = zBase - d;
        const valleyX = this.terrain.getValleyCenterX(gz);
        const gx = valleyX + curSide * (swingBase + rand(d) * (7 + diff * 7));
        mainTrail.push({ x: gx, z: gz, halfWidth: gateHalf });
        this._addSlalomGate(gx, gz, curSide > 0, gateHalf);
        curSide *= -1;
      }
      this._addTrailRibbon(mainTrail);
      trailCorridors.push(mainTrail);

      const kz = zBase - 155;
      const kx = this._sampleTrailX(mainTrail, kz);
      this._addRamp({
        type: 'kicker',
        x: kx,
        z: kz,
        length: 19,
        halfWidth: Math.max(5.4, 7.2 - diff * 1.4),
        peakHeight: 5.2,
        elevOffset: -0.3,
        rotY: -this.terrain.getValleySlopeX(kz) * 0.72,
        lipLift: 0,
      });
      this._addRing(kx, this.terrain.getHeight(kx, kz - 25) + 9.2, kz - 25);

      this._scatterTerrainStage(
        zBase - (stageIdx === 0 ? 30 : 12),
        zBase - 290,
        trailCorridors,
        { mode: 'dense_timber', stageIdx, diff }
      );
    } else if (downhillThemeIdx === 1) {
      // BOULDER RUN: Granite rock avalanche field + SPLIT dual flagged trails
      const leftTrail = [];
      const rightTrail = [];
      const gateStep = Math.round(42 - diff * 8);
      const gateHalfL = Math.max(4.8, 7.0 - diff * 1.8);
      const gateHalfR = Math.max(5.2, 7.6 - diff * 1.9);
      for (let d = safeStart; d <= 270; d += gateStep) {
        const gz = zBase - d;
        const valleyX = this.terrain.getValleyCenterX(gz);
        const splitEnv = Math.sin(((d - safeStart) / Math.max(1, 270 - safeStart)) * Math.PI);
        const spread = 11 + splitEnv * (11 + diff * 6);
        const lx = valleyX - spread + (rand(d + 2) - 0.5) * 4;
        const rx = valleyX + spread + (rand(d + 7) - 0.5) * 4;
        leftTrail.push({ x: lx, z: gz, halfWidth: gateHalfL });
        rightTrail.push({ x: rx, z: gz, halfWidth: gateHalfR });
        this._addSlalomGate(lx, gz, true, gateHalfL);
        this._addSlalomGate(rx, gz, false, gateHalfR);
      }
      this._addTrailRibbon(leftTrail);
      this._addTrailRibbon(rightTrail);
      trailCorridors.push(leftTrail, rightTrail);

      for (const kd of [112, 205]) {
        const kz = zBase - kd;
        const kx = this._sampleTrailX(leftTrail, kz);
        this._addRamp({
          type: 'kicker',
          x: kx,
          z: kz,
          length: 18,
          halfWidth: Math.max(5.2, 6.6 - diff * 1.2),
          peakHeight: 5.4,
          elevOffset: -0.3,
          rotY: -this.terrain.getValleySlopeX(kz) * 0.72,
          lipLift: 0,
        });
        this._addRing(kx, this.terrain.getHeight(kx, kz - 24) + 9.5, kz - 24);
      }

      this._scatterTerrainStage(zBase - 14, zBase - 290, trailCorridors, {
        mode: 'boulder_field',
        stageIdx,
        diff,
      });
    } else if (downhillThemeIdx === 2) {
      // POWDER BOWL: Open big-air terrain park with 4 staggered kickers & aerial rings
      const parkTrail = [];
      const gateHalf = Math.max(5.4, 7.8 - diff * 1.9);
      for (let d = safeStart; d <= 268; d += 42) {
        const gz = zBase - d;
        const valleyX = this.terrain.getValleyCenterX(gz);
        const gx = valleyX + curSide * (7 + diff * 5 + rand(d) * 8);
        parkTrail.push({ x: gx, z: gz, halfWidth: gateHalf });
        this._addSlalomGate(gx, gz, curSide > 0, gateHalf);
        curSide *= -1;
      }
      this._addTrailRibbon(parkTrail);
      trailCorridors.push(parkTrail);

      for (const kd of [68, 130, 192, 248]) {
        const kz = zBase - kd;
        const kx = this._sampleTrailX(parkTrail, kz);
        this._addRamp({
          type: 'kicker',
          x: kx,
          z: kz,
          length: 20,
          halfWidth: Math.max(5.4, 7.2 - diff * 1.4),
          peakHeight: 5.8,
          elevOffset: -0.3,
          rotY: -this.terrain.getValleySlopeX(kz) * 0.72,
          lipLift: 0,
        });
        this._addRing(kx, this.terrain.getHeight(kx, kz - 26) + 10.2, kz - 26);
      }

      this._scatterTerrainStage(zBase - 14, zBase - 290, trailCorridors, {
        mode: 'powder_bowl',
        stageIdx,
        diff,
      });
    } else {
      // CHUTE SLALOM: Tight pine-walled speed chute with rapid-fire close-spaced slalom gates!
      const chuteTrail = [];
      const gateStep = Math.max(22, Math.round(30 - diff * 6));
      const gateHalf = Math.max(4.6, 6.4 - diff * 1.5);
      for (let d = safeStart; d <= 274; d += gateStep) {
        const gz = zBase - d;
        const valleyX = this.terrain.getValleyCenterX(gz);
        const gx = valleyX + curSide * (6 + diff * 5 + rand(d) * 7);
        chuteTrail.push({ x: gx, z: gz, halfWidth: gateHalf });
        this._addSlalomGate(gx, gz, curSide > 0, gateHalf);
        curSide *= -1;
      }
      this._addTrailRibbon(chuteTrail);
      trailCorridors.push(chuteTrail);

      this._scatterTerrainStage(zBase - 14, zBase - 290, trailCorridors, {
        mode: 'chute_slalom',
        stageIdx,
        diff,
      });
    }

    // =========================================================================
    // TRANSITION: FULL-VALLEY UPWARD CLIFF LAUNCH RAMP & CYAN SURF PORTAL (zBase - 294 .. -322)
    // =========================================================================
    const zLaunch = zBase - 294;
    const xLaunch = this.terrain.getValleyCenterX(zLaunch - 14);
    const rotL = -this.terrain.getValleySlopeX(zLaunch - 14) * 0.72;

    this._addRamp({
      type: 'kicker',
      x: xLaunch,
      z: zLaunch,
      length: 28,
      halfWidth: 46.0,
      peakHeight: 7.4,
      elevOffset: -0.3,
      floating: true,
      rotY: rotL,
      lipLift: 0,
    });

    const zPortalSurf = zBase - 322;
    const surfThemes = ['CLOUD CHASM', 'NEON VOID', 'LAVA RIFT', 'AURORA ABYSS'];
    const surfThemeIdx = stageIdx % 4;
    const surfThemeName = surfThemes[surfThemeIdx];
    this._addStagePortal(this.terrain.getValleyCenterX(zPortalSurf), zPortalSurf, 'surf');
    this.stagePortals.push({
      z: zPortalSurf,
      stageNum,
      zone: 'surf',
      surfTheme: surfThemeName,
      passed: false,
    });

    // =========================================================================
    // PART B: SUSPENDED PURE CS-SURF CHASM STAGE (zBase - 332 down to zBase - 680)
    // 4 rotating suspended void themes & architectures! Falling off = WIPEOUT!
    // =========================================================================
    const grade = this.map.slopeGrade ?? WORLD.SLOPE_GRADE;
    const nomY = (zVal) => zVal * grade;

    const zCliffRing = zBase - 326;
    const xCliffRing = this.terrain.getValleyCenterX(zCliffRing);
    this._addRing(xCliffRing, nomY(zCliffRing) + 9.2, zCliffRing);

    this._addAbyssBackdrop(zBase - 325, zBase - 682, surfThemeIdx, grade);

    let zCur = zBase - 333;
    let side = rand(17) > 0.5 ? 1 : -1;

    // Ramp 1: Wide suspended entry wedge directly catching the cliff launch!
    // Scales linearly from extra-wide 13.8m on Stage 1 down to sleek 9.8m on expert stages!
    const rampHalfW = Math.max(9.2, 13.8 - diff * 3.4);
    const rampPeakH = rampHalfW * 1.18;
    const gapScale = 21 + diff * 11; // 21m gentle Stage 1 transfer -> 32m+ high-speed air-strafe!
    const sideSpread = 9.5 + diff * 6.5;

    const len1 = Math.round(78 - diff * 10);
    const x1 = this.terrain.getValleyCenterX(zCur - len1 * 0.4) + side * 4.5;
    this._addRamp({
      type: 'wedge',
      x: x1,
      z: zCur,
      length: len1,
      halfWidth: Math.min(14.0, rampHalfW + 0.6),
      peakHeight: Math.min(16.2, (rampHalfW + 0.6) * 1.16),
      elevOffset: -5.4,
      floating: true,
      rotY: -this.terrain.getValleySlopeX(zCur - len1 * 0.5) * 0.72,
      lipLift: 1.2,
    });

    const zRing1 = zCur - len1 - gapScale * 0.5;
    const xRing1 = this.terrain.getValleyCenterX(zRing1) - side * 5.0;
    this._addRing(xRing1, nomY(zRing1) + 7.2, zRing1);

    zCur -= len1 + gapScale;
    side *= -1;

    if (surfThemeIdx === 0) {
      // CLOUD CHASM: Alternating floating surf walls + final sky-wedge (scales tighter & wider offset per stage!)
      for (let s = 0; s < 2; s++) {
        const len = Math.round(68 - diff * 8);
        const cX = this.terrain.getValleyCenterX(zCur - len * 0.5);
        const rot = -this.terrain.getValleySlopeX(zCur - len * 0.5) * 0.72;
        this._addRamp({
          type: side > 0 ? 'left_ramp' : 'right_ramp',
          x: cX + side * sideSpread,
          z: zCur,
          length: len,
          halfWidth: rampHalfW,
          peakHeight: rampPeakH,
          elevOffset: -6.0,
          floating: true,
          rotY: rot + side * (0.03 + diff * 0.04),
          lipLift: 1.15,
        });

        const zr = zCur - len - gapScale * 0.5;
        const xr = this.terrain.getValleyCenterX(zr);
        this._addRing(xr, nomY(zr) + 7.4, zr);

        zCur -= len + gapScale;
        side *= -1;
      }

      const lenFin = 64;
      const xFin = this.terrain.getValleyCenterX(zCur - lenFin * 0.5);
      this._addRamp({
        type: 'wedge',
        x: xFin,
        z: zCur,
        length: lenFin,
        halfWidth: Math.max(10.0, rampHalfW + 0.4),
        peakHeight: Math.max(11.8, (rampHalfW + 0.4) * 1.18),
        elevOffset: -4.8,
        floating: true,
        rotY: -this.terrain.getValleySlopeX(zCur - lenFin * 0.5) * 0.72,
        lipLift: 1.65,
      });
    } else if (surfThemeIdx === 1) {
      // NEON VOID: Sweeping 3-segment CURVED SPIRAL ARC (curves sharper at higher difficulty!)
      let arcX = this.terrain.getValleyCenterX(zCur) + side * (11.5 + diff * 4.0);
      let arcZ = zCur;
      let arcRot = -this.terrain.getValleySlopeX(arcZ) * 0.7;
      const segLen = 48;
      const curveStep = 0.13 + diff * 0.06;
      for (let seg = 0; seg < 3; seg++) {
        this._addRamp({
          type: side > 0 ? 'left_ramp' : 'right_ramp',
          x: arcX,
          z: arcZ,
          length: segLen,
          halfWidth: rampHalfW,
          peakHeight: rampPeakH,
          elevOffset: -5.8,
          floating: true,
          rotY: arcRot,
          lipLift: seg === 2 ? 1.3 : 0.0,
        });
        if (seg === 1) {
          this._addRing(arcX - side * 5.0, nomY(arcZ - segLen * 0.5) + 7.0, arcZ - segLen * 0.5);
        }
        arcX -= Math.sin(arcRot) * (segLen - 2);
        arcZ -= Math.cos(arcRot) * (segLen - 2);
        arcRot -= side * curveStep;
      }

      const zFin = Math.min(arcZ - gapScale, zBase - 596);
      const lenFin = 68;
      const xFin = this.terrain.getValleyCenterX(zFin - lenFin * 0.5);
      this._addRing(xFin, nomY(zFin + 12) + 7.5, zFin + 12);
      this._addRamp({
        type: 'wedge',
        x: xFin,
        z: zFin,
        length: lenFin,
        halfWidth: Math.max(10.0, rampHalfW + 0.4),
        peakHeight: Math.max(11.8, (rampHalfW + 0.4) * 1.18),
        elevOffset: -4.8,
        floating: true,
        rotY: -this.terrain.getValleySlopeX(zFin - lenFin * 0.5) * 0.72,
        lipLift: 1.7,
      });
    } else if (surfThemeIdx === 2) {
      // LAVA RIFT: Double-decker twin-tier surf walls + final molten wedge staircase!
      const lenDD = 94;
      const cXDD = this.terrain.getValleyCenterX(zCur - lenDD * 0.5);
      const rotDD = -this.terrain.getValleySlopeX(zCur - lenDD * 0.5) * 0.72;
      this._addRamp({
        type: side > 0 ? 'left_ramp' : 'right_ramp',
        x: cXDD + side * (13 + diff * 3),
        z: zCur,
        length: lenDD,
        halfWidth: rampHalfW + 0.4,
        peakHeight: (rampHalfW + 0.4) * 1.18,
        elevOffset: -6.8,
        floating: true,
        rotY: rotDD,
        lipLift: 1.1,
      });
      this._addRamp({
        type: side > 0 ? 'left_ramp' : 'right_ramp',
        x: cXDD + side * (17 + diff * 3),
        z: zCur - 6,
        length: lenDD - 12,
        halfWidth: Math.max(7.6, rampHalfW - 2.2),
        peakHeight: Math.max(9.0, (rampHalfW - 2.2) * 1.18),
        elevOffset: 1.6,
        floating: true,
        rotY: rotDD,
        lipLift: 1.2,
      });
      for (const f of [0.3, 0.75]) {
        const zr = zCur - lenDD * f;
        this._addRing(cXDD + side * 12, nomY(zr) + 9.2, zr);
      }

      zCur -= lenDD + gapScale;
      side *= -1;
      for (let s = 0; s < 2; s++) {
        const len = 62;
        const xW = this.terrain.getValleyCenterX(zCur - len * 0.5) + (s === 1 ? 0 : side * sideSpread);
        this._addRamp({
          type: 'wedge',
          x: xW,
          z: zCur,
          length: len,
          halfWidth: rampHalfW,
          peakHeight: rampPeakH,
          elevOffset: s === 1 ? -4.8 : -5.6,
          floating: true,
          rotY: -this.terrain.getValleySlopeX(zCur - len * 0.5) * 0.72,
          lipLift: s === 1 ? 1.7 : 1.15,
        });
        if (s === 0) {
          const zr = zCur - len - gapScale * 0.5;
          this._addRing(this.terrain.getValleyCenterX(zr), nomY(zr) + 7.2, zr);
        }
        zCur -= len + gapScale;
      }
    } else {
      // AURORA ABYSS: Rapid 4-ramp air-strafe transfer ladder suspended over glowing emerald void!
      const ladderGap = Math.max(18, gapScale - 4);
      for (let s = 0; s < 4; s++) {
        const len = 46;
        const isLast = s === 3;
        const xW =
          this.terrain.getValleyCenterX(zCur - len * 0.5) +
          (isLast ? 0 : side * (11 + diff * 5.5));
        this._addRamp({
          type: 'wedge',
          x: xW,
          z: zCur,
          length: len,
          halfWidth: rampHalfW,
          peakHeight: rampPeakH,
          elevOffset: isLast ? -4.8 : -5.8,
          floating: true,
          rotY: -this.terrain.getValleySlopeX(zCur - len * 0.5) * 0.72,
          lipLift: isLast ? 1.7 : 1.15,
        });
        if (!isLast) {
          const zr = zCur - len - ladderGap * 0.5;
          const xr = this.terrain.getValleyCenterX(zr);
          this._addRing(xr, nomY(zr) + 7.2, zr);
        }
        zCur -= len + ladderGap;
        side *= -1;
      }
    }

    // Exit Portal Gate on the far snowy cliff welcoming you back to the next Downhill Stage!
    const nextDownhillTheme = downhillThemes[(stageIdx + 1) % 4];
    const zPortalDown = zBase - 694;
    this._addStagePortal(this.terrain.getValleyCenterX(zPortalDown), zPortalDown, 'downhill');
    this.stagePortals.push({
      z: zPortalDown,
      stageNum: stageNum + 1,
      zone: 'downhill',
      downhillTheme: nextDownhillTheme,
      passed: false,
    });

    this.nextSpawnZ = zBase - 700;
  }

  /**
   * Builds dramatic visual abyss environments far beneath suspended surf ramps:
   * - 0: Cloud Chasm (billowing sunlit alpine clouds drifting far below)
   * - 1: Neon Void (glowing synthwave plasma energy sheet & suspended crystal monoliths)
   * - 2: Volcanic Rift (glowing molten lava riverbed & rising ember spires)
   */
  _buildAbyssFloorMesh(zStart, zEnd, grade, depthBelow, halfWidth, mat) {
    const segs = 24;
    const positions = [];
    const indices = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const z = zStart - t * (zStart - zEnd);
      const cx = this.terrain.getValleyCenterX(z);
      const y = z * grade - depthBelow;
      positions.push(cx - halfWidth, y, z);
      positions.push(cx + halfWidth, y, z);
      if (i > 0) {
        const a = (i - 1) * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        indices.push(a, b, c, b, d, c);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return new THREE.Mesh(geo, mat);
  }

  _addAbyssBackdrop(zStart, zEnd, themeIdx, grade) {
    const group = new THREE.Group();
    const spanLen = zStart - zEnd;

    if (themeIdx === 0) {
      // Sea of sunlit low-poly alpine cloudbanks floating 32-48m below the ramps
      const cloudGeo = new THREE.DodecahedronGeometry(1.0, 1);
      for (let i = 0; i < 24; i++) {
        const s1 = Math.sin(this.runSeed + i * 37.1) * 43758.5453;
        const r1 = s1 - Math.floor(s1);
        const s2 = Math.sin(this.runSeed + i * 91.3) * 43758.5453;
        const r2 = s2 - Math.floor(s2);
        const cz = zStart - (i / 24) * spanLen;
        const cx = this.terrain.getValleyCenterX(cz) + (r1 - 0.5) * 115;
        const cy = cz * grade - 34 - r2 * 16;

        const puff = new THREE.Mesh(cloudGeo, this.cloudMat);
        puff.position.set(cx, cy, cz);
        puff.scale.set(16 + r1 * 18, 5 + r2 * 4.5, 14 + r2 * 16);
        group.add(puff);
      }
    } else if (themeIdx === 1) {
      // Glowing Neon Plasma Abyss ribbon following the valley floor 48m below the slope!
      group.add(this._buildAbyssFloorMesh(zStart + 10, zEnd - 10, grade, 48, 78, this.neonVoidMat));

      for (let i = 0; i < 16; i++) {
        const s1 = Math.sin(this.runSeed + i * 53.7) * 43758.5453;
        const r1 = s1 - Math.floor(s1);
        const cz = zStart - (i / 16) * spanLen;
        const side = i % 2 === 0 ? 1 : -1;
        const cx = this.terrain.getValleyCenterX(cz) + side * (32 + r1 * 28);
        const cy = cz * grade - 38 - r1 * 10;

        const spire = new THREE.Mesh(this.spireGeo, this.crystalMat);
        spire.position.set(cx, cy, cz);
        spire.scale.set(2.4, 2.8, 2.4);
        spire.rotation.set(r1 * 0.3, r1 * 3, side * 0.2);
        group.add(spire);
      }
    } else if (themeIdx === 2) {
      // Molten Lava Rift glowing 48m below the slope + outer volcanic spires
      group.add(this._buildAbyssFloorMesh(zStart + 10, zEnd - 10, grade, 48, 78, this.lavaMat));

      for (let i = 0; i < 14; i++) {
        const s1 = Math.sin(this.runSeed + i * 73.1) * 43758.5453;
        const r1 = s1 - Math.floor(s1);
        const cz = zStart - (i / 14) * spanLen;
        const side = i % 2 === 0 ? 1 : -1;
        const cx = this.terrain.getValleyCenterX(cz) + side * (32 + r1 * 26);
        const cy = cz * grade - 40;

        const spire = new THREE.Mesh(this.spireGeo, this.rockMat);
        spire.position.set(cx, cy, cz);
        spire.scale.set(3.2, 3.0, 3.2);
        group.add(spire);
      }
    } else {
      // Aurora Abyss: glowing emerald aurora floor 48m below the slope + outer icy crystal monoliths!
      group.add(this._buildAbyssFloorMesh(zStart + 10, zEnd - 10, grade, 48, 78, this.auroraVoidMat));

      for (let i = 0; i < 18; i++) {
        const s1 = Math.sin(this.runSeed + i * 61.9) * 43758.5453;
        const r1 = s1 - Math.floor(s1);
        const cz = zStart - (i / 18) * spanLen;
        const side = i % 2 === 0 ? 1 : -1;
        const cx = this.terrain.getValleyCenterX(cz) + side * (32 + r1 * 28);
        const cy = cz * grade - 38 - r1 * 10;

        const spire = new THREE.Mesh(this.spireGeo, this.iceCrystalMat);
        spire.position.set(cx, cy, cz);
        spire.scale.set(2.3, 3.1, 2.3);
        spire.rotation.set(r1 * 0.25, r1 * 3.1, side * 0.18);
        group.add(spire);
      }
    }

    this.scene.add(group);
    this.decorations.push({ z: zEnd, mesh: group });
  }

  /**
   * Builds a giant illuminated canyon portal archway marking SURF ZONE (cyan) or DOWNHILL STAGE (gold).
   */
  _addStagePortal(x, z, zone) {
    const y = this.terrain.getHeight(x, z);
    const group = new THREE.Group();
    const halfSpan = 16;
    const height = 13.5;

    const accentMat = zone === 'surf' ? this.surfEdgeMat : this.kickerLipMat;
    const postGeo = new THREE.BoxGeometry(0.95, height + 6, 0.95);

    for (const s of [-1, 1]) {
      const post = new THREE.Mesh(postGeo, this.deckFrameMat);
      post.position.set(x + s * halfSpan, y + height * 0.5 - 2.0, z);
      group.add(post);

      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.35, height, 1.05), accentMat);
      strip.position.set(x + s * (halfSpan - 0.35), y + height * 0.5, z);
      group.add(strip);
    }

    const topBar = new THREE.Mesh(new THREE.BoxGeometry(halfSpan * 2 + 1.2, 1.1, 1.1), accentMat);
    topBar.position.set(x, y + height, z);
    group.add(topBar);

    this.scene.add(group);
    this.decorations.push({ z, mesh: group });
  }

  /**
   * Adds an interactive alpine ski-trail gate (twin poles + flags that turn emerald when carved through!)
   */
  _addSlalomGate(x, z, isOrange, gateHalf = 6.2) {
    const group = new THREE.Group();
    const poleMat = isOrange ? this.kickerLipMat : this.surfEdgeMat;
    const meshes = [];

    for (const s of [-1, 1]) {
      const px = x + s * gateHalf;
      const py = this.terrain.getHeight(px, z);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 4.4, 6), poleMat);
      pole.position.set(px, py + 2.0, z);
      group.add(pole);
      meshes.push(pole);

      const flag = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.82, 0.09), poleMat);
      flag.position.set(px - s * 0.62, py + 3.6, z);
      group.add(flag);
      meshes.push(flag);
    }

    this.scene.add(group);
    this.decorations.push({ z, mesh: group });
    this.slalomGates.push({
      x,
      z,
      halfWidth: gateHalf,
      passed: false,
      missed: false,
      meshes,
    });
  }

  /**
   * Draws a subtle translucent groomed trail ribbon hugging the snow between consecutive flag gates
   * so flagged ski trails read clearly right through dense timber!
   */
  _addTrailRibbon(waypoints) {
    if (!waypoints || waypoints.length < 2) return;
    const positions = [];
    const indices = [];
    const halfW = 3.2;
    let vIdx = 0;

    for (let i = 0; i < waypoints.length - 1; i++) {
      const a = waypoints[i];
      const b = waypoints[i + 1];
      const segs = 6;
      for (let s = 0; s <= segs; s++) {
        if (i > 0 && s === 0) continue;
        const t = s / segs;
        const cx = a.x + (b.x - a.x) * t;
        const cz = a.z + (b.z - a.z) * t;
        const yL = this.terrain.getHeight(cx - halfW, cz) + 0.14;
        const yR = this.terrain.getHeight(cx + halfW, cz) + 0.14;
        positions.push(cx - halfW, yL, cz);
        positions.push(cx + halfW, yR, cz);
        if (vIdx >= 2) {
          indices.push(vIdx - 2, vIdx - 1, vIdx, vIdx - 1, vIdx + 1, vIdx);
        }
        vIdx += 2;
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    const mesh = new THREE.Mesh(geo, this.trailRibbonMat);
    this.scene.add(mesh);
    this.decorations.push({ z: waypoints[waypoints.length - 1].z, mesh });
  }

  _sampleTrailX(trail, z) {
    if (!trail || trail.length === 0) return this.terrain.getValleyCenterX(z);
    if (z >= trail[0].z) return trail[0].x;
    for (let i = 0; i < trail.length - 1; i++) {
      const a = trail[i];
      const b = trail[i + 1];
      if (z <= a.z && z >= b.z) {
        const t = (a.z - z) / Math.max(0.01, a.z - b.z);
        return a.x + (b.x - a.x) * t;
      }
    }
    return trail[trail.length - 1].x;
  }

  /**
   * Populates 4 distinct downhill terrain archetypes while carving clear playable corridors
   * along every flagged ski trail!
   */
  _scatterTerrainStage(zStart, zEnd, trailCorridors, cfg) {
    const { mode, stageIdx, diff = 0 } = cfg;
    // Linear difficulty scaling: Stage 1 starts breezy & open, thickening smoothly as stageIdx climbs!
    const stepZ =
      mode === 'dense_timber' || mode === 'chute_slalom'
        ? Math.max(6.2, 11.0 - diff * 4.2)
        : Math.max(7.8, 12.2 - diff * 3.6);
    const perRow =
      mode === 'dense_timber'
        ? Math.min(14, Math.round(6 + diff * 7.5))
        : mode === 'chute_slalom'
        ? Math.min(13, Math.round(6 + diff * 6.5))
        : mode === 'boulder_field'
        ? Math.min(10, Math.round(5 + diff * 5.0))
        : Math.round(5 + diff * 3.0);

    for (let z = zStart; z > zEnd; z -= stepZ) {
      const valleyX = this.terrain.getValleyCenterX(z);

      for (let i = 0; i < perRow; i++) {
        const s1 = Math.sin(this.runSeed + z * 17.31 + i * 83.7) * 43758.5453;
        const r1 = s1 - Math.floor(s1);
        const s2 = Math.sin(this.runSeed + z * 31.19 + i * 127.3) * 43758.5453;
        const r2 = s2 - Math.floor(s2);

        let offsetX = (r1 - 0.5) * (WORLD.CANYON_HALF_WIDTH * 1.9);
        if (mode === 'powder_bowl') {
          const side = r1 > 0.5 ? 1 : -1;
          offsetX = side * (Math.max(15, 25 - diff * 8) + r2 * (WORLD.CANYON_HALF_WIDTH - 16));
        }

        const x = valleyX + offsetX;
        const zOff = z + (r2 - 0.5) * 6.5;

        // Carved trail corridor linearly tightens from generous 9.6m -> crisp technical 5.8m!
        let inCorridor = false;
        const basePad = mode === 'chute_slalom' ? 7.8 : mode === 'dense_timber' ? 9.4 : 9.6;
        const pad = Math.max(5.6, basePad - diff * 2.8);
        for (const tr of trailCorridors) {
          const tx = this._sampleTrailX(tr, zOff);
          if (Math.abs(x - tx) < pad) {
            inCorridor = true;
            break;
          }
        }
        if (inCorridor) continue;
        if (this._isNearAnyRamp(x, zOff, 10.0)) continue;

        const y = this.terrain.getHeight(x, zOff);
        const rockChance =
          mode === 'boulder_field' ? 0.68 : mode === 'dense_timber' ? 0.14 : 0.24;
        const isRock = r2 < rockChance;

        if (isRock) {
          const scale =
            mode === 'boulder_field' ? 1.8 + r1 * 2.8 : 1.4 + r1 * 1.9;
          const mesh = new THREE.Mesh(this.rockGeo, this.rockMat);
          mesh.position.set(x, y + scale * 0.45, zOff);
          mesh.scale.set(scale * 1.25, scale * 0.95, scale);
          mesh.rotation.set(r1 * 3, r2 * 6, r1 * 2);
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          this.scene.add(mesh);

          this.obstacles.push({
            type: 'rock',
            x,
            y,
            z: zOff,
            radius: scale * 0.88,
            height: scale * 1.15,
            mesh,
          });
        } else {
          const tree = this._createPineTree(0.95 + r1 * 0.85);
          tree.position.set(x, y - 1.15, zOff);
          this.scene.add(tree);

          this.obstacles.push({
            type: 'tree',
            x,
            y,
            z: zOff,
            radius: 0.95,
            height: 7.5 * (0.95 + r1 * 0.85),
            mesh: tree,
          });
        }
      }
    }
  }

  _nextPatternName(idx) {
    // Opening ramp is always a welcoming wedge drop-in directly aligned with the launch deck!
    if (idx === 0) return 'opening_drop';

    if (this.patternBag.length === 0) {
      // Shuffled non-repeating bag from this map's signature pattern pool
      this.patternBag = [...this.map.patterns];
      for (let i = this.patternBag.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [this.patternBag[i], this.patternBag[j]] = [this.patternBag[j], this.patternBag[i]];
      }
    }
    return this.patternBag.pop();
  }

  /**
   * Spawns varied, map-themed surf & freeride setpieces using a shuffled non-repeating bag
   * plus left/right mirroring and subtle length variations so every run feels fresh!
   */
  _spawnNextSetpiece() {
    const idx = this.patternIndex++;
    const z0 = this.nextSpawnZ;
    const centerX0 = this.terrain.getValleyCenterX(z0);

    const rand = (k) => {
      const s = Math.sin(this.runSeed + idx * 91.7 + k * 41.3) * 43758.5453;
      return s - Math.floor(s);
    };

    const pattern = this._nextPatternName(idx);
    const mirror = rand(9) > 0.5 ? 1 : -1;
    let advance = 130;

    if (pattern === 'opening_drop' || pattern === 'wedge_chain') {
      const isOpening = pattern === 'opening_drop';
      const len1 = isOpening ? 78 : 66 + Math.round(rand(1) * 16);
      const x1 = isOpening ? centerX0 + 4.8 : centerX0 + (rand(2) - 0.5) * 16;
      this._addRamp({
        type: 'wedge',
        x: x1,
        z: z0,
        length: len1,
        halfWidth: 10.2,
        peakHeight: 12.1,
        elevOffset: -0.5,
        rotY: -this.terrain.getValleySlopeX(z0 - len1 * 0.5) * 0.72,
        lipLift: 0.95,
      });

      const sideDir = isOpening ? -1 : mirror;
      const zMid = z0 - len1 - 17;
      const ringX = this.terrain.getValleyCenterX(zMid) + sideDir * 6.5;
      this._addRing(ringX, this.terrain.getHeight(ringX, zMid) + 8.8, zMid);

      const z2 = z0 - len1 - 33;
      const len2 = 68 + Math.round(rand(3) * 14);
      const x2 = this.terrain.getValleyCenterX(z2 - len2 * 0.4) + sideDir * 12.5;
      this._addRamp({
        type: 'wedge',
        x: x2,
        z: z2,
        length: len2,
        halfWidth: 10.2,
        peakHeight: 12.1,
        elevOffset: -0.5,
        rotY: -this.terrain.getValleySlopeX(z2 - len2 * 0.5) * 0.72,
        lipLift: 1.05,
      });

      this._scatterForest(z0 - 15, z2 - len2 - 12);
      advance = len1 + 33 + len2 + 30;
    } else if (pattern === 'halfpipe_corridor') {
      const len = 76 + Math.round(rand(1) * 16);
      const valleyMid = this.terrain.getValleyCenterX(z0 - len * 0.5);
      const rot = -this.terrain.getValleySlopeX(z0 - len * 0.5) * 0.72;

      this._addRamp({
        type: 'right_ramp',
        x: valleyMid - 21,
        z: z0,
        length: len,
        halfWidth: 10.6,
        peakHeight: 12.6,
        elevOffset: -0.5,
        rotY: rot,
        lipLift: 1.05,
      });

      this._addRamp({
        type: 'left_ramp',
        x: valleyMid + 21,
        z: z0 - 8,
        length: len,
        halfWidth: 10.6,
        peakHeight: 12.6,
        elevOffset: -0.5,
        rotY: rot,
        lipLift: 1.05,
      });

      const zKick = z0 - 26;
      const xKick = this.terrain.getValleyCenterX(zKick);
      this._addRamp({
        type: 'kicker',
        x: xKick,
        z: zKick,
        length: 20,
        halfWidth: 6.0,
        peakHeight: 5.4,
        elevOffset: -0.3,
        rotY: rot,
        lipLift: 0,
      });

      const zRing = zKick - 32;
      const xRing = this.terrain.getValleyCenterX(zRing);
      this._addRing(xRing, this.terrain.getHeight(xRing, zRing) + 9.4, zRing);

      this._scatterForest(z0 + 5, z0 - len - 22);
      advance = len + 38;
    } else if (pattern === 'slalom_weave') {
      let curZ = z0;
      let side = mirror;
      const count = this.map.id === 'aurora' || this.map.id === 'cyber' ? 4 : 3;

      for (let step = 0; step < count; step++) {
        const len = 54 + Math.round(rand(step + 2) * 12);
        const cX = this.terrain.getValleyCenterX(curZ - len * 0.5);
        const rot = -this.terrain.getValleySlopeX(curZ - len * 0.5) * 0.7;
        const xPos = cX + side * (11.5 + rand(step + 6) * 3.5);

        this._addRamp({
          type: side > 0 ? 'left_ramp' : 'right_ramp',
          x: xPos,
          z: curZ,
          length: len,
          halfWidth: 10.4,
          peakHeight: 12.4,
          elevOffset: -0.4,
          rotY: rot + side * 0.06,
          lipLift: 0.95,
        });

        if (step < count - 1) {
          const zMid = curZ - len - 14;
          const xMid = this.terrain.getValleyCenterX(zMid);
          this._addRing(xMid, this.terrain.getHeight(xMid, zMid) + 8.4, zMid);
        }

        curZ -= len + 28;
        side *= -1;
      }

      this._scatterForest(z0 + 5, curZ - 10);
      advance = z0 - curZ + 22;
    } else if (pattern === 'step_down_surf') {
      // Cascading elevated step-down surf walls (high -> mid -> low wide wedge!)
      let curZ = z0;
      let side = mirror;
      const elevs = [3.6, 1.4, -0.4];

      for (let step = 0; step < 3; step++) {
        const len = 52 + step * 8;
        const cX = this.terrain.getValleyCenterX(curZ - len * 0.5);
        const rot = -this.terrain.getValleySlopeX(curZ - len * 0.5) * 0.72;
        const type = step === 2 ? 'wedge' : side > 0 ? 'left_ramp' : 'right_ramp';
        const xPos = step === 2 ? cX : cX + side * 12;

        this._addRamp({
          type,
          x: xPos,
          z: curZ,
          length: len,
          halfWidth: 10.2,
          peakHeight: 12.0,
          elevOffset: elevs[step],
          rotY: rot,
          lipLift: step === 2 ? 1.2 : 0.75,
        });

        const zRing = curZ - len - 13;
        const xRing = this.terrain.getValleyCenterX(zRing) - side * 4;
        this._addRing(xRing, this.terrain.getHeight(xRing, zRing) + 9.2 + elevs[step] * 0.5, zRing);

        curZ -= len + 26;
        side *= -1;
      }

      this._scatterForest(z0 + 5, curZ - 10);
      advance = z0 - curZ + 20;
    } else if (pattern === 'sky_bridge') {
      // Split High/Low Route: High elevated central surf spine with 2 bonus rings vs low kicker chute!
      const lenLead = 46;
      const cX0 = this.terrain.getValleyCenterX(z0 - lenLead * 0.5);
      const rot0 = -this.terrain.getValleySlopeX(z0 - lenLead * 0.5) * 0.72;

      // Launch ramp feeding up onto the Sky Bridge
      this._addRamp({
        type: 'kicker',
        x: cX0,
        z: z0,
        length: 20,
        halfWidth: 6.5,
        peakHeight: 5.8,
        elevOffset: -0.2,
        rotY: rot0,
        lipLift: 0,
      });

      const zBridge = z0 - 34;
      const lenBridge = 86;
      const xBridge = this.terrain.getValleyCenterX(zBridge - lenBridge * 0.5);
      const rotB = -this.terrain.getValleySlopeX(zBridge - lenBridge * 0.5) * 0.72;

      this._addRamp({
        type: 'wedge',
        x: xBridge,
        z: zBridge,
        length: lenBridge,
        halfWidth: 9.6,
        peakHeight: 11.4,
        elevOffset: 3.4, // Elevated sky-spine!
        rotY: rotB,
        lipLift: 1.2,
      });

      // Twin high-value bonus rings along the sky bridge crest
      for (const frac of [0.35, 0.85]) {
        const zr = zBridge - lenBridge * frac;
        const xr = this.terrain.getValleyCenterX(zr);
        this._addRing(xr, this.terrain.getHeight(xr, zr) + 14.5, zr);
      }

      // Low-road flanking freeride kicker on the side
      const zSide = zBridge - 32;
      const xSide = this.terrain.getValleyCenterX(zSide) + mirror * 22;
      this._addRamp({
        type: 'kicker',
        x: xSide,
        z: zSide,
        length: 19,
        halfWidth: 6.0,
        peakHeight: 5.5,
        elevOffset: -0.3,
        rotY: rotB,
        lipLift: 0,
      });

      this._scatterForest(z0 + 5, zBridge - lenBridge - 18);
      advance = 34 + lenBridge + 36;
    } else if (pattern === 'ring_tunnel') {
      // Long hyper-boost surf wall lined with 3 consecutive rings along the sweet spot!
      const len = 96;
      const side = mirror;
      const cX = this.terrain.getValleyCenterX(z0 - len * 0.5);
      const rot = -this.terrain.getValleySlopeX(z0 - len * 0.5) * 0.72;

      this._addRamp({
        type: side > 0 ? 'left_ramp' : 'right_ramp',
        x: cX + side * 12,
        z: z0,
        length: len,
        halfWidth: 11.2,
        peakHeight: 13.4,
        elevOffset: -0.4,
        rotY: rot,
        lipLift: 1.15,
      });

      for (const frac of [0.22, 0.52, 0.82]) {
        const u = len * frac;
        const zr = z0 - u * Math.cos(rot);
        const xr = cX + side * 12 - side * 4.5 - u * Math.sin(rot);
        this._addRing(xr, this.terrain.getHeight(xr, zr) + 7.2, zr);
      }

      this._scatterForest(z0 + 5, z0 - len - 18);
      advance = len + 34;
    } else if (pattern === 'curved_spiral_surf') {
      // Sweeping 3-segment curving banked surf arc (~34° smooth turn across the valley!)
      const side = mirror;
      let arcX = this.terrain.getValleyCenterX(z0) + side * 14;
      let arcZ = z0;
      let arcRot = -this.terrain.getValleySlopeX(arcZ) * 0.7;
      const segLen = 46;

      for (let seg = 0; seg < 3; seg++) {
        this._addRamp({
          type: side > 0 ? 'left_ramp' : 'right_ramp',
          x: arcX,
          z: arcZ,
          length: segLen,
          halfWidth: 11.2,
          peakHeight: 13.4,
          elevOffset: -0.4,
          rotY: arcRot,
          lipLift: seg === 2 ? 1.25 : 0.0,
        });
        if (seg === 1) {
          const zr = arcZ - segLen * 0.5;
          const xr = arcX - side * 4.8;
          this._addRing(xr, this.terrain.getHeight(xr, zr) + 8.5, zr);
        }
        arcX -= Math.sin(arcRot) * (segLen - 2);
        arcZ -= Math.cos(arcRot) * (segLen - 2);
        arcRot -= side * 0.16;
      }

      this._scatterForest(z0 + 5, arcZ - 16);
      advance = z0 - arcZ + 32;
    } else if (pattern === 'bridge_overpass') {
      // Dramatic elevated Sky-Bridge Overpass surf wedge crossing over a lower twin-wall channel!
      const len = 84;
      const vMid = this.terrain.getValleyCenterX(z0 - len * 0.5);
      const rot = -this.terrain.getValleySlopeX(z0 - len * 0.5) * 0.72;

      // High overpass central wedge + bonus top ring
      this._addRamp({
        type: 'wedge',
        x: vMid,
        z: z0 - 10,
        length: len - 10,
        halfWidth: 9.2,
        peakHeight: 11.0,
        elevOffset: 4.4,
        rotY: rot,
        lipLift: 1.2,
      });
      this._addRing(vMid, this.terrain.getHeight(vMid, z0 - 48) + 16.5, z0 - 48);

      // Lower flanking surf walls + lower tunnel ring
      this._addRamp({
        type: 'right_ramp',
        x: vMid - 22,
        z: z0,
        length: len,
        halfWidth: 10.6,
        peakHeight: 12.6,
        elevOffset: -0.5,
        rotY: rot,
        lipLift: 1.0,
      });
      this._addRamp({
        type: 'left_ramp',
        x: vMid + 22,
        z: z0,
        length: len,
        halfWidth: 10.6,
        peakHeight: 12.6,
        elevOffset: -0.5,
        rotY: rot,
        lipLift: 1.0,
      });
      this._addRing(vMid, this.terrain.getHeight(vMid, z0 - 78) + 7.2, z0 - 78);

      this._scatterForest(z0 + 5, z0 - len - 18);
      advance = len + 36;
    } else if (pattern === 'gap_transfer_chain') {
      // Rapid 4-ramp alternating S-curve air-strafe transfer ladder!
      let curZ = z0;
      let side = mirror;
      for (let s = 0; s < 4; s++) {
        const len = 46;
        const cX = this.terrain.getValleyCenterX(curZ - len * 0.5);
        this._addRamp({
          type: 'wedge',
          x: cX + side * 14,
          z: curZ,
          length: len,
          halfWidth: 10.4,
          peakHeight: 12.4,
          elevOffset: -0.4,
          rotY: -this.terrain.getValleySlopeX(curZ - len * 0.5) * 0.72,
          lipLift: 1.1,
        });
        if (s < 3) {
          const zr = curZ - len - 11;
          const xr = this.terrain.getValleyCenterX(zr);
          this._addRing(xr, this.terrain.getHeight(xr, zr) + 8.8, zr);
        }
        curZ -= len + 22;
        side *= -1;
      }
      this._scatterForest(z0 + 5, curZ - 14);
      advance = z0 - curZ + 22;
    } else if (pattern === 'double_decker_surf') {
      // Twin-tier stacked surf walls: high bonus upper tier above a wider lower safety tier!
      const len = 88;
      const side = mirror;
      const cX = this.terrain.getValleyCenterX(z0 - len * 0.5);
      const rot = -this.terrain.getValleySlopeX(z0 - len * 0.5) * 0.72;

      this._addRamp({
        type: side > 0 ? 'left_ramp' : 'right_ramp',
        x: cX + side * 14,
        z: z0,
        length: len,
        halfWidth: 11.4,
        peakHeight: 13.6,
        elevOffset: -0.5,
        rotY: rot,
        lipLift: 1.05,
      });
      this._addRamp({
        type: side > 0 ? 'left_ramp' : 'right_ramp',
        x: cX + side * 18,
        z: z0 - 6,
        length: len - 12,
        halfWidth: 9.0,
        peakHeight: 10.6,
        elevOffset: 6.2,
        rotY: rot,
        lipLift: 1.2,
      });
      for (const frac of [0.3, 0.72]) {
        const zr = z0 - len * frac;
        const xr = cX + side * 12;
        this._addRing(xr, this.terrain.getHeight(xr, zr) + 14.5, zr);
      }

      this._scatterForest(z0 + 5, z0 - len - 18);
      advance = len + 34;
    } else if (pattern === 'canyon_mega_kickers') {
      // Big-Air Freeride Park: 3 staggered kickers + twin angled landing surf walls
      const rot = -this.terrain.getValleySlopeX(z0 - 35) * 0.72;
      for (let k = 0; k < 3; k++) {
        const zk = z0 - k * 34;
        const xk = this.terrain.getValleyCenterX(zk) + (k - 1) * 14 * mirror;
        this._addRamp({
          type: 'kicker',
          x: xk,
          z: zk,
          length: 21,
          halfWidth: 6.4,
          peakHeight: 6.0,
          elevOffset: -0.3,
          rotY: rot,
          lipLift: 0,
        });

        const zr = zk - 24;
        const xr = this.terrain.getValleyCenterX(zr) + (k - 1) * 13 * mirror;
        this._addRing(xr, this.terrain.getHeight(xr, zr) + 10.6, zr);
      }

      // Catch surf wedge at the bottom of the kicker park
      const zCatch = z0 - 102;
      const lenCatch = 72;
      const xCatch = this.terrain.getValleyCenterX(zCatch - lenCatch * 0.5);
      this._addRamp({
        type: 'wedge',
        x: xCatch,
        z: zCatch,
        length: lenCatch,
        halfWidth: 10.8,
        peakHeight: 12.8,
        elevOffset: -0.5,
        rotY: -this.terrain.getValleySlopeX(zCatch - lenCatch * 0.5) * 0.72,
        lipLift: 1.1,
      });

      this._scatterForest(z0 + 5, zCatch - lenCatch - 15);
      advance = 102 + lenCatch + 34;
    } else {
      // powder_park: Twin kickers + hero central surf spine
      const zK = z0;
      const cX = this.terrain.getValleyCenterX(zK);
      const rot = -this.terrain.getValleySlopeX(zK - 20) * 0.72;

      this._addRamp({
        type: 'kicker',
        x: cX - 15,
        z: zK,
        length: 19,
        halfWidth: 5.8,
        peakHeight: 5.3,
        elevOffset: -0.3,
        rotY: rot,
        lipLift: 0,
      });

      this._addRamp({
        type: 'kicker',
        x: cX + 15,
        z: zK - 10,
        length: 19,
        halfWidth: 5.8,
        peakHeight: 5.3,
        elevOffset: -0.3,
        rotY: rot,
        lipLift: 0,
      });

      const zSpine = zK - 46;
      const lenSpine = 90;
      const xSpine = this.terrain.getValleyCenterX(zSpine - lenSpine * 0.5);
      this._addRamp({
        type: 'wedge',
        x: xSpine,
        z: zSpine,
        length: lenSpine,
        halfWidth: 10.6,
        peakHeight: 12.6,
        elevOffset: -0.5,
        rotY: -this.terrain.getValleySlopeX(zSpine - lenSpine * 0.5) * 0.72,
        lipLift: 1.25,
      });

      const zEndRing = zSpine - lenSpine - 20;
      const xEndRing = this.terrain.getValleyCenterX(zEndRing);
      this._addRing(xEndRing, this.terrain.getHeight(xEndRing, zEndRing) + 9.8, zEndRing);

      this._scatterForest(z0 + 5, zEndRing - 15);
      advance = 46 + lenSpine + 42;
    }

    this.nextSpawnZ -= advance;
  }

  _addRing(x, y, z) {
    const mesh = new THREE.Mesh(this.ringGeo, this.ringMat);
    mesh.position.set(x, y, z);
    this.scene.add(mesh);
    this.rings.push({ x, y, z, radius: 5.4, collected: false, mesh });
  }

  _addRamp(cfg) {
    const {
      type,
      x,
      z,
      length,
      halfWidth,
      peakHeight,
      elevOffset = -0.5,
      rotY = 0,
      lipLift = 1.0,
      floating = false,
    } = cfg;

    const endX = x - Math.sin(rotY) * length;
    const endZ = z - Math.cos(rotY) * length;
    const grade = this.map.slopeGrade ?? WORLD.SLOPE_GRADE;

    // Floating chasm ramps anchor to the nominal mountain slope rather than the -72m abyss floor!
    const baseY = floating
      ? z * grade + elevOffset
      : this.terrain.getHeight(x, z) + elevOffset;
    const endGroundY = floating
      ? endZ * grade + elevOffset
      : this.terrain.getHeight(endX, endZ) + elevOffset;
    const slopePerM = (endGroundY - baseY) / length;

    const ramp = {
      type,
      x,
      y: baseY,
      z,
      endZ: Math.min(z, endZ),
      length,
      halfWidth,
      peakHeight,
      rotY,
      cosY: Math.cos(rotY),
      sinY: Math.sin(rotY),
      slopePerM,
      lipLift,
      floating,
      minLx: type === 'right_ramp' ? 0 : -halfWidth,
      maxLx: type === 'left_ramp' ? 0 : halfWidth,
      mesh: null,
    };

    ramp.mesh = this._buildRampMesh(ramp);
    this.scene.add(ramp.mesh);
    this.ramps.push(ramp);
    return ramp;
  }

  _evalRampSurfaceY(ramp, lx, u) {
    const t = Math.max(0, Math.min(1, u / ramp.length));
    const spineY = ramp.y + u * ramp.slopePerM;

    if (ramp.type === 'kicker') {
      return spineY + ramp.peakHeight * Math.pow(t, 1.65);
    }

    let lipExtra = 0;
    if (t > 0.82 && ramp.lipLift > 0) {
      const lt = (t - 0.82) / 0.18;
      lipExtra = ramp.lipLift * lt * lt;
    }

    const frac = Math.min(1, Math.abs(lx) / ramp.halfWidth);
    const crossH = ramp.peakHeight * (1 - frac);

    return spineY + crossH + lipExtra;
  }

  _buildRampMesh(ramp) {
    const group = new THREE.Group();
    const segU = 20;
    const isKicker = ramp.type === 'kicker';

    const buildFace = (lx0, lx1, mat) => {
      const segX = isKicker ? 4 : 3;
      const positions = [];
      const uvs = [];
      const indices = [];

      for (let iu = 0; iu <= segU; iu++) {
        const u = (iu / segU) * ramp.length;
        for (let ix = 0; ix <= segX; ix++) {
          const lx = lx0 + (ix / segX) * (lx1 - lx0);
          const wy = this._evalRampSurfaceY(ramp, lx, u);
          const wx = ramp.x + lx * ramp.cosY - u * ramp.sinY;
          const wz = ramp.z - lx * ramp.sinY - u * ramp.cosY;
          positions.push(wx, wy, wz);
          uvs.push(ix / segX, u / 16);
        }
      }

      const stride = segX + 1;
      for (let iu = 0; iu < segU; iu++) {
        for (let ix = 0; ix < segX; ix++) {
          const a = iu * stride + ix;
          const b = a + 1;
          const c = (iu + 1) * stride + ix;
          const d = c + 1;
          indices.push(a, b, c, b, d, c);
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();

      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      return mesh;
    };

    const buildSkirt = (lxFixed, depthDown) => {
      const positions = [];
      const indices = [];
      for (let iu = 0; iu <= segU; iu++) {
        const u = (iu / segU) * ramp.length;
        const topY = this._evalRampSurfaceY(ramp, lxFixed, u);
        const botY = topY - depthDown;
        const wx = ramp.x + lxFixed * ramp.cosY - u * ramp.sinY;
        const wz = ramp.z - lxFixed * ramp.sinY - u * ramp.cosY;
        positions.push(wx, topY, wz);
        positions.push(wx, botY, wz);
      }
      for (let iu = 0; iu < segU; iu++) {
        const a = iu * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        indices.push(a, b, c, b, d, c);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      return new THREE.Mesh(geo, isKicker ? this.kickerMat : this.surfBaseMat);
    };

    const buildEndCap = (uFixed) => {
      const lxs =
        ramp.type === 'wedge'
          ? [-ramp.halfWidth, 0, ramp.halfWidth]
          : ramp.type === 'right_ramp'
          ? [0, ramp.halfWidth]
          : [-ramp.halfWidth, 0];

      const positions = [];
      const indices = [];
      const baseFloorY = ramp.y + uFixed * ramp.slopePerM - (ramp.floating ? 1.4 : 4.0);

      for (let i = 0; i < lxs.length; i++) {
        const lx = lxs[i];
        const wy = this._evalRampSurfaceY(ramp, lx, uFixed);
        const wx = ramp.x + lx * ramp.cosY - uFixed * ramp.sinY;
        const wz = ramp.z - lx * ramp.sinY - uFixed * ramp.cosY;
        positions.push(wx, wy, wz);
        positions.push(wx, baseFloorY, wz);
      }
      for (let i = 0; i < lxs.length - 1; i++) {
        const a = i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        indices.push(a, b, c, b, d, c);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      return new THREE.Mesh(geo, ramp.floating ? this.floatingHullMat : this.surfBaseMat);
    };

    if (isKicker) {
      group.add(buildFace(-ramp.halfWidth, ramp.halfWidth, this.kickerMat));
      group.add(buildSkirt(-ramp.halfWidth, 9));
      group.add(buildSkirt(ramp.halfWidth, 9));

      const lipU = ramp.length;
      const lipY = this._evalRampSurfaceY(ramp, 0, lipU);
      const lipX = ramp.x - lipU * ramp.sinY;
      const lipZ = ramp.z - lipU * ramp.cosY;
      const lipBar = new THREE.Mesh(
        new THREE.BoxGeometry(ramp.halfWidth * 2, 0.35, 0.9),
        this.kickerLipMat
      );
      lipBar.position.set(lipX, lipY - 0.1, lipZ);
      lipBar.rotation.y = ramp.rotY;
      group.add(lipBar);

      for (const s of [-1, 1]) {
        const fx = ramp.x + s * (ramp.halfWidth + 0.3) * ramp.cosY - lipU * ramp.sinY;
        const fz = ramp.z - s * (ramp.halfWidth + 0.3) * ramp.sinY - lipU * ramp.cosY;
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.2, 6), this.kickerLipMat);
        pole.position.set(fx, lipY + 1.4, fz);
        group.add(pole);
      }
    } else {
      const skirtDepth = ramp.floating ? 1.5 : 6;
      if (ramp.type === 'wedge' || ramp.type === 'right_ramp') {
        group.add(buildFace(0, ramp.halfWidth, this.surfIceMat));
        group.add(buildSkirt(ramp.halfWidth, skirtDepth));
      }
      if (ramp.type === 'wedge' || ramp.type === 'left_ramp') {
        group.add(buildFace(-ramp.halfWidth, 0, this.surfIceMat));
        group.add(buildSkirt(-ramp.halfWidth, skirtDepth));
      }
      if (ramp.type !== 'wedge') {
        group.add(buildSkirt(0, ramp.floating ? ramp.peakHeight + 1.4 : ramp.peakHeight + 6));
      }
      group.add(buildEndCap(0));
      group.add(buildEndCap(ramp.length));

      // Floating chasm ramps get an extra sleek glowing underside keel rail so they visibly float in air!
      if (ramp.floating) {
        const keelPts = [];
        for (let iu = 0; iu <= segU; iu++) {
          const u = (iu / segU) * ramp.length;
          const wy = ramp.y + u * ramp.slopePerM - 1.3;
          const wx = ramp.x - u * ramp.sinY;
          const wz = ramp.z - u * ramp.cosY;
          keelPts.push(new THREE.Vector3(wx, wy, wz));
        }
        const keelRail = new THREE.Mesh(
          new THREE.TubeGeometry(new THREE.CatmullRomCurve3(keelPts), 16, 0.24, 6, false),
          this.surfEdgeMat
        );
        group.add(keelRail);
      }

      const spinePts = [];
      for (let iu = 0; iu <= segU; iu++) {
        const u = (iu / segU) * ramp.length;
        const wy = this._evalRampSurfaceY(ramp, 0, u) + 0.08;
        const wx = ramp.x - u * ramp.sinY;
        const wz = ramp.z - u * ramp.cosY;
        spinePts.push(new THREE.Vector3(wx, wy, wz));
      }
      const spineCurve = new THREE.CatmullRomCurve3(spinePts);
      const spineRail = new THREE.Mesh(
        new THREE.TubeGeometry(spineCurve, 22, 0.2, 6, false),
        this.surfEdgeMat
      );
      group.add(spineRail);
    }

    return group;
  }

  queryRampContact(pos, radius = 0.9) {
    let bestHit = null;
    let minAbsDist = Infinity;

    for (let i = 0; i < this.ramps.length; i++) {
      const r = this.ramps[i];
      if (pos.z > r.z + 6 || pos.z < r.endZ - 6) continue;

      const dx = pos.x - r.x;
      const dz = pos.z - r.z;

      const lx = dx * r.cosY - dz * r.sinY;
      const u = -(dx * r.sinY + dz * r.cosY);

      if (u < -0.5 || u > r.length + 0.4) continue;
      if (lx < r.minLx - 0.5 || lx > r.maxLx + 0.5) continue;

      const clampedU = Math.max(0, Math.min(r.length, u));
      const clampedLx = Math.max(r.minLx, Math.min(r.maxLx, lx));

      const surfY = this._evalRampSurfaceY(r, clampedLx, clampedU);

      const eps = 0.25;
      let sampleLxA = clampedLx;
      let sampleLxB = clampedLx;
      if (r.type === 'wedge') {
        if (clampedLx >= 0) {
          sampleLxA = Math.max(0, clampedLx - eps);
          sampleLxB = Math.min(r.maxLx, clampedLx + eps);
        } else {
          sampleLxA = Math.max(r.minLx, clampedLx - eps);
          sampleLxB = Math.min(0, clampedLx + eps);
        }
      } else {
        sampleLxA = Math.max(r.minLx, clampedLx - eps);
        sampleLxB = Math.min(r.maxLx, clampedLx + eps);
      }

      const dLx = Math.max(0.01, sampleLxB - sampleLxA);
      const dydLx =
        (this._evalRampSurfaceY(r, sampleLxB, clampedU) -
          this._evalRampSurfaceY(r, sampleLxA, clampedU)) /
        dLx;

      const uA = Math.max(0, clampedU - eps);
      const uB = Math.min(r.length, clampedU + eps);
      const dU = Math.max(0.01, uB - uA);
      const dydU =
        (this._evalRampSurfaceY(r, clampedLx, uB) -
          this._evalRampSurfaceY(r, clampedLx, uA)) /
        dU;

      const tLxX = r.cosY, tLxY = dydLx, tLxZ = -r.sinY;
      const tUX = -r.sinY, tUY = dydU, tUZ = -r.cosY;

      const nx = tUY * tLxZ - tUZ * tLxY;
      const ny = tUZ * tLxX - tUX * tLxZ;
      const nz = tUX * tLxY - tUY * tLxX;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      const normal = new THREE.Vector3(nx / nLen, ny / nLen, nz / nLen);
      if (normal.y < 0) normal.negate();

      const dy = pos.y - surfY;
      const signedDist = dy * normal.y;

      if (signedDist <= radius && signedDist >= -2.4) {
        const absD = Math.abs(signedDist);
        if (absD < minAbsDist) {
          minAbsDist = absD;
          let faceSide = 0;
          if (r.type !== 'kicker') {
            if (r.type === 'right_ramp') faceSide = 1;
            else if (r.type === 'left_ramp') faceSide = -1;
            else faceSide = clampedLx >= 0 ? 1 : -1;
          }

          bestHit = {
            ramp: r,
            normal,
            surfY,
            signedDist,
            penetration: radius - signedDist,
            u: clampedU,
            lx: clampedLx,
            faceSide,
            isKicker: r.type === 'kicker',
            nearExit: clampedU > r.length * 0.88,
          };
        }
      }
    }

    return bestHit;
  }

  checkRings(pos) {
    let hitRing = null;
    for (const ring of this.rings) {
      if (ring.collected) continue;
      const distSq =
        (pos.x - ring.x) ** 2 +
        (pos.y - ring.y) ** 2 +
        (pos.z - ring.z) ** 2;
      if (distSq < ring.radius * ring.radius) {
        ring.collected = true;
        ring.mesh.material = this.ringHitMat;
        hitRing = ring;
        break;
      }
    }
    return hitRing;
  }

  checkObstacleCollision(pos, playerRadius = 0.65) {
    for (let i = 0; i < this.obstacles.length; i++) {
      const o = this.obstacles[i];
      if (Math.abs(pos.z - o.z) > 6) continue;
      if (pos.y > o.y + o.height) continue;

      const dx = pos.x - o.x;
      const dz = pos.z - o.z;
      const hitR = o.radius + playerRadius;
      if (dx * dx + dz * dz < hitR * hitR) {
        return o;
      }
    }
    return null;
  }

  _scatterForest(zStart, zEnd) {
    const diff = this.getDifficultyAtZ((zStart + zEnd) * 0.5);
    const stepZ = Math.max(9.5, 16.5 - diff * 5.5); // Starts spacious, gets progressively denser!
    const baseCount = this.map.treeDensity ?? 4;
    const count = Math.min(10, Math.round(Math.max(2, baseCount - 1) + diff * 4.5));
    const theme = this.map.obstacleTheme || 'alpine';
    const rampPad = Math.max(9.5, 14.0 - diff * 3.5);

    for (let z = zStart; z > zEnd; z -= stepZ) {
      const valleyX = this.terrain.getValleyCenterX(z);

      for (let i = 0; i < count; i++) {
        const s1 = Math.sin(this.runSeed + z * 13.37 + i * 71.1) * 43758.5453;
        const r1 = s1 - Math.floor(s1);
        const s2 = Math.sin(this.runSeed + z * 29.73 + i * 113.9) * 43758.5453;
        const r2 = s2 - Math.floor(s2);

        const offsetX = (r1 - 0.5) * (WORLD.CANYON_HALF_WIDTH * 1.9);
        const x = valleyX + offsetX;
        const zOff = z + (r2 - 0.5) * 10;

        if (zOff > -65 && Math.abs(offsetX) < 26) continue;
        if (this._isNearAnyRamp(x, zOff, rampPad)) continue;

        const y = this.terrain.getHeight(x, zOff);
        const isRock = r2 > 0.76;

        if (theme === 'crystal' && !isRock) {
          // Neon Citadel crystal monolith spires
          const scale = 0.9 + r1 * 0.95;
          const spire = new THREE.Mesh(this.spireGeo, this.crystalMat);
          spire.position.set(x, y + 3.2 * scale, zOff);
          spire.scale.set(scale, scale * 1.15, scale);
          spire.rotation.y = r2 * Math.PI;
          spire.castShadow = true;
          this.scene.add(spire);

          this.obstacles.push({
            type: 'crystal',
            x,
            y,
            z: zOff,
            radius: 1.05 * scale,
            height: 8.5 * scale,
            mesh: spire,
          });
        } else if (theme === 'arctic' && r2 > 0.55 && !isRock) {
          // Aurora Summit glowing emerald ice spires mixed with arctic pines
          const scale = 0.85 + r1 * 0.8;
          const spire = new THREE.Mesh(this.spireGeo, this.iceCrystalMat);
          spire.position.set(x, y + 3.0 * scale, zOff);
          spire.scale.set(scale, scale, scale);
          spire.rotation.y = r2 * Math.PI;
          spire.castShadow = true;
          this.scene.add(spire);

          this.obstacles.push({
            type: 'crystal',
            x,
            y,
            z: zOff,
            radius: 1.0 * scale,
            height: 8.0 * scale,
            mesh: spire,
          });
        } else if (isRock) {
          const scale = 1.4 + r1 * 1.9;
          const mesh = new THREE.Mesh(this.rockGeo, this.rockMat);
          mesh.position.set(x, y + scale * 0.45, zOff);
          mesh.scale.set(scale * 1.2, scale * (theme === 'canyon' ? 1.4 : 0.85), scale);
          mesh.rotation.set(r1 * 3, r2 * 6, r1 * 2);
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          this.scene.add(mesh);

          this.obstacles.push({
            type: 'rock',
            x,
            y,
            z: zOff,
            radius: scale * 0.9,
            height: scale * (theme === 'canyon' ? 1.6 : 1.1),
            mesh,
          });
        } else {
          const tree = this._createPineTree(0.85 + r1 * 0.65);
          tree.position.set(x, y - 1.15, zOff);
          this.scene.add(tree);

          this.obstacles.push({
            type: 'tree',
            x,
            y,
            z: zOff,
            radius: 0.95,
            height: 7.5 * (0.85 + r1 * 0.65),
            mesh: tree,
          });
        }
      }
    }
  }

  _isNearAnyRamp(x, z, pad) {
    for (let i = 0; i < this.ramps.length; i++) {
      const r = this.ramps[i];
      if (z > r.z + pad + 14 || z < r.endZ - pad - 18) continue;
      const dx = x - r.x;
      const dz = z - r.z;
      const lx = dx * r.cosY - dz * r.sinY;
      const u = -(dx * r.sinY + dz * r.cosY);
      if (u > -pad - 12 && u < r.length + pad + 18 && lx > r.minLx - pad && lx < r.maxLx + pad) {
        return true;
      }
    }
    return false;
  }

  _createPineTree(scale) {
    const group = new THREE.Group();

    const trunk = new THREE.Mesh(this.trunkGeo, this.trunkMat);
    trunk.position.y = 0.7;
    trunk.castShadow = true;
    group.add(trunk);

    const c1 = new THREE.Mesh(this.cone1Geo, this.pineMat);
    c1.position.y = 4.0;
    c1.castShadow = true;
    group.add(c1);

    const c2 = new THREE.Mesh(this.cone2Geo, this.pineMat);
    c2.position.y = 6.2;
    c2.castShadow = true;
    group.add(c2);

    const c3 = new THREE.Mesh(this.cone3Geo, this.pineSnowMat);
    c3.position.y = 8.1;
    c3.castShadow = true;
    group.add(c3);

    group.scale.setScalar(scale);
    return group;
  }
}
