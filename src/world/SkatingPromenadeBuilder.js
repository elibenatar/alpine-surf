import * as THREE from 'three';

// ---------------------------------------------------------------------------
// SkatingPromenadeBuilder: GPU-Instanced Urban Frozen Canal & Skating Promenade
//   - Sunken winding frozen ice canal with twin separated side skating lanes
//   - Animated winter skaters (solo skaters & hand-in-hand couples) gliding along side rinks
//   - Arched stone pedestrian footbridges spanning overhead with warm bridge lanterns
//   - Overhead bistro string lights, waterfront warming huts & skate rental pavilions
//   - Snow-roofed brick/brownstone waterfront townhomes with glowing windows
//   - Grindable rink-edge steel rails, ice-bank kickers & flagged canal slalom gates
//   - All static props batched into 140m Z-band GPU InstancedMeshes for 150+ FPS!
// ---------------------------------------------------------------------------

let _skateAssets = null;

function makeCanalSignTexture(line1, line2, {
  width = 768,
  height = 280,
  bg = '#0c1a34',
  border = '#5ce6ff',
  glow = '#38d9ff',
  textColor = '#f2fcff',
  subColor = '#ffd88a',
  fontMain = '900 76px "Outfit", system-ui, sans-serif',
  fontSub = '800 34px "Outfit", system-ui, sans-serif',
} = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  const g = ctx.createLinearGradient(0, 0, width, height);
  g.addColorStop(0, bg);
  g.addColorStop(0.5, '#13284b');
  g.addColorStop(1, bg);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, width, height);

  const pad = 18;
  ctx.save();
  ctx.strokeStyle = glow;
  ctx.lineWidth = 12;
  ctx.shadowColor = glow;
  ctx.shadowBlur = 24;
  ctx.strokeRect(pad, pad, width - pad * 2, height - pad * 2);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.shadowBlur = 6;
  ctx.strokeRect(pad, pad, width - pad * 2, height - pad * 2);
  ctx.restore();

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = fontMain;
  ctx.shadowColor = glow;
  ctx.shadowBlur = 26;
  ctx.fillStyle = border;
  ctx.fillText(line1, width * 0.5, height * 0.38);
  ctx.shadowBlur = 10;
  ctx.fillStyle = textColor;
  ctx.fillText(line1, width * 0.5, height * 0.38);

  if (line2) {
    ctx.font = fontSub;
    ctx.shadowColor = '#ffbe42';
    ctx.shadowBlur = 14;
    ctx.fillStyle = subColor;
    ctx.fillText(line2, width * 0.5, height * 0.74);
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function getSkateAssets() {
  if (_skateAssets) return _skateAssets;

  const iceCanalMat = new THREE.MeshStandardMaterial({
    color: 0xbef2ff,
    emissive: 0x226e94,
    emissiveIntensity: 0.28,
    roughness: 0.09,
    metalness: 0.28,
  });
  const sideRinkIceMat = new THREE.MeshStandardMaterial({
    color: 0xd4f7ff,
    emissive: 0x2b82ad,
    emissiveIntensity: 0.32,
    roughness: 0.08,
    metalness: 0.3,
  });
  const stoneQuayMat = new THREE.MeshStandardMaterial({ color: 0x7f8ca0, roughness: 0.85, metalness: 0.06 });
  const graniteMat = new THREE.MeshStandardMaterial({ color: 0xc9d5e6, roughness: 0.62, metalness: 0.08 });
  const snowMat = new THREE.MeshStandardMaterial({ color: 0xedf5fc, roughness: 0.68, metalness: 0.04 });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x1d2636, roughness: 0.4, metalness: 0.74 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x7c4e31, roughness: 0.82, metalness: 0.04 });
  const cabinWoodMat = new THREE.MeshStandardMaterial({ color: 0x6b3e26, roughness: 0.84, metalness: 0.04 });
  const pineMat = new THREE.MeshStandardMaterial({ color: 0x1b5244, roughness: 0.82, metalness: 0.02 });
  const skateBladeMat = new THREE.MeshStandardMaterial({ color: 0xeaf6ff, roughness: 0.16, metalness: 0.88 });

  const lampGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffe6b3,
    emissive: 0xffb347,
    emissiveIntensity: 1.65,
    roughness: 0.22,
    metalness: 0.05,
  });
  const fairyCyanMat = new THREE.MeshStandardMaterial({
    color: 0xc8f6ff,
    emissive: 0x38e8ff,
    emissiveIntensity: 1.9,
    roughness: 0.2,
    metalness: 0.05,
  });
  const fairyGoldMat = new THREE.MeshStandardMaterial({
    color: 0xfff0be,
    emissive: 0xffc654,
    emissiveIntensity: 1.85,
    roughness: 0.2,
    metalness: 0.05,
  });
  const windowWarmMat = new THREE.MeshStandardMaterial({
    color: 0xffe09c,
    emissive: 0xffa838,
    emissiveIntensity: 1.2,
    roughness: 0.28,
    metalness: 0.08,
  });
  const windowIceMat = new THREE.MeshStandardMaterial({
    color: 0xc4f2ff,
    emissive: 0x45c8ff,
    emissiveIntensity: 0.9,
    roughness: 0.26,
    metalness: 0.1,
  });
  const windowDarkMat = new THREE.MeshStandardMaterial({
    color: 0x1e304c,
    roughness: 0.2,
    metalness: 0.36,
  });

  const buildingMats = [
    new THREE.MeshStandardMaterial({ color: 0x8e4b3c, roughness: 0.88, metalness: 0.04 }), // warm waterfront brick
    new THREE.MeshStandardMaterial({ color: 0x67534a, roughness: 0.86, metalness: 0.04 }), // brownstone
    new THREE.MeshStandardMaterial({ color: 0xbfbaa8, roughness: 0.82, metalness: 0.04 }), // pale limestone
    new THREE.MeshStandardMaterial({ color: 0x4f6078, roughness: 0.84, metalness: 0.06 }), // harbor slate
  ];

  const boxGeo = new THREE.BoxGeometry(1, 1, 1);
  const cylGeo = new THREE.CylinderGeometry(0.5, 0.5, 1, 8);
  const sphereGeo = new THREE.IcosahedronGeometry(0.5, 1);
  const coneGeo = new THREE.ConeGeometry(0.5, 1, 6);
  const lampGlobeGeo = new THREE.OctahedronGeometry(0.36, 1);
  const roofPrismGeo = new THREE.CylinderGeometry(0.02, 0.74, 1, 4);
  roofPrismGeo.rotateY(Math.PI / 4);

  const skatewayTex = makeCanalSignTexture('⛸️ ICE SKATEWAY', 'CANAL PROMENADE');
  const warmHutTex = makeCanalSignTexture('☕ WARM-UP HUT', 'SKATES & HOT COCOA', {
    border: '#ffbe42',
    glow: '#ff962e',
    textColor: '#fff7e6',
    subColor: '#b8f2ff',
  });

  const makeSignMat = (tex) =>
    new THREE.MeshStandardMaterial({
      map: tex,
      emissive: 0xffffff,
      emissiveMap: tex,
      emissiveIntensity: 1.25,
      roughness: 0.28,
      metalness: 0.08,
    });

  _skateAssets = {
    iceCanalMat,
    sideRinkIceMat,
    stoneQuayMat,
    graniteMat,
    snowMat,
    ironMat,
    woodMat,
    cabinWoodMat,
    pineMat,
    skateBladeMat,
    lampGlowMat,
    fairyCyanMat,
    fairyGoldMat,
    windowWarmMat,
    windowIceMat,
    windowDarkMat,
    buildingMats,
    boxGeo,
    cylGeo,
    sphereGeo,
    coneGeo,
    lampGlobeGeo,
    roofPrismGeo,
    skatewaySignMat: makeSignMat(skatewayTex),
    warmHutSignMat: makeSignMat(warmHutTex),
  };
  return _skateAssets;
}

