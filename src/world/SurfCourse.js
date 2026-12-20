import * as THREE from 'three';
import { WORLD } from '../config.js';

/**
 * Generates and manages:
 * - Elevated CS-Surf Start Launch Platform (so player always spawns cleanly ABOVE the first ramp!)
 * - Authentic ~50° Source-engine glacial surf wedges & banked surf walls (normal.y < 0.70)
 * - Freeride snow kickers, aerial boost rings, pine trees, and granite boulders
 *
 * Uses exact analytical local-space collision for zero polygon seam snags ("no ramp bugs").
 */
export class SurfCourse {
  constructor(scene, terrain) {
    this.scene = scene;
    this.terrain = terrain;

    this.startPlatform = null;
    this.ramps = [];
    this.rings = [];
    this.obstacles = [];
    this.nextSpawnZ = -20;
    this.patternIndex = 0;

    this._initMaterials();
    this._initSharedGeometries();
  }

  _initMaterials() {
    // Glowing crystalline glacial ice texture with forward surf chevrons
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 256, 0);
    grad.addColorStop(0, '#0f5580');
    grad.addColorStop(0.5, '#279cd6');
    grad.addColorStop(1, '#82ebff');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 512);

    // Subtle frosted flow chevrons pointing downhill
    ctx.strokeStyle = 'rgba(225, 252, 255, 0.42)';
    ctx.lineWidth = 6;
    for (let y = 32; y < 512; y += 64) {
      ctx.beginPath();
      ctx.moveTo(28, y + 22);
      ctx.lineTo(128, y - 14);
      ctx.lineTo(228, y + 22);
      ctx.stroke();
    }

    // Crisp illuminated ice rails
    ctx.fillStyle = 'rgba(195, 252, 255, 0.85)';
    ctx.fillRect(0, 0, 12, 512);
    ctx.fillRect(244, 0, 12, 512);

    const surfTex = new THREE.CanvasTexture(canvas);
    surfTex.wrapS = THREE.RepeatWrapping;
    surfTex.wrapT = THREE.RepeatWrapping;
    surfTex.repeat.set(1, 3);

    this.surfIceMat = new THREE.MeshStandardMaterial({
      map: surfTex,
      roughness: 0.15,
      metalness: 0.18,
      emissive: new THREE.Color(0x0c4264),
      emissiveIntensity: 0.45,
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
      emissiveIntensity: 0.4,
      roughness: 0.35,
    });

    this.ringMat = new THREE.MeshStandardMaterial({
      color: 0xffcf40,
      emissive: 0xff9d00,
      emissiveIntensity: 0.8,
      roughness: 0.2,
      metalness: 0.4,
    });

    this.ringHitMat = new THREE.MeshStandardMaterial({
      color: 0x4dffb8,
      emissive: 0x22ffaa,
      emissiveIntensity: 1.0,
      roughness: 0.2,
    });

    this.trunkMat = new THREE.MeshStandardMaterial({ color: 0x4b3426, roughness: 0.9 });
    this.pineMat = new THREE.MeshStandardMaterial({ color: 0x1d4d3e, roughness: 0.82, flatShading: true });
    this.pineSnowMat = new THREE.MeshStandardMaterial({ color: 0xeef7ff, roughness: 0.72, flatShading: true });
    this.rockMat = new THREE.MeshStandardMaterial({ color: 0x5c6b7c, roughness: 0.88, flatShading: true });
  }

  _initSharedGeometries() {
    this.ringGeo = new THREE.TorusGeometry(4.6, 0.32, 10, 28);
    this.trunkGeo = new THREE.CylinderGeometry(0.32, 0.62, 5.4, 6);
    this.cone1Geo = new THREE.ConeGeometry(2.6, 4.4, 7);
    this.cone2Geo = new THREE.ConeGeometry(2.05, 3.8, 7);
    this.cone3Geo = new THREE.ConeGeometry(1.35, 3.0, 7);
    this.rockGeo = new THREE.DodecahedronGeometry(1.0, 0);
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
    this.ramps = [];
    this.rings = [];
    this.obstacles = [];
    this.nextSpawnZ = -22;
    this.patternIndex = 0;

    this._buildStartPlatform();
  }

  _isSharedGeo(geo) {
    return (
      geo === this.ringGeo ||
      geo === this.trunkGeo ||
      geo === this.cone1Geo ||
      geo === this.cone2Geo ||
      geo === this.cone3Geo ||
      geo === this.rockGeo
    );
  }

  /**
   * Builds the elevated CS-Surf drop-in launch deck at z in [+6, -15],
   * positioned cleanly ABOVE Ramp 1 so the player glides off the lip straight onto Ramp 1's face!
   */
  _buildStartPlatform() {
    const x = this.terrain.getValleyCenterX(0);
    const zStart = 6;
    const zEnd = -15;
    const length = zStart - zEnd; // 21m launch deck
    const halfWidth = 6.2;

    const groundAt0 = this.terrain.getHeight(x, 0);
    const yStart = groundAt0 + 13.8; // Elevated start zone
    const slope = -0.15;             // Gentle -8.5° drop-in pitch

    const evalDeckY = (z) => yStart + (zStart - z) * slope;

    const group = new THREE.Group();

    // Sloped deck slab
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

    // Illuminated cyan side trim rails & launch lip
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

    // Support pillars firmly grounded into the mountain snow below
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

    // Sleek overhead CS-surf drop-in arch gate at the launch edge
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

    // Analytical deck surface normal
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

  /**
   * Returns spawn position cleanly on top of the elevated start deck
   */
  getSpawnPoint() {
    if (!this.startPlatform) this._buildStartPlatform();
    const sp = this.startPlatform;
    const spawnZ = 1.5;
    return new THREE.Vector3(sp.x, sp.evalY(spawnZ) + 0.92, spawnZ);
  }

  /**
   * Analytical contact query against the elevated start platform
   */
  queryStartPlatform(pos, radius = 0.9) {
    const sp = this.startPlatform;
    if (!sp) return null;
    if (pos.z > sp.zStart + 0.5 || pos.z < sp.zEnd - 0.2) return null;
    if (Math.abs(pos.x - sp.x) > sp.halfWidth + 0.4) return null;

    const surfY = sp.evalY(pos.z);
    const dy = pos.y - surfY;
    if (dy <= radius && dy >= -2.2) {
      return {
        surfY,
        normal: sp.normal,
      };
    }
    return null;
  }

  update(playerZ, dt) {
    const spawnHorizon = playerZ - 620;
    while (this.nextSpawnZ > spawnHorizon) {
      this._spawnNextSetpiece();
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
  }

  /**
   * Spawns curated CS-Surf flow chains with authentic ~50° surf ramps (normal.y ≈ 0.64 < 0.70)
   * mixed with freeride big-air kickers & forest powder zones.
   */
  _spawnNextSetpiece() {
    const idx = this.patternIndex++;
    const z0 = this.nextSpawnZ;
    const centerX0 = this.terrain.getValleyCenterX(z0);

    const rand = (k) => {
      const s = Math.sin(idx * 91.7 + k * 41.3) * 43758.5453;
      return s - Math.floor(s);
    };

    const patternType = idx === 0 ? 0 : idx % 4;
    let advance = 140;

    if (patternType === 0) {
      // CLASSIC CS-SURF A-FRAME WEDGE CHAIN
      // First ramp is specifically positioned cleanly BELOW & slightly RIGHT of the start platform
      // so dropping off the start deck lands you effortlessly on the sweet spot of the left face (HOLD D)!
      const len1 = idx === 0 ? 84 : 74;
      const x1 = idx === 0 ? centerX0 + 5.6 : centerX0 + (rand(1) - 0.5) * 14;
      this._addRamp({
        type: 'wedge',
        x: x1,
        z: z0,
        length: len1,
        halfWidth: 11.4,
        peakHeight: 13.6, // ~50.0° authentic Source surf angle (normal.y = 0.64)
        elevOffset: -0.6,
        rotY: -this.terrain.getValleySlopeX(z0 - len1 * 0.5) * 0.72,
        lipLift: 1.6,
      });

      // Aerial boost ring along the air-strafe arc from Ramp 1 -> Ramp 2
      const sideDir = idx === 0 ? -1 : rand(2) > 0.5 ? 1 : -1;
      const zMid = z0 - len1 - 24;
      const ringX = this.terrain.getValleyCenterX(zMid) + sideDir * 7;
      this._addRing(ringX, this.terrain.getHeight(ringX, zMid) + 12.5, zMid);

      // Ramp 2 positioned on the opposite side for a clean alternating CS air-strafe catch!
      const z2 = z0 - len1 - 44;
      const len2 = 76;
      const x2 = this.terrain.getValleyCenterX(z2 - len2 * 0.4) + sideDir * 13;
      this._addRamp({
        type: 'wedge',
        x: x2,
        z: z2,
        length: len2,
        halfWidth: 11.2,
        peakHeight: 13.4,
        elevOffset: -0.5,
        rotY: -this.terrain.getValleySlopeX(z2 - len2 * 0.5) * 0.72,
        lipLift: 1.8,
      });

      this._scatterForest(z0 - 15, z2 - len2 - 12);
      advance = len1 + 44 + len2 + 36;
    } else if (patternType === 1) {
      // TWIN HALF-PIPE SURF CORRIDOR (Left wall + Right wall facing inward + center freeride kicker)
      const len = 84;
      const valleyMid = this.terrain.getValleyCenterX(z0 - len * 0.5);
      const rot = -this.terrain.getValleySlopeX(z0 - len * 0.5) * 0.72;

      // Left canyon surf wall (right-facing slope -> hold A!)
      this._addRamp({
        type: 'right_ramp',
        x: valleyMid - 22,
        z: z0,
        length: len,
        halfWidth: 11.6,
        peakHeight: 13.9,
        elevOffset: -0.5,
        rotY: rot,
        lipLift: 1.8,
      });

      // Right canyon surf wall (left-facing slope -> hold D!)
      this._addRamp({
        type: 'left_ramp',
        x: valleyMid + 22,
        z: z0 - 8,
        length: len,
        halfWidth: 11.6,
        peakHeight: 13.9,
        elevOffset: -0.5,
        rotY: rot,
        lipLift: 1.8,
      });

      // Center big-air freeride snow kicker
      const zKick = z0 - 28;
      const xKick = this.terrain.getValleyCenterX(zKick);
      this._addRamp({
        type: 'kicker',
        x: xKick,
        z: zKick,
        length: 22,
        halfWidth: 6.2,
        peakHeight: 6.5,
        elevOffset: -0.3,
        rotY: rot,
        lipLift: 0,
      });

      const zRing = zKick - 38;
      const xRing = this.terrain.getValleyCenterX(zRing);
      this._addRing(xRing, this.terrain.getHeight(xRing, zRing) + 13.0, zRing);

      this._scatterForest(z0 + 5, z0 - len - 22);
      advance = len + 48;
    } else if (patternType === 2) {
      // SLALOM SURF WEAVE (3 alternating single-sided 50° CS surf ramps: Left -> Right -> Left)
      let curZ = z0;
      let side = rand(4) > 0.5 ? 1 : -1;

      for (let step = 0; step < 3; step++) {
        const len = 62;
        const cX = this.terrain.getValleyCenterX(curZ - len * 0.5);
        const rot = -this.terrain.getValleySlopeX(curZ - len * 0.5) * 0.7;
        const xPos = cX + side * 13;

        this._addRamp({
          type: side > 0 ? 'left_ramp' : 'right_ramp',
          x: xPos,
          z: curZ,
          length: len,
          halfWidth: 11.2,
          peakHeight: 13.4,
          elevOffset: -0.4,
          rotY: rot + side * 0.06,
          lipLift: 1.8,
        });

        if (step < 2) {
          const zMid = curZ - len - 18;
          const xMid = this.terrain.getValleyCenterX(zMid);
          this._addRing(xMid, this.terrain.getHeight(xMid, zMid) + 11.5, zMid);
        }

        curZ -= len + 34;
        side *= -1;
      }

      this._scatterForest(z0 + 5, curZ - 10);
      advance = z0 - curZ + 24;
    } else {
      // FREERIDE POWDER PARK (Twin big-air kickers + long hero central CS Surf Spine)
      const zK = z0;
      const cX = this.terrain.getValleyCenterX(zK);
      const rot = -this.terrain.getValleySlopeX(zK - 20) * 0.72;

      this._addRamp({
        type: 'kicker',
        x: cX - 16,
        z: zK,
        length: 20,
        halfWidth: 6.0,
        peakHeight: 6.4,
        elevOffset: -0.3,
        rotY: rot,
        lipLift: 0,
      });

      this._addRamp({
        type: 'kicker',
        x: cX + 16,
        z: zK - 10,
        length: 20,
        halfWidth: 6.0,
        peakHeight: 6.4,
        elevOffset: -0.3,
        rotY: rot,
        lipLift: 0,
      });

      const zSpine = zK - 52;
      const lenSpine = 96;
      const xSpine = this.terrain.getValleyCenterX(zSpine - lenSpine * 0.5);
      this._addRamp({
        type: 'wedge',
        x: xSpine,
        z: zSpine,
        length: lenSpine,
        halfWidth: 11.6,
        peakHeight: 14.0,
        elevOffset: -0.5,
        rotY: -this.terrain.getValleySlopeX(zSpine - lenSpine * 0.5) * 0.72,
        lipLift: 2.4,
      });

      const zEndRing = zSpine - lenSpine - 28;
      const xEndRing = this.terrain.getValleyCenterX(zEndRing);
      this._addRing(xEndRing, this.terrain.getHeight(xEndRing, zEndRing) + 14.5, zEndRing);

      this._scatterForest(z0 + 5, zEndRing - 15);
      advance = 52 + lenSpine + 54;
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
      lipLift = 1.6,
    } = cfg;

    const baseY = this.terrain.getHeight(x, z) + elevOffset;
    const endX = x - Math.sin(rotY) * length;
    const endZ = z - Math.cos(rotY) * length;
    const endGroundY = this.terrain.getHeight(endX, endZ) + elevOffset;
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

    // Subtle upward launch curve in the final 18% of the ramp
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

    // Front & back end-caps so wedges look like solid sculpted glacial prisms (never hollow underneath!)
    const buildEndCap = (uFixed) => {
      const lxs =
        ramp.type === 'wedge'
          ? [-ramp.halfWidth, 0, ramp.halfWidth]
          : ramp.type === 'right_ramp'
          ? [0, ramp.halfWidth]
          : [-ramp.halfWidth, 0];

      const positions = [];
      const indices = [];
      const baseFloorY = ramp.y + uFixed * ramp.slopePerM - 4.0;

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
      return new THREE.Mesh(geo, this.surfBaseMat);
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
      if (ramp.type === 'wedge' || ramp.type === 'right_ramp') {
        group.add(buildFace(0, ramp.halfWidth, this.surfIceMat));
        group.add(buildSkirt(ramp.halfWidth, 6));
      }
      if (ramp.type === 'wedge' || ramp.type === 'left_ramp') {
        group.add(buildFace(-ramp.halfWidth, 0, this.surfIceMat));
        group.add(buildSkirt(-ramp.halfWidth, 6));
      }
      if (ramp.type !== 'wedge') {
        group.add(buildSkirt(0, ramp.peakHeight + 6));
      }
      group.add(buildEndCap(0));
      group.add(buildEndCap(ramp.length));

      // Glowing neon cyan crest rail along the top spine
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

  /**
   * Analytical surface collision query for surf ramps & kickers.
   * Cleanly rejects underside penetrations so players NEVER get sucked under a ramp!
   */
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

      // Compute exact analytical normal on the face
      const eps = 0.25;
      let sampleLxA = clampedLx;
      let sampleLxB = clampedLx;
      if (r.type === 'wedge') {
        // Stay strictly on one side of the spine when differentiating!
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

      // Signed perpendicular distance from the surf plane
      const dy = pos.y - surfY;
      const signedDist = dy * normal.y;

      // Capture only from the TOP / surfable side of the ramp (tight underside guard prevents clipping under)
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
            faceSide, // +1 right-facing slope (hold A), -1 left-facing slope (hold D)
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
    const stepZ = 14;
    for (let z = zStart; z > zEnd; z -= stepZ) {
      const valleyX = this.terrain.getValleyCenterX(z);
      const count = 4;

      for (let i = 0; i < count; i++) {
        const s1 = Math.sin(z * 13.37 + i * 71.1) * 43758.5453;
        const r1 = s1 - Math.floor(s1);
        const s2 = Math.sin(z * 29.73 + i * 113.9) * 43758.5453;
        const r2 = s2 - Math.floor(s2);

        const offsetX = (r1 - 0.5) * (WORLD.CANYON_HALF_WIDTH * 1.9);
        const x = valleyX + offsetX;
        const zOff = z + (r2 - 0.5) * 10;

        // Keep start platform & Ramp 1 drop zone completely clear
        if (zOff > -65 && Math.abs(offsetX) < 26) continue;
        if (this._isNearAnyRamp(x, zOff, 12.5)) continue;

        const y = this.terrain.getHeight(x, zOff);
        const isRock = r2 > 0.78;

        if (isRock) {
          const scale = 1.4 + r1 * 1.9;
          const mesh = new THREE.Mesh(this.rockGeo, this.rockMat);
          mesh.position.set(x, y + scale * 0.45, zOff);
          mesh.scale.set(scale * 1.2, scale * 0.85, scale);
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
            height: scale * 1.1,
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
