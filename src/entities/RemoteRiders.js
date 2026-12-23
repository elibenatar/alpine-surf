import * as THREE from 'three';
import { RiderMesh } from './RiderMesh.js';

const NAMEPLATE_HEIGHT = 2.45;
const POS_LERP_RATE = 14;
const ROT_LERP_RATE = 14;
const MAX_EXTRAPOLATION = 0.14;
const SNAP_DISTANCE_SQ = 28 * 28;
const WORLD_UP = new THREE.Vector3(0, 1, 0);
const BOOST_GOLD = new THREE.Color('#ffd84d');
const BOOST_CYAN = new THREE.Color('#38f3ff');

function lerpAngle(current, target, alpha) {
  const diff = Math.atan2(Math.sin(target - current), Math.cos(target - current));
  return current + diff * alpha;
}

function createNameplateSprite(name, color, isBot = false) {
  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');

  const label = String(name || 'RIDER').trim().slice(0, 18).toUpperCase();
  const accent = color || '#38e8ff';

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Measure text & optional [BOT] badge to size pill cleanly
  ctx.font = '800 22px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  const textW = ctx.measureText(label).width;
  const badgeText = 'BOT';
  let badgeW = 0;
  const badgeGap = isBot ? 8 : 0;
  if (isBot) {
    ctx.font = '900 16px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    badgeW = Math.ceil(ctx.measureText(badgeText).width + 14);
    ctx.font = '800 22px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  }

  const pillW = Math.min(308, Math.max(104, textW + badgeW + badgeGap + 52));
  const pillH = 44;
  const pillX = (canvas.width - pillW) / 2;
  const pillY = (canvas.height - pillH) / 2;
  const r = pillH / 2;

  // Rounded dark translucent pill backdrop
  ctx.beginPath();
  ctx.moveTo(pillX + r, pillY);
  ctx.lineTo(pillX + pillW - r, pillY);
  ctx.arc(pillX + pillW - r, pillY + r, r, -Math.PI / 2, Math.PI / 2);
  ctx.lineTo(pillX + r, pillY + pillH);
  ctx.arc(pillX + r, pillY + r, r, Math.PI / 2, -Math.PI / 2);
  ctx.closePath();

  ctx.fillStyle = isBot ? 'rgba(12, 24, 38, 0.84)' : 'rgba(10, 18, 30, 0.78)';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = accent;
  ctx.stroke();

  // Player color beacon dot
  const dotX = pillX + 20;
  const dotY = pillY + pillH / 2;
  ctx.beginPath();
  ctx.arc(dotX, dotY, 6, 0, Math.PI * 2);
  ctx.fillStyle = accent;
  ctx.fill();

  let textX = dotX + 14;
  if (isBot) {
    const bx = textX;
    const bh = 22;
    const by = dotY - bh / 2;
    const br = 6;
    ctx.beginPath();
    ctx.moveTo(bx + br, by);
    ctx.lineTo(bx + badgeW - br, by);
    ctx.arc(bx + badgeW - br, by + br, br, -Math.PI / 2, Math.PI / 2);
    ctx.lineTo(bx + br, by + bh);
    ctx.arc(bx + br, by + br, br, Math.PI / 2, -Math.PI / 2);
    ctx.closePath();
    ctx.fillStyle = 'rgba(56, 232, 255, 0.24)';
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#67e8f9';
    ctx.stroke();

    ctx.font = '900 15px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillStyle = '#a5f3fc';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(badgeText, bx + badgeW / 2, dotY + 0.5);

    ctx.font = '800 22px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    textX = bx + badgeW + badgeGap;
  }

  // Crisp player name
  ctx.fillStyle = '#f8fbff';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const maxTextW = Math.max(24, pillX + pillW - 14 - textX);
  ctx.fillText(label, textX, dotY + 1, maxTextW);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;

  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });

  const sprite = new THREE.Sprite(material);
  sprite.scale.set(4.1, 0.82, 1);
  sprite.renderOrder = 10;
  return sprite;
}

function disposeObjectResources(obj) {
  obj.traverse((child) => {
    if (child.geometry && !child.userData?.isSharedGeo) {
      child.geometry.dispose();
    }
    if (child.material) {
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      for (const mat of mats) {
        if (mat.map) mat.map.dispose();
        mat.dispose();
      }
    }
  });
}

