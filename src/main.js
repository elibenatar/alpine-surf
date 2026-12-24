import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import {
  createGodRaysPass,
  updateGodRaysUniforms,
  VolumetricAtmosphere,
} from './graphics/VolumetricLighting.js';
import { SuperPipeline } from './graphics/SuperPipeline.js';
import { ExtremePipeline } from './graphics/ExtremePipeline.js';
import { MAPS, GAUNTLET_CHUNKS, FINISH_ARENAS } from './config.js';
import { AlpineTerrain } from './world/Terrain.js';
import { SurfCourse } from './world/SurfCourse.js';
import { SurfPhysics } from './physics/SurfPhysics.js';
import { RiderMesh } from './entities/RiderMesh.js';
import { ParticleSystem } from './vfx/Particles.js';
import { SoundEngine } from './audio/SoundEngine.js';
import { HUD } from './ui/HUD.js';
import { TouchController } from './input/TouchController.js';
import { createSkyEnvMap } from './graphics/ProceduralTextures.js';
import { MultiplayerManager } from './net/MultiplayerManager.js';
import { RemoteRiders } from './entities/RemoteRiders.js';
import { RaceItemSystem } from './items/RaceItemSystem.js';
import { BotController } from './net/BotController.js';
import { Avalanche } from './world/Avalanche.js';

const GRAPHICS_STORAGE_KEY = 'alpine_surf_graphics_v1';
const MP_NAME_STORAGE_KEY = 'alpine_surf_mp_name_v1';
const MP_COLOR_STORAGE_KEY = 'alpine_surf_mp_color_v1';
const MP_COLORS = ['#38e8ff', '#ff4fd8', '#ffbe3b', '#4dffb8', '#ff6b4a', '#a78bfa'];

// Dynamic time-of-day lighting moods for Alpine Gauntlet chunks in 'enhanced' mode
const STAGE_MOODS = {
  'TIMBERLINE GLADES': {
    top: 0x164e94, mid: 0x6cb8ed, horizon: 0xffe0b2, bg: 0x7cbde9, fog: 0xaad3ef, fogMul: 1.0,
    hemiSky: 0xe6f4ff, hemiGround: 0x5c7591, hemiInt: 0.96, sun: 0xffebd0, sunInt: 1.95,
    sunDir: [0.46, 0.36, -0.81], aurora: false,
  },
  'TERRAIN PARK': {
    top: 0x0f56b8, mid: 0x58b5f5, horizon: 0xe6f5ff, bg: 0x66bcf5, fog: 0xbde2fa, fogMul: 0.88,
    hemiSky: 0xf0f9ff, hemiGround: 0x5e7d9e, hemiInt: 1.05, sun: 0xfffaf0, sunInt: 2.1,
    sunDir: [0.34, 0.62, -0.71], aurora: false,
  },
  'BOULDER RUN': {
    top: 0x263268, mid: 0xbd6264, horizon: 0xffc67d, bg: 0xb8706e, fog: 0xe09d82, fogMul: 1.02,
    hemiSky: 0xffd8bc, hemiGround: 0x594252, hemiInt: 0.94, sun: 0xffb366, sunInt: 2.05,
    sunDir: [0.58, 0.24, -0.78], aurora: false,
  },
  'CLOUD CHASM': {
    top: 0x1c63b8, mid: 0x75c7f7, horizon: 0xfff5e4, bg: 0x8ad0f7, fog: 0xc9e8fa, fogMul: 0.78,
    hemiSky: 0xf5fbff, hemiGround: 0x8fb8d6, hemiInt: 1.1, sun: 0xfff6e0, sunInt: 2.08,
    sunDir: [0.28, 0.48, -0.83], aurora: false,
  },
  'NEON VOID': {
    top: 0x090724, mid: 0x261452, horizon: 0xa62f8b, bg: 0x1b0f3b, fog: 0x36195e, fogMul: 1.0,
    hemiSky: 0x8cc2ff, hemiGround: 0x4a1a61, hemiInt: 0.92, sun: 0xff8ce0, sunInt: 1.55,
    sunDir: [0.22, 0.26, -0.94], aurora: false,
  },
  'LAVA RIFT': {
    top: 0x1f0b18, mid: 0x7a1f1e, horizon: 0xff7b29, bg: 0x5c1a1c, fog: 0x913122, fogMul: 1.08,
    hemiSky: 0xffb380, hemiGround: 0x541812, hemiInt: 0.96, sun: 0xff943d, sunInt: 1.95,
    sunDir: [0.42, 0.22, -0.88], aurora: false,
  },
  'AURORA ABYSS': {
    top: 0x030f1c, mid: 0x092a3b, horizon: 0x1b6d6b, bg: 0x082230, fog: 0x0f3b4a, fogMul: 0.98,
    hemiSky: 0x8fffdf, hemiGround: 0x18384a, hemiInt: 0.94, sun: 0x73ffd4, sunInt: 1.48,
    sunDir: [-0.25, 0.34, -0.91], aurora: true,
  },
  'HALFPIPE CANYON': {
    top: 0x1a4f9c, mid: 0xe09a6a, horizon: 0xffd9a8, bg: 0xd9a27c, fog: 0xe8b890, fogMul: 0.96,
    hemiSky: 0xffe6cc, hemiGround: 0x6e5444, hemiInt: 0.98, sun: 0xffd09a, sunInt: 2.0,
    sunDir: [0.5, 0.4, -0.77], aurora: false,
  },
  'GLACIER MOGULS': {
    top: 0x0f5fa8, mid: 0x6fd2f2, horizon: 0xe6fcff, bg: 0x86dcf4, fog: 0xbdeef8, fogMul: 0.92,
    hemiSky: 0xe0fbff, hemiGround: 0x5a96b0, hemiInt: 1.08, sun: 0xf0fcff, sunInt: 2.0,
    sunDir: [-0.3, 0.5, -0.81], aurora: false,
  },
  'MEGA AIRLINE': {
    top: 0x0a4cc0, mid: 0x4fb4ff, horizon: 0xffffff, bg: 0x5cbcff, fog: 0xcdeaff, fogMul: 0.8,
    hemiSky: 0xf8fcff, hemiGround: 0x7aa4cc, hemiInt: 1.12, sun: 0xffffff, sunInt: 2.3,
    sunDir: [0.2, 0.75, -0.63], aurora: false,
  },
  'BIRCH RUN': {
    top: 0x2a5a96, mid: 0xe0b070, horizon: 0xffe2a0, bg: 0xcfb078, fog: 0xe0c898, fogMul: 1.0,
    hemiSky: 0xfff0d0, hemiGround: 0x7a6a48, hemiInt: 0.98, sun: 0xffd890, sunInt: 1.98,
    sunDir: [0.55, 0.32, -0.77], aurora: false,
  },
  'NIGHT SLALOM': {
    top: 0x040c24, mid: 0x12306a, horizon: 0x4a78b8, bg: 0x0e2450, fog: 0x1c3c70, fogMul: 1.1,
    hemiSky: 0x9cc0ff, hemiGround: 0x1a2c4c, hemiInt: 0.86, sun: 0xb8d4ff, sunInt: 1.4,
    sunDir: [-0.4, 0.4, -0.82], aurora: true,
  },
  'TIMBER LABYRINTH': {
    top: 0x0e3f61, mid: 0x3b8c8e, horizon: 0xffe4b8, bg: 0x4c9394, fog: 0x9ec7be, fogMul: 0.92,
    hemiSky: 0xd8f5ec, hemiGround: 0x314f43, hemiInt: 0.94, sun: 0xffe7b8, sunInt: 2.02,
    sunDir: [0.48, 0.34, -0.81], aurora: false,
  },
  'CITYSCAPE PARK': {
    top: 0x0d2147, mid: 0x335a8a, horizon: 0xffc18a, bg: 0x2a4875, fog: 0x6a83ab, fogMul: 0.82,
    hemiSky: 0xbcd9ff, hemiGround: 0x444f66, hemiInt: 0.94, sun: 0xffd29c, sunInt: 1.88,
    sunDir: [0.42, 0.25, -0.87], aurora: false,
  },
  'SKATING PROMENADE': {
    top: 0x0c1e42, mid: 0x2f5f96, horizon: 0xb8e6ff, bg: 0x244a78, fog: 0x6c9bc2, fogMul: 0.78,
    hemiSky: 0xd4f2ff, hemiGround: 0x3f5470, hemiInt: 0.96, sun: 0xffe4b8, sunInt: 1.86,
    sunDir: [0.38, 0.26, -0.89], aurora: true,
  },
  'STARLIGHT SKYLINE': {
    top: 0x11153a, mid: 0x5c3a7a, horizon: 0xffa6be, bg: 0x3f2a64, fog: 0x6c4c86, fogMul: 0.62,
    hemiSky: 0xffd9eb, hemiGround: 0x4a3461, hemiInt: 1.0, sun: 0xffc4d4, sunInt: 1.78,
    sunDir: [0.35, 0.24, -0.90], aurora: true,
  },
  'SKY BRIDGE': {
    top: 0x3a6ec0, mid: 0xffb98a, horizon: 0xffe4a8, bg: 0xf0b890, fog: 0xffd8a8, fogMul: 0.8,
    hemiSky: 0xfff0d8, hemiGround: 0xb08a78, hemiInt: 1.08, sun: 0xffd88a, sunInt: 2.1,
    sunDir: [0.3, 0.42, -0.85], aurora: false,
  },
  'CRYSTAL CANYON': {
    top: 0x1a0f4a, mid: 0x5a3ab0, horizon: 0x7ae0f0, bg: 0x3a2a7c, fog: 0x5a4a98, fogMul: 0.95,
    hemiSky: 0xd0c0ff, hemiGround: 0x3a2a68, hemiInt: 0.98, sun: 0xe8b8ff, sunInt: 1.7,
    sunDir: [-0.3, 0.45, -0.84], aurora: false,
  },
  'STORM ABYSS': {
    top: 0x070a1a, mid: 0x1e2a50, horizon: 0x4a6a98, bg: 0x141c38, fog: 0x2a3858, fogMul: 1.05,
    hemiSky: 0x7a9cd8, hemiGround: 0x1a2240, hemiInt: 0.85, sun: 0x8cd8ff, sunInt: 1.35,
    sunDir: [0.1, 0.3, -0.95], aurora: false,
  },
  'GOLDEN SPIRAL': {
    top: 0x3a2060, mid: 0xc0602c, horizon: 0xffb840, bg: 0xb86030, fog: 0xe08840, fogMul: 0.96,
    hemiSky: 0xffc890, hemiGround: 0x6a3a28, hemiInt: 0.98, sun: 0xffa648, sunInt: 2.05,
    sunDir: [0.55, 0.2, -0.81], aurora: false,
  },
  'ZERO-G RINGS': {
    top: 0x02020e, mid: 0x14106a, horizon: 0x2a6a9a, bg: 0x08083a, fog: 0x14145a, fogMul: 1.0,
    hemiSky: 0xa0a8ff, hemiGround: 0x1a1a4a, hemiInt: 0.9, sun: 0xb8a0ff, sunInt: 1.5,
    sunDir: [-0.2, 0.35, -0.91], aurora: true,
  },
};

const GRAPHICS_MODES = ['classic', 'enhanced', 'super', 'extreme'];

