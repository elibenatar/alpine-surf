// PropFactory: shared-geometry / shared-material procedural trees, rocks, ambient props.
// CONTRACT: every prop is built with y = 0 at the snow surface. Trunks/rock bases extend
// below y=0 (to about -1.4) so nothing floats on steep slopes. Caller places group at
// y = terrainY (optionally sink 0.1-0.3). Returned groundOffset = 0.
// Contact shadow disc: shadowDiscGeo from SurfCourse is already rotated flat onto XZ plane.
// Hidden unless isEnhanced.
// Shared geos are never to be disposed: use isSharedGeo(geo) in disposal code.
// r1, r2 are random numbers in [0,1) used for per-instance variation (scale-free).
import * as THREE from 'three';

const _tmpM = new THREE.Matrix4();

export class PropFactory {
  constructor(sharedMats = {}) {
    this.m = sharedMats;
    this._sharedGeos = new Set();
    this._ownMats = [];
    this._g = {};
    this._buildMaterials();
    this._buildGeometries();
  }

  isSharedGeo(geo) { return this._sharedGeos.has(geo); }

  setGraphicsMode(mode) {
    const enh = mode === 'enhanced';
    this._barkTex && (this._birchMat.roughness = enh ? 0.75 : 0.9);
    this._iceMat.roughness = enh ? 0.15 : 0.35;
    this._iceMat.opacity = enh ? 0.72 : 0.85;
    this._snowMat.roughness = enh ? 0.7 : 0.9;
  }

  // ---------- internals ----------
  _own(mat) { this._ownMats.push(mat); return mat; }

