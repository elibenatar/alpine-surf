import * as THREE from 'three';

function hash01(seed) {
  const s = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function displaceVertices(geo, fn) {
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const out = fn(x, y, z, i);
    if (out) {
      pos.setXYZ(i, out[0], out[1], out[2]);
    }
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

function createScallopedConeGeo(radius, height, radialSegs, heightSegs, opts = {}) {
  const {
    lobes = 7,
    scallop = 0.22,
    droop = 0.32,
    twist = 0.18,
    asymX = 0.06,
    asymZ = 0.05,
    seed = 1.0,
    topFlatten = 0.0,
    bottomPinch = 1.0,
  } = opts;

  const geo = new THREE.ConeGeometry(radius, height, radialSegs, heightSegs, false);
  const halfH = height * 0.5;

  return displaceVertices(geo, (x, y, z) => {
    const t = THREE.MathUtils.clamp((y + halfH) / Math.max(0.0001, height), 0, 1); // 0 bottom, 1 top
    const r = Math.hypot(x, z);
    const ang = Math.atan2(z, x);

    if (r < 1e-4) {
      // Apex or center of bottom cap
      const yShift = t > 0.5 ? -topFlatten * height : 0;
      return [x, y + yShift, z];
    }

    const rimWeight = Math.pow(1 - t, 1.15);
    const lobeWave = Math.sin(ang * lobes + seed * 3.1 + t * twist * Math.PI * 2);
    const subWave = Math.cos(ang * (lobes + 3) - seed * 5.7 + t * 2.1);
    const jitter = Math.sin(x * 1.9 + y * 1.3 + z * 2.1 + seed * 7.3);

    const radialScale =
      1.0 +
      rimWeight * (scallop * lobeWave + scallop * 0.35 * subWave + 0.07 * jitter) -
      (1 - t) * (1 - bottomPinch) * 0.18;

    const droopY =
      -rimWeight * droop * (0.55 + 0.45 * Math.max(0, lobeWave)) +
      0.06 * jitter * (1 - t);

    const leanX = asymX * Math.sin(t * Math.PI * 0.7 + seed) * height * t;
    const leanZ = asymZ * Math.cos(t * Math.PI * 0.6 + seed * 1.7) * height * t;

    const flattenY = t > 0.72 ? -(t - 0.72) * topFlatten * height : 0;

    return [
      x * radialScale + leanX,
      y + droopY + flattenY,
      z * radialScale + leanZ,
    ];
  });
}

function createOrganicRockGeo(radius, detail, sx, sy, sz, seed, flatness = 0.0, angularity = 0.22) {
  const geo = new THREE.IcosahedronGeometry(radius, detail);

  return displaceVertices(geo, (x, y, z) => {
    const n1 = Math.sin(x * 1.35 + seed * 2.7) * Math.cos(z * 1.28 - seed * 1.9);
    const n2 = Math.sin(y * 1.75 - x * 0.92 + seed * 4.3);
    const n3 = Math.cos(z * 2.25 + y * 1.45 + seed * 6.1);

    const ridge = Math.abs(n1) * -angularity * 0.55 + n2 * angularity * 0.65 + n3 * 0.1;
    const scale = 1.0 + ridge;

    let nx = x * scale * sx;
    let ny = y * scale * sy;
    let nz = z * scale * sz;

    // Slight shelf flattening near upper or lower faces
    if (flatness > 0 && ny > radius * sy * 0.35) {
      const cap = radius * sy * 0.35;
      ny = cap + (ny - cap) * (1 - flatness);
    }
    if (ny < -radius * sy * 0.55) {
      const base = -radius * sy * 0.55;
      ny = base + (ny - base) * 0.58;
    }

    return [nx, ny, nz];
  });
}

function createSnowCapGeo(radius, sx, sy, sz, seed, droop = 0.22) {
  const geo = new THREE.SphereGeometry(radius, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.62);

  return displaceVertices(geo, (x, y, z) => {
    const ang = Math.atan2(z, x);
    const rNorm = Math.hypot(x, z) / Math.max(0.0001, radius);
    const lobe = Math.sin(ang * 5 + seed * 2.9) * 0.13 + Math.cos(ang * 3 - seed * 4.1) * 0.08;
    const pillow = Math.sin(x * 2.1 + z * 1.8 + seed) * 0.06;

    const rScale = 1.0 + rNorm * lobe;
    const yDip = -Math.pow(rNorm, 1.8) * droop * radius * (0.65 + 0.35 * Math.sin(ang * 4 + seed));

    return [
      x * rScale * sx,
      y * sy + yDip + pillow * radius * sy,
      z * rScale * sz,
    ];
  });
}

function createOrganicPuffGeo(radius, detail, sx, sy, sz, seed) {
  const geo = new THREE.IcosahedronGeometry(radius, detail);

  return displaceVertices(geo, (x, y, z) => {
    const n1 = Math.sin(x * 1.8 + y * 1.2 + seed * 3.1);
    const n2 = Math.cos(z * 1.9 - y * 1.4 + seed * 5.7);
    const n3 = Math.sin(x * 2.7 - z * 2.3 + seed * 1.9);
    const disp = 1.0 + n1 * 0.14 + n2 * 0.1 + n3 * 0.06;
    const lowerSquash = y < 0 ? 0.72 : 1.0;
    return [x * disp * sx, y * disp * sy * lowerSquash, z * disp * sz];
  });
}

function createCurvedTrunkGeo(points, radiusBottom, radiusTop, tubularSegs = 10, radialSegs = 7, seed = 1) {
  const curve = new THREE.CatmullRomCurve3(points);
  const geo = new THREE.TubeGeometry(curve, tubularSegs, 1.0, radialSegs, false);

  const pos = geo.attributes.position;
  const center = new THREE.Vector3();
  const v = new THREE.Vector3();
  const ringVerts = radialSegs + 1;

  for (let i = 0; i <= tubularSegs; i++) {
    const t = i / tubularSegs;
    curve.getPointAt(t, center);
    // Root flare near very bottom
    const flare = t < 0.28 ? Math.pow(1 - t / 0.28, 1.7) * 0.42 : 0;
    const r = THREE.MathUtils.lerp(radiusBottom, radiusTop, t) * (1 + flare);

    for (let j = 0; j < ringVerts; j++) {
      const idx = i * ringVerts + j;
      v.fromBufferAttribute(pos, idx).sub(center);
      const jitter = 1 + Math.sin(j * 2.1 + t * 8.0 + seed * 3.7) * 0.06;
      v.multiplyScalar(r * jitter).add(center);
      pos.setXYZ(idx, v.x, v.y, v.z);
    }
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

function createBranchSegmentGeo(rBot, rTop, length, segs = 6, bend = 0.18, seed = 1) {
  const geo = new THREE.CylinderGeometry(rTop, rBot, length, segs, 4, false);
  geo.translate(0, length * 0.5, 0);
  return displaceVertices(geo, (x, y, z) => {
    const t = y / Math.max(0.0001, length);
    const kx = Math.sin(t * Math.PI * 1.15 + seed) * bend * length * t;
    const kz = Math.cos(t * Math.PI * 0.9 - seed * 1.7) * bend * 0.45 * length * t;
    return [x + kx, y, z + kz];
  });
}

function createBirchBarkTexture() {
  if (typeof document === 'undefined') return null;
  const w = 128;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Creamy white birch base gradient
  const grad = ctx.createLinearGradient(0, 0, w, 0);
  grad.addColorStop(0.0, '#d9d1c2');
  grad.addColorStop(0.28, '#f1ece2');
  grad.addColorStop(0.62, '#ebe4d6');
  grad.addColorStop(1.0, '#d6cebe');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle vertical papery grain
  for (let i = 0; i < 65; i++) {
    const x = hash01(i * 3.1 + 1.4) * w;
    const alpha = 0.03 + hash01(i * 7.2) * 0.05;
    ctx.fillStyle = i % 2 === 0 ? `rgba(120,108,92,${alpha})` : `rgba(255,252,244,${alpha + 0.02})`;
    ctx.fillRect(x, 0, 1 + hash01(i * 2.3) * 2.5, h);
  }

  // Dark horizontal lenticels (classic birch dashes)
  for (let i = 0; i < 95; i++) {
    const x = hash01(i * 11.3 + 2.1) * w;
    const y = hash01(i * 5.7 + 9.4) * h;
    const lw = 6 + hash01(i * 13.7) * 24;
    const lh = 1.2 + hash01(i * 4.9) * 2.4;
    const dark = Math.floor(38 + hash01(i * 8.1) * 34);
    ctx.fillStyle = `rgba(${dark},${dark - 4},${dark - 10},${0.55 + hash01(i * 6.3) * 0.35})`;
    ctx.beginPath();
    ctx.ellipse(x, y, lw * 0.5, lh * 0.5, (hash01(i * 2.9) - 0.5) * 0.08, 0, Math.PI * 2);
    ctx.fill();
  }

  // Dark papery knots & chevron scars
  for (let i = 0; i < 9; i++) {
    const kx = 12 + hash01(i * 19.1 + 4.2) * (w - 24);
    const ky = 18 + hash01(i * 17.3 + 1.8) * (h - 36);
    const kw = 8 + hash01(i * 3.7) * 12;
    const kh = 5 + hash01(i * 5.1) * 8;
    ctx.fillStyle = 'rgba(42,35,30,0.82)';
    ctx.beginPath();
    ctx.ellipse(kx, ky, kw * 0.5, kh * 0.5, (hash01(i) - 0.5) * 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(92,78,64,0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(kx, ky, kw * 0.65, kh * 0.68, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Subtle green-grey alpine lichen flecks
  for (let i = 0; i < 24; i++) {
    const lx = hash01(i * 23.1 + 8.3) * w;
    const ly = hash01(i * 14.9 + 5.1) * h;
    const lr = 2 + hash01(i * 6.7) * 5;
    ctx.fillStyle = `rgba(116,132,102,${0.18 + hash01(i * 9.2) * 0.2})`;
    ctx.beginPath();
    ctx.arc(lx, ly, lr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Darker furrowed bark hint near bottom base
  const baseGrad = ctx.createLinearGradient(0, h * 0.78, 0, h);
  baseGrad.addColorStop(0.0, 'rgba(48,40,34,0)');
  baseGrad.addColorStop(1.0, 'rgba(44,36,30,0.58)');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, h * 0.78, w, h * 0.22);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createWoodRingTexture() {
  if (typeof document === 'undefined') return null;
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const cx = size * 0.5;
  const cy = size * 0.5;
  ctx.fillStyle = '#c9a374';
  ctx.fillRect(0, 0, size, size);

  const rings = 9;
  for (let i = rings; i >= 1; i--) {
    const r = (i / rings) * (size * 0.49);
    ctx.fillStyle = i % 2 === 0 ? '#c49867' : '#d5b286';
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(116,78,44,0.38)';
    ctx.lineWidth = 1.0;
    ctx.stroke();
  }

  // Outer bark rim
  ctx.strokeStyle = '#4e3727';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.47, 0, Math.PI * 2);
  ctx.stroke();

  // Subtle radial check crack
  ctx.strokeStyle = 'rgba(72,48,28,0.45)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + size * 0.34, cy - size * 0.14);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export class PropFactory {
  constructor(sharedMats = {}) {
    this.sharedMats = sharedMats || {};
    this.graphicsMode = 'enhanced';

    this._sharedGeos = new Set();
    this._internalMats = new Set();
    this._internalTex = new Set();

    this._buildMaterials();
    this._buildGeometries();
  }

  _regGeo(geo) {
    this._sharedGeos.add(geo);
    return geo;
  }

  _regMat(mat) {
    this._internalMats.add(mat);
    return mat;
  }

  _regTex(tex) {
    if (tex) this._internalTex.add(tex);
    return tex;
  }

  _buildMaterials() {
    const sm = this.sharedMats;

    // External shared materials (never disposed by PropFactory)
    this.trunkMat = sm.trunkMat || this._regMat(new THREE.MeshStandardMaterial({ color: 0x4b3426, roughness: 0.9 }));
    this.pineMat = sm.pineMat || this._regMat(new THREE.MeshStandardMaterial({ color: 0x1d4d3e, roughness: 0.82, flatShading: true }));
    this.pineMatAlt = sm.pineMatAlt || this._regMat(new THREE.MeshStandardMaterial({ color: 0x153d31, roughness: 0.85, flatShading: true }));
    this.pineSnowMat = sm.pineSnowMat || this._regMat(new THREE.MeshStandardMaterial({ color: 0xeef7ff, roughness: 0.72, flatShading: true }));
    this.rockMat = sm.rockMat || this._regMat(new THREE.MeshStandardMaterial({ color: 0x5c6b7c, roughness: 0.88, flatShading: true }));
    this.iceCrystalMat = sm.iceCrystalMat || this._regMat(new THREE.MeshStandardMaterial({ color: 0xa0dcff, roughness: 0.18, metalness: 0.1, flatShading: true }));
    this.contactShadowMat = sm.contactShadowMat || this._regMat(new THREE.MeshBasicMaterial({
      color: 0x1b3350,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    }));

    // Painted alpine birch bark (128x256 CanvasTexture)
    this._birchTex = this._regTex(createBirchBarkTexture());
    this.birchBarkMat = this._regMat(new THREE.MeshStandardMaterial({
      color: 0xf4f0e6,
      map: this._birchTex || null,
      roughness: 0.84,
      metalness: 0.0,
    }));

    // 3 distinct autumn/golden birch foliage shades
    this.birchLeafMats = [
      this._regMat(new THREE.MeshStandardMaterial({ color: 0xd98a2b, roughness: 0.82, flatShading: true })), // warm amber
      this._regMat(new THREE.MeshStandardMaterial({ color: 0xeab93b, roughness: 0.78, flatShading: true })), // sunlit gold
      this._regMat(new THREE.MeshStandardMaterial({ color: 0xb85a24, roughness: 0.84, flatShading: true })), // deep russet-gold
    ];

    // Deep blue-green spruce & muted sage-alpine fir & hemlock & juniper
    this.spruceMat = this._regMat(new THREE.MeshStandardMaterial({ color: 0x1b4740, roughness: 0.84, flatShading: true }));
    this.spruceMatDark = this._regMat(new THREE.MeshStandardMaterial({ color: 0x143832, roughness: 0.88, flatShading: true }));
    this.firMat = this._regMat(new THREE.MeshStandardMaterial({ color: 0x2d5444, roughness: 0.86, flatShading: true }));
    this.firMatDark = this._regMat(new THREE.MeshStandardMaterial({ color: 0x214034, roughness: 0.89, flatShading: true }));
    this.hemlockMat = this._regMat(new THREE.MeshStandardMaterial({ color: 0x18342d, roughness: 0.88, flatShading: true }));
    this.juniperMat = this._regMat(new THREE.MeshStandardMaterial({ color: 0x35543a, roughness: 0.9, flatShading: true }));

    // Weathered silvery-brown dead snag bark
    this.snagBarkMat = this._regMat(new THREE.MeshStandardMaterial({
      color: 0x736b62,
      roughness: 0.94,
      metalness: 0.0,
      flatShading: true,
    }));

    // Pine stump cut wood ring top
    this._woodRingTex = this._regTex(createWoodRingTexture());
    this.stumpTopMat = this._regMat(new THREE.MeshStandardMaterial({
      color: 0xdfc096,
      map: this._woodRingTex || null,
      roughness: 0.86,
      metalness: 0.0,
    }));

    // Dark wet granite slate
    this.slateMat = this._regMat(new THREE.MeshStandardMaterial({
      color: 0x45505e,
      roughness: 0.62,
      metalness: 0.08,
      flatShading: true,
    }));

    // Secondary warm weathered granite
    this.graniteAltMat = this._regMat(new THREE.MeshStandardMaterial({
      color: 0x67707b,
      roughness: 0.86,
      metalness: 0.02,
      flatShading: true,
    }));

    // Cool pale-blue glacial erratic ice-rock
    this.erraticMat = this._regMat(new THREE.MeshStandardMaterial({
      color: 0x84aac4,
      roughness: 0.34,
      metalness: 0.14,
      flatShading: true,
    }));

    // Warm alpine snow crust with subtle blue shadow bounce
    this.snowCrustMat = this._regMat(new THREE.MeshStandardMaterial({
      color: 0xf4f8fc,
      roughness: 0.68,
      metalness: 0.0,
      emissive: 0x1a2d44,
      emissiveIntensity: 0.16,
      flatShading: true,
    }));

    // Translucent-feeling ice shard material for ambient clusters
    this.iceShardMat = this._regMat(new THREE.MeshStandardMaterial({
      color: 0xaee3ff,
      roughness: 0.15,
      metalness: 0.08,
      transparent: true,
      opacity: 0.78,
      emissive: 0x3b7ea8,
      emissiveIntensity: 0.24,
      flatShading: true,
    }));
  }

  _buildGeometries() {
    // Contact shadow disc (reuse SurfCourse's already-XZ-rotated PlaneGeometry(1,1))
    if (this.sharedMats.shadowDiscGeo) {
      this.shadowDiscGeo = this.sharedMats.shadowDiscGeo;
    } else {
      const disc = new THREE.PlaneGeometry(1, 1);
      disc.rotateX(-Math.PI / 2);
      this.shadowDiscGeo = this._regGeo(disc);
    }

    // --- Shared tree trunks ---
    this.spruceTrunkGeo = this._regGeo(createBranchSegmentGeo(0.46, 0.22, 8.6, 7, 0.025, 1.3));
    this.spruceTrunkGeo.translate(0, -1.65, 0);

    this.firTrunkGeo = this._regGeo(createBranchSegmentGeo(0.56, 0.28, 6.2, 7, 0.02, 2.7));
    this.firTrunkGeo.translate(0, -1.55, 0);

    // Birch single & twin curved trunks (anchored below y = -1.55)
    this.birchTrunkGeo = this._regGeo(createCurvedTrunkGeo([
      new THREE.Vector3(0, -1.6, 0),
      new THREE.Vector3(0.08, 0.7, 0.04),
      new THREE.Vector3(-0.14, 2.9, 0.12),
      new THREE.Vector3(0.22, 4.9, -0.05),
      new THREE.Vector3(0.36, 6.3, -0.1),
    ], 0.30, 0.10, 7, 5, 1.9));

    this.birchTwinGeo = this._regGeo(createCurvedTrunkGeo([
      new THREE.Vector3(-0.12, -1.55, 0.05),
      new THREE.Vector3(-0.36, 0.65, 0.18),
      new THREE.Vector3(-0.78, 2.4, 0.32),
      new THREE.Vector3(-1.05, 4.2, 0.22),
      new THREE.Vector3(-1.12, 5.15, 0.1),
    ], 0.22, 0.08, 6, 5, 4.1));

    this.birchBranchGeo = this._regGeo(createBranchSegmentGeo(0.09, 0.035, 1.85, 5, 0.16, 3.2));

    // Dead snag crooked trunk & jagged branches
    this.snagTrunkGeo = this._regGeo(createCurvedTrunkGeo([
      new THREE.Vector3(0, -1.65, 0),
      new THREE.Vector3(0.14, 0.8, -0.06),
      new THREE.Vector3(-0.22, 2.9, 0.18),
      new THREE.Vector3(0.16, 5.1, 0.08),
      new THREE.Vector3(-0.12, 7.1, -0.18),
      new THREE.Vector3(-0.28, 8.2, -0.22),
    ], 0.44, 0.11, 8, 5, 5.8));

    this.snagBranchLongGeo = this._regGeo(createBranchSegmentGeo(0.13, 0.03, 2.45, 5, 0.24, 6.1));
    this.snagBranchShortGeo = this._regGeo(createBranchSegmentGeo(0.10, 0.025, 1.45, 4, 0.28, 8.4));
    this.snagTwigGeo = this._regGeo(createBranchSegmentGeo(0.05, 0.015, 0.82, 4, 0.3, 10.2));

    // Pine stump (flared, anchored down to y = -1.45)
    this.stumpBodyGeo = this._regGeo(displaceVertices(
      new THREE.CylinderGeometry(0.76, 1.08, 2.75, 7, 3, false),
      (x, y, z) => {
        const t = (y + 1.375) / 2.75; // 0 bottom, 1 top
        const ang = Math.atan2(z, x);
        const rootFlare = t < 0.45 ? Math.pow(1 - t / 0.45, 1.5) * 0.28 : 0;
        const lobes = Math.sin(ang * 5 + 1.2) * (0.09 + rootFlare * 0.7) + Math.cos(ang * 3 - 0.6) * 0.06;
        return [x * (1 + lobes), y, z * (1 + lobes)];
      }
    ));
    this.stumpBodyGeo.translate(0, -0.075, 0); // bottom -1.45, top +1.3

    this.stumpTopGeo = this._regGeo(new THREE.CylinderGeometry(0.74, 0.74, 0.09, 7));
    this.stumpSplinterGeo = this._regGeo(createBranchSegmentGeo(0.24, 0.04, 0.85, 5, 0.14, 11.7));

    // --- Tall Spruce (5 steep scalloped tiers + snow cap puffs) ---
    this.spruceTiers = [
      this._regGeo(createScallopedConeGeo(2.38, 3.6, 8, 2, { lobes: 7, scallop: 0.24, droop: 0.36, seed: 1.1 })),
      this._regGeo(createScallopedConeGeo(2.04, 3.35, 8, 2, { lobes: 7, scallop: 0.23, droop: 0.34, seed: 2.3 })),
      this._regGeo(createScallopedConeGeo(1.66, 3.05, 7, 2, { lobes: 6, scallop: 0.22, droop: 0.30, seed: 3.7 })),
      this._regGeo(createScallopedConeGeo(1.26, 2.75, 7, 2, { lobes: 6, scallop: 0.20, droop: 0.24, seed: 5.1 })),
      this._regGeo(createScallopedConeGeo(0.86, 2.45, 6, 2, { lobes: 5, scallop: 0.16, droop: 0.18, seed: 6.4 })),
    ];
    this.spruceCaps = [
      this._regGeo(createScallopedConeGeo(1.92, 1.55, 7, 2, { lobes: 7, scallop: 0.24, droop: 0.3, topFlatten: 0.08, seed: 1.9 })),
      this._regGeo(createScallopedConeGeo(1.52, 1.45, 7, 2, { lobes: 6, scallop: 0.22, droop: 0.28, topFlatten: 0.06, seed: 3.3 })),
      this._regGeo(createScallopedConeGeo(1.12, 1.38, 6, 2, { lobes: 6, scallop: 0.2, droop: 0.24, seed: 4.9 })),
      this._regGeo(createScallopedConeGeo(0.76, 1.75, 6, 2, { lobes: 5, scallop: 0.16, droop: 0.16, seed: 6.7 })),
    ];

    // --- Broad Fir (4 wide drooping skirts + heavy snow cap) ---
    this.firTiers = [
      this._regGeo(createScallopedConeGeo(3.25, 2.75, 9, 2, { lobes: 8, scallop: 0.26, droop: 0.48, seed: 2.1 })),
      this._regGeo(createScallopedConeGeo(2.68, 2.65, 8, 2, { lobes: 7, scallop: 0.25, droop: 0.44, seed: 3.9 })),
      this._regGeo(createScallopedConeGeo(2.04, 2.45, 7, 2, { lobes: 6, scallop: 0.22, droop: 0.38, seed: 5.5 })),
      this._regGeo(createScallopedConeGeo(1.36, 2.25, 6, 2, { lobes: 5, scallop: 0.18, droop: 0.28, seed: 7.2 })),
    ];
    this.firTopSnowGeo = this._regGeo(createScallopedConeGeo(1.32, 1.9, 7, 2, { lobes: 6, scallop: 0.22, droop: 0.36, topFlatten: 0.14, seed: 8.1 }));
    this.firPillowGeo = this._regGeo(createSnowCapGeo(1.15, 1.25, 0.52, 1.05, 3.4, 0.28));

    // --- Snow Hemlock (alternating dark boughs & dominant white snow pillows) ---
    this.hemlockTiers = [
      this._regGeo(createScallopedConeGeo(2.72, 2.4, 8, 2, { lobes: 7, scallop: 0.24, droop: 0.42, seed: 4.1 })),
      this._regGeo(createScallopedConeGeo(2.18, 2.2, 8, 2, { lobes: 7, scallop: 0.23, droop: 0.38, seed: 5.6 })),
      this._regGeo(createScallopedConeGeo(1.62, 2.0, 7, 2, { lobes: 6, scallop: 0.21, droop: 0.32, seed: 6.9 })),
      this._regGeo(createScallopedConeGeo(1.06, 1.85, 6, 2, { lobes: 5, scallop: 0.18, droop: 0.24, seed: 8.2 })),
    ];
    this.hemlockSnowTiers = [
      this._regGeo(createScallopedConeGeo(2.62, 1.55, 8, 2, { lobes: 7, scallop: 0.26, droop: 0.42, topFlatten: 0.12, seed: 4.4 })),
      this._regGeo(createScallopedConeGeo(2.14, 1.48, 8, 2, { lobes: 7, scallop: 0.25, droop: 0.40, topFlatten: 0.1, seed: 5.9 })),
      this._regGeo(createScallopedConeGeo(1.62, 1.42, 7, 2, { lobes: 6, scallop: 0.23, droop: 0.34, topFlatten: 0.08, seed: 7.2 })),
      this._regGeo(createScallopedConeGeo(1.16, 1.65, 6, 2, { lobes: 5, scallop: 0.20, droop: 0.28, seed: 8.6 })),
    ];

    // --- Birch foliage puffs & Juniper scrub puffs ---
    this.birchPuffLargeGeo = this._regGeo(createOrganicPuffGeo(1.52, 1, 1.12, 0.96, 1.04, 2.4));
    this.birchPuffMedGeo = this._regGeo(createOrganicPuffGeo(1.18, 1, 1.05, 0.92, 1.12, 5.1));
    this.birchPuffSmallGeo = this._regGeo(createOrganicPuffGeo(0.86, 1, 1.08, 0.85, 0.98, 7.8));

    this.juniperPuffMainGeo = this._regGeo(createOrganicPuffGeo(1.28, 1, 1.24, 0.72, 1.16, 3.3));
    this.juniperPuffSideGeo = this._regGeo(createOrganicPuffGeo(0.95, 1, 1.18, 0.65, 1.12, 6.2));
    this.juniperSnowGeo = this._regGeo(createSnowCapGeo(0.95, 1.15, 0.38, 1.02, 5.4, 0.22));

    // --- Shared Rocks & Boulders ---
    this.graniteHeroGeo = this._regGeo(createOrganicRockGeo(2.05, 1, 1.16, 0.98, 1.02, 1.7, 0.34, 0.22));
    this.graniteCapGeo = this._regGeo(createSnowCapGeo(1.88, 1.12, 0.44, 0.96, 2.2, 0.26));

    this.slateSlabGeo = this._regGeo(createOrganicRockGeo(2.25, 1, 1.48, 0.56, 0.88, 4.3, 0.62, 0.28));
    this.slateSnowRidgeGeo = this._regGeo(createSnowCapGeo(1.72, 1.42, 0.24, 0.58, 4.9, 0.16));

    // Jagged spire / hoodoo
    this.spireBaseGeo = this._regGeo(createOrganicRockGeo(1.55, 1, 1.18, 0.68, 1.08, 7.1, 0.38, 0.26));
    this.spireShaftGeo = this._regGeo(displaceVertices(
      new THREE.CylinderGeometry(0.42, 1.16, 6.4, 7, 5, false),
      (x, y, z) => {
        const t = (y + 3.2) / 6.4;
        const ang = Math.atan2(z, x);
        const crag = Math.sin(ang * 4 + t * 5.2 + 2.1) * 0.22 + Math.cos(ang * 3 - t * 3.7) * 0.15;
        const notch = t > 0.44 && t < 0.62 ? 0.8 : 1.0;
        const leanX = Math.sin(t * Math.PI * 0.85) * 0.48 + t * 0.24;
        const leanZ = Math.cos(t * Math.PI * 0.7) * 0.22;
        return [x * (1 + crag) * notch + leanX, y, z * (1 + crag) * notch + leanZ];
      }
    ));
    this.spireNotchSnowGeo = this._regGeo(createSnowCapGeo(0.84, 1.06, 0.38, 0.92, 9.2, 0.24));

    // Companion scree rocks for boulder_cluster
    this.clusterRockAGeo = this._regGeo(createOrganicRockGeo(1.18, 1, 1.08, 0.86, 0.96, 8.3, 0.25, 0.24));
    this.clusterRockBGeo = this._regGeo(createOrganicRockGeo(0.92, 0, 1.24, 0.76, 0.94, 11.4, 0.35, 0.26));
    this.clusterPebbleGeo = this._regGeo(createOrganicRockGeo(0.62, 0, 1.15, 0.68, 0.98, 13.7, 0.2, 0.22));

    // Glacial erratic (crisp angular low-detail faceted ice-rock)
    this.erraticGeo = this._regGeo(createOrganicRockGeo(1.88, 0, 1.14, 1.24, 0.92, 6.4, 0.18, 0.32));
    this.erraticSnowGeo = this._regGeo(createSnowCapGeo(1.36, 1.04, 0.36, 0.84, 7.6, 0.2));

    // Snow drift rock (soft billowing mound + dark granite peek)
    this.driftMoundGeo = this._regGeo(displaceVertices(
      new THREE.SphereGeometry(2.4, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.62),
      (x, y, z) => {
        const ang = Math.atan2(z, x);
        const swell = 1.0 + Math.sin(ang * 2.0 + 0.8) * 0.16 + Math.cos(x * 0.9 + z * 0.7) * 0.08;
        return [x * swell * 1.25, y * 0.82, z * swell * 1.02];
      }
    ));
    this.driftFaceRockGeo = this._regGeo(createOrganicRockGeo(1.52, 1, 1.12, 0.94, 0.72, 14.2, 0.22, 0.28));

    // --- Shared Ambient Props ---
    this.powderDriftGeo = this._regGeo(displaceVertices(
      new THREE.SphereGeometry(1.65, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.56),
      (x, y, z) => {
        const ridge = Math.cos(z * 1.5) * 0.12 + Math.sin(x * 0.85 + 1.1) * 0.09;
        const taper = 1.0 - Math.min(0.45, Math.abs(x) * 0.18);
        return [x * 1.85, Math.max(-0.28, y * 0.44 * taper + ridge * 0.35), z * 0.76];
      }
    ));

    this.iceShardGeo = this._regGeo(displaceVertices(
      new THREE.ConeGeometry(0.44, 2.35, 5, 2, false),
      (x, y, z) => {
        const t = (y + 1.175) / 2.35;
        const bevel = t < 0.2 ? 0.82 + t : 1.0;
        return [x * 1.18 * bevel, y, z * 0.68 * bevel];
      }
    ));
    this.iceShardGeo.translate(0, 0.82, 0); // sinks base slightly underground

    this.cairnStoneGeo = this._regGeo(createOrganicRockGeo(0.56, 0, 1.32, 0.46, 1.12, 16.5, 0.68, 0.16));
    this.cairnTuftGeo = this._regGeo(createSnowCapGeo(0.32, 1.1, 0.46, 0.98, 17.9, 0.12));
  }

  isSharedGeo(geo) {
    return this._sharedGeos.has(geo);
  }

  setGraphicsMode(mode) {
    this.graphicsMode = mode === 'classic' ? 'classic' : 'enhanced';
    const isEnh = this.graphicsMode !== 'classic';

    // Subtle material sheen polish in enhanced mode
    this.slateMat.roughness = isEnh ? 0.56 : 0.76;
    this.erraticMat.roughness = isEnh ? 0.30 : 0.52;
    this.snowCrustMat.emissiveIntensity = isEnh ? 0.16 : 0.08;
    this.iceShardMat.opacity = isEnh ? 0.78 : 0.66;
  }

  _addContactShadow(group, diameter, scale, isEnhanced) {
    const disc = new THREE.Mesh(this.shadowDiscGeo, this.contactShadowMat);
    disc.position.y = 0.06 / Math.max(0.25, scale);
    disc.scale.set(diameter, 1, diameter);
    disc.castShadow = false;
    disc.receiveShadow = false;
    disc.userData.isContactShadow = true;
    disc.visible = !!isEnhanced;
    group.add(disc);
    return disc;
  }

  _makeMesh(geo, mat, { cast = false, receive = false, enhancedOnly = false, isEnhanced = true } = {}) {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = cast;
    mesh.receiveShadow = receive;
    if (enhancedOnly) {
      mesh.userData.enhancedOnly = true;
      mesh.visible = !!isEnhanced;
    }
    return mesh;
  }

  _freezeChildMatrices(group) {
    for (let i = 0; i < group.children.length; i++) {
      const child = group.children[i];
      child.updateMatrix();
      child.matrixAutoUpdate = false;
    }
  }

  createTree(kind = 'tall_spruce', scale = 1, r1 = 0.5, r2 = 0.5, isEnhanced = true, highCanopy = false) {
    const group = new THREE.Group();
    const enh = !!isEnhanced;
    const s = Math.max(0.2, scale);
    let hitRadius = 0.52;
    let shadowRadius = 2.7;
    let baseHeight = 10.5;

    switch (kind) {
      case 'tall_spruce': {
        hitRadius = 0.52;
        shadowRadius = 2.7;
        baseHeight = 13.0;

        const trunk = this._makeMesh(this.spruceTrunkGeo, this.trunkMat, { cast: true });
        group.add(trunk);

        const yOffsets = [2.6, 4.9, 7.1, 9.2, 11.2];
        const leanX = (r1 - 0.5) * 0.06;
        const leanZ = (r2 - 0.5) * 0.06;

        for (let i = 0; i < this.spruceTiers.length; i++) {
          if (highCanopy && i === 0) continue;
          const mat = i % 2 === 0 ? this.spruceMat : this.spruceMatDark;
          const isBottom = i === 0;
          const tier = this._makeMesh(this.spruceTiers[i], mat, {
            cast: i === 1,
            enhancedOnly: isBottom,
            isEnhanced: enh,
          });
          tier.position.set(leanX * (i + 1) * 1.4, yOffsets[i], leanZ * (i + 1) * 1.4);
          tier.rotation.y = r1 * Math.PI * 2 + i * 0.88;
          tier.rotation.x = leanZ * 0.4;
          tier.rotation.z = -leanX * 0.4;
          group.add(tier);
        }

        // Crisp snow caps resting on upper spruce shoulders
        const capOffsets = [5.95, 8.05, 10.05, 12.15];
        for (let i = 0; i < this.spruceCaps.length; i++) {
          const cap = this._makeMesh(this.spruceCaps[i], this.snowCrustMat, {
            enhancedOnly: i < 2,
            isEnhanced: enh,
          });
          cap.position.set(leanX * (i + 2.2) * 1.4, capOffsets[i], leanZ * (i + 2.2) * 1.4);
          cap.rotation.y = r1 * Math.PI * 2 + (i + 1) * 0.88 + 0.14;
          group.add(cap);
        }

        this._addContactShadow(group, 5.4, s, enh);
        break;
      }

      case 'broad_fir': {
        hitRadius = 0.60;
        shadowRadius = 3.4;
        baseHeight = 9.0;

        const trunk = this._makeMesh(this.firTrunkGeo, this.trunkMat, { cast: true });
        group.add(trunk);

        const yOffsets = [2.25, 4.1, 5.85, 7.55];
        for (let i = 0; i < this.firTiers.length; i++) {
          if (highCanopy && i === 0) continue;
          const mat = i % 2 === 0 ? this.firMat : this.firMatDark;
          const tier = this._makeMesh(this.firTiers[i], mat, {
            cast: i === 1,
            enhancedOnly: i === 0,
            isEnhanced: enh,
          });
          const ox = Math.sin(r1 * 6.28 + i * 2.1) * (0.22 - i * 0.04);
          const oz = Math.cos(r2 * 6.28 + i * 1.9) * (0.22 - i * 0.04);
          tier.position.set(ox, yOffsets[i], oz);
          tier.rotation.y = r2 * Math.PI * 2 + i * 1.05;
          tier.rotation.x = (Math.sin(i + r1 * 5) * 0.065);
          tier.rotation.z = (Math.cos(i + r2 * 5) * 0.065);
          group.add(tier);
        }

        // Heavy perched snow cap crown
        const topSnow = this._makeMesh(this.firTopSnowGeo, this.snowCrustMat);
        topSnow.position.set((r1 - 0.5) * 0.16, 8.25, (r2 - 0.5) * 0.16);
        topSnow.rotation.y = r1 * Math.PI * 2;
        group.add(topSnow);

        // Two drooping snow pillows on broad lower boughs
        const p1 = this._makeMesh(this.firPillowGeo, this.snowCrustMat, { enhancedOnly: true, isEnhanced: enh });
        p1.position.set(1.05, 5.05, 0.45);
        p1.rotation.set(0.18, r1 * 3.1, -0.22);
        group.add(p1);

        if (!highCanopy) {
          const p2 = this._makeMesh(this.firPillowGeo, this.snowCrustMat, { enhancedOnly: true, isEnhanced: enh });
          p2.position.set(-1.15, 3.25, -0.62);
          p2.scale.setScalar(1.08);
          p2.rotation.set(-0.2, r2 * 3.4, 0.24);
          group.add(p2);
        }

        this._addContactShadow(group, 6.8, s, enh);
        break;
      }

      case 'snow_hemlock': {
        hitRadius = 0.56;
        shadowRadius = 2.95;
        baseHeight = 8.9;

        const trunk = this._makeMesh(this.firTrunkGeo, this.trunkMat, { cast: true });
        trunk.scale.set(0.84, 1.06, 0.84);
        group.add(trunk);

        const leanX = (r1 - 0.5) * 0.08;
        const yOffsets = [2.15, 3.95, 5.75, 7.45];

        for (let i = 0; i < this.hemlockTiers.length; i++) {
          if (highCanopy && i === 0) continue;
          const bough = this._makeMesh(this.hemlockTiers[i], this.hemlockMat, {
            cast: i === 1,
            enhancedOnly: i === 0,
            isEnhanced: enh,
          });
          bough.position.set(leanX * (i + 1), yOffsets[i], 0);
          bough.rotation.y = r1 * Math.PI * 2 + i * 0.92;
          group.add(bough);

          const snow = this._makeMesh(this.hemlockSnowTiers[i], this.snowCrustMat, {
            enhancedOnly: i === 0,
            isEnhanced: enh,
          });
          snow.position.set(leanX * (i + 1), yOffsets[i] + 0.58, 0);
          snow.rotation.y = r1 * Math.PI * 2 + i * 0.92 + 0.1;
          group.add(snow);
        }

        this._addContactShadow(group, 5.9, s, enh);
        break;
      }

      case 'alpine_birch': {
        const isTwin = r1 > 0.44;
        hitRadius = isTwin ? 0.64 : 0.46;
        shadowRadius = isTwin ? 2.8 : 2.3;
        baseHeight = 9.0;

        // Deterministic autumn foliage tone
        const leafIdx = Math.min(2, Math.floor(r2 * 3));
        const leafMat = this.birchLeafMats[leafIdx];
        const accentMat = this.birchLeafMats[(leafIdx + 1) % 3];

        const mainStem = this._makeMesh(this.birchTrunkGeo, this.birchBarkMat, { cast: true });
        group.add(mainStem);

        const b1 = this._makeMesh(this.birchBranchGeo, this.birchBarkMat);
        b1.position.set(0.08, 4.35, -0.02);
        b1.rotation.set(0.28, r1 * 2.2, -0.68);
        group.add(b1);

        const b2 = this._makeMesh(this.birchBranchGeo, this.birchBarkMat, { enhancedOnly: true, isEnhanced: enh });
        b2.position.set(0.24, 5.1, -0.06);
        b2.scale.setScalar(0.78);
        b2.rotation.set(-0.32, r2 * 3.1, 0.58);
        group.add(b2);

        // Layered autumn foliage puffs
        const puffSpecs = [
          { geo: this.birchPuffLargeGeo, mat: leafMat, pos: [0.35, 6.75, -0.08], rot: [0.1, r1 * 4, 0.08] },
          { geo: this.birchPuffMedGeo, mat: accentMat, pos: [1.18, 5.72, 0.25], rot: [0.15, r2 * 5, -0.14] },
          { geo: this.birchPuffMedGeo, mat: leafMat, pos: [-0.42, 6.1, -0.45], rot: [-0.1, r1 * 2, 0.12] },
          { geo: this.birchPuffSmallGeo, mat: accentMat, pos: [0.55, 8.05, -0.15], rot: [0.2, r2 * 3, -0.1], enhOnly: true },
          { geo: this.birchPuffSmallGeo, mat: leafMat, pos: [0.1, 5.3, 0.65], rot: [-0.12, r1 * 6, 0.18], enhOnly: true },
        ];

        for (const p of puffSpecs) {
          const mesh = this._makeMesh(p.geo, p.mat, { enhancedOnly: !!p.enhOnly, isEnhanced: enh });
          mesh.position.set(p.pos[0], p.pos[1], p.pos[2]);
          mesh.rotation.set(p.rot[0], p.rot[1], p.rot[2]);
          group.add(mesh);
        }

        if (isTwin) {
          const twin = this._makeMesh(this.birchTwinGeo, this.birchBarkMat);
          group.add(twin);

          const tp1 = this._makeMesh(this.birchPuffMedGeo, accentMat);
          tp1.position.set(-1.12, 5.45, 0.12);
          tp1.rotation.set(0.08, r2 * 4.5, 0.16);
          group.add(tp1);

          const tp2 = this._makeMesh(this.birchPuffSmallGeo, leafMat, { enhancedOnly: true, isEnhanced: enh });
          tp2.position.set(-1.62, 4.75, 0.42);
          tp2.rotation.set(-0.14, r1 * 5.2, 0.22);
          group.add(tp2);
        }

        this._addContactShadow(group, isTwin ? 5.6 : 4.6, s, enh);
        break;
      }

      case 'dead_snag': {
        hitRadius = 0.44;
        shadowRadius = 1.7;
        baseHeight = 8.25;

        const trunk = this._makeMesh(this.snagTrunkGeo, this.snagBarkMat, { cast: true });
        group.add(trunk);

        const branches = [
          { geo: this.snagBranchLongGeo, pos: [-0.14, 2.75, 0.14], rot: [0.22, 0.4 + r1 * 0.8, 0.78] },
          { geo: this.snagBranchLongGeo, pos: [0.1, 4.35, 0.08], rot: [-0.18, 2.9 + r2 * 0.7, -0.72] },
          { geo: this.snagBranchShortGeo, pos: [0.06, 5.55, 0.04], rot: [0.35, 1.8 + r1 * 1.1, 0.65] },
          { geo: this.snagBranchShortGeo, pos: [-0.1, 6.75, -0.14], rot: [-0.28, 4.6 + r2 * 0.9, -0.58] },
          { geo: this.snagTwigGeo, pos: [-0.85, 3.65, 0.35], rot: [0.15, 0.6, 0.42], enhOnly: true },
        ];

        for (const b of branches) {
          const br = this._makeMesh(b.geo, this.snagBarkMat, {
            enhancedOnly: !!b.enhOnly,
            isEnhanced: enh,
          });
          br.position.set(b.pos[0], b.pos[1], b.pos[2]);
          br.rotation.set(b.rot[0], b.rot[1], b.rot[2]);
          group.add(br);
        }

        // Small snow dusting on the widest fork notch
        const snowNotch = this._makeMesh(this.cairnTuftGeo, this.snowCrustMat, {
          cast: false,
          enhancedOnly: true,
          isEnhanced: enh,
        });
        snowNotch.position.set(-0.34, 2.98, 0.18);
        snowNotch.scale.set(1.25, 0.75, 1.0);
        group.add(snowNotch);

        this._addContactShadow(group, 3.4, s, enh);
        break;
      }

      case 'mountain_juniper': {
        hitRadius = 0.68;
        shadowRadius = 2.2;
        baseHeight = 1.25;

        const m1 = this._makeMesh(this.juniperPuffMainGeo, this.juniperMat);
        m1.position.set(0, 0.12, 0);
        m1.rotation.y = r1 * Math.PI * 2;
        group.add(m1);

        const m2 = this._makeMesh(this.juniperPuffSideGeo, this.firMatDark);
        m2.position.set(0.95, -0.05, 0.48);
        m2.rotation.y = r2 * Math.PI * 2;
        group.add(m2);

        const m3 = this._makeMesh(this.juniperPuffSideGeo, this.juniperMat);
        m3.position.set(-0.88, -0.1, -0.36);
        m3.scale.set(1.06, 0.92, 1.04);
        m3.rotation.y = (r1 + r2) * Math.PI;
        group.add(m3);

        // Anchor skirt block tucked into slope so juniper never floats on steep grades
        const anchor = this._makeMesh(this.stumpBodyGeo, this.firMatDark, { cast: false });
        anchor.position.set(0, -0.45, 0);
        anchor.scale.set(0.9, 0.72, 0.9);
        group.add(anchor);

        const s1 = this._makeMesh(this.juniperSnowGeo, this.snowCrustMat, { cast: false });
        s1.position.set(0.08, 0.86, -0.04);
        s1.rotation.y = r1 * 4.2;
        group.add(s1);

        const s2 = this._makeMesh(this.juniperSnowGeo, this.snowCrustMat, {
          cast: false,
          enhancedOnly: true,
          isEnhanced: enh,
        });
        s2.position.set(0.92, 0.56, 0.45);
        s2.scale.setScalar(0.72);
        s2.rotation.y = r2 * 5.0;
        group.add(s2);

        this._addContactShadow(group, 4.4, s, enh);
        break;
      }

      case 'pine_stump': {
        hitRadius = 0.72;
        shadowRadius = 1.5;
        baseHeight = 1.8;

        const body = this._makeMesh(this.stumpBodyGeo, this.trunkMat);
        body.rotation.y = r1 * Math.PI * 2;
        group.add(body);

        const top = this._makeMesh(this.stumpTopGeo, this.stumpTopMat);
        top.position.y = 1.29;
        top.rotation.set(0.06, r2 * Math.PI * 2, -0.04);
        group.add(top);

        // Optional splintered bark edge for broken alpine look
        const splinter = this._makeMesh(this.stumpSplinterGeo, this.trunkMat, {
          enhancedOnly: true,
          isEnhanced: enh,
        });
        splinter.position.set(-0.56, 0.92, 0.16);
        splinter.rotation.set(0.08, r1 * 2.0, 0.2);
        group.add(splinter);

        // Perched snow pillow covering ~60% of cut face
        const snow = this._makeMesh(this.cairnTuftGeo, this.snowCrustMat, { cast: false });
        snow.position.set(0.24, 1.38, -0.08);
        snow.scale.set(1.75, 1.15, 1.55);
        snow.rotation.y = r2 * 3.1;
        group.add(snow);

        this._addContactShadow(group, 3.0, s, enh);
        break;
      }

      default:
        return this.createTree('tall_spruce', scale, r1, r2, isEnhanced);
    }

    this._freezeChildMatrices(group);
    group.scale.setScalar(s);
    return {
      mesh: group,
      radius: hitRadius * s,
      shadowRadius: shadowRadius * s,
      height: baseHeight * s,
      type: 'tree',
      groundOffset: 0,
    };
  }

  createRock(kind = 'granite_boulder', scale = 1, r1 = 0.5, r2 = 0.5, isEnhanced = true) {
    const group = new THREE.Group();
    const enh = !!isEnhanced;
    const s = Math.max(0.2, scale);
    let hitRadius = 1.42;
    let shadowRadius = 2.24;
    let visualScale = 1.0;
    let baseHeight = 2.6;

    switch (kind) {
      case 'granite_boulder': {
        visualScale = 0.80;
        hitRadius = 1.42;
        shadowRadius = 2.8 * visualScale;
        baseHeight = 2.5;

        const mainMat = r1 > 0.5 ? this.rockMat : this.graniteAltMat;
        const boulder = this._makeMesh(this.graniteHeroGeo, mainMat, { cast: true, receive: true });
        boulder.position.y = 0.16; // bottom extends deep underground to ~ -1.44
        boulder.rotation.set((r1 - 0.5) * 0.16, r2 * Math.PI * 2, (r2 - 0.5) * 0.14);
        group.add(boulder);

        const cap = this._makeMesh(this.graniteCapGeo, this.snowCrustMat);
        cap.position.set((r1 - 0.5) * 0.15, 1.36, (r2 - 0.5) * 0.15);
        cap.rotation.set(0.06, r2 * Math.PI * 2 + 0.18, -0.05);
        group.add(cap);

        const chip = this._makeMesh(this.clusterPebbleGeo, this.slateMat, {
          cast: false,
          enhancedOnly: true,
          isEnhanced: enh,
        });
        chip.position.set(1.85, -0.18, 0.95);
        chip.rotation.set(0.2, r1 * 4, 0.3);
        group.add(chip);

        this._addContactShadow(group, 5.6, s * visualScale, enh);
        break;
      }

      case 'slate_slab': {
        visualScale = 0.72;
        hitRadius = 1.44;
        shadowRadius = 3.4 * visualScale;
        baseHeight = 2.9;

        const slab = this._makeMesh(this.slateSlabGeo, this.slateMat, { cast: true, receive: true });
        slab.position.y = 0.32;
        slab.rotation.set(0.32 + (r1 - 0.5) * 0.12, r2 * Math.PI * 2, -0.18);
        group.add(slab);

        // Deep root keel so tilted slab never floats on steep slopes
        const keel = this._makeMesh(this.clusterRockAGeo, this.slateMat, { cast: false });
        keel.position.set(0, -0.58, 0);
        keel.scale.set(1.5, 0.85, 1.05);
        group.add(keel);

        const snowRidge = this._makeMesh(this.slateSnowRidgeGeo, this.snowCrustMat, { cast: false });
        snowRidge.position.set(0, 1.14, -0.25);
        snowRidge.rotation.set(0.32, r2 * Math.PI * 2, -0.18);
        group.add(snowRidge);

        this._addContactShadow(group, 6.8, s * visualScale, enh);
        break;
      }

      case 'jagged_spire': {
        visualScale = 0.90;
        hitRadius = 1.12;
        shadowRadius = 2.2 * visualScale;
        baseHeight = 5.35;

        const base = this._makeMesh(this.spireBaseGeo, this.slateMat);
        base.position.y = -0.55;
        base.rotation.y = r1 * Math.PI * 2;
        group.add(base);

        const shaft = this._makeMesh(this.spireShaftGeo, this.rockMat, { cast: true, receive: true });
        shaft.position.y = 2.05; // bottom reaches ~ -1.15 inside base
        shaft.rotation.set((r1 - 0.5) * 0.12, r2 * Math.PI * 2, (r2 - 0.5) * 0.16);
        group.add(shaft);

        const notchSnow = this._makeMesh(this.spireNotchSnowGeo, this.snowCrustMat, { cast: false });
        notchSnow.position.set(0.28, 2.75, 0.08);
        notchSnow.rotation.set(0.18, r1 * 4.5, -0.24);
        group.add(notchSnow);

        this._addContactShadow(group, 4.4, s * visualScale, enh);
        break;
      }

      case 'boulder_cluster': {
        visualScale = 0.82;
        hitRadius = 1.50;
        shadowRadius = 3.2 * visualScale;
        baseHeight = 2.25;

        const hero = this._makeMesh(this.graniteHeroGeo, this.rockMat, { cast: true, receive: true });
        hero.position.set(-0.22, 0.35, -0.12);
        hero.scale.setScalar(0.92);
        hero.rotation.y = r1 * Math.PI * 2;
        group.add(hero);

        const heroCap = this._makeMesh(this.graniteCapGeo, this.snowCrustMat);
        heroCap.position.set(-0.22, 1.46, -0.12);
        heroCap.scale.setScalar(0.9);
        heroCap.rotation.y = r1 * Math.PI * 2;
        group.add(heroCap);

        const c1 = this._makeMesh(this.clusterRockAGeo, this.graniteAltMat);
        c1.position.set(1.75, -0.1, 0.72);
        c1.rotation.set(0.22, r2 * Math.PI * 2, -0.28);
        group.add(c1);

        const c2 = this._makeMesh(this.clusterRockBGeo, this.slateMat);
        c2.position.set(-1.55, -0.22, 1.28);
        c2.rotation.set(-0.18, r1 * 4.2, 0.32);
        group.add(c2);

        const c3 = this._makeMesh(this.clusterPebbleGeo, this.rockMat, {
          cast: false,
          enhancedOnly: true,
          isEnhanced: enh,
        });
        c3.position.set(0.92, -0.32, -1.65);
        c3.rotation.set(0.3, r2 * 5.1, 0.14);
        group.add(c3);

        this._addContactShadow(group, 6.4, s * visualScale, enh);
        break;
      }

      case 'glacial_erratic': {
        visualScale = 0.92;
        hitRadius = 1.24;
        shadowRadius = 2.6 * visualScale;
        baseHeight = 3.25;

        const erratic = this._makeMesh(this.erraticGeo, this.erraticMat, { cast: true, receive: true });
        erratic.position.y = 0.55;
        erratic.rotation.set(0.14 + (r1 - 0.5) * 0.18, r2 * Math.PI * 2, -0.16);
        group.add(erratic);

        const iceCrust = this._makeMesh(this.erraticSnowGeo, this.snowCrustMat, { cast: false });
        iceCrust.position.set(0.1, 2.28, -0.05);
        iceCrust.rotation.set(0.18, r2 * Math.PI * 2 + 0.35, -0.2);
        group.add(iceCrust);

        this._addContactShadow(group, 5.2, s * visualScale, enh);
        break;
      }

      case 'snow_drift_rock': {
        visualScale = 0.68;
        hitRadius = 1.50;
        shadowRadius = 3.1 * visualScale;
        baseHeight = 1.9;

        const mound = this._makeMesh(this.driftMoundGeo, this.snowCrustMat);
        mound.position.set(-0.28, -0.18, 0);
        mound.rotation.y = r1 * Math.PI * 2;
        group.add(mound);

        // Anchor skirt block tucked into slope
        const anchor = this._makeMesh(this.driftMoundGeo, this.snowCrustMat, { cast: false });
        anchor.position.set(-0.28, -1.25, 0);
        anchor.scale.set(0.94, 0.72, 0.94);
        group.add(anchor);

        // Bold dark granite face peeking dramatically out one side
        const face = this._makeMesh(this.driftFaceRockGeo, this.slateMat, { cast: true, receive: true });
        face.position.set(0.95, 0.18, 0.32);
        face.rotation.set(0.12, 0.6 + r1 * Math.PI * 0.4, -0.26);
        group.add(face);

        this._addContactShadow(group, 6.2, s * visualScale, enh);
        break;
      }

      default:
        return this.createRock('granite_boulder', scale, r1, r2, isEnhanced);
    }

    const effScale = s * visualScale;
    this._freezeChildMatrices(group);
    group.scale.setScalar(effScale);
    return {
      mesh: group,
      radius: hitRadius * s,
      shadowRadius: shadowRadius * s,
      height: baseHeight * effScale,
      type: 'rock',
      groundOffset: 0,
    };
  }

  createAmbientProp(kind = 'powder_drift', scale = 1, r1 = 0.5, r2 = 0.5) {
    const group = new THREE.Group();
    const s = Math.max(0.2, scale);

    switch (kind) {
      case 'powder_drift': {
        const drift = this._makeMesh(this.powderDriftGeo, this.snowCrustMat, {
          cast: false,
          receive: false,
        });
        drift.position.y = -0.16;
        drift.rotation.y = r1 * Math.PI * 2;
        group.add(drift);
        break;
      }

      case 'ice_shard_cluster': {
        const mat = r2 > 0.4 ? this.iceShardMat : this.iceCrystalMat;

        const main = this._makeMesh(this.iceShardGeo, mat, { cast: false, receive: false });
        main.position.set(0, -0.32, 0);
        main.scale.set(1.05, 1.15, 1.05);
        main.rotation.set(0.14, r1 * Math.PI * 2, -0.16);
        group.add(main);

        const s2 = this._makeMesh(this.iceShardGeo, this.iceShardMat, { cast: false, receive: false });
        s2.position.set(0.42, -0.36, 0.24);
        s2.scale.set(0.76, 0.8, 0.78);
        s2.rotation.set(0.32, r1 * Math.PI * 2 + 1.8, -0.38);
        group.add(s2);

        const s3 = this._makeMesh(this.iceShardGeo, mat, { cast: false, receive: false });
        s3.position.set(-0.36, -0.4, -0.18);
        s3.scale.set(0.66, 0.62, 0.7);
        s3.rotation.set(-0.28, r2 * Math.PI * 2 + 0.9, 0.34);
        group.add(s3);

        const collar = this._makeMesh(this.cairnTuftGeo, this.snowCrustMat, { cast: false, receive: false });
        collar.position.set(0, -0.04, 0);
        collar.scale.set(2.0, 0.55, 1.8);
        group.add(collar);
        break;
      }

      case 'trail_marker_cairn': {
        // 4 tapering stacked flat alpine stones (lowest stone anchored below y = 0)
        const tiers = [
          { y: -0.05, sx: 1.15, sy: 0.98, sz: 1.05, mat: this.slateMat },
          { y: 0.42, sx: 0.88, sy: 0.9, sz: 0.86, mat: this.graniteAltMat },
          { y: 0.82, sx: 0.64, sy: 0.85, sz: 0.64, mat: this.rockMat },
          { y: 1.16, sx: 0.44, sy: 0.8, sz: 0.46, mat: this.slateMat },
        ];
        for (let i = 0; i < tiers.length; i++) {
          const t = tiers[i];
          const stone = this._makeMesh(this.cairnStoneGeo, t.mat, { cast: false, receive: false });
          stone.position.set(
            Math.sin(r1 * 6.28 + i * 2.1) * 0.05,
            t.y,
            Math.cos(r2 * 6.28 + i * 1.7) * 0.05
          );
          stone.scale.set(t.sx, t.sy, t.sz);
          stone.rotation.set(
            (hash01(r1 * 10 + i) - 0.5) * 0.08,
            (r1 + r2) * Math.PI + i * 1.1,
            (hash01(r2 * 10 + i) - 0.5) * 0.08
          );
          group.add(stone);
        }

        // Tiny snow tuft perched on top
        const tuft = this._makeMesh(this.cairnTuftGeo, this.snowCrustMat, { cast: false, receive: false });
        tuft.position.set(0.02, 1.38, -0.02);
        tuft.scale.set(0.76, 0.72, 0.72);
        group.add(tuft);
        break;
      }

      default:
        return this.createAmbientProp('powder_drift', scale, r1, r2);
    }

    this._freezeChildMatrices(group);
    group.scale.setScalar(s);
    return group;
  }

  dispose() {
    for (const geo of this._sharedGeos) {
      geo.dispose();
    }
    this._sharedGeos.clear();

    for (const mat of this._internalMats) {
      mat.dispose();
    }
    this._internalMats.clear();

    for (const tex of this._internalTex) {
      tex.dispose();
    }
    this._internalTex.clear();
  }
}
