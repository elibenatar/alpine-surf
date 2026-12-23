import * as THREE from 'three';

const BOX_SIZE = 2.15;
const BOX_PICKUP_DIST = 3.6;
const BOX_PICKUP_DIST_SQ = BOX_PICKUP_DIST * BOX_PICKUP_DIST;
const BOX_RESPAWN_TIME = 6.0;
const BOX_ROW_STEP = 190;

const SNOWBALL_SPEED = 88.0;
const SNOWBALL_HOMING_RANGE = 95.0;
const SNOWBALL_HIT_DIST = 3.2;
const SNOWBALL_HIT_DIST_SQ = SNOWBALL_HIT_DIST * SNOWBALL_HIT_DIST;
const SNOWBALL_LIFE = 4.6;

const SLUSH_RADIUS = 5.5;
const SLUSH_LIFE = 22.0;
const SLUSH_COOLDOWN = 1.6;

const SHIELD_DURATION = 8.0;

const DRAFT_MIN_Z_DELTA = 4.0;
const DRAFT_MAX_Z_DELTA = 28.0;
const DRAFT_MAX_DX = 4.8;
const DRAFT_MAX_DY = 10.0;

const ITEM_DEFS = {
  turbo: { id: 'turbo', name: 'TURBO ROCKET', icon: '🚀' },
  triple_turbo: { id: 'triple_turbo', name: 'TRIPLE BOOST', icon: '🔥', charges: 3 },
  shield: { id: 'shield', name: 'ICE SHIELD', icon: '🛡️' },
  snowball: { id: 'snowball', name: 'SNOWBALL', icon: '❄️' },
  slush: { id: 'slush', name: 'SLUSH DROP', icon: '💧' },
};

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
 * Ice Shield bubble, homing Snowballs, and Slush Slick hazards for Race Mode.
 */
