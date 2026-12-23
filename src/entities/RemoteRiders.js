import * as THREE from 'three';
import { RiderMesh } from './RiderMesh.js';

const NAMEPLATE_HEIGHT = 2.45;
const POS_LERP_RATE = 14;
const ROT_LERP_RATE = 14;
const SNAP_DISTANCE_SQ = 28 * 28;
const WORLD_UP = new THREE.Vector3(0, 1, 0);

function lerpAngle(current, target, alpha) {
  const diff = Math.atan2(Math.sin(target - current), Math.cos(target - current));
  return current + diff * alpha;
}

function createNameplateSprite(name, color) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');

  const label = String(name || 'RIDER').trim().slice(0, 18).toUpperCase();
  const accent = color || '#38e8ff';

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Measure text to size pill cleanly
  ctx.font = '800 24px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  const textW = ctx.measureText(label).width;
  const pillW = Math.min(244, Math.max(96, textW + 52));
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

  ctx.fillStyle = 'rgba(10, 18, 30, 0.78)';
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

  // Crisp player name
  ctx.fillStyle = '#f8fbff';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, dotX + 14, dotY + 1, pillW - 46);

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
  sprite.scale.set(3.4, 0.85, 1);
  sprite.renderOrder = 10;
  return sprite;
}

function disposeObjectResources(obj) {
  obj.traverse((child) => {
    if (child.geometry) {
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
 * Manages interpolated 3D remote riders with unique jacket colors, beacon rings, and nameplates.
 */
export class RemoteRiders {
  constructor(scene) {
    this.scene = scene;
    this.entries = new Map(); // id -> remote rider record
    this._sharedRingGeo = new THREE.RingGeometry(0.95, 1.25, 24);
    this._sharedRingGeo.rotateX(-Math.PI / 2);
  }

  _createEntry(player) {
    const riderType = player.rider === 'skier' ? 'skier' : 'snowboard';
    const color = player.color || '#38e8ff';
    const name = player.name || 'RIDER';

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
    riderMesh.root.add(beaconRing);

    applyRiderTint(riderMesh, color);

    const nameplate = createNameplateSprite(name, color);
    nameplate.visible = false;
    this.scene.add(nameplate);

    const pos = new THREE.Vector3(0, 0, 0);
    const targetPos = new THREE.Vector3(0, 0, 0);

    return {
      id: player.id,
      name,
      color,
      riderType,
      riderMesh,
      beaconRing,
      nameplate,
      hasState: false,
      targetPos,
      targetYaw: 0,
      targetRailYaw: 0,
      targetCarveLean: 0,
      targetTuckAmount: 0,
      targetFlipAngle: 0,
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
    entry.nameplate = createNameplateSprite(entry.name, entry.color);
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
    if (entry.beaconRing) {
      entry.riderMesh.root.remove(entry.beaconRing);
      if (entry.beaconRing.material) entry.beaconRing.material.dispose();
      // Do NOT dispose this._sharedRingGeo here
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
   * Synchronize active remote riders with the room's player list (excluding selfId).
   */
  syncPlayers(players, selfId) {
    const activeIds = new Set();

    for (const p of players || []) {
      if (!p || !p.id || p.id === selfId) continue;
      activeIds.add(p.id);

      const nextType = p.rider === 'skier' ? 'skier' : 'snowboard';
      const nextColor = p.color || '#38e8ff';
      const nextName = p.name || 'RIDER';

      let entry = this.entries.get(p.id);
      if (!entry) {
        entry = this._createEntry({ id: p.id, rider: nextType, color: nextColor, name: nextName });
        this.entries.set(p.id, entry);
        continue;
      }

      let retint = false;
      if (entry.riderType !== nextType) {
        entry.riderType = nextType;
        entry.riderMesh.setRiderType(nextType);
        retint = true;
      }
      if (entry.color !== nextColor) {
        entry.color = nextColor;
        retint = true;
        this._refreshNameplate(entry);
      } else if (entry.name !== nextName) {
        entry.name = nextName;
        this._refreshNameplate(entry);
      }
      if (entry.name !== nextName) {
        entry.name = nextName;
      }
      if (retint) {
        applyRiderTint(entry.riderMesh, entry.color);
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
   * Store the latest networked snapshot for smooth per-frame interpolation.
   */
  updateRemoteState(id, snapshot) {
    if (!id || !snapshot) return;
    let entry = this.entries.get(id);
    if (!entry) {
      entry = this._createEntry({
        id,
        name: snapshot.name || 'RIDER',
        color: snapshot.color || '#38e8ff',
        rider: snapshot.rider || 'snowboard',
      });
      this.entries.set(id, entry);
    }

    // Keep visual type/color/name synced if snapshot updates before lobby packet
    const snapType = snapshot.rider === 'skier' ? 'skier' : 'snowboard';
    let retint = false;
    if (snapshot.rider && entry.riderType !== snapType) {
      entry.riderType = snapType;
      entry.riderMesh.setRiderType(snapType);
      retint = true;
    }
    const colorChanged = snapshot.color && entry.color !== snapshot.color;
    const nameChanged = snapshot.name && entry.name !== snapshot.name;
    if (colorChanged) {
      entry.color = snapshot.color;
      retint = true;
    }
    if (nameChanged) {
      entry.name = snapshot.name;
    }
    if (retint) {
      applyRiderTint(entry.riderMesh, entry.color);
    }
    if (colorChanged || nameChanged) {
      this._refreshNameplate(entry);
    }

    entry.targetPos.set(snapshot.x || 0, snapshot.y || 0, snapshot.z || 0);
    entry.targetYaw = Number.isFinite(snapshot.yaw) ? snapshot.yaw : 0;
    entry.targetRailYaw = Number.isFinite(snapshot.railYaw) ? snapshot.railYaw : 0;
    entry.targetCarveLean = Number.isFinite(snapshot.carveLean) ? snapshot.carveLean : 0;
    entry.targetTuckAmount = Number.isFinite(snapshot.tuckAmount) ? snapshot.tuckAmount : 0;
    entry.targetFlipAngle = Number.isFinite(snapshot.flipAngle) ? snapshot.flipAngle : 0;

    const fp = entry.fakePhysics;
    fp.state = typeof snapshot.state === 'string' ? snapshot.state : 'RIDING';
    fp.crashed = Boolean(snapshot.crashed);
    fp.isGrabbing = Boolean(snapshot.isGrabbing);

    // Snap cleanly on first packet or large respawn jump
    if (!entry.hasState || fp.pos.distanceToSquared(entry.targetPos) > SNAP_DISTANCE_SQ) {
      fp.pos.copy(entry.targetPos);
      fp.yaw = entry.targetYaw;
      fp.railYaw = entry.targetRailYaw;
      fp.carveLean = entry.targetCarveLean;
      fp.tuckAmount = entry.targetTuckAmount;
      fp.trickFlipAngle = entry.targetFlipAngle;
      entry.hasState = true;
      entry.riderMesh.root.visible = true;
      entry.nameplate.visible = true;
    }
  }

  /**
   * Smoothly interpolate all remote riders and update their articulated meshes + nameplates.
   */
  update(dt) {
    const safeDt = Math.min(0.1, Math.max(0.001, dt || 0.016));
    const posAlpha = 1 - Math.exp(-POS_LERP_RATE * safeDt);
    const rotAlpha = 1 - Math.exp(-ROT_LERP_RATE * safeDt);

    for (const entry of this.entries.values()) {
      if (!entry.hasState) continue;

      const fp = entry.fakePhysics;
      fp.pos.lerp(entry.targetPos, posAlpha);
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
      entry.nameplate.position.set(fp.pos.x, fp.pos.y + NAMEPLATE_HEIGHT, fp.pos.z);
    }
  }

  /**
   * Remove all remote riders and dispose their textures/materials cleanly.
   */
  clear() {
    for (const entry of this.entries.values()) {
      this._disposeEntry(entry);
    }
    this.entries.clear();
  }
}