function applyRiderTint(riderMesh, colorHex) {
  const tint = new THREE.Color(colorHex || '#38e8ff');
  const torso = riderMesh.parts?.torsoGroup;
  let jacketMat = null;

  if (torso) {
    torso.traverse((child) => {
      if (!jacketMat && child.isMesh && child.material && child.parent === torso) {
        jacketMat = child.material;
      }
    });
  }

  riderMesh.root.traverse((child) => {
    if (!child.isMesh || !child.material) return;
    if (child.userData?.isRemoteFx) return;
    if (child.userData?.isRemoteBeacon) {
      child.material.color.copy(tint);
      if (child.material.emissive) child.material.emissive.copy(tint);
      return;
    }
    if (jacketMat && child.material === jacketMat) {
      child.material.color.copy(tint);
    }
  });
}

/**
 * Manages dead-reckoned, interpolated 3D remote riders & bots with item FX and nameplates.
 */
export class RemoteRiders {
  constructor(scene) {
    this.scene = scene;
    this.entries = new Map(); // id -> remote rider record
    this._fxTime = 0;
    this._extrapolatedPos = new THREE.Vector3();
    this._tmpColor = new THREE.Color();

    // Shared FX geometries — never disposed inside _disposeEntry
    this._sharedRingGeo = new THREE.RingGeometry(0.95, 1.25, 24);
    this._sharedRingGeo.rotateX(-Math.PI / 2);
    this._sharedShieldGeo = new THREE.IcosahedronGeometry(1.55, 1);
    this._sharedShieldWireGeo = new THREE.IcosahedronGeometry(1.58, 1);
    this._sharedStarGeo = new THREE.IcosahedronGeometry(1.72, 1);
  }

  _createEntry(player) {
    const riderType = player.rider === 'skier' ? 'skier' : 'snowboard';
    const color = player.color || '#38e8ff';
    const name = player.name || 'RIDER';
    const isBot = Boolean(player.isBot);

    const riderMesh = new RiderMesh(this.scene);
    riderMesh.setRiderType(riderType);
    riderMesh.root.visible = false;

    const beaconMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color),
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const beaconRing = new THREE.Mesh(this._sharedRingGeo, beaconMat);
    beaconRing.position.set(0, -0.82, 0);
    beaconRing.userData.isRemoteBeacon = true;
    beaconRing.userData.isSharedGeo = true;
    riderMesh.root.add(beaconRing);

    // Ice Shield bubble (shell + wireframe)
    const shieldGroup = new THREE.Group();
    shieldGroup.position.set(0, 0.25, 0);
    shieldGroup.visible = false;

    const shieldMat = new THREE.MeshBasicMaterial({
      color: 0x67e8f9,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const shieldMesh = new THREE.Mesh(this._sharedShieldGeo, shieldMat);
    shieldMesh.userData.isRemoteFx = true;
    shieldMesh.userData.isSharedGeo = true;
    shieldGroup.add(shieldMesh);

    const shieldWireMat = new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
      wireframe: true,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
    });
    const shieldWire = new THREE.Mesh(this._sharedShieldWireGeo, shieldWireMat);
    shieldWire.userData.isRemoteFx = true;
    shieldWire.userData.isSharedGeo = true;
    shieldGroup.add(shieldWire);

    riderMesh.root.add(shieldGroup);

    // Aurora Star rainbow aura shell
    const starMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.3,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const starAura = new THREE.Mesh(this._sharedStarGeo, starMat);
    starAura.position.set(0, 0.25, 0);
    starAura.visible = false;
    starAura.userData.isRemoteFx = true;
    starAura.userData.isSharedGeo = true;
    riderMesh.root.add(starAura);

    // Compact little rocket engine strapped to the back tip of the skis/snowboard
    const rocketGroup = new THREE.Group();
    const mountY = -0.72;
    const mountZ = 1.08;
    const rBodyGeo = new THREE.CylinderGeometry(0.14, 0.16, 0.44, 8);
    rBodyGeo.rotateX(Math.PI / 2);
    const rBodyMat = new THREE.MeshStandardMaterial({
      color: 0xff3b4e,
      emissive: 0x6b0b18,
      emissiveIntensity: 0.35,
      roughness: 0.28,
      metalness: 0.48,
    });
    const rBody = new THREE.Mesh(rBodyGeo, rBodyMat);
    rBody.position.set(0, mountY, mountZ + 0.08);
    rBody.userData.isRemoteFx = true;

