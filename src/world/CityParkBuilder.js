import * as THREE from 'three';

// ---------------------------------------------------------------------------
// CityParkBuilder: GPU-Instanced Hillside Residential Park & Staircase Chunks
//   - Terraced concrete/granite staircases with grindable steel handrails
//   - Vintage cast-iron lamp posts with warm glowing amber lantern globes
//   - Wooden park benches, wrought-iron park fences & concrete retaining walls
//   - Snow-roofed brick/brownstone townhomes with lit windows along both flanks
//   - Octagonal park gazebos & curated ornamental park trees
//   - All static props batched into 140m Z-band GPU InstancedMeshes for 150+ FPS!
// ---------------------------------------------------------------------------

let _assets = null;

function getCityAssets() {
  if (_assets) return _assets;

  const concreteMat = new THREE.MeshStandardMaterial({
    color: 0x9aa4b2,
    roughness: 0.86,
    metalness: 0.05,
  });
  const graniteCapMat = new THREE.MeshStandardMaterial({
    color: 0xd0dae6,
    roughness: 0.62,
    metalness: 0.08,
  });
  const snowStepMat = new THREE.MeshStandardMaterial({
    color: 0xeaf2fb,
    roughness: 0.70,
    metalness: 0.04,
  });
  const ironMat = new THREE.MeshStandardMaterial({
    color: 0x202936,
    roughness: 0.42,
    metalness: 0.74,
  });
  const lampGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffe4ad,
    emissive: 0xffb347,
    emissiveIntensity: 1.55,
    roughness: 0.25,
    metalness: 0.05,
  });
  const windowGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffdf99,
    emissive: 0xffa833,
    emissiveIntensity: 1.15,
    roughness: 0.3,
    metalness: 0.1,
  });
  const windowDarkMat = new THREE.MeshStandardMaterial({
    color: 0x223650,
    roughness: 0.18,
    metalness: 0.4,
  });
  const benchWoodMat = new THREE.MeshStandardMaterial({
    color: 0x7c4c2f,
    roughness: 0.82,
    metalness: 0.04,
  });
  const roofSnowMat = new THREE.MeshStandardMaterial({
    color: 0xedf4fc,
    roughness: 0.68,
    metalness: 0.04,
  });
  const brickMats = [
    new THREE.MeshStandardMaterial({ color: 0x8f4938, roughness: 0.88, metalness: 0.04 }), // warm brick
    new THREE.MeshStandardMaterial({ color: 0x6e5448, roughness: 0.86, metalness: 0.04 }), // brownstone
    new THREE.MeshStandardMaterial({ color: 0xc2b49f, roughness: 0.82, metalness: 0.04 }), // limestone
    new THREE.MeshStandardMaterial({ color: 0x566475, roughness: 0.84, metalness: 0.06 }), // slate rowhouse
  ];

  // Shared unit primitives (scaled via instance matrices -> minimal unique draw calls!)
  const boxGeo = new THREE.BoxGeometry(1, 1, 1);
  const cylGeo = new THREE.CylinderGeometry(0.5, 0.5, 1, 8);
  const lampGlobeGeo = new THREE.OctahedronGeometry(0.38, 1);
  const roofPrismGeo = new THREE.CylinderGeometry(0.02, 0.74, 1, 4);
  roofPrismGeo.rotateY(Math.PI / 4);
  const gazeboRoofGeo = new THREE.ConeGeometry(4.2, 2.3, 8);

  _assets = {
    concreteMat,
    graniteCapMat,
    snowStepMat,
    ironMat,
    lampGlowMat,
    windowGlowMat,
    windowDarkMat,
    benchWoodMat,
    roofSnowMat,
    brickMats,
    boxGeo,
    cylGeo,
    lampGlobeGeo,
    roofPrismGeo,
    gazeboRoofGeo,
  };
  return _assets;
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

  const pushMatrix = (zPos, geo, mat, matrix, { cast = false, recv = true, enhOnly = false, isShadow = false } = {}) => {
    const b = getBand(zPos);
    const key = `${geo.uuid}|${mat.uuid}|${cast ? 1 : 0}|${recv ? 1 : 0}|${enhOnly ? 1 : 0}|${isShadow ? 1 : 0}`;
    let e = b.map.get(key);
    if (!e) {
      e = { geo, mat, cast, recv, enhOnly, isShadow, matrices: [] };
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
    pushMatrix(z, getCityAssets().boxGeo, mat, dummy.matrix, opts);
  };

  const addGeo = (geo, x, y, z, sx, sy, sz, rotY, mat, opts = {}, rotX = 0, rotZ = 0) => {
    dummy.position.set(x, y, z);
    dummy.rotation.order = 'YXZ';
    dummy.rotation.set(rotX, rotY, rotZ);
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    pushMatrix(z, geo, mat, dummy.matrix, opts);
  };

  const addGroup = (rootGroup, zPos) => {
    rootGroup.updateMatrixWorld(true);
    rootGroup.traverse((c) => {
      if (!c.isMesh || !c.geometry || !c.material) return;
      const isShadow = Boolean(c.userData?.isContactShadow);
      pushMatrix(zPos, c.geometry, c.material, c.matrixWorld, {
        cast: Boolean(c.castShadow) && !isShadow,
        recv: Boolean(c.receiveShadow),
        enhOnly: Boolean(c.userData?.enhancedOnly),
        isShadow,
      });
    });
  };

  const flush = (course, isEnhanced) => {
    for (const band of bands.values()) {
      const bandGroup = new THREE.Group();
      bandGroup.matrixAutoUpdate = false;
      for (const entry of band.map.values()) {
        const count = entry.matrices.length;
        if (count === 0) continue;
        const im = new THREE.InstancedMesh(entry.geo, entry.mat, count);
        for (let k = 0; k < count; k++) {
          im.setMatrixAt(k, entry.matrices[k]);
        }
        im.instanceMatrix.needsUpdate = true;
        im.castShadow = entry.cast;
        im.receiveShadow = entry.recv;
        im.frustumCulled = false;
        im.matrixAutoUpdate = false;
        im.userData.isSharedPropGeo = true;
        if (entry.enhOnly) {
          im.userData.enhancedOnly = true;
          im.visible = isEnhanced;
        }
        if (entry.isShadow) {
          im.userData.isContactShadow = true;
          im.visible = isEnhanced;
        }
        bandGroup.add(im);
      }
      course.scene.add(bandGroup);
      course.decorations.push({
        z: band.zMin,
        zMin: band.zMin,
        zMax: band.zMax,
        mesh: bandGroup,
        isZBandBatch: true,
      });
    }
  };

  return { addBox, addGeo, addGroup, flush };
}

