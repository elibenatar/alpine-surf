import * as THREE from 'three';

const BOX_SIZE = 2.15;
const BOX_PICKUP_DIST = 3.6;
const BOX_PICKUP_DIST_SQ = BOX_PICKUP_DIST * BOX_PICKUP_DIST;
const BOX_RESPAWN_TIME = 0.85;
const BOX_ROW_STEP = 190;

const GREEN_SNOWBALL_SPEED = 114.0;
const GREEN_SNOWBALL_LIFE = 5.0;

const RED_SNOWBALL_SPEED = 92.0;
const RED_SNOWBALL_HOMING_RANGE = 120.0;
const RED_SNOWBALL_LIFE = 4.8;

const BLUE_AVALANCHE_SPEED = 145.0;
const BLUE_AVALANCHE_LIFE = 14.0;
const BLUE_BLAST_DIST = 4.6;
const BLUE_BLAST_DIST_SQ = BLUE_BLAST_DIST * BLUE_BLAST_DIST;

const SNOWBALL_HIT_DIST = 3.2;
const SNOWBALL_HIT_DIST_SQ = SNOWBALL_HIT_DIST * SNOWBALL_HIT_DIST;

const SLUSH_RADIUS = 5.5;
const SLUSH_LIFE = 22.0;
const SLUSH_COOLDOWN = 1.6;

const SHIELD_DURATION = 8.0;

const AURORA_STAR_DURATION = 7.0;
const AURORA_STAR_STRENGTH = 22.0;
const ROCKET_FLIGHT_DURATION = 4.6;
const ROCKET_FLIGHT_SPEED = 64.0;
const STAR_BUMP_DIST = 3.2;
const STAR_BUMP_DIST_SQ = STAR_BUMP_DIST * STAR_BUMP_DIST;
const STAR_BUMP_COOLDOWN = 1.8;

const DRAFT_MIN_Z_DELTA = 4.0;
const DRAFT_MAX_Z_DELTA = 28.0;
const DRAFT_MAX_DX = 4.8;
const DRAFT_MAX_DY = 10.0;

const ITEM_DEFS = {
  turbo: { id: 'turbo', name: 'TURBO WAX', icon: '⚡' },
  triple_turbo: { id: 'triple_turbo', name: 'TRIPLE WAX', icon: '🔥', charges: 3 },
  shield: { id: 'shield', name: 'ICE SHIELD', icon: '🛡️' },
  slush: { id: 'slush', name: 'SLUSH DROP', icon: '💧' },
  green_snowball: { id: 'green_snowball', name: 'FROST BALL', icon: '🟢' },
  red_snowball: { id: 'red_snowball', name: 'SEEKER BALL', icon: '🔴' },
  blue_avalanche: { id: 'blue_avalanche', name: 'AVALANCHE ORB', icon: '🔵' },
  aurora_star: { id: 'aurora_star', name: 'AURA STAR', icon: '🌈' },
  rocket_flight: { id: 'rocket_flight', name: 'JET ROCKET', icon: '🚀' },
};

function normalizeProjectileKind(kind) {
  if (kind === 'snowball') return 'red_snowball';
  return kind;
}