function makeBandCollector(bandLen = 140) {
  const bands = new Map();
  const dummy = new THREE.Object3D();

  const getBand = (zPos) => {
    const idx = Math.floor(-zPos / bandLen);
    let b = bands.get(idx);
    if (!b) {
      b = { zMin: Infinity, zMax: -Infinity, map: new Map() };
      bands.set(idx, b);
    }
    if (zPos < b.zMin) b.zMin = zPos;
    if (zPos > b.zMax) b.zMax = zPos;
    return b;
  };

  const pushMatrix = (zPos, geo, mat, matrix, { cast = false, recv = true } = {}) => {
    const b = getBand(zPos);
    const key = `${geo.uuid}|${mat.uuid}|${cast ? 1 : 0}|${recv ? 1 : 0}`;
    let e = b.map.get(key);
    if (!e) {
      e = { geo, mat, cast, recv, matrices: [] };
      b.map.set(key, e);
    }
    e.matrices.push(matrix.clone());
  };

  const addBox = (x, y, z, sx, sy, sz, rotY, mat, opts = {}, rotX = 0, rotZ = 0) => {
    dummy.position.set(x, y, z);
    dummy.rotation.order = 'YXZ';
    dummy.rotation.set(rotX, rotY, rotZ);
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    pushMatrix(z, getSkateAssets().boxGeo, mat, dummy.matrix, opts);
  };

  const addGeo = (geo, x, y, z, sx, sy, sz, rotY, mat, opts = {}, rotX = 0, rotZ = 0) => {
    dummy.position.set(x, y, z);
    dummy.rotation.order = 'YXZ';
    dummy.rotation.set(rotX, rotY, rotZ);
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    pushMatrix(z, geo, mat, dummy.matrix, opts);
  };

  const flush = (course) => {
    for (const band of bands.values()) {
      const group = new THREE.Group();
      for (const e of band.map.values()) {
        const count = e.matrices.length;
        if (count === 0) continue;
        const im = new THREE.InstancedMesh(e.geo, e.mat, count);
        for (let i = 0; i < count; i++) {
          im.setMatrixAt(i, e.matrices[i]);
        }
        im.instanceMatrix.needsUpdate = true;
        im.castShadow = e.cast;
        im.receiveShadow = e.recv;
        im.frustumCulled = false;
        im.userData.isSharedPropGeo = true;
        group.add(im);
      }
      course.scene.add(group);
      course.decorations.push({
        z: band.zMin - 24,
        zMin: band.zMin - 24,
        zMax: band.zMax + 24,
        mesh: group,
        isZBandBatch: true,
      });
    }
  };

  return { addBox, addGeo, flush };
}