/**
 * Builds the complete CITYSCAPE PARK downhill chunk (themeIdx = 9):
 * A snowy hillside residential park lined with grand terraced concrete staircases,
 * grindable steel handrails, glowing vintage lamp posts, benches, and hillside townhomes.
 */
export function buildCityscapeParkChunk(course, ch, ctx) {
  const { zStart, stageIdx, diff } = ch;
  const { rand, playLen, trailCorridors } = ctx;
  const T = course.terrain;
  const A = getCityAssets();
  const isEnhanced = course.graphicsMode === 'enhanced';
  const batch = makeBandCollector(140);

  const chordRot = (z, len) => {
    const vx0 = T.getValleyCenterX(z);
    const vx1 = T.getValleyCenterX(z - len);
    return Math.atan2(-(vx1 - vx0), len);
  };

  // Smooth central park promenade trail ribbon running continuously through the entire chunk
  const promenade = [];
  for (let d = 10; d <= playLen + 16; d += 26) {
    const gz = zStart - d;
    promenade.push({ x: T.getValleyCenterX(gz), z: gz, halfWidth: 11.5 });
  }
  course._addTrailRibbon(promenade, 5.4);
  trailCorridors.push(promenade);

  // Helper: renders a crisp 3D concrete & snow-dusted terraced staircase flush with the slope!
  // Zero snagging if skied directly down the steps, while handrails are real grindable rails!
  const addStaircaseVisual = ({ x, z, length, width, rot, midPlaza = false, splitIsland = false }) => {
    const cosR = Math.cos(rot);
    const sinR = Math.sin(rot);
    const halfW = width * 0.5;
    const stepSpacing = 1.65;
    const stepCount = Math.max(8, Math.floor(length / stepSpacing));

    // Top & bottom granite threshold plaza slabs
    for (const endU of [-1.2, length + 1.2]) {
      const ex = x - sinR * endU;
      const ez = z - cosR * endU;
      const ey = T.getHeight(ex, ez);
      batch.addBox(ex, ey - 0.12, ez, width + 1.4, 0.36, 2.8, rot, A.graniteCapMat, { recv: true });
    }

    // Individual concrete stair treads + crisp snow dusting on top of each step
    for (let s = 0; s < stepCount; s++) {
      const t = (s + 0.5) / stepCount;
      const u = t * length;
      const sx = x - sinR * u;
      const sz = z - cosR * u;
      const sy = T.getHeight(sx, sz);

      // Optional mid-flight flat plaza landing for Double-Kink (DFD) staircases!
      if (midPlaza && t > 0.42 && t < 0.58) {
        if (s === Math.floor(stepCount * 0.5)) {
          batch.addBox(sx, sy - 0.16, sz, width + 1.0, 0.55, length * 0.17, rot, A.graniteCapMat, { recv: true });
        }
        continue;
      }

      if (splitIsland) {
        // Twin side-by-side flights flanking a raised central granite planter!
        const flightW = width * 0.38;
        const off = width * 0.31;
        for (const side of [-1, 1]) {
          const fx = sx + side * off * cosR;
          const fz = sz - side * off * sinR;
          const fy = T.getHeight(fx, fz);
          batch.addBox(fx, fy - 0.20, fz, flightW, 0.52, stepSpacing * 1.06, rot, A.concreteMat, { recv: true });
          batch.addBox(fx, fy + 0.06, fz, flightW - 0.16, 0.08, stepSpacing * 0.85, rot, A.snowStepMat, { recv: true });
        }
      } else {
        batch.addBox(sx, sy - 0.20, sz, width, 0.52, stepSpacing * 1.06, rot, A.concreteMat, { recv: true });
        batch.addBox(sx, sy + 0.06, sz, width - 0.24, 0.08, stepSpacing * 0.84, rot, A.snowStepMat, { recv: true });
      }
    }

    // Center granite planter island for Split Twin Stairways (visual landmark, narrow 3.2m center strip)
    if (splitIsland) {
      const midU = length * 0.5;
      const mx = x - sinR * midU;
      const mz = z - cosR * midU;
      const y0 = T.getHeight(x, z);
      const y1 = T.getHeight(x - sinR * length, z - cosR * length);
      const slopeAngle = Math.atan2(y1 - y0, length);
      const my = (y0 + y1) * 0.5;
      batch.addBox(mx, my + 0.35, mz, 2.8, 1.35, length * 0.84, rot, A.concreteMat, { cast: true, recv: true }, slopeAngle);
      batch.addBox(mx, my + 1.06, mz, 3.05, 0.18, length * 0.86, rot, A.snowStepMat, { recv: true }, slopeAngle);
    }

    // Flanking architectural concrete cheek walls + granite capstones along both edges of the stairs
    const yStart = T.getHeight(x, z);
    const yEnd = T.getHeight(x - sinR * length, z - cosR * length);
    const slopePitch = Math.atan2(yEnd - yStart, length);
    const midU = length * 0.5;
    for (const side of [-1, 1]) {
      const wallOff = side * (halfW + 0.48);
      const wx = x + wallOff * cosR - sinR * midU;
      const wz = z - wallOff * sinR - cosR * midU;
      const wy = (yStart + yEnd) * 0.5;
      batch.addBox(wx, wy + 0.45, wz, 0.92, 1.85, length + 2.6, rot, A.concreteMat, { cast: true, recv: true }, slopePitch);
      batch.addBox(wx, wy + 1.42, wz, 1.08, 0.18, length + 2.8, rot, A.graniteCapMat, { recv: true }, slopePitch);

      // Classical stone pedestal bollards + glowing lantern globes at top & bottom corners!
      for (const endU of [-1.2, length + 1.2]) {
        const px = x + wallOff * cosR - sinR * endU;
        const pz = z - wallOff * sinR - cosR * endU;
        const py = T.getHeight(px, pz);
        batch.addBox(px, py + 0.95, pz, 1.15, 2.1, 1.15, rot, A.graniteCapMat, { cast: true, recv: true });
        batch.addGeo(A.cylGeo, px, py + 2.35, pz, 0.16, 0.95, 0.16, 0, A.ironMat, {});
        batch.addGeo(A.lampGlobeGeo, px, py + 2.95, pz, 0.85, 0.95, 0.85, 0, A.lampGlowMat, { recv: false });
      }
    }
  };

  // Helper: adds a vintage cast-iron park lamp post with warm glowing lantern globe
  const addLampPost = (x, z) => {
    const y = T.getHeight(x, z);
    batch.addGeo(A.cylGeo, x, y + 0.35, z, 0.42, 0.7, 0.42, 0, A.ironMat, {});
    batch.addGeo(A.cylGeo, x, y + 2.65, z, 0.16, 4.4, 0.16, 0, A.ironMat, { cast: true });
    batch.addBox(x, y + 4.82, z, 0.55, 0.14, 0.55, 0, A.ironMat, {});
    batch.addGeo(A.lampGlobeGeo, x, y + 5.25, z, 1.05, 1.18, 1.05, 0, A.lampGlowMat, { recv: false });
    batch.addBox(x, y + 5.68, z, 0.58, 0.12, 0.58, Math.PI / 4, A.ironMat, {});
  };

  // Helper: adds a wooden slatted residential park bench facing inward toward the promenade
  const addParkBench = (x, z, faceSide, rot) => {
    const y = T.getHeight(x, z);
    const yaw = rot + (faceSide > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    // Seat & backrest slats
    batch.addBox(x, y + 0.55, z, 2.6, 0.14, 0.72, yaw, A.benchWoodMat, { cast: true, recv: true });
    batch.addBox(x - sinY * 0.32, y + 0.98, z - cosY * 0.32, 2.6, 0.56, 0.12, yaw, A.benchWoodMat, { cast: true, recv: true });
    // Snow dusting on seat
    batch.addBox(x, y + 0.65, z, 2.45, 0.06, 0.55, yaw, A.snowStepMat, { recv: true });
    // Iron leg frames
    for (const s of [-1.05, 1.05]) {
      batch.addBox(x + cosY * s, y + 0.30, z - sinY * s, 0.12, 0.62, 0.72, yaw, A.ironMat, {});
    }
  };

  // Helper: adds a snow-roofed historic brick/brownstone townhome with warm glowing windows
  const addTownhome = (x, z, side, rot, seedVal) => {
    const y = T.getHeight(x, z);
    const w = 10.5 + (seedVal % 3.5);
    const depth = 11.5 + ((seedVal * 1.7) % 4.0);
    const stories = 2 + (Math.floor(seedVal * 7) % 3); // 2..4 stories
    const h = stories * 3.8 + 1.8;
    const brickMat = A.brickMats[Math.floor(seedVal * 13) % A.brickMats.length];
    const cosR = Math.cos(rot);
    const sinR = Math.sin(rot);

    // Main townhome facade block + stone foundation plinth
    batch.addBox(x, y + h * 0.5 - 1.2, z, depth, h + 2.4, w, rot, brickMat, { cast: true, recv: true });
    batch.addBox(x, y + h + 0.15, z, depth + 0.45, 0.35, w + 0.45, rot, A.graniteCapMat, { recv: true });

    // Pitched snow-blanketed roof + brick chimney
    batch.addGeo(A.roofPrismGeo, x, y + h + 2.1, z, depth * 1.04, 3.8, w * 1.04, rot, A.roofSnowMat, { cast: false, recv: true });
    const chimX = x + side * 2.2 * cosR;
    const chimZ = z - side * 2.2 * sinR;
    batch.addBox(chimX, y + h + 3.1, chimZ, 1.3, 2.6, 1.3, rot, brickMat, {});

    // Glowing warm & cool glass windows facing inward toward the park promenade!
    const faceOffset = -side * (depth * 0.5 + 0.08);
    const cols = 3;
    for (let fl = 0; fl < stories; fl++) {
      const wy = y + 2.2 + fl * 3.6;
      for (let c = 0; c < cols; c++) {
        const wOffZ = (c - 1) * (w * 0.28);
        const wx = x + faceOffset * cosR - sinR * wOffZ;
        const wz = z - faceOffset * sinR - cosR * wOffZ;
        const isLit = ((Math.floor(seedVal * 37) + fl * 5 + c * 3) % 10) < 6;
        batch.addBox(wx, wy, wz, 0.18, 1.65, 1.15, rot, isLit ? A.windowGlowMat : A.windowDarkMat, { recv: false });
      }
    }
  };

  // Helper: adds an octagonal snowy park overlook gazebo perched on the elevated lawn
  const addGazebo = (x, z) => {
    const y = T.getHeight(x, z);
    batch.addGeo(A.cylGeo, x, y + 0.45, z, 7.2, 0.9, 7.2, 0, A.graniteCapMat, { recv: true });
    for (let p = 0; p < 6; p++) {
      const a = (p / 6) * Math.PI * 2;
      batch.addGeo(A.cylGeo, x + Math.cos(a) * 3.1, y + 2.4, z + Math.sin(a) * 3.1, 0.22, 3.4, 0.22, 0, A.ironMat, { cast: true });
    }
    batch.addGeo(A.gazeboRoofGeo, x, y + 5.1, z, 1.0, 1.0, 1.0, 0, A.roofSnowMat, { cast: true, recv: true });
    batch.addGeo(A.lampGlobeGeo, x, y + 3.7, z, 0.9, 1.0, 0.9, 0, A.lampGlowMat, { recv: false });
  };

  // =========================================================================
  // 1. SIGNATURE PLAYABLE STAIRCASE & HANDRAIL SETPIECES DOWN THE PROMENADE
  // =========================================================================
  const railColors = ['gold', 'cyan', 'mint', 'magenta'];
  let setIdx = 0;
  let d = 56;
  const stairZones = [];

  while (d <= playLen - 95) {
    const z = zStart - d;
    const vx = T.getValleyCenterX(z);
    const kind = setIdx % 4;
    const colA = railColors[(setIdx + stageIdx) % railColors.length];
    const colB = railColors[(setIdx + stageIdx + 1) % railColors.length];

    if (kind === 0) {
      // SETPIECE A: Grand Triple-Rail Hillside Staircase (center + both side steel handrails!)
      const len = 34 + Math.floor(rand(d + 5) * 8);
      const width = 14.5;
      const rot = chordRot(z, len);
      const cosR = Math.cos(rot);
      const sinR = Math.sin(rot);

      addStaircaseVisual({ x: vx, z, length: len, width, rot });

      // Center steel handrail (straight or double barrel) + both outer staircase handrails!
      course._addRail({
        type: 'steel',
        shape: setIdx % 8 === 0 ? 'double_barrel' : 'straight',
        colorVariant: colA,
        x: vx,
        z,
        length: len,
        height: 1.15,
        rotY: rot,
      });
      for (const side of [-1, 1]) {
        const off = side * 5.6;
        course._addRail({
          type: 'steel',
          shape: 'straight',
          colorVariant: colB,
          x: vx + off * cosR,
          z: z - off * sinR,
          length: len,
          height: 1.15,
          rotY: rot,
        });
      }

      // Bonus aerial ring right off the bottom pop of the center handrail!
      const rx = vx - sinR * (len + 9);
      const rz = z - cosR * (len + 9);
      course._addRing(rx, T.getHeight(rx, rz) + 6.8, rz);

      stairZones.push({ zStart: z + 8, zEnd: z - len - 14 });
      d += len + 52;
    } else if (kind === 1) {
      // SETPIECE B: Double-Kink Plaza Stair-Set (DFD street handrails + wide granite box ledge!)
      const len = 36 + Math.floor(rand(d + 11) * 6);
      const width = 15.0;
      const rot = chordRot(z, len);
      const cosR = Math.cos(rot);
      const sinR = Math.sin(rot);
      const ledgeSide = setIdx % 2 === 0 ? 1 : -1;

      addStaircaseVisual({ x: vx, z, length: len, width, rot, midPlaza: true });

      // Classic street-ski Down-Flat-Down (DFD) double-kink handrail down center & opposite side!
      course._addRail({
        type: 'steel',
        shape: 'dfd',
        colorVariant: colA,
        x: vx,
        z,
        length: len,
        height: 1.15,
        rotY: rot,
      });
      const sideOff = -ledgeSide * 5.8;
      course._addRail({
        type: 'steel',
        shape: 'dfd',
        colorVariant: colB,
        x: vx + sideOff * cosR,
        z: z - sideOff * sinR,
        length: len,
        height: 1.15,
        rotY: rot,
      });
      // Wide forgiving marble/concrete park ledge ('box') along the opposite side of the steps!
      const boxOff = ledgeSide * 5.6;
      course._addRail({
        type: 'steel',
        shape: 'box',
        colorVariant: colA,
        x: vx + boxOff * cosR,
        z: z - boxOff * sinR,
        length: len,
        height: 1.1,
        rotY: rot,
      });

      const rx = vx - sinR * (len + 9);
      const rz = z - cosR * (len + 9);
      course._addRing(rx, T.getHeight(rx, rz) + 7.2, rz);

      stairZones.push({ zStart: z + 8, zEnd: z - len - 14 });
      d += len + 54;
    } else if (kind === 2) {
      // SETPIECE C: Urban Stair-Gap Kicker + Curved Overlook Park Handrail!
      const len = 30 + Math.floor(rand(d + 19) * 8);
      const rot = chordRot(z, len);
      const cosR = Math.cos(rot);
      const sinR = Math.sin(rot);
      const kickSide = rand(d + 23) > 0.5 ? 1 : -1;

      // Offset staircase slightly to one side of the promenade with curved handrail + side straight rail
      const stairX = vx - kickSide * 3.2;
      addStaircaseVisual({ x: stairX, z, length: len, width: 10.5, rot });
      course._addRail({
        type: 'steel',
        shape: rand(d + 29) > 0.45 ? 'c_rail' : 's_rail',
        colorVariant: colA,
        curveDir: -kickSide,
        x: stairX,
        z,
        length: len,
        height: 1.18,
        rotY: rot,
      });

      // Snow-piled urban stair-gap launch kicker right beside the top landing -> soar over the plaza!
      const kx = vx + kickSide * 7.4;
      const kLen = 17;
      course._addRamp({
        type: 'kicker',
        x: kx,
        z: z + 4,
        length: kLen,
        halfWidth: 4.8,
        peakHeight: 5.2,
        elevOffset: -0.3,
        rotY: rot,
        lipLift: 0.45,
      });
      for (let r = 0; r < 2; r++) {
        const dist = kLen + 5 + r * 8;
        const rrx = kx - sinR * dist;
        const rrz = z + 4 - cosR * dist;
        course._addRing(rrx, T.getHeight(rrx, rrz) + 9.4 + r * 2.2, rrz);
      }

      stairZones.push({ zStart: z + 10, zEnd: z - len - 16 });
      d += len + 56;
    } else {
      // SETPIECE D: Iconic Split Twin Park Stairway + Raised Granite Center Planter!
      const len = 32 + Math.floor(rand(d + 31) * 8);
      const width = 16.5;
      const rot = chordRot(z, len);
      const cosR = Math.cos(rot);
      const sinR = Math.sin(rot);

      addStaircaseVisual({ x: vx, z, length: len, width, rot, splitIsland: true });

      // Twin grindable handrails running down both left & right flights!
      for (const side of [-1, 1]) {
        const off = side * 5.2;
        course._addRail({
          type: 'steel',
          shape: side < 0 ? 'battleship' : 'straight',
          colorVariant: side < 0 ? colA : colB,
          x: vx + off * cosR,
          z: z - off * sinR,
          length: len,
          height: 1.15,
          rotY: rot,
        });
      }

      // Add a glowing ornamental lamp right in the middle of the raised center granite planter!
      const mx = vx - sinR * (len * 0.5);
      const mz = z - cosR * (len * 0.5);
      addLampPost(mx, mz);

      stairZones.push({ zStart: z + 8, zEnd: z - len - 14 });
      d += len + 52;
    }

    setIdx++;
  }

  // Selective slalom gates placed cleanly in plaza gaps between staircases
  let gIdx = 0;
  for (let gd = 44; gd <= playLen - 32; gd += 54) {
    const gz = zStart - gd;
    let inStair = false;
    for (let si = 0; si < stairZones.length; si++) {
      if (gz <= stairZones[si].zStart && gz >= stairZones[si].zEnd) {
        inStair = true;
        break;
      }
    }
    if (inStair) continue;
    const gx = T.getValleyCenterX(gz) + (gIdx % 2 === 0 ? -3.2 : 3.2);
    course._addSlalomGate(gx, gz, gIdx % 2 === 0, Math.max(5.8, 7.2 - diff * 1.0));
    gIdx++;
  }

  // =========================================================================
  // 2. HILLSIDE RESIDENTIAL PARK ARCHITECTURE (100% GPU-INSTANCED ALONG FLANKS!)
  // =========================================================================
  // Concrete retaining walls + low wrought-iron park railings framing the sunken promenade
  for (let ud = 12; ud <= playLen; ud += 16) {
    const uz = zStart - ud;
    const vx = T.getValleyCenterX(uz);
    const rot = chordRot(uz, 16);
    const y0 = T.getHeight(vx, uz);
    const y1 = T.getHeight(T.getValleyCenterX(uz - 16), uz - 16);
    const pitch = Math.atan2(y1 - y0, 16);

    for (const side of [-1, 1]) {
      const wx = vx + side * 21.5;
      const wy = T.getHeight(wx, uz);
      batch.addBox(wx, wy + 0.65, uz, 1.25, 2.2, 16.4, rot, A.concreteMat, { cast: false, recv: true }, pitch);
      batch.addBox(wx, wy + 1.80, uz, 1.45, 0.22, 16.5, rot, A.graniteCapMat, { recv: true }, pitch);
      // Sleek wrought-iron park rail atop the retaining wall
      batch.addBox(wx, wy + 2.48, uz, 0.14, 0.12, 16.4, rot, A.ironMat, {}, pitch);
    }
  }

  // Vintage cast-iron park lamp posts & wooden park benches lining both promenade sidewalks
  let propIdx = 0;
  for (let ud = 24; ud <= playLen - 14; ud += 28) {
    const uz = zStart - ud;
    const vx = T.getValleyCenterX(uz);
    const rot = chordRot(uz, 14);

    for (const side of [-1, 1]) {
      // Lamp posts sit cleanly outside staircase cheek walls (±14.8m)
      addLampPost(vx + side * 14.8, uz);
      // Wooden benches tucked between lamp posts on the sidewalk terrace (±17.4m)
      if ((propIdx + (side > 0 ? 1 : 0)) % 2 === 0) {
        addParkBench(vx + side * 17.4, uz - 12, side, rot);
      }
    }
    propIdx++;
  }

  // Historic snow-roofed brick & brownstone townhomes stepping down BOTH elevated hillside flanks!
  let homeIdx = 0;
  for (let ud = 26; ud <= playLen - 18; ud += 16.5) {
    const uz = zStart - ud;
    const vx = T.getValleyCenterX(uz);
    const rot = chordRot(uz, 16);

    for (const side of [-1, 1]) {
      const seedVal = rand(ud * 3.1 + side * 71 + homeIdx) * 100;
      const hx = vx + side * (32.5 + (seedVal % 4.5));
      addTownhome(hx, uz, side, rot, seedVal);

      // Second stepped back-row of residential brownstones higher up the hillside!
      if (homeIdx % 2 === 0) {
        const seed2 = rand(ud * 5.7 + side * 113 + homeIdx) * 100;
        const hx2 = vx + side * (48.0 + (seed2 % 5.5));
        addTownhome(hx2, uz - 6, side, rot, seed2);
      }
    }
    homeIdx++;
  }

  // Octagonal snowy park gazebos perched on the elevated lawn terraces overlooking the stairs
  let gazSide = rand(401) > 0.5 ? 1 : -1;
  for (let ud = 120; ud <= playLen - 110; ud += 185) {
    const gz = zStart - ud;
    const gx = T.getValleyCenterX(gz) + gazSide * 24.8;
    addGazebo(gx, gz);
    gazSide *= -1;
  }

  // Curated ornamental snow-dusted park trees (birches, hemlocks & spruces) along the lawn borders!
  // Batched into the exact same 140m Z-band GPU InstancedMesh groups (strictly outside ±22.5m!).
  const parkTrees = ['alpine_birch', 'snow_hemlock', 'tall_spruce'];
  for (let ud = 18; ud <= playLen - 16; ud += 15) {
    const tz = zStart - ud;
    const vx = T.getValleyCenterX(tz);
    for (const side of [-1, 1]) {
      if (rand(ud * 2.3 + side * 19) < 0.25) continue;
      const tx = vx + side * (23.2 + rand(ud + side * 37) * 5.2);
      const ty = T.getHeight(tx, tz);
      const kind = parkTrees[Math.floor(rand(ud * 7 + side * 13) * parkTrees.length)];
      const sc = 0.85 + rand(ud + side * 59) * 0.55;
      const tree = course.props.createTree(kind, sc, rand(ud + 3), rand(ud + 9), isEnhanced, false);
      tree.mesh.position.set(tx, ty, tz);
      tree.mesh.rotation.y = rand(ud + side * 83) * Math.PI * 2;
      tree.mesh.updateMatrix();
      tree.mesh.matrixAutoUpdate = false;
      batch.addGroup(tree.mesh, tz);
    }
  }

  // Flush all 140m Z-band GPU InstancedMesh city blocks & park props cleanly into the scene!
  batch.flush(course, isEnhanced);
  return true;
}