function createRng(seed) {
  let a = (Number.isFinite(seed) ? Math.floor(seed) : 1337) >>> 0;
  if (a === 0) a = 0x6d2b79f5;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createItemBoxTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Vibrant arcade cyan -> royal indigo -> gold diagonal gradient
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0.0, '#36f0ff');
  grad.addColorStop(0.45, '#5b7cff');
  grad.addColorStop(0.82, '#c84bff');
  grad.addColorStop(1.0, '#ffbe3b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Glossy diagonal stripes
  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
  for (let i = -size; i < size * 2; i += 44) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 20, 0);
    ctx.lineTo(i - size + 20, size);
    ctx.lineTo(i - size, size);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Inner dark contrast pad for crisp glyph readability
  const pad = 22;
  ctx.fillStyle = 'rgba(10, 22, 46, 0.42)';
  ctx.fillRect(pad, pad, size - pad * 2, size - pad * 2);

  // Crisp glowing beveled border
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#ffe97d';
  ctx.strokeRect(10, 10, size - 20, size - 20);
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.strokeRect(24, 24, size - 48, size - 48);

  // Bold glowing '?' glyph
  ctx.font = '900 168px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';

  ctx.shadowColor = 'rgba(255, 232, 110, 0.95)';
  ctx.shadowBlur = 22;
  ctx.lineWidth = 14;
  ctx.strokeStyle = 'rgba(12, 24, 52, 0.9)';
  ctx.strokeText('?', size * 0.5, size * 0.54);

  ctx.fillStyle = '#ffffff';
  ctx.fillText('?', size * 0.5, size * 0.54);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createSlushTexture() {
  const size = 256;
  const cx = size * 0.5;
  const cy = size * 0.5;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, size, size);

  // Radial glossy purple/cyan slush puddle base
  const rad = ctx.createRadialGradient(cx, cy, 10, cx, cy, size * 0.49);
  rad.addColorStop(0.0, 'rgba(72, 242, 255, 0.88)');
  rad.addColorStop(0.38, 'rgba(154, 78, 255, 0.86)');
  rad.addColorStop(0.76, 'rgba(92, 26, 178, 0.78)');
  rad.addColorStop(0.92, 'rgba(255, 79, 216, 0.55)');
  rad.addColorStop(1.0, 'rgba(92, 26, 178, 0.0)');
  ctx.fillStyle = rad;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.49, 0, Math.PI * 2);
  ctx.fill();

  // Organic swirling sheen rings
  ctx.save();
  ctx.strokeStyle = 'rgba(166, 252, 255, 0.52)';
  ctx.lineWidth = 6;
  for (let i = 0; i < 4; i++) {
    const r = 34 + i * 20;
    const start = i * 1.15;
    ctx.beginPath();
    ctx.arc(cx, cy, r, start, start + Math.PI * 0.78);
    ctx.stroke();
  }
  ctx.restore();

  // Glossy icy bubble specks
  const spots = [
    [92, 94, 13], [166, 86, 10], [182, 152, 15], [78, 162, 11],
    [136, 128, 9], [116, 188, 12], [148, 66, 7], [68, 122, 8],
  ];
  for (const [sx, sy, sr] of spots) {
    ctx.fillStyle = 'rgba(210, 252, 255, 0.46)';
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Mario Kart–style downhill item boxes, weighted pickups, slipstream drafting,
 * Ice Shield, Aurora Star, Frost/Seeker Snowballs, Avalanche Orb (Blue Shell),
 * and Slush Slick hazards for Race Mode.
 */
export class RaceItemSystem {
  constructor(scene, terrain, course) {
    this.scene = scene;
    this.terrain = terrain;
    this.course = course;

    this.boxes = [];
    this.projectiles = [];
    this.hazards = [];
    this.seenHitIds = new Set();
    this._starBumpCooldowns = new Map();

    this.heldItem = null;
    this.shieldTimer = 0;
    this.starTimer = 0;
    this.rocketTimer = 0;
    this.draftCharge = 0;
    this.hazardCooldown = 0;
    this.snowballHitCooldown = 0;
    this.localId = null;

    this._elapsed = 0;
    this._lastDrafting = false;
    this._projSeq = 0;

    // Reusable scratch objects (zero per-frame allocations)
    this._upVec = new THREE.Vector3(0, 1, 0);
    this._tmpNormal = new THREE.Vector3();
    this._tmpQuat = new THREE.Quaternion();

    this._initSharedAssets();
    this._initShieldMesh();
    this.starMesh = null;
    this._starShell = null;
    this._starRing = null;
    this._starShellMat = null;
    this._starRingMat = null;
    this.rocketMesh = null;
    this._rocketFlame = null;
    this._rocketFlameMat = null;
  }

  setLocalId(id) {
    this.localId = id || null;
  }

  _nextProjId(prefix = 'p') {
    this._projSeq += 1;
    const tag = String(prefix || 'p').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 12) || 'p';
    return `${tag}-${this._projSeq}-${Math.floor(Math.random() * 1000000).toString(36)}`;
  }

  _initSharedAssets() {
    this._boxTex = createItemBoxTexture();
    this._slushTex = createSlushTexture();

    this._boxGeo = new THREE.BoxGeometry(BOX_SIZE, BOX_SIZE, BOX_SIZE);
    this._boxFrameGeo = new THREE.EdgesGeometry(this._boxGeo);
    this._boxHaloGeo = new THREE.RingGeometry(1.38, 1.88, 24);
    this._boxHaloGeo.rotateX(-Math.PI / 2);

    this._boxMat = new THREE.MeshStandardMaterial({
      map: this._boxTex,
      emissive: 0x38e8ff,
      emissiveMap: this._boxTex,
      emissiveIntensity: 0.72,
      roughness: 0.18,
      metalness: 0.35,
      transparent: true,
      opacity: 0.92,
    });
    this._boxFrameMat = new THREE.LineBasicMaterial({
      color: 0xffe97d,
      transparent: true,
      opacity: 0.95,
    });
    this._boxHaloMat = new THREE.MeshBasicMaterial({
      color: 0x38e8ff,
      transparent: true,
      opacity: 0.42,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    // Snowball & Avalanche Orb shared geometries/materials
    this._snowballGeo = new THREE.SphereGeometry(0.95, 14, 12);
    this._snowballGlowGeo = new THREE.SphereGeometry(1.42, 12, 10);

    this._greenBallMat = new THREE.MeshStandardMaterial({
      color: 0xd9ffe5,
      emissive: 0x20f566,
      emissiveIntensity: 0.95,
      roughness: 0.2,
      metalness: 0.15,
    });
    this._greenBallGlowMat = new THREE.MeshBasicMaterial({
      color: 0x20f566,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
    });

    this._redBallMat = new THREE.MeshStandardMaterial({
      color: 0xffdfe5,
      emissive: 0xff2b4e,
      emissiveIntensity: 0.98,
      roughness: 0.2,
      metalness: 0.18,
    });
    this._redBallGlowMat = new THREE.MeshBasicMaterial({
      color: 0xff2b4e,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
    });

    this._blueOrbGeo = new THREE.SphereGeometry(1.12, 16, 14);
    this._blueOrbGlowGeo = new THREE.SphereGeometry(1.72, 12, 10);
    this._blueOrbRingGeo = new THREE.TorusGeometry(1.68, 0.14, 8, 24);
    this._blueOrbMat = new THREE.MeshStandardMaterial({
      color: 0xd8f5ff,
      emissive: 0x1e9cff,
      emissiveIntensity: 1.15,
      roughness: 0.15,
      metalness: 0.35,
    });
    this._blueOrbGlowMat = new THREE.MeshBasicMaterial({
      color: 0x1e9cff,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    this._blueOrbRingMat = new THREE.MeshBasicMaterial({
      color: 0x8df0ff,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
    });

    this._slushGeo = new THREE.CircleGeometry(SLUSH_RADIUS, 28);
    this._slushGeo.rotateX(-Math.PI / 2);
    this._slushRingGeo = new THREE.RingGeometry(SLUSH_RADIUS * 0.88, SLUSH_RADIUS * 1.02, 28);
    this._slushRingGeo.rotateX(-Math.PI / 2);

    this._slushLocalMat = new THREE.MeshBasicMaterial({
      map: this._slushTex,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    this._slushRemoteMat = new THREE.MeshBasicMaterial({
      map: this._slushTex,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    this._slushLocalRingMat = new THREE.MeshBasicMaterial({
      color: 0x48e5ff,
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this._slushRemoteRingMat = new THREE.MeshBasicMaterial({
      color: 0xff4fd8,
      transparent: true,
      opacity: 0.78,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    this._shieldShellGeo = new THREE.IcosahedronGeometry(1.92, 2);
    this._shieldWireGeo = new THREE.IcosahedronGeometry(2.02, 1);
    this._shieldShellMat = new THREE.MeshStandardMaterial({
      color: 0x8ef7ff,
      emissive: 0x22dcff,
      emissiveIntensity: 0.58,
      transparent: true,
      opacity: 0.28,
      roughness: 0.08,
      metalness: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this._shieldWireMat = new THREE.MeshBasicMaterial({
      color: 0xd9fcff,
      wireframe: true,
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
    });

    this._starShellGeo = new THREE.IcosahedronGeometry(2.15, 2);
    this._starRingGeo = new THREE.TorusGeometry(2.28, 0.1, 8, 32);

    this._sharedGeos = new Set([
      this._boxGeo,
      this._boxFrameGeo,
      this._boxHaloGeo,
      this._snowballGeo,
      this._snowballGlowGeo,
      this._blueOrbGeo,
      this._blueOrbGlowGeo,
      this._blueOrbRingGeo,
      this._slushGeo,
      this._slushRingGeo,
      this._shieldShellGeo,
      this._shieldWireGeo,
      this._starShellGeo,
      this._starRingGeo,
    ]);
  }

  _initShieldMesh() {
    this.shieldMesh = new THREE.Group();
    this._shieldShell = new THREE.Mesh(this._shieldShellGeo, this._shieldShellMat);
    this._shieldWire = new THREE.Mesh(this._shieldWireGeo, this._shieldWireMat);
    this.shieldMesh.add(this._shieldShell);
    this.shieldMesh.add(this._shieldWire);
    this.shieldMesh.visible = false;
    this.scene.add(this.shieldMesh);
  }

  _ensureStarMesh() {
    if (this.starMesh) return this.starMesh;
    this._starShellMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xff4fd8,
      emissiveIntensity: 0.95,
      transparent: true,
      opacity: 0.34,
      roughness: 0.08,
      metalness: 0.35,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this._starRingMat = new THREE.MeshBasicMaterial({
      color: 0xffe97d,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    });
    this.starMesh = new THREE.Group();
    this._starShell = new THREE.Mesh(this._starShellGeo, this._starShellMat);
    this._starRing = new THREE.Mesh(this._starRingGeo, this._starRingMat);
    this._starRing.rotation.x = Math.PI * 0.38;
    this.starMesh.add(this._starShell);
    this.starMesh.add(this._starRing);
    this.starMesh.visible = false;
    this.scene.add(this.starMesh);
    return this.starMesh;
  }

  _disposeStarMesh() {
    if (this.starMesh) {
      this._removeObjectClean(this.starMesh);
      this.starMesh = null;
    }
    if (this._starShellMat) {
      this._starShellMat.dispose();
      this._starShellMat = null;
    }
    if (this._starRingMat) {
      this._starRingMat.dispose();
      this._starRingMat = null;
    }
    this._starShell = null;
    this._starRing = null;
  }

  _ensureRocketMesh() {
    if (this.rocketMesh) return this.rocketMesh;
    const group = new THREE.Group();

    // Compact little rocket engine strapped right to the back tip of the skis/snowboard
    const mountY = -0.72;
    const mountZ = 1.08;

    const bracketMat = new THREE.MeshStandardMaterial({
      color: 0x263242,
      roughness: 0.45,
      metalness: 0.65,
    });
    const bracketGeo = new THREE.BoxGeometry(0.32, 0.08, 0.24);
    const bracket = new THREE.Mesh(bracketGeo, bracketMat);
    bracket.position.set(0, mountY - 0.06, mountZ - 0.04);

    const bodyGeo = new THREE.CylinderGeometry(0.14, 0.16, 0.44, 10);
    bodyGeo.rotateX(Math.PI / 2);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0xff3b4e,
      emissive: 0x6b0b18,
      emissiveIntensity: 0.35,
      roughness: 0.28,
      metalness: 0.48,
    });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.set(0, mountY, mountZ + 0.08);

    const capGeo = new THREE.SphereGeometry(0.14, 8, 6);
    const capMat = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      roughness: 0.22,
      metalness: 0.4,
    });
    const cap = new THREE.Mesh(capGeo, capMat);
    cap.position.set(0, mountY, mountZ - 0.14);

    const nozzleGeo = new THREE.CylinderGeometry(0.11, 0.17, 0.16, 10);
    nozzleGeo.rotateX(Math.PI / 2);
    const nozzle = new THREE.Mesh(nozzleGeo, bracketMat);
    nozzle.position.set(0, mountY, mountZ + 0.36);

    const flameGeo = new THREE.ConeGeometry(0.15, 1.15, 8);
    flameGeo.rotateX(Math.PI / 2);
    const flameMat = new THREE.MeshBasicMaterial({
      color: 0xffae2b,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const flame = new THREE.Mesh(flameGeo, flameMat);
    flame.position.set(0, mountY, mountZ + 0.98);

    group.add(bracket, body, cap, nozzle, flame);
    group.visible = false;
    this.scene.add(group);

    this.rocketMesh = group;
    this._rocketFlame = flame;
    this._rocketFlameMat = flameMat;
    return this.rocketMesh;
  }

  _disposeRocketMesh() {
    if (!this.rocketMesh) return;
    this.scene.remove(this.rocketMesh);
    this.rocketMesh.traverse((child) => {
      if (child.geometry) child.geometry.dispose();
      if (child.material) child.material.dispose();
    });
    this.rocketMesh = null;
    this._rocketFlame = null;
    this._rocketFlameMat = null;
  }

  _removeObjectClean(obj) {
    if (!obj) return;
    this.scene.remove(obj);
    obj.traverse((child) => {
      if (child.geometry && !this._sharedGeos.has(child.geometry)) {
        child.geometry.dispose();
      }
    });
  }

  _clearBoxes() {
    for (let i = 0; i < this.boxes.length; i++) {
      this._removeObjectClean(this.boxes[i].mesh);
    }
    this.boxes = [];
  }

  reset() {
    this._clearBoxes();
    for (let i = 0; i < this.projectiles.length; i++) {
      this._removeObjectClean(this.projectiles[i].mesh);
    }
    this.projectiles = [];
    for (let i = 0; i < this.hazards.length; i++) {
      this._removeObjectClean(this.hazards[i].mesh);
    }
    this.hazards = [];
    this.seenHitIds.clear();
    this._starBumpCooldowns.clear();
    this._disposeStarMesh();
    this._disposeRocketMesh();

    this.heldItem = null;
    this.shieldTimer = 0;
    this.starTimer = 0;
    this.rocketTimer = 0;
    this.draftCharge = 0;
    this.hazardCooldown = 0;
    this.snowballHitCooldown = 0;
    this._lastDrafting = false;
    this.shieldMesh.visible = false;
  }

  _alignBoxToRamps(box) {
    if (!this.course || typeof this.course.getMaxRampSurfaceY !== 'function') return;
    const rampY = this.course.getMaxRampSurfaceY(box.x, box.z, 1.6);
    if (rampY !== null && Number.isFinite(rampY)) {
      // Keep bottom of the bobbing, rotating cube cleanly above any ramp face or lip
      const minClearY = rampY + 2.85;
      if (box.baseY < minClearY) {
        box.baseY = minClearY;
        box.y = box.baseY;
        if (box.mesh) box.mesh.position.y = box.y;
      }
    }
  }

  spawnBoxesForRace(seed, finishZ, racerCount = 2) {
    this._clearBoxes();
    if (!Number.isFinite(finishZ) || finishZ >= -110) return;

    const racers = Math.max(1, Math.min(12, Math.floor(Number(racerCount) || 2)));
    // Very fast respawn so trailing racers right behind can almost always grab the same box!
    this.boxRespawnTime = Math.max(0.55, 0.95 - Math.max(0, racers - 2) * 0.08);
    // Scale row frequency up slightly with racer count (195m @ 2 -> 129m @ 8)
    const rowStep = Math.max(125, Math.round(195 - Math.max(0, racers - 2) * 11));
    // Scale boxes per row (2-3 @ 1-2, 3-4 @ 3-4, 4-5 @ 5-6, 5-6 @ 7+)
    const basePerRow = Math.min(5, 2 + Math.floor(Math.max(0, racers - 1) / 2));

    const rng = createRng(seed);
    const grade = (this.terrain.map && this.terrain.map.slopeGrade) || 0.215;
    // Keep the entire 300m finish arena approach chunk free of item boxes
    const minZ = finishZ + 300;

    let z = -110;
    let rowIdx = 0;
    let boxIdx = 0;
    while (z >= minZ) {
      const ch = this.course && typeof this.course.getChunkAtZ === 'function'
        ? this.course.getChunkAtZ(z)
        : null;
      const isSurf = Boolean(ch && ch.kind === 'surf');
      const centerX = this.terrain.getValleyCenterX(z);
      const count = Math.min(6, basePerRow + (rng() < 0.62 ? 1 : 0));
      const maxSpan = isSurf ? 24.0 : 28.0;
      const spacing = count > 1 ? Math.max(5.4, Math.min(isSurf ? 10.2 : 8.6, maxSpan / (count - 1))) : 0;
      const rowOffset = isSurf ? 0 : (rng() - 0.5) * 6.5;

      for (let i = 0; i < count; i++) {
        const laneOffset = (i - (count - 1) * 0.5) * spacing;
        const x = centerX + rowOffset + laneOffset;
        const baseY = isSurf
          ? z * grade + 2.6
          : this.terrain.getHeight(x, z) + 2.25;

        const group = new THREE.Group();
        const cube = new THREE.Mesh(this._boxGeo, this._boxMat);
        const frame = new THREE.LineSegments(this._boxFrameGeo, this._boxFrameMat);
        cube.add(frame);
        group.add(cube);

        const halo = new THREE.Mesh(this._boxHaloGeo, this._boxHaloMat);
        halo.position.y = -1.75;
        group.add(halo);

        group.position.set(x, baseY, z);
        this.scene.add(group);

        const boxObj = {
          idx: boxIdx++,
          mesh: group,
          cube,
          halo,
          x,
          y: baseY,
          baseY,
          z,
          active: true,
          respawnTimer: 0,
          phase: rowIdx * 0.9 + i * 0.7 + rng() * Math.PI,
          isSurf,
          _rampAligned: false,
        };
        if (z >= -860) {
          this._alignBoxToRamps(boxObj);
          boxObj._rampAligned = true;
        }
        this.boxes.push(boxObj);
      }

      rowIdx++;
      z -= rowStep + (rng() - 0.5) * 16;
    }
  }

  markBoxPicked(idx) {
    if (!Number.isInteger(idx) || idx < 0 || idx >= this.boxes.length) return false;
    const box = this.boxes[idx];
    if (!box || !box.active) return false;
    box.active = false;
    box.respawnTimer = this.boxRespawnTime || BOX_RESPAWN_TIME;
    box.mesh.visible = false;
    return true;
  }

  _rollItem(racePlace, raceTotal) {
    const total = Math.max(1, raceTotal || 1);
    const place = Math.max(1, Math.min(total, racePlace || 1));
    const placeFrac = place / total;
    const r = Math.random();

    let id = 'turbo';
    if (place === 1) {
      // 1st place: shield 30%, slush 28%, green_snowball 26%, turbo 16%
      if (r < 0.30) id = 'shield';
      else if (r < 0.58) id = 'slush';
      else if (r < 0.84) id = 'green_snowball';
      else id = 'turbo';
    } else if (placeFrac >= 0.72 && total >= 2) {
      // Back pack: rocket_flight 20%, triple_turbo 20%, aurora_star 16%, blue_avalanche 16%, red_snowball 16%, turbo 12%
      if (r < 0.20) id = 'rocket_flight';
      else if (r < 0.40) id = 'triple_turbo';
      else if (r < 0.56) id = 'aurora_star';
      else if (r < 0.72) id = 'blue_avalanche';
      else if (r < 0.88) id = 'red_snowball';
      else id = 'turbo';
    } else {
      // Middle pack: green_snowball 20%, red_snowball 22%, turbo 16%, shield 14%, slush 10%, triple_turbo 8%, aurora_star 6%, rocket_flight 4%
      if (r < 0.20) id = 'green_snowball';
      else if (r < 0.42) id = 'red_snowball';
      else if (r < 0.58) id = 'turbo';
      else if (r < 0.72) id = 'shield';
      else if (r < 0.82) id = 'slush';
      else if (r < 0.90) id = 'triple_turbo';
      else if (r < 0.96) id = 'aurora_star';
      else id = 'rocket_flight';
    }

    const def = ITEM_DEFS[id];
    return def.charges ? { ...def } : { id: def.id, name: def.name, icon: def.icon };
  }

  rollItemForRank(racePlace, raceTotal) {
    return this._rollItem(racePlace, raceTotal);
  }

  _findClosestRivalAhead(x, z, targets, excludeId, maxRange = RED_SNOWBALL_HOMING_RANGE, maxLateral = 32) {
    let bestRival = null;
    let bestDistSq = maxRange * maxRange;
    for (let i = 0; i < targets.length; i++) {
      const r = targets[i];
      if (!r || (excludeId && r.id === excludeId)) continue;
      const dz = z - r.z; // positive when rival is ahead downhill (-Z)
      if (dz < 0 || dz > maxRange) continue;
      const dx = r.x - x;
      if (Math.abs(dx) > maxLateral) continue;
      const dSq = dx * dx + dz * dz;
      if (dSq < bestDistSq) {
        bestDistSq = dSq;
        bestRival = r;
      }
    }
    return bestRival;
  }

  _findLeaderTarget(targets, excludeId) {
    let leader = null;
    let bestProgress = -Infinity;
    let lowestZ = Infinity;
    for (let i = 0; i < targets.length; i++) {
      const r = targets[i];
      if (!r || (excludeId && r.id === excludeId)) continue;
      if (Number.isFinite(r.progress)) {
        if (r.progress > bestProgress || (r.progress === bestProgress && r.z < lowestZ)) {
          bestProgress = r.progress;
          lowestZ = r.z;
          leader = r;
        }
      } else if (Number.isFinite(r.z) && r.z < lowestZ) {
        lowestZ = r.z;
        leader = r;
      }
    }
    return leader;
  }

  _spawnProjectile({ kind, projId, targetId, isLocal, ownerName, fromId, x, y, z, vx, vy, vz }) {
    const normKind = normalizeProjectileKind(kind);
    const group = new THREE.Group();
    let core;
    let ring = null;
    let speed;
    let life;

    if (normKind === 'green_snowball') {
      core = new THREE.Mesh(this._snowballGeo, this._greenBallMat);
      const glow = new THREE.Mesh(this._snowballGlowGeo, this._greenBallGlowMat);
      group.add(core);
      group.add(glow);
      speed = GREEN_SNOWBALL_SPEED;
      life = GREEN_SNOWBALL_LIFE;
    } else if (normKind === 'blue_avalanche') {
      core = new THREE.Mesh(this._blueOrbGeo, this._blueOrbMat);
      const glow = new THREE.Mesh(this._blueOrbGlowGeo, this._blueOrbGlowMat);
      ring = new THREE.Mesh(this._blueOrbRingGeo, this._blueOrbRingMat);
      ring.rotation.x = Math.PI * 0.35;
      group.add(core);
      group.add(glow);
      group.add(ring);
      speed = BLUE_AVALANCHE_SPEED;
      life = BLUE_AVALANCHE_LIFE;
    } else {
      core = new THREE.Mesh(this._snowballGeo, this._redBallMat);
      const glow = new THREE.Mesh(this._snowballGlowGeo, this._redBallGlowMat);
      group.add(core);
      group.add(glow);
      speed = RED_SNOWBALL_SPEED;
      life = RED_SNOWBALL_LIFE;
    }

    group.position.set(x, y, z);
    this.scene.add(group);

    this.projectiles.push({
      kind: normKind,
      projId: projId || this._nextProjId(fromId || 'p'),
      targetId: targetId || null,
      mesh: group,
      core,
      ring,
      isLocal: Boolean(isLocal),
      ownerName: ownerName || 'RIVAL',
      fromId: fromId || null,
      speed,
      pos: new THREE.Vector3(x, y, z),
      vel: new THREE.Vector3(vx, vy, vz),
      life,
      hitIds: new Set(),
    });
  }

  _spawnSlush({ projId, isLocal, ownerName, fromId, x, y, z }) {
    const group = new THREE.Group();
    const puddle = new THREE.Mesh(
      this._slushGeo,
      isLocal ? this._slushLocalMat : this._slushRemoteMat
    );
    const ring = new THREE.Mesh(
      this._slushRingGeo,
      isLocal ? this._slushLocalRingMat : this._slushRemoteRingMat
    );
    ring.position.y = 0.03;
    group.add(puddle);
    group.add(ring);

    const groundY = this.terrain.getHeight(x, z);
    const nearSnow = Math.abs(y - groundY) < 6.0;
    const placeY = nearSnow ? groundY + 0.14 : y;
    group.position.set(x, placeY, z);

    if (nearSnow && typeof this.terrain.getNormal === 'function') {
      this.terrain.getNormal(x, z, this._tmpNormal);
      this._tmpQuat.setFromUnitVectors(this._upVec, this._tmpNormal);
      group.quaternion.copy(this._tmpQuat);
    }

    this.scene.add(group);

    this.hazards.push({
      projId: projId || this._nextProjId(fromId || 's'),
      mesh: group,
      ring,
      isLocal: Boolean(isLocal),
      ownerName: ownerName || 'RIVAL',
      fromId: fromId || null,
      x,
      y: placeY,
      z,
      life: SLUSH_LIFE,
      maxLife: SLUSH_LIFE,
    });
  }

  _steerProjectileToward(proj, tx, ty, tz, steerRate, safeDt) {
    const dx = tx - proj.pos.x;
    const dy = ty - proj.pos.y;
    const dz = tz - proj.pos.z;
    const len = Math.hypot(dx, dy, dz) || 1;
    const steer = Math.min(1, safeDt * steerRate);
    proj.vel.x += ((dx / len) * proj.speed - proj.vel.x) * steer;
    proj.vel.y += ((dy / len) * proj.speed - proj.vel.y) * steer;
    proj.vel.z += ((dz / len) * proj.speed - proj.vel.z) * steer;
    const spd = proj.vel.length() || 1;
    proj.vel.multiplyScalar(proj.speed / spd);
  }

  _findTargetById(targetId, riders) {
    if (!targetId) return null;
    for (let i = 0; i < riders.length; i++) {
      const r = riders[i];
      if (r && r.id === targetId) return r;
    }
    return null;
  }

  update(dt, physics, remoteRidersList, racePlace, raceTotal, callbacks) {
    const safeDt = Math.min(0.1, Math.max(0.0001, dt || 0.016));
    this._elapsed += safeDt;
    if (this.hazardCooldown > 0) this.hazardCooldown = Math.max(0, this.hazardCooldown - safeDt);
    if (this.snowballHitCooldown > 0) this.snowballHitCooldown = Math.max(0, this.snowballHitCooldown - safeDt);

    // Decay per-target Aurora Star bump cooldowns
    if (this._starBumpCooldowns.size > 0) {
      for (const [id, rem] of this._starBumpCooldowns) {
        const next = rem - safeDt;
        if (next <= 0) this._starBumpCooldowns.delete(id);
        else this._starBumpCooldowns.set(id, next);
      }
    }

    const cbs = callbacks || {};
    const riders = Array.isArray(remoteRidersList) ? remoteRidersList : [];
    const hasPhysics = Boolean(physics && physics.pos);
    const px = hasPhysics ? physics.pos.x : 0;
    const py = hasPhysics ? physics.pos.y : 0;
    const pz = hasPhysics ? physics.pos.z : 0;
    const alive = hasPhysics && !physics.crashed;

    // 1. Update floating '?' Item Boxes & pickups
    for (let i = 0; i < this.boxes.length; i++) {
      const box = this.boxes[i];
      if (!box.active) {
        box.respawnTimer -= safeDt;
        if (box.respawnTimer <= 0) {
          box.active = true;
          box.respawnTimer = 0;
          box.mesh.visible = true;
        }
        continue;
      }

      if (!box._rampAligned && hasPhysics && box.z >= pz - 860 && box.z <= pz + 60) {
        this._alignBoxToRamps(box);
        box._rampAligned = true;
      }

      const bob = Math.sin(this._elapsed * 2.8 + box.phase) * 0.42;
      box.y = box.baseY + bob;
      box.mesh.position.y = box.y;
      box.cube.rotation.y += safeDt * 1.45;
      box.cube.rotation.x = Math.sin(this._elapsed * 1.9 + box.phase) * 0.24;
      const haloScale = 0.94 + Math.sin(this._elapsed * 3.6 + box.phase) * 0.1;
      box.halo.scale.set(haloScale, 1, haloScale);

      if (alive) {
        const dx = px - box.x;
        const dy = py - box.y;
        const dz = pz - box.z;
        if (dx * dx + dy * dy + dz * dz < BOX_PICKUP_DIST_SQ) {
          box.active = false;
          box.respawnTimer = this.boxRespawnTime || BOX_RESPAWN_TIME;
          box.mesh.visible = false;

          cbs.onBoxPickup?.(box.idx);

          if (!this.heldItem) {
            const rolled = this._rollItem(racePlace, raceTotal);
            this.heldItem = rolled;
            if (cbs.onPickup) cbs.onPickup({ ...rolled });
          }
        }
      }
    }

    // 2. Update Ice Shield bubble around local player
    if (this.shieldTimer > 0) {
      this.shieldTimer = Math.max(0, this.shieldTimer - safeDt);
      if (this.shieldTimer <= 0 || !hasPhysics) {
        this.shieldMesh.visible = false;
      } else {
        this.shieldMesh.visible = true;
        this.shieldMesh.position.set(px, py, pz);
        this._shieldShell.rotation.y += safeDt * 0.9;
        this._shieldWire.rotation.y -= safeDt * 1.25;
        this._shieldWire.rotation.x += safeDt * 0.45;
        const warnPulse = this.shieldTimer < 2.0 ? Math.sin(this._elapsed * 18) * 0.08 : 0;
        const s = 1.0 + Math.sin(this._elapsed * 4.5) * 0.035 + warnPulse;
        this.shieldMesh.scale.set(s, s, s);
      }
    } else if (this.shieldMesh.visible) {
      this.shieldMesh.visible = false;
    }

    // 2b. Update Aurora Star rainbow aura & rival bump collision
    if (this.starTimer > 0) {
      this.starTimer = Math.max(0, this.starTimer - safeDt);
    }
    const starActive = this.starTimer > 0 || Boolean(
      hasPhysics && typeof physics.isStarActive === 'function' && physics.isStarActive()
    );
    if (starActive && hasPhysics) {
      const starMesh = this._ensureStarMesh();
      starMesh.visible = true;
      starMesh.position.set(px, py, pz);
      this._starShell.rotation.y += safeDt * 2.4;
      this._starShell.rotation.x += safeDt * 1.2;
      this._starRing.rotation.z += safeDt * 4.2;
      this._starRing.rotation.y -= safeDt * 2.0;

      const hue = (this._elapsed * 1.8) % 1.0;
      const ringHue = (hue + 0.35) % 1.0;
      this._starShellMat.emissive.setHSL(hue, 1.0, 0.58);
      this._starShellMat.color.setHSL((hue + 0.15) % 1.0, 0.9, 0.8);
      this._starRingMat.color.setHSL(ringHue, 1.0, 0.65);

      const pulse = 1.0 + Math.sin(this._elapsed * 14) * 0.08;
      starMesh.scale.set(pulse, pulse, pulse);

      if (alive && riders.length > 0) {
        for (let rIdx = 0; rIdx < riders.length; rIdx++) {
          const r = riders[rIdx];
          if (!r || !r.id || this._starBumpCooldowns.has(r.id)) continue;
          const dx = r.x - px;
          const dy = r.y - py;
          const dz = r.z - pz;
          if (dx * dx + dy * dy + dz * dz < STAR_BUMP_DIST_SQ) {
            this._starBumpCooldowns.set(r.id, STAR_BUMP_COOLDOWN);
            cbs.onHitTarget?.(r.id, 'aurora_star', this._nextProjId('star'));
          }
        }
      }
    } else if (this.starMesh && this.starMesh.visible) {
      this.starMesh.visible = false;
    }

    // 2c. Update Jet Rocket booster mesh & rival bump collision
    if (this.rocketTimer > 0) {
      this.rocketTimer = Math.max(0, this.rocketTimer - safeDt);
    }
    const rocketActive = this.rocketTimer > 0 || Boolean(
      hasPhysics && typeof physics.isRocketActive === 'function' && physics.isRocketActive()
    );
    if (rocketActive && hasPhysics) {
      const rMesh = this._ensureRocketMesh();
      rMesh.visible = true;
      rMesh.position.set(px, py, pz);
      rMesh.rotation.set(0.0, Number.isFinite(physics.yaw) ? physics.yaw : 0, -(physics.carveLean || 0) * 0.5);
      const flick = 0.78 + Math.sin(this._elapsed * 48) * 0.28;
      this._rocketFlame.scale.set(0.92 + Math.sin(this._elapsed * 34) * 0.12, 0.92 + Math.cos(this._elapsed * 40) * 0.12, flick);
      this._rocketFlameMat.color.setHex(Math.sin(this._elapsed * 32) > 0 ? 0xffae2b : 0xff5a1f);

      if (alive && riders.length > 0) {
        for (let rIdx = 0; rIdx < riders.length; rIdx++) {
          const r = riders[rIdx];
          if (!r || !r.id || this._starBumpCooldowns.has(r.id)) continue;
          const dx = r.x - px;
          const dy = r.y - py;
          const dz = r.z - pz;
          if (dx * dx + dy * dy + dz * dz < 3.6 * 3.6) {
            this._starBumpCooldowns.set(r.id, STAR_BUMP_COOLDOWN);
            cbs.onHitTarget?.(r.id, 'rocket_flight', this._nextProjId('rocket'));
          }
        }
      }
    } else if (this.rocketMesh && this.rocketMesh.visible) {
      this.rocketMesh.visible = false;
    }

    // 3. Slipstream drafting behind rivals (downhill is -Z)
    let drafting = false;
    let bestAlign = 0;
    if (alive && riders.length > 0 && (physics.speed === undefined || physics.speed > 8)) {
      for (let i = 0; i < riders.length; i++) {
        const r = riders[i];
        if (!r || !Number.isFinite(r.z)) continue;
        const zDelta = pz - r.z; // > 0 means rival is ahead
        if (zDelta < DRAFT_MIN_Z_DELTA || zDelta > DRAFT_MAX_Z_DELTA) continue;
        const absDx = Math.abs(r.x - px);
        if (absDx > DRAFT_MAX_DX) continue;
        if (Math.abs(r.y - py) > DRAFT_MAX_DY) continue;
        const align = 1.0 - absDx / DRAFT_MAX_DX;
        if (align > bestAlign) bestAlign = align;
        drafting = true;
      }
    }

    if (drafting) {
      this.draftCharge = Math.min(1, this.draftCharge + safeDt * (0.52 + 0.48 * bestAlign));
      const strength = Math.max(0.25, this.draftCharge * (0.7 + 0.3 * bestAlign));
      this._lastDrafting = true;
      if (cbs.onDrafting) cbs.onDrafting(true, strength);
    } else {
      this.draftCharge = Math.max(0, this.draftCharge - safeDt * 0.9);
      if (this._lastDrafting) {
        this._lastDrafting = false;
        if (cbs.onDrafting) cbs.onDrafting(false, 0);
      }
    }

    // 4. Update projectiles (green_snowball, red_snowball, blue_avalanche)
    const grade = (this.terrain.map && this.terrain.map.slopeGrade) || 0.215;
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const proj = this.projectiles[i];
      proj.life -= safeDt;
      if (proj.life <= 0) {
        this._removeObjectClean(proj.mesh);
        this.projectiles.splice(i, 1);
        continue;
      }

      const isHostBotProj = proj.isLocal && proj.fromId && proj.fromId !== 'self' && proj.fromId !== this.localId;

      if (proj.kind === 'blue_avalanche') {
        // Blue Shell: streaks uphill or downhill at 145 u/s to the #1 leader regardless of distance
        let target = this._findTargetById(proj.targetId, riders);
        if (!target) {
          if (hasPhysics && ((!proj.isLocal && (proj.targetId === this.localId || !this.localId)) || (isHostBotProj && proj.targetId && proj.targetId === this.localId))) {
            this._steerProjectileToward(proj, px, py, pz, 12.0, safeDt);
          } else if (proj.isLocal) {
            const fallbackLeader = this._findLeaderTarget(riders, proj.fromId);
            if (fallbackLeader) {
              proj.targetId = fallbackLeader.id;
              target = fallbackLeader;
            }
          }
        }
        if (target) {
          this._steerProjectileToward(proj, target.x, target.y, target.z, 12.0, safeDt);
        }
      } else if (proj.kind === 'red_snowball') {
        // Strong homing for local & remote seeker balls (when targetId is provided)
        if (proj.isLocal && riders.length > 0) {
          let bestRival = proj.targetId ? this._findTargetById(proj.targetId, riders) : null;
          if (!bestRival && isHostBotProj && hasPhysics && proj.targetId && proj.targetId === this.localId) {
            this._steerProjectileToward(proj, px, py, pz, 7.2, safeDt);
          } else {
            if (!bestRival || proj.hitIds.has(bestRival.id) || bestRival.id === proj.fromId) {
              bestRival = this._findClosestRivalAhead(
                proj.pos.x,
                proj.pos.z,
                riders,
                proj.fromId,
                RED_SNOWBALL_HOMING_RANGE,
                34
              );
              if (bestRival) proj.targetId = bestRival.id;
            }
            if (bestRival && !proj.hitIds.has(bestRival.id)) {
              this._steerProjectileToward(proj, bestRival.x, bestRival.y, bestRival.z, 7.2, safeDt);
            }
          }
        } else if (!proj.isLocal && proj.targetId) {
          const target = this._findTargetById(proj.targetId, riders);
          if (target) {
            this._steerProjectileToward(proj, target.x, target.y, target.z, 7.2, safeDt);
          } else if (hasPhysics && this.localId && proj.targetId === this.localId) {
            this._steerProjectileToward(proj, px, py, pz, 7.2, safeDt);
          }
        }
      }
      // green_snowball is strictly non-homing straight downhill skill-shot

      proj.pos.addScaledVector(proj.vel, safeDt);

      // Hug terrain slopes cleanly (for blue_avalanche only lift slightly so it clears crests smoothly)
      const groundY = this.terrain.getHeight(proj.pos.x, proj.pos.z);
      const minClear = proj.kind === 'blue_avalanche' ? 1.85 : 1.05;
      if (proj.pos.y < groundY + minClear && proj.pos.y > groundY - 26) {
        proj.pos.y = groundY + minClear;
        const slopeVy = proj.vel.z * grade;
        if (proj.vel.y < slopeVy) proj.vel.y = slopeVy;
      }

      proj.mesh.position.copy(proj.pos);
      proj.core.rotation.x += safeDt * (proj.kind === 'blue_avalanche' ? 11.0 : 8.0);
      proj.core.rotation.y += safeDt * (proj.kind === 'blue_avalanche' ? 7.5 : 5.0);
      if (proj.ring) {
        proj.ring.rotation.z += safeDt * 12.0;
        proj.ring.rotation.y += safeDt * 5.0;
      }

      let removed = false;
      const hitDistSq = proj.kind === 'blue_avalanche' ? BLUE_BLAST_DIST_SQ : SNOWBALL_HIT_DIST_SQ;

      if (proj.isLocal) {
        for (let rIdx = 0; rIdx < riders.length; rIdx++) {
          const r = riders[rIdx];
          if (!r || proj.hitIds.has(r.id) || (proj.fromId && r.id === proj.fromId)) continue;
          // Blue Avalanche ignores everyone except its #1 leader target!
          if (proj.kind === 'blue_avalanche' && proj.targetId && r.id !== proj.targetId) continue;

          const dx = r.x - proj.pos.x;
          const dy = r.y - proj.pos.y;
          const dz = r.z - proj.pos.z;
          if (dx * dx + dy * dy + dz * dz < hitDistSq) {
            proj.hitIds.add(r.id);
            if (proj.projId) this.seenHitIds.add(proj.projId);
            if (proj.kind === 'blue_avalanche') {
              cbs.onBlueBlast?.({
                x: proj.pos.x,
                y: proj.pos.y,
                z: proj.pos.z,
                targetId: r.id,
                kind: proj.kind,
                projId: proj.projId,
              });
            }
            cbs.onHitTarget?.(r.id, proj.kind, proj.projId);
            this._removeObjectClean(proj.mesh);
            this.projectiles.splice(i, 1);
            removed = true;
            break;
          }
        }
      }
      if (!removed && (!proj.isLocal || isHostBotProj) && alive && this.snowballHitCooldown <= 0) {
        // Blue Avalanche ignores non-leader riders!
        const skipForBlue = proj.kind === 'blue_avalanche'
          && proj.targetId
          && this.localId
          && proj.targetId !== this.localId;

        if (!skipForBlue) {
          const dx = px - proj.pos.x;
          const dy = py - proj.pos.y;
          const dz = pz - proj.pos.z;
          if (dx * dx + dy * dy + dz * dz < hitDistSq) {
            const alreadySeen = proj.projId && this.seenHitIds.has(proj.projId);
            this.snowballHitCooldown = 0.5;
            if (proj.kind === 'blue_avalanche' && !alreadySeen) {
              cbs.onBlueBlast?.({
                x: proj.pos.x,
                y: proj.pos.y,
                z: proj.pos.z,
                targetId: proj.targetId || this.localId || 'self',
                kind: proj.kind,
                projId: proj.projId,
              });
            }
            this._removeObjectClean(proj.mesh);
            this.projectiles.splice(i, 1);
            removed = true;

            if (!alreadySeen) {
              if (proj.projId) this.seenHitIds.add(proj.projId);
              if (starActive) {
                cbs.onStarDeflect?.(proj.kind, proj.ownerName, proj.projId);
              } else if (this.shieldTimer > 0) {
                this.breakShield();
                cbs.onShieldBreak?.(proj.kind, proj.ownerName, proj.projId);
              } else {
                cbs.onHitHazard?.(proj.kind, proj.ownerName, proj.projId);
              }
            }
          }
        }
      }

      if (removed) continue;
    }

    // 5. Update Slush Slick puddles
    for (let i = this.hazards.length - 1; i >= 0; i--) {
      const h = this.hazards[i];
      h.life -= safeDt;
      if (h.life <= 0) {
        this._removeObjectClean(h.mesh);
        this.hazards.splice(i, 1);
        continue;
      }

      const age = h.maxLife - h.life;
      let scale = 1.0;
      if (age < 0.22) {
        scale = Math.max(0.1, age / 0.22);
      } else if (h.life < 2.5) {
        scale = Math.max(0.05, h.life / 2.5);
      }
      h.mesh.scale.set(scale, 1, scale);
      const ringPulse = 1.0 + Math.sin(this._elapsed * 4.2 + i) * 0.04;
      h.ring.scale.set(ringPulse, 1, ringPulse);

      const isHostBotHazard = h.isLocal && h.fromId && h.fromId !== 'self' && h.fromId !== this.localId;
      if ((!h.isLocal || isHostBotHazard) && alive && this.hazardCooldown <= 0) {
        const dx = px - h.x;
        const dz = pz - h.z;
        const dy = Math.abs(py - h.y);
        if (dx * dx + dz * dz < SLUSH_RADIUS * SLUSH_RADIUS && dy < 3.4) {
          this.hazardCooldown = SLUSH_COOLDOWN;
          if (starActive) {
            cbs.onStarDeflect?.('slush', h.ownerName, h.projId);
          } else if (this.shieldTimer > 0) {
            this.breakShield();
            cbs.onShieldBreak?.('slush', h.ownerName, h.projId);
          } else {
            cbs.onHitHazard?.('slush', h.ownerName, h.projId);
          }
        }
      }
    }
  }

  _getForwardDownhillDir(yaw) {
    const safeYaw = Number.isFinite(yaw) ? yaw : 0;
    let dirX = -Math.sin(safeYaw);
    let dirZ = -Math.cos(safeYaw);
    if (dirZ > -0.25) {
      return { dirX: 0, dirZ: -1 };
    }
    const dLen = Math.hypot(dirX, dirZ) || 1;
    return { dirX: dirX / dLen, dirZ: dirZ / dLen };
  }

  /**
   * Reusable launcher for both the local player and AI bots so projectile visuals,
   * IDs, targeting, and network `onThrow` payloads stay 100% consistent.
   */
  launchItemForActor(actor, itemId, allTargets, callbacks) {
    if (!actor || !itemId) return null;
    const cbs = callbacks || {};
    const targets = Array.isArray(allTargets) ? allTargets : [];
    const normId = normalizeProjectileKind(itemId);
    const id = actor.id || 'actor';
    const name = actor.name || 'RIVAL';
    const ax = Number.isFinite(actor.x) ? actor.x : 0;
    const ay = Number.isFinite(actor.y) ? actor.y : 0;
    const az = Number.isFinite(actor.z) ? actor.z : 0;
    const yaw = Number.isFinite(actor.yaw) ? actor.yaw : 0;
    const isHostBot = Boolean(actor.isHostBot);
    const isLocalOwner = id === 'self' || id === this.localId || isHostBot;

    switch (normId) {
      case 'turbo':
        return { type: 'turbo', duration: 2.2, strength: 17 };

      case 'triple_turbo':
        return { type: 'turbo', duration: 1.6, strength: 14 };

      case 'shield':
        return { type: 'shield', duration: SHIELD_DURATION };

      case 'aurora_star':
        return { type: 'aurora_star', duration: AURORA_STAR_DURATION, strength: AURORA_STAR_STRENGTH };

      case 'rocket_flight':
        return { type: 'rocket_flight', duration: ROCKET_FLIGHT_DURATION, speed: ROCKET_FLIGHT_SPEED };

      case 'green_snowball': {
        const grade = (this.terrain.map && this.terrain.map.slopeGrade) || 0.215;
        const { dirX, dirZ } = this._getForwardDownhillDir(yaw);
        const x = ax + dirX * 2.2;
        const y = ay + 0.55;
        const z = az + dirZ * 2.2;
        const vx = dirX * GREEN_SNOWBALL_SPEED;
        const vz = dirZ * GREEN_SNOWBALL_SPEED;
        const vy = vz * grade;
        const projId = this._nextProjId(id);

        this._spawnProjectile({
          kind: 'green_snowball',
          projId,
          targetId: null,
          isLocal: isLocalOwner,
          ownerName: name,
          fromId: id,
          x,
          y,
          z,
          vx,
          vy,
          vz,
        });
        const payload = { kind: 'green_snowball', projId, targetId: null, x, y, z, vx, vy, vz };
        cbs.onThrow?.(payload);
        return { type: 'green_snowball', ...payload };
      }

      case 'red_snowball': {
        const grade = (this.terrain.map && this.terrain.map.slopeGrade) || 0.215;
        const { dirX, dirZ } = this._getForwardDownhillDir(yaw);
        const x = ax + dirX * 2.2;
        const y = ay + 0.55;
        const z = az + dirZ * 2.2;

        let vx = dirX * RED_SNOWBALL_SPEED;
        let vz = dirZ * RED_SNOWBALL_SPEED;
        let vy = vz * grade;

        const bestRival = this._findClosestRivalAhead(x, z, targets, id, RED_SNOWBALL_HOMING_RANGE, 34);
        const targetId = bestRival ? bestRival.id : null;
        if (bestRival) {
          const tx = bestRival.x - x;
          const ty = bestRival.y - y;
          const tz = bestRival.z - z;
          const len = Math.hypot(tx, ty, tz) || 1;
          vx = (tx / len) * RED_SNOWBALL_SPEED;
          vy = (ty / len) * RED_SNOWBALL_SPEED;
          vz = (tz / len) * RED_SNOWBALL_SPEED;
        }
        const projId = this._nextProjId(id);

        this._spawnProjectile({
          kind: 'red_snowball',
          projId,
          targetId,
          isLocal: isLocalOwner,
          ownerName: name,
          fromId: id,
          x,
          y,
          z,
          vx,
          vy,
          vz,
        });
        const payload = { kind: 'red_snowball', projId, targetId, x, y, z, vx, vy, vz };
        cbs.onThrow?.(payload);
        return { type: 'red_snowball', ...payload };
      }

      case 'blue_avalanche': {
        const { dirX, dirZ } = this._getForwardDownhillDir(yaw);
        const x = ax + dirX * 2.4;
        const y = ay + 1.4;
        const z = az + dirZ * 2.4;

        const leader = this._findLeaderTarget(targets, id);
        const targetId = leader ? leader.id : null;
        let vx = dirX * BLUE_AVALANCHE_SPEED;
        let vy = 0;
        let vz = dirZ * BLUE_AVALANCHE_SPEED;
        if (leader) {
          const tx = leader.x - x;
          const ty = leader.y - y;
          const tz = leader.z - z;
          const len = Math.hypot(tx, ty, tz) || 1;
          vx = (tx / len) * BLUE_AVALANCHE_SPEED;
          vy = (ty / len) * BLUE_AVALANCHE_SPEED;
          vz = (tz / len) * BLUE_AVALANCHE_SPEED;
        }
        const projId = this._nextProjId(id);

        this._spawnProjectile({
          kind: 'blue_avalanche',
          projId,
          targetId,
          isLocal: isLocalOwner,
          ownerName: name,
          fromId: id,
          x,
          y,
          z,
          vx,
          vy,
          vz,
        });
        const payload = { kind: 'blue_avalanche', projId, targetId, x, y, z, vx, vy, vz };
        cbs.onThrow?.(payload);
        return { type: 'blue_avalanche', ...payload };
      }

      case 'slush': {
        const dirX = -Math.sin(yaw);
        const dirZ = -Math.cos(yaw);
        const x = ax - dirX * 4.2;
        const z = az - dirZ * 4.2;
        const groundY = this.terrain.getHeight(x, z);
        const y = ay - groundY > 18 ? ay - 0.8 : groundY + 0.14;
        const projId = this._nextProjId(id);

        this._spawnSlush({
          projId,
          isLocal: isLocalOwner,
          ownerName: name,
          fromId: id,
          x,
          y,
          z,
        });
        const payload = { kind: 'slush', projId, targetId: null, x, y, z };
        cbs.onThrow?.(payload);
        return { type: 'slush', ...payload };
      }

      default:
        return null;
    }
  }

  useHeldItem(physics, remoteRidersList, callbacks) {
    if (!this.heldItem || !physics || !physics.pos || physics.crashed) return null;

    const cbs = callbacks || {};
    const usedItem = { ...this.heldItem };
    const actor = {
      id: this.localId || 'self',
      name: 'YOU',
      x: physics.pos.x,
      y: physics.pos.y,
      z: physics.pos.z,
      yaw: physics.yaw,
      isHostBot: false,
    };

    switch (this.heldItem.id) {
      case 'turbo': {
        this.heldItem = null;
        if (cbs.onUse) cbs.onUse(usedItem);
        return { type: 'turbo', duration: 2.2, strength: 17 };
      }

      case 'triple_turbo': {
        const nextCharges = (this.heldItem.charges || 1) - 1;
        if (nextCharges <= 0) {
          this.heldItem = null;
        } else {
          this.heldItem.charges = nextCharges;
        }
        if (cbs.onUse) cbs.onUse(usedItem);
        return { type: 'turbo', duration: 1.6, strength: 14 };
      }

      case 'shield': {
        this.heldItem = null;
        this.shieldTimer = SHIELD_DURATION;
        this.shieldMesh.visible = true;
        this.shieldMesh.position.copy(physics.pos);
        if (cbs.onUse) cbs.onUse(usedItem);
        return { type: 'shield', duration: SHIELD_DURATION };
      }

      case 'aurora_star': {
        this.heldItem = null;
        this.starTimer = Math.max(this.starTimer, AURORA_STAR_DURATION);
        const starMesh = this._ensureStarMesh();
        starMesh.visible = true;
        starMesh.position.copy(physics.pos);
        if (cbs.onUse) cbs.onUse(usedItem);
        return { type: 'aurora_star', duration: AURORA_STAR_DURATION, strength: AURORA_STAR_STRENGTH };
      }

      case 'rocket_flight': {
        this.heldItem = null;
        this.rocketTimer = Math.max(this.rocketTimer, ROCKET_FLIGHT_DURATION);
        const rMesh = this._ensureRocketMesh();
        rMesh.visible = true;
        rMesh.position.copy(physics.pos);
        if (cbs.onUse) cbs.onUse(usedItem);
        return { type: 'rocket_flight', duration: ROCKET_FLIGHT_DURATION, speed: ROCKET_FLIGHT_SPEED };
      }

      case 'green_snowball':
      case 'red_snowball':
      case 'snowball':
      case 'blue_avalanche':
      case 'slush': {
        this.heldItem = null;
        const result = this.launchItemForActor(actor, usedItem.id, remoteRidersList, cbs);
        if (cbs.onUse) cbs.onUse(usedItem);
        return result;
      }

      default:
        return null;
    }
  }

  spawnRemoteItemEvent(fromId, ownerName, payload) {
    if (!payload || !payload.kind) return;
    const normKind = normalizeProjectileKind(payload.kind);
    const projId = payload.projId || this._nextProjId(fromId || 'rem');
    const targetId = payload.targetId || null;

    if (normKind === 'green_snowball' || normKind === 'red_snowball' || normKind === 'blue_avalanche') {
      const defaultSpeed = normKind === 'green_snowball'
        ? GREEN_SNOWBALL_SPEED
        : normKind === 'blue_avalanche'
          ? BLUE_AVALANCHE_SPEED
          : RED_SNOWBALL_SPEED;
      const x = Number.isFinite(payload.x) ? payload.x : 0;
      const y = Number.isFinite(payload.y) ? payload.y : 0;
      const z = Number.isFinite(payload.z) ? payload.z : 0;
      const vx = Number.isFinite(payload.vx) ? payload.vx : 0;
      const vy = Number.isFinite(payload.vy) ? payload.vy : (normKind === 'blue_avalanche' ? 0 : -18);
      const vz = Number.isFinite(payload.vz) ? payload.vz : -defaultSpeed;
      this._spawnProjectile({
        kind: normKind,
        projId,
        targetId,
        isLocal: false,
        ownerName,
        fromId,
        x,
        y,
        z,
        vx,
        vy,
        vz,
      });
    } else if (normKind === 'slush') {
      const x = Number.isFinite(payload.x) ? payload.x : 0;
      const y = Number.isFinite(payload.y) ? payload.y : 0;
      const z = Number.isFinite(payload.z) ? payload.z : 0;
      this._spawnSlush({ projId, isLocal: false, ownerName, fromId, x, y, z });
    }
  }

  breakShield() {
    if (this.shieldTimer > 0) {
      this.shieldTimer = 0;
      this.shieldMesh.visible = false;
      return true;
    }
    return false;
  }

  getHeldItem() {
    return this.heldItem ? { ...this.heldItem } : null;
  }

  getDraftCharge() {
    return this.draftCharge;
  }

  isShielded() {
    return this.shieldTimer > 0;
  }

  isStarActive() {
    return this.starTimer > 0;
  }

  isRocketActive() {
    return this.rocketTimer > 0;
  }
}