/**
 * Builds either a solo winter ice skater or a hand-in-hand skating couple!
 */
function buildSkaterActor(A, { isCouple = true, coatA, coatB, scarfA, scarfB }) {
  const root = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xf4cfb8, roughness: 0.72 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x202a40, roughness: 0.76 });

  const makePerson = (offsetX, coatColor, scarfColor, heightScale, innerDir) => {
    const g = new THREE.Group();
    g.position.set(offsetX, 0, 0);
    g.scale.setScalar(heightScale);

    const coatMat = new THREE.MeshStandardMaterial({ color: coatColor, roughness: 0.65 });
    const scarfMat = new THREE.MeshStandardMaterial({ color: scarfColor, roughness: 0.72 });

    const legs = [];
    for (const ls of [-1, 1]) {
      const legPivot = new THREE.Group();
      legPivot.position.set(ls * 0.15, 0.76, 0);
      const leg = new THREE.Mesh(A.boxGeo, pantsMat);
      leg.scale.set(0.19, 0.68, 0.2);
      leg.position.set(0, -0.34, 0);
      legPivot.add(leg);

      const boot = new THREE.Mesh(A.boxGeo, A.ironMat);
      boot.scale.set(0.2, 0.16, 0.34);
      boot.position.set(0, -0.66, 0.05);
      legPivot.add(boot);

      const blade = new THREE.Mesh(A.boxGeo, A.skateBladeMat);
      blade.scale.set(0.05, 0.06, 0.42);
      blade.position.set(0, -0.75, 0.06);
      legPivot.add(blade);

      g.add(legPivot);
      legs.push(legPivot);
    }

    const torso = new THREE.Mesh(A.boxGeo, coatMat);
    torso.scale.set(0.56, 0.76, 0.36);
    torso.position.set(0, 1.16, 0);
    torso.castShadow = true;
    g.add(torso);

    const scarf = new THREE.Mesh(A.cylGeo, scarfMat);
    scarf.scale.set(0.46, 0.16, 0.44);
    scarf.position.set(0, 1.56, 0);
    g.add(scarf);

    const head = new THREE.Mesh(A.sphereGeo, skinMat);
    head.scale.set(0.42, 0.42, 0.42);
    head.position.set(0, 1.78, 0);
    g.add(head);

    const beanie = new THREE.Mesh(A.sphereGeo, scarfMat);
    beanie.scale.set(0.45, 0.30, 0.45);
    beanie.position.set(0, 1.92, -0.02);
    g.add(beanie);

    const pom = new THREE.Mesh(A.sphereGeo, A.snowMat);
    pom.scale.set(0.16, 0.16, 0.16);
    pom.position.set(0, 2.08, -0.03);
    g.add(pom);

    if (innerDir !== 0) {
      const innerArm = new THREE.Mesh(A.boxGeo, coatMat);
      innerArm.scale.set(0.16, 0.56, 0.16);
      innerArm.position.set(innerDir * 0.34, 1.18, 0.04);
      innerArm.rotation.z = innerDir * 0.55;
      g.add(innerArm);

      const outerArm = new THREE.Mesh(A.boxGeo, coatMat);
      outerArm.scale.set(0.16, 0.54, 0.16);
      outerArm.position.set(-innerDir * 0.35, 1.18, 0);
      outerArm.rotation.z = -innerDir * 0.22;
      g.add(outerArm);
    } else {
      for (const s of [-1, 1]) {
        const arm = new THREE.Mesh(A.boxGeo, coatMat);
        arm.scale.set(0.16, 0.54, 0.16);
        arm.position.set(s * 0.36, 1.16, 0);
        arm.rotation.z = s * 0.26;
        g.add(arm);
      }
    }

    return { group: g, legs };
  };

  if (isCouple) {
    const pL = makePerson(-0.56, coatA, scarfA, 1.02, 1);
    const pR = makePerson(0.56, coatB, scarfB, 0.96, -1);
    root.add(pL.group, pR.group);
    root.traverse((c) => {
      if (c.isMesh) c.userData.isSharedPropGeo = true;
    });
    return { group: root, legsList: [pL.legs, pR.legs] };
  }
  const p = makePerson(0, coatA, scarfA, 1.0, 0);
  root.add(p.group);
  root.traverse((c) => {
    if (c.isMesh) c.userData.isSharedPropGeo = true;
  });
  return { group: root, legsList: [p.legs] };
}

/**
 * Builds the regular-mode Downhill Chunk `idx: 10` — ⛸️ SKATING PROMENADE!
 */
