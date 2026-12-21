import * as THREE from 'three';
import { MAPS, GAUNTLET_CHUNKS } from './config.js';
import { AlpineTerrain } from './world/Terrain.js';
import { SurfCourse } from './world/SurfCourse.js';
import { SurfPhysics } from './physics/SurfPhysics.js';
import { RiderMesh } from './entities/RiderMesh.js';
import { ParticleSystem } from './vfx/Particles.js';
import { SoundEngine } from './audio/SoundEngine.js';
import { HUD } from './ui/HUD.js';
import { TouchController } from './input/TouchController.js';

class AlpineSurfGame {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.gameState = 'menu'; // 'menu' | 'playing' | 'paused' | 'crashed'
    this.selectedRider = 'snowboard';
    this.selectedMap = 'gauntlet';

    // Mobile / Touch controller (auto-detects phone/tablet + activates on first touch)
    this.touch = new TouchController(this.canvas, (isMobile) => {
      this._applyMobilePerformanceTuning();
      this._syncModeButton(isMobile);
    });

    this._initRendererAndScene();
    this._initLightingAndSky();

    // Core subsystems
    this.terrain = new AlpineTerrain(this.scene);
    this.course = new SurfCourse(this.scene, this.terrain);
    this.physics = new SurfPhysics(this.terrain, this.course);
    this.rider = new RiderMesh(this.scene);
    this.particles = new ParticleSystem(this.scene);
    this.sound = new SoundEngine();
    this.hud = new HUD();

    // Input state
    this.keys = new Set();
    this.mouseButtons = new Set();
    this.mouseDeltaX = 0;
    this.jumpQueued = false;
    this.pointerLocked = false;

    // Camera state
    this.camPos = new THREE.Vector3(0, 12, 16);
    this.camLookAt = new THREE.Vector3(0, 0, -25);
    this.camRoll = 0;
    this.menuOrbitAngle = 0;

    // Physics event hooks -> VFX, Audio, & HUD toasts
    this._bindPhysicsEvents();
    this._bindInputs();
    this._bindUI();