function loadGraphicsMode() {
  try {
    localStorage.removeItem(GRAPHICS_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
  return 'enhanced';
}

class AlpineSurfGame {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.gameState = 'mode_select'; // 'mode_select' | 'menu' | 'mp_lobby' | 'playing' | 'paused' | 'crashed' | 'mp_finish'
    this.selectedRider = 'snowboard';
    this.selectedMap = 'gauntlet';
    this.graphicsMode = loadGraphicsMode();
    this.currentEnvMap = null;
    this._activeMoodKey = null;
    this._skyTime = 0;
    this._godRayBaseIntensity = 0.28;
    this._volumetricIntensity = 0.85;

    // Pre-allocated scratch objects for zero-GC dynamic stage lighting lerps & hot loops
    this._targetTop = new THREE.Color();
    this._targetMid = new THREE.Color();
    this._targetHorizon = new THREE.Color();
    this._targetBg = new THREE.Color();
    this._targetFog = new THREE.Color();
    this._targetHemiSky = new THREE.Color();
    this._targetHemiGround = new THREE.Color();
    this._targetSun = new THREE.Color();
    this._targetSunDir = new THREE.Vector3(0.46, 0.36, -0.81).normalize();
    this._curSunDir = new THREE.Vector3(0.46, 0.36, -0.81).normalize();
    this._camDesiredPos = new THREE.Vector3();
    this._camDesiredLook = new THREE.Vector3();
    this._subInput = {
      left: false,
      right: false,
      forward: false,
      back: false,
      turnLeft: false,
      turnRight: false,
      jump: false,
      jumpPressed: false,
      grab: false,
      tuck: false,
      mouseDeltaX: 0,
      mouseDrag: false,
      pointerLocked: false,
      touchActive: false,
      touchX: 0,
      touchY: 0,
      isMobile: false,
    };

    // Automatic desktop Enhanced FPS Governor (steps down smoothly if GPU struggles)
    this._fpsWindow = new Float32Array(45);
    this._fpsWindowIdx = 0;
    this._fpsWindowCount = 0;
    this._fpsWindowSum = 0;
    this._govStep = 0; // 0 = full, 1 = no GTAO, 2 = no GTAO/god-rays + tighter shadow/far
    this._govLowTime = 0;
    this._govToastShown = false;

    // Mobile / Touch controller (auto-detects phone/tablet + activates on first touch)
    this.touch = new TouchController(this.canvas, (isMobile) => {
      this._applyMobilePerformanceTuning();
      this._syncModeButton(isMobile);
      if (this.hud) this.hud.syncMobileCopy(isMobile);
    });

    this._initRendererAndScene();
    this._initLightingAndSky();
    this.volumetrics = new VolumetricAtmosphere(this.scene);
    this.volumetrics.setGraphicsMode(this.graphicsMode);
    this._initPostProcessing();
    // Lazy "Super" Linear HDR/PBR pipeline (zero GPU allocations until 'super' mode is activated)
    this.superPipeline = new SuperPipeline(this.renderer, this.scene, this.camera, this.sunLight);
    // Lazy "Extreme" photorealistic voxel shader + PBR resource pack (zero GPU allocations until 'extreme' is activated)
    this.extremePipeline = new ExtremePipeline(this.renderer, this.scene, this.camera, this.sunLight, this.skyDome);

    // Core subsystems
    this.terrain = new AlpineTerrain(this.scene);
    this.course = new SurfCourse(this.scene, this.terrain);
    this.physics = new SurfPhysics(this.terrain, this.course);
    this.rider = new RiderMesh(this.scene);
    this.particles = new ParticleSystem(this.scene);
    this.sound = new SoundEngine();
    this.hud = new HUD();
    this.remoteRiders = new RemoteRiders(this.scene);
    this.itemSystem = new RaceItemSystem(this.scene, this.terrain, this.course);
    this.botController = new BotController(this.terrain, this.course);
    this.avalanche = new Avalanche(this.scene, this.terrain, this.course);
    this.avalancheIntroTimer = 0;
    this.avalancheIntroDuration = 0;
    this.avalancheIntroIsMp = false;
    this.avalancheProximity = 0;
    this._avSunDir = new THREE.Vector3(0.45, 0.72, 0.52).normalize();

    // Multiplayer Race state
    this.raceActive = false;
    this.raceStartAtMs = 0;
    this.raceFinished = false;
    this.raceFinishTimeMs = null;
    this.raceFinishZ = null;
    this.raceRespawning = false;
    this._raceRespawnTimer = null;
    this._goBannerUntilMs = 0;
    this._lastFinishRenderMs = 0;
    this._remoteStates = new Map();
    this._seenRaceHitIds = new Set();
    this._mpPlayers = [];
    this._mpHostStages = 3;
    this._mpBotCount = 0;
    this._debugLaunchActive = false;
    this._secretModeActive = false;
    this._secretFinished = false;
    this._crashTimer = null;
    this._mpMeta = { roomCode: null, isHost: false, totalStages: 3, botCount: 0, finishThemeIdx: null, skiOnly: false, disableRings: false, disableItems: false, seed: null, racing: false };
    this._raceDisableItems = false;
    this._mpName = this._loadMpName();
    this._mpColor = this._loadMpColor();
    this._initMultiplayer();

    // Input state
    this.keys = new Set();
    this.mouseButtons = new Set();
    this.mouseDeltaX = 0;
    this.jumpQueued = false;
    this.pointerLocked = false;

    // Camera state + enhanced polish impulses
    this.camPos = new THREE.Vector3(0, 12, 16);
    this.camLookAt = new THREE.Vector3(0, 0, -25);
    this.camRoll = 0;
    this.menuOrbitAngle = 0;
    this.camImpactDip = 0;
    this.camImpactVel = 0;
    this.camShakeTime = 0;
    this.camShakeDuration = 0.001;
    this.camShakeMag = 0;
    this.camShakePhase = 0;

    // Physics event hooks -> VFX, Audio, & HUD toasts
    this._bindPhysicsEvents();
    this._bindInputs();
    this._bindUI();

    // Initial world population so menu background shows live 3D start trail!
    if (this.terrain?.setGraphicsMode) this.terrain.setGraphicsMode(this.graphicsMode);
    if (this.course?.setGraphicsMode) this.course.setGraphicsMode(this.graphicsMode);
    if (this.particles?.setGraphicsMode) this.particles.setGraphicsMode(this.graphicsMode);
    if (this.avalanche?.setGraphicsMode) this.avalanche.setGraphicsMode(this.graphicsMode);
    if (this.hud?.setGraphicsMode) this.hud.setGraphicsMode(this.graphicsMode);
    this._applyMapTheme(MAPS[this.selectedMap]);
    this.hud.setSelectedMap(this.selectedMap);
    this.course.reset();
    this.terrain.update(0);
    this.course.update(0, 0);
    this.physics.reset(this.selectedRider);
    this.superPipeline?.resetTemporalHistory();
    this.extremePipeline?.resetTemporalHistory();
    this.rider.setRiderType(this.selectedRider);
    this.rider.clearRingTrick();
    this.rider.update(this.physics, 0.016);
    if (this.avalanche) {
      this.avalanche.reset(this.physics.pos.z, 46);
      this.avalanche.update(0.016, this.physics.pos, 0, { isIntro: false });
    }
    if ((this.graphicsMode === 'super' && this.superPipeline) || (this.graphicsMode === 'extreme' && this.extremePipeline)) {
      const { key, mood } = this._getCurrentMoodPalette();
      const mapCfg = MAPS[this.selectedMap] || MAPS.gauntlet;
      const palette = mood
        ? { top: mood.top, mid: mood.mid, horizon: mood.horizon, sun: mood.sun, sunDir: this._curSunDir }
        : { top: mapCfg.sky.top, mid: mapCfg.sky.mid, horizon: mapCfg.sky.horizon, sun: mapCfg.lights.sun, sunDir: this._curSunDir };
      const targetPipe = this.graphicsMode === 'extreme' ? this.extremePipeline : this.superPipeline;
      targetPipe.activate({
        isMobile: this.touch.isMobile,
        palette,
        moodKey: key || this.selectedMap,
      });
    }
    this.hud.showScreen('mode_select');

    // Auto-open Race Room lobby if launched from ?room=CODE invite link
    this._checkInviteQueryParam();

    // Fixed-timestep loop
    this.lastTime = performance.now();
    this.accumulator = 0;
    this.fixedDt = 1 / 120;
    requestAnimationFrame((t) => this._loop(t));
  }

  _initRendererAndScene() {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    const rendererMaxDpr = this.touch.isMobile ? 1.25 : 1.5;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, rendererMaxDpr));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.shadowMap.autoUpdate = true;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x88c3ea);
    this.scene.fog = new THREE.FogExp2(0x9ed0f0, 0.0024);

    this.camera = new THREE.PerspectiveCamera(
      66,
      window.innerWidth / window.innerHeight,
      0.2,
      760
    );

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const rMaxDpr = this.touch.isMobile ? 1.25 : 1.5;
      const cMaxDpr = this.touch.isMobile ? 1.25 : (this.graphicsMode === 'enhanced' ? 1.25 : 1.5);
      const rDpr = Math.min(window.devicePixelRatio || 1, rMaxDpr);
      const cDpr = Math.min(window.devicePixelRatio || 1, cMaxDpr);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setPixelRatio(rDpr);
      this.renderer.setSize(w, h);
      if (this.composer) {
        this.composer.setPixelRatio(cDpr);
        this.composer.setSize(w, h);
      }
      if (this.gtaoPass) {
        this.gtaoPass.setSize(Math.max(1, Math.round(w * 0.45)), Math.max(1, Math.round(h * 0.45)));
      }
      if (this.bloomPass) {
        this.bloomPass.setSize(w, h);
      }
      if (this.superPipeline && this.superPipeline.active) {
        this.superPipeline.resize(w, h, this.touch.isMobile);
      }
      if (this.extremePipeline && this.extremePipeline.active) {
        this.extremePipeline.resize(w, h, this.touch.isMobile);
      }
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', () => setTimeout(handleResize, 120));
  }

  _initPostProcessing() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const maxDpr = this.touch.isMobile ? 1.25 : (this.graphicsMode === 'enhanced' ? 1.25 : 1.5);
    this.composer = new EffectComposer(this.renderer);
    this.composer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    this.composer.setSize(w, h);

    const renderPass = new RenderPass(this.scene, this.camera);
    this.composer.addPass(renderPass);

    // Subtle crisp low-cost screen-space GTAO (desktop Enhanced only; safely skipped if unsupported)
    this.gtaoPass = null;
    try {
      const gtaoW = Math.max(1, Math.round(w * 0.45));
      const gtaoH = Math.max(1, Math.round(h * 0.45));
      const gtaoPass = new GTAOPass(
        this.scene,
        this.camera,
        gtaoW,
        gtaoH,
        undefined,
        {
          radius: 4.5,
          scale: 0.45,
          samples: 4,
        },
        {
          radius: 4,
          rings: 1,
          samples: 8,
        }
      );
      gtaoPass.output = GTAOPass.OUTPUT.Default;
      gtaoPass.blendIntensity = 0.48;
      gtaoPass.enabled = !this.touch.isMobile && this.graphicsMode === 'enhanced';
      this.composer.addPass(gtaoPass);
      // Force 0.45× after addPass because EffectComposer.addPass resets pass size to full buffer
      gtaoPass.setSize(gtaoW, gtaoH);
      this.gtaoPass = gtaoPass;
    } catch (err) {
      console.warn('GTAOPass unavailable, continuing without screen-space AO:', err);
      this.gtaoPass = null;
    }

    // Subtle selective bloom so rings, neon edges, rails, lava & sparks glow without washing out snow
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 0.22, 0.36, 0.88);
    this.composer.addPass(this.bloomPass);

    // Radial crepuscular god-rays right before final tone-mapping output
    this.godRaysPass = createGodRaysPass();
    this.godRaysPass.enabled = !this.touch.isMobile && this.graphicsMode === 'enhanced';
    this.composer.addPass(this.godRaysPass);

    this.outputPass = new OutputPass();
    this.composer.addPass(this.outputPass);
  }

  _resetFpsGovernor() {
    this._fpsWindow.fill(0);
    this._fpsWindowIdx = 0;
    this._fpsWindowCount = 0;
    this._fpsWindowSum = 0;
    this._govStep = 0;
    this._govLowTime = 0;
    this._govToastShown = false;

    if (this.camera && this.camera.far !== 760) {
      this.camera.far = 760;
      this.camera.updateProjectionMatrix();
    }
    if (this.sunLight && this.sunLight.shadow) {
      const targetShadow = this.touch.isMobile ? 512 : 1024;
      if (this.sunLight.shadow.mapSize.width !== targetShadow) {
        this.sunLight.shadow.mapSize.set(targetShadow, targetShadow);
        if (this.sunLight.shadow.map) {
          this.sunLight.shadow.map.dispose();
          this.sunLight.shadow.map = null;
        }
      }
    }
  }

  _tickFpsGovernor(frameDt) {
    if (this.touch.isMobile || this.graphicsMode !== 'enhanced' || this.gameState !== 'playing') {
      return;
    }
    if (this._govStep >= 2) return;
    if (frameDt <= 0.0001 || frameDt > 0.25) return;

    // Rolling average over 45 frames
    const old = this._fpsWindow[this._fpsWindowIdx];
    this._fpsWindow[this._fpsWindowIdx] = frameDt;
    this._fpsWindowSum += frameDt - old;
    this._fpsWindowIdx = (this._fpsWindowIdx + 1) % this._fpsWindow.length;
    if (this._fpsWindowCount < this._fpsWindow.length) {
      this._fpsWindowCount++;
      return;
    }

    const avgDt = this._fpsWindowSum / this._fpsWindowCount;
    const avgFps = 1 / avgDt;

    if (this._govStep === 0) {
      if (avgFps < 44) {
        this._govLowTime += frameDt;
        if (this._govLowTime >= 2.0) {
          this._govStep = 1;
          this._govLowTime = 0;
          if (this.gtaoPass) this.gtaoPass.enabled = false;
          if (!this._govToastShown && this.hud) {
            this._govToastShown = true;
            this.hud.pushToast('AUTO-TUNED GFX FOR SMOOTH FPS', 'cyan');
          }
        }
      } else {
        this._govLowTime = Math.max(0, this._govLowTime - frameDt * 0.5);
      }
    } else if (this._govStep === 1) {
      if (avgFps < 38) {
        this._govLowTime += frameDt;
        if (this._govLowTime >= 2.5) {
          this._govStep = 2;
          this._govLowTime = 0;
          if (this.godRaysPass) this.godRaysPass.enabled = false;
          if (this.sunLight && this.sunLight.shadow && this.sunLight.shadow.mapSize.width > 512) {
            this.sunLight.shadow.mapSize.set(512, 512);
            if (this.sunLight.shadow.map) {
              this.sunLight.shadow.map.dispose();
              this.sunLight.shadow.map = null;
            }
          }
          if (this.camera && this.camera.far > 620) {
            this.camera.far = 620;
            this.camera.updateProjectionMatrix();
          }
          if (!this._govToastShown && this.hud) {
            this._govToastShown = true;
            this.hud.pushToast('AUTO-TUNED GFX FOR SMOOTH FPS', 'cyan');
          }
        }
      } else {
        this._govLowTime = Math.max(0, this._govLowTime - frameDt * 0.5);
      }
    }
  }

  _initLightingAndSky() {
    // Crisp alpine sky dome gradient with enhanced sun disc, corona halo & drifting wispy clouds
    const skyGeo = new THREE.SphereGeometry(560, 32, 20);
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE.Color(0x164c8c) },
        midColor: { value: new THREE.Color(0x7ac1eb) },
        horizonColor: { value: new THREE.Color(0xffe1c2) },
        uSunDir: { value: this._curSunDir.clone() },
        uSunColor: { value: new THREE.Color(0xfff1dc) },
        uEnhanced: { value: this.graphicsMode !== 'classic' ? 1.0 : 0.0 },
        uHdrBoost: { value: this.graphicsMode === 'super' ? 1.0 : 0.0 },
        uTime: { value: 0.0 },
      },
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = position;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 midColor;
        uniform vec3 horizonColor;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        uniform float uEnhanced;
        uniform float uHdrBoost;
        uniform float uTime;
        varying vec3 vWorldPos;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        float noise2(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash21(i);
          float b = hash21(i + vec2(1.0, 0.0));
          float c = hash21(i + vec2(0.0, 1.0));
          float d = hash21(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }

        float fbmClouds(vec2 p) {
          float v = 0.0;
          float amp = 0.52;
          mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
          for (int i = 0; i < 4; i++) {
            v += amp * noise2(p);
            p = rot * p * 2.06 + vec2(17.1, 31.7);
            amp *= 0.48;
          }
          return v;
        }

        void main() {
          vec3 dir = normalize(vWorldPos);
          float h = dir.y;
          vec3 classicCol = mix(horizonColor, midColor, smoothstep(-0.08, 0.28, h));
          classicCol = mix(classicCol, topColor, smoothstep(0.24, 0.85, h));

          if (uEnhanced < 0.01) {
            gl_FragColor = vec4(classicCol, 1.0);
            return;
          }

          vec3 col = classicCol;

          // Richer alpine horizon Mie scatter band
          float sunDot = max(dot(dir, normalize(uSunDir)), 0.0001);
          float horizonBand = exp(-abs(h - 0.02) * 7.5);
          col = mix(col, mix(horizonColor, uSunColor, 0.35), horizonBand * 0.26);
          col += uSunColor * horizonBand * pow(sunDot, 3.0) * 0.28;

          // Subtle wispy high-altitude cloud strata drifting gently overhead
          if (h > 0.02) {
            vec2 cloudUv = dir.xz / (h + 0.16) * 1.15;
            cloudUv += vec2(uTime * 0.011, -uTime * 0.006);
            float n = fbmClouds(cloudUv);
            float wispy = smoothstep(0.49, 0.82, n);
            float altMask = smoothstep(0.02, 0.19, h) * smoothstep(0.95, 0.32, h);
            float sunRim = pow(sunDot, 6.0) * 0.45;
            vec3 cloudCol = mix(mix(midColor, vec3(0.96, 0.98, 1.0), 0.72), uSunColor, 0.28 + sunRim);
            col = mix(col, cloudCol, wispy * altMask * 0.36);
          }

          // Crisp glowing sun disc + warm atmospheric corona halo
          // In Super HDR mode, deepen linear sky saturation/richness (matching sRGB-transferred sky vibrancy)
          // and push sun disc & corona into linear HDR (>1.0) for physical bloom & AgX roll-off
          if (uHdrBoost > 0.5) {
            col = pow(max(col, vec3(0.0)), vec3(1.26));
            float skyLuma = dot(col, vec3(0.2126, 0.7152, 0.0722));
            col = mix(vec3(skyLuma), col, 1.24);
          }
          float corona = pow(sunDot, 9.0) * 0.28 + pow(sunDot, 52.0) * (0.48 + uHdrBoost * 0.85);
          float disc = smoothstep(0.9968, 0.9987, sunDot);
          col += uSunColor * corona * smoothstep(-0.08, 0.08, h);
          col += (uSunColor * (1.35 + uHdrBoost * 2.2) + vec3(0.28 + uHdrBoost * 0.45)) * disc * smoothstep(-0.03, 0.05, h);

          gl_FragColor = vec4(mix(classicCol, col, uEnhanced), 1.0);
        }
      `,
    });
    this.skyMat = skyMat;
    this.skyDome = new THREE.Mesh(skyGeo, skyMat);
    this.scene.add(this.skyDome);

    // Animated Aurora Borealis sky curtains (visible on Aurora Summit!)
    this._initAurora();

    // Hemisphere ambient alpine bounce light
    this.hemiLight = new THREE.HemisphereLight(0xdbf0ff, 0x5c7ca3, 0.95);
    this.scene.add(this.hemiLight);

    // Warm golden-hour directional sun following the player for crisp shadows
    this.sunLight = new THREE.DirectionalLight(0xfff1dc, 1.85);
    this.sunLight.castShadow = true;
    const shadowSize = this.touch.isMobile ? 512 : 1024;
    this.sunLight.shadow.mapSize.width = shadowSize;
    this.sunLight.shadow.mapSize.height = shadowSize;
    this.sunLight.shadow.camera.near = 15;
    this.sunLight.shadow.camera.far = 185;
    const d = 58;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0005;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);
  }

  _initAurora() {
    const geo = new THREE.PlaneGeometry(520, 90, 32, 4);
    this.auroraMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
      },
      vertexShader: `
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 p = position;
          p.z += sin(p.x * 0.02 + uTime * 0.9) * 26.0;
          p.y += cos(p.x * 0.015 + uTime * 0.6) * 10.0;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          float vertFade = sin(vUv.y * 3.14159);
          float horizFade = smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x);
          float bands = 0.55 + 0.45 * sin(vUv.x * 26.0 + uTime * 1.4 + sin(vUv.y * 5.0));
          vec3 col = mix(vec3(0.12, 0.95, 0.65), vec3(0.22, 0.58, 1.0), vUv.y);
          float alpha = vertFade * horizFade * bands * 0.42;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    this.auroraMesh = new THREE.Mesh(geo, this.auroraMat);
    this.auroraMesh.visible = false;
    this.scene.add(this.auroraMesh);
  }

  _updateSkyEnvMap(palette) {
    const prev = this.currentEnvMap;
    if (this.graphicsMode === 'super' || this.graphicsMode === 'extreme') {
      if (prev && typeof prev.dispose === 'function') prev.dispose();
      this.currentEnvMap = null;
      const activePipe = this.graphicsMode === 'extreme' ? this.extremePipeline : this.superPipeline;
      if (activePipe && activePipe.active) {
        activePipe.updateHDRI(this._activeMoodKey || this.selectedMap, {
          top: palette.top,
          mid: palette.mid,
          horizon: palette.horizon,
          sun: palette.sun,
          sunDir: this._curSunDir,
        });
      }
      return;
    }

    if (this.graphicsMode !== 'enhanced') {
      this.scene.environment = null;
      this.currentEnvMap = null;
      if (prev && typeof prev.dispose === 'function') prev.dispose();
      return;
    }

    const nextEnv = createSkyEnvMap(this.renderer, {
      top: palette.top,
      mid: palette.mid,
      horizon: palette.horizon,
      sun: palette.sun,
    });
    this.scene.environment = nextEnv;
    this.currentEnvMap = nextEnv;
    if (prev && prev !== nextEnv && typeof prev.dispose === 'function') {
      prev.dispose();
    }
  }

  _applyLightingAndEnv(mapCfg) {
    const s = mapCfg.sky;
    const l = mapCfg.lights;
    this._activeMoodKey = null;

    const isSuper = this.graphicsMode === 'super' || this.graphicsMode === 'extreme';
    this.scene.background.setHex(s.bg);
    this.scene.fog.color.setHex(s.fog);
    this.scene.fog.density = isSuper ? s.fogDensity * 0.08 : s.fogDensity;

    if (this.skyMat) {
      this.skyMat.uniforms.topColor.value.setHex(s.top);
      this.skyMat.uniforms.midColor.value.setHex(s.mid);
      this.skyMat.uniforms.horizonColor.value.setHex(s.horizon);
      this.skyMat.uniforms.uSunColor.value.setHex(l.sun);
      this._curSunDir.set(0.46, 0.36, -0.81).normalize();
      this.skyMat.uniforms.uSunDir.value.copy(this._curSunDir);
    }

    if (this.hemiLight) {
      this.hemiLight.color.setHex(l.hemiSky);
      this.hemiLight.groundColor.setHex(l.hemiGround);
      this.hemiLight.intensity = isSuper ? l.hemiInt * 0.48 : l.hemiInt;
    }
    if (this.sunLight) {
      this.sunLight.color.setHex(l.sun);
      this.sunLight.intensity = isSuper ? l.sunInt * 1.28 : l.sunInt;
    }

    if (this.auroraMesh) {
      this.auroraMesh.visible = Boolean(mapCfg.aurora);
    }

    this._updateSkyEnvMap({ top: s.top, mid: s.mid, horizon: s.horizon, sun: l.sun });

    const { volInt, rayInt } = this._getVolumetricMoodIntensity(this._activeMoodKey);
    this._volumetricIntensity = volInt;
    this._godRayBaseIntensity = rayInt;
    if (this.volumetrics) {
      this.volumetrics.setMood({
        sunDir: this._curSunDir,
        sunColor: this.sunLight.color,
        fogColor: this.scene.fog.color,
        intensity: this._volumetricIntensity,
      });
    }
  }

  _getVolumetricMoodIntensity(moodName) {
    if (
      moodName === 'TIMBERLINE GLADES' ||
      moodName === 'CLOUD CHASM' ||
      moodName === 'SKY BRIDGE' ||
      moodName === 'BOULDER RUN' ||
      moodName === 'GOLDEN SPIRAL' ||
      moodName === 'BIRCH RUN' ||
      moodName === 'HALFPIPE CANYON' ||
      moodName === 'TIMBER LABYRINTH' ||
      moodName === 'CITYSCAPE PARK' ||
      moodName === 'SKATING PROMENADE'
    ) {
      return { volInt: 1.08, rayInt: 0.34 };
    }
    if (
      moodName === 'NIGHT SLALOM' ||
      moodName === 'AURORA ABYSS' ||
      moodName === 'LAVA RIFT' ||
      moodName === 'STORM ABYSS' ||
      moodName === 'ZERO-G RINGS' ||
      moodName === 'NEON VOID'
    ) {
      return { volInt: 0.44, rayInt: 0.14 };
    }
    return { volInt: 0.8, rayInt: 0.25 };
  }

  _getCurrentMoodPalette() {
    const mapCfg = MAPS[this.selectedMap] || MAPS.gauntlet;
    if (this.graphicsMode === 'classic' || mapCfg.mode !== 'staged') {
      return { key: null, mood: null, fogMul: 1.0 };
    }
    const chunk = this.course ? this.course.getChunkAtZ(this.physics.pos.z) : null;
    let moodName = 'TIMBERLINE GLADES';
    if (chunk) {
      moodName = chunk.kind === 'surf' ? chunk.surfTheme : chunk.downhillTheme;
    } else if (this.course?.chunkLock) {
      const lock = this.course.chunkLock;
      const list = lock.kind === 'surf' ? GAUNTLET_CHUNKS.surf : GAUNTLET_CHUNKS.downhill;
      moodName = list[lock.themeIdx % list.length]?.name || moodName;
    }
    const mood = STAGE_MOODS[moodName] || STAGE_MOODS['TIMBERLINE GLADES'];
    return { key: moodName, mood, fogMul: mood.fogMul || 1.0 };
  }

  _updateStageLighting(dt, snap = false) {
    const { key, mood, fogMul } = this._getCurrentMoodPalette();
    if (!mood) return fogMul;

    const alpha = snap ? 1.0 : 1 - Math.exp(-1.15 * dt);

    this._targetTop.setHex(mood.top);
    this._targetMid.setHex(mood.mid);
    this._targetHorizon.setHex(mood.horizon);
    this._targetBg.setHex(mood.bg);
    this._targetFog.setHex(mood.fog);
    this._targetHemiSky.setHex(mood.hemiSky);
    this._targetHemiGround.setHex(mood.hemiGround);
    this._targetSun.setHex(mood.sun);
    this._targetSunDir.set(mood.sunDir[0], mood.sunDir[1], mood.sunDir[2]).normalize();

    this.scene.background.lerp(this._targetBg, alpha);
    this.scene.fog.color.lerp(this._targetFog, alpha);

    if (this.skyMat) {
      this.skyMat.uniforms.topColor.value.lerp(this._targetTop, alpha);
      this.skyMat.uniforms.midColor.value.lerp(this._targetMid, alpha);
      this.skyMat.uniforms.horizonColor.value.lerp(this._targetHorizon, alpha);
      this.skyMat.uniforms.uSunColor.value.lerp(this._targetSun, alpha);
      this._curSunDir.lerp(this._targetSunDir, alpha).normalize();
      this.skyMat.uniforms.uSunDir.value.copy(this._curSunDir);
    }

    const isSuper = this.graphicsMode === 'super' || this.graphicsMode === 'extreme';
    if (this.hemiLight) {
      this.hemiLight.color.lerp(this._targetHemiSky, alpha);
      this.hemiLight.groundColor.lerp(this._targetHemiGround, alpha);
      const targetHemiInt = isSuper ? mood.hemiInt * 0.48 : mood.hemiInt;
      this.hemiLight.intensity += (targetHemiInt - this.hemiLight.intensity) * alpha;
    }

    if (this.sunLight) {
      this.sunLight.color.lerp(this._targetSun, alpha);
      const targetSunInt = isSuper ? mood.sunInt * 1.28 : mood.sunInt;
      this.sunLight.intensity += (targetSunInt - this.sunLight.intensity) * alpha;
    }

    if (this.auroraMesh) {
      this.auroraMesh.visible = Boolean(mood.aurora);
    }

    if (key !== this._activeMoodKey) {
      this._activeMoodKey = key;
      this._updateSkyEnvMap({
        top: mood.top,
        mid: mood.mid,
        horizon: mood.horizon,
        sun: mood.sun,
      });
    }

    const { volInt, rayInt } = this._getVolumetricMoodIntensity(key);
    this._volumetricIntensity += (volInt - this._volumetricIntensity) * alpha;
    this._godRayBaseIntensity += (rayInt - this._godRayBaseIntensity) * alpha;
    if (this.volumetrics) {
      this.volumetrics.setMood({
        sunDir: this._curSunDir,
        sunColor: this.sunLight.color,
        fogColor: this.scene.fog.color,
        intensity: this._volumetricIntensity,
      });
    }

    return fogMul;
  }

  _applyMapTheme(mapCfg) {
    this._applyLightingAndEnv(mapCfg);
    this.terrain.setMap(mapCfg);
    this.course.setMap(mapCfg);
    this.particles.setMapTheme(mapCfg);
    if (this.graphicsMode !== 'classic' && mapCfg.mode === 'staged') {
      this._updateStageLighting(1, true);
    }
  }

  _cycleGraphicsMode() {
    const curIdx = GRAPHICS_MODES.indexOf(this.graphicsMode);
    const next = GRAPHICS_MODES[(curIdx + 1) % GRAPHICS_MODES.length];
    this.setGraphicsMode(next, true);
    return next;
  }

  setGraphicsMode(mode, persist = true) {
    const normalized =
      mode === 'classic'
        ? 'classic'
        : mode === 'super'
        ? 'super'
        : mode === 'extreme'
        ? 'extreme'
        : 'enhanced';
    const isSuper = normalized === 'super';
    const isExtreme = normalized === 'extreme';
    const isHdrTier = isSuper || isExtreme;
    const isHigh = normalized !== 'classic';
    const isEnhanced = normalized === 'enhanced';

    // Deactivate active HDR pipelines BEFORE switching tiers so exact pre-tier originals & temporal buffers reset cleanly!
    if (!isSuper && this.superPipeline && this.superPipeline.active) {
      this.superPipeline.deactivate();
    }
    if (!isExtreme && this.extremePipeline && this.extremePipeline.active) {
      this.extremePipeline.deactivate();
    }

    this.graphicsMode = normalized;

    if (persist) {
      try {
        localStorage.setItem(GRAPHICS_STORAGE_KEY, normalized);
      } catch {
        // ignore storage errors
      }
    }

    if (this.skyMat) {
      this.skyMat.uniforms.uEnhanced.value = isHigh ? 1.0 : 0.0;
      if (this.skyMat.uniforms.uHdrBoost) {
        this.skyMat.uniforms.uHdrBoost.value = isSuper ? 1.0 : 0.0;
      }
    }
    if (this.terrain && typeof this.terrain.setGraphicsMode === 'function') {
      this.terrain.setGraphicsMode(normalized);
    }
    if (this.course && typeof this.course.setGraphicsMode === 'function') {
      this.course.setGraphicsMode(normalized);
    }
    if (this.particles && typeof this.particles.setGraphicsMode === 'function') {
      this.particles.setGraphicsMode(normalized);
    }
    if (this.hud && typeof this.hud.setGraphicsMode === 'function') {
      this.hud.setGraphicsMode(normalized);
    }
    if (this.volumetrics && typeof this.volumetrics.setGraphicsMode === 'function') {
      this.volumetrics.setGraphicsMode(normalized);
    }
    if (this.avalanche && typeof this.avalanche.setGraphicsMode === 'function') {
      this.avalanche.setGraphicsMode(normalized);
    }

    const useEnhancedComposer = !this.touch.isMobile && isEnhanced;
    if (isEnhanced) {
      this._resetFpsGovernor();
    }
    if (!isHdrTier) {
      const cMaxDpr = this.touch.isMobile ? 1.25 : (isEnhanced ? 1.25 : 1.5);
      const cDpr = Math.min(window.devicePixelRatio || 1, cMaxDpr);
      if (this.composer) {
        this.composer.setPixelRatio(cDpr);
        this.composer.setSize(window.innerWidth, window.innerHeight);
      }
      if (this.gtaoPass) {
        this.gtaoPass.setSize(
          Math.max(1, Math.round(window.innerWidth * 0.45)),
          Math.max(1, Math.round(window.innerHeight * 0.45))
        );
        this.gtaoPass.enabled = useEnhancedComposer;
      }
      if (this.godRaysPass) {
        this.godRaysPass.enabled = useEnhancedComposer;
      }
    }

    if (!isHigh) {
      this.camImpactDip = 0;
      this.camImpactVel = 0;
      this.camShakeTime = 0;
      this.camShakeMag = 0;
    }

    const mapCfg = MAPS[this.selectedMap] || MAPS.gauntlet;
    this._applyLightingAndEnv(mapCfg);
    if (isHigh && mapCfg.mode === 'staged') {
      this._updateStageLighting(1, true);
    }

    if ((isSuper && this.superPipeline) || (isExtreme && this.extremePipeline)) {
      const { key, mood } = this._getCurrentMoodPalette();
      const palette = mood
        ? { top: mood.top, mid: mood.mid, horizon: mood.horizon, sun: mood.sun, sunDir: this._curSunDir }
        : { top: mapCfg.sky.top, mid: mapCfg.sky.mid, horizon: mapCfg.sky.horizon, sun: mapCfg.lights.sun, sunDir: this._curSunDir };
      const targetPipe = isExtreme ? this.extremePipeline : this.superPipeline;
      targetPipe.activate({
        isMobile: this.touch.isMobile,
        palette,
        moodKey: key || this.selectedMap,
      });
    }

    // Refresh live 3D menu preview immediately
    if (this.gameState === 'menu' && this.terrain && this.course && this.physics) {
      this.terrain.update(0);
      this.course.update(0, 0);
      this.rider.update(this.physics, 0.016);
      this.particles.update(this.physics, 0.016);
      if (isSuper && this.superPipeline) {
        this.superPipeline.syncSceneMaterials(true);
      } else if (isExtreme && this.extremePipeline) {
        this.extremePipeline.syncSceneMaterials(true);
      }
    }
  }

  _triggerCameraDip(strength) {
    if (this.graphicsMode === 'classic') return;
    this.camImpactVel = Math.max(this.camImpactVel, strength * 5.2);
  }

  _triggerCameraShake(magnitude, duration) {
    if (this.graphicsMode === 'classic') return;
    this.camShakeMag = Math.max(this.camShakeMag, magnitude);
    this.camShakeDuration = Math.max(duration, 0.01);
    this.camShakeTime = Math.max(this.camShakeTime, duration);
  }

  _bindPhysicsEvents() {
    this.physics.onEvent = (type, data) => {
      if (type === 'jump') {
        this.sound.playJump();
        this.particles.burst(this.physics.pos, 14, 0xffffff, 7);
      } else if (type === 'surf_catch') {
        this.sound.playSurfCatch(data.chain);
        this.touch.vibrate(12);
        this.particles.burst(this.physics.pos, 22, 0x38e8ff, 11);
        const label = data.chain > 1 ? `SURF CHAIN x${data.chain}!` : 'CLEAN SURF CATCH!';
        this.hud.pushToast(`${label} +${data.points}`, 'cyan');
      } else if (type === 'surf_launch') {
        this.particles.burst(this.physics.pos, 18, 0x62f2ff, 10);
      } else if (type === 'ring') {
        this.sound.playRingBoost();
        this.particles.burst(this.physics.pos, 32, 0xffcf40, 14);
        this._triggerCameraShake(0.13, 0.18);
        const trickName = this.rider.triggerRingTrick();
        this.hud.pushToast(`${trickName}! +${data.points}`, 'gold');
      } else if (type === 'rail_start') {
        this.sound.playRailLock(data.type);
        this.touch.vibrate(10);
        this._triggerCameraShake(0.11, 0.14);
        this.particles.burst(
          this.physics.pos,
          16,
          data.type === 'log' ? 0xd9a773 : 0xffbe3b,
          9
        );
      } else if (type === 'rail_end') {
        this.sound.playTrickPop();
        this.particles.burst(
          this.physics.pos,
          18,
          data.type === 'log' ? 0xd9a773 : 0xffbe3b,
          10
        );
        this.hud.pushToast(`${data.label}! +${data.points.toLocaleString()}`, 'gold');
      } else if (type === 'rail_pop_bonus') {
        if (data.tier === 'perfect') {
          this.sound.playRingBoost();
          this.particles.burst(this.physics.pos, 34, 0x4dffb8, 15);
          const trickName = this.rider.triggerRingTrick();
          this.hud.pushToast(`★ PERFECT POP · ${trickName}! +${data.points.toLocaleString()}`, 'mint');
        } else {
          this.sound.playTrickPop();
          this.particles.burst(this.physics.pos, 18, 0x38e8ff, 11);
          this.hud.pushToast(`GOOD POP! +${data.points.toLocaleString()}`, 'cyan');
        }
      } else if (type === 'trail_gate') {
        this.sound.playTrailGate(data.streak);
        this.particles.burst(this.physics.pos, 16, 0x4dffb8, 9);
        const label =
          data.streak >= 3 ? `TRAIL STREAK x${data.streak}!` : `ON TRAIL x${data.streak}`;
        this.hud.pushToast(`${label} +${data.points}`, 'mint');
      } else if (type === 'stage_transition') {
        this.sound.playTrickBanked(2.0);
        if (data.zone === 'surf') {
          const themeIcon =
            data.surfTheme === 'LAVA RIFT'
              ? '🔥'
              : data.surfTheme === 'NEON VOID'
              ? '⚡'
              : data.surfTheme === 'AURORA ABYSS'
              ? '🌌'
              : data.surfTheme === 'SKY BRIDGE'
              ? '🌉'
              : data.surfTheme === 'CRYSTAL CANYON'
              ? '💎'
              : data.surfTheme === 'STORM ABYSS'
              ? '⛈️'
              : data.surfTheme === 'GOLDEN SPIRAL'
              ? '🌀'
              : data.surfTheme === 'ZERO-G RINGS'
              ? '🪐'
              : '☁️';
          const burstCol =
            data.surfTheme === 'LAVA RIFT'
              ? 0xff5a1f
              : data.surfTheme === 'NEON VOID'
              ? 0xff4fd8
              : data.surfTheme === 'AURORA ABYSS'
              ? 0x4dffb8
              : 0x38e8ff;
          this.particles.burst(this.physics.pos, 36, burstCol, 15);
          this.hud.pushToast(
            `${themeIcon} STAGE ${data.stageNum} · ${data.surfTheme || 'PURE SURF'}! +${data.bonus}`,
            data.surfTheme === 'LAVA RIFT' ? 'coral' : data.surfTheme === 'AURORA ABYSS' ? 'mint' : 'cyan'
          );
        } else {
          const dTheme = data.downhillTheme || 'DOWNHILL';
          const dIcon =
            dTheme === 'TERRAIN PARK'
              ? '🏂'
              : dTheme === 'BOULDER RUN'
              ? '🪨'
              : dTheme === 'POWDER BOWL'
              ? '🏔️'
              : dTheme === 'CHUTE SLALOM'
              ? '❄️'
              : dTheme === 'HALFPIPE CANYON'
              ? '🛹'
              : dTheme === 'RAIL YARD'
              ? '🛠️'
              : dTheme === 'GLACIER MOGULS'
              ? '🧊'
              : dTheme === 'MEGA AIRLINE'
              ? '🚀'
              : dTheme === 'BIRCH RUN'
              ? '🍂'
              : dTheme === 'NIGHT SLALOM'
              ? '🌙'
              : dTheme === 'TIMBER LABYRINTH'
              ? '🌿'
              : dTheme === 'CITYSCAPE PARK'
              ? '🏙️'
              : dTheme === 'SKATING PROMENADE'
              ? '⛸️'
              : '🌲';
          this.particles.burst(this.physics.pos, 36, 0xffbe3b, 15);
          this.hud.pushToast(`${dIcon} STAGE ${data.stageNum} · ${dTheme}! +${data.bonus}`, 'gold');
        }
      } else if (type === 'zone_level_up') {
        this.sound.playTrickBanked(1.8);
        this.particles.burst(this.physics.pos, 26, 0xffbe3b, 13);
        this.hud.pushToast(`⚡ ZONE LV.${data.level} · PACE UP! +${data.bonus}`, 'gold');
      } else if (type === 'trick_pop') {
        this.sound.playTrickPop();
      } else if (type === 'trick_banked') {
        this.sound.playTrickBanked(data.multiplier);
        this.particles.burst(this.physics.pos, 24, 0x4dffb8, 10);
        this._triggerCameraDip(0.46);
        const topLabel = data.labels.slice(0, 2).join(' + ');
        this.hud.pushToast(`${topLabel || 'STYLISH LANDING'} +${data.points.toLocaleString()}`, 'mint');
      } else if (type === 'shield_break') {
        if (this.itemSystem) this.itemSystem.breakShield();
        this.physics.setShielded(false);
        this.sound.playCrash();
        this.particles.burst(this.physics.pos, 32, 0x38e8ff, 14);
        this.particles.burst(this.physics.pos, 16, 0xffffff, 10);
        this._triggerCameraShake(0.14, 0.2);
        this.hud.pushToast('ICE SHIELD SHATTERED!', 'cyan');
      } else if (type === 'scenic_bump') {
        this.particles.burst(this.physics.pos, 14, 0xffc2e0, 7);
        this.sound.playTrickPop();
      } else if (type === 'spinout') {
        this.sound.playJump();
        this.particles.burst(this.physics.pos, 22, 0xffffff, 10);
      } else if (type === 'land_soft') {
        this.particles.burst(this.physics.pos, 14, 0xeef8ff, 7);
        this._triggerCameraDip(0.28);
      } else if (type === 'crash') {
        this.sound.playCrash();
        this.particles.burst(this.physics.pos, 48, 0xffffff, 16);
        this.hud.pushToast(data.reason, 'coral');
        if (this.raceActive) {
          if (!this.raceFinished && !this.raceRespawning) {
            this.raceRespawning = true;
            this.hud.setRaceRespawning(true);
            clearTimeout(this._raceRespawnTimer);
            this._raceRespawnTimer = setTimeout(() => {
              this._raceRespawnTimer = null;
              if (!this.raceActive || this.raceFinished) return;
              const safePt = this.course.getRaceRespawnPoint(this.physics.pos.z);
              this.physics.respawnAt(safePt);
              this.superPipeline?.resetTemporalHistory();
              this.extremePipeline?.resetTemporalHistory();
              this.raceRespawning = false;
              this.hud.setRaceRespawning(false);
              this.particles.burst(this.physics.pos, 22, 0x38e8ff, 10);
            }, 1100);
          }
          return;
        }
        this._exitPointerLock();
        clearTimeout(this._crashTimer);
        this._crashTimer = setTimeout(() => {
          this._crashTimer = null;
          if (this.physics.crashed && (this.gameState === 'playing' || this.gameState === 'paused')) {
            this.gameState = 'crashed';
            this.touch.setPlaying(false);
            this.hud.setPauseContext({ isMultiplayer: false, isDebug: this._debugLaunchActive });
            this.hud.showCrashSummary(this.physics);
          }
        }, 680);
      }
    };
  }

  _bindInputs() {
    window.addEventListener('keydown', (e) => {
      const target = e.target;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }

      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        e.preventDefault();
      }
      if (e.code === 'Tab' && this.gameState === 'playing' && this.raceActive && !this.raceFinished) {
        e.preventDefault();
      }

      if (!this.keys.has(e.code)) {
        // Allow solo players to skip the avalanche look-back intro cleanly
        if (
          this.gameState === 'playing' &&
          this.avalancheIntroTimer > 0 &&
          !this.avalancheIntroIsMp &&
          (e.code === 'Space' || e.code === 'Enter' || e.code === 'Escape')
        ) {
          this._finishAvalancheIntro();
          this.keys.add(e.code);
          return;
        }
        if (e.code === 'Space' && this.gameState === 'playing') {
          this.jumpQueued = true;
        }
        if (
          (e.code === 'KeyC' || e.code === 'Enter' || e.code === 'Tab') &&
          this.gameState === 'playing' &&
          this.raceActive &&
          !this.raceFinished &&
          this._raceNowMs() >= this.raceStartAtMs
        ) {
          this._triggerRaceItem();
        }
        if (e.code === 'KeyR' && (this.gameState === 'playing' || this.gameState === 'crashed' || this.gameState === 'paused')) {
          if (this.raceActive) {
            if (!this.raceFinished && this._raceNowMs() >= this.raceStartAtMs) {
              const safePt = this.course.getRaceRespawnPoint(this.physics.pos.z);
              this.physics.respawnAt(safePt);
              this.superPipeline?.resetTemporalHistory();
              this.extremePipeline?.resetTemporalHistory();
              this.raceRespawning = false;
              clearTimeout(this._raceRespawnTimer);
              this.hud.setRaceRespawning(false);
              this.particles.burst(this.physics.pos, 18, 0x38e8ff, 9);
              if (this.gameState === 'paused') this.resumeGame();
            }
          } else {
            this.startRun(!this.touch.isMobile);
          }
        }
        if ((e.code === 'KeyP' || e.code === 'Escape') && this.gameState === 'playing') {
          // If pointer lock was just released by Escape, don't force pause immediately unless P pressed or already unlocked
          if (e.code === 'KeyP' || !this.pointerLocked) {
            this.pauseGame();
          }
        } else if ((e.code === 'KeyP' || e.code === 'Escape') && this.gameState === 'paused') {
          this.resumeGame();
        } else if (e.code === 'Escape' && (this.gameState === 'debug' || this.gameState === 'menu')) {
          this.openModeSelect();
        } else if (e.code === 'Escape' && this.gameState === 'mp_lobby') {
          if (this.mp?.inRoom) this._leaveMultiplayerRoom('mode_select');
          else this.openModeSelect();
        } else if (e.code === 'Escape' && this.gameState === 'crashed') {
          if (this._debugLaunchActive) this.openDebugLauncher();
          else this.returnToMenu();
        } else if (e.code === 'Escape' && this.gameState === 'mp_finish') {
          this._clearRaceState();
          if (this.mp) this.mp.racing = false;
          this.openMpLobby();
        }
        if (e.code === 'KeyH' && this.gameState === 'playing') {
          this.hud.toggleControlsHint();
        }
        if (
          e.code === 'KeyZ' &&
          !e.ctrlKey &&
          !e.metaKey &&
          !e.altKey &&
          document.activeElement?.tagName !== 'INPUT' &&
          document.activeElement?.tagName !== 'TEXTAREA'
        ) {
          const next = this._cycleGraphicsMode();
          this.hud.pushToast(
            next === 'extreme'
              ? '🔥 EXTREME PBR GFX'
              : next === 'super'
              ? '🌟 SUPER HDR GFX'
              : next === 'enhanced'
              ? '✨ ENHANCED GFX'
              : '🧱 CLASSIC GFX',
            next === 'extreme' ? 'cyan' : next === 'super' ? 'gold' : next === 'enhanced' ? 'cyan' : 'gold'
          );
        }
      }
      this.keys.add(e.code);
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });

    window.addEventListener('mousemove', (e) => {
      if (this.gameState === 'playing' && !this.touch.isMobile) {
        if (this.pointerLocked || this.mouseButtons.has(0)) {
          this.mouseDeltaX += e.movementX || 0;
        }
      }
    });

    this.canvas.addEventListener('mousedown', (e) => {
      if (this.touch.isMobile) return;
      this.mouseButtons.add(e.button);
      if (this.gameState === 'playing' && !this.pointerLocked && e.button === 0) {
        this._requestPointerLock();
      }
    });

    window.addEventListener('mouseup', (e) => {
      this.mouseButtons.delete(e.button);
    });

    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    document.addEventListener('pointerlockchange', () => {
      this.pointerLocked = document.pointerLockElement === this.canvas;
      this.hud.setPointerLocked(this.pointerLocked);
    });
  }

  _bindUI() {
    const selectRider = (id) => {
      this.selectedRider = id;
      this.hud.setSelectedRider(id);
      this.rider.setRiderType(id);
      this.physics.setProfile(id);
      if (this.mp?.inRoom) {
        this.mp.setLocalProfile({ name: this._mpName, rider: this.selectedRider, color: this._mpColor });
      }
    };

    const selectMap = (mapId) => {
      if (!MAPS[mapId]) return;
      this.selectedMap = mapId;
      this._applyMapTheme(MAPS[mapId]);
      this.hud.setSelectedMap(mapId);
      // Immediately regenerate the live 3D menu preview in the new biome!
      this.terrain.update(0);
      this.course.update(0, 0);
      this.physics.reset(this.selectedRider);
      this.rider.update(this.physics, 0.016);
      if (this.graphicsMode !== 'classic' && MAPS[this.selectedMap]?.mode === 'staged') {
        this._updateStageLighting(1, true);
      }
    };

    document.querySelectorAll('.map-card').forEach((btn) => {
      btn.addEventListener('click', () => selectMap(btn.dataset.map));
    });

    // Advanced Chunk Test Selector (auto-populated from GAUNTLET_CHUNKS so future chunks appear automatically!)
    this._bindAdvancedChunkSelector();
    this._bindDebugLauncher(selectRider);

    document.getElementById('btn-rider-snowboard').addEventListener('click', () => selectRider('snowboard'));
    document.getElementById('btn-rider-skier').addEventListener('click', () => selectRider('skier'));
    const btnMpBoard = document.getElementById('btn-mp-rider-snowboard');
    const btnMpSkier = document.getElementById('btn-mp-rider-skier');
    if (btnMpBoard) btnMpBoard.addEventListener('click', () => selectRider('snowboard'));
    if (btnMpSkier) btnMpSkier.addEventListener('click', () => selectRider('skier'));

    const btnChooseSolo = document.getElementById('btn-choose-solo');
    if (btnChooseSolo) {
      btnChooseSolo.addEventListener('click', () => {
        this.sound.init();
        this.openSoloMenu();
      });
    }

    const btnChooseMp = document.getElementById('btn-choose-mp');
    if (btnChooseMp) {
      btnChooseMp.addEventListener('click', () => {
        this.sound.init();
        this.openMpLobby();
      });
    }

    const btnSoloBack = document.getElementById('btn-solo-back');
    if (btnSoloBack) {
      btnSoloBack.addEventListener('click', () => {
        this.openModeSelect();
      });
    }

    const btnMpToSolo = document.getElementById('btn-mp-to-solo');
    if (btnMpToSolo) {
      btnMpToSolo.addEventListener('click', () => {
        if (this.mp?.inRoom) this._leaveMultiplayerRoom('menu');
        else this.openSoloMenu();
      });
    }

    const introBanner = document.getElementById('avalanche-intro-banner');
    if (introBanner) {
      introBanner.addEventListener('click', () => {
        if (this.avalancheIntroTimer > 0 && !this.avalancheIntroIsMp) {
          this._finishAvalancheIntro();
        }
      });
    }

    document.getElementById('btn-play').addEventListener('click', () => {
      this.sound.init();
      this.startRun(true);
    });

    const btnGfx = document.getElementById('btn-graphics-toggle');
    if (btnGfx) {
      btnGfx.addEventListener('click', () => {
        this._cycleGraphicsMode();
      });
    }

    document.getElementById('btn-sound-toggle').addEventListener('click', () => {
      this.sound.init();
      const next = !this.sound.enabled;
      this.sound.setEnabled(next);
      this.hud.setSoundButton(next);
    });

    const btnPauseGfx = document.getElementById('btn-pause-gfx');
    if (btnPauseGfx) {
      btnPauseGfx.addEventListener('click', () => {
        this._cycleGraphicsMode();
      });
    }
    const btnPauseSound = document.getElementById('btn-pause-sound');
    if (btnPauseSound) {
      btnPauseSound.addEventListener('click', () => {
        this.sound.init();
        const next = !this.sound.enabled;
        this.sound.setEnabled(next);
        this.hud.setSoundButton(next);
      });
    }

    document.getElementById('btn-resume').addEventListener('click', () => this.resumeGame());
    document.getElementById('btn-pause-restart').addEventListener('click', () => {
      if (this.raceActive) {
        if (!this.raceFinished && this._raceNowMs() >= this.raceStartAtMs) {
          this.physics.respawnAt(this.course.getRaceRespawnPoint(this.physics.pos.z));
          this.superPipeline?.resetTemporalHistory();
          this.extremePipeline?.resetTemporalHistory();
          this.raceRespawning = false;
          clearTimeout(this._raceRespawnTimer);
          this.hud.setRaceRespawning(false);
          this.particles.burst(this.physics.pos, 18, 0x38e8ff, 9);
        }
        this.resumeGame();
      } else {
        this.startRun(!this.touch.isMobile);
      }
    });
    document.getElementById('btn-pause-menu').addEventListener('click', () => {
      if (this.raceActive) {
        this._leaveMultiplayerRoom('mode_select');
      } else if (this._debugLaunchActive) {
        this.openDebugLauncher();
      } else {
        this.returnToMenu();
      }
    });

    document.getElementById('btn-retry').addEventListener('click', () => this.startRun(!this.touch.isMobile));
    document.getElementById('btn-crash-menu').addEventListener('click', () => {
      if (this._debugLaunchActive) {
        this.openDebugLauncher();
      } else {
        this.returnToMenu();
      }
    });

    const btnMode = document.getElementById('btn-mode-toggle');
    if (btnMode) {
      this._syncModeButton(this.touch.isMobile);
      btnMode.addEventListener('click', () => {
        this.touch.setMobileMode(!this.touch.isMobile);
      });
    }

    const btnMobPause = document.getElementById('btn-mobile-pause');
    if (btnMobPause) btnMobPause.addEventListener('click', () => this.pauseGame());
    const btnMobRestart = document.getElementById('btn-mobile-restart');
    if (btnMobRestart) {
      btnMobRestart.addEventListener('click', () => {
        if (this.raceActive) {
          if (!this.raceFinished && this._raceNowMs() >= this.raceStartAtMs) {
            this.physics.respawnAt(this.course.getRaceRespawnPoint(this.physics.pos.z));
            this.raceRespawning = false;
            clearTimeout(this._raceRespawnTimer);
            this.hud.setRaceRespawning(false);
          }
        } else {
          this.startRun(false);
        }
      });
    }

    const btnRaceItem = document.getElementById('race-item-slot');
    if (btnRaceItem) {
      let lastItemTouchMs = 0;
      btnRaceItem.addEventListener('pointerdown', (e) => e.stopPropagation());
      btnRaceItem.addEventListener(
        'touchstart',
        (e) => {
          e.preventDefault();
          e.stopPropagation();
          lastItemTouchMs = performance.now();
          this.sound.init();
          this.touch.vibrate(14);
          this._triggerRaceItem();
        },
        { passive: false }
      );
      btnRaceItem.addEventListener('click', (e) => {
        e.stopPropagation();
        if (performance.now() - lastItemTouchMs < 400) return;
        this.sound.init();
        this._triggerRaceItem();
      });
    }

    const btnMpProfileToggle = document.getElementById('btn-mp-profile-toggle');
    if (btnMpProfileToggle) {
      btnMpProfileToggle.addEventListener('click', () => {
        const lobby = document.getElementById('mp-lobby-overlay');
        if (lobby) {
          const expanded = lobby.classList.toggle('profile-expanded');
          btnMpProfileToggle.classList.toggle('active', expanded);
        }
      });
    }

    this.hud.syncMobileCopy(this.touch.isMobile);

    this._bindMultiplayerUI();
  }

  _generateSnowName() {
    const adjs = [
      'FROST', 'POWDER', 'ALPINE', 'ICE', 'SNOW', 'DRIFT', 'GLACIER', 'PEAK',
      'CRISP', 'CHILL', 'YETI', 'SUMMIT', 'RIDGE', 'TUNDRA', 'ARCTIC', 'SHRED',
      'FLURRY', 'SLOPE', 'MIST', 'POLAR',
    ];
    const nouns = [
      'FOX', 'HAWK', 'WOLF', 'BEAR', 'OWL', 'CARVER', 'RIDER', 'SURFER',
      'VIPER', 'BLADE', 'CREST', 'BOLT', 'PINE', 'EDGE', 'GHOST', 'SKIER',
      'DUST', 'COMET', 'LYNX', 'DASH',
    ];
    const adj = adjs[Math.floor(Math.random() * adjs.length)];
    const noun = nouns[Math.floor(Math.random() * nouns.length)];
    return `${adj} ${noun}`.slice(0, 16);
  }

  _loadMpName() {
    try {
      const saved = (localStorage.getItem(MP_NAME_STORAGE_KEY) || '').trim();
      if (saved && saved !== 'RIDER') return saved.slice(0, 16);
    } catch {
      // ignore storage errors
    }
    return this._generateSnowName();
  }

  _loadMpColor() {
    try {
      const saved = localStorage.getItem(MP_COLOR_STORAGE_KEY);
      if (saved && MP_COLORS.includes(saved)) return saved;
    } catch {
      // ignore storage errors
    }
    return MP_COLORS[Math.floor(Math.random() * MP_COLORS.length)];
  }

  _raceNowMs() {
    return this.mp?.getSyncedNowMs ? this.mp.getSyncedNowMs() : Date.now();
  }

  _itemLabelForKind(kind) {
    if (kind === 'blue_avalanche') return 'AVALANCHE ORB';
    if (kind === 'red_snowball' || kind === 'snowball') return 'SEEKER BALL';
    if (kind === 'green_snowball') return 'FROST BALL';
    if (kind === 'aurora_star') return 'AURA STAR';
    if (kind === 'rocket_flight') return 'JET ROCKET';
    if (kind === 'slush') return 'SLUSH';
    return 'SNOWBALL';
  }

  _applyLocalItemHit(kind, ownerName, fromId = null, projId = null) {
    if (!this.raceActive || this.raceFinished) return;
    if (projId) {
      if (this._seenRaceHitIds.has(projId)) return;
      this._seenRaceHitIds.add(projId);
    }
    const label = this._itemLabelForKind(kind);
    if (
      this.physics.isStarActive?.() ||
      this.itemSystem?.isStarActive?.() ||
      this.physics.isRocketActive?.() ||
      this.itemSystem?.isRocketActive?.()
    ) {
      this.sound.playSurfCatch(3);
      this.particles.burst(this.physics.pos, 26, 0xff4fd8, 13);
      this.particles.burst(this.physics.pos, 18, 0x4dffb8, 11);
      this.hud.pushToast('🌈 STAR DEFLECTED!', 'mint');
      if (fromId && !fromId.startsWith('bot-') && this.mp?.sendItemFeedback) {
        this.mp.sendItemFeedback(fromId, { status: 'star_deflected', kind, name: this._mpName });
      }
      return;
    }
    if (this.itemSystem && this.itemSystem.breakShield()) {
      this.physics.setShielded(false);
      this.sound.playCrash();
      this.particles.burst(this.physics.pos, 32, 0x38e8ff, 14);
      this.particles.burst(this.physics.pos, 18, 0xffffff, 11);
      this._triggerCameraShake(0.14, 0.2);
      this.hud.pushToast('🛡️ SHIELD BLOCKED!', 'cyan');
      if (fromId && !fromId.startsWith('bot-') && this.mp?.sendItemFeedback) {
        this.mp.sendItemFeedback(fromId, { status: 'shield_blocked', kind, name: this._mpName });
      }
      return;
    }
    const spinDur = kind === 'blue_avalanche' ? 1.35 : 0.95;
    this.physics.applySpinout(spinDur);
    this.sound.playCrash();
    const burstColor =
      kind === 'blue_avalanche'
        ? 0x29a3ff
        : kind === 'red_snowball'
        ? 0xff4d6d
        : kind === 'green_snowball'
        ? 0x4dff88
        : kind === 'slush'
        ? 0xa78bfa
        : 0x8beeff;
    this.particles.burst(this.physics.pos, kind === 'blue_avalanche' ? 44 : 28, burstColor, kind === 'blue_avalanche' ? 17 : 13);
    this._triggerCameraShake(kind === 'blue_avalanche' ? 0.3 : 0.18, kind === 'blue_avalanche' ? 0.36 : 0.24);
    const toast =
      kind === 'slush'
        ? `SLIPPED IN ${ownerName ? `${ownerName}'S ` : ''}SLUSH!`
        : kind === 'aurora_star'
        ? `BUMPED BY ${ownerName ? `${ownerName}'S ` : ''}AURA STAR!`
        : `HIT BY ${ownerName ? `${ownerName}'S ` : ''}${label}!`;
    this.hud.pushToast(toast, 'coral');
    if (fromId && !fromId.startsWith('bot-') && this.mp?.sendItemFeedback) {
      this.mp.sendItemFeedback(fromId, { status: 'hit_confirmed', kind, name: this._mpName });
    }
  }

  _handleBotHit(botId, kind, senderName, fromId = null, projId = null) {
    if (!this.mp?.isHost || !this.botController) return;
    if (projId) {
      const key = `${botId}:${projId}`;
      if (this._seenRaceHitIds.has(key)) return;
      this._seenRaceHitIds.add(key);
    }
    const outcome = this.botController.applyHitToBot(botId, kind, senderName);
    const botName = this._remoteStates.get(botId)?.name || 'BOT';
    if (outcome === 'star_deflected') {
      if (fromId === this.mp.selfId) this.hud.pushToast(`🌈 ${botName}'S STAR DEFLECTED!`, 'cyan');
      else if (fromId && this.mp.sendItemFeedback) {
        this.mp.sendItemFeedback(fromId, { status: 'star_deflected', kind, name: botName }, botId);
      }
    } else if (outcome === 'shield_blocked') {
      if (fromId === this.mp.selfId) this.hud.pushToast(`🛡️ ${botName}'S SHIELD BLOCKED!`, 'cyan');
      else if (fromId && this.mp.sendItemFeedback) {
        this.mp.sendItemFeedback(fromId, { status: 'shield_blocked', kind, name: botName }, botId);
      }
    } else if (outcome === 'hit') {
      if (fromId === this.mp.selfId) {
        this.sound.playTrickPop();
        this.hud.pushToast(`🎯 HIT ${botName}!`, 'mint');
      } else if (fromId && this.mp.sendItemFeedback) {
        this.mp.sendItemFeedback(fromId, { status: 'hit_confirmed', kind, name: botName }, botId);
      }
    }
  }

  _syncLobbyBots(count) {
    if (!this.mp?.isHost) return;
    const clamped = Math.max(0, Math.min(5, Math.floor(Number(count) || 0)));
    this._mpBotCount = clamped;
    this.mp.setBotCount(clamped);
    const humanColors = Array.from(this.mp.players.values())
      .filter((p) => !p.isBot)
      .map((p) => p.color);
    const seed = this.mp.seed || 4242;
    const botPlayers = this.botController.spawnBots(clamped, seed, -1800, humanColors);
    this.mp.setBots(botPlayers);
  }

  _tickHostBots(dt, nowWall) {
    if (!this.mp?.isHost || !this.botController || !this.raceActive) return;

    // Collect human racers for bot rubber-banding & item targeting
    const humanRacers = [];
    humanRacers.push({
      id: this.mp.selfId,
      name: this._mpName,
      x: this.physics.pos.x,
      y: this.physics.pos.y,
      z: this.physics.pos.z,
      progress: this._computeRaceProgress(),
      finished: Boolean(this.raceFinished),
    });
    for (const p of this._mpPlayers) {
      if (!p || p.isBot || p.id === this.mp.selfId) continue;
      const live = this._remoteStates.get(p.id);
      if (live && Number.isFinite(live.z)) {
        humanRacers.push({
          id: p.id,
          name: live.name || p.name || 'RIDER',
          x: live.x || 0,
          y: live.y || 0,
          z: live.z,
          progress: live.finished ? 1 : (live.progress ?? p.progress ?? 0),
          finished: Boolean(live.finished || p.finished),
        });
      }
    }

    this.botController.update(dt, nowWall, this.raceStartAtMs, this.raceFinishZ, humanRacers, this.itemSystem, {
      onBotBoxPickup: (botId, boxIdx) => {
        if (this.mp.sendBoxPickup && Number.isInteger(boxIdx)) {
          this.mp.sendBoxPickup(boxIdx, botId);
        }
      },
      onBotFinished: (botId, finishTimeMs) => {
        if (this.mp.sendBotFinished) {
          this.mp.sendBotFinished(botId, finishTimeMs);
        }
      },
      onBotUseItem: (bot, itemId) => {
        if (!this.itemSystem || !bot) return;
        // Build all valid targets (humans + other bots)
        const allTargets = humanRacers.slice();
        const snaps = this.botController.getBotSnapshots();
        for (let i = 0; i < snaps.length; i++) {
          const entry = snaps[i];
          if (!entry || entry.id === bot.id) continue;
          const s = entry.snapshot;
          allTargets.push({
            id: entry.id,
            name: s.name,
            x: s.x,
            y: s.y,
            z: s.z,
            progress: s.finished ? 1 : (s.progress || 0),
            finished: Boolean(s.finished),
          });
        }

        if (
          itemId === 'green_snowball' ||
          itemId === 'red_snowball' ||
          itemId === 'blue_avalanche' ||
          itemId === 'slush'
        ) {
          this.itemSystem.launchItemForActor(
            {
              id: bot.id,
              name: bot.name,
              x: bot.x,
              y: bot.y,
              z: bot.z,
              yaw: bot.yaw,
              isHostBot: true,
            },
            itemId,
            allTargets,
            {
              onThrow: (payload) => {
                if (this.mp.sendItemEvent) this.mp.sendItemEvent(payload, bot.id);
              },
              onHitTarget: (targetId, kind, projId) => {
                if (targetId === this.mp.selfId) {
                  this._applyLocalItemHit(kind, bot.name, bot.id, projId);
                } else if (targetId && targetId.startsWith('bot-')) {
                  this._handleBotHit(targetId, kind, bot.name, bot.id, projId);
                } else if (this.mp.sendItemHit) {
                  this.mp.sendItemHit(targetId, kind, bot.name, projId, bot.id);
                }
              },
              onBlueBlast: (info) => {
                if (!info) return;
                const bp = new THREE.Vector3(info.x, info.y, info.z);
                this.particles.burst(bp, 42, 0x29a3ff, 18);
                this.particles.burst(bp, 22, 0xe6f7ff, 14);
              },
            }
          );
          if (itemId === 'blue_avalanche') {
            this.hud.pushToast(`🔵 ${bot.name} LAUNCHED AVALANCHE!`, 'coral');
          }
        }
      },
    });

    const botSnaps = this.botController.getBotSnapshots();
    for (let i = 0; i < botSnaps.length; i++) {
      const { id, snapshot } = botSnaps[i];
      const prev = this._remoteStates.get(id) || {};
      this._remoteStates.set(id, {
        ...prev,
        ...snapshot,
        finished: Boolean(prev.finished || snapshot.finished),
        finishTimeMs: snapshot.finished ? (snapshot.finishTimeMs ?? prev.finishTimeMs) : prev.finishTimeMs,
      });
      this.remoteRiders.updateRemoteState(id, snapshot);
      this.mp.updateBotState(id, snapshot);
    }
  }

  _initMultiplayer() {
    this.mp = new MultiplayerManager({
      onStatus: (text, isError) => {
        this.hud.setMpStatus(text, isError);
      },
      onLobbyUpdate: (players, meta) => {
        this._mpPlayers = Array.isArray(players) ? players : [];
        if (meta) this._mpMeta = { ...this._mpMeta, ...meta };
        const aliveIds = new Set(this._mpPlayers.map((p) => p.id));
        for (const id of this._remoteStates.keys()) {
          if (!aliveIds.has(id) && id !== this.mp.selfId) this._remoteStates.delete(id);
        }
        for (const p of this._mpPlayers) {
          const prev = this._remoteStates.get(p.id) || {};
          this._remoteStates.set(p.id, {
            ...prev,
            name: p.name,
            rider: p.rider,
            color: p.color,
            isBot: Boolean(p.isBot),
            progress: p.finished ? 1 : Math.max(prev.progress || 0, p.progress || 0),
            distance: Math.max(prev.distance || 0, p.distance || 0),
            finished: Boolean(prev.finished || p.finished),
            finishTimeMs: p.finishTimeMs ?? prev.finishTimeMs ?? null,
          });
        }
        this.remoteRiders.syncPlayers(this._mpPlayers, this.mp.selfId);
        this.hud.renderMpLobby({
          inRoom: this.mp.inRoom,
          roomCode: this.mp.roomCode,
          isHost: this.mp.isHost,
          totalStages: this.mp.totalStages || this._mpMeta.totalStages || this._mpHostStages,
          botCount: this.mp.botCount ?? this._mpMeta.botCount ?? this._mpBotCount,
          stageChunks: this.mp.stageChunks || this._mpMeta.stageChunks || [],
          finishThemeIdx: this.mp.finishThemeIdx ?? this._mpMeta.finishThemeIdx ?? null,
          skiOnly: Boolean(this.mp.skiOnly ?? this._mpMeta.skiOnly ?? false),
          disableRings: Boolean(this.mp.disableRings ?? this._mpMeta.disableRings ?? false),
          disableItems: Boolean(this.mp.disableItems ?? this._mpMeta.disableItems ?? false),
          pingMs: this.mp.getPingMs ? this.mp.getPingMs() : null,
          players: this._mpPlayers,
          selfId: this.mp.selfId,
        });
        if (this.raceActive) {
          const rankings = this._computeRaceRankings();
          this.hud.updateRaceProgress(rankings, this.mp.selfId);
          if (this.raceFinished) {
            this.hud.renderMpFinish({ rankings, selfId: this.mp.selfId, isHost: this.mp.isHost });
          }
        }
      },
      onRaceStart: (payload) => {
        this._startMultiplayerRace(payload);
      },
      onRemoteState: (id, snapshot) => {
        if (!snapshot || id === this.mp.selfId) return;
        const prev = this._remoteStates.get(id) || {};
        this._remoteStates.set(id, {
          ...prev,
          ...snapshot,
          finished: Boolean(prev.finished || snapshot.finished),
          finishTimeMs: snapshot.finished ? (snapshot.finishTimeMs ?? prev.finishTimeMs) : prev.finishTimeMs,
        });
        this.remoteRiders.updateRemoteState(id, snapshot);
      },
      onPlayerFinished: (id, data) => {
        const prev = this._remoteStates.get(id) || {};
        this._remoteStates.set(id, {
          ...prev,
          name: data?.name || prev.name || 'RIDER',
          color: data?.color || prev.color || '#38e8ff',
          finished: true,
          progress: 1,
          finishTimeMs: data?.finishTimeMs ?? prev.finishTimeMs ?? 0,
        });
        if (id !== this.mp.selfId) {
          this.hud.pushToast(
            `🏁 ${data?.name || 'RACER'} FINISHED · ${this.hud.formatRaceTime(data?.finishTimeMs || 0)}`,
            'gold'
          );
        }
        if (this.raceActive) {
          const rankings = this._computeRaceRankings();
          this.hud.updateRaceProgress(rankings, this.mp.selfId);
          if (this.raceFinished) {
            this.hud.renderMpFinish({ rankings, selfId: this.mp.selfId, isHost: this.mp.isHost });
          }
        }
      },
      onItemEvent: (fromId, payload) => {
        if (!this.raceActive || !this.itemSystem) return;
        const sender =
          this._remoteStates.get(fromId)?.name ||
          this._mpPlayers.find((p) => p.id === fromId)?.name ||
          'RIVAL';
        this.itemSystem.spawnRemoteItemEvent(fromId, sender, payload);
      },
      onItemHit: (fromId, payload, targetId) => {
        if (!this.raceActive || this.raceFinished) return;
        const senderName =
          payload?.senderName ||
          this._remoteStates.get(fromId)?.name ||
          this._mpPlayers.find((p) => p.id === fromId)?.name ||
          'RIVAL';
        if (this.mp.isHost && targetId && targetId.startsWith('bot-')) {
          this._handleBotHit(targetId, payload?.kind, senderName, fromId, payload?.projId);
          return;
        }
        this._applyLocalItemHit(payload?.kind, senderName, fromId, payload?.projId);
      },
      onItemFeedback: (fromId, payload) => {
        if (!this.raceActive || !payload) return;
        const name = payload.name || this._remoteStates.get(fromId)?.name || 'RIVAL';
        if (payload.status === 'shield_blocked') {
          this.hud.pushToast(`🛡️ ${name}'S SHIELD BLOCKED!`, 'cyan');
        } else if (payload.status === 'star_deflected') {
          this.hud.pushToast(`🌈 ${name}'S STAR DEFLECTED!`, 'cyan');
        } else if (payload.status === 'hit_confirmed') {
          this.sound.playTrickPop();
          this.hud.pushToast(`🎯 HIT ${name}!`, 'mint');
        }
      },
      onBoxPickup: (boxIdx) => {
        if (this.itemSystem && Number.isInteger(boxIdx)) {
          this.itemSystem.markBoxPicked(boxIdx);
        }
      },
      onPlayerLeft: (id, name) => {
        this._remoteStates.delete(id);
        this.hud.pushToast(`${name || 'A racer'} left the room`, 'coral');
      },
      onHostLeft: () => {
        this.hud.pushToast('Host left the room', 'coral');
        this.hud.setMpStatus('Host disconnected. Room closed.', true);
        this._leaveMultiplayerRoom(true);
      },
    });
  }

  _bindMultiplayerUI() {
    const btnOpen = document.getElementById('btn-mp-open');
    const btnClose = document.getElementById('btn-mp-close');
    const nameInput = document.getElementById('mp-name-input');
    const colorPicker = document.getElementById('mp-color-picker');
    const hostStages = document.getElementById('mp-host-stages');
    const roomStages = document.getElementById('mp-room-stages');
    const roomBots = document.getElementById('mp-room-bots');
    const btnConfigure = document.getElementById('btn-mp-configure');
    const configurePanel = document.getElementById('mp-configure-panel');
    const cfgRows = document.getElementById('mp-cfg-rows');
    const cfgSkiOnly = document.getElementById('chk-mp-cfg-ski-only');
    const cfgDisableRings = document.getElementById('chk-mp-cfg-disable-rings');
    const cfgDisableItems = document.getElementById('chk-mp-cfg-disable-items');
    const cfgFinish = document.getElementById('mp-cfg-finish');
    const btnCfgRandom = document.getElementById('btn-mp-cfg-random');
    const btnCfgReset = document.getElementById('btn-mp-cfg-reset');
    const codeInput = document.getElementById('mp-code-input');
    const btnHost = document.getElementById('btn-mp-host');
    const btnJoin = document.getElementById('btn-mp-join');
    const roomCodeBtn = document.getElementById('mp-room-code');
    const btnCopyLink = document.getElementById('btn-mp-copy-link');
    const btnStart = document.getElementById('btn-mp-start');
    const btnLeave = document.getElementById('btn-mp-leave');
    const btnRematch = document.getElementById('btn-mp-rematch');
    const btnBackLobby = document.getElementById('btn-mp-back-lobby');
    const btnFinishLeave = document.getElementById('btn-mp-finish-leave');

    if (nameInput) {
      nameInput.value = this._mpName;
      nameInput.addEventListener('input', () => {
        const cleaned = nameInput.value.trim().slice(0, 16);
        this._mpName = cleaned || this._generateSnowName();
        try {
          localStorage.setItem(MP_NAME_STORAGE_KEY, this._mpName);
        } catch {
          // ignore
        }
        if (this.mp?.inRoom) {
          this.mp.setLocalProfile({ name: this._mpName, rider: this.selectedRider, color: this._mpColor });
        }
      });
    }

    const syncSwatches = () => {
      if (!colorPicker) return;
      colorPicker.querySelectorAll('.mp-swatch').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.color === this._mpColor);
      });
    };
    syncSwatches();

    if (colorPicker) {
      colorPicker.addEventListener('click', (e) => {
        const btn = e.target.closest('.mp-swatch');
        if (!btn) return;
        const color = btn.dataset.color;
        if (!color) return;
        this._mpColor = color;
        syncSwatches();
        try {
          localStorage.setItem(MP_COLOR_STORAGE_KEY, color);
        } catch {
          // ignore
        }
        if (this.mp?.inRoom) {
          this.mp.setLocalProfile({ name: this._mpName, rider: this.selectedRider, color: this._mpColor });
        }
      });
    }

    if (hostStages) {
      hostStages.addEventListener('click', (e) => {
        const btn = e.target.closest('.mp-stage-btn');
        if (!btn) return;
        this._mpHostStages = Number(btn.dataset.stages) || 3;
        hostStages.querySelectorAll('.mp-stage-btn').forEach((el) => {
          el.classList.toggle('active', Number(el.dataset.stages) === this._mpHostStages);
        });
      });
    }

    if (roomStages) {
      roomStages.addEventListener('click', (e) => {
        const btn = e.target.closest('.mp-stage-btn');
        if (!btn || !this.mp?.isHost) return;
        const n = Number(btn.dataset.stages) || 3;
        this._mpHostStages = n;
        this.mp.setTotalStages(n);
      });
    }

    if (roomBots) {
      roomBots.addEventListener('click', (e) => {
        const btn = e.target.closest('.mp-stage-btn');
        if (!btn || !this.mp?.isHost) return;
        const n = Number(btn.dataset.bots);
        if (!Number.isFinite(n)) return;
        this._syncLobbyBots(n);
      });
    }

    if (btnConfigure && configurePanel) {
      btnConfigure.addEventListener('click', () => {
        const willShow = configurePanel.classList.contains('hidden');
        configurePanel.classList.toggle('hidden', !willShow);
        btnConfigure.classList.toggle('active', willShow);
      });
    }

    if (cfgRows) {
      cfgRows.addEventListener('change', (e) => {
        const sel = e.target.closest('select.mp-cfg-select');
        if (!sel || !this.mp?.isHost) return;
        const stageIdx = Number(sel.dataset.stage);
        const kind = sel.dataset.kind;
        const val = sel.value === '' ? null : Number(sel.value);
        if (!Number.isInteger(stageIdx) || (val !== null && !Number.isInteger(val))) return;
        const count = this.mp.totalStages || 3;
        const next = [];
        for (let i = 0; i < count; i++) {
          const cur = this.mp.stageChunks?.[i] || { downhill: null, surf: null };
          next.push({ downhill: cur.downhill ?? null, surf: cur.surf ?? null });
        }
        if (next[stageIdx]) {
          if (kind === 'downhill') next[stageIdx].downhill = val;
          else if (kind === 'surf') next[stageIdx].surf = val;
          this.mp.setStageChunks(next);
        }
      });
    }

    if (cfgSkiOnly) {
      cfgSkiOnly.addEventListener('change', () => {
        if (!this.mp?.isHost) return;
        this.mp.setSkiOnly(Boolean(cfgSkiOnly.checked));
      });
    }

    if (cfgDisableRings) {
      cfgDisableRings.addEventListener('change', () => {
        if (!this.mp?.isHost) return;
        this.mp.setDisableRings(Boolean(cfgDisableRings.checked));
      });
    }

    if (cfgDisableItems) {
      cfgDisableItems.addEventListener('change', () => {
        if (!this.mp?.isHost) return;
        this.mp.setDisableItems(Boolean(cfgDisableItems.checked));
      });
    }

    if (cfgFinish) {
      cfgFinish.addEventListener('change', () => {
        if (!this.mp?.isHost) return;
        const raw = cfgFinish.value;
        const idx = raw === '' ? null : Number(raw);
        this.mp.setFinishTheme(Number.isInteger(idx) ? idx : null);
      });
    }

    if (btnCfgRandom) {
      btnCfgRandom.addEventListener('click', () => {
        if (!this.mp?.isHost) return;
        const count = this.mp.totalStages || 3;
        const shuffle = (len) => {
          const a = Array.from({ length: len }, (_, k) => k);
          for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
          }
          return a;
        };
        const hills = shuffle(GAUNTLET_CHUNKS.downhill.length);
        const surfs = shuffle(GAUNTLET_CHUNKS.surf.length);
        const next = [];
        for (let i = 0; i < count; i++) {
          next.push({
            downhill: hills[i % hills.length],
            surf: surfs[i % surfs.length],
          });
        }
        this.mp.setStageChunks(next);
      });
    }

    if (btnCfgReset) {
      btnCfgReset.addEventListener('click', () => {
        if (!this.mp?.isHost) return;
        const count = this.mp.totalStages || 3;
        const next = [];
        for (let i = 0; i < count; i++) {
          next.push({ downhill: null, surf: null });
        }
        this.mp.setStageChunks(next);
        this.mp.setFinishTheme(null);
      });
    }

    if (codeInput) {
      codeInput.addEventListener('input', () => {
        codeInput.value = codeInput.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4);
      });
      codeInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          btnJoin?.click();
        }
      });
    }

    if (btnOpen) {
      btnOpen.addEventListener('click', () => {
        this.sound.init();
        this.openMpLobby();
      });
    }

    if (btnClose) {
      btnClose.addEventListener('click', () => {
        if (this.mp?.inRoom) this._leaveMultiplayerRoom('mode_select');
        else this.openModeSelect();
      });
    }

    if (btnHost) {
      btnHost.addEventListener('click', async () => {
        this.sound.init();
        btnHost.disabled = true;
        try {
          this.hud.setMpStatus('Creating room...', false);
          await this.mp.hostRoom({
            name: this._mpName,
            rider: this.selectedRider,
            color: this._mpColor,
            totalStages: this._mpHostStages,
          });
          this.hud.setMpStatus(`Room ${this.mp.roomCode} ready! Share the invite link.`, false);
        } catch (err) {
          this.hud.setMpStatus(err?.message || 'Failed to host room.', true);
        } finally {
          btnHost.disabled = false;
        }
      });
    }

    if (btnJoin) {
      btnJoin.addEventListener('click', async () => {
        this.sound.init();
        const code = (codeInput?.value || '').trim().toUpperCase();
        if (code.length !== 4) {
          this.hud.setMpStatus('Enter a 4-character room code.', true);
          return;
        }
        btnJoin.disabled = true;
        try {
          this.hud.setMpStatus(`Joining room ${code}...`, false);
          await this.mp.joinRoom(code, {
            name: this._mpName,
            rider: this.selectedRider,
            color: this._mpColor,
          });
          this.hud.setMpStatus(`Connected to room ${this.mp.roomCode}!`, false);
        } catch (err) {
          this.hud.setMpStatus(err?.message || 'Could not join room.', true);
        } finally {
          btnJoin.disabled = false;
        }
      });
    }

    const copyText = async (text, msg) => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement('textarea');
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
        }
        this.hud.setMpStatus(msg, false);
        this.hud.pushToast(msg, 'cyan');
      } catch {
        this.hud.setMpStatus(text, false);
      }
    };

    if (roomCodeBtn) {
      roomCodeBtn.addEventListener('click', () => {
        if (this.mp?.roomCode) copyText(this.mp.roomCode, `Copied code ${this.mp.roomCode}`);
      });
    }

    if (btnCopyLink) {
      btnCopyLink.addEventListener('click', () => {
        if (!this.mp?.roomCode) return;
        const url = new URL(window.location.href);
        url.searchParams.set('room', this.mp.roomCode);
        copyText(url.toString(), 'Invite link copied!');
      });
    }

    if (btnStart) {
      btnStart.addEventListener('click', () => {
        if (this.mp?.isHost) {
          this.sound.init();
          this.mp.startRace();
        }
      });
    }

    if (btnLeave) {
      btnLeave.addEventListener('click', () => this._leaveMultiplayerRoom('mode_select'));
    }

    if (btnRematch) {
      btnRematch.addEventListener('click', () => {
        if (this.mp?.isHost) {
          this.sound.init();
          this.mp.startRace();
        }
      });
    }

    if (btnBackLobby) {
      btnBackLobby.addEventListener('click', () => {
        this._clearRaceState();
        if (this.mp) this.mp.racing = false;
        this.openMpLobby();
      });
    }

    if (btnFinishLeave) {
      btnFinishLeave.addEventListener('click', () => this._leaveMultiplayerRoom('mode_select'));
    }
  }

  _checkInviteQueryParam() {
    try {
      const params = new URLSearchParams(window.location.search);
      const raw = (params.get('room') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4);
      if (raw.length === 4) {
        const codeInput = document.getElementById('mp-code-input');
        if (codeInput) codeInput.value = raw;
        this.openMpLobby();
        this.hud.setMpStatus(`Invite detected for room ${raw}. Enter your name and tap JOIN!`, false);
      }
    } catch {
      // ignore URL errors
    }
  }

  _clearDebugLocks() {
    this._debugLaunchActive = false;
    this._secretModeActive = false;
    this._secretFinished = false;
    this.course.setDebugFinish(null);
    this.course.setChunkLock(null);
    this.course.setSecretMode(false);
    if (this.avalanche) this.avalanche.setVisible(true);
    const badge = document.getElementById('gauntlet-mode-badge');
    if (badge) badge.textContent = 'STAGE RUN · ALL CHUNKS';
    document.querySelectorAll('#advanced-chunk-panel .chunk-pill').forEach((el) => el.classList.remove('active'));
    const btnAll = document.getElementById('btn-chunk-all');
    if (btnAll) btnAll.classList.add('active');
  }

  openDebugLauncher() {
    this._exitPointerLock();
    this._finishAvalancheIntro();
    this._clearRaceState();
    clearTimeout(this._crashTimer);
    this._crashTimer = null;
    this.touch.setPlaying(false);
    this.gameState = 'debug';
    this.hud.showScreen('debug');
  }

  openModeSelect() {
    this._exitPointerLock();
    this._finishAvalancheIntro();
    this._clearDebugLocks();
    clearTimeout(this._crashTimer);
    this._crashTimer = null;
    this.touch.setPlaying(false);
    this.gameState = 'mode_select';
    this.hud.showScreen('mode_select');
  }

  openSoloMenu() {
    this._exitPointerLock();
    this._finishAvalancheIntro();
    this._clearDebugLocks();
    clearTimeout(this._crashTimer);
    this._crashTimer = null;
    this.touch.setPlaying(false);
    this.gameState = 'menu';
    this.hud.showScreen('menu');
  }

  _startAvalancheIntro(durationSec, isMultiplayer = false) {
    this.avalancheIntroDuration = Math.max(0.8, durationSec || 2.1);
    this.avalancheIntroTimer = this.avalancheIntroDuration;
    this.avalancheIntroIsMp = Boolean(isMultiplayer);
    this.hud.setAvalancheIntro(true, {
      isMultiplayer: this.avalancheIntroIsMp,
      isMobile: this.touch.isMobile,
    });
  }

  _finishAvalancheIntro() {
    this.avalancheIntroTimer = 0;
    this.avalancheIntroDuration = 0;
    this.avalancheIntroIsMp = false;
    this.hud.setAvalancheIntro(false);
  }

  openMpLobby() {
    this._exitPointerLock();
    this._finishAvalancheIntro();
    this.touch.setPlaying(false);
    this.gameState = 'mp_lobby';
    this.hud.renderMpLobby({
      inRoom: this.mp?.inRoom || false,
      roomCode: this.mp?.roomCode || null,
      isHost: this.mp?.isHost || false,
      totalStages: this.mp?.totalStages || this._mpHostStages,
      botCount: this.mp?.botCount ?? this._mpBotCount,
      stageChunks: this.mp?.stageChunks || this._mpMeta.stageChunks || [],
      finishThemeIdx: this.mp?.finishThemeIdx ?? this._mpMeta.finishThemeIdx ?? null,
      skiOnly: Boolean(this.mp?.skiOnly ?? this._mpMeta.skiOnly ?? false),
      disableRings: Boolean(this.mp?.disableRings ?? this._mpMeta.disableRings ?? false),
      disableItems: Boolean(this.mp?.disableItems ?? this._mpMeta.disableItems ?? false),
      pingMs: this.mp?.getPingMs ? this.mp.getPingMs() : null,
      players: this._mpPlayers,
      selfId: this.mp?.selfId || null,
    });
    this.hud.showScreen('mp_lobby');
  }

  _clearRaceState() {
    this.raceActive = false;
    this.raceStartAtMs = 0;
    this.raceFinished = false;
    this.raceFinishTimeMs = null;
    this.raceFinishZ = null;
    this.raceRespawning = false;
    this._goBannerUntilMs = 0;
    clearTimeout(this._raceRespawnTimer);
    this._raceRespawnTimer = null;
    this._remoteStates.clear();
    this._seenRaceHitIds.clear();
    this.remoteRiders.clear();
    if (this.botController) this.botController.reset();
    if (this.itemSystem) this.itemSystem.reset();
    if (this.physics?.setShielded) this.physics.setShielded(false);
    if (this.physics) this.physics.disableAirFlips = false;
    this._raceDisableItems = false;
    this.course.setRaceConfig(null);
    this.hud.setRaceHudVisible(false);
  }

  _leaveMultiplayerRoom(destination = 'mode_select') {
    this._clearRaceState();
    if (this.mp) this.mp.leave();
    this._mpPlayers = [];
    this._mpBotCount = 0;
    if (destination === true || destination === 'mp_lobby') {
      this.openMpLobby();
    } else if (destination === 'menu') {
      this.returnToMenu();
    } else {
      this.openModeSelect();
    }
  }

  _startMultiplayerRace({ seed, totalStages, stageChunks, finishThemeIdx, skiOnly, disableRings, disableItems, startAtMs, players }) {
    this.sound.init();
    this.keys.clear();
    this.mouseDeltaX = 0;
    this.jumpQueued = false;
    clearTimeout(this._raceRespawnTimer);
    this._raceRespawnTimer = null;

    this.selectedMap = 'gauntlet';
    this.course.setDebugFinish(null);
    this.course.setChunkLock(null);
    this.course.setSecretMode(false);
    this._debugLaunchActive = false;
    this._secretModeActive = false;
    this._secretFinished = false;
    if (this.avalanche) this.avalanche.setVisible(true);
    this._applyMapTheme(MAPS.gauntlet);
    this.hud.setSelectedMap('gauntlet');
    const resolvedFinishIdx =
      finishThemeIdx === undefined ? (this.mp?.finishThemeIdx ?? null) : finishThemeIdx;
    const resolvedSkiOnly =
      skiOnly === undefined ? Boolean(this.mp?.skiOnly) : Boolean(skiOnly);
    const resolvedDisableRings =
      disableRings === undefined ? Boolean(this.mp?.disableRings) : Boolean(disableRings);
    const resolvedDisableItems =
      disableItems === undefined ? Boolean(this.mp?.disableItems) : Boolean(disableItems);
    this._raceDisableItems = resolvedDisableItems;
    this.course.setRaceConfig({
      totalStages: Number(totalStages) || 3,
      seed,
      stageChunks: Array.isArray(stageChunks) ? stageChunks : this.mp?.stageChunks || null,
      finishThemeIdx: Number.isInteger(resolvedFinishIdx) ? resolvedFinishIdx : null,
      skiOnly: resolvedSkiOnly,
      disableRings: resolvedDisableRings,
      disableItems: resolvedDisableItems,
    });

    this.terrain.reset();
    this.course.reset();
    this.particles.reset();
    if (this.itemSystem) this.itemSystem.reset();

    // Update course BEFORE terrain so cliff chasms & finish arch align cleanly from frame 0!
    this.course.update(0, 0);
    this.terrain.update(0);

    this.physics.reset(this.selectedRider);
    this.superPipeline?.resetTemporalHistory();
    this.extremePipeline?.resetTemporalHistory();
    this.physics.setShielded(false);
    this.physics.disableAirFlips = true;
    this.rider.setRiderType(this.selectedRider);
    this.rider.clearRingTrick();
    this.rider.update(this.physics, 0.016);

    this.raceActive = true;
    const syncedNow = this._raceNowMs();
    this.raceStartAtMs = startAtMs || (syncedNow + 3400);
    this._goBannerUntilMs = this.raceStartAtMs + 750;
    this.raceFinished = false;
    this.raceFinishTimeMs = null;
    this.raceFinishZ = this.course.getFinishZ();
    this.raceRespawning = false;
    this._remoteStates.clear();
    this._seenRaceHitIds.clear();
    if (Array.isArray(players)) {
      this._mpPlayers = players;
    }
    if (this.mp.isHost && this.botController) {
      const botDesired = Math.max(0, Math.min(5, Number(this.mp.botCount ?? this._mpBotCount) || 0));
      const humanColors = this._mpPlayers.filter((p) => !p.isBot).map((p) => p.color);
      const botPlayers = this.botController.spawnBots(botDesired, seed, this.raceFinishZ, humanColors);
      this.mp.setBots(botPlayers);
      this._mpPlayers = Array.from(this.mp.players.values());
    }
    if (this.itemSystem) {
      this.itemSystem.setLocalId(this.mp.selfId);
      if (!resolvedDisableItems) {
        this.itemSystem.spawnBoxesForRace(seed, this.raceFinishZ, this._mpPlayers.length);
      }
    }
    this.remoteRiders.clear();
    this.remoteRiders.syncPlayers(this._mpPlayers, this.mp.selfId);

    // Reset roaring avalanche behind the start gate and play look-back intro inside the 3-2-1 countdown!
    if (this.avalanche) {
      this.avalanche.reset(this.physics.pos.z, 34);
      this.avalanche.update(0.016, this.physics.pos, 0, { isIntro: true });
    }
    this._startAvalancheIntro(3.05, true);

    // Snap camera to initial look-back shot cleanly
    const mpAvPos = this.avalanche ? this.avalanche.getPosition() : null;
    this.camPos.set(this.physics.pos.x + 3.6, this.physics.pos.y + 2.6, this.physics.pos.z - 10.5);
    this.camLookAt.set(
      mpAvPos ? mpAvPos.x : this.physics.pos.x,
      mpAvPos ? mpAvPos.y + 6.2 : this.physics.pos.y + 10.5,
      mpAvPos ? mpAvPos.z - 4.0 : this.physics.pos.z + 30.0
    );
    this.camRoll = 0;
    this.camImpactDip = 0;
    this.camImpactVel = 0;
    this.camShakeTime = 0;
    this.camShakeMag = 0;
    if (this.graphicsMode !== 'classic' && MAPS[this.selectedMap]?.mode === 'staged') {
      this._updateStageLighting(1, true);
    }

    this.gameState = 'playing';
    this.touch.resetStick();
    this.touch.setPlaying(true);
    this.hud.showScreen('playing');
    this.hud.setRaceHudVisible(true, { disableItems: resolvedDisableItems });
    this.hud.setRaceProgressSegments(this.course.getRaceProgressSegments());
    this.hud.setRaceItem(null, this.touch.isMobile);
    this.hud.setRaceDrafting(false, 0);
    this.hud.updateRaceProgress(this._computeRaceRankings(), this.mp.selfId);
    this.hud.pushToast(`RACE · ${Number(totalStages) || 3} STAGES`, 'gold');

    if (!this.touch.isMobile) {
      this._requestPointerLock();
    }
  }

  _computeRaceProgress() {
    if (!this.raceFinishZ || this.raceFinishZ >= 0) return 0;
    if (this.raceFinished) return 1;
    return Math.max(0, Math.min(1, this.physics.pos.z / this.raceFinishZ));
  }

  _computeRaceRankings() {
    const map = new Map();
    for (const p of this._mpPlayers) {
      const live = this._remoteStates.get(p.id) || {};
      map.set(p.id, {
        id: p.id,
        name: live.name || p.name || 'RIDER',
        color: live.color || p.color || '#38e8ff',
        rider: live.rider || p.rider || 'snowboard',
        isBot: Boolean(p.isBot || live.isBot),
        progress: live.finished || p.finished ? 1 : (live.progress ?? p.progress ?? 0),
        distance: live.distance ?? p.distance ?? 0,
        finished: Boolean(live.finished || p.finished),
        finishTimeMs: (live.finished ? live.finishTimeMs : null) ?? p.finishTimeMs ?? null,
      });
    }

    const selfId = this.mp?.selfId || 'self';
    map.set(selfId, {
      id: selfId,
      name: this._mpName,
      color: this._mpColor,
      rider: this.selectedRider,
      progress: this._computeRaceProgress(),
      distance: this.physics.distance || 0,
      finished: Boolean(this.raceFinished),
      finishTimeMs: this.raceFinishTimeMs,
    });

    const list = Array.from(map.values());
    list.sort((a, b) => {
      if (a.finished && b.finished) {
        return (a.finishTimeMs ?? 1e12) - (b.finishTimeMs ?? 1e12);
      }
      if (a.finished !== b.finished) return a.finished ? -1 : 1;
      if (Math.abs((b.progress || 0) - (a.progress || 0)) > 0.0001) {
        return (b.progress || 0) - (a.progress || 0);
      }
      return (b.distance || 0) - (a.distance || 0);
    });
    return list;
  }

  _buildRemoteRidersList() {
    const list = [];
    const selfId = this.mp?.selfId;
    for (const p of this._mpPlayers) {
      if (!p || p.id === selfId) continue;
      const live = this._remoteStates.get(p.id);
      if (!live) continue;
      if (Number.isFinite(live.x) && Number.isFinite(live.y) && Number.isFinite(live.z)) {
        list.push({
          id: p.id,
          name: live.name || p.name || 'RIVAL',
          x: live.x,
          y: live.y,
          z: live.z,
          progress: live.finished ? 1 : (live.progress ?? p.progress ?? 0),
          color: live.color || p.color || '#38e8ff',
          shielded: Boolean(live.shielded),
          starActive: Boolean(live.starActive),
          isBot: Boolean(p.isBot || live.isBot),
        });
      }
    }
    return list;
  }

  _buildRaceItemCallbacks(onDraftUpdate = null) {
    return {
      onBoxPickup: (boxIdx) => {
        if (this.mp?.sendBoxPickup && Number.isInteger(boxIdx)) {
          this.mp.sendBoxPickup(boxIdx);
        }
      },
      onPickup: (item) => {
        this.sound.playSurfCatch(2);
        this.particles.burst(this.physics.pos, 22, 0xffbe3b, 11);
        this.hud.pushToast(`${item?.icon || '🎁'} ${item?.name || 'ITEM'}`, 'gold');
        this.hud.setRaceItem(this.itemSystem.getHeldItem(), this.touch.isMobile);
      },
      onUse: (item) => {
        if (item?.id === 'shield') {
          this.sound.playSurfCatch(3);
          this.particles.burst(this.physics.pos, 26, 0x38e8ff, 11);
          this.hud.pushToast('🛡️ ICE SHIELD ACTIVE!', 'cyan');
          this.physics.setShielded(true);
        } else if (item?.id === 'aurora_star') {
          this.sound.playRingBoost();
          this.particles.burst(this.physics.pos, 38, 0xff4fd8, 15);
          this.particles.burst(this.physics.pos, 28, 0x4dffb8, 14);
          this._triggerCameraShake(0.18, 0.24);
          this.hud.pushToast('🌈 AURA STAR!', 'mint');
        } else if (item?.id === 'rocket_flight') {
          this.sound.playRingBoost();
          this.particles.burst(this.physics.pos, 40, 0xffae2b, 16);
          this.particles.burst(this.physics.pos, 28, 0xff3b4e, 14);
          this._triggerCameraShake(0.22, 0.28);
          this.hud.pushToast('🚀 JET ROCKET FLIGHT!', 'gold');
        } else if (item?.id === 'green_snowball') {
          this.sound.playJump();
          this.particles.burst(this.physics.pos, 16, 0x4dff88, 9);
          this.hud.pushToast('🟢 FROST BALL LAUNCHED!', 'mint');
        } else if (item?.id === 'red_snowball' || item?.id === 'snowball') {
          this.sound.playJump();
          this.particles.burst(this.physics.pos, 16, 0xff4d6d, 9);
          this.hud.pushToast('🔴 SEEKER BALL LAUNCHED!', 'coral');
        } else if (item?.id === 'blue_avalanche') {
          this.sound.playRingBoost();
          this.particles.burst(this.physics.pos, 24, 0x29a3ff, 12);
          this.hud.pushToast('🔵 AVALANCHE ORB INBOUND!', 'cyan');
        } else if (item?.id === 'slush') {
          this.sound.playTrickPop();
          this.particles.burst(this.physics.pos, 16, 0xa78bfa, 8);
          this.hud.pushToast('💧 SLUSH DROPPED!', 'cyan');
        }
        this.hud.setRaceItem(this.itemSystem.getHeldItem(), this.touch.isMobile);
      },
      onHitHazard: (kind, ownerName, projId) => {
        this._applyLocalItemHit(kind, ownerName, null, projId);
      },
      onStarDeflect: (kind, ownerName, projId) => {
        if (projId && this._seenRaceHitIds.has(projId)) return;
        if (projId) this._seenRaceHitIds.add(projId);
        this.sound.playSurfCatch(3);
        this.particles.burst(this.physics.pos, 24, 0xff4fd8, 12);
        this.hud.pushToast('🌈 STAR DEFLECTED!', 'mint');
      },
      onBlueBlast: (info) => {
        if (!info) return;
        const bp = new THREE.Vector3(info.x, info.y, info.z);
        this.particles.burst(bp, 42, 0x29a3ff, 18);
        this.particles.burst(bp, 22, 0xe6f7ff, 14);
        this.sound.playCrash();
        this._triggerCameraShake(0.2, 0.25);
      },
      onThrow: (payload) => {
        if (this.mp?.sendItemEvent) {
          this.mp.sendItemEvent(payload);
        }
      },
      onDrafting: (active, strength) => {
        if (onDraftUpdate) onDraftUpdate(Boolean(active), strength || 0);
      },
      onHitTarget: (targetId, kind, projId) => {
        if (this.mp.isHost && targetId && targetId.startsWith('bot-')) {
          this._handleBotHit(targetId, kind, this._mpName, this.mp.selfId, projId);
          return;
        }
        if (this.mp?.sendItemHit) {
          this.mp.sendItemHit(targetId, kind, this._mpName, projId);
        }
      },
      onShieldBreak: (kind, ownerName, projId) => {
        if (projId && this._seenRaceHitIds.has(projId)) return;
        if (projId) this._seenRaceHitIds.add(projId);
        this.sound.playCrash();
        this.particles.burst(this.physics.pos, 32, 0x38e8ff, 14);
        this.particles.burst(this.physics.pos, 18, 0xffffff, 11);
        this._triggerCameraShake(0.14, 0.2);
        this.physics.setShielded(false);
        this.hud.pushToast('🛡️ SHIELD BLOCKED!', 'cyan');
      },
    };
  }

  _triggerRaceItem() {
    if (!this.raceActive || this.raceFinished || this._raceDisableItems || this.gameState !== 'playing' || !this.itemSystem) return;
    if (this._raceNowMs() < this.raceStartAtMs) return;
    const remoteList = this._buildRemoteRidersList();
    const res = this.itemSystem.useHeldItem(this.physics, remoteList, this._buildRaceItemCallbacks());
    if (res && res.type === 'turbo') {
      this.physics.applyTurboBoost(res.duration, res.strength);
      this.sound.playRingBoost();
      this.particles.burst(this.physics.pos, 32, 0xffbe3b, 14);
      this.particles.burst(this.physics.pos, 18, 0xff5a1f, 12);
      this._triggerCameraShake(0.16, 0.22);
      this.hud.pushToast('🚀 TURBO BOOST!', 'gold');
    } else if (res && (res.type === 'aurora_star' || res.type === 'star')) {
      this.physics.applyStarPower(res.duration || 7.0, res.strength || 22);
      this.sound.playRingBoost();
    } else if (res && res.type === 'rocket_flight') {
      this.physics.applyRocketFlight(res.duration || 4.6, res.speed || 64);
      this.sound.playRingBoost();
    }
    this.physics.setShielded(this.itemSystem.isShielded());
    this.hud.setRaceItem(this.itemSystem.getHeldItem(), this.touch.isMobile);
  }

  _buildLocalSnapshot() {
    return {
      x: this.physics.pos.x,
      y: this.physics.pos.y,
      z: this.physics.pos.z,
      vx: this.physics.vel.x,
      vy: this.physics.vel.y,
      vz: this.physics.vel.z,
      yaw: this.physics.yaw,
      railYaw: this.physics.railYaw || 0,
      state: this.physics.state,
      carveLean: this.physics.carveLean || 0,
      tuckAmount: this.physics.tuckAmount || 0,
      flipAngle: this.physics.trickFlipAngle || 0,
      isGrabbing: Boolean(this.physics.isGrabbing),
      shielded: Boolean(this.itemSystem?.isShielded()),
      starActive: Boolean(this.physics.isStarActive?.() || this.itemSystem?.isStarActive?.()),
      rocketActive: Boolean(this.physics.isRocketActive?.() || this.itemSystem?.isRocketActive?.()),
      boosting: Boolean(this.physics.isBoosting?.()),
      spinout: (this.physics.spinoutTimer || 0) > 0,
      isBot: false,
      rider: this.selectedRider,
      color: this._mpColor,
      name: this._mpName,
      crashed: Boolean(this.physics.crashed),
      progress: this._computeRaceProgress(),
      distance: this.physics.distance || 0,
      finished: Boolean(this.raceFinished),
      finishTimeMs: this.raceFinishTimeMs,
    };
  }

  _bindDebugLauncher(selectRider) {
    const btnOpen = document.getElementById('btn-debug-open');
    const btnClose = document.getElementById('btn-debug-close');
    const btnBoard = document.getElementById('btn-debug-snowboard');
    const btnSkier = document.getElementById('btn-debug-skier');
    const chkSkip = document.getElementById('chk-debug-skip-intro');
    const downGrid = document.getElementById('debug-downhill-grid');
    const surfGrid = document.getElementById('debug-surf-grid');
    const finGrid = document.getElementById('debug-finish-grid');

    if (btnOpen) {
      btnOpen.addEventListener('click', () => {
        this.sound.init();
        this.gameState = 'debug';
        this.hud.showScreen('debug');
        if (btnBoard && btnSkier) {
          btnBoard.classList.toggle('active', this.selectedRider === 'snowboard');
          btnSkier.classList.toggle('active', this.selectedRider === 'skier');
        }
      });
    }
    if (btnClose) {
      btnClose.addEventListener('click', () => this.openModeSelect());
    }
    if (btnBoard && btnSkier) {
      btnBoard.addEventListener('click', () => {
        selectRider('snowboard');
        btnBoard.classList.add('active');
        btnSkier.classList.remove('active');
      });
      btnSkier.addEventListener('click', () => {
        selectRider('skier');
        btnSkier.classList.add('active');
        btnBoard.classList.remove('active');
      });
    }

    const launchSingle = ({ kind, themeIdx, label }) => {
      this.sound.init();
      this.selectedMap = 'gauntlet';
      this._applyMapTheme(MAPS.gauntlet);
      this.hud.setSelectedMap('gauntlet');
      this._debugLaunchActive = true;
      this._secretModeActive = false;
      this.course.setSecretMode(false);
      if (kind === 'finish') {
        this.course.setChunkLock(null);
        this.course.setDebugFinish(themeIdx);
      } else {
        this.course.setDebugFinish(null);
        this.course.setChunkLock({ kind, themeIdx });
      }
      this.startRun(!this.touch.isMobile, Boolean(chkSkip ? chkSkip.checked : true));
      this.hud.pushToast(`DEBUG · ${label}`, 'gold');
    };

    const makeBtn = (item, kind) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chunk-pill';
      b.textContent = `${item.icon} ${item.name}`;
      b.title = item.desc || item.name;
      b.addEventListener('click', () => launchSingle({ kind, themeIdx: item.idx, label: item.name }));
      return b;
    };

    if (downGrid) {
      downGrid.innerHTML = '';
      for (const item of GAUNTLET_CHUNKS.downhill) downGrid.appendChild(makeBtn(item, 'downhill'));
    }
    if (surfGrid) {
      surfGrid.innerHTML = '';
      for (const item of GAUNTLET_CHUNKS.surf) surfGrid.appendChild(makeBtn(item, 'surf'));
    }
    if (finGrid) {
      finGrid.innerHTML = '';
      for (const item of FINISH_ARENAS) finGrid.appendChild(makeBtn(item, 'finish'));
    }

    // Secret Access Code input inside Debug modal
    const codeInput = document.getElementById('debug-code-input');
    const codeBtn = document.getElementById('btn-debug-code-go');
    const codeStatus = document.getElementById('debug-code-status');
    const submitCode = () => {
      if (!codeInput) return;
      const val = (codeInput.value || '').trim().toLowerCase();
      if (!val) return;
      if (val === 'jordyn') {
        codeInput.value = '';
        if (codeStatus) codeStatus.textContent = '';
        this._launchSecretLevel();
      } else if (codeStatus) {
        codeStatus.textContent = 'Invalid access code.';
        setTimeout(() => {
          if (codeStatus.textContent === 'Invalid access code.') codeStatus.textContent = '';
        }, 2200);
      }
    };
    if (codeBtn) {
      codeBtn.addEventListener('click', submitCode);
    }
    if (codeInput) {
      codeInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          submitCode();
        }
      });
    }

    const btnSecretRetry = document.getElementById('btn-secret-retry');
    const btnSecretMenu = document.getElementById('btn-secret-menu');
    if (btnSecretRetry) {
      btnSecretRetry.addEventListener('click', () => this._launchSecretLevel());
    }
    if (btnSecretMenu) {
      btnSecretMenu.addEventListener('click', () => this.openModeSelect());
    }
  }

  _launchSecretLevel() {
    this.sound.init();
    this.selectedMap = 'gauntlet';
    this._applyMapTheme(MAPS.gauntlet);
    this.hud.setSelectedMap('gauntlet');
    this._debugLaunchActive = true;
    this._secretModeActive = true;
    this._secretFinished = false;
    this.course.setDebugFinish(null);
    this.course.setChunkLock(null);
    this.course.setSecretMode(true);
    this.startRun(!this.touch.isMobile, true);
  }

  _bindAdvancedChunkSelector() {
    const btnAdv = document.getElementById('btn-advanced-toggle');
    const panel = document.getElementById('advanced-chunk-panel');
    const btnAll = document.getElementById('btn-chunk-all');
    const downGrid = document.getElementById('adv-downhill-grid');
    const surfGrid = document.getElementById('adv-surf-grid');
    const badge = document.getElementById('gauntlet-mode-badge');
    if (!btnAdv || !panel || !btnAll || !downGrid || !surfGrid) return;

    btnAdv.addEventListener('click', () => {
      const open = panel.classList.toggle('hidden') === false;
      btnAdv.classList.toggle('active', open);
    });

    const applyChunkLock = (lock) => {
      this.course.setChunkLock(lock);
      btnAll.classList.toggle('active', !lock);
      panel.querySelectorAll('.chunk-pill[data-kind]').forEach((el) => {
        const match =
          lock &&
          el.dataset.kind === lock.kind &&
          Number(el.dataset.idx) === lock.themeIdx;
        el.classList.toggle('active', Boolean(match));
      });
      if (badge) {
        if (!lock) {
          badge.textContent = 'STAGE RUN · ALL CHUNKS';
        } else {
          const list = lock.kind === 'downhill' ? GAUNTLET_CHUNKS.downhill : GAUNTLET_CHUNKS.surf;
          const entry = list[lock.themeIdx];
          badge.textContent = `TEST · ${entry ? entry.name : 'CHUNK'}`;
        }
      }
      // Refresh live 3D menu preview immediately!
      this.terrain.reset();
      this.course.reset();
      this.course.update(0, 0);
      this.terrain.update(0);
      this.physics.reset(this.selectedRider);
      this.rider.update(this.physics, 0.016);
      if (this.graphicsMode !== 'classic' && MAPS[this.selectedMap]?.mode === 'staged') {
        this._updateStageLighting(1, true);
      }
    };

    const makePill = (kind, item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `chunk-pill ${kind}`;
      btn.dataset.kind = kind;
      btn.dataset.idx = String(item.idx);
      btn.title = item.desc || item.name;
      btn.textContent = `${item.icon} ${item.name}`;
      btn.addEventListener('click', () => applyChunkLock({ kind, themeIdx: item.idx }));
      return btn;
    };

    downGrid.innerHTML = '';
    for (const item of GAUNTLET_CHUNKS.downhill) {
      downGrid.appendChild(makePill('downhill', item));
    }
    surfGrid.innerHTML = '';
    for (const item of GAUNTLET_CHUNKS.surf) {
      surfGrid.appendChild(makePill('surf', item));
    }

    btnAll.addEventListener('click', () => applyChunkLock(null));
  }

  _syncModeButton(isMobile) {
    const btnMode = document.getElementById('btn-mode-toggle');
    if (btnMode) {
      btnMode.textContent = isMobile ? '📱 TOUCH MODE' : '⌨️ DESKTOP MODE';
    }
  }

  _applyMobilePerformanceTuning() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const rMaxDpr = this.touch.isMobile ? 1.25 : 1.5;
    const cMaxDpr = this.touch.isMobile ? 1.25 : (this.graphicsMode === 'enhanced' ? 1.25 : 1.5);
    const rDpr = Math.min(window.devicePixelRatio || 1, rMaxDpr);
    const cDpr = Math.min(window.devicePixelRatio || 1, cMaxDpr);
    if (this.renderer) {
      this.renderer.setPixelRatio(rDpr);
    }
    if (this.composer) {
      this.composer.setPixelRatio(cDpr);
      this.composer.setSize(w, h);
    }
    if (this.gtaoPass) {
      this.gtaoPass.setSize(Math.max(1, Math.round(w * 0.45)), Math.max(1, Math.round(h * 0.45)));
      this.gtaoPass.enabled = !this.touch.isMobile && this.graphicsMode === 'enhanced' && this._govStep < 1;
    }
    if (this.godRaysPass) {
      this.godRaysPass.enabled = !this.touch.isMobile && this.graphicsMode === 'enhanced' && this._govStep < 2;
    }
    if (this.bloomPass) {
      this.bloomPass.setSize(w, h);
    }
    if (this.sunLight && this.sunLight.shadow && this.graphicsMode !== 'super' && this.graphicsMode !== 'extreme') {
      const targetShadow = this.touch.isMobile ? 512 : (this._govStep >= 2 ? 512 : 1024);
      if (this.sunLight.shadow.mapSize.width !== targetShadow) {
        this.sunLight.shadow.mapSize.set(targetShadow, targetShadow);
        if (this.sunLight.shadow.map) {
          this.sunLight.shadow.map.dispose();
          this.sunLight.shadow.map = null;
        }
      }
    }
    if (this.superPipeline && this.superPipeline.active) {
      this.superPipeline.resize(w, h, this.touch.isMobile);
    }
    if (this.extremePipeline && this.extremePipeline.active) {
      this.extremePipeline.resize(w, h, this.touch.isMobile);
    }
  }

  _requestPointerLock() {
    if (this.touch.isMobile) return;
    try {
      if (this.canvas.requestPointerLock) {
        const res = this.canvas.requestPointerLock();
        if (res && typeof res.catch === 'function') {
          res.catch(() => {});
        }
      }
    } catch {
      // gracefully fall back to keyboard / drag steering
    }
  }

  _exitPointerLock() {
    try {
      if (document.pointerLockElement && document.exitPointerLock) {
        document.exitPointerLock();
      }
    } catch {
      // ignore
    }
  }

  startRun(tryLock = false, skipIntro = false) {
    this.sound.init();
    this.keys.clear();
    this.mouseDeltaX = 0;
    this.jumpQueued = false;

    // Solo run always clears race configuration for 100% original endless behavior
    this._clearRaceState();

    this.terrain.reset();
    this.course.reset();
    this.particles.reset();

    // Update course timeline BEFORE terrain so cliff chasms align cleanly from frame 0!
    this.course.update(0, 0);
    this.terrain.update(0);

    this.physics.reset(this.selectedRider);
    this.physics.scenicMode = Boolean(this._secretModeActive);
    this.physics.disableAirFlips = Boolean(this._secretModeActive);
    this._secretFinished = false;
    this.superPipeline?.resetTemporalHistory();
    this.extremePipeline?.resetTemporalHistory();
    this.rider.setRiderType(this.selectedRider);
    this.rider.clearRingTrick();
    this.rider.update(this.physics, 0.016);

    // Reset roaring avalanche behind the rider & trigger dramatic look-back intro (disabled completely in secret scenic mode!)
    if (this._secretModeActive) {
      if (this.avalanche) this.avalanche.setVisible(false);
      this.avalancheProximity = 0;
      this._finishAvalancheIntro();
      this.camPos.set(this.physics.pos.x, this.physics.pos.y + 4.8, this.physics.pos.z + 11.5);
      this.camLookAt.set(this.physics.pos.x, this.physics.pos.y + 0.5, this.physics.pos.z - 22);
    } else {
      if (this.avalanche) {
        this.avalanche.setVisible(true);
        this.avalanche.reset(this.physics.pos.z, skipIntro ? 54 : 34);
        this.avalanche.update(0.016, this.physics.pos, 0, { isIntro: !skipIntro });
      }
      if (skipIntro) {
        this._finishAvalancheIntro();
        this.camPos.set(this.physics.pos.x, this.physics.pos.y + 4.8, this.physics.pos.z + 11.5);
        this.camLookAt.set(this.physics.pos.x, this.physics.pos.y + 0.5, this.physics.pos.z - 22);
      } else {
        this._startAvalancheIntro(2.4, false);
        // Snap camera to initial look-back shot cleanly
        const soloAvPos = this.avalanche ? this.avalanche.getPosition() : null;
        this.camPos.set(this.physics.pos.x + 3.6, this.physics.pos.y + 2.6, this.physics.pos.z - 10.5);
        this.camLookAt.set(
          soloAvPos ? soloAvPos.x : this.physics.pos.x,
          soloAvPos ? soloAvPos.y + 6.2 : this.physics.pos.y + 10.5,
          soloAvPos ? soloAvPos.z - 4.0 : this.physics.pos.z + 30.0
        );
      }
    }
    this.camRoll = 0;
    this.camImpactDip = 0;
    this.camImpactVel = 0;
    this.camShakeTime = 0;
    this.camShakeMag = 0;
    if (this.graphicsMode !== 'classic' && MAPS[this.selectedMap]?.mode === 'staged') {
      this._updateStageLighting(1, true);
    }

    this.gameState = 'playing';
    this.touch.resetStick();
    this.touch.setPlaying(true);
    this.hud.showScreen('playing');
    this.hud.setSelectedMap(this.selectedMap);
    this.hud.setSelectedRider(this.selectedRider);
    const mapTitle = MAPS[this.selectedMap].name;
    const lock = this.course.chunkLock;
    const lockName = lock
      ? (lock.kind === 'downhill'
          ? GAUNTLET_CHUNKS.downhill[lock.themeIdx]?.name
          : GAUNTLET_CHUNKS.surf[lock.themeIdx]?.name) || 'TEST CHUNK'
      : null;
    this.hud.pushToast(
      this._secretModeActive
        ? '♥ WELCOME TO JORDYN\'S SKYLINE · TAKE IT SLOW ♥'
        : lockName
        ? `TEST · ${lockName}`
        : this.touch.isMobile
        ? `${mapTitle} · HOLD & SLIDE!`
        : `${mapTitle} · DROP IN!`,
      this._secretModeActive || lockName ? 'gold' : 'cyan'
    );

    if (tryLock && !this.touch.isMobile) {
      this._requestPointerLock();
    }
  }

  pauseGame() {
    this.gameState = 'paused';
    this.touch.setPlaying(false);
    this._exitPointerLock();
    this.hud.setAvalancheIntro(false);
    this.hud.setPauseContext({
      isMultiplayer: Boolean(this.raceActive),
      isDebug: Boolean(this._debugLaunchActive),
    });
    this.hud.showScreen('paused');
  }

  resumeGame() {
    this.gameState = 'playing';
    this.touch.setPlaying(true);
    this.hud.showScreen('playing');
    if (!this.touch.isMobile) {
      this._requestPointerLock();
    }
  }

  returnToMenu() {
    this._exitPointerLock();
    this._finishAvalancheIntro();
    this._clearRaceState();
    this._clearDebugLocks();
    clearTimeout(this._crashTimer);
    this._crashTimer = null;
    this.gameState = 'menu';
    this.touch.setPlaying(false);
    this.terrain.reset();
    this.course.reset();
    this.particles.reset();
    this.course.update(0, 0);
    this.terrain.update(0);
    this.physics.reset(this.selectedRider);
    this.superPipeline?.resetTemporalHistory();
    this.extremePipeline?.resetTemporalHistory();
    this.rider.setRiderType(this.selectedRider);
    if (this.avalanche) {
      this.avalanche.reset(this.physics.pos.z, 46);
      this.avalanche.update(0.016, this.physics.pos, 0, { isIntro: false });
    }
    this.camImpactDip = 0;
    this.camImpactVel = 0;
    this.camShakeTime = 0;
    this.camShakeMag = 0;
    if (this.graphicsMode !== 'classic' && MAPS[this.selectedMap]?.mode === 'staged') {
      this._updateStageLighting(1, true);
    }
    this.hud.showScreen('menu');
  }

  _readInput() {
    const touchActive = this.touch.stickTouchId !== null;
    const touchLookActive = this.touch.isLookActive;
    const touchLookDeltaX = this.touch.consumeLookDeltaX();
    const touchX = this.touch.axisX;
    const touchY = this.touch.axisY;
    const touchJump = this.touch.consumeJump();

    const input = {
      left: this.keys.has('KeyA') || (touchActive && touchX < -0.2),
      right: this.keys.has('KeyD') || (touchActive && touchX > 0.2),
      forward: this.keys.has('KeyW') || this.keys.has('ArrowUp') || (touchActive && touchY > 0.35),
      back: this.keys.has('KeyS') || this.keys.has('ArrowDown') || (touchActive && touchY < -0.35),
      turnLeft: this.keys.has('ArrowLeft') || this.keys.has('KeyQ'),
      turnRight: this.keys.has('ArrowRight') || this.keys.has('KeyE'),
      jump: this.keys.has('Space') || this.touch.popHeld,
      jumpPressed: this.jumpQueued || touchJump,
      grab:
        this.keys.has('ShiftLeft') ||
        this.keys.has('ShiftRight') ||
        this.keys.has('KeyF') ||
        this.mouseButtons.has(2) ||
        this.touch.tuckHeld ||
        this.touch.grabHeld,
      tuck:
        this.keys.has('ShiftLeft') ||
        this.keys.has('ShiftRight') ||
        this.touch.tuckHeld ||
        (touchActive && touchY > 0.55),
      mouseDeltaX: this.mouseDeltaX + touchLookDeltaX,
      mouseDrag: this.mouseButtons.has(0),
      pointerLocked: this.pointerLocked,
      touchActive,
      touchLookActive,
      touchX,
      touchY,
      isMobile: this.touch.isMobile,
    };

    // Consume single-step deltas
    this.mouseDeltaX = 0;
    this.jumpQueued = false;
    return input;
  }

  _updateCamera(dt) {
    if (this.gameState === 'mode_select' || this.gameState === 'debug' || this.gameState === 'menu' || this.gameState === 'mp_lobby') {
      // Cinematic slow orbit around the rider overlooking the alpine surf valley!
      this.menuOrbitAngle += dt * 0.22;
      const p = this.physics.pos;
      const ox = Math.sin(this.menuOrbitAngle) * 7.5;
      const oz = Math.cos(this.menuOrbitAngle) * 7.5 + 3.5;
      this.camera.position.set(p.x + ox, p.y + 3.4, p.z + oz);
      this.camera.lookAt(p.x, p.y + 0.4, p.z - 14);
      this.camera.fov += (60 - this.camera.fov) * Math.min(1, dt * 4);
      this.camera.updateProjectionMatrix();
      return;
    }

    const p = this.physics.pos;
    const speed = this.physics.speed;

    // Dramatic start-of-run look-back at the oncoming blocky avalanche, then 180° swing into chase cam!
    if (this.gameState === 'playing' && this.avalancheIntroTimer > 0 && this.avalancheIntroDuration > 0) {
      const progress = 1 - Math.max(0, this.avalancheIntroTimer) / this.avalancheIntroDuration;
      const avPos = this.avalanche ? this.avalanche.getPosition() : null;
      const backTargetX = avPos ? avPos.x : p.x;
      const backTargetY = avPos ? avPos.y + 6.2 : p.y + 10.5;
      const backTargetZ = avPos ? avPos.z - 4.0 : p.z + 30.0;

      // Tight, heroic 3/4 front-low angle slightly ahead & beside the rider, framing past their shoulder
      const frontX = p.x + 3.6;
      const frontY = p.y + 2.6;
      const frontZ = p.z - 10.5;

      // Subtle push-in & low heroic tilt end-state at end of hold phase (continuous into whip)
      const holdEndX = frontX - 0.55;
      const holdEndY = frontY - 0.32;
      const holdEndZ = frontZ + 1.35;

      // Exact normal chase cam target at start of run (speed ~ 0, camYaw = 0)
      const chaseX = p.x;
      const chaseZ = p.z + 9.2;
      const chaseY = Math.max(p.y + 3.8, this.terrain.getHeight(chaseX, chaseZ) + 1.8);

      const lookDownX = p.x;
      const lookDownY = p.y - 1.6;
      const lookDownZ = p.z - 22;

      const HOLD_END = 0.54;
      let whipEase = 0;
      let rumbleShake = 0;

      if (progress < HOLD_END) {
        const holdT = progress / HOLD_END;
        const holdEase = holdT * holdT * (3 - 2 * holdT);
        // Subtle dramatic push-in & low tilt as the blocky avalanche rushes closer (34m -> ~23m)
        const cx = frontX + (holdEndX - frontX) * holdEase;
        const cz = frontZ + (holdEndZ - frontZ) * holdEase;
        const cy = Math.max(
          frontY + (holdEndY - frontY) * holdEase,
          this.terrain.getHeight(cx, cz) + 1.35
        );
        this.camPos.set(cx, cy, cz);
        this.camera.position.copy(this.camPos);
        this.camLookAt.set(backTargetX, backTargetY, backTargetZ);
        rumbleShake = 0.065 + holdT * 0.095;
      } else {
        const raw = Math.min(1, (progress - HOLD_END) / (1 - HOLD_END));
        whipEase = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
        const arcSin = Math.sin(whipEase * Math.PI);
        const arcSide = arcSin * 7.6;
        const arcLift = arcSin * 1.45;
        const cx = holdEndX + (chaseX - holdEndX) * whipEase + arcSide;
        const cz = holdEndZ + (chaseZ - holdEndZ) * whipEase;
        const cy = Math.max(
          holdEndY + (chaseY - holdEndY) * whipEase + arcLift,
          this.terrain.getHeight(cx, cz) + 1.5
        );
        this.camPos.set(cx, cy, cz);
        this.camera.position.copy(this.camPos);
        this.camLookAt.set(
          backTargetX + (lookDownX - backTargetX) * whipEase,
          backTargetY + (lookDownY - backTargetY) * whipEase,
          backTargetZ + (lookDownZ - backTargetZ) * whipEase
        );
        rumbleShake = 0.16 * (1 - whipEase);
      }

      // Dramatic subtle avalanche rumble shake during intro
      if (rumbleShake > 0.001) {
        const tNow = performance.now();
        this.camera.position.x += Math.sin(tNow * 0.053) * rumbleShake;
        this.camera.position.y += Math.cos(tNow * 0.071) * rumbleShake * 0.72;
      }
      this.camera.lookAt(this.camLookAt);

      // Clean FOV transition (66° -> 64° on desktop, 84° -> 82° on narrow portrait phones)
      const endFov = this.camera.aspect < 0.85 ? 82 : 64;
      const startFov = endFov + 2;
      const introFov = progress < HOLD_END ? startFov : startFov + (endFov - startFov) * whipEase;
      if (Math.abs(this.camera.fov - introFov) > 0.02) {
        this.camera.fov = introFov;
        this.camera.updateProjectionMatrix();
      }
      return;
    }

    // Follow camera tracks CS-surf aim (yaw) tightly for authentic 1:1 Source surfing feel!
    const velYaw = Math.atan2(-this.physics.vel.x, -this.physics.vel.z);
    let camYaw = this.physics.yaw;
    if (this.physics.state === 'AIRBORNE') {
      const wrappedYaw = Math.atan2(Math.sin(this.physics.yaw), Math.cos(this.physics.yaw));
      camYaw =
        Math.abs(this.physics.trickSpinAccum) > 1.5
          ? velYaw
          : wrappedYaw * 0.9 + velYaw * 0.1;
    } else if (this.physics.state === 'GRINDING') {
      camYaw = this.physics.railYaw * 0.85 + velYaw * 0.15;
    } else if (this.physics.state === 'SURFING') {
      camYaw = this.physics.yaw * 0.92 + velYaw * 0.08;
    } else {
      camYaw = this.physics.yaw * 0.78 + velYaw * 0.22;
    }

    const followDist = 9.2 + Math.min(3.8, speed * 0.045) - (this.physics.state === 'GRINDING' ? 0.6 : 0);
    const followHeight =
      this.physics.state === 'GRINDING'
        ? 3.35
        : 3.8 + (this.physics.state === 'SURFING' ? 0.5 : 0);

    const desiredPos = this._camDesiredPos.set(
      p.x + Math.sin(camYaw) * followDist,
      p.y + followHeight,
      p.z + Math.cos(camYaw) * followDist
    );

    // Keep camera above terrain snow
    const camGround = this.terrain.getHeight(desiredPos.x, desiredPos.z) + 1.8;
    if (desiredPos.y < camGround) desiredPos.y = camGround;

    const posLerp = 1 - Math.exp(-10.5 * dt);
    this.camPos.lerp(desiredPos, posLerp);

    // Look ahead down the slope along view heading
    const desiredLook = this._camDesiredLook.set(
      p.x - Math.sin(camYaw) * 22,
      p.y - 1.6,
      p.z - Math.cos(camYaw) * 22
    );
    const lookLerp = 1 - Math.exp(-13.5 * dt);
    this.camLookAt.lerp(desiredLook, lookLerp);

    this.camera.position.copy(this.camPos);

    // Enhanced / Super gentle landing dip & micro-shake on rail locks / ring boosts
    if (this.graphicsMode !== 'classic') {
      const springK = 140;
      const damp = 15;
      const accel = -springK * this.camImpactDip - damp * this.camImpactVel;
      this.camImpactVel += accel * dt;
      this.camImpactDip += this.camImpactVel * dt;
      this.camera.position.y -= Math.max(-0.22, Math.min(0.42, this.camImpactDip));

      if (this.camShakeTime > 0) {
        this.camShakeTime = Math.max(0, this.camShakeTime - dt);
        this.camShakePhase += dt * 58;
        const fade = this.camShakeTime / this.camShakeDuration;
        const mag = this.camShakeMag * fade;
        this.camera.position.x += Math.sin(this.camShakePhase * 1.13) * mag;
        this.camera.position.y += Math.cos(this.camShakePhase * 1.47) * mag * 0.72;
        if (this.camShakeTime === 0) this.camShakeMag = 0;
      }
    }

    this.camera.lookAt(this.camLookAt);

    // Dynamic subtle camera bank roll when carving & locking onto CS surf walls!
    const targetRoll =
      this.physics.state === 'GRINDING'
        ? 0
        : this.physics.state === 'SURFING'
        ? this.physics.surfFaceSide * 0.095
        : -this.physics.carveLean * 0.045;
    this.camRoll += (targetRoll - this.camRoll) * Math.min(1, dt * 7);
    this.camera.rotation.z += this.camRoll;

    // Speed-driven dynamic FOV warp (widen vertical FOV on narrow portrait phones so the valley stays wide!)
    const baseFov = this.camera.aspect < 0.85 ? 82 : 64;
    const targetFov = baseFov + Math.min(20, Math.max(0, (speed - 18) * 0.42));
    const prevFov = this.camera.fov;
    this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, dt * 6);
    if (Math.abs(this.camera.fov - prevFov) > 0.001) {
      this.camera.updateProjectionMatrix();
    }
  }

  _updateEnvironment(nowMs) {
    const p = this.physics.pos;
    const tSec = nowMs * 0.001;
    this._skyTime = tSec;
    this.skyDome.position.copy(p);
    if (this.skyMat) {
      this.skyMat.uniforms.uTime.value = tSec;
    }

    if (this.auroraMesh && this.auroraMesh.visible) {
      this.auroraMesh.position.set(p.x, p.y + 115, p.z - 290);
      this.auroraMat.uniforms.uTime.value = tSec;
    }

    // Keep directional sun & shadow frustum locked onto rider
    this.sunLight.position.set(p.x + 65, p.y + 85, p.z + 35);
    this.sunLight.target.position.set(p.x, p.y - 10, p.z - 35);
    this.sunLight.target.updateMatrixWorld();
  }

  _loop(now) {
    requestAnimationFrame((t) => this._loop(t));

    const frameDt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;

    if (this.gameState === 'playing') {
      const input = this._readInput();
      const nowWall = this._raceNowMs();
      const countdownActive = this.raceActive && nowWall < this.raceStartAtMs;
      const soloIntroActive = !this.raceActive && this.avalancheIntroTimer > 0;

      if (this.avalancheIntroTimer > 0) {
        this.avalancheIntroTimer = Math.max(0, this.avalancheIntroTimer - frameDt);
        if (this.avalancheIntroTimer <= 0) {
          this._finishAvalancheIntro();
        }
      }

      if (countdownActive || soloIntroActive) {
        if (countdownActive) {
          const secsLeft = Math.ceil((this.raceStartAtMs - nowWall) / 1000);
          const label = String(Math.max(1, Math.min(3, secsLeft)));
          this.hud.updateRaceCountdown(label, label);
        }
        this.accumulator = 0;
      } else {
        if (this.raceActive) {
          if (nowWall < this._goBannerUntilMs) {
            this.hud.updateRaceCountdown('GO!', 'GO!');
          } else {
            this.hud.updateRaceCountdown(null);
          }
        }
        this.accumulator += frameDt;

        // Distribute mouseDeltaX cleanly across physics substeps
        const steps = Math.max(1, Math.floor(this.accumulator / this.fixedDt));
        const perStepMouse = input.mouseDeltaX / steps;

        const subInput = this._subInput;
        subInput.left = input.left;
        subInput.right = input.right;
        subInput.forward = input.forward;
        subInput.back = input.back;
        subInput.turnLeft = input.turnLeft;
        subInput.turnRight = input.turnRight;
        subInput.jump = input.jump;
        subInput.grab = input.grab;
        subInput.tuck = input.tuck;
        subInput.mouseDeltaX = perStepMouse;
        subInput.mouseDrag = input.mouseDrag;
        subInput.pointerLocked = input.pointerLocked;
        subInput.touchActive = input.touchActive;
        subInput.touchX = input.touchX;
        subInput.touchY = input.touchY;
        subInput.isMobile = input.isMobile;

        let stepIdx = 0;
        while (this.accumulator >= this.fixedDt) {
          subInput.jumpPressed = stepIdx === 0 && input.jumpPressed;
          this.physics.step(this.fixedDt, subInput);
          this.accumulator -= this.fixedDt;
          stepIdx++;
        }
      }

      // Update course timeline BEFORE terrain streaming so variable-length chasms align cleanly!
      this.course.update(this.physics.pos.z, frameDt);
      this.terrain.update(this.physics.pos.z);

      // Smoothly transition snowfall weather, time-of-day mood & subtle snow fog density per chunk!
      const weather = this.course.getWeatherAtZ(this.physics.pos.z);
      this.particles.setWeather(weather);
      const moodFogMul = this._updateStageLighting(frameDt, false) || 1.0;
      const baseFog = MAPS[this.selectedMap].sky.fogDensity * moodFogMul;
      const superFogScale = (this.graphicsMode === 'super' || this.graphicsMode === 'extreme') ? 0.08 : 1.0;
      const targetFog =
        (weather === 'medium' ? baseFog * 1.48 : weather === 'light' ? baseFog * 1.15 : baseFog * 0.85) * superFogScale;
      this.scene.fog.density += (targetFog - this.scene.fog.density) * Math.min(1, frameDt * 0.8);

      this.rider.update(this.physics, frameDt);
      this.particles.update(this.physics, frameDt);
      if (this._secretModeActive) {
        this.avalancheProximity = 0;
        // Delicate rose-pink & warm-gold shimmer trail low behind the board (never obscuring the rider)
        if (this.physics.speed > 6 && Math.random() < 0.14) {
          this.particles.burst(
            { x: this.physics.pos.x, y: this.physics.pos.y - 0.65, z: this.physics.pos.z + 0.6 },
            1,
            Math.random() < 0.55 ? 0xff9ec7 : 0xffd875,
            1.6
          );
        }
        // Scenic finish plaza arrival -> trigger pastel fireworks & sweet completion card!
        if (
          !this._secretFinished &&
          this.course.finishZ !== null &&
          this.physics.pos.z <= this.course.finishZ
        ) {
          this._secretFinished = true;
          this.course.triggerSecretCelebration();
          this.sound.playTrickBanked(2.8);
          this.particles.burst(this.physics.pos, 40, 0xff7eb6, 13);
          this.particles.burst(this.physics.pos, 32, 0xffd166, 11);
          this._exitPointerLock();
          this.touch.setPlaying(false);
          this.gameState = 'secret_finish';
          this.hud.showScreen('secret_finish');
        }
      } else if (this.avalanche) {
        if (this.sunLight && this.sunLight.target) {
          this._avSunDir
            .subVectors(this.sunLight.position, this.sunLight.target.position)
            .normalize();
        }
        const avInfo = this.avalanche.update(frameDt, this.physics.pos, this.physics.speed, {
          isIntro: countdownActive || soloIntroActive,
          isCrashed: this.physics.crashed,
          isPaused: false,
          cameraPos: this.camera.position,
          sunDir: this._avSunDir,
          fogColor: this.scene.fog ? this.scene.fog.color : null,
        });
        this.avalancheProximity = avInfo ? avInfo.intensity : 0;
        if (!countdownActive && !soloIntroActive && this.avalancheProximity > 0.62 && this.camShakeTime <= 0) {
          this.camShakeMag = Math.max(this.camShakeMag, (this.avalancheProximity - 0.62) * 0.16);
          this.camShakeTime = 0.08;
          this.camShakeDuration = 0.08;
        }
      }
      this.hud.update(this.physics, input, this.course.getCurrentStageInfo(this.physics.pos.z));
      this.sound.updateContinuous(
        this.physics,
        !countdownActive && !soloIntroActive,
        this.avalancheProximity,
        countdownActive || soloIntroActive
      );

      if (this.raceActive) {
        if (this.raceFinishZ === null) {
          this.raceFinishZ = this.course.getFinishZ();
        }
        // Finish line detection!
        if (
          !this.raceFinished &&
          !countdownActive &&
          this.raceFinishZ !== null &&
          this.physics.pos.z <= this.raceFinishZ
        ) {
          this.raceFinished = true;
          this.raceFinishTimeMs = Math.max(0, nowWall - this.raceStartAtMs);
          this.raceRespawning = false;
          clearTimeout(this._raceRespawnTimer);
          this._raceRespawnTimer = null;
          this.hud.setRaceRespawning(false);
          this.hud.updateRaceCountdown(null);
          this.mp.sendFinished(this.raceFinishTimeMs);
          this.hud.setRaceDrafting(false, 0);
          this.sound.playTrickBanked(2.5);
          this.particles.burst(this.physics.pos, 42, 0xffbe3b, 15);
          this.particles.burst(this.physics.pos, 32, 0x4dffb8, 13);
          this._exitPointerLock();
          this.touch.setPlaying(false);
          this.gameState = 'mp_finish';
          const rankings = this._computeRaceRankings();
          this.hud.updateRaceProgress(rankings, this.mp.selfId);
          this.hud.renderMpFinish({ rankings, selfId: this.mp.selfId, isHost: this.mp.isHost });
          this.hud.showScreen('mp_finish');
        }

        const rankings = this._computeRaceRankings();
        if (!this.raceFinished && !countdownActive && this.itemSystem) {
          const selfIdx = rankings.findIndex((p) => p.id === this.mp.selfId);
          const myPlace = selfIdx >= 0 ? selfIdx + 1 : 1;
          const totalRacers = Math.max(1, rankings.length);
          const remoteList = this._buildRemoteRidersList();

          let isDrafting = false;
          let draftStrength = 0;
          const itemCallbacks = this._buildRaceItemCallbacks((active, strength) => {
            isDrafting = active;
            draftStrength = strength;
          });
          this.itemSystem.update(frameDt, this.physics, remoteList, myPlace, totalRacers, itemCallbacks);

          if (isDrafting) {
            this.physics.applyDraftBoost(frameDt, draftStrength);
          }
          this.hud.setRaceDrafting(isDrafting, this.itemSystem.getDraftCharge());

          // Mild Mario Kart catch-up boost when trailing leader by > 60m
          if (myPlace > 1 && remoteList.length > 0) {
            let leaderZ = this.physics.pos.z;
            for (const r of remoteList) {
              if (r.z < leaderZ) leaderZ = r.z;
            }
            const gap = this.physics.pos.z - leaderZ;
            if (gap > 60) {
              this.physics.applyDraftBoost(frameDt, Math.min(0.45, (gap - 60) / 360));
            }
          }

          this.physics.setShielded(this.itemSystem.isShielded());
          this.hud.setRaceItem(this.itemSystem.getHeldItem(), this.touch.isMobile);
          if (this.physics.isRocketActive?.() && Math.random() < 0.65) {
            this.particles.burst(this.physics.pos, 5, Math.random() < 0.5 ? 0xffae2b : 0xff4d3b, 9);
          }
        }

        // Host-authoritative AI Bot tick & relay
        if (this.mp.isHost && this.botController && this.mp.botCount > 0) {
          this._tickHostBots(frameDt, nowWall);
        }

        this.mp.sendState(this._buildLocalSnapshot());
        this.remoteRiders.update(frameDt);
        this.hud.updateRaceProgress(rankings, this.mp.selfId);
      }
    } else {
      this.sound.updateContinuous(this.physics, false);
      if (this.gameState === 'mode_select' || this.gameState === 'debug' || this.gameState === 'menu' || this.gameState === 'mp_lobby') {
        this.rider.update(this.physics, frameDt);
        this.particles.update(this.physics, frameDt);
        if (this.avalanche) {
          this.avalanche.update(frameDt, this.physics.pos, 0, {
            isIntro: false,
            isPaused: false,
            sunDir: this._avSunDir,
            fogColor: this.scene.fog ? this.scene.fog.color : null,
          });
        }
      } else if (this.gameState === 'crashed') {
        if (this.avalanche) {
          this.avalanche.update(frameDt, this.physics.pos, 0, {
            isCrashed: true,
            cameraPos: this.camera.position,
            sunDir: this._avSunDir,
            fogColor: this.scene.fog ? this.scene.fog.color : null,
          });
        }
      } else if (this.gameState === 'paused' && this.raceActive) {
        // Keep host AI bots, remote riders & snapshots alive while paused in Multiplayer!
        if (this.mp.isHost && this.botController && this.mp.botCount > 0) {
          this._tickHostBots(frameDt, this._raceNowMs());
        }
        this.mp.sendState(this._buildLocalSnapshot());
        this.remoteRiders.update(frameDt);
        this.hud.updateRaceProgress(this._computeRaceRankings(), this.mp.selfId);
      } else if (this.gameState === 'secret_finish') {
        this.course.update(this.physics.pos.z, frameDt);
        this.particles.update(this.physics, frameDt);
      } else if (this.gameState === 'mp_finish' && this.raceActive) {
        if (this.mp.isHost && this.botController && this.mp.botCount > 0) {
          this._tickHostBots(frameDt, this._raceNowMs());
        }
        this.mp.sendState(this._buildLocalSnapshot());
        this.remoteRiders.update(frameDt);
        const rankings = this._computeRaceRankings();
        this.hud.updateRaceProgress(rankings, this.mp.selfId);
        if (now - this._lastFinishRenderMs > 250) {
          this._lastFinishRenderMs = now;
          this.hud.renderMpFinish({ rankings, selfId: this.mp.selfId, isHost: this.mp.isHost });
        }
      }
    }

    this._updateCamera(frameDt);
    this._updateEnvironment(now);
    this._tickFpsGovernor(frameDt);
    if (this.graphicsMode !== 'classic' && this.volumetrics) {
      this.volumetrics.update(this.physics.pos, frameDt);
    }
    if (this.graphicsMode === 'extreme' && this.extremePipeline && this.extremePipeline.active) {
      this.extremePipeline.updateRiderContactShadow(this.physics, this.terrain, this.course);
      this.extremePipeline.render({
        nowSec: this._skyTime,
        sunDir: this._curSunDir,
        topColor: this.skyMat ? this.skyMat.uniforms.topColor.value : this.scene.background,
        midColor: this.skyMat ? this.skyMat.uniforms.midColor.value : this.scene.fog.color,
        horizonColor: this.skyMat ? this.skyMat.uniforms.horizonColor.value : this.scene.fog.color,
        zenithColor: this.skyMat ? this.skyMat.uniforms.topColor.value : this.scene.background,
        sunColor: this.sunLight.color,
        refHeight: this.physics.pos.y,
        fogDensity: MAPS[this.selectedMap]?.sky?.fogDensity || 0.0024,
        godRayIntensity: this._godRayBaseIntensity,
        playerPos: this.physics.pos,
        terrain: this.terrain,
        course: this.course,
      });
    } else if (this.graphicsMode === 'super' && this.superPipeline && this.superPipeline.active) {
      this.superPipeline.updateRiderContactShadow(this.physics, this.terrain, this.course);
      this.superPipeline.render({
        nowSec: this._skyTime,
        sunDir: this._curSunDir,
        horizonColor: this.scene.fog.color,
        zenithColor: this.skyMat ? this.skyMat.uniforms.topColor.value : this.scene.background,
        sunColor: this.sunLight.color,
        refHeight: this.physics.pos.y,
        fogDensity: MAPS[this.selectedMap]?.sky?.fogDensity || 0.0024,
        godRayIntensity: this._godRayBaseIntensity,
      });
    } else if (!this.touch.isMobile && this.graphicsMode === 'enhanced' && this.composer) {
      if (this.godRaysPass && this.godRaysPass.enabled) {
        updateGodRaysUniforms(
          this.godRaysPass,
          this.camera,
          this._curSunDir,
          this.sunLight.color,
          this._godRayBaseIntensity,
          this._skyTime
        );
      }
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }
}

const bootGame = () => new AlpineSurfGame();
if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', bootGame);
} else {
  bootGame();
}