    const rNozzleGeo = new THREE.CylinderGeometry(0.11, 0.17, 0.16, 8);
    rNozzleGeo.rotateX(Math.PI / 2);
    const rNozzleMat = new THREE.MeshStandardMaterial({
      color: 0x263242,
      roughness: 0.45,
      metalness: 0.65,
    });
    const rNozzle = new THREE.Mesh(rNozzleGeo, rNozzleMat);
    rNozzle.position.set(0, mountY, mountZ + 0.36);
    rNozzle.userData.isRemoteFx = true;

    const rocketFlameGeo = new THREE.ConeGeometry(0.15, 1.15, 8);
    rocketFlameGeo.rotateX(Math.PI / 2);
    const rocketFlameMat = new THREE.MeshBasicMaterial({
      color: 0xffae2b,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const rocketFlame = new THREE.Mesh(rocketFlameGeo, rocketFlameMat);
    rocketFlame.position.set(0, mountY, mountZ + 0.98);
    rocketFlame.userData.isRemoteFx = true;
    rocketGroup.add(rBody, rNozzle, rocketFlame);
    rocketGroup.visible = false;
    rocketGroup.userData.isRemoteFx = true;
    riderMesh.root.add(rocketGroup);

    applyRiderTint(riderMesh, color);

    const nameplate = createNameplateSprite(name, color, isBot);
    nameplate.visible = false;
    this.scene.add(nameplate);

    const pos = new THREE.Vector3(0, 0, 0);
    const targetPos = new THREE.Vector3(0, 0, 0);
    const targetVel = new THREE.Vector3(0, 0, 0);

    return {
      id: player.id,
      name,
      color,
      baseColor: new THREE.Color(color),
      riderType,
      isBot,
      riderMesh,
      beaconRing,
      shieldGroup,
      shieldMesh,
      shieldWire,
      starAura,
      rocketGroup,
      rocketFlame,
      nameplate,
      hasState: false,
      targetPos,
      targetVel,
      timeSincePacket: 0,
      lastPacketTs: null,
      targetYaw: 0,
      targetRailYaw: 0,
      targetCarveLean: 0,
      targetTuckAmount: 0,
      targetFlipAngle: 0,
      shielded: false,
      starActive: false,
      rocketActive: false,
      boosting: false,
      spinout: false,
      spinoutAngle: 0,
      fxPhase: Math.random() * Math.PI * 2,
      fakePhysics: {
        pos,
        state: 'RIDING',
        surfaceNormal: WORLD_UP.clone(),
        yaw: 0,
        railYaw: 0,
        grindSide: 1,
        crashed: false,
        trickFlipAngle: 0,
        carveLean: 0,
        crouchBounce: 0,
        isGrabbing: false,
        tuckAmount: 0,
        activeGrabName: '',
      },
    };
  }

  _refreshNameplate(entry) {
    if (entry.nameplate) {
      this.scene.remove(entry.nameplate);
      if (entry.nameplate.material?.map) entry.nameplate.material.map.dispose();
      if (entry.nameplate.material) entry.nameplate.material.dispose();
    }
    const wasVisible = entry.hasState;
    entry.nameplate = createNameplateSprite(entry.name, entry.color, entry.isBot);
    entry.nameplate.visible = wasVisible;
    entry.nameplate.position.set(
      entry.fakePhysics.pos.x,
      entry.fakePhysics.pos.y + NAMEPLATE_HEIGHT,
      entry.fakePhysics.pos.z
    );
    this.scene.add(entry.nameplate);
  }

  _disposeEntry(entry) {
    if (!entry) return;
    // Remove shared-geometry FX meshes and dispose only their materials
    if (entry.beaconRing) {
      entry.riderMesh.root.remove(entry.beaconRing);
      if (entry.beaconRing.material) entry.beaconRing.material.dispose();
    }
    if (entry.shieldGroup) {
      entry.riderMesh.root.remove(entry.shieldGroup);
      if (entry.shieldMesh?.material) entry.shieldMesh.material.dispose();
      if (entry.shieldWire?.material) entry.shieldWire.material.dispose();
    }
    if (entry.starAura) {
      entry.riderMesh.root.remove(entry.starAura);
      if (entry.starAura.material) entry.starAura.material.dispose();
    }

    this.scene.remove(entry.riderMesh.root);
    disposeObjectResources(entry.riderMesh.root);

    if (entry.nameplate) {
      this.scene.remove(entry.nameplate);
      if (entry.nameplate.material?.map) entry.nameplate.material.map.dispose();
      if (entry.nameplate.material) entry.nameplate.material.dispose();
    }
  }

  /**
   * Synchronize active remote riders (and bots) with the room's player list (excluding selfId).
   */
  syncPlayers(players, selfId) {
    const activeIds = new Set();

    for (const p of players || []) {
      if (!p || !p.id || p.id === selfId) continue;
      activeIds.add(p.id);

      const nextType = p.rider === 'skier' ? 'skier' : 'snowboard';
      const nextColor = p.color || '#38e8ff';
      const nextName = p.name || 'RIDER';
      const nextIsBot = Boolean(p.isBot);

      let entry = this.entries.get(p.id);
      if (!entry) {
        entry = this._createEntry({
          id: p.id,
          rider: nextType,
          color: nextColor,
          name: nextName,
          isBot: nextIsBot,
        });
        this.entries.set(p.id, entry);
        continue;
      }

      let retint = false;
      let refreshPlate = false;
      if (entry.riderType !== nextType) {
        entry.riderType = nextType;
        entry.riderMesh.setRiderType(nextType);
        retint = true;
      }
      if (entry.color !== nextColor) {
        entry.color = nextColor;
        entry.baseColor.set(nextColor);
        retint = true;
        refreshPlate = true;
      }
      if (entry.name !== nextName) {
        entry.name = nextName;
        refreshPlate = true;
      }
      if (entry.isBot !== nextIsBot) {
        entry.isBot = nextIsBot;
        refreshPlate = true;
      }
      if (retint) {
        applyRiderTint(entry.riderMesh, entry.color);
      }
      if (refreshPlate) {
        this._refreshNameplate(entry);
      }
    }

    for (const [id, entry] of this.entries) {
      if (!activeIds.has(id)) {
        this._disposeEntry(entry);
        this.entries.delete(id);
      }
    }
  }

  /**
   * Store the latest networked snapshot for short-horizon dead-reckoning interpolation.
   */
  updateRemoteState(id, snapshot, packetTs = null) {
    if (!id || !snapshot) return;
    let entry = this.entries.get(id);
    if (!entry) {
      entry = this._createEntry({
        id,
        name: snapshot.name || 'RIDER',
        color: snapshot.color || '#38e8ff',
        rider: snapshot.rider || 'snowboard',
        isBot: Boolean(snapshot.isBot),
      });
      this.entries.set(id, entry);
    }

    // Keep visual type/color/name/bot badge synced if snapshot updates before lobby packet
    const snapType = snapshot.rider === 'skier' ? 'skier' : 'snowboard';
    let retint = false;
    let refreshPlate = false;
    if (snapshot.rider && entry.riderType !== snapType) {
      entry.riderType = snapType;
      entry.riderMesh.setRiderType(snapType);
      retint = true;
    }
    if (snapshot.color && entry.color !== snapshot.color) {
      entry.color = snapshot.color;
      entry.baseColor.set(snapshot.color);
      retint = true;
      refreshPlate = true;
    }
    if (snapshot.name && entry.name !== snapshot.name) {
      entry.name = snapshot.name;
      refreshPlate = true;
    }
    if (typeof snapshot.isBot === 'boolean' && entry.isBot !== snapshot.isBot) {
      entry.isBot = snapshot.isBot;
      refreshPlate = true;
    }
    if (retint) {
      applyRiderTint(entry.riderMesh, entry.color);
    }
    if (refreshPlate) {
      this._refreshNameplate(entry);
    }

    entry.targetPos.set(snapshot.x || 0, snapshot.y || 0, snapshot.z || 0);
    entry.targetVel.set(
      Number.isFinite(snapshot.vx) ? snapshot.vx : 0,
      Number.isFinite(snapshot.vy) ? snapshot.vy : 0,
      Number.isFinite(snapshot.vz) ? snapshot.vz : 0
    );
    entry.timeSincePacket = 0;
    if (Number.isFinite(packetTs)) {
      entry.lastPacketTs = packetTs;
    }

    entry.targetYaw = Number.isFinite(snapshot.yaw) ? snapshot.yaw : 0;
    entry.targetRailYaw = Number.isFinite(snapshot.railYaw) ? snapshot.railYaw : 0;
    entry.targetCarveLean = Number.isFinite(snapshot.carveLean) ? snapshot.carveLean : 0;
    entry.targetTuckAmount = Number.isFinite(snapshot.tuckAmount) ? snapshot.tuckAmount : 0;
    entry.targetFlipAngle = Number.isFinite(snapshot.flipAngle) ? snapshot.flipAngle : 0;

    entry.shielded = Boolean(snapshot.shielded);
    entry.starActive = Boolean(snapshot.starActive);
    entry.rocketActive = Boolean(snapshot.rocketActive);
    entry.boosting = Boolean(snapshot.boosting);
    const nextSpinout = Boolean(snapshot.spinout);
    if (!nextSpinout && entry.spinout) {
      entry.spinoutAngle = 0;
    }
    entry.spinout = nextSpinout;

    const fp = entry.fakePhysics;
    const rawState = typeof snapshot.state === 'string' ? snapshot.state : 'RIDING';
    // Normalize legacy 'AIR' state name to 'AIRBORNE' so RiderMesh animates properly
    fp.state = rawState === 'AIR' ? 'AIRBORNE' : rawState;
    fp.crashed = Boolean(snapshot.crashed);
    // Only allow aerial grab/flip poses while genuinely airborne
    const isAirborne = fp.state === 'AIRBORNE';
    fp.isGrabbing = isAirborne && Boolean(snapshot.isGrabbing);
    if (!isAirborne) {
      entry.targetFlipAngle = 0;
      fp.trickFlipAngle = 0;
    }

    // Snap cleanly on first packet or large respawn jump
    if (!entry.hasState || fp.pos.distanceToSquared(entry.targetPos) > SNAP_DISTANCE_SQ) {
      fp.pos.copy(entry.targetPos);
      fp.yaw = entry.targetYaw;
      fp.railYaw = entry.targetRailYaw;
      fp.carveLean = entry.targetCarveLean;
      fp.tuckAmount = entry.targetTuckAmount;
      fp.trickFlipAngle = isAirborne ? entry.targetFlipAngle : 0;
      entry.spinoutAngle = 0;
      entry.riderMesh.root.rotation.set(0, 0, 0);
      entry.hasState = true;
      entry.riderMesh.root.visible = true;
      entry.nameplate.visible = true;
    }
  }

  /**
   * Smoothly dead-reckon & interpolate all remote riders and update meshes, FX, and nameplates.
   */
  update(dt) {
    const safeDt = Math.min(0.1, Math.max(0.001, dt || 0.016));
    const posAlpha = 1 - Math.exp(-POS_LERP_RATE * safeDt);
    const rotAlpha = 1 - Math.exp(-ROT_LERP_RATE * safeDt);
    this._fxTime += safeDt;
    const t = this._fxTime;

    for (const entry of this.entries.values()) {
      if (!entry.hasState) continue;

      const fp = entry.fakePhysics;

      // Short-horizon velocity dead-reckoning capped at MAX_EXTRAPOLATION
      entry.timeSincePacket += safeDt;
      const extrap = Math.min(MAX_EXTRAPOLATION, entry.timeSincePacket);
      this._extrapolatedPos.copy(entry.targetPos).addScaledVector(entry.targetVel, extrap);

      if (fp.pos.distanceToSquared(this._extrapolatedPos) > SNAP_DISTANCE_SQ) {
        fp.pos.copy(entry.targetPos);
      } else {
        fp.pos.lerp(this._extrapolatedPos, posAlpha);
      }

      // Safety decay on stale packets (> 0.45s without update) so lagging rivals never freeze mid-trick
      if (entry.timeSincePacket > 0.45) {
        fp.isGrabbing = false;
        entry.targetFlipAngle = 0;
        entry.targetCarveLean *= Math.exp(-6 * safeDt);
        entry.targetTuckAmount *= Math.exp(-6 * safeDt);
        if (entry.timeSincePacket > 0.9) {
          entry.spinout = false;
          entry.spinoutAngle = 0;
        }
      }

      if (fp.state !== 'AIRBORNE') {
        entry.targetFlipAngle = 0;
        fp.trickFlipAngle = 0;
        fp.isGrabbing = false;
      }

      fp.yaw = lerpAngle(fp.yaw, entry.targetYaw, rotAlpha);
      fp.railYaw = lerpAngle(fp.railYaw, entry.targetRailYaw, rotAlpha);
      fp.carveLean += (entry.targetCarveLean - fp.carveLean) * rotAlpha;
      fp.tuckAmount += (entry.targetTuckAmount - fp.tuckAmount) * rotAlpha;

      const flipDiff = entry.targetFlipAngle - fp.trickFlipAngle;
      if (Math.abs(flipDiff) > Math.PI * 1.5) {
        fp.trickFlipAngle = entry.targetFlipAngle;
      } else {
        fp.trickFlipAngle += flipDiff * rotAlpha;
      }

      entry.riderMesh.update(fp, safeDt);

      // Spinout wobble layered cleanly on root rotation (NEVER accumulate with +=, always reset when done!)
      if (entry.spinout) {
        entry.spinoutAngle = (entry.spinoutAngle + safeDt * 14) % (Math.PI * 2);
        entry.riderMesh.root.rotation.set(0, entry.spinoutAngle, Math.sin(t * 22 + entry.fxPhase) * 0.24);
      } else if (
        entry.riderMesh.root.rotation.x !== 0 ||
        entry.riderMesh.root.rotation.y !== 0 ||
        entry.riderMesh.root.rotation.z !== 0
      ) {
        entry.spinoutAngle = 0;
        entry.riderMesh.root.rotation.set(0, 0, 0);
      }

      // Ice Shield bubble FX
      if (entry.shieldGroup.visible !== entry.shielded) {
        entry.shieldGroup.visible = entry.shielded;
      }
      if (entry.shielded) {
        entry.shieldGroup.rotation.y += safeDt * 1.4;
        entry.shieldGroup.rotation.x += safeDt * 0.6;
        const sp = 1 + Math.sin(t * 5 + entry.fxPhase) * 0.04;
        entry.shieldGroup.scale.setScalar(sp);
      }

      // Jet Rocket exhaust flame FX
      if (entry.rocketGroup) {
        if (entry.rocketGroup.visible !== entry.rocketActive) {
          entry.rocketGroup.visible = entry.rocketActive;
        }
        if (entry.rocketActive) {
          const flick = 0.78 + Math.sin(t * 42 + entry.fxPhase) * 0.28;
          entry.rocketFlame.scale.set(1.0, 1.0, flick);
        }
      }

      // Aurora Star rainbow aura FX
      if (entry.starAura.visible !== entry.starActive) {
        entry.starAura.visible = entry.starActive;
      }
      if (entry.starActive) {
        const hue = (t * 1.85 + entry.fxPhase * 0.15) % 1;
        this._tmpColor.setHSL(hue, 0.95, 0.62);
        entry.starAura.material.color.copy(this._tmpColor);
        entry.starAura.rotation.y -= safeDt * 3.2;
        entry.starAura.rotation.z += safeDt * 1.9;
        const ap = 1.04 + Math.sin(t * 12 + entry.fxPhase) * 0.09;
        entry.starAura.scale.setScalar(ap);

        // Rainbow beacon ring
        entry.beaconRing.material.color.copy(this._tmpColor);
        entry.beaconRing.material.opacity = 0.92;
        entry.beaconRing.scale.setScalar(1.32 + Math.sin(t * 16 + entry.fxPhase) * 0.12);
      } else if (entry.boosting) {
        // Turbo boost gold/cyan pulsing ring
        const mix = 0.5 + 0.5 * Math.sin(t * 18 + entry.fxPhase);
        entry.beaconRing.material.color.copy(BOOST_GOLD).lerp(BOOST_CYAN, mix);
        entry.beaconRing.material.opacity = 0.88;
        entry.beaconRing.scale.setScalar(1.38 + Math.sin(t * 20 + entry.fxPhase) * 0.14);
      } else {
        // Idle player beacon ring
        entry.beaconRing.material.color.copy(entry.baseColor);
        entry.beaconRing.material.opacity = 0.55;
        entry.beaconRing.scale.setScalar(1);
      }

      entry.nameplate.position.set(fp.pos.x, fp.pos.y + NAMEPLATE_HEIGHT, fp.pos.z);
    }
  }

  /**
   * Remove all remote riders and dispose their textures/materials cleanly.
   * Shared FX geometries are kept intact for reuse.
   */
  clear() {
    for (const entry of this.entries.values()) {
      this._disposeEntry(entry);
    }
    this.entries.clear();
  }

  /**
   * Full teardown including shared FX geometries.
   */
  dispose() {
    this.clear();
    if (this._sharedRingGeo) {
      this._sharedRingGeo.dispose();
      this._sharedRingGeo = null;
    }
    if (this._sharedShieldGeo) {
      this._sharedShieldGeo.dispose();
      this._sharedShieldGeo = null;
    }
    if (this._sharedShieldWireGeo) {
      this._sharedShieldWireGeo.dispose();
      this._sharedShieldWireGeo = null;
    }
    if (this._sharedStarGeo) {
      this._sharedStarGeo.dispose();
      this._sharedStarGeo = null;
    }
  }
}