export function buildSkatingPromenadeChunk(course, ch, ctx) {
  const { zStart, zEnd, diff } = ch;
  const { rand, playLen, zPlayEnd, safeStart, trailCorridors } = ctx;
  const A = getSkateAssets();
  const T = course.terrain;
  const bc = makeBandCollector(140);
  const animatedSkaters = [];

  // Gentle sweeping urban canal centerline inside the sunken valley
  const swing = course._makeSwing(rand, 101, 5.2, 0.0085);
  const canalX = (z) => {
    const d = Math.max(0, zStart - z);
    const fade = Math.min(1, d / 70) * Math.min(1, Math.max(0, (playLen - d) / 70));
    return T.getValleyCenterX(z) + swing(d) * fade;
  };
  const canalRot = (z) => {
    const dx = canalX(z - 10) - canalX(z + 10);
    return Math.atan2(-dx, 20);
  };

  // Register clean unobstructed center racing corridor so scatter/items align perfectly
  const mainTrail = [];
  for (let d = 0; d <= playLen; d += 26) {
    const z = zStart - d;
    mainTrail.push({ x: canalX(z), z, halfWidth: 11.2 });
  }
  trailCorridors.push(mainTrail);

  // =========================================================================
  // 1. CONTINUOUS CENTER FROZEN CANAL ICE RIBBON + SEPARATED SIDE SKATE LANES
  // =========================================================================
  const buildIceRibbon = (d0, d1, halfW, offsetFn, mat) => {
    const segs = Math.max(16, Math.round((d1 - d0) / 14));
    const positions = [];
    const indices = [];
    for (let i = 0; i <= segs; i++) {
      const d = d0 + (i / segs) * (d1 - d0);
      const z = zStart - d;
      const ix = canalX(z) + offsetFn(d);
      const yL = T.getHeight(ix - halfW, z) + 0.14;
      const yR = T.getHeight(ix + halfW, z) + 0.14;
      positions.push(ix - halfW, yL, z, ix + halfW, yR, z);
      if (i > 0) {
        const a = (i - 1) * 2;
        indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = true;
    course.scene.add(mesh);
    course.decorations.push({ z: zStart - d1, mesh });
  };

  // Main wide playable frozen canal right down the center (13.6m wide!)
  buildIceRibbon(8, playLen - 8, 6.8, () => 0, A.iceCanalMat);

  // =========================================================================
  // 2. WATERFRONT QUAY WALLS, LAMPS, FAIRY LIGHTS, TOWNHOMES & WARMING HUTS
  // =========================================================================
  const addLamp = (x, z, rotY) => {
    const y = T.getHeight(x, z);
    bc.addGeo(A.cylGeo, x, y + 0.35, z, 0.44, 0.7, 0.44, rotY, A.ironMat);
    bc.addGeo(A.cylGeo, x, y + 2.8, z, 0.16, 4.8, 0.16, rotY, A.ironMat);
    bc.addGeo(A.lampGlobeGeo, x, y + 5.25, z, 1.15, 1.35, 1.15, rotY, A.lampGlowMat);
    bc.addGeo(A.cylGeo, x, y + 5.75, z, 0.7, 0.14, 0.7, rotY, A.ironMat);
  };

  const addBench = (x, z, rotY) => {
    const y = T.getHeight(x, z);
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const toW = (lx, ly, lz) => [x + lx * cosY + lz * sinY, y + ly, z - lx * sinY + lz * cosY];
    bc.addBox(...toW(0, 0.56, 0), 2.8, 0.14, 0.72, rotY, A.woodMat, { cast: true });
    bc.addBox(...toW(0, 0.96, -0.3), 2.8, 0.46, 0.12, rotY, A.woodMat, { cast: true }, -0.18);
    for (const s of [-1.1, 1.1]) {
      bc.addBox(...toW(s, 0.28, 0), 0.12, 0.56, 0.64, rotY, A.ironMat);
    }
  };

  const addPineTree = (x, z, scale, seed) => {
    const y = T.getHeight(x, z);
    bc.addGeo(A.cylGeo, x, y + 1.4 * scale, z, 0.44 * scale, 2.9 * scale, 0.44 * scale, 0, A.woodMat, { cast: true });
    const tiers = [
      { oy: 2.5, r: 2.7, h: 2.3 },
      { oy: 4.0, r: 2.1, h: 2.1 },
      { oy: 5.4, r: 1.5, h: 1.8 },
    ];
    for (const t of tiers) {
      bc.addGeo(A.coneGeo, x, y + t.oy * scale, z, t.r * scale, t.h * scale, t.r * scale, seed, A.pineMat, { cast: true });
      bc.addGeo(A.coneGeo, x, y + (t.oy + t.h * 0.32) * scale, z, t.r * 0.7 * scale, t.h * 0.42 * scale, t.r * 0.7 * scale, seed, A.snowMat);
    }
    course.obstacles.push({ x, y, z, radius: 0.85 * scale, height: 4.5 * scale, type: 'tree', mesh: null });
  };

  const addTownhome = (x, z, rotY, seed) => {
    const y = T.getHeight(x, z);
    const w = 8.4 + rand(seed) * 3.8;
    const d = 8.6 + rand(seed + 1) * 3.2;
    const floors = 2 + Math.floor(rand(seed + 2) * 3);
    const h = floors * 3.4 + 2.4;
    const mat = A.buildingMats[Math.floor(rand(seed + 3) * A.buildingMats.length)];
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const toW = (lx, ly, lz) => [x + lx * cosY + lz * sinY, y + ly, z - lx * sinY + lz * cosY];

    bc.addBox(...toW(0, -1.8, 0), w + 0.5, 4.0, d + 0.5, rotY, A.stoneQuayMat);
    bc.addBox(...toW(0, h * 0.5, 0), w, h, d, rotY, mat, { cast: true, recv: true });
    bc.addBox(...toW(0, h + 0.22, 0), w + 0.7, 0.48, d + 0.7, rotY, A.snowMat);
    bc.addGeo(A.roofPrismGeo, ...toW(0, h + 2.0, 0), w * 1.06, 3.2, d * 1.06, rotY, A.snowMat);

    const cols = Math.max(2, Math.floor(w / 2.8));
    const sideCols = Math.max(2, Math.floor(d / 3.0));
    for (let fl = 0; fl < floors; fl++) {
      const wy = 2.4 + fl * 3.3;
      for (let c = 0; c < cols; c++) {
        const wx = -w * 0.32 + (cols > 1 ? (c / (cols - 1)) * w * 0.64 : 0);
        const roll = rand(seed + 10 + fl * 7 + c);
        const wMat = roll < 0.6 ? A.windowWarmMat : roll < 0.8 ? A.windowIceMat : A.windowDarkMat;
        bc.addBox(...toW(wx, wy, d * 0.5 + 0.08), 1.25, 1.65, 0.14, rotY, wMat);
        bc.addBox(...toW(wx, wy - 0.92, d * 0.5 + 0.14), 1.48, 0.16, 0.24, rotY, A.snowMat);
      }
      for (const sideX of [-1, 1]) {
        for (let c = 0; c < sideCols; c++) {
          const wz = -d * 0.3 + (sideCols > 1 ? (c / (sideCols - 1)) * d * 0.6 : 0);
          const roll = rand(seed + 85 + fl * 11 + c * 3 + sideX);
          const wMat = roll < 0.58 ? A.windowWarmMat : roll < 0.78 ? A.windowIceMat : A.windowDarkMat;
          bc.addBox(...toW(sideX * (w * 0.5 + 0.08), wy, wz), 0.14, 1.65, 1.25, rotY, wMat);
          bc.addBox(...toW(sideX * (w * 0.5 + 0.14), wy - 0.92, wz), 0.24, 0.16, 1.48, rotY, A.snowMat);
        }
      }
    }
  };

  const addWarmingHut = (x, z, rotY) => {
    const y = T.getHeight(x, z);
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const toW = (lx, ly, lz) => [x + lx * cosY + lz * sinY, y + ly, z - lx * sinY + lz * cosY];

    bc.addBox(...toW(0, 1.9, 0), 5.6, 3.8, 4.4, rotY, A.cabinWoodMat, { cast: true, recv: true });
    bc.addBox(...toW(0, 3.9, 0), 6.2, 0.34, 5.0, rotY, A.snowMat);
    bc.addGeo(A.roofPrismGeo, ...toW(0, 5.1, 0), 6.2, 2.3, 5.0, rotY, A.snowMat);
    bc.addBox(...toW(-1.3, 1.9, 2.25), 1.5, 1.4, 0.12, rotY, A.windowWarmMat);
    bc.addBox(...toW(1.3, 1.9, 2.25), 1.5, 1.4, 0.12, rotY, A.windowWarmMat);

    const sign = new THREE.Mesh(new THREE.BoxGeometry(4.6, 1.65, 0.2), A.warmHutSignMat);
    const [sx, sy, sz] = toW(0, 4.35, 2.45);
    sign.position.set(sx, sy, sz);
    sign.rotation.y = rotY;
    course.scene.add(sign);
    course.decorations.push({ z, mesh: sign });
  };

  const addCanalFootbridge = (z) => {
    const cx = canalX(z);
    const rot = canalRot(z);
    const cosY = Math.cos(rot);
    const sinY = Math.sin(rot);
    const toW = (lx, ly, lz) => [cx + lx * cosY + lz * sinY, T.getHeight(cx, z) + ly, z - lx * sinY + lz * cosY];
    const halfSpan = 19.5;
    const deckY = 8.8;

    // Massive stone abutments safely outside both playable canal & side skate lanes!
    for (const s of [-1, 1]) {
      bc.addBox(...toW(s * halfSpan, 4.2, 0), 3.4, 9.4, 5.4, rot, A.stoneQuayMat, { cast: true, recv: true });
      bc.addBox(...toW(s * halfSpan, 9.0, 0), 3.8, 0.4, 5.8, rot, A.snowMat);
      // Warm bridge lamps on both piers
      for (const lz of [-2.2, 2.2]) {
        const [lx, ly, lzz] = toW(s * (halfSpan - 1.2), 10.6, lz);
        bc.addGeo(A.cylGeo, lx, ly - 0.7, lzz, 0.18, 1.5, 0.18, rot, A.ironMat);
        bc.addGeo(A.lampGlobeGeo, lx, ly + 0.15, lzz, 0.95, 1.15, 0.95, rot, A.lampGlowMat);
      }
    }

    // Arched bridge deck + twin stone parapets high overhead (clear 8.2m+ headroom!)
    bc.addBox(...toW(0, deckY, 0), halfSpan * 2, 0.85, 4.6, rot, A.graniteMat, { cast: true, recv: true });
    bc.addBox(...toW(0, deckY + 0.48, 0), halfSpan * 2, 0.2, 4.7, rot, A.snowMat);
    for (const lz of [-2.15, 2.15]) {
      bc.addBox(...toW(0, deckY + 1.05, lz), halfSpan * 2, 1.1, 0.34, rot, A.stoneQuayMat);
      bc.addBox(...toW(0, deckY + 1.65, lz), halfSpan * 2, 0.16, 0.44, rot, A.snowMat);
    }

    // Glowing "⛸️ ICE SKATEWAY" banner centered on the bridge fascia!
    const banner = new THREE.Mesh(new THREE.BoxGeometry(10.8, 3.6, 0.35), A.skatewaySignMat);
    const [bx, by, bz] = toW(0, deckY + 1.9, 2.45);
    banner.position.set(bx, by, bz);
    banner.rotation.y = rot;
    course.scene.add(banner);
    course.decorations.push({ z, mesh: banner });
  };

  // =========================================================================
  // 3. SEPARATED SIDE SKATING LANES + ANIMATED SKATERS (SOLO & COUPLES!)
  // =========================================================================
  const skateZones = [];
  let skateSide = rand(33) > 0.5 ? 1 : -1;
  for (let d = 95; d <= playLen - 175; d += 210) {
    const zLen = Math.min(148, playLen - 55 - d);
    if (zLen < 80) break;
    skateZones.push({ dStart: d, dEnd: d + zLen, side: skateSide });
    skateSide *= -1;
  }

  const outfitPalettes = [
    { coatA: 0x38bdf8, coatB: 0xf472b6, scarfA: 0xfff0d4, scarfB: 0x7ee8ff },
    { coatA: 0xe11d48, coatB: 0x1e3a5f, scarfA: 0xffd166, scarfB: 0xffffff },
    { coatA: 0x10b981, coatB: 0xa78bfa, scarfA: 0xffe4a8, scarfB: 0xffc2e0 },
    { coatA: 0xf59e0b, coatB: 0x475569, scarfA: 0xffffff, scarfB: 0x38e8ff },
  ];

  for (let zi = 0; zi < skateZones.length; zi++) {
    const sz = skateZones[zi];
    const side = sz.side;
    const laneHalfW = 3.6;
    const laneOff = (d) => side * (13.4 + Math.sin((d - sz.dStart) * 0.045) * 0.9);
    const laneCenterX = (d) => canalX(zStart - d) + laneOff(d);

    buildIceRibbon(sz.dStart, sz.dEnd, laneHalfW, laneOff, A.sideRinkIceMat);

    // Timber rink-side separation boards + fairy-light posts along the side skating lane
    for (let d = sz.dStart + 4; d <= sz.dEnd - 4; d += 10) {
      const z = zStart - d;
      const lx = laneCenterX(d);
      const rot = canalRot(z);
      for (const rs of [-1, 1]) {
        const bx = lx + rs * (laneHalfW + 0.25);
        const by = T.getHeight(bx, z);
        bc.addBox(bx, by + 0.36, z, 0.32, 0.56, 10.2, rot, A.woodMat, { recv: true });
        bc.addBox(bx, by + 0.66, z, 0.4, 0.1, 10.2, rot, A.snowMat);
      }
      if ((d - sz.dStart) % 30 < 10) {
        const ox = lx + side * (laneHalfW + 1.0);
        addLamp(ox, z, rot);
        const ix = lx - side * (laneHalfW + 0.45);
        bc.addGeo(A.cylGeo, ix, T.getHeight(ix, z) + 2.4, z, 0.14, 4.8, 0.14, rot, A.ironMat);
        const yStr = T.getHeight(lx, z) + 4.7;
        for (let b = 0; b < 7; b++) {
          const bt = b / 6;
          const bpx = lx + (bt - 0.5) * (laneHalfW * 2 + 1.2);
          const sag = Math.sin(bt * Math.PI) * 0.6;
          bc.addGeo(A.sphereGeo, bpx, yStr - sag, z, 0.22, 0.22, 0.22, 0, b % 2 === 0 ? A.fairyCyanMat : A.fairyGoldMat);
        }
      }
      if ((d - sz.dStart) % 60 === 24) {
        addBench(lx + side * (laneHalfW + 2.0), z, rot - side * Math.PI * 0.5);
      }
    }

    // Warming hut tucked neatly beside the midpoint of each skating zone
    const dHut = (sz.dStart + sz.dEnd) * 0.5;
    const zHut = zStart - dHut;
    const xHut = laneCenterX(dHut) + side * (laneHalfW + 5.6);
    addWarmingHut(xHut, zHut, canalRot(zHut) - side * Math.PI * 0.5);

    // Spawn 3 animated skaters (2 couples + 1 solo figure skater) gliding smoothly along this side lane!
    const count = 3;
    for (let k = 0; k < count; k++) {
      const pal = outfitPalettes[(zi * 3 + k) % outfitPalettes.length];
      const isCouple = k !== 1;
      const dBase = sz.dStart + 24 + ((sz.dEnd - sz.dStart - 48) * k) / Math.max(1, count - 1);
      const actor = buildSkaterActor(A, { isCouple, ...pal });
      course.scene.add(actor.group);
      course.decorations.push({ z: zStart - sz.dEnd - 24, mesh: actor.group });
      animatedSkaters.push({
        ...actor,
        dBase,
        range: 18,
        speed: 0.34 + k * 0.05,
        phase: zi * 1.9 + k * 2.1,
        evalPos: (dVal, latOffset) => {
          const zVal = zStart - dVal;
          const xVal = laneCenterX(dVal) + latOffset;
          const yVal = T.getHeight(xVal, zVal) + 0.18;
          return { x: xVal, y: yVal, z: zVal };
        },
      });
    }
  }

  // =========================================================================
  // 4. CONTINUOUS CANAL CURBS, WATERFRONT BUILDINGS, BRIDGES & FAIRY LIGHTS
  // =========================================================================
  for (let d = 24; d <= playLen - 34; d += 34) {
    const z = zStart - d;
    const cx = canalX(z);
    const rot = canalRot(z);
    const cosY = Math.cos(rot);
    const sinY = Math.sin(rot);

    // Overhead fairy string lights crisscrossing the frozen canal every ~68m
    if (d % 68 < 34) {
      const halfSpan = 18.2;
      const yBase = T.getHeight(cx, z) + 8.6;
      for (const s of [-1, 1]) {
        const px = cx + s * halfSpan * cosY;
        const pz = z - s * halfSpan * sinY;
        bc.addGeo(A.cylGeo, px, T.getHeight(px, pz) + 4.5, pz, 0.2, 9.2, 0.2, rot, A.ironMat);
      }
      for (let i = 0; i < 15; i++) {
        const t = i / 14;
        const lx = (t - 0.5) * halfSpan * 2;
        const sag = Math.sin(t * Math.PI) * 1.8;
        bc.addGeo(
          A.sphereGeo,
          cx + lx * cosY,
          yBase - sag,
          z - lx * sinY,
          0.32,
          0.32,
          0.32,
          0,
          i % 2 === 0 ? A.fairyGoldMat : A.fairyCyanMat
        );
      }
    }

    for (const s of [-1, 1]) {
      const inSideRink = skateZones.some((sz) => sz.side === s && d >= sz.dStart - 12 && d <= sz.dEnd + 12);

      // Low waterfront canal stone curb where no side rink opens up
      if (!inSideRink) {
        const kx = cx + s * 10.2 * cosY;
        const kz = z - s * 10.2 * sinY;
        const ky = T.getHeight(kx, kz);
        bc.addBox(kx, ky + 0.3, kz, 0.55, 0.65, 34.2, rot, A.stoneQuayMat, { recv: true });
        bc.addBox(kx, ky + 0.66, kz, 0.65, 0.14, 34.2, rot, A.snowMat);
        addLamp(cx + s * 12.2 * cosY, z - s * 12.2 * sinY, rot);
      }

      // Elevated waterfront brick/brownstone townhomes lining both sides of the canal
      const bOff = inSideRink ? 28.5 : 24.5;
      if (d % 68 < 34) {
        const bx = cx + s * bOff * cosY;
        const bz = z - s * bOff * sinY;
        addTownhome(bx, bz, rot - s * (Math.PI * 0.5), d * 3.7 + s * 13);
      }

      // Snowy waterfront pines framing the urban skyline
      const tOff = inSideRink ? 24.5 : 17.5;
      const tx = cx + s * (tOff + rand(d + s * 7) * 5.0) * cosY;
      const tz = z - s * (tOff + rand(d + s * 7) * 5.0) * sinY - 12;
      addPineTree(tx, tz, 0.9 + rand(d * 2.1 + s) * 0.55, d + s);

      // Outer hillside pine belt behind the townhomes
      const ox = cx + s * (35 + rand(d * 4.1 + s) * 16);
      addPineTree(ox, z - 8, 1.15 + rand(d * 5.3 + s) * 0.75, d * 5 + s);
    }
  }

  // Arched stone pedestrian footbridges spanning overhead every ~220m!
  const bridgeDs = [];
  for (let d = 185; d <= playLen - 150; d += 225) {
    addCanalFootbridge(zStart - d);
    bridgeDs.push(d);
  }

  // =========================================================================
  // 5. GAMEPLAY FEATURES: STRICT NON-OVERLAPPING ZONE RESERVATION
  //    Order of priority: Bridges -> Kickers (+ring/landing) -> Rails -> Gates
  //    Every feature checks its FULL [dStart, dEnd] span + entry/exit buffer!
  // =========================================================================
  const reservedZones = [];
  const overlapsAny = (a, b) => reservedZones.some((z) => a < z.dEnd && b > z.dStart);
  const reserveZone = (dStart, dEnd, kind) => {
    reservedZones.push({ dStart, dEnd, kind });
  };

  // Reserve bridge spans first so no rail/kicker/gate ever sits beneath a bridge
  for (let i = 0; i < bridgeDs.length; i++) {
    const bd = bridgeDs[i];
    reserveZone(bd - 22, bd + 22, 'bridge');
  }

  // 5a. Crisp snow-over-ice kickers with aerial boost rings cleanly spaced between bridges!
  const kickerLen = 19;
  for (let d = 255; d <= playLen - 135; d += 225) {
    // 16m approach + 19m kicker + 29m ring flight + 17m clean landing zone
    if (overlapsAny(d - 16, d + kickerLen + 46)) continue;
    const zK = zStart - d;
    const xK = canalX(zK);
    const rotK = canalRot(zK);
    course._addRamp({
      type: 'kicker',
      x: xK,
      z: zK,
      length: kickerLen,
      halfWidth: 6.4,
      peakHeight: 3.4,
      elevOffset: -0.25,
      rotY: rotK,
      lipLift: 0,
    });
    const zRing = zK - 29;
    const xRing = canalX(zRing);
    course._addRing(xRing, T.getHeight(xRing, zRing) + 6.4, zRing);
    reserveZone(d - 14, d + kickerLen + 40, 'kicker');
  }

  // 5b. Grindable rink-edge promenade rails (never overlapping bridges, kickers, or each other!)
  //     Place in the open canal stretches between kickers and bridges with generous buffers.
  const railShapes = ['box', 'straight', 'double_barrel', 'c_rail'];
  let railIdx = 0;
  const railCandidates = [105];
  for (let d = 255; d <= playLen - 135; d += 225) {
    railCandidates.push(d + kickerLen + 58);
  }
  for (let ci = 0; ci < railCandidates.length; ci++) {
    const len = 24 + Math.round(rand(200 + railIdx) * 6);
    let chosenD = null;
    for (const shift of [0, 14, -14, 28, -28]) {
      const candD = railCandidates[ci] + shift;
      if (candD < Math.max(70, safeStart) || candD + len > playLen - 75) continue;
      if (!overlapsAny(candD - 14, candD + len + 16)) {
        chosenD = candD;
        break;
      }
    }
    if (chosenD === null) continue;

    const side = railIdx % 2 === 0 ? -1 : 1;
    const z0 = zStart - chosenD;
    const rx = canalX(z0) + side * 5.2;
    const shape = railShapes[railIdx % railShapes.length];
    course._addRail({
      type: 'steel',
      shape,
      colorVariant: railIdx % 2 === 0 ? 'cyan' : 'gold',
      x: rx,
      z: z0,
      length: len,
      height: 1.25,
      rotY: canalRot(z0 - len * 0.5),
      curveDir: -side,
    });
    reserveZone(chosenD - 12, chosenD + len + 14, 'rail');
    railIdx++;
  }

  // 5c. Flagged canal slalom gates placed only in completely open stretches
  let gateIdx = 0;
  for (let d = Math.max(70, safeStart); d <= playLen - 85; d += 92) {
    if (overlapsAny(d - 14, d + 14)) continue;
    const z = zStart - d;
    const gx = canalX(z) + Math.sin(d * 0.025 + rand(61) * 6.28) * 3.2;
    course._addSlalomGate(gx, z, gateIdx % 2 === 0, Math.max(5.8, 7.4 - diff * 1.1));
    reserveZone(d - 10, d + 10, 'gate');
    gateIdx++;
  }

  // Flush all GPU-instanced static waterfront geometry into 140m Z-bands!
  bc.flush(course);

  // Register animated skaters updater cleanly on SurfCourse (auto-pruned when chunk scrolls out!)
  if (typeof course.registerChunkUpdater === 'function' && animatedSkaters.length > 0) {
    course.registerChunkUpdater({
      zEnd: zPlayEnd - 60,
      update(dt, time) {
        for (let i = 0; i < animatedSkaters.length; i++) {
          const sk = animatedSkaters[i];
          const arg = time * sk.speed + sk.phase;
          const dNow = sk.dBase + Math.sin(arg) * sk.range;
          const velSign = Math.cos(arg) >= 0 ? 1 : -1;
          const swayX = Math.sin(time * 1.45 + sk.phase) * 1.35;
          const p = sk.evalPos(dNow, swayX);
          sk.group.position.set(p.x, p.y, p.z);
          const lean = Math.cos(time * 1.45 + sk.phase) * 0.14;
          sk.group.rotation.y = velSign > 0 ? Math.PI + lean * 1.3 : lean * 1.3;
          sk.group.rotation.z = -lean * 0.65;
          const stride = Math.sin(time * 3.8 + sk.phase) * 0.32;
          for (let li = 0; li < sk.legsList.length; li++) {
            const legs = sk.legsList[li];
            const dir = li % 2 === 0 ? 1 : -1;
            legs[0].rotation.x = stride * dir;
            legs[1].rotation.x = -stride * dir;
          }
        }
      },
    });
  }

  return true;
}