  _buildMaterials() {
    const c = document.createElement('canvas');
    c.width = 64; c.height = 128;
    const x = c.getContext('2d');
    x.fillStyle = '#ece8df'; x.fillRect(0, 0, 64, 128);
    let s = 7;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 14; i++) {
      const y = rnd() * 128, w = 8 + rnd() * 30, px = rnd() * 64;
      x.fillStyle = `rgba(35,30,28,${0.35 + rnd() * 0.4})`;
      x.fillRect(px, y, w, 1 + rnd() * 2);
      if (px + w > 64) x.fillRect(px - 64, y, w, 2);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    this._barkTex = tex;
    this._birchMat = this._own(new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, metalness: 0 }));
    this._goldMat = this._own(new THREE.MeshStandardMaterial({ color: 0xd9a63a, roughness: 0.85, flatShading: true }));
    this._goldMat2 = this._own(new THREE.MeshStandardMaterial({ color: 0xe8c36a, roughness: 0.85, flatShading: true }));
    this._snagMat = this._own(new THREE.MeshStandardMaterial({ color: 0x7d7a74, roughness: 0.95, flatShading: true }));
    this._erraticMat = this._own(new THREE.MeshStandardMaterial({ color: 0x7e93a8, roughness: 0.8, flatShading: true }));
    this._spruceMat = this._own(new THREE.MeshStandardMaterial({ color: 0x0f3a27, roughness: 0.9, flatShading: true }));
    this._juniperMat = this._own(new THREE.MeshStandardMaterial({ color: 0x3f6b4a, roughness: 0.9, flatShading: true }));
    this._fenceMat = this._own(new THREE.MeshStandardMaterial({ color: 0x8a6a45, roughness: 0.95, flatShading: true }));
    this._snowMat = this._own(new THREE.MeshStandardMaterial({ color: 0xf6f9ff, roughness: 0.9, flatShading: true }));
    this._iceMat = this._own(new THREE.MeshStandardMaterial({
      color: 0xa8dcff, roughness: 0.35, metalness: 0.1, transparent: true, opacity: 0.85, flatShading: true }));
  }

  _reg(geo) { this._sharedGeos.add(geo); return geo; }

  _displaced(geo, amp, seed) {
    const p = geo.attributes.position;
    const cache = new Map();
    let s = seed;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < p.count; i++) {
      const k = `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`;
      let f = cache.get(k);
      if (f === undefined) { f = 1 + (rnd() - 0.5) * amp; cache.set(k, f); }
      p.setXYZ(i, p.getX(i) * f, p.getY(i) * f, p.getZ(i) * f);
    }
    geo.computeVertexNormals();
    return geo;
  }

  _buildGeometries() {
    const g = this._g, R = (x) => this._reg(x);
    g.tier = R(new THREE.ConeGeometry(1, 1, 7, 1));            // unit cone, base at -0.5
    g.tierSkirt = R(new THREE.ConeGeometry(1, 1, 8, 1, true));
    g.trunk = R(new THREE.CylinderGeometry(0.7, 1, 1, 6, 1));  // unit, centered
    g.branch = R(new THREE.CylinderGeometry(0.4, 1, 1, 5, 1));
    g.puff = R(new THREE.IcosahedronGeometry(1, 0));
    g.blob = R(new THREE.IcosahedronGeometry(1, 1));
    g.cap = R(new THREE.SphereGeometry(1, 8, 4, 0, Math.PI * 2, 0, Math.PI * 0.5));
    g.ringTop = R(new THREE.CylinderGeometry(1, 1, 0.08, 10));
    g.stump = R(new THREE.CylinderGeometry(0.85, 1, 1, 9, 1));
    g.boulders = [1, 2, 3].map(i => R(this._displaced(new THREE.IcosahedronGeometry(1, 1), 0.45, 11 * i + 3)));
    g.spire = R(this._displaced(new THREE.CylinderGeometry(0.35, 1, 1, 6, 3), 0.3, 97));
    g.slab = R(this._displaced(new THREE.BoxGeometry(1, 0.25, 0.7, 2, 1, 2), 0.18, 41));
    g.shard = R(new THREE.ConeGeometry(0.4, 1, 5, 1));
    g.drift = R(this._displaced(new THREE.SphereGeometry(1, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.5), 0.2, 5));
  }

  _mesh(geo, mat, shadow = false) {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = shadow;
    return m;
  }

  _put(parent, geo, mat, pos, scl, rot, shadow) {
    const m = this._mesh(geo, mat, shadow);
    m.position.set(pos[0], pos[1], pos[2]);
    m.scale.set(scl[0], scl[1], scl[2]);
    if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
    parent.add(m);
    return m;
  }

  _shadow(group, radius, isEnhanced) {
    if (!this.m.contactShadowMat || !this.m.shadowDiscGeo) return;
    const d = new THREE.Mesh(this.m.shadowDiscGeo, this.m.contactShadowMat);
    d.position.y = 0.08;
    d.scale.setScalar(radius * 1.5);
    d.userData.isContactShadow = true;
    d.visible = !!isEnhanced;
    d.castShadow = false; d.receiveShadow = false;
    group.add(d);
  }

  // ---------- trees ----------
  createTree(kind, scale = 1, r1 = 0.5, r2 = 0.5, isEnhanced = false) {
    const grp = new THREE.Group();
    const m = this.m, g = this._g, S = scale;
    const trunkMat = m.trunkMat || this._fenceMat;
    const pine = m.pineMat || this._spruceMat;
    const pineAlt = m.pineMatAlt || pine;
    const snow = m.pineSnowMat || this._snowMat;
    let radius = 1, height = 5;
    const inner = new THREE.Group();   // scaled content (scale applied once on grp)
    grp.add(inner);

    const tiers = (n, baseY, topY, baseR, topR, mats, droop, snowTop) => {
      for (let i = 0; i < n; i++) {
        const t = i / Math.max(1, n - 1);
        const r = baseR + (topR - baseR) * t;
        const h = (topY - baseY) / n * (1.5 + droop);
        const y = baseY + (topY - baseY) * t + h * 0.3;
        this._put(inner, g.tier, mats[i % mats.length], [0, y, 0], [r, h, r], [0, i * 0.9 + r1 * 6, 0], i >= n - 2);
        if (isEnhanced && i < n - 1) {
          const sk = this._put(inner, g.tier, snow, [0, y + h * 0.06, 0], [r * 0.82, h * 0.8, r * 0.82], [0, i, 0]);
          sk.userData.enhancedOnly = true;
        }
      }
      const top = this._put(inner, g.tier, snow, [0, topY + 0.5, 0], [topR * 1.15 + 0.1, snowTop, topR * 1.15 + 0.1], null, true);
      return top;
    };

    switch (kind) {
      case 'pine_tall': {
        const H = 9 + r1 * 2;
        this._put(inner, g.trunk, trunkMat, [0, (H * 0.3 - 1.4) / 2, 0], [0.38, H * 0.3 + 1.4, 0.38], null, true);
        tiers(5, 1.2, H - 2.2, 1.7, 0.6, [this._spruceMat, pine], 0.2, 1.3);
        inner.rotation.set((r1 - 0.5) * 0.07, 0, (r2 - 0.5) * 0.07);
        radius = 1.1; height = H; break;
      }
      case 'pine_wide': {
        const H = 6 + r1 * 1.5;
        this._put(inner, g.trunk, trunkMat, [0, (1.8 - 1.4) / 2, 0], [0.6, 3.2, 0.6], null, true);
        tiers(3, 0.9, H - 2.6, 3.4, 1.3, [pine, pineAlt], 0.9, 1.8);
        radius = 2.6; height = H; break;
      }
      case 'pine_dead': {
        const H = 6 + r1 * 2.5;
        this._put(inner, g.trunk, this._snagMat, [0, (H - 1.4) / 2, 0], [0.5, H + 1.4, 0.5], [0, 0, (r2 - 0.5) * 0.1], true);
        const nb = 3 + (r2 > 0.5 ? 1 : 0);
        for (let i = 0; i < nb; i++) {
          const a = i * 2.4 + r1 * 6, y = H * (0.45 + 0.13 * i), L = 2.2 - i * 0.3;
          const b = this._put(inner, g.branch, this._snagMat, [Math.cos(a) * L * 0.4, y + L * 0.3, Math.sin(a) * L * 0.4],
            [0.16, L, 0.16], [Math.sin(a) * 1.0, 0, -Math.cos(a) * 1.0], i < 2);
          const f = this._put(inner, g.branch, this._snagMat, [Math.cos(a) * L * 0.85, y + L * 0.7, Math.sin(a) * L * 0.85],
            [0.1, L * 0.5, 0.1], [Math.sin(a) * 0.4, 0, -Math.cos(a) * 0.4 + 0.4 * (i % 2 ? 1 : -1)]);
        }
        radius = 0.9; height = H; break;
      }
      case 'birch': {
        const H = 6 + r1 * 1.5;
        const t = this._put(inner, g.trunk, this._birchMat, [0, (H * 0.8 - 1.4) / 2, 0], [0.22, H * 0.8 + 1.4, 0.22], null, true);
        inner.rotation.set((r2 - 0.5) * 0.08, 0, (r1 - 0.5) * 0.08);
        const mats = [this._goldMat, this._goldMat2, this._goldMat];
        for (let i = 0; i < 5; i++) {
          const a = i * 2.2 + r2 * 5, k = i / 4;
          const rr = 1.5 - k * 0.6;
          this._put(inner, g.puff, mats[i % 3], [Math.cos(a) * 0.5 * (1 - k), H * (0.5 + k * 0.42), Math.sin(a) * 0.5 * (1 - k)],
            [rr, rr * 0.75, rr], [a, a, 0], i < 3);
          if (isEnhanced && i % 2 === 0) {
            const fs = this._put(inner, g.cap, snow, [Math.cos(a) * 0.5 * (1 - k), H * (0.5 + k * 0.42) + rr * 0.45, Math.sin(a) * 0.5 * (1 - k)],
              [rr * 0.7, rr * 0.35, rr * 0.7]);
            fs.userData.enhancedOnly = true;
          }
        }
        radius = 1.2; height = H; break;
      }
      case 'shrub': {
        const mats = [this._juniperMat, pine];
        for (let i = 0; i < 4; i++) {
          const a = i * 1.7 + r1 * 6, d = i === 0 ? 0 : 0.5;
          const s = i === 0 ? 0.9 : 0.6 + r2 * 0.2;
          this._put(inner, g.blob, mats[i % 2], [Math.cos(a) * d, 0.3 + s * 0.2, Math.sin(a) * d], [s, s * 0.8, s], [a, a, 0], i === 0);
        }
        this._put(inner, g.cap, snow, [0, 0.95, 0], [0.8, 0.4, 0.8]);
        radius = 0.65; height = 2.0;
        inner.scale.set(1, 1, 1); break;
      }
      case 'stump': {
        const H = 1.5 + r1 * 0.3;
        this._put(inner, g.stump, trunkMat, [0, (H - 1.4) / 2, 0], [0.8, H + 1.4, 0.8], [(r2 - 0.5) * 0.08, 0, 0], true);
        this._put(inner, g.ringTop, this._birchMat === null ? snow : trunkMat, [0, H + 0.02, 0], [0.78, 1, 0.78]);
        this._put(inner, g.cap, snow, [0.05, H + 0.05, 0], [0.7, 0.3, 0.7]);
        radius = 0.85; height = 1.8; break;
      }
      default:
        return this.createTree('pine_tall', scale, r1, r2, isEnhanced);
    }
    // Semantic radius/height are for gameplay collision; for shrub/stump they match spec (x scale).
    grp.scale.setScalar(S);
    const out = { mesh: grp, radius: radius * S, height: height * S, type: 'tree', groundOffset: 0 };
    // contact shadow added at group level; compensate scale so disc is (radius*1.5) world
    this._shadow(grp, radius, isEnhanced);
    const d = grp.children[grp.children.length - 1];
    if (d && d.userData.isContactShadow) d.position.y = 0.08 / S;
    return out;
  }

  // ---------- rocks ----------
  createRock(kind, scale = 1, r1 = 0.5, r2 = 0.5, isEnhanced = false) {
    const grp = new THREE.Group();
    const m = this.m, g = this._g, S = scale;
    const rock = m.rockMat || this._snagMat;
    const snow = this._snowMat;
    const bg = g.boulders[Math.floor(r1 * 2.999)];
    let radius = 1.5, height = 2;
    const snowCap = (x, y, z, r) => this._put(grp, g.cap, snow, [x, y, z], [r, r * 0.45, r]);
    switch (kind) {
      case 'boulder_round': {
        const r = 1.6;
        this._put(grp, bg, rock, [0, r * 0.35, 0], [r, r * 0.85, r], [r2, r1 * 6, 0], true);
        snowCap(0, r * 0.35 + r * 0.55, 0, r * 0.75);
        radius = r; height = r * 1.4; break;
      }
      case 'boulder_slab': {
        const s = this._put(grp, g.slab, m.rockMat ? rock : this._snagMat, [0, 0.9, 0], [4.2, 3.2, 3.2],
          [0.18, r1 * 6, 0.35 + r2 * 0.2], true);
        snowCap(0.2, 1.7, 0, 1.3).scale.y *= 0.5;
        radius = 2.2; height = 2.2; break;
      }
      case 'spire_rock': {
        const H = 6 + r1 * 3;
        this._put(grp, g.spire, rock, [0, H / 2 - 1, 0], [1.5, H + 2, 1.5], [(r2 - 0.5) * 0.15, r1 * 6, 0], true);
        this._put(grp, bg, rock, [1.2, 0.3, 0.4], [0.9, 0.7, 0.9], [r1, r2, 0]);
        radius = 1.3; height = H - 1; break;
      }
      case 'rock_cluster': {
        this._put(grp, bg, rock, [0, 0.6, 0], [1.5, 1.2, 1.5], [0, r1 * 6, 0], true);
        snowCap(0, 1.3, 0, 1.1);
        const n = 2 + (r2 > 0.5 ? 1 : 0);
        for (let i = 0; i < n; i++) {
          const a = i * 2.3 + r1 * 6, d = 1.9 + i * 0.2, s = 0.55 + ((i * 0.37 + r2) % 0.4);
          this._put(grp, g.boulders[(i + 1) % 3], rock, [Math.cos(a) * d, s * 0.1, Math.sin(a) * d], [s, s * 0.7, s], [a, a, 0]);
        }
        radius = 2.4; height = 2.0; break;
      }
      case 'ice_boulder': {
        const r = 1.5;
        this._put(grp, bg, this._erraticMat, [0, r * 0.35, 0], [r, r * 0.9, r], [r2, r1 * 6, 0], true);
        snowCap(0, r * 0.35 + r * 0.6, 0, r * 0.7);
        if (m.iceCrystalMat) {
          const c = this._put(grp, g.shard, m.iceCrystalMat, [r * 0.7, r * 0.6, 0.3], [0.5, 1.4, 0.5], [0.3, 0, -0.5]);
          c.userData.enhancedOnly = true; c.visible = !!isEnhanced;
        }
        radius = r; height = r * 1.5; break;
      }
      case 'snow_mound': {
        const r = 1.8;
        this._put(grp, g.drift, snow, [0, -0.2, 0], [r, r * 0.9, r], [0, r1 * 6, 0], true);
        this._put(grp, bg, rock, [r * 0.55, 0.1, 0.2], [0.7, 0.6, 0.7], [r2, r1, 0], true);
        radius = r; height = r * 0.8; break;
      }
      default:
        return this.createRock('boulder_round', scale, r1, r2, isEnhanced);
    }
    grp.scale.setScalar(S);
    this._shadow(grp, radius, isEnhanced);
    const d = grp.children[grp.children.length - 1];
    if (d && d.userData.isContactShadow) d.position.y = 0.08 / S;
    return { mesh: grp, radius: radius * S, height: height * S, type: 'rock', groundOffset: 0 };
  }

  // ---------- ambient ----------
  createAmbientProp(kind, scale = 1, r1 = 0.5, r2 = 0.5) {
    const grp = new THREE.Group();
    const g = this._g;
    if (kind === 'glacier_shard') {
      const n = 3 + Math.floor(r2 * 3);
      const mat = this.m.iceCrystalMat || this._iceMat;
      for (let i = 0; i < n; i++) {
        const a = i * 2.1 + r1 * 6, h = 1.2 + ((i * 0.53 + r1) % 1) * 1.6;
        this._put(grp, g.shard, mat, [Math.cos(a) * 0.5 * i * 0.6, h * 0.4 - 0.2, Math.sin(a) * 0.5 * i * 0.6],
          [0.7, h, 0.7], [Math.sin(a) * 0.4, a, Math.cos(a) * 0.4]);
      }
    } else { // snow_drift
      this._put(grp, g.drift, this._snowMat, [0, -0.15, 0], [3.2 + r1 * 1.5, 0.7, 1.1 + r2 * 0.5], [0, r2 * 3.14, 0]);
    }
    grp.scale.setScalar(scale);
    return grp;
  }

  dispose() {
    for (const geo of this._sharedGeos) geo.dispose();
    this._sharedGeos.clear();
    for (const mat of this._ownMats) mat.dispose();
    this._ownMats.length = 0;
    this._barkTex && this._barkTex.dispose();
  }
}