    // Initial world population so menu background shows live 3D start trail!
    this._applyMapTheme(MAPS[this.selectedMap]);
    this.hud.setSelectedMap(this.selectedMap);
    this.course.reset();
    this.terrain.update(0);
    this.course.update(0, 0);
    this.physics.reset(this.selectedRider);
    this.rider.setRiderType(this.selectedRider);
    this.rider.clearRingTrick();
    this.rider.update(this.physics, 0.016);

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
    const maxDpr = this.touch.isMobile ? 1.5 : 2;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x88c3ea);
    this.scene.fog = new THREE.FogExp2(0x9ed0f0, 0.0024);

    this.camera = new THREE.PerspectiveCamera(
      66,
      window.innerWidth / window.innerHeight,
      0.2,
      1100
    );

    const handleResize = () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', () => setTimeout(handleResize, 120));
  }

  _initLightingAndSky() {
    // Crisp crisp alpine sky dome gradient (golden horizon -> deep cobalt zenith)
    const skyGeo = new THREE.SphereGeometry(850, 24, 16);
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE.Color(0x164c8c) },
        midColor: { value: new THREE.Color(0x7ac1eb) },
        horizonColor: { value: new THREE.Color(0xffe1c2) },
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
        varying vec3 vWorldPos;
        void main() {
          float h = normalize(vWorldPos).y;
          vec3 col = mix(horizonColor, midColor, smoothstep(-0.08, 0.28, h));
          col = mix(col, topColor, smoothstep(0.24, 0.85, h));
          gl_FragColor = vec4(col, 1.0);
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
    const shadowSize = this.touch.isMobile ? 1024 : 2048;
    this.sunLight.shadow.mapSize.width = shadowSize;
    this.sunLight.shadow.mapSize.height = shadowSize;
    this.sunLight.shadow.camera.near = 10;
    this.sunLight.shadow.camera.far = 260;
    const d = 85;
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

  _applyMapTheme(mapCfg) {
    const s = mapCfg.sky;
    this.scene.background.setHex(s.bg);
    this.scene.fog.color.setHex(s.fog);
    this.scene.fog.density = s.fogDensity;

    if (this.skyMat) {
      this.skyMat.uniforms.topColor.value.setHex(s.top);
      this.skyMat.uniforms.midColor.value.setHex(s.mid);
      this.skyMat.uniforms.horizonColor.value.setHex(s.horizon);
    }

    const l = mapCfg.lights;
    if (this.hemiLight) {
      this.hemiLight.color.setHex(l.hemiSky);
      this.hemiLight.groundColor.setHex(l.hemiGround);
      this.hemiLight.intensity = l.hemiInt;
    }
    if (this.sunLight) {
      this.sunLight.color.setHex(l.sun);
      this.sunLight.intensity = l.sunInt;
    }

    if (this.auroraMesh) {
      this.auroraMesh.visible = Boolean(mapCfg.aurora);
    }

    this.terrain.setMap(mapCfg);
    this.course.setMap(mapCfg);
    this.particles.setMapTheme(mapCfg);
  }

  _bindPhysicsEvents() {
    this.physics.onEvent = (type, data) => {
      if (type === 'jump') {
        this.sound.playJump();
        this.particles.burst(this.physics.pos, 14, 0xffffff, 7);
      } else if (type === 'surf_catch') {
        this.sound.playSurfCatch(data.chain);
        this.particles.burst(this.physics.pos, 22, 0x38e8ff, 11);
        const label = data.chain > 1 ? `SURF CHAIN x${data.chain}!` : 'CLEAN SURF CATCH!';
        this.hud.pushToast(`${label} +${data.points}`, 'cyan');
      } else if (type === 'surf_launch') {
        this.particles.burst(this.physics.pos, 18, 0x62f2ff, 10);
      } else if (type === 'ring') {
        this.sound.playRingBoost();
        this.particles.burst(this.physics.pos, 32, 0xffcf40, 14);
        const trickName = this.rider.triggerRingTrick();
        this.hud.pushToast(`${trickName}! +${data.points}`, 'gold');
      } else if (type === 'rail_start') {
        this.sound.playRailLock(data.type);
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
        const topLabel = data.labels.slice(0, 2).join(' + ');
        this.hud.pushToast(`${topLabel || 'STYLISH LANDING'} +${data.points.toLocaleString()}`, 'mint');
      } else if (type === 'land_soft') {
        this.particles.burst(this.physics.pos, 14, 0xeef8ff, 7);
      } else if (type === 'crash') {
        this.sound.playCrash();
        this.particles.burst(this.physics.pos, 48, 0xffffff, 16);
        this.hud.pushToast(data.reason, 'coral');
        this._exitPointerLock();
        setTimeout(() => {
          if (this.physics.crashed && this.gameState === 'playing') {
            this.gameState = 'crashed';
            this.touch.setPlaying(false);
            this.hud.showCrashSummary(this.physics);
          }
        }, 680);
      }
    };
  }

  _bindInputs() {
    window.addEventListener('keydown', (e) => {
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        e.preventDefault();
      }

      if (!this.keys.has(e.code)) {
        if (e.code === 'Space' && this.gameState === 'playing') {
          this.jumpQueued = true;
        }
        if (e.code === 'KeyR' && (this.gameState === 'playing' || this.gameState === 'crashed' || this.gameState === 'paused')) {
          this.startRun();
        }
        if ((e.code === 'KeyP' || e.code === 'Escape') && this.gameState === 'playing') {
          // If pointer lock was just released by Escape, don't force pause immediately unless P pressed or already unlocked
          if (e.code === 'KeyP' || !this.pointerLocked) {
            this.pauseGame();
          }
        } else if ((e.code === 'KeyP' || e.code === 'Escape') && this.gameState === 'paused') {
          this.resumeGame();
        }
        if (e.code === 'KeyH' && this.gameState === 'playing') {
          this.hud.toggleControlsHint();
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
    };

    document.querySelectorAll('.map-card').forEach((btn) => {
      btn.addEventListener('click', () => selectMap(btn.dataset.map));
    });

    // Advanced Chunk Test Selector (auto-populated from GAUNTLET_CHUNKS so future chunks appear automatically!)
    this._bindAdvancedChunkSelector();

    document.getElementById('btn-rider-snowboard').addEventListener('click', () => selectRider('snowboard'));
    document.getElementById('btn-rider-skier').addEventListener('click', () => selectRider('skier'));

    document.getElementById('btn-play').addEventListener('click', () => {
      this.sound.init();
      this.startRun(true);
    });

    document.getElementById('btn-sound-toggle').addEventListener('click', () => {
      this.sound.init();
      const next = !this.sound.enabled;
      this.sound.setEnabled(next);
      this.hud.setSoundButton(next);
    });

    document.getElementById('btn-resume').addEventListener('click', () => this.resumeGame());
    document.getElementById('btn-pause-restart').addEventListener('click', () => this.startRun(true));
    document.getElementById('btn-pause-menu').addEventListener('click', () => this.returnToMenu());

    document.getElementById('btn-retry').addEventListener('click', () => this.startRun(true));
    document.getElementById('btn-crash-menu').addEventListener('click', () => this.returnToMenu());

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
    if (btnMobRestart) btnMobRestart.addEventListener('click', () => this.startRun(false));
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
    if (this.renderer) {
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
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

  startRun(tryLock = false) {
    this.sound.init();
    this.keys.clear();
    this.mouseDeltaX = 0;
    this.jumpQueued = false;

    this.terrain.reset();
    this.course.reset();
    this.particles.reset();

    // Update course timeline BEFORE terrain so cliff chasms align cleanly from frame 0!
    this.course.update(0, 0);
    this.terrain.update(0);

    this.physics.reset(this.selectedRider);
    this.rider.setRiderType(this.selectedRider);
    this.rider.clearRingTrick();
    this.rider.update(this.physics, 0.016);

    // Snap camera behind rider cleanly
    this.camPos.set(this.physics.pos.x, this.physics.pos.y + 4.8, this.physics.pos.z + 11.5);
    this.camLookAt.set(this.physics.pos.x, this.physics.pos.y + 0.5, this.physics.pos.z - 22);
    this.camRoll = 0;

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
      lockName
        ? `TEST · ${lockName}`
        : this.touch.isMobile
        ? `${mapTitle} · HOLD & SLIDE!`
        : `${mapTitle} · DROP IN!`,
      lockName ? 'gold' : 'cyan'
    );

    if (tryLock && !this.touch.isMobile) {
      this._requestPointerLock();
    }
  }

  pauseGame() {
    this.gameState = 'paused';
    this.touch.setPlaying(false);
    this._exitPointerLock();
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
    this.gameState = 'menu';
    this.touch.setPlaying(false);
    this.terrain.reset();
    this.course.reset();
    this.particles.reset();
    this.course.update(0, 0);
    this.terrain.update(0);
    this.physics.reset(this.selectedRider);
    this.rider.setRiderType(this.selectedRider);
    this.hud.showScreen('menu');
  }

  _readInput() {
    const touchActive = this.touch.stickTouchId !== null;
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
        this.touch.grabHeld,
      mouseDeltaX: this.mouseDeltaX,
      mouseDrag: this.mouseButtons.has(0),
      pointerLocked: this.pointerLocked,
      touchActive,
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
    if (this.gameState === 'menu') {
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

    const desiredPos = new THREE.Vector3(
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
    const desiredLook = new THREE.Vector3(
      p.x - Math.sin(camYaw) * 22,
      p.y - 1.6,
      p.z - Math.cos(camYaw) * 22
    );
    const lookLerp = 1 - Math.exp(-13.5 * dt);
    this.camLookAt.lerp(desiredLook, lookLerp);

    this.camera.position.copy(this.camPos);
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
    this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, dt * 6);
    this.camera.updateProjectionMatrix();
  }

  _updateEnvironment(nowMs) {
    const p = this.physics.pos;
    this.skyDome.position.copy(p);

    if (this.auroraMesh && this.auroraMesh.visible) {
      this.auroraMesh.position.set(p.x, p.y + 115, p.z - 290);
      this.auroraMat.uniforms.uTime.value = nowMs * 0.001;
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
      this.accumulator += frameDt;

      // Distribute mouseDeltaX cleanly across physics substeps
      const steps = Math.max(1, Math.floor(this.accumulator / this.fixedDt));
      const perStepMouse = input.mouseDeltaX / steps;

      let stepIdx = 0;
      while (this.accumulator >= this.fixedDt) {
        const subInput = {
          ...input,
          mouseDeltaX: perStepMouse,
          jumpPressed: stepIdx === 0 && input.jumpPressed,
        };
        this.physics.step(this.fixedDt, subInput);
        this.accumulator -= this.fixedDt;
        stepIdx++;
      }

      // Update course timeline BEFORE terrain streaming so variable-length chasms align cleanly!
      this.course.update(this.physics.pos.z, frameDt);
      this.terrain.update(this.physics.pos.z);

      // Smoothly transition snowfall weather & subtle snow fog density per chunk!
      const weather = this.course.getWeatherAtZ(this.physics.pos.z);
      this.particles.setWeather(weather);
      const baseFog = MAPS[this.selectedMap].sky.fogDensity;
      const targetFog =
        weather === 'medium' ? baseFog * 1.48 : weather === 'light' ? baseFog * 1.15 : baseFog * 0.85;
      this.scene.fog.density += (targetFog - this.scene.fog.density) * Math.min(1, frameDt * 0.8);

      this.rider.update(this.physics, frameDt);
      this.particles.update(this.physics, frameDt);
      this.hud.update(this.physics, input, this.course.getCurrentStageInfo(this.physics.pos.z));
      this.sound.updateContinuous(this.physics, true);
    } else {
      this.sound.updateContinuous(this.physics, false);
      if (this.gameState === 'menu') {
        this.rider.update(this.physics, frameDt);
        this.particles.update(this.physics, frameDt);
      }
    }

    this._updateCamera(frameDt);
    this._updateEnvironment(now);
    this.renderer.render(this.scene, this.camera);
  }
}

const bootGame = () => new AlpineSurfGame();
if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', bootGame);
} else {
  bootGame();
}