export class RaceItemSystem {
  constructor(scene, terrain, course) {
    this.scene = scene;
    this.terrain = terrain;
    this.course = course;

    this.boxes = [];
    this.projectiles = [];
    this.hazards = [];

    this.heldItem = null;
    this.shieldTimer = 0;
    this.draftCharge = 0;
    this.hazardCooldown = 0;
    this.snowballHitCooldown = 0;

    this._elapsed = 0;
    this._lastDrafting = false;

    // Reusable scratch objects (zero per-frame allocations)
    this._upVec = new THREE.Vector3(0, 1, 0);
    this._tmpNormal = new THREE.Vector3();
    this._tmpQuat = new THREE.Quaternion();

    this._initSharedAssets();
    this._initShieldMesh();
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

    this._snowballGeo = new THREE.SphereGeometry(0.95, 14, 12);
    this._snowballGlowGeo = new THREE.SphereGeometry(1.42, 12, 10);
    this._snowballLocalMat = new THREE.MeshStandardMaterial({
      color: 0xe6fbff,
      emissive: 0x48e5ff,
      emissiveIntensity: 0.88,
      roughness: 0.22,
      metalness: 0.15,
    });
    this._snowballLocalGlowMat = new THREE.MeshBasicMaterial({
      color: 0x48e5ff,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
    });
    this._snowballRemoteMat = new THREE.MeshStandardMaterial({
      color: 0xffe8fa,
      emissive: 0xff4fd8,
      emissiveIntensity: 0.95,
      roughness: 0.22,
      metalness: 0.18,
    });
    this._snowballRemoteGlowMat = new THREE.MeshBasicMaterial({
      color: 0xff4fd8,
      transparent: true,
      opacity: 0.34,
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

    this._sharedGeos = new Set([
      this._boxGeo,
      this._boxFrameGeo,
      this._boxHaloGeo,
      this._snowballGeo,
      this._snowballGlowGeo,
      this._slushGeo,
      this._slushRingGeo,
      this._shieldShellGeo,
      this._shieldWireGeo,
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

    this.heldItem = null;
    this.shieldTimer = 0;
    this.draftCharge = 0;
    this.hazardCooldown = 0;
    this.snowballHitCooldown = 0;
    this._lastDrafting = false;
    this.shieldMesh.visible = false;
  }

  spawnBoxesForRace(seed, finishZ) {
    this._clearBoxes();
    if (!Number.isFinite(finishZ) || finishZ >= -110) return;

    const rng = createRng(seed);
    const grade = (this.terrain.map && this.terrain.map.slopeGrade) || 0.215;
    const minZ = finishZ + 90;

    let z = -110;
    let rowIdx = 0;
    while (z >= minZ) {
      const ch = this.course && typeof this.course.getChunkAtZ === 'function'
        ? this.course.getChunkAtZ(z)
        : null;
      const isSurf = Boolean(ch && ch.kind === 'surf');
      const centerX = this.terrain.getValleyCenterX(z);
      const count = rng() < 0.62 ? 3 : 2;
      const spacing = isSurf ? 10.2 : 8.4;
      const rowOffset = isSurf ? 0 : (rng() - 0.5) * 9.0;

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

        this.boxes.push({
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
        });
      }

      rowIdx++;
      z -= BOX_ROW_STEP + (rng() - 0.5) * 18;
    }
  }

  _rollItem(racePlace, raceTotal) {
    const total = Math.max(1, raceTotal || 1);
    const place = Math.max(1, Math.min(total, racePlace || 1));
    const placeFrac = place / total;
    const r = Math.random();

    let id = 'turbo';
    if (place === 1) {
      // Leader pool: defensive/trap focused, never triple_turbo
      if (r < 0.36) id = 'shield';
      else if (r < 0.70) id = 'slush';
      else if (r < 0.90) id = 'turbo';
      else id = 'snowball';
    } else if (placeFrac >= 0.72) {
      // Back / trailing comeback pool
      if (r < 0.44) id = 'triple_turbo';
      else if (r < 0.74) id = 'turbo';
      else if (r < 0.94) id = 'snowball';
      else id = 'shield';
    } else {
      // Middle pack balanced pool
      if (r < 0.28) id = 'turbo';
      else if (r < 0.56) id = 'snowball';
      else if (r < 0.78) id = 'shield';
      else if (r < 0.94) id = 'slush';
      else id = 'triple_turbo';
    }

    const def = ITEM_DEFS[id];
    return def.charges ? { ...def } : { id: def.id, name: def.name, icon: def.icon };
  }

  _spawnSnowball({ isLocal, ownerName, fromId, x, y, z, vx, vy, vz }) {
    const group = new THREE.Group();
    const core = new THREE.Mesh(
      this._snowballGeo,
      isLocal ? this._snowballLocalMat : this._snowballRemoteMat
    );
    const glow = new THREE.Mesh(
      this._snowballGlowGeo,
      isLocal ? this._snowballLocalGlowMat : this._snowballRemoteGlowMat
    );
    group.add(core);
    group.add(glow);
    group.position.set(x, y, z);
    this.scene.add(group);

    this.projectiles.push({
      mesh: group,
      core,
      isLocal,
      ownerName: ownerName || 'RIVAL',
      fromId: fromId || null,
      pos: new THREE.Vector3(x, y, z),
      vel: new THREE.Vector3(vx, vy, vz),
      life: SNOWBALL_LIFE,
      hitIds: new Set(),
    });
  }

  _spawnSlush({ isLocal, ownerName, fromId, x, y, z }) {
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
      mesh: group,
      ring,
      isLocal,
      ownerName: ownerName || 'RIVAL',
      fromId: fromId || null,
      x,
      y: placeY,
      z,
      life: SLUSH_LIFE,
      maxLife: SLUSH_LIFE,
    });
  }

  update(dt, physics, remoteRidersList, racePlace, raceTotal, callbacks) {
    const safeDt = Math.min(0.1, Math.max(0.0001, dt || 0.016));
    this._elapsed += safeDt;
    if (this.hazardCooldown > 0) this.hazardCooldown = Math.max(0, this.hazardCooldown - safeDt);
    if (this.snowballHitCooldown > 0) this.snowballHitCooldown = Math.max(0, this.snowballHitCooldown - safeDt);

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
          box.respawnTimer = BOX_RESPAWN_TIME;
          box.mesh.visible = false;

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

    // 3. Slipstream drafting behind rivals (downhill is -Z)
    let drafting = false;
    let bestAlign = 0;
    if (alive && riders.length > 0 && (physics.speed === undefined || physics.speed > 8)) {
      for (let i = 0; i < riders.length; i++) {
        const r = riders[i];
        if (!r || !Number.isFinite(r.z)) continue;
        const zDelta = pz - r.z; // > 0 means rival is ahead downhill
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

    // 4. Update Snowball projectiles
    const grade = (this.terrain.map && this.terrain.map.slopeGrade) || 0.215;
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const proj = this.projectiles[i];
      proj.life -= safeDt;
      if (proj.life <= 0) {
        this._removeObjectClean(proj.mesh);
        this.projectiles.splice(i, 1);
        continue;
      }

      // Gentle homing for local snowballs toward closest rival ahead within 95m
      if (proj.isLocal && riders.length > 0) {
        let bestRival = null;
        let bestDistSq = SNOWBALL_HOMING_RANGE * SNOWBALL_HOMING_RANGE;
        for (let rIdx = 0; rIdx < riders.length; rIdx++) {
          const r = riders[rIdx];
          if (!r || proj.hitIds.has(r.id)) continue;
          const dz = proj.pos.z - r.z; // positive when rival is ahead
          if (dz < 0 || dz > SNOWBALL_HOMING_RANGE) continue;
          const dx = r.x - proj.pos.x;
          if (Math.abs(dx) > 28) continue;
          const dSq = dx * dx + dz * dz;
          if (dSq < bestDistSq) {
            bestDistSq = dSq;
            bestRival = r;
          }
        }
        if (bestRival) {
          const tx = bestRival.x - proj.pos.x;
          const ty = bestRival.y - proj.pos.y;
          const tz = bestRival.z - proj.pos.z;
          const len = Math.hypot(tx, ty, tz) || 1;
          const steer = Math.min(1, safeDt * 4.2);
          proj.vel.x += ((tx / len) * SNOWBALL_SPEED - proj.vel.x) * steer;
          proj.vel.y += ((ty / len) * SNOWBALL_SPEED - proj.vel.y) * steer;
          proj.vel.z += ((tz / len) * SNOWBALL_SPEED - proj.vel.z) * steer;
          const spd = proj.vel.length() || 1;
          proj.vel.multiplyScalar(SNOWBALL_SPEED / spd);
        }
      }

      proj.pos.addScaledVector(proj.vel, safeDt);

      // Hug above terrain on downhill hills so projectiles stay visible and clean
      const groundY = this.terrain.getHeight(proj.pos.x, proj.pos.z);
      if (proj.pos.y < groundY + 1.05 && proj.pos.y > groundY - 24) {
        proj.pos.y = groundY + 1.05;
        const slopeVy = proj.vel.z * grade;
        if (proj.vel.y < slopeVy) proj.vel.y = slopeVy;
      }

      proj.mesh.position.copy(proj.pos);
      proj.core.rotation.x += safeDt * 8.0;
      proj.core.rotation.y += safeDt * 5.0;

      let removed = false;
      if (proj.isLocal) {
        for (let rIdx = 0; rIdx < riders.length; rIdx++) {
          const r = riders[rIdx];
          if (!r || proj.hitIds.has(r.id)) continue;
          const dx = r.x - proj.pos.x;
          const dy = r.y - proj.pos.y;
          const dz = r.z - proj.pos.z;
          if (dx * dx + dy * dy + dz * dz < SNOWBALL_HIT_DIST_SQ) {
            proj.hitIds.add(r.id);
            if (cbs.onHitTarget) cbs.onHitTarget(r.id, 'snowball');
            this._removeObjectClean(proj.mesh);
            this.projectiles.splice(i, 1);
            removed = true;
            break;
          }
        }
      } else if (alive && this.snowballHitCooldown <= 0) {
        const dx = px - proj.pos.x;
        const dy = py - proj.pos.y;
        const dz = pz - proj.pos.z;
        if (dx * dx + dy * dy + dz * dz < SNOWBALL_HIT_DIST_SQ) {
          this.snowballHitCooldown = 0.5;
          this._removeObjectClean(proj.mesh);
          this.projectiles.splice(i, 1);
          removed = true;
          if (this.shieldTimer > 0) {
            this.breakShield();
            if (cbs.onShieldBreak) cbs.onShieldBreak();
          } else if (cbs.onHitHazard) {
            cbs.onHitHazard('snowball', proj.ownerName);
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

      if (!h.isLocal && alive && this.hazardCooldown <= 0) {
        const dx = px - h.x;
        const dz = pz - h.z;
        const dy = Math.abs(py - h.y);
        if (dx * dx + dz * dz < SLUSH_RADIUS * SLUSH_RADIUS && dy < 3.4) {
          this.hazardCooldown = SLUSH_COOLDOWN;
          if (this.shieldTimer > 0) {
            this.breakShield();
            if (cbs.onShieldBreak) cbs.onShieldBreak();
          } else if (cbs.onHitHazard) {
            cbs.onHitHazard('slush', h.ownerName);
          }
        }
      }
    }
  }

  useHeldItem(physics, remoteRidersList, callbacks) {
    if (!this.heldItem || !physics || !physics.pos || physics.crashed) return null;

    const cbs = callbacks || {};
    const usedItem = { ...this.heldItem };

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

      case 'snowball': {
        this.heldItem = null;
        const grade = (this.terrain.map && this.terrain.map.slopeGrade) || 0.215;
        const yaw = Number.isFinite(physics.yaw) ? physics.yaw : 0;
        let dirX = -Math.sin(yaw);
        let dirZ = -Math.cos(yaw);
        // Ensure snowballs always launch downhill forward (-Z)
        if (dirZ > -0.25) {
          dirX = 0;
          dirZ = -1;
        } else {
          const dLen = Math.hypot(dirX, dirZ) || 1;
          dirX /= dLen;
          dirZ /= dLen;
        }

        const x = physics.pos.x + dirX * 2.2;
        const y = physics.pos.y + 0.55;
        const z = physics.pos.z + dirZ * 2.2;

        let vx = dirX * SNOWBALL_SPEED;
        let vz = dirZ * SNOWBALL_SPEED;
        let vy = vz * grade;

        // Pre-aim gently toward closest rival ahead if inside homing cone
        const riders = Array.isArray(remoteRidersList) ? remoteRidersList : [];
        let bestRival = null;
        let bestDistSq = SNOWBALL_HOMING_RANGE * SNOWBALL_HOMING_RANGE;
        for (let i = 0; i < riders.length; i++) {
          const r = riders[i];
          if (!r) continue;
          const dz = z - r.z;
          if (dz < 2 || dz > SNOWBALL_HOMING_RANGE) continue;
          const dx = r.x - x;
          if (Math.abs(dx) > 26) continue;
          const dSq = dx * dx + dz * dz;
          if (dSq < bestDistSq) {
            bestDistSq = dSq;
            bestRival = r;
          }
        }
        if (bestRival) {
          const tx = bestRival.x - x;
          const ty = bestRival.y - y;
          const tz = bestRival.z - z;
          const len = Math.hypot(tx, ty, tz) || 1;
          vx = (tx / len) * SNOWBALL_SPEED;
          vy = (ty / len) * SNOWBALL_SPEED;
          vz = (tz / len) * SNOWBALL_SPEED;
        }

        this._spawnSnowball({ isLocal: true, ownerName: 'YOU', fromId: 'self', x, y, z, vx, vy, vz });
        if (cbs.onThrow) cbs.onThrow({ kind: 'snowball', x, y, z, vx, vy, vz });
        if (cbs.onUse) cbs.onUse(usedItem);
        return { type: 'snowball', x, y, z, vx, vy, vz };
      }

      case 'slush': {
        this.heldItem = null;
        const yaw = Number.isFinite(physics.yaw) ? physics.yaw : 0;
        const dirX = -Math.sin(yaw);
        const dirZ = -Math.cos(yaw);
        const x = physics.pos.x - dirX * 4.2;
        const z = physics.pos.z - dirZ * 4.2;
        const groundY = this.terrain.getHeight(x, z);
        const y = physics.pos.y - groundY > 18 ? physics.pos.y - 0.8 : groundY + 0.14;

        this._spawnSlush({ isLocal: true, ownerName: 'YOU', fromId: 'self', x, y, z });
        if (cbs.onThrow) cbs.onThrow({ kind: 'slush', x, y, z });
        if (cbs.onUse) cbs.onUse(usedItem);
        return { type: 'slush', x, y, z };
      }

      default:
        return null;
    }
  }

  spawnRemoteItemEvent(fromId, ownerName, payload) {
    if (!payload || !payload.kind) return;
    if (payload.kind === 'snowball') {
      const x = Number.isFinite(payload.x) ? payload.x : 0;
      const y = Number.isFinite(payload.y) ? payload.y : 0;
      const z = Number.isFinite(payload.z) ? payload.z : 0;
      const vx = Number.isFinite(payload.vx) ? payload.vx : 0;
      const vy = Number.isFinite(payload.vy) ? payload.vy : -18;
      const vz = Number.isFinite(payload.vz) ? payload.vz : -SNOWBALL_SPEED;
      this._spawnSnowball({ isLocal: false, ownerName, fromId, x, y, z, vx, vy, vz });
    } else if (payload.kind === 'slush') {
      const x = Number.isFinite(payload.x) ? payload.x : 0;
      const y = Number.isFinite(payload.y) ? payload.y : 0;
      const z = Number.isFinite(payload.z) ? payload.z : 0;
      this._spawnSlush({ isLocal: false, ownerName, fromId, x, y, z });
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
}
