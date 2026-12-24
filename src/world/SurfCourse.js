import * as THREE from 'three';
import { WORLD, MAPS, GAUNTLET_CHUNKS } from '../config.js';
import {
  createRockMaps,
  createBarkMaps,
  createBrushedMetalMaps,
  createContactShadowTexture,
  createChasmShaderMaterial,
} from '../graphics/ProceduralTextures.js';
import { buildExtraDownhillChunk } from './DownhillChunks.js';
import { buildExtraSurfChunk } from './SurfChunks.js';
import { PropFactory } from './PropFactory.js';
import { buildFinishArena, FINISH_THEMES } from './FinishArenaBuilder.js';
import { buildSecretScenicChunk } from './SecretScenicBuilder.js';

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
    this.rails = []; // Grindable steel park rails & fallen forest logs!
    this.rings = [];
    this.obstacles = [];
    this.decorations = []; // Visual trail ribbons, stage portal arches, abyss backdrops
    this.slalomGates = []; // Interactive flagged trail gates!
    this.stagePortals = []; // { z, stageNum, zone: 'surf' | 'downhill', downhillTheme, surfTheme, passed }

    // Modular Variable-Length Chunk Timeline (630-1120m Downhill <-> 490-910m Surf Chasms!)
    this.chunkTimeline = [];
    this.nextTimelineZ = 0;
    this.nextChunkIdx = 0;
    this.nextSpawnChunkIdx = 0;
    this.chunkLock = null; // null = full rotation, or { kind: 'downhill' | 'surf', themeIdx }
    this._weatherState = 'clear';
    this._weatherHoldLeft = 1;

    this.nextSpawnZ = -22;
    this.nextStageIdx = 0;
    this.patternIndex = 0;
    this.patternBag = [];
    this.runSeed = Math.random() * 10000;
    this.forcedSeed = null;
    this.raceConfig = null;
    this._debugFinishThemeIdx = null;
    this.finishZ = null;
    this._finishArchBuilt = false;
    this._finishArena = null;
    this._finishElapsed = 0;
    this.secretMode = false;
    this._secretScene = null;
    this._secretElapsed = 0;
    this._chunkUpdaters = [];
    this._chunkElapsed = 0;
    this.graphicsMode = 'enhanced';

    // Reusable scratch vectors for slope-aligning contact shadows (zero per-prop allocs)
    this._upVec = new THREE.Vector3(0, 1, 0);
    this._tmpNormal = new THREE.Vector3();
    this._tmpQuat = new THREE.Quaternion();

    this._initMaterials();
    this._initSharedGeometries();
    this._initProps();
    this._applyMapMaterials();

    // Register chunk provider directly with Terrain so cliff chasms match variable-length surf chunks exactly!
    if (this.terrain && typeof this.terrain.setChunkProvider === 'function') {
      this.terrain.setChunkProvider((z) => this.getChunkAtZ(z));
    }
  }

  setMap(mapConfig) {
    this.map = mapConfig || MAPS.glacier;
    this._applyMapMaterials();
    this.reset();
  }

  setChunkLock(lock) {
    this.chunkLock = lock || null;
  }

  setForcedSeed(seed) {
    this.forcedSeed = typeof seed === 'number' && Number.isFinite(seed) ? seed : null;
  }

  setDebugFinish(themeIdx) {
    this._debugFinishThemeIdx = Number.isInteger(themeIdx) ? themeIdx : null;
  }

  setSecretMode(flag) {
    this.secretMode = Boolean(flag);
  }

  triggerSecretCelebration() {
    if (this._secretScene && typeof this._secretScene.triggerCelebration === 'function') {
      this._secretScene.triggerCelebration();
    }
  }

  registerChunkUpdater(entry) {
    if (entry && typeof entry.update === 'function') {
      this._chunkUpdaters.push(entry);
    }
  }

  setRaceConfig(cfg) {
    this.raceConfig = cfg ? { ...cfg } : null;
    this.setForcedSeed(cfg && typeof cfg.seed === 'number' ? cfg.seed : null);
    this.finishZ = null;
    this._finishArchBuilt = false;
  }

  getFinishZ() {
    return this.finishZ;
  }

  /**
   * Returns normalized [0..100] progress segments along the race course
   * for downhill chunks, surf chasms, and the final 300m finish arena.
   */
  getRaceProgressSegments() {
    if (!this.raceConfig || !Number.isFinite(this.finishZ) || this.finishZ >= 0) return [];
    const totalLen = Math.abs(this.finishZ);
    const raceChunkCount = this.raceConfig.skiOnly
      ? this.raceConfig.totalStages
      : this.raceConfig.totalStages * 2;
    const segments = [];
    for (let i = 0; i < raceChunkCount && i < this.chunkTimeline.length; i++) {
      const ch = this.chunkTimeline[i];
      const startPct = Math.max(0, Math.min(100, (Math.abs(ch.zStart) / totalLen) * 100));
      const endPct = Math.max(0, Math.min(100, (Math.abs(ch.zEnd) / totalLen) * 100));
      if (endPct > startPct) {
        segments.push({
          startPct,
          endPct,
          kind: ch.kind === 'surf' ? 'surf' : 'downhill',
        });
      }
    }
    const finishStartPct = Math.max(0, Math.min(100, ((totalLen - 300) / totalLen) * 100));
    if (finishStartPct < 100) {
      segments.push({
        startPct: finishStartPct,
        endPct: 100,
        kind: 'finish',
      });
    }
    return segments;
  }

  getRaceRespawnPoint(z) {
    const ch = this.getChunkAtZ(z);
    if (ch && ch.kind === 'surf') {
      // Find the nearest non-kicker surf ramp within +-45m of z
      let bestRamp = null;
      let bestDist = Infinity;
      for (let i = 0; i < this.ramps.length; i++) {
        const r = this.ramps[i];
        if (r.type === 'kicker') continue;
        if (r.z >= z - 45 && r.endZ <= z + 45) {
          const midZ = (r.z + r.endZ) * 0.5;
          const dist = Math.abs(midZ - z);
          if (dist < bestDist) {
            bestDist = dist;
            bestRamp = r;
          }
        }
      }

      if (bestRamp) {
        const r = bestRamp;
        const entryU = Math.min(6, r.length * 0.25);
        const midLx =
          r.type === 'left_ramp'
            ? -r.halfWidth * 0.35
            : r.type === 'right_ramp'
            ? r.halfWidth * 0.35
            : 0;
        const sx = r.x + midLx * r.cosY - entryU * r.sinY;
        const sz = r.z - 6;
        const sy = Math.max(
          r.y + Math.max(4, r.peakHeight * 0.72) + 1.8,
          this._evalRampSurfaceY(r, midLx, entryU) + 1.8
        );
        return new THREE.Vector3(sx, sy, sz);
      }

      // No nearby surf ramp: safely place on launch apron before chasm or exit apron after chasm
      const midChZ = (ch.zStart + ch.zEnd) * 0.5;
      const apronZ = z >= midChZ ? Math.min(0, ch.zStart + 8) : ch.zEnd - 12;
      const ax = this.terrain.getValleyCenterX(apronZ);
      const ay = this.terrain.getHeight(ax, apronZ) + 2.2;
      return new THREE.Vector3(ax, ay, apronZ);
    }

    // Downhill chunk or fallback: center of valley well above snow, clear of obstacles
    let rz = z;
    let vx = this.terrain.getValleyCenterX(rz);
    let vy = this.terrain.getHeight(vx, rz) + 2.2;
    const spawn = new THREE.Vector3(vx, vy, rz);
    for (let attempt = 0; attempt < 12; attempt++) {
      if (!this.checkObstacleCollision(spawn, 1.4)) break;
      rz -= 10;
      const nextCh = this.getChunkAtZ(rz);
      if (nextCh && nextCh.kind === 'surf') break;
      vx = this.terrain.getValleyCenterX(rz);
      vy = this.terrain.getHeight(vx, rz) + 2.2;
      spawn.set(vx, vy, rz);
    }
    return spawn;
  }

  setGraphicsMode(mode) {
    const nextMode = mode === 'classic' ? 'classic' : 'enhanced';
    this.graphicsMode = nextMode;
    const isEnhanced = nextMode === 'enhanced';

    this._applyGraphicsModeMaterials();
    this._updatePineAltColor();
    if (this.props) {
      this.props.setGraphicsMode(nextMode);
    }

    // Update live abyss chasm floor meshes and boulder AO shadow discs immediately
    for (let i = 0; i < this.decorations.length; i++) {
      const dec = this.decorations[i];
      dec.mesh.traverse((c) => {
        if (c.userData && typeof c.userData.abyssThemeIdx === 'number') {
          const idx = c.userData.abyssThemeIdx;
          if (idx === 0) {
            c.visible = isEnhanced;
          }
          c.material = isEnhanced ? this._chasmShaderMats[idx] : this._chasmClassicMats[idx];
        }
        if (c.userData && (c.userData.isContactShadow || c.userData.enhancedOnly)) {
          c.visible = isEnhanced;
        }
      });
    }

    // Update live pine tree extra tiers and grounded contact shadows immediately
    for (let i = 0; i < this.obstacles.length; i++) {
      const obs = this.obstacles[i];
      if (!obs.mesh) continue;
      obs.mesh.traverse((c) => {
        if (c.userData && (c.userData.isContactShadow || c.userData.enhancedOnly)) {
          c.visible = isEnhanced;
        }
      });
    }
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
    this._basePineHex = 0x1d4d3e;
    this.trunkMat = new THREE.MeshStandardMaterial({ color: 0x4b3426, roughness: 0.9 });
    this.pineMat = new THREE.MeshStandardMaterial({ color: 0x1d4d3e, roughness: 0.82, flatShading: true });
    this.pineMatAlt = new THREE.MeshStandardMaterial({ color: 0x153d31, roughness: 0.85, flatShading: true });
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

    // Rail Grinding Materials (Terrain Park Steel Rails & Forest Timber Logs)
    this.steelRailMat = new THREE.MeshStandardMaterial({
      color: 0xffc83b,
      emissive: 0xff8c00,
      emissiveIntensity: 0.55,
      roughness: 0.22,
      metalness: 0.72,
    });
    this.steelRailCyanMat = new THREE.MeshStandardMaterial({
      color: 0x5ef2ff,
      emissive: 0x1ac8ff,
      emissiveIntensity: 0.65,
      roughness: 0.22,
      metalness: 0.72,
    });
    this.steelRailMagentaMat = new THREE.MeshStandardMaterial({
      color: 0xff5ed8,
      emissive: 0xc81ea8,
      emissiveIntensity: 0.6,
      roughness: 0.22,
      metalness: 0.72,
    });
    this.steelRailMintMat = new THREE.MeshStandardMaterial({
      color: 0x4dffb8,
      emissive: 0x16b87c,
      emissiveIntensity: 0.55,
      roughness: 0.22,
      metalness: 0.72,
    });
    this.boxDeckMat = new THREE.MeshStandardMaterial({
      color: 0x1c2c42,
      roughness: 0.28,
      metalness: 0.35,
    });
    this.steelPostMat = new THREE.MeshStandardMaterial({
      color: 0x1f2e42,
      roughness: 0.55,
      metalness: 0.6,
    });
    this.logBarkMat = new THREE.MeshStandardMaterial({
      color: 0x6b472e,
      roughness: 0.88,
      flatShading: true,
    });

    // Procedural PBR surface maps & animated chasm GLSL shaders ('enhanced' mode)
    this._rockMaps = createRockMaps();
    this._barkMaps = createBarkMaps();
    this._metalMaps = createBrushedMetalMaps();

    this.contactShadowTex = createContactShadowTexture();
    this.contactShadowMat = new THREE.MeshBasicMaterial({
      map: this.contactShadowTex,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });

    this.cloudShaderMat = createChasmShaderMaterial(0);
    this.neonShaderMat = createChasmShaderMaterial(1);
    this.lavaShaderMat = createChasmShaderMaterial(2);
    this.auroraShaderMat = createChasmShaderMaterial(3);
    this.skyBridgeShaderMat = createChasmShaderMaterial(4);
    this.crystalCanyonShaderMat = createChasmShaderMaterial(5);
    this.stormAbyssShaderMat = createChasmShaderMaterial(6);
    this.goldenSpiralShaderMat = createChasmShaderMaterial(7);
    this.zeroGRingsShaderMat = createChasmShaderMaterial(8);

    this._chasmShaderMats = [
      this.cloudShaderMat,
      this.neonShaderMat,
      this.lavaShaderMat,
      this.auroraShaderMat,
      this.skyBridgeShaderMat,
      this.crystalCanyonShaderMat,
      this.stormAbyssShaderMat,
      this.goldenSpiralShaderMat,
      this.zeroGRingsShaderMat,
    ];
    this._chasmClassicMats = [
      this.cloudMat,
      this.neonVoidMat,
      this.lavaMat,
      this.auroraVoidMat,
      this.cloudMat,
      this.neonVoidMat,
      this.auroraVoidMat,
      this.lavaMat,
      this.neonVoidMat,
    ];

    this._enhancedMatConfigs = [
      { mat: this.steelRailMat, maps: this._metalMaps, classic: { roughness: 0.22, metalness: 0.72 }, enhanced: { roughness: 0.88, metalness: 0.82, bumpScale: 0.06 } },
      { mat: this.steelRailCyanMat, maps: this._metalMaps, classic: { roughness: 0.22, metalness: 0.72 }, enhanced: { roughness: 0.88, metalness: 0.82, bumpScale: 0.06 } },
      { mat: this.steelRailMagentaMat, maps: this._metalMaps, classic: { roughness: 0.22, metalness: 0.72 }, enhanced: { roughness: 0.88, metalness: 0.82, bumpScale: 0.06 } },
      { mat: this.steelRailMintMat, maps: this._metalMaps, classic: { roughness: 0.22, metalness: 0.72 }, enhanced: { roughness: 0.88, metalness: 0.82, bumpScale: 0.06 } },
      { mat: this.steelPostMat, maps: this._metalMaps, classic: { roughness: 0.55, metalness: 0.6 }, enhanced: { roughness: 1.0, metalness: 0.7, bumpScale: 0.06 } },
      { mat: this.boxDeckMat, maps: this._metalMaps, classic: { roughness: 0.28, metalness: 0.35 }, enhanced: { roughness: 0.95, metalness: 0.45, bumpScale: 0.06 } },
      { mat: this.logBarkMat, maps: this._barkMaps, classic: { roughness: 0.88, metalness: 0.0 }, enhanced: { roughness: 1.0, metalness: 0.0, bumpScale: 0.14 } },
      { mat: this.trunkMat, maps: this._barkMaps, classic: { roughness: 0.9, metalness: 0.0 }, enhanced: { roughness: 1.0, metalness: 0.0, bumpScale: 0.14 } },
      { mat: this.rockMat, maps: this._rockMaps, classic: { roughness: 0.88, metalness: 0.0 }, enhanced: { roughness: 1.0, metalness: 0.0, bumpScale: 0.18 } },
    ];

    this._applyGraphicsModeMaterials();
  }

  _applyGraphicsModeMaterials() {
    const isEnhanced = this.graphicsMode === 'enhanced';
    for (const cfg of this._enhancedMatConfigs) {
      const m = cfg.mat;
      if (isEnhanced) {
        m.bumpMap = cfg.maps.bumpMap;
        m.roughnessMap = cfg.maps.roughnessMap;
        m.bumpScale = cfg.enhanced.bumpScale;
        m.roughness = cfg.enhanced.roughness;
        m.metalness = cfg.enhanced.metalness;
      } else {
        m.bumpMap = null;
        m.roughnessMap = null;
        m.bumpScale = 0;
        m.roughness = cfg.classic.roughness;
        m.metalness = cfg.classic.metalness;
      }
      m.needsUpdate = true;
    }
  }

  _updatePineAltColor() {
    this.pineMatAlt.color.setHex(this._basePineHex);
    if (this.graphicsMode === 'enhanced') {
      this.pineMatAlt.color.multiplyScalar(0.8);
    }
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
      this._basePineHex = 0x3a4a2e;
      this.pineMat.color.setHex(this._basePineHex);
      this.kickerLipMat.color.setHex(0xffd166);
      this.kickerLipMat.emissive.setHex(0xff8800);
    } else if (this.map.obstacleTheme === 'arctic') {
      this._basePineHex = 0x13424a;
      this.pineMat.color.setHex(this._basePineHex);
      this.kickerLipMat.color.setHex(0x4dffb8);
      this.kickerLipMat.emissive.setHex(0x16b87c);
    } else if (this.map.obstacleTheme === 'crystal') {
      this._basePineHex = 0x2d1a54;
      this.pineMat.color.setHex(this._basePineHex);
      this.kickerLipMat.color.setHex(0xff4fd8);
      this.kickerLipMat.emissive.setHex(0xc81ea8);
    } else {
      this._basePineHex = 0x1d4d3e;
      this.pineMat.color.setHex(this._basePineHex);
      this.kickerLipMat.color.setHex(0xff8c2b);
      this.kickerLipMat.emissive.setHex(0xff6200);
    }
    this._updatePineAltColor();
  }

  _initSharedGeometries() {
    this.ringGeo = new THREE.TorusGeometry(4.6, 0.32, 10, 28);
    this.trunkGeo = new THREE.CylinderGeometry(0.32, 0.62, 5.4, 6);
    this.cone0Geo = new THREE.ConeGeometry(3.05, 3.7, 8);
    this.cone1Geo = new THREE.ConeGeometry(2.6, 4.4, 7);
    this.cone2Geo = new THREE.ConeGeometry(2.05, 3.8, 7);
    this.cone3Geo = new THREE.ConeGeometry(1.35, 3.0, 7);
    this.rockGeo = new THREE.DodecahedronGeometry(1.0, 0);
    this.spireGeo = new THREE.ConeGeometry(1.4, 9.5, 5);
    this.cloudGeo = new THREE.DodecahedronGeometry(1.0, 1);
    this.shadowDiscGeo = new THREE.PlaneGeometry(1, 1);
    this.shadowDiscGeo.rotateX(-Math.PI / 2);
  }

  _initProps() {
    this.props = new PropFactory({
      trunkMat: this.trunkMat,
      pineMat: this.pineMat,
      pineMatAlt: this.pineMatAlt,
      pineSnowMat: this.pineSnowMat,
      rockMat: this.rockMat,
      crystalMat: this.crystalMat,
      iceCrystalMat: this.iceCrystalMat,
      contactShadowMat: this.contactShadowMat,
      shadowDiscGeo: this.shadowDiscGeo,
    });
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
    for (const rail of this.rails) {
      this.scene.remove(rail.mesh);
      rail.mesh.traverse((c) => {
        if (c.geometry && !this._isSharedGeo(c.geometry)) c.geometry.dispose();
      });
    }
    for (const ring of this.rings) {
      this.scene.remove(ring.mesh);
    }
    for (const obs of this.obstacles) {
      if (obs.mesh) this.scene.remove(obs.mesh);
    }
    for (const dec of this.decorations) {
      this.scene.remove(dec.mesh);
      dec.mesh.traverse((c) => {
        if (c.isInstancedMesh) {
          c.dispose();
        }
        if (c.geometry && !c.userData?.isSharedPropGeo && !this._isSharedGeo(c.geometry)) {
          c.geometry.dispose();
        }
      });
    }
    this.ramps = [];
    this.rails = [];
    this.rings = [];
    this.obstacles = [];
    this.decorations = [];
    this.slalomGates = [];
    this.stagePortals = [];

    this.chunkTimeline = [];
    this.nextTimelineZ = 0;
    this.nextChunkIdx = 0;
    this.nextSpawnChunkIdx = 0;
    this.nextSpawnZ = this.map.mode === 'staged' ? 0 : -22;
    this.nextStageIdx = 0;
    this.patternIndex = 0;
    this.patternBag = [];
    this.runSeed = this.forcedSeed !== null ? this.forcedSeed : Math.floor(Math.random() * 100000);
    this.finishZ = null;
    this._finishArchBuilt = false;
    if (this._finishArena) {
      this._finishArena.dispose();
      this.scene.remove(this._finishArena.group);
      this._finishArena = null;
      this._finishElapsed = 0;
    }
    if (this._secretScene) {
      this._secretScene.dispose();
      this._secretScene = null;
      this._secretElapsed = 0;
    }
    this._chunkUpdaters = [];
    this._chunkElapsed = 0;
    // Fresh warped mountain every run (must precede any portal/chunk spawning)
    if (this.terrain && typeof this.terrain.setSeed === 'function') {
      this.terrain.setSeed(this.runSeed);
    }

    // Pick initial weather ('clear' or 'light') and hold for 1-2 chunks before transitioning
    const initRoll = Math.abs(Math.sin(this.runSeed * 0.37));
    this._weatherState = initRoll > 0.55 ? 'light' : 'clear';
    this._weatherHoldLeft = 1;

    if (this.secretMode && this.map.mode === 'staged') {
      const secretCh = {
        index: 0,
        stageIdx: 0,
        stageNum: 1,
        kind: 'downhill',
        zStart: 0,
        zEnd: -1280,
        length: 1280,
        diff: 0,
        downhillThemeIdx: 99,
        downhillTheme: 'STARLIGHT SKYLINE',
        surfThemeIdx: 0,
        surfTheme: 'STARLIGHT SKYLINE',
        weather: 'light',
      };
      this.chunkTimeline = [secretCh];
      this.nextTimelineZ = -1280;
      this.nextChunkIdx = 1;
      this.nextSpawnChunkIdx = 1;
      this._secretScene = buildSecretScenicChunk(this, secretCh);
      this.finishZ = this._secretScene.finishZ;
      return;
    }

    if (this.map.mode === 'staged') {
      if (this.chunkLock && this.chunkLock.kind === 'surf') {
        // Reserve a solid snow launch apron (z = 0..-48) straight into the selected surf chasm!
        this.nextTimelineZ = -48;
        this._ensureTimelineToZ(-3400);
        const xLaunch = this.terrain.getValleyCenterX(-34);
        this._addRamp({
          type: 'kicker',
          x: xLaunch,
          z: -20,
          length: 28,
          halfWidth: 46.0,
          peakHeight: 7.4,
          elevOffset: -0.3,
          floating: true,
          rotY: -this.terrain.getValleySlopeX(-34) * 0.72,
          lipLift: 0,
        });
        this._addStagePortal(this.terrain.getValleyCenterX(-48), -48, 'surf');
      } else {
        // Pre-populate timeline well ahead of terrain chunks before spawning the starting gate!
        this._ensureTimelineToZ(this.raceConfig ? -7500 : -3400);
        if (this._debugFinishThemeIdx !== null) {
          this.finishZ = -310;
        } else if (this.raceConfig) {
          const finishChunkIdx = this.raceConfig.skiOnly
            ? this.raceConfig.totalStages - 1
            : this.raceConfig.totalStages * 2 - 1;
          while (this.chunkTimeline.length <= finishChunkIdx) {
            this._ensureTimelineToZ(this.nextTimelineZ - 2200);
          }
          this.finishZ = this.chunkTimeline[finishChunkIdx].zEnd - 300;
        }
        this._addStagePortal(this.terrain.getValleyCenterX(-6), -6, 'downhill');
      }
    } else {
      this._buildStartPlatform();
    }
  }

  _isSharedGeo(geo) {
    if (this.props && this.props.isSharedGeo(geo)) return true;
    return (
      geo === this.ringGeo ||
      geo === this.trunkGeo ||
      geo === this.cone0Geo ||
      geo === this.cone1Geo ||
      geo === this.cone2Geo ||
      geo === this.cone3Geo ||
      geo === this.rockGeo ||
      geo === this.spireGeo ||
      geo === this.cloudGeo ||
      geo === this.shadowDiscGeo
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
   * Lazily extends the variable-length staged chunk timeline well past targetZ:
   * - Downhill Ski Chunks: 630m to 1120m (5 archetypes including Terrain Park!)
   * - Suspended Surf Chasm Chunks: 490m to 910m (4 rotating void themes!)
   * - Weather smoothly shifts every 1-2 chunks between 'clear', 'light', and 'medium' snowfall!
   */
  _ensureTimelineToZ(targetZ) {
    if (this.map.mode !== 'staged' || this.secretMode) return;
    const downhillList = GAUNTLET_CHUNKS.downhill;
    const surfList = GAUNTLET_CHUNKS.surf;
    const weatherStates = ['clear', 'light', 'medium'];

    while (this.nextTimelineZ > targetZ) {
      const idx = this.nextChunkIdx++;
      const skiOnlyRace = Boolean(this.raceConfig?.skiOnly);
      const isDownhill = this.chunkLock
        ? this.chunkLock.kind === 'downhill'
        : skiOnlyRace
        ? true
        : idx % 2 === 0;
      const stageIdx = skiOnlyRace ? idx : Math.floor(idx / 2);
      const stageNum = stageIdx + 1;

      const s1 = Math.sin(this.runSeed + idx * 71.3 + 19.1) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const s2 = Math.sin(this.runSeed + idx * 113.7 + 41.9) * 43758.5453;
      const r2 = s2 - Math.floor(s2);

      // Variable chunk lengths (-30% from v1.19 for crisp, balanced alpine pacing!)
      const length = isDownhill
        ? Math.round(630 + r1 * 490) // 630m .. 1120m downhill ski chunk!
        : Math.round(490 + r1 * 420); // 490m .. 910m suspended surf chunk!

      const zStart = this.nextTimelineZ;
      const zEnd = zStart - length;
      this.nextTimelineZ = zEnd;

      // Transition weather every 1-2 chunks smoothly between Clear -> Light -> Medium
      if (this._weatherHoldLeft <= 0) {
        const curIdx = weatherStates.indexOf(this._weatherState);
        // Step smoothly to a different intensity (preferring adjacent step so transitions feel natural)
        const candidates = weatherStates.filter((_, wi) => wi !== curIdx);
        this._weatherState = candidates[r2 > 0.5 ? 1 : 0];
        this._weatherHoldLeft = r1 > 0.45 ? 2 : 1;
      }
      this._weatherHoldLeft--;

      const diff = Math.min(1.25, stageIdx * 0.16);
      const customStage = this.raceConfig?.stageChunks?.[stageIdx];
      const downhillThemeIdx =
        customStage && Number.isInteger(customStage.downhill)
          ? ((customStage.downhill % downhillList.length) + downhillList.length) % downhillList.length
          : this.chunkLock && this.chunkLock.kind === 'downhill'
          ? this.chunkLock.themeIdx % downhillList.length
          : stageIdx % downhillList.length;
      const surfThemeIdx =
        customStage && Number.isInteger(customStage.surf)
          ? ((customStage.surf % surfList.length) + surfList.length) % surfList.length
          : this.chunkLock && this.chunkLock.kind === 'surf'
          ? this.chunkLock.themeIdx % surfList.length
          : stageIdx % surfList.length;

      this.chunkTimeline.push({
        index: idx,
        stageIdx,
        stageNum,
        kind: isDownhill ? 'downhill' : 'surf',
        zStart,
        zEnd,
        length,
        diff,
        downhillThemeIdx,
        downhillTheme: downhillList[downhillThemeIdx].name,
        surfThemeIdx,
        surfTheme: surfList[surfThemeIdx].name,
        weather: this._weatherState,
      });
    }
  }

  _getFinishTheme() {
    if (this._finishArena && this._finishArena.theme) {
      return this._finishArena.theme;
    }
    const rawIdx = this._debugFinishThemeIdx !== null ? this._debugFinishThemeIdx : this.raceConfig?.finishThemeIdx;
    if (Number.isInteger(rawIdx) && rawIdx >= 0 && rawIdx < FINISH_THEMES.length) {
      return FINISH_THEMES[rawIdx];
    }
    const fallbackIdx =
      ((Math.abs(Math.floor(this.runSeed || 0)) % FINISH_THEMES.length) + FINISH_THEMES.length) %
      FINISH_THEMES.length;
    return FINISH_THEMES[fallbackIdx] || { name: 'FINISH ARENA' };
  }

  getChunkAtZ(z) {
    if (this.map.mode !== 'staged') return null;
    if (this.secretMode) {
      return this.chunkTimeline[0] || null;
    }
    if ((this.raceConfig || this._debugFinishThemeIdx !== null) && this.finishZ !== null && z < this.finishZ + 300) {
      const totalStages = this.raceConfig ? this.raceConfig.totalStages : 1;
      const lastRaceIdx = this.raceConfig
        ? (this.raceConfig.skiOnly ? totalStages - 1 : totalStages * 2 - 1)
        : -1;
      const lastRaceCh = lastRaceIdx >= 0 ? this.chunkTimeline[lastRaceIdx] : null;
      const arenaName = this._getFinishTheme()?.name || 'FINISH ARENA';
      return {
        index: lastRaceIdx + 1,
        stageIdx: totalStages,
        stageNum: totalStages,
        kind: 'downhill',
        zStart: this.finishZ + 300,
        zEnd: this.finishZ - 2000,
        length: 2300,
        diff: lastRaceCh ? lastRaceCh.diff : 0.5,
        downhillThemeIdx: 0,
        downhillTheme: arenaName,
        surfThemeIdx: 0,
        surfTheme: arenaName,
        weather: 'clear',
      };
    }
    if (z > 0) {
      this._ensureTimelineToZ(-2400);
      return this.chunkTimeline[0] && z <= this.chunkTimeline[0].zStart
        ? this.chunkTimeline[0]
        : null;
    }
    this._ensureTimelineToZ(z - 2200);
    // Keep launch apron ahead of surf chunk 0 solid snow!
    if (this.chunkTimeline[0] && z > this.chunkTimeline[0].zStart) {
      return null;
    }
    let found = null;
    for (let i = 0; i < this.chunkTimeline.length; i++) {
      const ch = this.chunkTimeline[i];
      if (z <= ch.zStart && z > ch.zEnd) {
        found = ch;
        break;
      }
    }
    if (!found) {
      found = this.chunkTimeline[this.chunkTimeline.length - 1] || null;
    }
    if (found && this.raceConfig && this.finishZ !== null && z < this.finishZ + 300) {
      const arenaName = this._getFinishTheme()?.name || 'FINISH ARENA';
      return {
        ...found,
        downhillTheme: arenaName,
        surfTheme: arenaName,
      };
    }
    return found;
  }

  getWeatherAtZ(z) {
    if (this.map.mode === 'staged') {
      const ch = this.getChunkAtZ(z);
      return ch ? ch.weather : 'light';
    }
    // Endless maps also shift snowfall every ~900m
    const wIdx = Math.floor(Math.max(0, -z) / 900) % 3;
    return ['clear', 'light', 'medium'][wIdx];
  }

  getDifficultyAtZ(z) {
    const dist = Math.max(0, -z);
    if (this.map.mode === 'staged') {
      const ch = this.getChunkAtZ(z);
      return ch ? ch.diff : 0;
    }
    return Math.min(1.25, (dist / 700) * 0.18);
  }

  getCurrentStageInfo(playerZ) {
    const dist = Math.max(0, -playerZ);
    if (this.map.mode !== 'staged') {
      const level = Math.floor(dist / 700) + 1;
      return {
        staged: false,
        stageNum: level,
        zone: 'endless',
        weather: this.getWeatherAtZ(playerZ),
        diffPct: Math.round(Math.min(100, (this.getDifficultyAtZ(playerZ) / 1.0) * 100)),
      };
    }
    const ch = this.getChunkAtZ(playerZ);
    if (!ch) return null;
    return {
      staged: true,
      stageNum: ch.stageNum,
      zone: ch.kind,
      downhillTheme: ch.downhillTheme,
      surfTheme: ch.surfTheme,
      weather: ch.weather,
      diffPct: Math.round(Math.min(100, (ch.diff / 1.0) * 100)),
    };
  }

  /**
   * Returns void fall kill threshold when rider is over a variable-length Pure Surf chasm!
   */
  getAbyssKillInfo(pos) {
    if (this.map.mode !== 'staged') return null;
    const ch = this.getChunkAtZ(pos.z);
    if (!ch || ch.kind !== 'surf') return null;

    const distInto = ch.zStart - pos.z;
    const distFromEnd = pos.z - ch.zEnd;
    if (distInto <= 10 || distFromEnd <= 16) return null;

    const grade = this.map.slopeGrade ?? WORLD.SLOPE_GRADE;
    const nominalY = pos.z * grade;
    const killY = nominalY - 19.5;
    const reasons = [
      'LOST IN THE CLOUDS',
      'FELL INTO THE NEON VOID',
      'FELL INTO THE LAVA RIFT',
      'FELL INTO THE AURORA ABYSS',
    ];
    return { killY, reason: reasons[ch.surfThemeIdx % 4] };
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
    const spawnHorizon = playerZ - 900;
    if (this.map.mode === 'staged') {
      // Keep timeline pre-generated well ahead of Terrain chunks!
      this._ensureTimelineToZ(playerZ - 3200);
      while (
        this.nextSpawnChunkIdx < this.chunkTimeline.length &&
        this.chunkTimeline[this.nextSpawnChunkIdx].zStart > spawnHorizon
      ) {
        const raceChunkCount = this.raceConfig
          ? (this.raceConfig.skiOnly ? this.raceConfig.totalStages : this.raceConfig.totalStages * 2)
          : 0;
        if (this._debugFinishThemeIdx !== null || (this.raceConfig && this.nextSpawnChunkIdx >= raceChunkCount)) {
          break;
        }
        const ch = this.chunkTimeline[this.nextSpawnChunkIdx++];
        if (ch.kind === 'downhill') {
          this._buildDownhillChunk(ch);
        } else {
          this._buildSurfChunk(ch);
        }
      }
      if (
        (this.raceConfig || this._debugFinishThemeIdx !== null) &&
        this.finishZ !== null &&
        !this._finishArchBuilt &&
        this.finishZ > spawnHorizon
      ) {
        this._finishArchBuilt = true;
        this._buildFinishArch(this.finishZ);
      }
    } else {
      while (this.nextSpawnZ > spawnHorizon) {
        this._spawnNextSetpiece();
      }
    }

    for (const ring of this.rings) {
      if (ring.isHeart) {
        if (ring.collected) {
          ring.mesh.scale.multiplyScalar(1 + dt * 2.4);
        } else if (ring.baseY !== undefined) {
          ring.mesh.position.y = ring.baseY + Math.sin(this._secretElapsed * 2.2 + ring.z * 0.05) * 0.28;
        }
      } else {
        ring.mesh.rotation.z += dt * (ring.collected ? 6.5 : 1.5);
        if (ring.collected) {
          ring.mesh.scale.multiplyScalar(1 + dt * 2.8);
        }
      }
    }

    if (this._secretScene) {
      this._secretElapsed += dt;
      this._secretScene.update(dt, this._secretElapsed);
    }

    if (this._finishArena) {
      this._finishElapsed += dt;
      this._finishArena.update(dt, this._finishElapsed);
    }

    if (this._chunkUpdaters.length > 0) {
      this._chunkElapsed += dt;
      const tNow = this._chunkElapsed;
      for (let i = 0; i < this._chunkUpdaters.length; i++) {
        this._chunkUpdaters[i].update(dt, tNow);
      }
    }

    if (this.graphicsMode === 'enhanced' && this._chasmShaderMats) {
      for (let i = 0; i < this._chasmShaderMats.length; i++) {
        const sm = this._chasmShaderMats[i];
        if (sm && sm.uniforms && sm.uniforms.uTime) {
          sm.uniforms.uTime.value += dt;
        }
      }
    }

    const cleanupZ = playerZ + 55;
    const cullNearZ = playerZ + 24;
    const cullFarZ = playerZ - 380;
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

    this.rails = this.rails.filter((r) => {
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
        if (o.mesh) this.scene.remove(o.mesh);
        return false;
      }
      if (o.mesh) {
        o.mesh.visible = o.z <= cullNearZ && o.z >= cullFarZ;
      }
      return true;
    });

    this.decorations = this.decorations.filter((d) => {
      if (d.z > cleanupZ) {
        this.scene.remove(d.mesh);
        d.mesh.traverse((c) => {
          if (c.isInstancedMesh) {
            c.dispose();
          }
          if (c.geometry && !c.userData?.isSharedPropGeo && !this._isSharedGeo(c.geometry)) {
            c.geometry.dispose();
          }
        });
        return false;
      }
      if (d.isZBandBatch) {
        d.mesh.visible = d.zMin <= cullNearZ && d.zMax >= cullFarZ;
      } else if (d.isAmbientProp) {
        d.mesh.visible = d.z <= cullNearZ && d.z >= cullFarZ;
      }
      return true;
    });

    this.stagePortals = this.stagePortals.filter((p) => p.z <= cleanupZ);
    this.slalomGates = this.slalomGates.filter((g) => g.z <= cleanupZ);
    if (this._chunkUpdaters.length > 0) {
      this._chunkUpdaters = this._chunkUpdaters.filter((u) => u.zEnd === undefined || u.zEnd <= cleanupZ);
    }
  }

  /**
   * Builds a variable-length Downhill Ski Chunk (630m to 1120m!) across 5 archetypes:
   *   0: TIMBERLINE GLADES (dense pine woods + sinuous flagged trail + fallen timber grind logs)
   *   1: TERRAIN PARK      (slopestyle steel rails, twin rails, big-air park kickers & boost rings)
   *   2: BOULDER RUN       (granite avalanche field + split dual flagged trails + timber logs)
   *   3: POWDER BOWL       (open big-air terrain park with kickers, rings & bonus steel rails)
   *   4: CHUTE SLALOM      (tight pine-walled speed chute + rapid slalom gates + angled timber logs)
   * Always terminates with a full-width upward cliff ski-jump ramp & cyan Surf Portal!
   */
  _buildDownhillChunk(ch) {
    const { zStart, zEnd, length, stageIdx, stageNum, diff, downhillThemeIdx } = ch;
    const rand = (k) => {
      const s = Math.sin(this.runSeed + ch.index * 131.7 + k * 47.9) * 43758.5453;
      return s - Math.floor(s);
    };

    // Reserve the final 30m of the downhill chunk for the full-width cliff ski-jump launch ramp!
    const playLen = length - 34;
    const zPlayEnd = zStart - playLen;
    const safeStart = ch.index === 0 ? 36 : 22;
    let curSide = rand(1) > 0.5 ? 1 : -1;

    const trailCorridors = [];

    if (
      downhillThemeIdx >= 3 &&
      buildExtraDownhillChunk(this, ch, {
        rand,
        playLen,
        zPlayEnd,
        safeStart,
        curSide,
        trailCorridors,
      })
    ) {
      // Handled by DownhillChunks.js (3..7)
    } else if (downhillThemeIdx === 0) {
      // 0: TIMBERLINE GLADES — Dense pine woods + flagged trail + fallen timber logs to grind!
      const mainTrail = [];
      const gateStep = Math.round(44 - diff * 10);
      const gateHalf = Math.max(4.8, 7.6 - diff * 2.2);
      const swingBase = 7.5 + diff * 8.0;
      const swing = this._makeSwing(rand, 3, 6 + diff * 5, 0.012);
      for (let d = safeStart; d <= playLen - 22; d += gateStep + Math.round((rand(d + 61) - 0.5) * gateStep * 0.4)) {
        const gz = zStart - d;
        const valleyX = this.terrain.getValleyCenterX(gz);
        const gx = this._canyonClampX(
          valleyX + curSide * (swingBase + rand(d) * (7 + diff * 7)) + swing(d),
          gz
        );
        mainTrail.push({ x: gx, z: gz, halfWidth: gateHalf });
        this._addSlalomGate(gx, gz, curSide > 0, gateHalf);
        curSide *= -1;
      }
      this._addTrailRibbon(mainTrail);
      trailCorridors.push(mainTrail);

      // Keep the main forest trail pure, fast carving!
      // Spread 2-3 optional off-path bonus timber log spurs well apart across the 630-1120m forest!
      const numSidePaths = length >= 880 ? 3 : 2;
      const logZones = [];
      for (let s = 0; s < numSidePaths; s++) {
        const frac = numSidePaths === 2 ? (s === 0 ? 0.24 : 0.68) : s === 0 ? 0.18 : s === 1 ? 0.48 : 0.78;
        const dEntry = Math.round(Math.max(70, Math.min(playLen - 200, playLen * frac)));
        const side = (s + Math.floor(rand(71) * 2)) % 2 === 0 ? 1 : -1;
        const lenTiers = [15, 22, 32];
        const logLen = lenTiers[Math.floor(rand(dEntry + 5) * lenTiers.length)];
        const isCurved = rand(dEntry + 13) > 0.5;
        this._addForestSideRailPath(mainTrail, zStart - dEntry, side, {
          type: 'log',
          shape: isCurved ? 'c_rail' : 'straight',
          curveDir: rand(dEntry + 19) > 0.5 ? 1 : -1,
          length: logLen,
          height: 1.05,
        }, trailCorridors);
        logZones.push({ start: dEntry - 20, end: dEntry + 42 + logLen + 55 });
      }

      // Widely spaced powder kickers + boost rings on the main trail — NEVER placed beside a side log!
      for (let d = 160; d <= playLen - 110; d += 320) {
        if (logZones.some((lz) => d >= lz.start - 95 && d <= lz.end + 95)) continue;
        const kz = zStart - d;
        const tx = this._sampleTrailX(mainTrail, kz);
        const rot = -this.terrain.getValleySlopeX(kz - 10) * 0.72;
        this._addRamp({
          type: 'kicker',
          x: tx,
          z: kz,
          length: 19,
          halfWidth: Math.max(5.4, 7.2 - diff * 1.4),
          peakHeight: 5.2,
          elevOffset: -0.3,
          rotY: rot,
          lipLift: 0,
        });
        this._addRing(tx, this.terrain.getHeight(tx, kz - 25) + 9.2, kz - 25);
      }

      this._scatterTerrainStage(zStart - (ch.index === 0 ? 30 : 14), zPlayEnd, trailCorridors, {
        mode: 'dense_timber',
        stageIdx,
        diff,
      });
    } else if (downhillThemeIdx === 1) {
      // 1: TERRAIN PARK — Slopestyle steel down-rails, twin parallel rails, big-air kickers & rings!
      const parkTrail = [];
      const gateHalf = Math.max(5.5, 7.8 - diff * 1.6);
      const swing = this._makeSwing(rand, 7, 7 + diff * 4, 0.010);
      for (let d = safeStart; d <= playLen - 26; d += 76 + Math.round((rand(d + 61) - 0.5) * 26)) {
        const gz = zStart - d;
        const valleyX = this.terrain.getValleyCenterX(gz);
        const gx = this._canyonClampX(valleyX + curSide * (6 + rand(d) * 7) + swing(d), gz);
        parkTrail.push({ x: gx, z: gz, halfWidth: gateHalf });
        this._addSlalomGate(gx, gz, curSide > 0, gateHalf);
        curSide *= -1;
      }
      this._addTrailRibbon(parkTrail);
      trailCorridors.push(parkTrail);

      // Spacious slopestyle flow across the full 630-1120m park:
      // Varied Shape & Length Rail -> generous landing/carve -> Big-Air Kicker + Ring -> Twin Feature Combo!
      const parkColors = ['gold', 'cyan', 'magenta', 'mint'];
      const soloPool = [
        { shape: 'rainbow', minL: 24, maxL: 32, h: 1.15 },
        { shape: 'dfd', minL: 30, maxL: 38, h: 1.25 },
        { shape: 'c_rail', minL: 26, maxL: 34, h: 1.25 },
        { shape: 's_rail', minL: 32, maxL: 40, h: 1.25 },
        { shape: 'battleship', minL: 28, maxL: 36, h: 1.1 },
        { shape: 'double_barrel', minL: 24, maxL: 34, h: 1.3 },
        { shape: 'box', minL: 18, maxL: 26, h: 1.1 },
        { shape: 'straight', minL: 18, maxL: 40, h: 1.3 },
      ];
      // Deterministic shuffle per park chunk so every visit feels fresh
      const shuffledSolo = soloPool
        .map((spec, idx) => ({ spec, key: rand(idx * 17 + 31) }))
        .sort((a, b) => a.key - b.key)
        .map((e) => e.spec);

      let featureIdx = 0;
      let soloIdx = 0;
      for (let d = 80; d <= playLen - 90; d += 125) {
        const fz = zStart - d;
        const cx = this._sampleTrailX(parkTrail, fz);
        const rot = -this.terrain.getValleySlopeX(fz - 14) * 0.72;
        const kind = featureIdx % 3;

        if (kind === 0) {
          const spec = shuffledSolo[soloIdx % shuffledSolo.length];
          const rLen = Math.round(spec.minL + rand(d + 7) * (spec.maxL - spec.minL));
          const col = parkColors[(soloIdx + stageIdx) % parkColors.length];
          this._addRail({
            type: 'steel',
            shape: spec.shape,
            colorVariant: col,
            curveDir: rand(d + 23) > 0.5 ? 1 : -1,
            x: cx,
            z: fz,
            length: rLen,
            height: spec.h,
            rotY: rot,
          });
          soloIdx++;
        } else if (kind === 1) {
          // Big-air slopestyle park kicker + boost ring!
          this._addRamp({
            type: 'kicker',
            x: cx,
            z: fz,
            length: 20,
            halfWidth: 7.0,
            peakHeight: 5.8,
            elevOffset: -0.3,
            rotY: rot,
            lipLift: 0,
          });
          this._addRing(cx, this.terrain.getHeight(cx, fz - 27) + 10.2, fz - 27);
        } else {
          // Twin & staggered park combo lines (choose left or right, or transfer mid-air!)
          const comboPick = Math.floor(rand(d + 41) * 5);
          const colA = parkColors[(featureIdx + 1) % parkColors.length];
          const colB = parkColors[(featureIdx + 2) % parkColors.length];
          if (comboPick === 0) {
            // Forgiving funbox next to a long pro straight rail
            this._addRail({
              type: 'steel',
              shape: 'box',
              colorVariant: colA,
              x: cx - 5.2,
              z: fz,
              length: 20 + Math.round(rand(d + 3) * 6),
              height: 1.05,
              rotY: rot,
            });
            this._addRail({
              type: 'steel',
              shape: 'straight',
              colorVariant: colB,
              x: cx + 5.4,
              z: fz - 3,
              length: 30 + Math.round(rand(d + 9) * 8),
              height: 1.4,
              rotY: rot,
            });
          } else if (comboPick === 1) {
            // Twin opposite C-rails curving apart like a slopestyle wishbone!
            const cLen = 28 + Math.round(rand(d + 11) * 6);
            this._addRail({
              type: 'steel',
              shape: 'c_rail',
              curveDir: -1,
              colorVariant: colA,
              x: cx - 4.2,
              z: fz,
              length: cLen,
              height: 1.25,
              rotY: rot,
            });
            this._addRail({
              type: 'steel',
              shape: 'c_rail',
              curveDir: 1,
              colorVariant: colB,
              x: cx + 4.2,
              z: fz,
              length: cLen,
              height: 1.25,
              rotY: rot,
            });
          } else if (comboPick === 2) {
            // Double barrel paired with a rainbow arch
            this._addRail({
              type: 'steel',
              shape: 'double_barrel',
              colorVariant: colA,
              x: cx - 5.2,
              z: fz,
              length: 26 + Math.round(rand(d + 15) * 6),
              height: 1.25,
              rotY: rot,
            });
            this._addRail({
              type: 'steel',
              shape: 'rainbow',
              colorVariant: colB,
              x: cx + 5.2,
              z: fz - 2,
              length: 26 + Math.round(rand(d + 17) * 6),
              height: 1.15,
              rotY: rot,
            });
          } else if (comboPick === 3) {
            // Battleship + Down-Flat-Down pro street duel
            this._addRail({
              type: 'steel',
              shape: 'battleship',
              colorVariant: colA,
              x: cx - 5.6,
              z: fz,
              length: 30,
              height: 1.1,
              rotY: rot,
            });
            this._addRail({
              type: 'steel',
              shape: 'dfd',
              colorVariant: colB,
              x: cx + 5.6,
              z: fz - 3,
              length: 34,
              height: 1.25,
              rotY: rot,
            });
          } else {
            // Staggered street transfer: double-barrel feeding diagonally into a lower funbox (merged from Rail Yard!)
            this._addRail({
              type: 'steel',
              shape: 'double_barrel',
              colorVariant: colA,
              x: cx - 7.0,
              z: fz,
              length: 28,
              height: 1.3,
              rotY: rot,
            });
            this._addRail({
              type: 'steel',
              shape: 'box',
              colorVariant: colB,
              x: cx + 7.0,
              z: fz - 26,
              length: 22,
              height: 1.1,
              rotY: rot,
            });
          }
        }
        featureIdx++;
      }

      this._scatterTerrainStage(zStart - 16, zPlayEnd, trailCorridors, {
        mode: 'powder_bowl',
        stageIdx,
        diff,
      });
    } else if (downhillThemeIdx === 2) {
      // 2: BOULDER RUN — Sculpted central granite spine, Left Big-Air Boulder Gaps vs Right Technical Rockslide Chute!
      const isEnhanced = this.graphicsMode === 'enhanced';
      const chordRot = (z, len) => {
        const vx0 = this.terrain.getValleyCenterX(z);
        const vx1 = this.terrain.getValleyCenterX(z - len);
        return Math.atan2(-(vx1 - vx0), len);
      };

      const placed = [];
      const isFree = (startZ, endZ, x, halfW, zGap = 14) => {
        for (let i = 0; i < placed.length; i++) {
          const p = placed[i];
          if (startZ + zGap > p.endZ && endZ - zGap < p.startZ && Math.abs(x - p.x) < halfW + p.halfW + 3) {
            return false;
          }
        }
        return true;
      };
      const reserve = (startZ, endZ, x, halfW) => placed.push({ startZ, endZ, x, halfW });

      // Build asymmetric dual trails around the sculpted central granite spine:
      // LEFT ("Boulder Gap Line"): faster, straighter high line built for soaring over rockslide clusters
      // RIGHT ("Rockslide Chute"): tighter sweeping S-carve chute with banked berms & avalanche timber logs
      const leftTrail = [];
      const rightTrail = [];
      const gateStep = Math.round(54 - diff * 8);
      const gateHalfL = Math.max(5.6, 7.6 - diff * 1.4);
      const gateHalfR = Math.max(4.8, 6.4 - diff * 1.5);
      const chuteSwing = this._makeSwing(rand, 6.2, 3.2 + diff * 2.5, 0.015);
      const gateDefs = [];

      for (let d = safeStart; d <= playLen - 28; d += gateStep) {
        const gz = zStart - d;
        const valleyX = this.terrain.getValleyCenterX(gz);
        const splitEnv = Math.sin(((d - safeStart) / Math.max(1, playLen - 28 - safeStart)) * Math.PI);
        // Start merged near valley center so players drop cleanly off the start deck into a dramatic Y-fork!
        const entryRamp = Math.min(1, Math.max(0, (d - safeStart) / 65));
        const fork = Math.max(entryRamp * 0.45, splitEnv);
        const leftSpread = 4.0 + fork * 18.0;
        const rightSpread = 4.0 + fork * (19.0 + diff * 3.0);

        const lx = this._canyonClampX(valleyX - leftSpread + Math.sin(d * 0.012 + rand(5) * 6) * 2.8 * entryRamp, gz);
        const rx = this._canyonClampX(valleyX + rightSpread + chuteSwing(d) * splitEnv, gz);
        leftTrail.push({ x: lx, z: gz, halfWidth: gateHalfL });
        rightTrail.push({ x: rx, z: gz, halfWidth: gateHalfR });
        gateDefs.push({ gz, lx, rx });
      }
      // Guarantee a 100% obstacle-free entry funnel off the start deck before the central rock ridge rises!
      const entryFunnel = [
        { x: this.terrain.getValleyCenterX(zStart), z: zStart, halfWidth: 11 },
        { x: this.terrain.getValleyCenterX(zStart - 35), z: zStart - 35, halfWidth: 11 },
        { x: this.terrain.getValleyCenterX(zStart - 72), z: zStart - 72, halfWidth: 10 },
      ];
      this._addTrailRibbon(leftTrail);
      this._addTrailRibbon(rightTrail);
      trailCorridors.push(entryFunnel, leftTrail, rightTrail);

      // 1. LEFT LINE — Signature "Boulder-Gap Kickers": smooth launch ramp -> soar over hero granite cluster -> clear landing!
      let gapIdx = 0;
      for (let d = 96; d <= playLen - 115; d += 150 + Math.floor(rand(d + 11) * 24)) {
        const kz = zStart - d;
        const kx = this._sampleTrailX(leftTrail, kz);
        const len = 20;
        const hw = Math.max(5.6, 6.8 - diff * 0.9);
        const rot = chordRot(kz, len + 26);
        const sinR = Math.sin(rot);
        const cosR = Math.cos(rot);

        if (isFree(kz, kz - len - 32, kx, hw, 18)) {
          this._addRamp({
            type: 'kicker',
            x: kx,
            z: kz,
            length: len,
            halfWidth: hw,
            peakHeight: 5.9 + (gapIdx % 2) * 0.5,
            elevOffset: -0.3,
            rotY: rot,
            lipLift: 0.55,
          });
          reserve(kz + 6, kz - len - 36, kx, hw + 2);

          // 2 stacked golden rings aligned along the EXACT rotated flight arc over the boulder gap!
          for (let r = 0; r < 2; r++) {
            const dist = len + 8 + r * 9;
            const ringX = kx - sinR * dist;
            const ringZ = kz - cosR * dist;
            const ringY = this.terrain.getHeight(ringX, ringZ) + 10.2 + r * 2.2;
            this._addRing(ringX, ringY, ringZ);
          }

          // Hero visual granite boulder cluster nestled cleanly in the jump dead-zone beneath your flight arc!
          const gapDist = len + 10.5;
          const bx = kx - sinR * gapDist;
          const bz = kz - cosR * gapDist;
          const by = this.terrain.getHeight(bx, bz);
          const gapRock = this.props.createRock(
            gapIdx % 2 === 0 ? 'boulder_cluster' : 'granite_boulder',
            1.75 + rand(d + 33) * 0.45,
            rand(d + 3),
            rand(d + 9),
            isEnhanced
          );
          gapRock.mesh.position.set(bx, by - 0.15, bz);
          gapRock.mesh.rotation.y = rand(d + 17) * Math.PI * 2;
          gapRock.mesh.updateMatrix();
          gapRock.mesh.matrixAutoUpdate = false;
          this.scene.add(gapRock.mesh);
          this.decorations.push({ z: bz, mesh: gapRock.mesh });
        }
        gapIdx++;
      }

      // 2. RIGHT LINE — Technical Rockslide Chute: alternating Avalanche Timber Log Bridges & Banked Rock-Side Surf Berms!
      let chuteIdx = 0;
      for (let d = 124; d <= playLen - 110; d += 148 + Math.floor(rand(d + 27) * 26)) {
        const rz = zStart - d;
        const rx = this._sampleTrailX(rightTrail, rz);

        if (chuteIdx % 2 === 0) {
          // Avalanche-felled weathered timber log wedged cleanly along the rockslide chute
          const logLen = 20 + Math.round(rand(d + 5) * 10);
          const rot = chordRot(rz, logLen);
          if (isFree(rz, rz - logLen, rx, 5.5, 16)) {
            this._addRail({
              type: 'log',
              shape: rand(d + 29) > 0.42 ? 'c_rail' : 'straight',
              curveDir: rand(d + 19) > 0.5 ? 1 : -1,
              x: rx,
              z: rz,
              length: logLen,
              height: 1.05,
              rotY: rot,
            });
            reserve(rz + 8, rz - logLen - 14, rx, 6.0);

            // Frame the log's outer rockslide shoulder with a decorative flanking boulder (well off the rail!)
            const flankX = rx + 6.4;
            const flankZ = rz - logLen * 0.45;
            const flankRock = this.props.createRock('slate_slab', 1.55, rand(d + 41), rand(d + 43), isEnhanced);
            flankRock.mesh.position.set(flankX, this.terrain.getHeight(flankX, flankZ), flankZ);
            flankRock.mesh.rotation.y = rot + 0.5;
            flankRock.mesh.updateMatrix();
            flankRock.mesh.matrixAutoUpdate = false;
            this.scene.add(flankRock.mesh);
            this.decorations.push({ z: flankZ, mesh: flankRock.mesh });
          }
        } else {
          // Natural Rock-Side Banked Surf Berm hugging the right outer rim (inward-facing 'left_ramp'!)
          const bermLen = 44 + Math.floor(rand(d + 47) * 12);
          const bermHalfW = 8.2;
          const bx = this._canyonClampX(rx + 10.5, rz);
          const rot = chordRot(rz, bermLen);
          const toeY = this.terrain.getHeight(bx - bermHalfW, rz);
          const wallY = this.terrain.getHeight(bx, rz);
          const elevOffset = (toeY - wallY) + 0.05;
          if (isFree(rz, rz - bermLen, bx, bermHalfW, 18)) {
            const ramp = this._addRamp({
              type: 'left_ramp',
              x: bx,
              z: rz,
              length: bermLen,
              halfWidth: bermHalfW,
              peakHeight: 8.4,
              elevOffset,
              rotY: rot,
              lipLift: 0.95,
            });
            if (ramp) {
              reserve(rz, rz - bermLen, bx, bermHalfW);
              const uRing = bermLen * 0.65;
              const ringX = ramp.x - 1.2 * ramp.cosY - uRing * ramp.sinY;
              const ringZ = ramp.z + 1.2 * ramp.sinY - uRing * ramp.cosY;
              const lipY = this._evalRampSurfaceY(ramp, 0, uRing);
              this._addRing(ringX, lipY + 4.0, ringZ);
            }
          }
        }
        chuteIdx++;
      }

      // Place slalom gates ONLY where they don't collide with a kicker, log, or boulder gap!
      for (let i = 0; i < gateDefs.length; i++) {
        const g = gateDefs[i];
        const leftClear = isFree(g.gz + 6, g.gz - 6, g.lx, gateHalfL * 0.7, 6);
        const rightClear = isFree(g.gz + 6, g.gz - 6, g.rx, gateHalfR * 0.7, 6);
        if (leftClear) this._addSlalomGate(g.lx, g.gz, true, gateHalfL);
        if (rightClear) this._addSlalomGate(g.rx, g.gz, false, gateHalfR);
      }

      // 3. Staggered On-Path Dodge Boulders along BOTH trails (forces rhythmic boulder weaving while always leaving a clean 5-8m lane!)
      const dodgeKinds = ['granite_boulder', 'boulder_cluster', 'slate_slab', 'snow_drift_rock'];
      const dodgeStep = Math.max(30, Math.round(42 - diff * 10));
      const trailEntries = [
        { trail: leftTrail, salt: 301, tight: false },
        { trail: rightTrail, salt: 607, tight: true },
      ];
      for (const { trail, salt, tight } of trailEntries) {
        let dodgeSide = rand(salt) > 0.5 ? 1 : -1;
        for (let d = 82; d <= playLen - 64; d += dodgeStep + Math.floor(rand(d + salt) * 14)) {
          const bz = zStart - d;
          const cx = this._sampleTrailX(trail, bz);
          // Alternate left/right encroachment inside the trail corridor so riders weave through boulders!
          // Right Rockslide Chute gets slightly tighter weaves; Left Gap Line keeps wider high-speed gaps
          const latMin = tight ? 1.8 : 2.5;
          const latSpan = tight ? 2.4 : 2.6;
          const bx = this._canyonClampX(cx + dodgeSide * (latMin + rand(d + salt + 3) * latSpan), bz);

          // Strictly guard all kickers, boulder-gap landings, timber logs, banked berms & entry funnel
          if (!isFree(bz + 10, bz - 10, bx, 4.5, 10)) continue;
          if (this._isNearAnyRamp(bx, bz, 12.5)) continue;

          // Keep a clean gap from slalom gate posts so flags don't clip inside rocks
          let nearGate = false;
          for (let gi = 0; gi < gateDefs.length; gi++) {
            if (Math.abs(bz - gateDefs[gi].gz) < 7.5) {
              nearGate = true;
              break;
            }
          }
          if (nearGate) continue;

          const kind = dodgeKinds[Math.floor(rand(d + salt + 7) * dodgeKinds.length)];
          const sc = (tight ? 1.05 : 1.15) + rand(d + salt + 11) * (0.55 + diff * 0.25);
          const rock = this.props.createRock(kind, sc, rand(d + salt + 13), rand(d + salt + 17), isEnhanced);
          const by = this.terrain.getHeight(bx, bz);
          rock.mesh.position.set(bx, by, bz);
          rock.mesh.rotation.y = rand(d + salt + 19) * Math.PI * 2;
          rock.mesh.updateMatrix();
          rock.mesh.matrixAutoUpdate = false;
          this.scene.add(rock.mesh);
          this.obstacles.push({
            type: 'rock',
            x: bx,
            y: by,
            z: bz,
            radius: rock.radius,
            height: rock.height,
            mesh: rock.mesh,
          });
          reserve(bz + 4, bz - 4, bx, rock.radius + 1.5);
          dodgeSide *= -1;
        }
      }

      // 4. Signature Central Granite Spine Monoliths (sculpted divider between Left Gap Line & Right Chute!)
      const spineKinds = ['boulder_cluster', 'jagged_spire', 'granite_boulder', 'slate_slab'];
      for (let d = 78; d <= playLen - 72; d += 36 + Math.floor(rand(d + 71) * 14)) {
        const sz = zStart - d;
        const splitEnv = Math.sin(((d - safeStart) / Math.max(1, playLen - 28 - safeStart)) * Math.PI);
        if (splitEnv < 0.28) continue;
        const svx = this.terrain.getValleyCenterX(sz) + (rand(d + 73) - 0.5) * 4.5;
        // Never intrude into either trail corridor or ramp!
        if (
          this._minDistToTrail(leftTrail, svx, sz) < 10.5 ||
          this._minDistToTrail(rightTrail, svx, sz) < 10.5 ||
          this._isNearAnyRamp(svx, sz, 9.0)
        ) {
          continue;
        }
        const kind = spineKinds[Math.floor(rand(d + 79) * spineKinds.length)];
        const sc = 1.9 + rand(d + 83) * 0.75;
        const monolith = this.props.createRock(kind, sc, rand(d + 89), rand(d + 97), isEnhanced);
        const sy = this.terrain.getHeight(svx, sz);
        monolith.mesh.position.set(svx, sy, sz);
        monolith.mesh.rotation.y = rand(d + 101) * Math.PI * 2;
        monolith.mesh.updateMatrix();
        monolith.mesh.matrixAutoUpdate = false;
        this.scene.add(monolith.mesh);
        this.obstacles.push({
          type: 'rock',
          x: svx,
          y: sy,
          z: sz,
          radius: monolith.radius,
          height: monolith.height,
          mesh: monolith.mesh,
        });
      }

      // 4. Iconic Monumental Leaning Rock Gateway Spires framing the canyon at 2 scenic landmarks (wide outer clearance!)
      for (const frac of [0.18, 0.60]) {
        const gz = zStart - Math.round(playLen * frac);
        const gvx = this.terrain.getValleyCenterX(gz);
        for (const side of [-1, 1]) {
          const px = gvx + side * 34.5;
          if (this._isNearAnyRamp(px, gz, 10.0)) continue;
          const spire = this.props.createRock('jagged_spire', 3.1, rand(gz + side), rand(gz + 7), isEnhanced);
          const py = this.terrain.getHeight(px, gz);
          spire.mesh.position.set(px, py - 0.4, gz);
          spire.mesh.rotation.set(0, side > 0 ? 0.6 : -0.6, side * 0.24); // lean dramatically inward like a rock arch!
          spire.mesh.updateMatrix();
          spire.mesh.matrixAutoUpdate = false;
          this.scene.add(spire.mesh);
          this.decorations.push({ z: gz, mesh: spire.mesh });
        }
      }

      this._scatterTerrainStage(zStart - 16, zPlayEnd, trailCorridors, {
        mode: 'boulder_field',
        stageIdx,
        diff,
      });
    }

    // =========================================================================
    // TRANSITION AT CHUNK END:
    // - If followed by a Surf Chasm: Full-Valley Upward Cliff Launch Ramp + Cyan Surf Portal!
    // - If followed by another Downhill Chunk (Ski-Only MP / chunk lock) or Finish Arena:
    //   Smooth snow transition + Downhill Stage Portal (no giant cliff launcher!).
    // =========================================================================
    const raceChunkCount = this.raceConfig
      ? (this.raceConfig.skiOnly ? this.raceConfig.totalStages : this.raceConfig.totalStages * 2)
      : 0;
    const isLastRaceChunk = Boolean(this.raceConfig && ch.index >= raceChunkCount - 1);
    const nextCh = this.chunkTimeline[ch.index + 1];
    const nextIsSurf = !isLastRaceChunk && Boolean(nextCh && nextCh.kind === 'surf');

    if (nextIsSurf) {
      const zLaunch = zEnd + 28;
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

      const zPortalSurf = zEnd;
      this._addStagePortal(this.terrain.getValleyCenterX(zPortalSurf), zPortalSurf, 'surf');
      this.stagePortals.push({
        z: zPortalSurf,
        stageNum,
        zone: 'surf',
        surfTheme: nextCh.surfTheme || 'CLOUD CHASM',
        passed: false,
      });
    } else {
      const zPortalDown = zEnd + 4;
      const nextLabel = isLastRaceChunk
        ? (this._getFinishTheme()?.name || 'FINISH ARENA')
        : (nextCh ? nextCh.downhillTheme : 'TIMBERLINE GLADES');
      this._addStagePortal(this.terrain.getValleyCenterX(zPortalDown), zPortalDown, 'downhill');
      this.stagePortals.push({
        z: zPortalDown,
        stageNum: stageNum + 1,
        zone: 'downhill',
        downhillTheme: nextLabel,
        passed: false,
      });
    }
  }

  /**
   * Builds a variable-length Suspended Pure CS-Surf Chasm Chunk (490m to 910m!)
   * Dynamically fills the entire chasm with rotating floating surf architectures over Cloud / Neon / Lava / Aurora voids!
   */
  _buildSurfChunk(ch) {
    const { zStart, zEnd, stageNum, diff, surfThemeIdx } = ch;
    const rand = (k) => {
      const s = Math.sin(this.runSeed + ch.index * 97.3 + k * 37.1) * 43758.5453;
      return s - Math.floor(s);
    };

    const grade = this.map.slopeGrade ?? WORLD.SLOPE_GRADE;
    const nomY = (zVal) => zVal * grade;
    const chordRot = (z0, length) => {
      const x0 = this.terrain.getValleyCenterX(z0);
      const x1 = this.terrain.getValleyCenterX(z0 - length);
      return Math.atan2(-(x1 - x0), Math.max(1, length));
    };

    // Defer all surf gap rings until every ramp in this chunk is built,
    // then verify >=4.0m clearance from every ramp so ZERO rings ever sit on a ramp!
    const pendingGapRings = [];
    const queueGapRing = (x, z, up = 5.4) => {
      pendingGapRings.push({ x, z, up });
    };

    // Cliff-launch bridge ring strictly in the cliff-to-Ramp-1 launch gap
    const zCliffRing = zStart - 5;
    const xCliffRing = this.terrain.getValleyCenterX(zCliffRing);
    queueGapRing(xCliffRing, zCliffRing, 6.8);

    // Abyss backdrop spanning the exact variable length of this surf chasm
    this._addAbyssBackdrop(zStart - 3, zEnd + 6, surfThemeIdx, grade);

    const rampHalfW = Math.max(9.4, 13.8 - diff * 3.2);
    const rampPeakH = rampHalfW * 1.18;
    const gapScale = 25 + diff * 10;
    const sideSpread = 9.5 + diff * 6.0;

    const rampStartIdx = this.ramps.length;
    let zCur = zStart - 13;
    let side = rand(17) > 0.5 ? 1 : -1;

    // Ramp 1: Wide suspended entry wedge directly catching the cliff launch
    const len1 = Math.round(76 - diff * 10);
    const rot1 = chordRot(zCur, len1);
    const x1 = this.terrain.getValleyCenterX(zCur) + side * 4.0;
    this._addRamp({
      type: 'wedge',
      x: x1,
      z: zCur,
      length: len1,
      halfWidth: Math.min(14.0, rampHalfW + 0.6),
      peakHeight: Math.min(16.2, (rampHalfW + 0.6) * 1.16),
      elevOffset: -5.4,
      floating: true,
      rotY: rot1,
      lipLift: 0.65,
    });

    const x1End = x1 - Math.sin(rot1) * len1;
    const z1End = zCur - Math.cos(rot1) * len1;
    const zRing1 = z1End - gapScale * 0.5;
    const xRing1 = (x1End + this.terrain.getValleyCenterX(z1End - gapScale) - side * 5.0) * 0.5;
    queueGapRing(xRing1, zRing1, 5.4);

    zCur = z1End - gapScale;
    side *= -1;

    // Dynamically fill the chasm until ~88m before the far landing cliff!
    const zStopFilling = zEnd + 112;
    let segIdx = 0;

    while (zCur > zStopFilling) {
      const remaining = zCur - zStopFilling;

      if (surfThemeIdx >= 4) {
        const res = buildExtraSurfChunk(this, ch, {
          rand,
          grade,
          nomY,
          rampHalfW,
          rampPeakH,
          gapScale,
          sideSpread,
          zCur,
          side,
          zStopFilling,
          queueGapRing,
        });
        if (res) {
          zCur = res.zCur;
          side = res.side;
          segIdx++;
          continue;
        }
      }

      if (surfThemeIdx === 0) {
        // CLOUD CHASM: Alternating floating surf walls aligned smoothly along valley chord
        const len = Math.min(Math.round(66 - diff * 8), Math.max(44, remaining));
        const rot = chordRot(zCur, len) - side * (0.015 + diff * 0.015);
        const x0 = this.terrain.getValleyCenterX(zCur) + side * sideSpread;
        this._addRamp({
          type: side > 0 ? 'left_ramp' : 'right_ramp',
          x: x0,
          z: zCur,
          length: len,
          halfWidth: rampHalfW,
          peakHeight: rampPeakH,
          elevOffset: -6.1,
          floating: true,
          rotY: rot,
          lipLift: 0.6,
        });
        const zEndR = zCur - Math.cos(rot) * len;
        const zr = zEndR - gapScale * 0.5;
        queueGapRing(this.terrain.getValleyCenterX(zr), zr, 5.4);
        zCur = zEndR - gapScale;
        side *= -1;
      } else if (surfThemeIdx === 1 && remaining >= 120 && segIdx % 2 === 0) {
        // NEON VOID: Sweeping 3-segment CURVED SPIRAL ARC (gap-only ring after exit!)
        let arcX = this.terrain.getValleyCenterX(zCur) + side * (11.0 + diff * 3.5);
        let arcZ = zCur;
        let arcRot = chordRot(arcZ, 46);
        const segLen = 46;
        const curveStep = 0.11 + diff * 0.05;
        for (let seg = 0; seg < 3; seg++) {
          this._addRamp({
            type: side > 0 ? 'left_ramp' : 'right_ramp',
            x: arcX,
            z: arcZ,
            length: segLen,
            halfWidth: rampHalfW,
            peakHeight: rampPeakH,
            elevOffset: -6.0,
            floating: true,
            allowOverlap: true,
            rotY: arcRot,
            lipLift: seg === 2 ? 0.65 : 0.0,
          });
          arcX -= Math.sin(arcRot) * (segLen - 2);
          arcZ -= Math.cos(arcRot) * (segLen - 2);
          arcRot -= side * curveStep;
        }
        const zr = arcZ - gapScale * 0.5;
        const exitMidX = (arcX - Math.sin(arcRot) * gapScale * 0.4 + this.terrain.getValleyCenterX(zr)) * 0.5;
        queueGapRing(exitMidX, zr, 5.4);
        zCur = arcZ - gapScale;
        side *= -1;
      } else if (surfThemeIdx === 2 && remaining >= 88 && segIdx % 2 === 0) {
        // LAVA RIFT: Double-decker twin-tier stacked surf walls (gap-only ring after exit!)
        const lenDD = Math.min(92, remaining);
        const rotDD = chordRot(zCur, lenDD);
        const cXDD = this.terrain.getValleyCenterX(zCur);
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
          lipLift: 0.6,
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
          lipLift: 0.65,
        });
        const zEndDD = zCur - Math.cos(rotDD) * lenDD;
        const zr = zEndDD - gapScale * 0.5;
        queueGapRing(this.terrain.getValleyCenterX(zr), zr, 5.6);
        zCur = zEndDD - gapScale;
        side *= -1;
      } else {
        // AURORA ABYSS (or filler between longer setpieces): Crisp flowing transfer wedge!
        const len = Math.min(54, Math.max(40, remaining));
        const ladderGap = Math.max(24, gapScale - 2);
        const rotW = chordRot(zCur, len);
        const xW = this.terrain.getValleyCenterX(zCur) + side * (9.5 + diff * 4.5);
        this._addRamp({
          type: 'wedge',
          x: xW,
          z: zCur,
          length: len,
          halfWidth: rampHalfW,
          peakHeight: rampPeakH,
          elevOffset: -6.0,
          floating: true,
          rotY: rotW,
          lipLift: 0.6,
        });
        const zEndW = zCur - Math.cos(rotW) * len;
        const zr = zEndW - ladderGap * 0.5;
        queueGapRing(this.terrain.getValleyCenterX(zr), zr, 5.4);
        zCur = zEndW - ladderGap;
        side *= -1;
      }
      segIdx++;
    }

    // Final Suspended Exit Wedge: always starts >=22m beyond the furthest ramp placed in this chunk
    let minRampEndZ = zCur + gapScale;
    for (let i = rampStartIdx; i < this.ramps.length; i++) {
      const r = this.ramps[i];
      if (r.floating && r.endZ < minRampEndZ) minRampEndZ = r.endZ;
    }
    const gapAvail = minRampEndZ - 22 - (zEnd + 18);
    if (gapAvail >= 24) {
      const lenFin = gapAvail >= 38 ? Math.min(68, gapAvail) : gapAvail;
      const zFin = Math.max(
        minRampEndZ - 22,
        Math.min(minRampEndZ - 30, zEnd + 18 + lenFin)
      );
      const rotFin = chordRot(zFin, lenFin);
      const xFin = this.terrain.getValleyCenterX(zFin);
      this._addRamp({
        type: 'wedge',
        x: xFin,
        z: zFin,
        length: lenFin,
        halfWidth: Math.max(10.4, rampHalfW + 0.5),
        peakHeight: Math.max(12.2, (rampHalfW + 0.5) * 1.18),
        elevOffset: -5.0,
        floating: true,
        rotY: rotFin,
        lipLift: 1.15,
      });
    }

    // Commit only truly open-gap bridge rings (>= 4.0m clear of EVERY surf ramp footprint!)
    for (let i = 0; i < pendingGapRings.length; i++) {
      const g = pendingGapRings[i];
      if (this.getMaxRampSurfaceY(g.x, g.z, 4.0) === null) {
        this._addRing(g.x, nomY(g.z) + g.up, g.z);
      }
    }

    // Exit Portal Gate welcoming you back onto fresh snow for the next Downhill Chunk!
    const nextDown = this.chunkTimeline[ch.index + 1];
    const zPortalDown = zEnd + 4;
    this._addStagePortal(this.terrain.getValleyCenterX(zPortalDown), zPortalDown, 'downhill');
    this.stagePortals.push({
      z: zPortalDown,
      stageNum: stageNum + 1,
      zone: 'downhill',
      downhillTheme: nextDown ? nextDown.downhillTheme : 'TIMBERLINE GLADES',
      passed: false,
    });
  }

  /**
   * Builds a parametric multi-shape grindable jib (steel rail, box, double barrel, or forest log).
   * Both the 3D mesh and collision query sample the EXACT same world-space centerline points!
   *
   * Supported shapes:
   *   'straight'      — classic linear steel down-rail (short/med/pro lengths)
   *   'box'           — wide forgiving funbox deck with twin glowing coping rails
   *   'rainbow'       — arched upward rainbow rail (+height peak mid-span)
   *   'dfd'           — down-flat-down kinked street handrail
   *   'battleship'    — up-flat-down symmetrical wide box/tube
   *   'c_rail'        — horizontally sweeping C-curved rail
   *   's_rail'        — flowing horizontal S-curve rail
   *   'double_barrel' — twin parallel round steel pipes
   *   'log'           — natural fallen alpine pine log (straight, curved, or arched!)
   */
  _addRail(cfg) {
    const {
      type = 'steel',         // 'steel' | 'log'
      shape = type === 'log' ? 'straight' : 'straight',
      colorVariant = 'gold',  // 'gold' | 'cyan' | 'magenta' | 'mint'
      x,
      z,
      length = 24,
      height = 1.25,
      rotY = 0,
      curveDir = 1,           // +1 or -1 for C-rail / S-rail / curved log
    } = cfg;

    const metaMap = {
      straight: { label: type === 'log' ? 'TIMBER LOG' : 'RAIL GRIND', mult: 1.0, width: type === 'log' ? 0.56 : 0.34, latCapture: 1.4 },
      box: { label: 'FUNBOX', mult: 0.95, width: 1.5, latCapture: 1.75 },
      rainbow: { label: 'RAINBOW RAIL', mult: 1.4, width: 0.36, latCapture: 1.45 },
      dfd: { label: 'DOWN-FLAT-DOWN', mult: 1.5, width: 0.34, latCapture: 1.45 },
      battleship: { label: 'BATTLESHIP', mult: 1.35, width: 0.88, latCapture: 1.55 },
      c_rail: { label: type === 'log' ? 'CURVED LOG' : 'C-RAIL', mult: 1.45, width: type === 'log' ? 0.56 : 0.36, latCapture: 1.5 },
      s_rail: { label: 'S-RAIL', mult: 1.65, width: 0.36, latCapture: 1.55 },
      double_barrel: { label: 'DOUBLE BARREL', mult: 1.3, width: 0.84, latCapture: 1.55 },
    };
    const meta = { ...(metaMap[shape] || metaMap.straight) };
    if (type === 'log') {
      // Generous forgiving capture width so riding up a log on-ramp auto-clips cleanly!
      meta.latCapture = Math.max(meta.latCapture, 1.95);
    }

    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const segs =
      shape === 'straight' || shape === 'box' || shape === 'double_barrel'
        ? 10
        : shape === 'dfd' || shape === 'battleship'
        ? 24
        : 22;

    // 1. Sample exact centerline curve in world space (shared by visual mesh + collision!)
    const startRawY = this.terrain.getHeight(x, z);
    const endXApprox = x - sinY * length;
    const endZApprox = z - cosY * length;
    const endRawY = this.terrain.getHeight(endXApprox, endZApprox);
    const midXApprox = x - sinY * (length * 0.5);
    const midZApprox = z - cosY * (length * 0.5);
    const midGroundY = this.terrain.getHeight(midXApprox, midZApprox);
    const midChordY = (startRawY + endRawY) * 0.5;
    const chordLift = Math.max(0, midGroundY - midChordY);

    const points = [];
    let minX = Infinity, maxX = -Infinity;
    let minZ = Infinity, maxZ = -Infinity;

    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const u = t * length;

      // Horizontal lateral offset in rail-local X (for C-rail & S-rail!)
      let lx = 0;
      if (shape === 'c_rail') {
        lx = curveDir * Math.sin(t * Math.PI) * (length * 0.17 + 1.4);
      } else if (shape === 's_rail') {
        lx = curveDir * Math.sin(t * Math.PI * 2) * (length * 0.1 + 1.1);
      }

      const wx = x + lx * cosY - u * sinY;
      const wz = z - lx * sinY - u * cosY;

      // Base linear slope from start -> end with roller clearance
      const baseLineY = startRawY + (endRawY - startRawY) * t + chordLift;
      const localGroundY = this.terrain.getHeight(wx, wz);

      // Vertical shape profile offset relative to height
      let hOff = height;
      if (shape === 'rainbow') {
        // Big stylish arched rainbow (+2.6m to +3.6m peak!)
        const arch = Math.min(3.8, 2.2 + length * 0.045);
        hOff = height * 0.9 + Math.sin(t * Math.PI) * arch;
      } else if (shape === 'dfd') {
        // True world-level Down-Flat-Down kinked street handrail!
        const drop = Math.max(0, startRawY - endRawY);
        const flatHalf = 0.16 * drop;
        let kink = 0;
        if (t < 0.34) {
          kink = -(t / 0.34) * flatHalf;
        } else if (t <= 0.66) {
          kink = (t - 0.5) * drop;
        } else {
          kink = ((1 - t) / 0.34) * flatHalf;
        }
        hOff = height + 0.65 + kink;
      } else if (shape === 'battleship') {
        // True Up-Flat-Down symmetrical wide battleship feature!
        const peak = Math.min(3.5, Math.max(2.2, Math.abs(endRawY - startRawY) * 0.35 + 0.8));
        let bOff = 0;
        if (t < 0.28) bOff = (t / 0.28) * peak;
        else if (t <= 0.72) bOff = peak;
        else bOff = ((1 - t) / 0.28) * peak;
        hOff = height * 0.85 + bOff;
      } else if (shape === 'box') {
        hOff = Math.max(0.75, height * 0.72);
      }

      const wy = Math.max(baseLineY + hOff, localGroundY + 0.62);
      points.push(new THREE.Vector3(wx, wy, wz));
      if (wx < minX) minX = wx;
      if (wx > maxX) maxX = wx;
      if (wz < minZ) minZ = wz;
      if (wz > maxZ) maxZ = wz;
    }

    // 2. Build 3D visual mesh directly from those exact centerline points!
    const group = new THREE.Group();
    const curve = new THREE.CatmullRomCurve3(points);
    const tubeSegs = Math.max(14, segs * 2);

    const railMat =
      type === 'log'
        ? this.logBarkMat
        : colorVariant === 'cyan'
        ? this.steelRailCyanMat
        : colorVariant === 'magenta'
        ? this.steelRailMagentaMat
        : colorVariant === 'mint'
        ? this.steelRailMintMat
        : this.steelRailMat;

    if (type === 'log') {
      // Chunky fallen timber log following exact curve + warm rubbed-wood top stripe for high visibility
      const logRadius = 0.52;
      const logPts = points.map((p) => new THREE.Vector3(p.x, p.y - logRadius, p.z));
      const logCurve = new THREE.CatmullRomCurve3(logPts);
      const logMesh = new THREE.Mesh(
        new THREE.TubeGeometry(logCurve, tubeSegs, logRadius, 8, false),
        this.logBarkMat
      );
      logMesh.castShadow = true;
      logMesh.receiveShadow = true;
      group.add(logMesh);

      const capPts = points.map((p) => new THREE.Vector3(p.x, p.y - 0.05, p.z));
      const capCurve = new THREE.CatmullRomCurve3(capPts);
      const capMesh = new THREE.Mesh(
        new THREE.TubeGeometry(capCurve, tubeSegs, 0.16, 5, false),
        this.steelRailMat
      );
      group.add(capMesh);
    } else if (shape === 'box' || shape === 'battleship') {
      // Wide composite deck + glowing metal edge coping rails on both sides!
      const halfW = meta.width * 0.5;
      const deckThick = shape === 'battleship' ? 0.55 : 0.48;
      const positions = [];
      const uvs = [];
      const indices = [];

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const prev = points[Math.max(0, i - 1)];
        const next = points[Math.min(points.length - 1, i + 1)];
        const tx = next.x - prev.x;
        const tz = next.z - prev.z;
        const tLen = Math.hypot(tx, tz) || 1;
        // Horizontal right vector perpendicular to local tangent
        const rx = -tz / tLen;
        const rz = tx / tLen;
        const vCoord = (i / Math.max(1, points.length - 1)) * (length / 4.0);

        // 4 cross-section vertices per slice (top-L, top-R, bot-L, bot-R)
        positions.push(p.x - rx * halfW, p.y, p.z - rz * halfW);
        positions.push(p.x + rx * halfW, p.y, p.z + rz * halfW);
        positions.push(p.x - rx * halfW, p.y - deckThick, p.z - rz * halfW);
        positions.push(p.x + rx * halfW, p.y - deckThick, p.z + rz * halfW);
        uvs.push(0, vCoord, 1, vCoord, 0, vCoord, 1, vCoord);

        if (i > 0) {
          const b = (i - 1) * 4;
          const n = i * 4;
          // Top face
          indices.push(b, b + 1, n, b + 1, n + 1, n);
          // Left side
          indices.push(b + 2, b, n + 2, b, n, n + 2);
          // Right side
          indices.push(b + 1, b + 3, n + 1, b + 3, n + 3, n + 1);
        }
      }
      const deckGeo = new THREE.BufferGeometry();
      deckGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      deckGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      deckGeo.setIndex(indices);
      deckGeo.computeVertexNormals();
      const deckMesh = new THREE.Mesh(deckGeo, this.boxDeckMat);
      deckMesh.castShadow = true;
      deckMesh.receiveShadow = true;
      group.add(deckMesh);

      // Glowing side coping tubes
      for (const s of [-1, 1]) {
        const edgePts = points.map((p, i) => {
          const prev = points[Math.max(0, i - 1)];
          const next = points[Math.min(points.length - 1, i + 1)];
          const tx = next.x - prev.x;
          const tz = next.z - prev.z;
          const tLen = Math.hypot(tx, tz) || 1;
          const rx = -tz / tLen;
          const rz = tx / tLen;
          return new THREE.Vector3(p.x + rx * s * halfW, p.y - 0.05, p.z + rz * s * halfW);
        });
        const edgeCurve = new THREE.CatmullRomCurve3(edgePts);
        group.add(new THREE.Mesh(new THREE.TubeGeometry(edgeCurve, tubeSegs, 0.09, 6, false), railMat));
      }
    } else if (shape === 'double_barrel') {
      // Twin parallel round steel pipes side-by-side!
      const barrelOffset = 0.34;
      for (const s of [-1, 1]) {
        const bPts = points.map((p, i) => {
          const prev = points[Math.max(0, i - 1)];
          const next = points[Math.min(points.length - 1, i + 1)];
          const tx = next.x - prev.x;
          const tz = next.z - prev.z;
          const tLen = Math.hypot(tx, tz) || 1;
          const rx = -tz / tLen;
          const rz = tx / tLen;
          return new THREE.Vector3(p.x + rx * s * barrelOffset, p.y - 0.14, p.z + rz * s * barrelOffset);
        });
        const bCurve = new THREE.CatmullRomCurve3(bPts);
        const mesh = new THREE.Mesh(new THREE.TubeGeometry(bCurve, tubeSegs, 0.14, 7, false), railMat);
        mesh.castShadow = true;
        group.add(mesh);
      }
    } else {
      // Classic single steel tube following exact straight / rainbow / DFD / C-rail / S-rail curve!
      const tubeRadius = 0.16;
      const tubePts = points.map((p) => new THREE.Vector3(p.x, p.y - tubeRadius, p.z));
      const tubeCurve = new THREE.CatmullRomCurve3(tubePts);
      const barMesh = new THREE.Mesh(
        new THREE.TubeGeometry(tubeCurve, tubeSegs, tubeRadius, 7, false),
        railMat
      );
      barMesh.castShadow = true;
      group.add(barMesh);

      // Subtle flat top wear ribbon so the grinding surface pops visually against snow
      const topLinePts = points.map((p) => new THREE.Vector3(p.x, p.y - 0.02, p.z));
      const topCurve = new THREE.CatmullRomCurve3(topLinePts);
      group.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(topCurve, tubeSegs, 0.06, 5, false),
          this.deckMat
        )
      );
    }

    // Support stanchions grounded cleanly to actual terrain beneath every steel feature!
    if (type !== 'log') {
      const postCount = Math.max(3, Math.floor(length / 7));
      for (let i = 0; i <= postCount; i++) {
        const ptIdx = Math.round((i / postCount) * (points.length - 1));
        const p = points[ptIdx];
        const pyGround = this.terrain.getHeight(p.x, p.z) - 0.7;
        const pyTop = p.y - (shape === 'box' || shape === 'battleship' ? 0.35 : 0.18);
        const postH = Math.max(0.5, pyTop - pyGround);
        const post = new THREE.Mesh(
          new THREE.CylinderGeometry(0.08, 0.11, postH, 6),
          this.steelPostMat
        );
        post.position.set(p.x, pyGround + postH * 0.5, p.z);
        group.add(post);
      }
    }

    // Flush snow-packed entry on-ramp directly leading onto points[0]!
    // Timber logs get a wider, longer high-visibility launch lip + flanking marker stakes so they read instantly!
    const p0 = points[0];
    const p1 = points[Math.min(1, points.length - 1)];
    const entryDirX = p1.x - p0.x;
    const entryDirZ = p1.z - p0.z;
    const eLen = Math.hypot(entryDirX, entryDirZ) || 1;
    const entryNormX0 = entryDirX / eLen;
    const entryNormZ0 = entryDirZ / eLen;
    const entryRotY = Math.atan2(-entryNormX0, -entryNormZ0);
    const isLog = type === 'log';
    const bumpLen = isLog ? 9.0 : 4.4;
    const bumpX = p0.x - entryNormX0 * (bumpLen * 0.48);
    const bumpZ = p0.z - entryNormZ0 * (bumpLen * 0.48);
    const bumpGroundY = this.terrain.getHeight(bumpX, bumpZ);
    const bumpTopY = p0.y - 0.03;
    const bumpW = shape === 'box' || shape === 'battleship' ? meta.width + 0.5 : isLog ? 3.8 : 1.8;
    const bumpH = Math.max(isLog ? 0.85 : 0.42, (bumpTopY - bumpGroundY) * 0.72);
    const bump = new THREE.Mesh(
      new THREE.BoxGeometry(bumpW, bumpH, bumpLen),
      this.kickerMat
    );
    bump.position.set(bumpX, (bumpGroundY + bumpTopY) * 0.5 - (isLog ? 0.18 : 0.25), bumpZ);
    bump.rotation.order = 'YXZ';
    bump.rotation.y = entryRotY;
    bump.rotation.x = Math.atan2(Math.max(isLog ? 0.65 : 0.28, bumpTopY - bumpGroundY), bumpLen);
    bump.castShadow = isLog;
    bump.receiveShadow = true;
    group.add(bump);

    if (isLog) {
      // Glowing amber lip strip + twin flanking entry stakes right at the log on-ramp crest!
      const lipBar = new THREE.Mesh(
        new THREE.BoxGeometry(bumpW + 0.12, 0.22, 0.55),
        this.kickerLipMat
      );
      lipBar.position.set(p0.x, p0.y - 0.06, p0.z);
      lipBar.rotation.y = entryRotY;
      group.add(lipBar);

      const perpX = -entryNormZ0;
      const perpZ = entryNormX0;
      for (const s of [-1, 1]) {
        const sx = p0.x + perpX * s * (bumpW * 0.54);
        const sz = p0.z + perpZ * s * (bumpW * 0.54);
        const sy = this.terrain.getHeight(sx, sz);
        const stake = new THREE.Mesh(
          new THREE.CylinderGeometry(0.11, 0.13, 2.5, 6),
          this.steelRailMat
        );
        stake.position.set(sx, sy + 1.15, sz);
        group.add(stake);

        const flag = new THREE.Mesh(
          new THREE.BoxGeometry(0.65, 0.42, 0.08),
          this.kickerLipMat
        );
        flag.position.set(sx - perpX * s * 0.3, sy + 2.15, sz - perpZ * s * 0.3);
        flag.rotation.y = entryRotY;
        group.add(flag);
      }
    }

    this.scene.add(group);

    // Precompute segment tangents, perpendicular normals, & yaws for ultra-fast collision!
    const segData = [];
    for (let i = 0; i < points.length - 1; i++) {
      const a = points[i];
      const b = points[i + 1];
      const dVec = new THREE.Vector3().subVectors(b, a);
      const len = dVec.length() || 1;
      const tangent = dVec.clone().divideScalar(len);
      // Upward normal perpendicular to tangent with zero side-roll (right = tangent x worldUp -> normal = right x tangent)
      const segYaw = Math.atan2(-tangent.x, -tangent.z);
      const right = new THREE.Vector3(Math.cos(segYaw), 0, -Math.sin(segYaw));
      const normal = new THREE.Vector3().crossVectors(right, tangent).normalize();
      if (normal.y < 0) normal.negate();
      segData.push({ a, b, tangent, normal, rotY: segYaw });
    }

    // Precompute horizontal entry & exit vectors for guaranteed obstacle-free approach/landing cones
    const firstSeg = segData[0];
    const lastSeg = segData[segData.length - 1];
    const enLen = Math.hypot(firstSeg.tangent.x, firstSeg.tangent.z) || 1;
    const entryNormX = firstSeg.tangent.x / enLen;
    const entryNormZ = firstSeg.tangent.z / enLen;
    const exLen = Math.hypot(lastSeg.tangent.x, lastSeg.tangent.z) || 1;
    const exitDirX = lastSeg.tangent.x / exLen;
    const exitDirZ = lastSeg.tangent.z / exLen;
    const entryPt = points[0];
    const exitPt = points[points.length - 1];
    const exitRunwayLen = 48;
    const entryRunwayLen = 18;

    // Broad-phase AABB covering rail body + entry approach + 48m widening exit landing cone
    const rMinX = Math.min(minX, exitPt.x + exitDirX * exitRunwayLen, entryPt.x - entryNormX * entryRunwayLen) - 13;
    const rMaxX = Math.max(maxX, exitPt.x + exitDirX * exitRunwayLen, entryPt.x - entryNormX * entryRunwayLen) + 13;
    const rMinZ = Math.min(minZ, exitPt.z + exitDirZ * exitRunwayLen, entryPt.z - entryNormZ * entryRunwayLen) - 13;
    const rMaxZ = Math.max(maxZ, exitPt.z + exitDirZ * exitRunwayLen, entryPt.z - entryNormZ * entryRunwayLen) + 13;

    const rail = {
      type,
      shape,
      label: meta.label,
      pointsMult: meta.mult,
      latCapture: meta.latCapture,
      x,
      z,
      minX: minX - 2.5,
      maxX: maxX + 2.5,
      endZ: minZ,
      maxZ,
      clearMinX: rMinX,
      clearMaxX: rMaxX,
      clearMinZ: rMinZ,
      clearMaxZ: rMaxZ,
      entryPt,
      entryDirX: entryNormX,
      entryDirZ: entryNormZ,
      entryRunwayLen,
      exitPt,
      exitDirX,
      exitDirZ,
      exitRunwayLen,
      length,
      rotY,
      cosY,
      sinY,
      points,
      segData,
      curve,
      mesh: group,
    };

    this.rails.push(rail);
    return rail;
  }

  /**
   * Analytical segment-closest-point query supporting straight, rainbow, DFD kink,
   * battleship, C-rail, S-rail, funbox, double-barrel, and curved/straight logs!
   */
  queryRailContact(pos, activeRail = null) {
    let bestHit = null;
    let bestDistSq = Infinity;

    for (let i = 0; i < this.rails.length; i++) {
      const r = this.rails[i];
      if (pos.z > r.maxZ + 2.5 || pos.z < r.endZ - 2.5) continue;
      if (pos.x < r.minX || pos.x > r.maxX) continue;

      // WHOLE-RAIL entry & exit half-planes: guarantees NO earlier segment can EVER pull you
      // backwards once you pass the end of a curved or straight rail!
      const alongExit =
        (pos.x - r.exitPt.x) * r.exitDirX + (pos.z - r.exitPt.z) * r.exitDirZ;
      if (alongExit >= -0.05) continue;

      const alongEntry =
        (pos.x - r.entryPt.x) * r.entryDirX + (pos.z - r.entryPt.z) * r.entryDirZ;
      if (alongEntry < (r.type === 'log' ? -1.2 : -0.45)) continue;

      const latBand = activeRail === r ? r.latCapture + 0.5 : r.latCapture;
      const latBandSq = latBand * latBand;

      const lastSegIdx = r.segData.length - 1;
      const segCount = Math.max(1, r.segData.length);
      for (let s = 0; s < r.segData.length; s++) {
        const seg = r.segData[s];
        const abx = seg.b.x - seg.a.x;
        const abz = seg.b.z - seg.a.z;
        const abLenSq = abx * abx + abz * abz;
        if (abLenSq < 1e-6) continue;

        let t = ((pos.x - seg.a.x) * abx + (pos.z - seg.a.z) * abz) / abLenSq;
        if (t < 0) t = 0;
        else if (t > 1) t = 1;

        const cx = seg.a.x + abx * t;
        const cz = seg.a.z + abz * t;
        const dx = pos.x - cx;
        const dz = pos.z - cz;
        const dSq = dx * dx + dz * dz;
        if (dSq > latBandSq) continue;

        const railTopY = seg.a.y + (seg.b.y - seg.a.y) * t;
        const dy = pos.y - railTopY;
        if (dy > 1.6 || dy < -0.78) continue;

        if (dSq < bestDistSq) {
          bestDistSq = dSq;
          bestHit = {
            rail: r,
            type: r.type,
            shape: r.shape,
            label: r.label,
            pointsMult: r.pointsMult,
            progress: Math.max(0, Math.min(1, (s + t) / segCount)),
            railTopY,
            centerX: cx,
            centerZ: cz,
            tangent: seg.tangent,
            normal: seg.normal,
            rotY: seg.rotY,
          };
        }
      }
    }
    return bestHit;
  }

  /**
   * Builds dramatic visual abyss environments far beneath suspended surf ramps:
   * - 0: Cloud Chasm (billowing sunlit alpine clouds drifting far below)
   * - 1: Neon Void (glowing synthwave plasma energy sheet & suspended crystal monoliths)
   * - 2: Volcanic Rift (glowing molten lava riverbed & rising ember spires)
   */
  _buildAbyssFloorMesh(zStart, zEnd, grade, depthBelow, halfWidth, mat, themeIdx = -1) {
    const segs = 32;
    const positions = [];
    const uvs = [];
    const indices = [];
    const spanZ = Math.max(1, zStart - zEnd);
    const uvScaleZ = spanZ / (halfWidth * 2);
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const z = zStart - t * spanZ;
      const cx = this.terrain.getValleyCenterX(z);
      const y = z * grade - depthBelow;
      positions.push(cx - halfWidth, y, z);
      positions.push(cx + halfWidth, y, z);
      uvs.push(0, t * uvScaleZ);
      uvs.push(1, t * uvScaleZ);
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
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, mat);
    if (themeIdx >= 0) {
      mesh.userData.abyssThemeIdx = themeIdx;
    }
    return mesh;
  }

  _addAbyssBackdrop(zStart, zEnd, themeIdx, grade) {
    const group = new THREE.Group();
    const spanLen = zStart - zEnd;
    const isEnhanced = this.graphicsMode === 'enhanced';

    if (themeIdx === 0) {
      // Animated sunlit cloud sea floor 48m below ramps ('enhanced' mode only; safely clear of all ramps)
      const cloudFloor = this._buildAbyssFloorMesh(
        zStart + 10,
        zEnd - 10,
        grade,
        48,
        88,
        isEnhanced ? this.cloudShaderMat : this.cloudMat,
        0
      );
      cloudFloor.visible = isEnhanced;
      group.add(cloudFloor);

      // Sea of sunlit low-poly alpine cloudbanks floating 32-48m below the ramps
      for (let i = 0; i < 24; i++) {
        const s1 = Math.sin(this.runSeed + i * 37.1) * 43758.5453;
        const r1 = s1 - Math.floor(s1);
        const s2 = Math.sin(this.runSeed + i * 91.3) * 43758.5453;
        const r2 = s2 - Math.floor(s2);
        const cz = zStart - (i / 24) * spanLen;
        const cx = this.terrain.getValleyCenterX(cz) + (r1 - 0.5) * 115;
        const cy = cz * grade - 34 - r2 * 16;

        const puff = new THREE.Mesh(this.cloudGeo, this.cloudMat);
        puff.position.set(cx, cy, cz);
        puff.scale.set(16 + r1 * 18, 5 + r2 * 4.5, 14 + r2 * 16);
        group.add(puff);
      }
    } else if (themeIdx === 1) {
      // Glowing Neon Plasma Abyss ribbon following the valley floor 48m below the slope!
      group.add(
        this._buildAbyssFloorMesh(
          zStart + 10,
          zEnd - 10,
          grade,
          48,
          78,
          isEnhanced ? this.neonShaderMat : this.neonVoidMat,
          1
        )
      );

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
      group.add(
        this._buildAbyssFloorMesh(
          zStart + 10,
          zEnd - 10,
          grade,
          48,
          78,
          isEnhanced ? this.lavaShaderMat : this.lavaMat,
          2
        )
      );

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
    } else if (themeIdx >= 4) {
      // Extended surf chasms (4: Sky Bridge, 5: Crystal Canyon, 6: Storm Abyss, 7: Golden Spiral, 8: Zero-G Rings)
      const shaderMat = this._chasmShaderMats[themeIdx] || this.auroraShaderMat;
      const classicMat = this._chasmClassicMats[themeIdx] || this.auroraVoidMat;
      group.add(
        this._buildAbyssFloorMesh(
          zStart + 10,
          zEnd - 10,
          grade,
          48,
          84,
          isEnhanced ? shaderMat : classicMat,
          themeIdx
        )
      );

      const propCount = themeIdx === 4 || themeIdx === 7 ? 20 : 16;
      for (let i = 0; i < propCount; i++) {
        const s1 = Math.sin(this.runSeed + i * 59.3 + themeIdx * 17.7) * 43758.5453;
        const r1 = s1 - Math.floor(s1);
        const s2 = Math.sin(this.runSeed + i * 97.1 + themeIdx * 29.3) * 43758.5453;
        const r2 = s2 - Math.floor(s2);
        const cz = zStart - (i / propCount) * spanLen;
        const side = i % 2 === 0 ? 1 : -1;
        const cx = this.terrain.getValleyCenterX(cz) + side * (30 + r1 * 34);
        const cy = cz * grade - 36 - r2 * 12;

        if (themeIdx === 4 || themeIdx === 7) {
          // Sunlit golden cloudbanks (Sky Bridge / Golden Spiral)
          const puff = new THREE.Mesh(this.cloudGeo, this.cloudMat);
          puff.position.set(cx, cy, cz);
          puff.scale.set(16 + r1 * 18, 4.5 + r2 * 4.5, 14 + r2 * 16);
          group.add(puff);
        } else if (themeIdx === 5) {
          // Glowing alternating magenta/cyan crystal monoliths (Crystal Canyon)
          const spire = new THREE.Mesh(
            this.spireGeo,
            i % 2 === 0 ? this.crystalMat : this.iceCrystalMat
          );
          spire.position.set(cx, cy, cz);
          spire.scale.set(2.5, 3.3, 2.5);
          spire.rotation.set(r1 * 0.28, r1 * 3.1, side * 0.18);
          group.add(spire);
        } else if (themeIdx === 6) {
          // Jagged storm rock pillars (Storm Abyss)
          const spire = new THREE.Mesh(this.spireGeo, this.rockMat);
          spire.position.set(cx, cy - 3, cz);
          spire.scale.set(3.0, 3.6, 3.0);
          spire.rotation.y = r2 * Math.PI;
          group.add(spire);
        } else {
          // Floating cosmic prism monoliths (Zero-G Rings)
          const spire = new THREE.Mesh(
            this.spireGeo,
            i % 2 === 0 ? this.steelRailCyanMat : this.steelRailMagentaMat
          );
          spire.position.set(cx, cy + 4 + r2 * 10, cz);
          spire.scale.set(1.6, 2.4, 1.6);
          spire.rotation.set(r1 * 1.4, r2 * 3.1, r1 * 1.2);
          group.add(spire);
        }
      }
    } else {
      // Aurora Abyss: glowing emerald aurora floor 48m below the slope + outer icy crystal monoliths!
      group.add(
        this._buildAbyssFloorMesh(
          zStart + 10,
          zEnd - 10,
          grade,
          48,
          78,
          isEnhanced ? this.auroraShaderMat : this.auroraVoidMat,
          3
        )
      );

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
   * Builds a themed 3D Finish Arena straddling the race finish line via FinishArenaBuilder.
   */
  _buildFinishArch(z) {
    if (this._finishArena) {
      this._finishArena.dispose();
      this.scene.remove(this._finishArena.group);
      this._finishArena = null;
      this._finishElapsed = 0;
    }

    const rawIdx = this._debugFinishThemeIdx !== null ? this._debugFinishThemeIdx : this.raceConfig?.finishThemeIdx;
    const themeIdx =
      Number.isInteger(rawIdx) && rawIdx >= 0 && rawIdx < FINISH_THEMES.length
        ? rawIdx
        : null;

    const arena = buildFinishArena({
      terrain: this.terrain,
      zFinish: z,
      seed: this.runSeed,
      themeIdx,
      graphicsMode: this.graphicsMode,
    });

    if (arena && arena.group) {
      this.scene.add(arena.group);
      this._finishArena = arena;
      this._finishElapsed = 0;
    }
  }

  /**
   * Adds an interactive alpine ski-trail gate (twin poles + flags that turn emerald when carved through!)
   */
  _addSlalomGate(x, z, isOrange, gateHalf = 6.2, trackStreak = true) {
    const group = new THREE.Group();
    const poleMat = !trackStreak
      ? this.steelRailMat
      : isOrange
      ? this.kickerLipMat
      : this.surfEdgeMat;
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
    if (trackStreak) {
      this.slalomGates.push({
        x,
        z,
        halfWidth: gateHalf,
        passed: false,
        missed: false,
        meshes,
      });
    }
  }

  /**
   * Draws a subtle translucent groomed trail ribbon hugging the snow between consecutive flag gates
   * so flagged ski trails read clearly right through dense timber!
   */
  _addTrailRibbon(waypoints, halfW = 3.2) {
    if (!waypoints || waypoints.length < 2) return;
    const positions = [];
    const indices = [];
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

  /**
   * Visual superpipe coping rim framing (zero collision): draws crisp twin coping guide
   * ribbons and alpine deck flags along both elevated upper rims of Halfpipe Canyon.
   */
  _addHalfpipeRimMarkers(zStart, zEnd) {
    const group = new THREE.Group();
    const rimOffset = 29.2;
    const step = 12;
    const ribbonHalf = 0.72;

    for (const side of [-1, 1]) {
      const positions = [];
      const indices = [];
      let vIdx = 0;
      for (let z = zStart - 16; z >= zEnd + 16; z -= step) {
        const vx = this.terrain.getValleyCenterX(z);
        const cx = vx + side * rimOffset;
        const yIn = this.terrain.getHeight(cx - ribbonHalf, z) + 0.16;
        const yOut = this.terrain.getHeight(cx + ribbonHalf, z) + 0.16;
        positions.push(cx - ribbonHalf, yIn, z, cx + ribbonHalf, yOut, z);
        if (vIdx >= 2) {
          indices.push(vIdx - 2, vIdx - 1, vIdx, vIdx - 1, vIdx + 1, vIdx);
        }
        vIdx += 2;
      }
      if (positions.length >= 12) {
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        geo.setIndex(indices);
        const strip = new THREE.Mesh(geo, this.trailRibbonMat);
        group.add(strip);
      }
    }

    // Alternating orange & cyan rim poles along both upper superpipe decks every 38m
    const poleGeo = new THREE.CylinderGeometry(0.11, 0.11, 3.6, 6);
    const flagGeo = new THREE.BoxGeometry(1.15, 0.72, 0.08);
    let idx = 0;
    for (let z = zStart - 24; z >= zEnd + 24; z -= 38) {
      const vx = this.terrain.getValleyCenterX(z);
      const mat = idx % 2 === 0 ? this.kickerLipMat : this.surfEdgeMat;
      for (const side of [-1, 1]) {
        const px = vx + side * (rimOffset + 1.0);
        const py = this.terrain.getHeight(px, z);
        const pole = new THREE.Mesh(poleGeo, mat);
        pole.position.set(px, py + 1.7, z);
        group.add(pole);
        const flag = new THREE.Mesh(flagGeo, mat);
        flag.position.set(px - side * 0.56, py + 3.0, z);
        group.add(flag);
      }
      idx++;
    }

    this.scene.add(group);
    this.decorations.push({ z: zEnd, mesh: group });
  }

  /**
   * Carves an optional off-path bonus side spur branching off a forest trail,
   * leading through a clear pocket to a single grindable log, then rejoining downstream!
   */
  _addForestSideRailPath(mainTrail, zEntry, side, logCfg, trailCorridors) {
    const logLen = logCfg.length || 22;
    const branchOutDist = 42;
    const railZStart = zEntry - branchOutDist;
    const railZEnd = railZStart - logLen;
    const rejoinZ = railZEnd - 52;

    const mainEntryX = this._sampleTrailX(mainTrail, zEntry);
    const mainMidX = this._sampleTrailX(mainTrail, (railZStart + railZEnd) * 0.5);
    const mainExitX = this._sampleTrailX(mainTrail, rejoinZ);

    // Push the bonus log cleanly off the main flagged line into a carved side glade
    const lateralOffset0 = side * (16 + Math.min(4, Math.max(0, (30 - logLen) * 0.15)));
    const hardLim = Math.max(8, WORLD.CANYON_HALF_WIDTH - 14);
    const vCenter = this.terrain.getValleyCenterX(railZStart - logLen * 0.5);
    const clampSpur = (sx) => Math.max(vCenter - hardLim, Math.min(vCenter + hardLim, sx));
    const nearKicker = (sx) =>
      this.ramps.some(
        (r) =>
          r.type === 'kicker' &&
          !r.floating &&
          railZStart + logLen + 24 > r.endZ &&
          railZStart - logLen - 24 < r.z &&
          Math.abs(sx - r.x) < r.halfWidth + 9
      );
    let spurX = clampSpur(mainMidX + lateralOffset0);
    if (nearKicker(spurX)) {
      const alt = clampSpur(mainMidX - lateralOffset0);
      if (!nearKicker(alt)) spurX = alt;
    }
    const lateralOffset = spurX - mainMidX;
    const valleySlope = this.terrain.getValleySlopeX(railZStart - logLen * 0.5);
    const rotY = -valleySlope * 0.72;

    // 1. Place the bonus timber log right in the heart of the side path
    this._addRail({
      ...logCfg,
      x: spurX,
      z: railZStart,
      rotY,
    });

    // 2. Build a smooth side-trail ribbon & carved obstacle corridor branching out and rejoining
    const railEndX = spurX - Math.sin(rotY) * logLen;
    const sideWaypoints = [
      { x: mainEntryX, z: zEntry, halfWidth: 6.5 },
      { x: mainEntryX + lateralOffset * 0.55, z: zEntry - 20, halfWidth: 6.8 },
      { x: spurX, z: railZStart, halfWidth: 7.4 },
      { x: (spurX + railEndX) * 0.5, z: (railZStart + railZEnd) * 0.5, halfWidth: 7.4 },
      { x: railEndX, z: railZEnd, halfWidth: 8.4 },
      { x: railEndX - lateralOffset * 0.35, z: railZEnd - 24, halfWidth: 8.2 },
      { x: mainExitX, z: rejoinZ, halfWidth: 6.8 },
    ];
    this._addTrailRibbon(sideWaypoints);
    trailCorridors.push(sideWaypoints);

    // 3. Drop a visual gold-accented turnoff marker pair at the fork (does NOT break main-trail streak!)
    const forkX = mainEntryX + lateralOffset * 0.42;
    const forkZ = zEntry - 12;
    this._addSlalomGate(forkX, forkZ, side > 0, 5.2, false);
  }

  /** Clamp an X so it stays well inside the canyon walls. */
  _canyonClampX(x, z, margin = 14) {
    const c = this.terrain.getValleyCenterX(z);
    const lim = Math.max(8, WORLD.CANYON_HALF_WIDTH - margin);
    return Math.max(c - lim, Math.min(c + lim, x));
  }

  /** Deterministic per-chunk sinusoidal S-swing (metres of lateral offset vs. distance d). */
  _makeSwing(rand, k, amp, baseFreq) {
    const phase = rand(k) * Math.PI * 2;
    const freq = baseFreq * (0.8 + rand(k + 1) * 0.5);
    const a = amp * (0.75 + rand(k + 2) * 0.5);
    const phase2 = rand(k + 3) * Math.PI * 2;
    return (d) => a * Math.sin(d * freq + phase) + a * 0.35 * Math.sin(d * freq * 2.3 + phase2);
  }

  /**
   * True closest-point distance from (x,z) to a trail polyline, minus a curvature-based widening
   * so sharp bends never pinch obstacles onto the racing line.
   */
  _minDistToTrail(tr, x, z) {
    if (!tr || tr.length === 0) return Infinity;
    if (tr.length === 1) return Math.hypot(x - tr[0].x, z - tr[0].z);
    let best = Infinity;
    let bi = 0;
    for (let i = 0; i < tr.length - 1; i++) {
      const a = tr[i];
      const b = tr[i + 1];
      const abx = b.x - a.x;
      const abz = b.z - a.z;
      const l2 = abx * abx + abz * abz || 1;
      let t = ((x - a.x) * abx + (z - a.z) * abz) / l2;
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      const d = Math.hypot(x - (a.x + abx * t), z - (a.z + abz * t));
      if (d < best) {
        best = d;
        bi = i;
      }
    }
    const slope = (i) => {
      const j = Math.max(0, Math.min(tr.length - 2, i));
      const a = tr[j];
      const b = tr[j + 1];
      return (b.x - a.x) / Math.max(0.01, a.z - b.z);
    };
    const curv = Math.abs(slope(bi + 1) - slope(bi - 1));
    return best - Math.min(2.6, curv * 3.2);
  }

  /** Lightweight spatial hash (cell = 10m) enforcing Poisson-like minimum obstacle spacing. */
  _makeSpacingGrid(denseMode = false) {
    const cell = 10;
    const cells = new Map();
    const minD = (a, b) =>
      denseMode
        ? a === 'rock' && b === 'rock'
          ? 3.4
          : a === 'rock' || b === 'rock'
          ? 3.0
          : 2.45
        : a === 'rock' && b === 'rock'
        ? 5.4
        : a === 'rock' || b === 'rock'
        ? 4.8
        : 4.4;
    const keyOf = (i, j) => i * 100003 + j;
    return {
      canPlace(x, z, kind, radius = 0) {
        const cx = Math.floor(x / cell);
        const cz = Math.floor(z / cell);
        for (let i = -1; i <= 1; i++) {
          for (let j = -1; j <= 1; j++) {
            const list = cells.get(keyOf(cx + i, cz + j));
            if (!list) continue;
            for (const o of list) {
              const extraBuf = Math.min(2.8, (radius + (o.radius || 0)) * 0.22);
              const d = minD(kind, o.kind) + extraBuf;
              const dx = o.x - x;
              const dz = o.z - z;
              if (dx * dx + dz * dz < d * d) return false;
            }
          }
        }
        return true;
      },
      add(x, z, kind, radius = 0) {
        const key = keyOf(Math.floor(x / cell), Math.floor(z / cell));
        let list = cells.get(key);
        if (!list) cells.set(key, (list = []));
        list.push({ x, z, kind, radius });
      },
    };
  }

  _pickWeighted(roll, table) {
    let acc = 0;
    for (let i = 0; i < table.length; i++) {
      acc += table[i][1];
      if (roll <= acc) return table[i][0];
    }
    return table[table.length - 1][0];
  }

  _rollTreeScale(roll, kind) {
    if (kind === 'pine_stump' || kind === 'mountain_juniper') {
      return 0.8 + roll * 0.65;
    }
    if (roll < 0.24) return 0.55 + (roll / 0.24) * 0.30; // saplings 0.55–0.85x
    if (roll < 0.78) return 0.95 + ((roll - 0.24) / 0.54) * 0.50; // regular 0.95–1.45x
    return 1.75 + ((roll - 0.78) / 0.22) * 0.70; // heroic giant old-growth 1.75–2.45x
  }

  _rollRockScale(roll, isBoulderField) {
    if (isBoulderField) {
      if (roll < 0.30) return 0.72 + (roll / 0.30) * 0.58; // small/regular 0.72–1.30x
      if (roll < 0.76) return 1.30 + ((roll - 0.30) / 0.46) * 0.70; // medium 1.30–2.00x
      return 2.00 + ((roll - 0.76) / 0.24) * 0.65; // hero landmarks 2.00–2.65x
    }
    if (roll < 0.42) return 0.65 + (roll / 0.42) * 0.55; // regular rocks 0.65–1.20x
    if (roll < 0.86) return 1.20 + ((roll - 0.42) / 0.44) * 0.75; // medium 1.20–1.95x
    return 1.95 + ((roll - 0.86) / 0.14) * 0.60; // hero landmarks 1.95–2.55x
  }

  _getBiomeScatterProfile(mode, themeIdx) {
    // 6: BIRCH RUN — lush golden autumn birch grove (~50% birch, ~20% conifers, ~10% dead/stump, ~20% rock)
    if (themeIdx === 6) {
      return {
        rockChance: 0.20,
        isBoulderField: false,
        trees: [
          ['alpine_birch', 0.625],
          ['snow_hemlock', 0.14],
          ['tall_spruce', 0.11],
          ['dead_snag', 0.065],
          ['pine_stump', 0.06],
        ],
        rocks: [
          ['boulder_cluster', 0.40],
          ['granite_boulder', 0.35],
          ['slate_slab', 0.25],
        ],
        ambient: [
          ['trail_marker_cairn', 0.24],
          ['powder_drift', 0.46],
          ['mountain_juniper', 0.30],
        ],
      };
    }

    // 4: GLACIER MOGULS — icy alpine erratics & glowing ice shard clusters
    // (Checked before mode === 'boulder_field' so Boulder Run never shadows Glacier Moguls!)
    if (themeIdx === 4) {
      return {
        rockChance: 0.56,
        isBoulderField: true,
        trees: [
          ['snow_hemlock', 0.56],
          ['tall_spruce', 0.44],
        ],
        rocks: [
          ['glacial_erratic', 0.38],
          ['jagged_spire', 0.30],
          ['snow_drift_rock', 0.32],
        ],
        ambient: [
          ['ice_shard_cluster', 0.52],
          ['powder_drift', 0.48],
        ],
      };
    }

    // 2: BOULDER RUN — dramatic granite avalanche field + cairns
    if (themeIdx === 2 || mode === 'boulder_field') {
      return {
        rockChance: 0.74,
        isBoulderField: true,
        trees: [
          ['dead_snag', 0.46],
          ['snow_hemlock', 0.38],
          ['mountain_juniper', 0.16],
        ],
        rocks: [
          ['boulder_cluster', 0.26],
          ['slate_slab', 0.22],
          ['jagged_spire', 0.20],
          ['granite_boulder', 0.18],
          ['snow_drift_rock', 0.14],
        ],
        ambient: [
          ['trail_marker_cairn', 0.40],
          ['powder_drift', 0.44],
          ['mountain_juniper', 0.16],
        ],
      };
    }

    // 8: TIMBER LABYRINTH — ultra-dense old-growth evergreen maze walls
    if (themeIdx === 8 || mode === 'labyrinth_forest') {
      return {
        rockChance: 0.07,
        isBoulderField: false,
        trees: [
          ['tall_spruce', 0.34],
          ['broad_fir', 0.30],
          ['snow_hemlock', 0.24],
          ['dead_snag', 0.06],
          ['pine_stump', 0.06],
        ],
        rocks: [
          ['granite_boulder', 0.50],
          ['boulder_cluster', 0.50],
        ],
        ambient: [
          ['mountain_juniper', 0.48],
          ['powder_drift', 0.32],
          ['trail_marker_cairn', 0.20],
        ],
      };
    }

    // 7: NIGHT SLALOM — dense soaring alpine wall framing
    if (themeIdx === 7 || mode === 'chute_slalom') {
      return {
        rockChance: 0.18,
        isBoulderField: false,
        trees: [
          ['tall_spruce', 0.38],
          ['broad_fir', 0.26],
          ['snow_hemlock', 0.26],
          ['dead_snag', 0.10],
        ],
        rocks: [
          ['jagged_spire', 0.52],
          ['slate_slab', 0.48],
        ],
        ambient: [
          ['powder_drift', 0.58],
          ['mountain_juniper', 0.24],
          ['trail_marker_cairn', 0.18],
        ],
      };
    }

    // Parks & bowls (1: Terrain Park, 3: Halfpipe Canyon, 5: Mega Airline) — lush outer-rim framing
    if (
      themeIdx === 1 ||
      themeIdx === 3 ||
      themeIdx === 5 ||
      mode === 'powder_bowl' ||
      mode === 'halfpipe_rim'
    ) {
      return {
        rockChance: 0.26,
        isBoulderField: false,
        trees: [
          ['tall_spruce', 0.28],
          ['broad_fir', 0.26],
          ['snow_hemlock', 0.28],
          ['alpine_birch', 0.18],
        ],
        rocks: [
          ['boulder_cluster', 0.36],
          ['jagged_spire', 0.34],
          ['glacial_erratic', 0.30],
        ],
        ambient: [
          ['powder_drift', 0.62],
          ['ice_shard_cluster', 0.18],
          ['mountain_juniper', 0.20],
        ],
      };
    }

    // 0: TIMBERLINE GLADES & default dense_timber — rich old-growth mix
    return {
      rockChance: 0.16,
      isBoulderField: false,
      trees: [
        ['tall_spruce', 0.29],
        ['broad_fir', 0.24],
        ['snow_hemlock', 0.21],
        ['alpine_birch', 0.08],
        ['dead_snag', 0.07],
        ['mountain_juniper', 0.06],
        ['pine_stump', 0.05],
      ],
      rocks: [
        ['granite_boulder', 0.30],
        ['boulder_cluster', 0.28],
        ['slate_slab', 0.22],
        ['snow_drift_rock', 0.20],
      ],
      ambient: [
        ['powder_drift', 0.44],
        ['mountain_juniper', 0.36],
        ['trail_marker_cairn', 0.20],
      ],
    };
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
   * Populates biome-specific downhill terrain archetypes with lush multi-species forests,
   * dramatic rock fields, and non-blocking ambient accents while preserving carved corridors!
   */
  _scatterTerrainStage(zStart, zEnd, trailCorridors, cfg) {
    const { mode, stageIdx, diff = 0 } = cfg;
    const chunk = this.getChunkAtZ ? this.getChunkAtZ((zStart + zEnd) * 0.5) : null;
    const themeIdx =
      typeof cfg.themeIdx === 'number'
        ? cfg.themeIdx
        : chunk && typeof chunk.downhillThemeIdx === 'number'
        ? chunk.downhillThemeIdx
        : typeof stageIdx === 'number'
        ? stageIdx % GAUNTLET_CHUNKS.downhill.length
        : -1;
    const profile = this._getBiomeScatterProfile(mode, themeIdx);
    const isEnhanced = this.graphicsMode === 'enhanced';

    // Lush, balanced staging while Poisson grid keeps trunks separated and trails clean
    const isLabyrinth = mode === 'labyrinth_forest' || themeIdx === 8;
    const stepZ = isLabyrinth
      ? Math.max(3.8, 4.6 - diff * 0.8)
      : mode === 'dense_timber' || mode === 'chute_slalom' || themeIdx === 6 || themeIdx === 7
      ? Math.max(7.2, 10.2 - diff * 3.0)
      : Math.max(7.8, 10.5 - diff * 2.7);
    const perRow = isLabyrinth
      ? Math.min(46, Math.round(38 + diff * 8.0))
      : mode === 'dense_timber' || themeIdx === 6
      ? Math.min(14, Math.round(9 + diff * 5.0))
      : mode === 'chute_slalom' || themeIdx === 7
      ? Math.min(13, Math.round(9 + diff * 4.0))
      : mode === 'boulder_field' || themeIdx === 2 || themeIdx === 4
      ? Math.min(12, Math.round(9 + diff * 3.0))
      : Math.min(11, Math.round(9 + diff * 2.0));
    const ambientPerRow = isLabyrinth || mode === 'boulder_field' || themeIdx === 4 || themeIdx === 6 ? 2 : 1;
    const spacing = this._makeSpacingGrid(isLabyrinth);
    // For ultra-dense Timber Labyrinth, batch all static trees/rocks/ambient props into 140m Z-band GPU InstancedMeshes!
    // Cuts ~5,000+ WebGL draw calls down to ~35-50 instanced draw calls while keeping 100% identical visuals & hitboxes.
    const bandLen = 140;
    const bandBuckets = isLabyrinth ? new Map() : null;
    const collectIntoBatch = (rootGroup, zPos) => {
      rootGroup.updateMatrixWorld(true);
      const bandIdx = Math.floor(-zPos / bandLen);
      let band = bandBuckets.get(bandIdx);
      if (!band) {
        band = { zMin: Infinity, zMax: -Infinity, map: new Map() };
        bandBuckets.set(bandIdx, band);
      }
      if (zPos < band.zMin) band.zMin = zPos;
      if (zPos > band.zMax) band.zMax = zPos;

      rootGroup.traverse((c) => {
        if (!c.isMesh || !c.geometry || !c.material) return;
        const enhOnly = Boolean(c.userData?.enhancedOnly);
        const isShadow = Boolean(c.userData?.isContactShadow);
        const cast = Boolean(c.castShadow) && !isShadow;
        const recv = Boolean(c.receiveShadow);
        const key = `${c.geometry.uuid}|${c.material.uuid}|${cast ? 1 : 0}|${recv ? 1 : 0}|${enhOnly ? 1 : 0}|${isShadow ? 1 : 0}`;
        let entry = band.map.get(key);
        if (!entry) {
          entry = {
            geo: c.geometry,
            mat: c.material,
            cast,
            recv,
            enhOnly,
            isShadow,
            renderOrder: c.renderOrder || 0,
            matrices: [],
          };
          band.map.set(key, entry);
        }
        entry.matrices.push(c.matrixWorld.clone());
      });
    };
    const hash = (a, b, c) => {
      const s = Math.sin(this.runSeed + a * 17.31 + b * 83.7 + c * 41.9) * 43758.5453;
      return s - Math.floor(s);
    };
    const isInCorridor = (x, zOff, pad) => {
      for (const tr of trailCorridors) {
        if (zOff > tr[0].z + 8 || zOff < tr[tr.length - 1].z - 10) continue;
        if (this._minDistToTrail(tr, x, zOff) < pad) return true;
      }
      return false;
    };

    for (let z = zStart; z > zEnd; z -= stepZ) {
      const valleyX = this.terrain.getValleyCenterX(z);
      const isBoulderRun = mode === 'boulder_field' || themeIdx === 2;
      const basePad = isLabyrinth
        ? 3.35
        : isBoulderRun
        ? 8.4
        : mode === 'chute_slalom'
        ? 8.2
        : mode === 'dense_timber'
        ? 9.4
        : 9.6;
      const minPad = isLabyrinth ? 2.85 : isBoulderRun ? 6.8 : 6.6;
      const pad = Math.max(minPad, basePad - diff * (isLabyrinth ? 0.5 : 2.4));

      for (let i = 0; i < perRow; i++) {
        const r1 = hash(z, i, 1);
        const r2 = hash(z, i, 2);
        const r3 = hash(z, i, 3);
        const r4 = hash(z, i, 4);
        const r5 = hash(z, i, 5);

        let offsetX = (r1 - 0.5) * (WORLD.CANYON_HALF_WIDTH * 1.92);
        if (isLabyrinth) {
          // Concentrate 80% of trees directly inside the ±52m labyrinth walls so islands between paths stay solid!
          offsetX = (i % 5 !== 0)
            ? (r1 - 0.5) * 104
            : (r1 - 0.5) * (WORLD.CANYON_HALF_WIDTH * 1.92);
        } else if (mode === 'halfpipe_rim') {
          // Keep the entire superpipe trough, walls & coping deck (|dx| < 34m) 100% obstacle-free!
          const side = r1 > 0.5 ? 1 : -1;
          offsetX = side * (34.5 + r2 * (WORLD.CANYON_HALF_WIDTH - 24));
        } else if (mode === 'powder_bowl') {
          const side = r1 > 0.5 ? 1 : -1;
          offsetX = side * (Math.max(15, 25 - diff * 8) + r2 * (WORLD.CANYON_HALF_WIDTH - 16));
        }

        const x = valleyX + offsetX;
        const zOff = z + (r2 - 0.5) * stepZ * 0.92;

        const isRock = r3 < profile.rockChance;
        const propKind = isRock
          ? this._pickWeighted(r4, profile.rocks)
          : this._pickWeighted(r4, profile.trees);
        const scale = isRock
          ? this._rollRockScale(r5, profile.isBoulderField)
          : this._rollTreeScale(r5, propKind);
        const approxRadius = isRock ? scale * 0.85 : Math.min(2.0, 0.75 + scale * 0.32);

        // Guard large landmark boulders & old-growth trees slightly further from trail centerline
        const extraPad = isLabyrinth
          ? Math.min(0.8, Math.max(0, approxRadius - 0.9) * 0.45)
          : Math.min(2.6, Math.max(0, approxRadius - 1.1) * 0.9);
        if (isInCorridor(x, zOff, pad + extraPad)) continue;
        if (this._isNearAnyRamp(x, zOff, isLabyrinth ? 7.5 : 10.0)) continue;

        if (!spacing.canPlace(x, zOff, isRock ? 'rock' : 'tree', approxRadius)) continue;

        const y = this.terrain.getHeight(x, zOff);
        const yaw = hash(z, i, 6) * Math.PI * 2;

        if (isRock) {
          const rock = this.props.createRock(propKind, scale, r1, r2, isEnhanced);
          // Validate true returned radius against every trail corridor, ramp/rail & spacing grid
          const rockTrailPad = isLabyrinth ? pad + rock.radius * 0.75 + 0.35 : pad + rock.radius + 1.4;
          if (isInCorridor(x, zOff, rockTrailPad)) continue;
          if (this._isNearAnyRamp(x, zOff, (isLabyrinth ? 7.0 : 9.5) + rock.radius)) continue;
          if (!spacing.canPlace(x, zOff, 'rock', rock.radius)) continue;
          rock.mesh.position.set(x, y, zOff);
          rock.mesh.rotation.y = yaw;
          rock.mesh.updateMatrix();
          rock.mesh.matrixAutoUpdate = false;
          if (isLabyrinth) {
            collectIntoBatch(rock.mesh, zOff);
          } else {
            this.scene.add(rock.mesh);
          }
          spacing.add(x, zOff, 'rock', rock.radius);

          this.obstacles.push({
            type: 'rock',
            x,
            y,
            z: zOff,
            radius: rock.radius,
            height: rock.height,
            mesh: isLabyrinth ? null : rock.mesh,
          });
        } else {
          const tree = this.props.createTree(propKind, scale, r1, r2, isEnhanced, isLabyrinth);
          // Validate true returned radius against every trail corridor, ramp/rail & spacing grid
          const treeTrailPad = isLabyrinth ? pad + tree.radius * 0.6 + 0.45 : pad + tree.radius + 1.4;
          if (isInCorridor(x, zOff, treeTrailPad)) continue;
          if (this._isNearAnyRamp(x, zOff, (isLabyrinth ? 7.0 : 9.5) + tree.radius)) continue;
          if (!spacing.canPlace(x, zOff, 'tree', tree.radius)) continue;
          tree.mesh.position.set(x, y, zOff);
          tree.mesh.rotation.order = 'YXZ';
          tree.mesh.rotation.y = yaw;
          const tiltScale = propKind === 'pine_stump' || propKind === 'mountain_juniper' ? 0.35 : 1.0;
          tree.mesh.rotation.x = (hash(z, i, 7) - 0.5) * 0.11 * tiltScale;
          tree.mesh.rotation.z = (hash(z, i, 8) - 0.5) * 0.11 * tiltScale;
          tree.mesh.updateMatrix();
          tree.mesh.matrixAutoUpdate = false;
          if (isLabyrinth) {
            collectIntoBatch(tree.mesh, zOff);
          } else {
            this.scene.add(tree.mesh);
          }
          spacing.add(x, zOff, 'tree', tree.radius);

          this.obstacles.push({
            type: 'tree',
            x,
            y,
            z: zOff,
            radius: tree.radius,
            height: tree.height,
            mesh: isLabyrinth ? null : tree.mesh,
          });
        }
      }

      // Non-blocking scenic ambient accents (drifts, ice shards, cairns, tiny juniper tufts)
      for (let a = 0; a < ambientPerRow; a++) {
        const ra1 = hash(z, a, 21);
        const ra2 = hash(z, a, 22);
        const ra3 = hash(z, a, 23);
        const ra4 = hash(z, a, 24);
        let offsetX = (ra1 - 0.5) * (WORLD.CANYON_HALF_WIDTH * 1.85);
        if (mode === 'halfpipe_rim') {
          const side = ra1 > 0.5 ? 1 : -1;
          offsetX = side * (32.5 + ra2 * (WORLD.CANYON_HALF_WIDTH - 24));
        }
        const x = valleyX + offsetX;
        const zOff = z + (ra2 - 0.5) * stepZ;

        if (isInCorridor(x, zOff, pad + 0.5)) continue;
        if (this._isNearAnyRamp(x, zOff, 10.5)) continue;

        const ambKind = this._pickWeighted(ra3, profile.ambient);
        const y = this.terrain.getHeight(x, zOff);
        let mesh;
        if (ambKind === 'mountain_juniper') {
          const tuft = this.props.createTree('mountain_juniper', 0.42 + ra4 * 0.28, ra1, ra2, isEnhanced);
          mesh = tuft.mesh;
        } else {
          const ambScale =
            ambKind === 'powder_drift'
              ? 0.9 + ra4 * 1.15
              : ambKind === 'ice_shard_cluster'
              ? 0.8 + ra4 * 0.95
              : 0.85 + ra4 * 0.55;
          mesh = this.props.createAmbientProp(ambKind, ambScale, ra1, ra2);
        }
        mesh.position.set(x, y, zOff);
        mesh.rotation.y = ra4 * Math.PI * 2;
        mesh.updateMatrix();
        mesh.matrixAutoUpdate = false;
        if (isLabyrinth) {
          collectIntoBatch(mesh, zOff);
        } else {
          this.scene.add(mesh);
          this.decorations.push({ z: zOff, mesh, isAmbientProp: true });
        }
      }
    }

    // Flush Timber Labyrinth 140m Z-band InstancedMesh groups into scene (zero extra scene-graph nodes!)
    if (bandBuckets && bandBuckets.size > 0) {
      for (const band of bandBuckets.values()) {
        const bandGroup = new THREE.Group();
        bandGroup.matrixAutoUpdate = false;
        for (const entry of band.map.values()) {
          const count = entry.matrices.length;
          if (count === 0) continue;
          const im = new THREE.InstancedMesh(entry.geo, entry.mat, count);
          for (let k = 0; k < count; k++) {
            im.setMatrixAt(k, entry.matrices[k]);
          }
          im.instanceMatrix.needsUpdate = true;
          im.castShadow = entry.cast;
          im.receiveShadow = entry.recv;
          im.frustumCulled = false;
          im.matrixAutoUpdate = false;
          if (entry.renderOrder) im.renderOrder = entry.renderOrder;
          im.userData.isSharedPropGeo = true;
          if (entry.enhOnly) {
            im.userData.enhancedOnly = true;
            im.visible = isEnhanced;
          }
          if (entry.isShadow) {
            im.userData.isContactShadow = true;
            im.visible = isEnhanced;
          }
          bandGroup.add(im);
        }
        this.scene.add(bandGroup);
        this.decorations.push({
          z: band.zMin,
          zMin: band.zMin,
          zMax: band.zMax,
          mesh: bandGroup,
          isZBandBatch: true,
        });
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
    if (this.raceConfig?.disableRings) return;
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
      allowOverlap = false,
    } = cfg;

    const endX = x - Math.sin(rotY) * length;
    const endZ = z - Math.cos(rotY) * length;
    const grade = this.map.slopeGrade ?? WORLD.SLOPE_GRADE;

    // Floating chasm ramps anchor to the nominal mountain slope rather than the -72m abyss floor!
    const baseY = floating
      ? z * grade + elevOffset
      : this.terrain.getHeight(x, z) + elevOffset;

    // Never double-spawn floating surf ramps on top of each other (kickers/launch ramps exempt)
    if (
      floating &&
      !allowOverlap &&
      type !== 'kicker' &&
      this._wouldRampOverlap(x, z, endX, endZ, length, halfWidth, baseY, peakHeight, floating)
    ) {
      return null;
    }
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

  /**
   * Conservative footprint overlap test for floating surf ramps. Blocks only when Z spans,
   * horizontal footprints AND vertical bands all overlap (stacked double-deckers >= 6m apart pass).
   */
  _wouldRampOverlap(x, z, endX, endZ, length, halfWidth, baseY, peakHeight, floating) {
    if (!floating) return false;
    const nEndZ = Math.min(z, endZ);
    const len = Math.max(0.01, length);
    const dX = (endX - x) / len;
    const dZ = (endZ - z) / len;
    const pX = -dZ;
    const pZ = dX;
    for (let i = 0; i < this.ramps.length; i++) {
      const r = this.ramps[i];
      if (!r.floating || r.type === 'kicker') continue;
      if (nEndZ > r.z - 2 || z < r.endZ + 2) continue; // Z spans disjoint
      if (Math.abs(baseY - r.y) >= 5.5) continue; // vertically separated
      // Sample the new footprint (inset 2m along its axis) inside the existing ramp's local frame
      const hw = halfWidth + 0.5;
      for (let u = 2; u <= len - 2; u += 4) {
        for (let k = -1; k <= 1; k++) {
          const px = x + dX * u + pX * hw * k;
          const pz = z + dZ * u + pZ * hw * k;
          const ddx = px - r.x;
          const ddz = pz - r.z;
          const lx = ddx * r.cosY - ddz * r.sinY;
          const ru = -(ddx * r.sinY + ddz * r.cosY);
          if (ru > 2 && ru < r.length - 2 && lx > r.minLx - 0.5 && lx < r.maxLx + 0.5) {
            return true;
          }
        }
      }
    }
    return false;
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

  /**
   * Returns the highest ramp (kicker or surf bank) surface Y under an (x, z) footprint
   * padded by `pad` meters, or null if no ramp overlaps the point.
   */
  getMaxRampSurfaceY(x, z, pad = 1.6) {
    let bestY = -Infinity;
    for (let i = 0; i < this.ramps.length; i++) {
      const r = this.ramps[i];
      if (z > r.z + pad + 2 || z < r.endZ - pad - 2) continue;
      // Check center and 4 corner offsets so angled ramp edges never clip a spinning item box
      const offsets = [
        [0, 0],
        [-pad, -pad],
        [pad, -pad],
        [-pad, pad],
        [pad, pad],
      ];
      for (let k = 0; k < offsets.length; k++) {
        const px = x + offsets[k][0];
        const pz = z + offsets[k][1];
        const ddx = px - r.x;
        const ddz = pz - r.z;
        const lx = ddx * r.cosY - ddz * r.sinY;
        const u = -(ddx * r.sinY + ddz * r.cosY);
        if (u >= -pad && u <= r.length + pad && lx >= r.minLx - pad && lx <= r.maxLx + pad) {
          const cu = Math.max(0, Math.min(r.length, u));
          const clx = Math.max(r.minLx, Math.min(r.maxLx, lx));
          const sy = this._evalRampSurfaceY(r, clx, cu);
          if (sy > bestY) bestY = sy;
        }
      }
    }
    return bestY > -Infinity ? bestY : null;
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

      if (u < -0.5 || u > (r.type === 'kicker' ? r.length : r.length + 0.4)) continue;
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
      const minSignedDist = r.type === 'kicker' ? -1.8 : -1.15;

      if (signedDist <= radius && signedDist >= minSignedDist) {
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
      if (Math.abs(pos.z - o.z) > o.radius + playerRadius + 1.5) continue;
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
    const stepZ = Math.max(7.6, 13.5 - diff * 4.5); // Starts spacious, gets progressively denser!
    const baseCount = this.map.treeDensity ?? 4;
    const count = Math.min(14, Math.round(Math.max(3, baseCount) + diff * 6.0));
    const theme = this.map.obstacleTheme || 'alpine';
    const rampPad = Math.max(9.5, 14.0 - diff * 3.5);
    const spacing = this._makeSpacingGrid();
    const isEnhanced = this.graphicsMode === 'enhanced';

    const rockTable =
      theme === 'canyon'
        ? [
            ['jagged_spire', 0.34],
            ['slate_slab', 0.34],
            ['boulder_cluster', 0.32],
          ]
        : theme === 'arctic'
        ? [
            ['glacial_erratic', 0.40],
            ['jagged_spire', 0.25],
            ['snow_drift_rock', 0.35],
          ]
        : [
            ['granite_boulder', 0.30],
            ['boulder_cluster', 0.28],
            ['slate_slab', 0.22],
            ['snow_drift_rock', 0.20],
          ];
    const treeTable =
      theme === 'canyon'
        ? [
            ['tall_spruce', 0.26],
            ['dead_snag', 0.26],
            ['broad_fir', 0.24],
            ['pine_stump', 0.12],
            ['mountain_juniper', 0.12],
          ]
        : theme === 'arctic'
        ? [
            ['snow_hemlock', 0.44],
            ['tall_spruce', 0.36],
            ['dead_snag', 0.20],
          ]
        : [
            ['tall_spruce', 0.30],
            ['broad_fir', 0.24],
            ['snow_hemlock', 0.22],
            ['alpine_birch', 0.10],
            ['dead_snag', 0.07],
            ['pine_stump', 0.07],
          ];

    for (let z = zStart; z > zEnd; z -= stepZ) {
      const valleyX = this.terrain.getValleyCenterX(z);

      for (let i = 0; i < count; i++) {
        const s1 = Math.sin(this.runSeed + z * 13.37 + i * 71.1) * 43758.5453;
        const r1 = s1 - Math.floor(s1);
        const s2 = Math.sin(this.runSeed + z * 29.73 + i * 113.9) * 43758.5453;
        const r2 = s2 - Math.floor(s2);
        const s3 = Math.sin(this.runSeed + z * 41.29 + i * 149.7) * 43758.5453;
        const r3 = s3 - Math.floor(s3);
        const s4 = Math.sin(this.runSeed + z * 53.17 + i * 197.3) * 43758.5453;
        const r4 = s4 - Math.floor(s4);

        const offsetX = (r1 - 0.5) * (WORLD.CANYON_HALF_WIDTH * 1.9);
        const x = valleyX + offsetX;
        const zOff = z + (r2 - 0.5) * 10;

        if (zOff > -65 && Math.abs(offsetX) < 26) continue;
        if (this._isNearAnyRamp(x, zOff, rampPad)) continue;

        const isRock = r2 > 0.76;
        if (!spacing.canPlace(x, zOff, isRock ? 'rock' : 'tree')) continue;

        const y = this.terrain.getHeight(x, zOff);

        if (theme === 'crystal' && !isRock) {
          // Neon Citadel crystal monolith spires
          const scale = 0.9 + r1 * 0.95;
          const spireRadius = 1.05 * scale;
          if (zOff > -65 && Math.abs(offsetX) < 26 + spireRadius) continue;
          if (this._isNearAnyRamp(x, zOff, Math.max(rampPad, 9.5 + spireRadius))) continue;
          if (!spacing.canPlace(x, zOff, 'tree', spireRadius)) continue;
          const spire = new THREE.Mesh(this.spireGeo, this.crystalMat);
          spire.position.set(x, y + 3.2 * scale, zOff);
          spire.scale.set(scale, scale * 1.15, scale);
          spire.rotation.y = r2 * Math.PI;
          spire.castShadow = true;
          spire.updateMatrix();
          spire.matrixAutoUpdate = false;
          this.scene.add(spire);
          spacing.add(x, zOff, 'tree', spireRadius);

          this.obstacles.push({
            type: 'crystal',
            x,
            y,
            z: zOff,
            radius: spireRadius,
            height: 8.5 * scale,
            mesh: spire,
          });
        } else if (theme === 'arctic' && r2 > 0.55 && !isRock) {
          // Aurora Summit glowing emerald ice spires mixed with arctic pines
          const scale = 0.85 + r1 * 0.8;
          const spireRadius = 1.0 * scale;
          if (zOff > -65 && Math.abs(offsetX) < 26 + spireRadius) continue;
          if (this._isNearAnyRamp(x, zOff, Math.max(rampPad, 9.5 + spireRadius))) continue;
          if (!spacing.canPlace(x, zOff, 'tree', spireRadius)) continue;
          const spire = new THREE.Mesh(this.spireGeo, this.iceCrystalMat);
          spire.position.set(x, y + 3.0 * scale, zOff);
          spire.scale.set(scale, scale, scale);
          spire.rotation.y = r2 * Math.PI;
          spire.castShadow = true;
          spire.updateMatrix();
          spire.matrixAutoUpdate = false;
          this.scene.add(spire);
          spacing.add(x, zOff, 'tree', spireRadius);

          this.obstacles.push({
            type: 'crystal',
            x,
            y,
            z: zOff,
            radius: spireRadius,
            height: 8.0 * scale,
            mesh: spire,
          });
        } else if (isRock) {
          const rockKind = this._pickWeighted(r3, rockTable);
          const scale = this._rollRockScale(r4, theme === 'canyon');
          const rock = this.props.createRock(rockKind, scale, r1, r2, isEnhanced);
          // Validate true returned radius against spawn clearance, ramps/rails & spacing grid
          if (zOff > -65 && Math.abs(offsetX) < 26 + rock.radius) continue;
          if (this._isNearAnyRamp(x, zOff, Math.max(rampPad, 9.5 + rock.radius))) continue;
          if (!spacing.canPlace(x, zOff, 'rock', rock.radius)) continue;
          rock.mesh.position.set(x, y, zOff);
          rock.mesh.rotation.y = r3 * Math.PI * 2;
          rock.mesh.updateMatrix();
          rock.mesh.matrixAutoUpdate = false;
          this.scene.add(rock.mesh);
          spacing.add(x, zOff, 'rock', rock.radius);

          this.obstacles.push({
            type: 'rock',
            x,
            y,
            z: zOff,
            radius: rock.radius,
            height: rock.height,
            mesh: rock.mesh,
          });
        } else {
          const treeKind = this._pickWeighted(r3, treeTable);
          const treeScale = this._rollTreeScale(r4, treeKind);
          const tree = this.props.createTree(treeKind, treeScale, r1, r2, isEnhanced);
          // Validate true returned radius against spawn clearance, ramps/rails & spacing grid
          if (zOff > -65 && Math.abs(offsetX) < 26 + tree.radius) continue;
          if (this._isNearAnyRamp(x, zOff, Math.max(rampPad, 9.5 + tree.radius))) continue;
          if (!spacing.canPlace(x, zOff, 'tree', tree.radius)) continue;
          tree.mesh.position.set(x, y, zOff);
          tree.mesh.rotation.order = 'YXZ';
          tree.mesh.rotation.y = r3 * Math.PI * 2;
          const tiltScale = treeKind === 'pine_stump' || treeKind === 'mountain_juniper' ? 0.35 : 1.0;
          tree.mesh.rotation.x = (r1 - 0.5) * 0.11 * tiltScale;
          tree.mesh.rotation.z = (r4 - 0.5) * 0.11 * tiltScale;
          tree.mesh.updateMatrix();
          tree.mesh.matrixAutoUpdate = false;
          this.scene.add(tree.mesh);
          spacing.add(x, zOff, 'tree', tree.radius);

          this.obstacles.push({
            type: 'tree',
            x,
            y,
            z: zOff,
            radius: tree.radius,
            height: tree.height,
            mesh: tree.mesh,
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
    const railExtra = Math.max(0, pad - 9.5);
    for (let i = 0; i < this.rails.length; i++) {
      const r = this.rails[i];
      // Fast broad-phase check covering rail body + approach + 48m exit landing cone
      if (
        x < r.clearMinX - railExtra ||
        x > r.clearMaxX + railExtra ||
        z < r.clearMinZ - railExtra ||
        z > r.clearMaxZ + railExtra
      ) {
        continue;
      }

      // 1. Directional exit landing cone straight ahead of the rail lip (48m long, widening 7m -> 11.5m half-width)
      const exDx = x - r.exitPt.x;
      const exDz = z - r.exitPt.z;
      const alongExit = exDx * r.exitDirX + exDz * r.exitDirZ;
      if (alongExit >= -2 - railExtra && alongExit <= r.exitRunwayLen + railExtra) {
        const perpExit = Math.abs(-exDx * r.exitDirZ + exDz * r.exitDirX);
        const coneHalfW = 7.0 + (Math.max(0, Math.min(r.exitRunwayLen, alongExit)) / r.exitRunwayLen) * 4.5;
        if (perpExit <= coneHalfW + railExtra) return true;
      }

      // 2. Approach setup corridor behind points[0] (18m long, 6.5m half-width)
      const enDx = x - r.entryPt.x;
      const enDz = z - r.entryPt.z;
      const alongEntry = -(enDx * r.entryDirX + enDz * r.entryDirZ);
      if (alongEntry >= -2 - railExtra && alongEntry <= r.entryRunwayLen + railExtra) {
        const perpEntry = Math.abs(-enDx * r.entryDirZ + enDz * r.entryDirX);
        if (perpEntry <= 6.5 + railExtra) return true;
      }

      // 3. Exact distance along every segment of the rail (handles straight, C-rail, & S-rail curves!)
      const bodyPad = 6.2 + railExtra;
      const bodyPadSq = bodyPad * bodyPad;
      for (let s = 0; s < r.segData.length; s++) {
        const seg = r.segData[s];
        const abx = seg.b.x - seg.a.x;
        const abz = seg.b.z - seg.a.z;
        const abLenSq = abx * abx + abz * abz || 1;
        let t = ((x - seg.a.x) * abx + (z - seg.a.z) * abz) / abLenSq;
        if (t < 0) t = 0;
        else if (t > 1) t = 1;
        const dx = x - (seg.a.x + abx * t);
        const dz = z - (seg.a.z + abz * t);
        if (dx * dx + dz * dz < bodyPadSq) return true;
      }
    }
    return false;
  }

  _computeSlopeQuat(x, z) {
    const eps = 1.2;
    const hx0 = this.terrain.getHeight(x - eps, z);
    const hx1 = this.terrain.getHeight(x + eps, z);
    const hz0 = this.terrain.getHeight(x, z - eps);
    const hz1 = this.terrain.getHeight(x, z + eps);
    this._tmpNormal.set(hx0 - hx1, eps * 2, hz0 - hz1).normalize();
    return this._tmpQuat.setFromUnitVectors(this._upVec, this._tmpNormal);
  }

  _addContactShadow(x, y, z, radius) {
    const disc = new THREE.Mesh(this.shadowDiscGeo, this.contactShadowMat);
    disc.position.set(x, y + 0.08, z);
    disc.quaternion.copy(this._computeSlopeQuat(x, z));
    const diam = radius * 2;
    disc.scale.set(diam, 1, diam);
    disc.userData.isContactShadow = true;
    disc.visible = this.graphicsMode === 'enhanced';
    this.scene.add(disc);
    this.decorations.push({ z, mesh: disc });
    return disc;
  }

  _createPineTree(scale, x = null, z = null) {
    const group = new THREE.Group();
    const isEnhanced = this.graphicsMode === 'enhanced';

    const trunk = new THREE.Mesh(this.trunkGeo, this.trunkMat);
    trunk.position.y = 0.7;
    trunk.castShadow = true;
    group.add(trunk);

    // Richer lower evergreen tier visible in 'enhanced' mode for a 4-cone staggered silhouette
    const c0 = new THREE.Mesh(this.cone0Geo, this.pineMatAlt);
    c0.position.set(0.06, 2.65, -0.05);
    c0.rotation.y = 0.42;
    c0.castShadow = false;
    c0.receiveShadow = false;
    c0.userData.enhancedOnly = true;
    c0.visible = isEnhanced;
    group.add(c0);

    const c1 = new THREE.Mesh(this.cone1Geo, this.pineMat);
    c1.position.y = 4.0;
    c1.castShadow = true;
    c1.receiveShadow = false;
    group.add(c1);

    const c2 = new THREE.Mesh(this.cone2Geo, this.pineMatAlt);
    c2.position.y = 6.2;
    c2.rotation.y = 0.78;
    c2.castShadow = false;
    c2.receiveShadow = false;
    group.add(c2);

    const c3 = new THREE.Mesh(this.cone3Geo, this.pineSnowMat);
    c3.position.y = 8.1;
    c3.rotation.y = 0.25;
    c3.castShadow = false;
    c3.receiveShadow = false;
    group.add(c3);

    // Grounded cool-blue radial AO contact shadow resting cleanly at snow level (terrainY + 0.07)
    const shadow = new THREE.Mesh(this.shadowDiscGeo, this.contactShadowMat);
    shadow.position.y = 1.22 / Math.max(0.25, scale);
    if (x !== null && z !== null) {
      shadow.quaternion.copy(this._computeSlopeQuat(x, z));
    }
    shadow.scale.set(6.0, 1, 6.0);
    shadow.userData.isContactShadow = true;
    shadow.visible = isEnhanced;
    group.add(shadow);

    for (let i = 0; i < group.children.length; i++) {
      const child = group.children[i];
      child.updateMatrix();
      child.matrixAutoUpdate = false;
    }
    group.scale.setScalar(scale);
    return group;
  }
}
