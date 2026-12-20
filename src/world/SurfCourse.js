import * as THREE from 'three';
import { WORLD } from '../config.js';

/**
 * Generates and manages CS-Surf glacial wedges, banked single-side surf walls,
 * freeride snow kickers, aerial speed boost rings, pine trees, and boulders.
 *
 * Uses exact analytical local-space collision so surfing ramps is 100% smooth
 * with zero polygon seam snags ("no ramp bugs").
 */
export class SurfCourse {
  constructor(scene, terrain) {
    this.scene = scene;
    this.terrain = terrain;

    this.ramps = [];      // Active surf wedges, single surf walls, and snow kickers
    this.rings = [];      // Floating aerial boost/combo rings
    this.obstacles = [];  // Pine trees & boulders (collidable)
    this.nextSpawnZ = -45;
    this.patternIndex = 0;

    this._initMaterials();
    this._initSharedGeometries();
  }

  _initMaterials() {
    // Glowing crystalline glacial ice texture with subtle speed chevrons
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 256, 0);
    grad.addColorStop(0, '#0d4e78');
    grad.addColorStop(0.5, '#2596cf');
    grad.addColorStop(1, '#7de7ff');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 512);

    // Subtle frosted horizontal flow stripes & forward chevrons
    ctx.strokeStyle = 'rgba(220, 250, 255, 0.38)';
    ctx.lineWidth = 6;
    for (let y = 32; y < 512; y += 64) {
      ctx.beginPath();
      ctx.moveTo(28, y + 22);
      ctx.lineTo(128, y - 14);
      ctx.lineTo(228, y + 22);
      ctx.stroke();
    }

    // Bright edge rails
    ctx.fillStyle = 'rgba(190, 250, 255, 0.8)';
    ctx.fillRect(0, 0, 12, 512);
    ctx.fillRect(244, 0, 12, 512);

    const surfTex = new THREE.CanvasTexture(canvas);
    surfTex.wrapS = THREE.RepeatWrapping;
    surfTex.wrapT = THREE.RepeatWrapping;
    surfTex.repeat.set(1, 3);

    this.surfIceMat = new THREE.MeshStandardMaterial({
      map: surfTex,
      roughness: 0.16,
      metalness: 0.18,
      emissive: new THREE.Color(0x0c3e5e),
      emissiveIntensity: 0.45,
    });

    this.surfEdgeMat = new THREE.MeshStandardMaterial({
      color: 0x62f2ff,
      emissive: 0x26d8ff,
      emissiveIntensity: 0.85,
      roughness: 0.2,
    });

    this.surfBaseMat = new THREE.MeshStandardMaterial({
      color: 0x5c8fb3,
      roughness: 0.65,
      metalness: 0.08,
      flatShading: true,
      side: THREE.DoubleSide,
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
      emissiveIntensity: 0.35,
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

    // Trees & Rocks
    this.trunkMat = new THREE.MeshStandardMaterial({ color: 0x4b3426, roughness: 0.9 });
    this.pineMat = new THREE.MeshStandardMaterial({ color: 0x1d4d3e, roughness: 0.82, flatShading: true });
    this.pineSnowMat = new THREE.MeshStandardMaterial({ color: 0xeef7ff, roughness: 0.72, flatShading: true });
    this.rockMat = new THREE.MeshStandardMaterial({ color: 0x5c6b7c, roughness: 0.88, flatShading: true });
  }

  _initSharedGeometries() {
    this.ringGeo = new THREE.TorusGeometry(4.4, 0.32, 10, 28);
    this.trunkGeo = new THREE.CylinderGeometry(0.32, 0.56, 4.0, 6);
    this.cone1Geo = new THREE.ConeGeometry(2.6, 4.4, 7);
    this.cone2Geo = new THREE.ConeGeometry(2.05, 3.8, 7);
    this.cone3Geo = new THREE.ConeGeometry(1.35, 3.0, 7);
    this.rockGeo = new THREE.DodecahedronGeometry(1.0, 0);
  }

  reset() {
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
    this.nextSpawnZ = -40;
    this.patternIndex = 0;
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

  update(playerZ, dt) {
    const spawnHorizon = playerZ - 580;
    while (this.nextSpawnZ > spawnHorizon) {
      this._spawnNextSetpiece();
    }

    // Rotate active rings smoothly
    for (const ring of this.rings) {
      ring.mesh.rotation.z += dt * (ring.collected ? 6.5 : 1.5);
      if (ring.collected) {
        ring.mesh.scale.multiplyScalar(1 + dt * 2.8);
      }
    }

    // Despawn items well behind the player
    const cleanupZ = playerZ + 90;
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
   * Spawns curated CS-Surf flow chains mixed with freeride big-air kickers & forest runs.
   * Each setpiece is tuned so the player can either surf the chained ramps OR carve powder below!
   */
  _spawnNextSetpiece() {
    const idx = this.patternIndex++;
    const z0 = this.nextSpawnZ;
    const centerX0 = this.terrain.getValleyCenterX(z0);

    // Deterministic pseudo-random based on patternIndex
    const rand = (k) => {
      const s = Math.sin(idx * 91.7 + k * 41.3) * 43758.5453;
      return s - Math.floor(s);
    };

    const patternType = idx === 0 ? 0 : idx % 4;
    let advance = 135;

    if (patternType === 0) {
      // CLASSIC CS-SURF A-FRAME WEDGE CHAIN (Right-face -> Air-strafe Ring -> Left-face)
      const len1 = 68;
      const x1 = centerX0 + (idx === 0 ? 0 : (rand(1) - 0.5) * 14);
      const r1 = this._addRamp({
        type: 'wedge',
        x: x1,
        z: z0,
        length: len1,
        halfWidth: 9.8,
        peakHeight: 9.6,
        elevOffset: 1.0,
        rotY: -this.terrain.getValleySlopeX(z0 - len1 * 0.5) * 0.75,
        lipLift: 1.8,
      });

      // Aerial boost ring floating between ramp 1 exit & ramp 2 entry
      const zMid = z0 - len1 - 24;
      const sideDir = rand(2) > 0.5 ? 1 : -1;
      const ringX = this.terrain.getValleyCenterX(zMid) + sideDir * 11;
      this._addRing(ringX, this.terrain.getHeight(ringX, zMid) + 10.5, zMid);

      // Second offset wedge positioned for an air-strafe catch!
      const z2 = z0 - len1 - 44;
      const len2 = 66;
      const x2 = this.terrain.getValleyCenterX(z2 - len2 * 0.4) + sideDir * 14;
      this._addRamp({
        type: 'wedge',
        x: x2,
        z: z2,
        length: len2,
        halfWidth: 9.6,
        peakHeight: 9.4,
        elevOffset: 1.4,
        rotY: -this.terrain.getValleySlopeX(z2 - len2 * 0.5) * 0.75,
        lipLift: 2.2,
      });

      this._scatterForest(z0 + 10, z2 - len2 - 12);
      advance = len1 + 44 + len2 + 34;
    } else if (patternType === 1) {
      // TWIN HALF-PIPE SURF CORRIDOR (Left-facing wall + Right-facing wall facing inward + center kicker!)
      const len = 76;
      const valleyMid = this.terrain.getValleyCenterX(z0 - len * 0.5);
      const rot = -this.terrain.getValleySlopeX(z0 - len * 0.5) * 0.75;

      // Left canyon surf wall (slopes down toward center +X -> hold A to surf!)
      this._addRamp({
        type: 'right_ramp',
        x: valleyMid - 21,
        z: z0,
        length: len,
        halfWidth: 10.5,
        peakHeight: 10.5,
        elevOffset: 1.2,
        rotY: rot,
        lipLift: 2.0,
      });

      // Right canyon surf wall (slopes down toward center -X -> hold D to surf!)
      this._addRamp({
        type: 'left_ramp',
        x: valleyMid + 21,
        z: z0 - 8,
        length: len,
        halfWidth: 10.5,
        peakHeight: 10.5,
        elevOffset: 1.2,
        rotY: rot,
        lipLift: 2.0,
      });

      // Center snow big-air kicker between the surf walls
      const zKick = z0 - 26;
      const xKick = this.terrain.getValleyCenterX(zKick);
      this._addRamp({
        type: 'kicker',
        x: xKick,
        z: zKick,
        length: 22,
        halfWidth: 6.0,
        peakHeight: 6.2,
        elevOffset: -0.2,
        rotY: rot,
        lipLift: 0,
      });

      const zRing = zKick - 38;
      const xRing = this.terrain.getValleyCenterX(zRing);
      this._addRing(xRing, this.terrain.getHeight(xRing, zRing) + 12.0, zRing);

      this._scatterForest(z0 + 5, z0 - len - 22);
      advance = len + 46;
    } else if (patternType === 2) {
      // SLALOM SURF WEAVE (3 staggered single-sided CS surf ramps: Right -> Left -> Right)
      let curZ = z0;
      let side = rand(4) > 0.5 ? 1 : -1;

      for (let step = 0; step < 3; step++) {
        const len = 54;
        const cX = this.terrain.getValleyCenterX(curZ - len * 0.5);
        const rot = -this.terrain.getValleySlopeX(curZ - len * 0.5) * 0.7;
        const xPos = cX + side * 12;

        this._addRamp({
          type: side > 0 ? 'left_ramp' : 'right_ramp',
          x: xPos,
          z: curZ,
          length: len,
          halfWidth: 9.8,
          peakHeight: 9.8,
          elevOffset: 1.5,
          rotY: rot + side * 0.08,
          lipLift: 2.2,
        });

        if (step < 2) {
          const zMid = curZ - len - 17;
          const xMid = this.terrain.getValleyCenterX(zMid);
          this._addRing(xMid, this.terrain.getHeight(xMid, zMid) + 10.0, zMid);
        }

        curZ -= len + 34;
        side *= -1;
      }

      this._scatterForest(z0 + 5, curZ - 10);
      advance = z0 - curZ + 22;
    } else {
      // FREERIDE POWDER PARK (Twin big-air kickers + long hero central CS Surf Spine)
      const zK = z0;
      const cX = this.terrain.getValleyCenterX(zK);
      const rot = -this.terrain.getValleySlopeX(zK - 20) * 0.75;

      this._addRamp({
        type: 'kicker',
        x: cX - 15,
        z: zK,
        length: 20,
        halfWidth: 5.8,
        peakHeight: 6.4,
        elevOffset: -0.2,
        rotY: rot,
        lipLift: 0,
      });

      this._addRamp({
        type: 'kicker',
        x: cX + 15,
        z: zK - 10,
        length: 20,
        halfWidth: 5.8,
        peakHeight: 6.4,
        elevOffset: -0.2,
        rotY: rot,
        lipLift: 0,
      });

      const zSpine = zK - 52;
      const lenSpine = 88;
      const xSpine = this.terrain.getValleyCenterX(zSpine - lenSpine * 0.5);
      this._addRamp({
        type: 'wedge',
        x: xSpine,
        z: zSpine,
        length: lenSpine,
        halfWidth: 10.2,
        peakHeight: 10.4,
        elevOffset: 1.6,
        rotY: -this.terrain.getValleySlopeX(zSpine - lenSpine * 0.5) * 0.75,
        lipLift: 3.0,
      });

      const zEndRing = zSpine - lenSpine - 28;
      const xEndRing = this.terrain.getValleyCenterX(zEndRing);
      this._addRing(xEndRing, this.terrain.getHeight(xEndRing, zEndRing) + 13.5, zEndRing);

      this._scatterForest(z0 + 5, zEndRing - 15);
      advance = 52 + lenSpine + 52;
    }

    this.nextSpawnZ -= advance;
  }

  _addRing(x, y, z) {
    const mesh = new THREE.Mesh(this.ringGeo, this.ringMat);
    mesh.position.set(x, y, z);
    this.scene.add(mesh);
    this.rings.push({ x, y, z, radius: 5.2, collected: false, mesh });
  }

  /**
   * Builds a parametric ramp with exact matching visual mesh & analytical collision math.
   */
  _addRamp(cfg) {
    const {
      type,         // 'wedge' | 'right_ramp' | 'left_ramp' | 'kicker'
      x,
      z,
      length,
      halfWidth,
      peakHeight,
      elevOffset = 1.0,
      rotY = 0,
      lipLift = 1.8,
    } = cfg;

    const baseY = this.terrain.getHeight(x, z) + elevOffset;
    const endX = x - Math.sin(rotY) * length;
    const endZ = z - Math.cos(rotY) * length;
    const endGroundY = this.terrain.getHeight(endX, endZ) + elevOffset;
    // Smooth linear slope grade from start to end of ramp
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

  /**
   * Exact analytical surface height in world Y for ramp local coordinates (lx, u),
   * where u in [0, length] goes downhill along the ramp.
   */
  _evalRampSurfaceY(ramp, lx, u) {
    const t = Math.max(0, Math.min(1, u / ramp.length));
    const spineY = ramp.y + u * ramp.slopePerM;

    if (ramp.type === 'kicker') {
      // Smooth concave launch curve
      return spineY + ramp.peakHeight * Math.pow(t, 1.65);
    }

    // Subtle upward kick on the final 22% of a surf ramp for awesome CS-surf launches!
    let lipExtra = 0;
    if (t > 0.78 && ramp.lipLift > 0) {
      const lt = (t - 0.78) / 0.22;
      lipExtra = ramp.lipLift * lt * lt;
    }

    // Slight smooth entry bevel on first 6% so landing onto the nose is butter-smooth
    const entryEase = t < 0.06 ? 0.55 + 0.45 * (t / 0.06) : 1.0;

    const frac = Math.min(1, Math.abs(lx) / ramp.halfWidth);
    const crossH = ramp.peakHeight * (1 - frac) * entryEase;

    return spineY + crossH + lipExtra;
  }

  /**
   * Generates a crisp 3D geometry that matches _evalRampSurfaceY vertex-for-vertex!
   */
  _buildRampMesh(ramp) {
    const group = new THREE.Group();
    const segU = 18;
    const isKicker = ramp.type === 'kicker';

    const buildFace = (lx0, lx1, mat, flipWinding = false) => {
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
          if (!flipWinding) {
            indices.push(a, b, c);
            indices.push(b, d, c);
          } else {
            indices.push(a, c, b);
            indices.push(b, c, d);
          }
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

    // Build side skirts so ramps look solid and grounded in the mountain snow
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

    if (isKicker) {
      group.add(buildFace(-ramp.halfWidth, ramp.halfWidth, this.kickerMat, false));
      group.add(buildSkirt(-ramp.halfWidth, 9));
      group.add(buildSkirt(ramp.halfWidth, 9));

      // Glowing orange takeoff lip bar + freeride guide flags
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
      // CS-Surf Ice Ramp(s)
      if (ramp.type === 'wedge' || ramp.type === 'right_ramp') {
        group.add(buildFace(0, ramp.halfWidth, this.surfIceMat, false));
        group.add(buildSkirt(ramp.halfWidth, 8));
      }
      if (ramp.type === 'wedge' || ramp.type === 'left_ramp') {
        group.add(buildFace(-ramp.halfWidth, 0, this.surfIceMat, false));
        group.add(buildSkirt(-ramp.halfWidth, 8));
      }
      if (ramp.type !== 'wedge') {
        // Vertical icy back wall on single-side surf ramps
        group.add(buildSkirt(0, ramp.peakHeight + 7));
      }

      // Glowing neon cyan crest rail along the top spine (lx = 0) so the surf line pops visually!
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
        new THREE.TubeGeometry(spineCurve, 20, 0.2, 6, false),
        this.surfEdgeMat
      );
      group.add(spineRail);
    }

    return group;
  }

  /**
   * Analytical collision test between player sphere (pos, radius) and all nearby ramps.
   * Returns closest valid surface contact with exact world normal & face side (+1 right face, -1 left face, 0 kicker).
   */
  queryRampContact(pos, radius = 0.85) {
    let bestHit = null;
    let minPen = Infinity;

    for (let i = 0; i < this.ramps.length; i++) {
      const r = this.ramps[i];
      // Fast Z-slab rejection
      if (pos.z > r.z + 8 || pos.z < r.endZ - 8) continue;

      const dx = pos.x - r.x;
      const dz = pos.z - r.z;

      // Transform into ramp local (lx, u)
      const lx = dx * r.cosY - dz * r.sinY;
      const u = -(dx * r.sinY + dz * r.cosY);

      if (u < -0.8 || u > r.length + 0.6) continue;
      if (lx < r.minLx - 0.7 || lx > r.maxLx + 0.7) continue;

      const clampedU = Math.max(0, Math.min(r.length, u));
      const clampedLx = Math.max(r.minLx, Math.min(r.maxLx, lx));

      const surfY = this._evalRampSurfaceY(r, clampedLx, clampedU);

      // Compute exact analytical normal via small local finite differences
      const eps = 0.25;
      const yLxP = this._evalRampSurfaceY(r, Math.min(r.maxLx, clampedLx + eps), clampedU);
      const yLxM = this._evalRampSurfaceY(r, Math.max(r.minLx, clampedLx - eps), clampedU);
      const dLx = Math.max(0.01, Math.min(r.maxLx, clampedLx + eps) - Math.max(r.minLx, clampedLx - eps));
      const dydLx = (yLxP - yLxM) / dLx;

      const yUP = this._evalRampSurfaceY(r, clampedLx, Math.min(r.length, clampedU + eps));
      const yUM = this._evalRampSurfaceY(r, clampedLx, Math.max(0, clampedU - eps));
      const dU = Math.max(0.01, Math.min(r.length, clampedU + eps) - Math.max(0, clampedU - eps));
      const dydU = (yUP - yUM) / dU;

      // Local tangents in world space:
      // T_lx = (cosY, dydLx, -sinY)
      // T_u  = (-sinY, dydU, -cosY)
      // Upward normal = T_u x T_lx
      const tLxX = r.cosY;
      const tLxY = dydLx;
      const tLxZ = -r.sinY;

      const tUX = -r.sinY;
      const tUY = dydU;
      const tUZ = -r.cosY;

      const nx = tUY * tLxZ - tUZ * tLxY;
      const ny = tUZ * tLxX - tUX * tLxZ;
      const nz = tUX * tLxY - tUY * tLxX;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      const normal = new THREE.Vector3(nx / nLen, ny / nLen, nz / nLen);
      if (normal.y < 0) normal.negate();

      // Signed vertical-to-normal distance from surface
      const dy = pos.y - surfY;
      const signedDist = dy * normal.y; // projection along normal since (px,pz) is above (clampedLx, clampedU)

      // Capture zone: touching surface or slightly penetrated (prevents tunneling at 90 m/s!)
      if (signedDist <= radius && signedDist >= -3.6) {
        if (signedDist < minPen) {
          minPen = signedDist;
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
            faceSide, // +1 = face slopes down-right (hold A to surf), -1 = face slopes down-left (hold D to surf)
            isKicker: r.type === 'kicker',
            nearTopLip: r.type !== 'kicker' && Math.abs(clampedLx) < 1.35,
            nearExit: clampedU > r.length * 0.85,
          };
        }
      }
    }

    return bestHit;
  }

  /**
   * Checks if player flew through any aerial boost ring
   */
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

  /**
   * Checks collision with pine trees & granite rocks (only when close to ground)
   */
  checkObstacleCollision(pos, playerRadius = 0.65) {
    for (let i = 0; i < this.obstacles.length; i++) {
      const o = this.obstacles[i];
      if (Math.abs(pos.z - o.z) > 6) continue;
      if (pos.y > o.y + o.height) continue; // Safely flying OVER the tree/rock!

      const dx = pos.x - o.x;
      const dz = pos.z - o.z;
      const hitR = o.radius + playerRadius;
      if (dx * dx + dz * dz < hitR * hitR) {
        return o;
      }
    }
    return null;
  }

  /**
   * Scatters alpine pine trees & faceted rocks along freeride snow zones,
   * automatically avoiding surf ramps and takeoff/landing corridors.
   */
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

        // Keep starting straightaway clean
        if (zOff > -60 && Math.abs(offsetX) < 22) continue;

        // Keep clear of all ramps (plus generous landing/entry clearance!)
        if (this._isNearAnyRamp(x, zOff, 11.5)) continue;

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
      if (z > r.z + pad + 12 || z < r.endZ - pad - 18) continue;
      const dx = x - r.x;
      const dz = z - r.z;
      const lx = dx * r.cosY - dz * r.sinY;
      const u = -(dx * r.sinY + dz * r.cosY);
      if (u > -pad - 10 && u < r.length + pad + 18 && lx > r.minLx - pad && lx < r.maxLx + pad) {
        return true;
      }
    }
    return false;
  }

  _createPineTree(scale) {
    const group = new THREE.Group();

    const trunk = new THREE.Mesh(this.trunkGeo, this.trunkMat);
    trunk.position.y = 1.4;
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
