import * as THREE from 'three';

// ---------------------------------------------------------------------------
// SecretScenicBuilder: One-off Twilight Cityscape x Mountain Scenic Level
//   - GPU-instanced architecture (140m Z-bands) for 150+ FPS performance
//   - Overhead fairy string lights, snow-roofed townhomes, cozy cafes & flower shops
//   - Glowing neon marquee archway + glowing neon heart rings + rose/flower planters
//   - Animated low-poly cats, floating sky lanterns, frosted pink blossom trees
//   - Playful snowboarder-and-tree alcove homage with orbiting cartoon stars
//   - Scenic skyline finish plaza with celebratory pastel fireworks
// ---------------------------------------------------------------------------

let _scenicAssets = null;

function makeNeonTexture(lines, {
  width = 1024,
  height = 384,
  bg = '#0b1028',
  border = '#ff5ca8',
  glow = '#ff4da6',
  textColor = '#fff5fb',
  subColor = '#ffd6ec',
  fontMain = '900 132px "Outfit", system-ui, sans-serif',
  fontSub = '800 44px "Outfit", system-ui, sans-serif',
} = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // Deep midnight sign backing with subtle vignette
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, bg);
  grad.addColorStop(0.5, '#161438');
  grad.addColorStop(1, bg);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Subtle horizontal neon scan texture
  ctx.fillStyle = 'rgba(255, 255, 255, 0.025)';
  for (let y = 0; y < height; y += 8) {
    ctx.fillRect(0, y, width, 2);
  }

  // Outer & inner glowing neon border tubes
  const pad = 22;
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.strokeStyle = glow;
  ctx.lineWidth = 14;
  ctx.shadowColor = glow;
  ctx.shadowBlur = 28;
  ctx.strokeRect(pad, pad, width - pad * 2, height - pad * 2);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4;
  ctx.shadowBlur = 8;
  ctx.strokeRect(pad, pad, width - pad * 2, height - pad * 2);
  ctx.restore();

  // Render glowing neon lines
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (lines.length === 1) {
    ctx.font = fontMain;
    ctx.shadowColor = glow;
    ctx.shadowBlur = 34;
    ctx.fillStyle = border;
    ctx.fillText(lines[0], width * 0.5, height * 0.52);
    ctx.shadowBlur = 14;
    ctx.fillStyle = textColor;
    ctx.fillText(lines[0], width * 0.5, height * 0.52);
  } else {
    ctx.font = fontMain;
    ctx.shadowColor = glow;
    ctx.shadowBlur = 32;
    ctx.fillStyle = border;
    ctx.fillText(lines[0], width * 0.5, height * 0.39);
    ctx.shadowBlur = 12;
    ctx.fillStyle = textColor;
    ctx.fillText(lines[0], width * 0.5, height * 0.39);

    ctx.font = fontSub;
    ctx.shadowColor = '#ffbe5c';
    ctx.shadowBlur = 20;
    ctx.fillStyle = subColor;
    ctx.fillText(lines[1], width * 0.5, height * 0.74);
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function makeWoodSignTexture(line1, line2) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#5c3a24');
  g.addColorStop(1, '#3e2515');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 256);

  ctx.strokeStyle = '#ffcf70';
  ctx.lineWidth = 12;
  ctx.strokeRect(14, 14, 484, 228);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#fff5e4';
  ctx.font = '900 50px "Outfit", system-ui, sans-serif';
  ctx.fillText(line1, 256, 98);
  ctx.fillStyle = '#ffd166';
  ctx.font = '800 40px "Outfit", system-ui, sans-serif';
  ctx.fillText(line2, 256, 168);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createHeartTubeGeometry(scale = 1.0, tubeRadius = 0.24) {
  const pts = [];
  const segs = 44;
  for (let i = 0; i <= segs; i++) {
    const t = (i / segs) * Math.PI * 2;
    // Parametric heart curve centered cleanly around (0, 0)
    const hx = 16 * Math.pow(Math.sin(t), 3);
    const hy =
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t);
    pts.push(new THREE.Vector3((hx / 16) * scale, ((hy + 2.2) / 15) * scale, 0));
  }
  const curve = new THREE.CatmullRomCurve3(pts, true);
  return new THREE.TubeGeometry(curve, 52, tubeRadius, 8, true);
}

function getScenicAssets() {
  if (_scenicAssets) return _scenicAssets;

  const concreteMat = new THREE.MeshStandardMaterial({ color: 0xa4acc0, roughness: 0.84, metalness: 0.05 });
  const graniteCapMat = new THREE.MeshStandardMaterial({ color: 0xdfe4f2, roughness: 0.58, metalness: 0.08 });
  const snowMat = new THREE.MeshStandardMaterial({ color: 0xf6eef5, roughness: 0.66, metalness: 0.04 });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x222338, roughness: 0.38, metalness: 0.72 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x7a4a32, roughness: 0.82, metalness: 0.04 });
  const planterMat = new THREE.MeshStandardMaterial({ color: 0x5c3d38, roughness: 0.85, metalness: 0.04 });
  const soilMat = new THREE.MeshStandardMaterial({ color: 0x3b2820, roughness: 0.95, metalness: 0.0 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x2f7d4b, roughness: 0.78, metalness: 0.02 });
  const blossomMat = new THREE.MeshStandardMaterial({ color: 0xffb3cf, roughness: 0.76, metalness: 0.02 });
  const blossomLightMat = new THREE.MeshStandardMaterial({ color: 0xffd9e8, roughness: 0.74, metalness: 0.02 });
  const pineMat = new THREE.MeshStandardMaterial({ color: 0x1d5244, roughness: 0.82, metalness: 0.02 });

  const roseRedMat = new THREE.MeshStandardMaterial({
    color: 0xe82552,
    emissive: 0x450516,
    emissiveIntensity: 0.45,
    roughness: 0.52,
    metalness: 0.04,
  });
  const rosePinkMat = new THREE.MeshStandardMaterial({
    color: 0xff7eb6,
    emissive: 0x521232,
    emissiveIntensity: 0.42,
    roughness: 0.5,
    metalness: 0.04,
  });
  const flowerGoldMat = new THREE.MeshStandardMaterial({
    color: 0xffd86b,
    emissive: 0x4a3108,
    emissiveIntensity: 0.35,
    roughness: 0.55,
    metalness: 0.04,
  });
  const flowerLavMat = new THREE.MeshStandardMaterial({
    color: 0xc89eff,
    emissive: 0x341c58,
    emissiveIntensity: 0.38,
    roughness: 0.52,
    metalness: 0.04,
  });

  const lampGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffe6b8,
    emissive: 0xffb85c,
    emissiveIntensity: 1.65,
    roughness: 0.22,
    metalness: 0.04,
  });
  const fairyPinkMat = new THREE.MeshStandardMaterial({
    color: 0xffc2e0,
    emissive: 0xff62ad,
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
  const neonPinkMat = new THREE.MeshStandardMaterial({
    color: 0xffcce6,
    emissive: 0xff3d9a,
    emissiveIntensity: 2.1,
    roughness: 0.16,
    metalness: 0.08,
  });
  const neonGoldMat = new THREE.MeshStandardMaterial({
    color: 0xfff3cc,
    emissive: 0xffbe42,
    emissiveIntensity: 1.9,
    roughness: 0.18,
    metalness: 0.08,
  });
  const windowGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffe2a8,
    emissive: 0xffa842,
    emissiveIntensity: 1.25,
    roughness: 0.28,
    metalness: 0.08,
  });
  const windowRoseMat = new THREE.MeshStandardMaterial({
    color: 0xffd0e6,
    emissive: 0xff78b8,
    emissiveIntensity: 1.0,
    roughness: 0.3,
    metalness: 0.08,
  });
  const windowDarkMat = new THREE.MeshStandardMaterial({
    color: 0x262f52,
    roughness: 0.2,
    metalness: 0.35,
  });

  const buildingMats = [
    new THREE.MeshStandardMaterial({ color: 0x995358, roughness: 0.86, metalness: 0.04 }), // warm rose brick
    new THREE.MeshStandardMaterial({ color: 0x6f5768, roughness: 0.85, metalness: 0.04 }), // plum brownstone
    new THREE.MeshStandardMaterial({ color: 0xc9b5a6, roughness: 0.82, metalness: 0.04 }), // warm cream limestone
    new THREE.MeshStandardMaterial({ color: 0x565f80, roughness: 0.84, metalness: 0.06 }), // twilight slate
  ];

  // Cat coat materials
  const catMats = {
    orange: new THREE.MeshStandardMaterial({ color: 0xf09242, roughness: 0.82, metalness: 0.02 }),
    white: new THREE.MeshStandardMaterial({ color: 0xf7f2ee, roughness: 0.82, metalness: 0.02 }),
    tux: new THREE.MeshStandardMaterial({ color: 0x232630, roughness: 0.78, metalness: 0.04 }),
    grey: new THREE.MeshStandardMaterial({ color: 0x8c93a6, roughness: 0.82, metalness: 0.02 }),
    nosePink: new THREE.MeshStandardMaterial({ color: 0xff8ab4, roughness: 0.6, metalness: 0.02 }),
    eyeGold: new THREE.MeshStandardMaterial({ color: 0xffe066, emissive: 0x9e7a10, emissiveIntensity: 0.5, roughness: 0.25 }),
  };

  // Shared geometries
  const boxGeo = new THREE.BoxGeometry(1, 1, 1);
  const cylGeo = new THREE.CylinderGeometry(0.5, 0.5, 1, 8);
  const sphereGeo = new THREE.IcosahedronGeometry(0.5, 1);
  const coneGeo = new THREE.ConeGeometry(0.5, 1, 6);
  const lampGlobeGeo = new THREE.OctahedronGeometry(0.36, 1);
  const roofPrismGeo = new THREE.CylinderGeometry(0.02, 0.74, 1, 4);
  roofPrismGeo.rotateY(Math.PI / 4);
  const gazeboRoofGeo = new THREE.ConeGeometry(4.6, 2.5, 8);
  const heartArchGeo = createHeartTubeGeometry(4.6, 0.24);
  const miniHeartGeo = createHeartTubeGeometry(0.55, 0.08);
  const starGeo = new THREE.OctahedronGeometry(0.24, 0);

  // Glowing neon sign textures
  const heroSignTex = makeNeonTexture(['JORDYN ♥'], {
    width: 1024,
    height: 360,
    border: '#ff4da6',
    glow: '#ff2e93',
    textColor: '#fff5fb',
    fontMain: '900 156px "Outfit", system-ui, sans-serif',
  });
  const finaleSignTex = makeNeonTexture(['♥ JORDYN ♥', 'MY FAVORITE ADVENTURE'], {
    width: 1024,
    height: 400,
    border: '#ff5cb4',
    glow: '#ff369b',
    textColor: '#ffffff',
    subColor: '#ffe3a8',
    fontMain: '900 132px "Outfit", system-ui, sans-serif',
    fontSub: '800 44px "Outfit", system-ui, sans-serif',
  });
  const catCafeTex = makeNeonTexture(['🐱 MEOW CAFÉ', 'HOT COCOA & CATS'], {
    width: 768,
    height: 300,
    border: '#ffb85c',
    glow: '#ff8e3c',
    textColor: '#fff7e6',
    subColor: '#ffd4ec',
    fontMain: '900 84px "Outfit", system-ui, sans-serif',
    fontSub: '800 36px "Outfit", system-ui, sans-serif',
  });
  const flowerShopTex = makeNeonTexture(['🌹 ROSES & BLOOMS', 'FRESH ALPINE FLOWERS'], {
    width: 768,
    height: 300,
    border: '#ff5c93',
    glow: '#ff2e73',
    textColor: '#fff2f7',
    subColor: '#b8ffd9',
    fontMain: '900 72px "Outfit", system-ui, sans-serif',
    fontSub: '800 34px "Outfit", system-ui, sans-serif',
  });
  const treeSignTex = makeWoodSignTexture('WATCH FOR', 'TREES! 😅');
  const skateSignTex = makeNeonTexture(['⛸️ SKATING TRAIL', 'TWILIGHT ICE DATES ♥'], {
    width: 768,
    height: 300,
    border: '#7ee8ff',
    glow: '#38d9ff',
    textColor: '#f2fcff',
    subColor: '#ffc2e0',
    fontMain: '900 76px "Outfit", system-ui, sans-serif',
    fontSub: '800 36px "Outfit", system-ui, sans-serif',
  });
  const iceTrailMat = new THREE.MeshStandardMaterial({
    color: 0xbef2ff,
    emissive: 0x2a7fa8,
    emissiveIntensity: 0.32,
    roughness: 0.1,
    metalness: 0.28,
  });
  const skateBladeMat = new THREE.MeshStandardMaterial({
    color: 0xe6f4ff,
    roughness: 0.18,
    metalness: 0.88,
  });

  const makeSignMat = (tex, intensity = 1.25) =>
    new THREE.MeshStandardMaterial({
      map: tex,
      emissive: 0xffffff,
      emissiveMap: tex,
      emissiveIntensity: intensity,
      roughness: 0.3,
      metalness: 0.08,
    });

  _scenicAssets = {
    concreteMat,
    graniteCapMat,
    snowMat,
    ironMat,
    woodMat,
    planterMat,
    soilMat,
    leafMat,
    blossomMat,
    blossomLightMat,
    pineMat,
    roseRedMat,
    rosePinkMat,
    flowerGoldMat,
    flowerLavMat,
    lampGlowMat,
    fairyPinkMat,
    fairyGoldMat,
    neonPinkMat,
    neonGoldMat,
    windowGlowMat,
    windowRoseMat,
    windowDarkMat,
    buildingMats,
    catMats,
    boxGeo,
    cylGeo,
    sphereGeo,
    coneGeo,
    lampGlobeGeo,
    roofPrismGeo,
    gazeboRoofGeo,
    heartArchGeo,
    miniHeartGeo,
    starGeo,
    heroSignMat: makeSignMat(heroSignTex, 1.38),
    finaleSignMat: makeSignMat(finaleSignTex, 1.42),
    catCafeMat: makeSignMat(catCafeTex, 1.2),
    flowerShopMat: makeSignMat(flowerShopTex, 1.2),
    skateSignMat: makeSignMat(skateSignTex, 1.25),
    iceTrailMat,
    skateBladeMat,
    treeSignMat: new THREE.MeshStandardMaterial({
      map: treeSignTex,
      emissive: 0xffe4b8,
      emissiveMap: treeSignTex,
      emissiveIntensity: 0.42,
      roughness: 0.65,
      metalness: 0.04,
    }),
  };
  return _scenicAssets;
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
    pushMatrix(z, getScenicAssets().boxGeo, mat, dummy.matrix, opts);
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
        group.add(im);
      }
      course.scene.add(group);
      course.decorations.push({ z: band.zMin - 24, mesh: group, isInstancedBand: true });
    }
  };

  return { addBox, addGeo, flush };
}

/**
 * Builds an adorable low-poly sitting cat (animated gentle ear/tail wag!).
 */
function buildCatMesh(A, coatKey = 'orange', scale = 1.0) {
  const root = new THREE.Group();
  const coatMat = A.catMats[coatKey] || A.catMats.orange;
  const bellyMat = coatKey === 'tux' || coatKey === 'orange' ? A.catMats.white : coatMat;

  // Plump seated body
  const body = new THREE.Mesh(A.sphereGeo, coatMat);
  body.scale.set(0.72, 0.85, 0.92);
  body.position.set(0, 0.42, 0);
  body.castShadow = true;
  root.add(body);

  // Cute chest patch
  const chest = new THREE.Mesh(A.sphereGeo, bellyMat);
  chest.scale.set(0.45, 0.52, 0.48);
  chest.position.set(0, 0.42, 0.28);
  root.add(chest);

  // Front paws
  for (const s of [-1, 1]) {
    const paw = new THREE.Mesh(A.sphereGeo, A.catMats.white);
    paw.scale.set(0.22, 0.16, 0.28);
    paw.position.set(s * 0.17, 0.08, 0.36);
    root.add(paw);
  }

  // Head group (gently nods/tilts)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.88, 0.18);
  const head = new THREE.Mesh(A.sphereGeo, coatMat);
  head.scale.set(0.62, 0.56, 0.58);
  head.castShadow = true;
  headGroup.add(head);

  // Pointy cat ears + pink inner ear
  for (const s of [-1, 1]) {
    const ear = new THREE.Mesh(A.coneGeo, coatMat);
    ear.scale.set(0.24, 0.32, 0.20);
    ear.position.set(s * 0.20, 0.32, -0.02);
    ear.rotation.z = -s * 0.22;
    headGroup.add(ear);

    const inner = new THREE.Mesh(A.coneGeo, A.catMats.nosePink);
    inner.scale.set(0.13, 0.19, 0.10);
    inner.position.set(s * 0.20, 0.30, 0.05);
    inner.rotation.z = -s * 0.22;
    headGroup.add(inner);

    // Expressive glowing eyes
    const eye = new THREE.Mesh(A.sphereGeo, A.catMats.eyeGold);
    eye.scale.set(0.11, 0.12, 0.08);
    eye.position.set(s * 0.12, 0.04, 0.26);
    headGroup.add(eye);
  }

  // Tiny pink nose
  const nose = new THREE.Mesh(A.sphereGeo, A.catMats.nosePink);
  nose.scale.set(0.08, 0.06, 0.06);
  nose.position.set(0, -0.04, 0.29);
  headGroup.add(nose);

  root.add(headGroup);

  // Curled tail pivot (sways gently!)
  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 0.24, -0.4);
  const tail1 = new THREE.Mesh(A.cylGeo, coatMat);
  tail1.scale.set(0.14, 0.52, 0.14);
  tail1.position.set(0, 0.16, -0.18);
  tail1.rotation.x = -0.82;
  tailPivot.add(tail1);

  const tail2 = new THREE.Mesh(A.cylGeo, coatMat);
  tail2.scale.set(0.12, 0.44, 0.12);
  tail2.position.set(0, 0.44, -0.34);
  tail2.rotation.x = -0.25;
  tailPivot.add(tail2);
  root.add(tailPivot);

  root.scale.setScalar(scale);
  return { group: root, headGroup, tailPivot };
}

/**
 * Builds the playful snowboarder-and-tree homage alcove:
 *   - Tall snow-dusted pine tree
 *   - Comedic low-poly snowboarder sitting sprawled in the snow against the trunk
 *   - Snowboard planted diagonally in a snowdrift right beside them
 *   - 3 orbiting golden cartoon stars hovering over their helmet
 *   - Cute wooden sign: "WATCH FOR TREES! 😅" + curious white cat watching!
 */
function buildTreeHomageAlcove(A, x, y, z, rotY) {
  const root = new THREE.Group();
  root.position.set(x, y, z);
  root.rotation.y = rotY;

  // Soft snowbank mound at the base
  const mound = new THREE.Mesh(A.sphereGeo, A.snowMat);
  mound.scale.set(5.4, 0.9, 4.8);
  mound.position.set(0, -0.1, 0);
  mound.receiveShadow = true;
  root.add(mound);

  // Hero pine tree (pushed back & skirt raised so the snowboarder's dizzy stars are 100% visible!)
  const treeZ = -1.65;
  const trunk = new THREE.Mesh(A.cylGeo, A.woodMat);
  trunk.scale.set(0.85, 4.0, 0.85);
  trunk.position.set(0, 1.9, treeZ);
  trunk.castShadow = true;
  root.add(trunk);

  const tiers = [
    { y: 3.9, r: 3.2, h: 2.6 },
    { y: 5.5, r: 2.6, h: 2.4 },
    { y: 7.0, r: 1.95, h: 2.2 },
    { y: 8.3, r: 1.25, h: 1.8 },
  ];
  for (const t of tiers) {
    const foliage = new THREE.Mesh(A.coneGeo, A.pineMat);
    foliage.scale.set(t.r, t.h, t.r);
    foliage.position.set(0, t.y, treeZ);
    foliage.castShadow = true;
    root.add(foliage);

    const cap = new THREE.Mesh(A.coneGeo, A.snowMat);
    cap.scale.set(t.r * 0.72, t.h * 0.42, t.r * 0.72);
    cap.position.set(0, t.y + t.h * 0.30, treeZ);
    root.add(cap);
  }

  // Comedic low-poly snowboarder sitting sprawled against the trunk (facing toward trail!)
  const rider = new THREE.Group();
  rider.position.set(0, 0.25, 0.55);

  const jacketMat = new THREE.MeshStandardMaterial({ color: 0xff6ea8, roughness: 0.62 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x26314a, roughness: 0.72 });
  const helmetMat = new THREE.MeshStandardMaterial({ color: 0xf4f7fc, roughness: 0.32 });
  const gogglesMat = new THREE.MeshStandardMaterial({ color: 0x38e8ff, emissive: 0x157ca8, emissiveIntensity: 0.5, roughness: 0.2 });
  const boardMat = new THREE.MeshStandardMaterial({ color: 0xc084fc, emissive: 0x3b1764, emissiveIntensity: 0.25, roughness: 0.35 });

  // Torso slumped slightly back against tree trunk
  const torso = new THREE.Mesh(A.boxGeo, jacketMat);
  torso.scale.set(0.68, 0.78, 0.42);
  torso.position.set(0, 0.52, -0.05);
  torso.rotation.x = -0.32;
  torso.castShadow = true;
  rider.add(torso);

  // Legs splayed out in a comedic V in the snow
  for (const s of [-1, 1]) {
    const leg = new THREE.Mesh(A.boxGeo, pantsMat);
    leg.scale.set(0.26, 0.26, 0.88);
    leg.position.set(s * 0.32, 0.16, 0.46);
    leg.rotation.y = s * 0.44;
    leg.rotation.x = 0.08;
    rider.add(leg);

    const boot = new THREE.Mesh(A.boxGeo, A.ironMat);
    boot.scale.set(0.24, 0.24, 0.32);
    boot.position.set(s * 0.54, 0.2, 0.82);
    boot.rotation.y = s * 0.44;
    rider.add(boot);
  }

  // One arm resting in snow, one arm raised rubbing helmet!
  const armL = new THREE.Mesh(A.boxGeo, jacketMat);
  armL.scale.set(0.22, 0.62, 0.22);
  armL.position.set(-0.46, 0.42, 0.12);
  armL.rotation.z = 0.58;
  rider.add(armL);

  const armR = new THREE.Mesh(A.boxGeo, jacketMat);
  armR.scale.set(0.22, 0.62, 0.22);
  armR.position.set(0.42, 0.86, 0.12);
  armR.rotation.z = 0.72;
  armR.rotation.x = -0.3;
  rider.add(armR);

  // Tilted helmet + glowing goggles
  const head = new THREE.Mesh(A.sphereGeo, helmetMat);
  head.scale.set(0.54, 0.52, 0.54);
  head.position.set(0.04, 1.06, 0.02);
  head.rotation.z = -0.22;
  rider.add(head);

  const gog = new THREE.Mesh(A.boxGeo, gogglesMat);
  gog.scale.set(0.42, 0.16, 0.16);
  gog.position.set(0.04, 1.09, 0.25);
  gog.rotation.z = -0.22;
  rider.add(gog);

  // Orbiting golden cartoon dizzy stars above helmet!
  const starsPivot = new THREE.Group();
  starsPivot.position.set(0.04, 1.56, 0.04);
  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2;
    const star = new THREE.Mesh(A.starGeo, A.neonGoldMat);
    star.position.set(Math.cos(ang) * 0.52, Math.sin(ang * 2) * 0.08, Math.sin(ang) * 0.52);
    starsPivot.add(star);
  }
  rider.add(starsPivot);
  root.add(rider);

  // Snowboard stuck upright diagonally in snowbank right beside them!
  const board = new THREE.Mesh(A.boxGeo, boardMat);
  board.scale.set(0.54, 2.05, 0.09);
  board.position.set(-1.55, 0.92, 0.55);
  board.rotation.set(0.18, 0.35, 0.28);
  board.castShadow = true;
  root.add(board);

  // Curious white cat sitting off to the right side looking concerned at the snowboarder!
  const cat = buildCatMesh(A, 'white', 1.15);
  cat.group.position.set(2.95, 0.12, 0.25);
  cat.group.rotation.y = -1.45;
  root.add(cat.group);

  return { group: root, starsPivot, cat };
}

/**
 * Builds an adorable low-poly skating couple holding hands on the ice trail!
 */
function buildSkatingCoupleMesh(A, coatA, coatB, scarfA, scarfB, showHeart = true) {
  const root = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xf7d2bc, roughness: 0.72 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x242c44, roughness: 0.76 });
  const matCoatA = new THREE.MeshStandardMaterial({ color: coatA, roughness: 0.65 });
  const matCoatB = new THREE.MeshStandardMaterial({ color: coatB, roughness: 0.65 });
  const matScarfA = new THREE.MeshStandardMaterial({ color: scarfA, roughness: 0.72 });
  const matScarfB = new THREE.MeshStandardMaterial({ color: scarfB, roughness: 0.72 });

  const makeSkater = (side, coatMat, scarfMat, heightScale) => {
    const g = new THREE.Group();
    g.position.set(side * 0.56, 0, 0);
    g.scale.setScalar(heightScale);

    // Legs + skates (animated stride!)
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

    // Cozy winter coat torso + scarf
    const torso = new THREE.Mesh(A.boxGeo, coatMat);
    torso.scale.set(0.56, 0.76, 0.36);
    torso.position.set(0, 1.16, 0);
    torso.castShadow = true;
    g.add(torso);

    const scarf = new THREE.Mesh(A.cylGeo, scarfMat);
    scarf.scale.set(0.46, 0.16, 0.44);
    scarf.position.set(0, 1.56, 0);
    g.add(scarf);

    // Head + knit beanie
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

    // Inner arm reaching inward to hold partner's hand!
    const innerArm = new THREE.Mesh(A.boxGeo, coatMat);
    innerArm.scale.set(0.16, 0.56, 0.16);
    innerArm.position.set(-side * 0.34, 1.18, 0.04);
    innerArm.rotation.z = -side * 0.55;
    g.add(innerArm);

    // Outer arm swinging gently
    const outerArm = new THREE.Mesh(A.boxGeo, coatMat);
    outerArm.scale.set(0.16, 0.54, 0.16);
    outerArm.position.set(side * 0.35, 1.18, 0);
    outerArm.rotation.z = side * 0.22;
    g.add(outerArm);

    return { group: g, legs };
  };

  const sL = makeSkater(-1, matCoatA, matScarfA, 1.02);
  const sR = makeSkater(1, matCoatB, matScarfB, 0.96);
  root.add(sL.group, sR.group);

  let floatHeart = null;
  if (showHeart) {
    floatHeart = new THREE.Mesh(A.miniHeartGeo, A.neonPinkMat);
    floatHeart.scale.setScalar(0.75);
    floatHeart.position.set(0, 2.48, 0);
    root.add(floatHeart);
  }

  return { group: root, legsL: sL.legs, legsR: sR.legs, floatHeart };
}

/**
 * Builds the entire 840m Secret Twilight Cityscape x Mountain Scenic Level!
 * Returns a controller handle `{ finishZ, update(dt, time), triggerCelebration(), dispose() }`.
 */
export function buildSecretScenicChunk(course, ch) {
  const { zStart, zEnd } = ch;
  const A = getScenicAssets();
  const T = course.terrain;
  const bc = makeBandCollector(140);
  const animatedCats = [];
  const skatingCouples = [];
  const floatingLanterns = [];
  const pulsingNeonMats = [A.neonPinkMat, A.fairyPinkMat, A.heroSignMat, A.finaleSignMat];
  let dizzyStarsPivot = null;
  const liveGroups = [];

  const totalLen = Math.max(400, zStart - zEnd);
  const finishZ = zStart - (totalLen - 45);

  const rand = (k) => {
    const s = Math.sin(777.3 + k * 53.7) * 43758.5453;
    return s - Math.floor(s);
  };

  // Gentle, ultra-wide sweeping alpine boulevard centerline
  const boulevardX = (z) => {
    const d = Math.max(0, zStart - z);
    const sway = Math.sin(d * 0.0085) * 4.5 + Math.sin(d * 0.017 + 0.9) * 1.8;
    return T.getValleyCenterX(z) + sway;
  };
  const boulevardRot = (z) => {
    const dx = boulevardX(z - 10) - boulevardX(z + 10);
    return Math.atan2(-dx, 20);
  };

  // Smooth groomed snow ribbon down the entire boulevard so the scenic path reads warmly
  const ribbonWaypoints = [];
  for (let d = 0; d <= totalLen; d += 22) {
    const z = zStart - d;
    ribbonWaypoints.push({ x: boulevardX(z), z, halfWidth: 12.5 });
  }
  course._addTrailRibbon(ribbonWaypoints, 8.2);

  // Helper: add a rose & alpine flower planter box!
  const addRosePlanter = (x, z, rotY, seed, withObstacle = false) => {
    const y = T.getHeight(x, z);
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const toW = (lx, ly, lz) => [
      x + lx * cosY - lz * sinY,
      y + ly,
      z - lx * sinY - lz * cosY,
    ];

    // Timber planter box + dark soil + snow rim
    bc.addBox(x, y + 0.42, z, 2.8, 0.85, 1.35, rotY, A.planterMat, { cast: true, recv: true });
    bc.addBox(x, y + 0.86, z, 2.95, 0.14, 1.5, rotY, A.snowMat, { recv: true });
    bc.addBox(x, y + 0.82, z, 2.55, 0.1, 1.15, rotY, A.soilMat, { recv: true });

    // Lush emerald rose foliage mounds
    for (let i = -2; i <= 2; i++) {
      const lx = i * 0.48;
      const lz = (rand(seed + i * 3) - 0.5) * 0.38;
      const [fx, fy, fz] = toW(lx, 1.06 + rand(seed + i) * 0.16, lz);
      bc.addGeo(A.sphereGeo, fx, fy, fz, 0.72, 0.55, 0.68, rotY, A.leafMat);
    }

    // Vibrant 3D crimson & blush-pink roses + accent tulips/daisies!
    const bloomMats = [A.roseRedMat, A.rosePinkMat, A.roseRedMat, A.flowerLavMat, A.flowerGoldMat];
    for (let i = 0; i < 9; i++) {
      const lx = -1.05 + (i / 8) * 2.1 + (rand(seed + 20 + i) - 0.5) * 0.22;
      const lz = (rand(seed + 40 + i) - 0.5) * 0.65;
      const h = 1.24 + rand(seed + 60 + i) * 0.34;
      const [rx, ry, rz] = toW(lx, h, lz);
      const bMat = bloomMats[i % bloomMats.length];
      // Stem
      bc.addGeo(A.cylGeo, rx, ry - 0.18, rz, 0.05, 0.36, 0.05, rotY, A.leafMat);
      // Layered rose petals
      bc.addGeo(A.sphereGeo, rx, ry, rz, 0.28, 0.24, 0.28, rotY + i, bMat);
      bc.addGeo(A.sphereGeo, rx, ry + 0.08, rz, 0.16, 0.15, 0.16, rotY + i * 2, bMat);
    }

    if (withObstacle) {
      course.obstacles.push({ x, y, z, radius: 1.5, height: 1.6, type: 'planter', mesh: null });
    }
  };

  // Helper: add a frosted blush-pink cherry blossom tree OR snowy alpine pine!
  const addScenicTree = (x, z, scale, isBlossom, seed) => {
    const y = T.getHeight(x, z);
    // Warm trunk
    bc.addGeo(A.cylGeo, x, y + 1.5 * scale, z, 0.45 * scale, 3.1 * scale, 0.45 * scale, 0, A.woodMat, { cast: true });
    if (isBlossom) {
      // Dreamy cloud-like frosted blush-pink cherry blossom canopy!
      const puffs = [
        [0, 3.6, 0, 2.7, 2.0, 2.7, A.blossomMat],
        [-1.1, 3.1, 0.7, 2.0, 1.5, 2.0, A.blossomLightMat],
        [1.1, 3.2, -0.5, 2.1, 1.6, 2.1, A.blossomMat],
        [0.2, 4.3, 0.3, 1.9, 1.3, 1.9, A.snowMat],
      ];
      for (let i = 0; i < puffs.length; i++) {
        const [px, py, pz, sx, sy, sz, mat] = puffs[i];
        bc.addGeo(
          A.sphereGeo,
          x + px * scale,
          y + py * scale,
          z + pz * scale,
          sx * scale,
          sy * scale,
          sz * scale,
          seed + i,
          mat,
          { cast: i === 0 }
        );
      }
    } else {
      const tiers = [
        { oy: 2.5, r: 2.9, h: 2.4 },
        { oy: 4.1, r: 2.3, h: 2.2 },
        { oy: 5.5, r: 1.6, h: 1.9 },
      ];
      for (const t of tiers) {
        bc.addGeo(A.coneGeo, x, y + t.oy * scale, z, t.r * scale, t.h * scale, t.r * scale, seed, A.pineMat, { cast: true });
        bc.addGeo(A.coneGeo, x, y + (t.oy + t.h * 0.32) * scale, z, t.r * 0.7 * scale, t.h * 0.42 * scale, t.r * 0.7 * scale, seed, A.snowMat);
      }
    }
    course.obstacles.push({ x, y, z, radius: 0.9 * scale, height: 4.5 * scale, type: 'tree', mesh: null });
  };

  // Helper: add vintage lamp post with glowing mini heart medallion!
  const addHeartLamp = (x, z, rotY) => {
    const y = T.getHeight(x, z);
    bc.addGeo(A.cylGeo, x, y + 0.35, z, 0.48, 0.7, 0.48, rotY, A.ironMat);
    bc.addGeo(A.cylGeo, x, y + 2.8, z, 0.16, 4.8, 0.16, rotY, A.ironMat);
    bc.addGeo(A.lampGlobeGeo, x, y + 5.25, z, 1.15, 1.35, 1.15, rotY, A.lampGlowMat);
    bc.addGeo(A.cylGeo, x, y + 5.75, z, 0.72, 0.14, 0.72, rotY, A.ironMat);
    bc.addGeo(A.miniHeartGeo, x, y + 4.35, z, 0.75, 0.75, 0.75, rotY, A.neonPinkMat);
  };

  // Helper: add wooden park bench
  const addBench = (x, z, rotY) => {
    const y = T.getHeight(x, z);
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const toW = (lx, ly, lz) => [x + lx * cosY - lz * sinY, y + ly, z - lx * sinY - lz * cosY];
    bc.addBox(...toW(0, 0.56, 0), 2.8, 0.14, 0.72, rotY, A.woodMat, { cast: true });
    bc.addBox(...toW(0, 0.96, -0.3), 2.8, 0.46, 0.12, rotY, A.woodMat, { cast: true }, -0.18);
    for (const s of [-1.1, 1.1]) {
      bc.addBox(...toW(s, 0.28, 0), 0.12, 0.56, 0.64, rotY, A.ironMat);
    }
    return y + 0.64;
  };

  // Helper: add snow-roofed alpine-city townhome with warm & rose glowing windows!
  const addTownhome = (x, z, rotY, seed, storeSignMat = null) => {
    const y = T.getHeight(x, z);
    const w = 8.4 + rand(seed) * 3.8;
    const d = 8.8 + rand(seed + 1) * 3.2;
    const floors = 2 + Math.floor(rand(seed + 2) * 3); // 2..4 stories
    const h = floors * 3.4 + 2.4;
    const mat = A.buildingMats[Math.floor(rand(seed + 3) * A.buildingMats.length)];

    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const toW = (lx, ly, lz) => [x + lx * cosY - lz * sinY, y + ly, z - lx * sinY - lz * cosY];

    // Foundation + main building body + snowy cornice + pitched snow roof
    bc.addBox(...toW(0, -1.8, 0), w + 0.5, 4.0, d + 0.5, rotY, A.concreteMat);
    bc.addBox(...toW(0, h * 0.5, 0), w, h, d, rotY, mat, { cast: true, recv: true });
    bc.addBox(...toW(0, h + 0.22, 0), w + 0.7, 0.48, d + 0.7, rotY, A.snowMat);
    bc.addGeo(A.roofPrismGeo, ...toW(0, h + 2.0, 0), w * 1.06, 3.2, d * 1.06, rotY, A.snowMat);

    // Glowing cozy windows facing BOTH the boulevard AND the uphill approach so buildings glow from every angle!
    const cols = Math.max(2, Math.floor(w / 2.8));
    const sideCols = Math.max(2, Math.floor(d / 3.0));
    for (let fl = 0; fl < floors; fl++) {
      const wy = 2.4 + fl * 3.3;
      for (let c = 0; c < cols; c++) {
        const wx = -w * 0.32 + (cols > 1 ? (c / (cols - 1)) * w * 0.64 : 0);
        const roll = rand(seed + 10 + fl * 7 + c);
        const wMat = roll < 0.62 ? A.windowGlowMat : roll < 0.82 ? A.windowRoseMat : A.windowDarkMat;
        bc.addBox(...toW(wx, wy, d * 0.5 + 0.08), 1.25, 1.65, 0.14, rotY, wMat);
        bc.addBox(...toW(wx, wy - 0.92, d * 0.5 + 0.14), 1.48, 0.16, 0.24, rotY, A.snowMat);
      }
      for (const sideX of [-1, 1]) {
        for (let c = 0; c < sideCols; c++) {
          const wz = -d * 0.30 + (sideCols > 1 ? (c / (sideCols - 1)) * d * 0.60 : 0);
          const roll = rand(seed + 90 + fl * 11 + c * 3 + sideX);
          const wMat = roll < 0.60 ? A.windowGlowMat : roll < 0.80 ? A.windowRoseMat : A.windowDarkMat;
          bc.addBox(...toW(sideX * (w * 0.5 + 0.08), wy, wz), 0.14, 1.65, 1.25, rotY, wMat);
          bc.addBox(...toW(sideX * (w * 0.5 + 0.14), wy - 0.92, wz), 0.24, 0.16, 1.48, rotY, A.snowMat);
        }
      }
    }

    // Optional cute glowing neon café / flower shop storefront sign!
    if (storeSignMat) {
      const signGroup = new THREE.Group();
      const [sx, sy, sz] = toW(0, 4.2, d * 0.5 + 0.42);
      const panel = new THREE.Mesh(new THREE.BoxGeometry(6.2, 2.4, 0.24), storeSignMat);
      panel.position.set(sx, sy, sz);
      panel.rotation.y = rotY;
      signGroup.add(panel);
      course.scene.add(signGroup);
      liveGroups.push(signGroup);
      course.decorations.push({ z, mesh: signGroup });
    }
  };

  // Helper: add overhead fairy string lights crisscrossing the boulevard!
  const addFairyLightSpan = (z, halfSpan = 16.5) => {
    const cx = boulevardX(z);
    const rot = boulevardRot(z);
    const cosY = Math.cos(rot);
    const sinY = Math.sin(rot);
    const yL = T.getHeight(cx - halfSpan * cosY, z + halfSpan * sinY);
    const yR = T.getHeight(cx + halfSpan * cosY, z - halfSpan * sinY);
    const baseH = Math.max(yL, yR) + 8.6;

    // Support poles on both sides
    for (const s of [-1, 1]) {
      const px = cx + s * halfSpan * cosY;
      const pz = z - s * halfSpan * sinY;
      const py = T.getHeight(px, pz);
      bc.addGeo(A.cylGeo, px, py + 4.6, pz, 0.22, 9.4, 0.22, rot, A.ironMat);
    }

    // Catenary string of alternating warm-gold & blush-pink fairy bulbs!
    const bulbCount = 15;
    for (let i = 0; i < bulbCount; i++) {
      const t = i / (bulbCount - 1);
      const lx = (t - 0.5) * halfSpan * 2;
      const sag = Math.sin(t * Math.PI) * 1.9;
      const bx = cx + lx * cosY;
      const bz = z - lx * sinY;
      const by = baseH - sag;
      bc.addGeo(A.sphereGeo, bx, by, bz, 0.34, 0.34, 0.34, 0, i % 2 === 0 ? A.fairyGoldMat : A.fairyPinkMat);
    }
  };

  // Helper: add a glowing 3D Neon Heart Archway (collectible ring bonus with gentle sparkle!)
  const addHeartRing = (x, y, z, rotY = 0) => {
    const mesh = new THREE.Mesh(A.heartArchGeo, A.neonPinkMat);
    mesh.position.set(x, y, z);
    mesh.rotation.y = rotY;
    course.scene.add(mesh);
    course.rings.push({ x, y, z, radius: 5.8, collected: false, isHeart: true, baseY: y, mesh });
  };

  // Helper: build a giant glowing grindable Heart-Shaped Rail (two symmetrical sweeping lobes!)
  const addHeartShapedRail = (dStart, length = 30, halfWidth = 7.4) => {
    const z0 = zStart - dStart;
    const x0 = boulevardX(z0 - length * 0.5);
    const rotY = boulevardRot(z0 - length * 0.5);
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const railHeight = 1.12;
    const group = new THREE.Group();

    const makeLobePoints = (side) => {
      const segs = 28;
      const pts = [];
      for (let i = 0; i <= segs; i++) {
        // Parametric half-heart: t=0 at top center cleft (u=0), sweeps wide out around cheek, converges at bottom tip (u=length)
        const s = i / segs;
        const theta = s * Math.PI; // 0 (top cleft) -> PI (bottom tip)
        // Classic heart profile mapped so theta=0 is top dip, theta=PI is pointed downhill tip
        const hx = Math.pow(Math.sin(theta), 3) * halfWidth * side;
        const rawY =
          13 * Math.cos(theta) -
          5 * Math.cos(2 * theta) -
          2 * Math.cos(3 * theta) -
          Math.cos(4 * theta);
        // Normalize rawY from [max ~12 .. min -17] to [0 .. 1] monotonically downhill!
        // Subtle monotonic curve keeps forward tangent clean so grinding never stalls or reverses.
        const tRaw = (12 - rawY) / 29;
        const u = Math.max(0, Math.min(1, s * 0.48 + tRaw * 0.52)) * length;
        const wx = x0 + hx * cosY - u * sinY;
        const wz = z0 - hx * sinY - u * cosY;
        const wy = T.getHeight(wx, wz) + railHeight;
        pts.push(new THREE.Vector3(wx, wy, wz));
      }
      return pts;
    };

    const registerRailBranch = (pts) => {
      const curve = new THREE.CatmullRomCurve3(pts);
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 36, 0.22, 8, false), A.neonPinkMat);
      tube.castShadow = true;
      group.add(tube);

      // Subtle glowing inner gold highlight bar beneath the neon pink tube
      const glowPts = pts.map((p) => new THREE.Vector3(p.x, p.y - 0.14, p.z));
      const glowCurve = new THREE.CatmullRomCurve3(glowPts);
      group.add(new THREE.Mesh(new THREE.TubeGeometry(glowCurve, 28, 0.1, 6, false), A.neonGoldMat));

      // Grounded support legs spaced evenly around the heart arc
      for (let i = 0; i < pts.length; i += 5) {
        const p = pts[i];
        const gy = T.getHeight(p.x, p.z);
        const legH = Math.max(0.3, p.y - gy);
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, legH, 6), A.ironMat);
        leg.position.set(p.x, gy + legH * 0.5, p.z);
        group.add(leg);
      }

      let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
      for (const p of pts) {
        if (p.x < minX) minX = p.x;
        if (p.x > maxX) maxX = p.x;
        if (p.z < minZ) minZ = p.z;
        if (p.z > maxZ) maxZ = p.z;
      }

      const segData = [];
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        const dVec = new THREE.Vector3().subVectors(b, a);
        const len = dVec.length() || 1;
        const tangent = dVec.clone().divideScalar(len);
        const segYaw = Math.atan2(-tangent.x, -tangent.z);
        const right = new THREE.Vector3(Math.cos(segYaw), 0, -Math.sin(segYaw));
        const normal = new THREE.Vector3().crossVectors(right, tangent).normalize();
        if (normal.y < 0) normal.negate();
        segData.push({ a, b, tangent, normal, rotY: segYaw });
      }

      const firstSeg = segData[0];
      const lastSeg = segData[segData.length - 1];
      const enLen = Math.hypot(firstSeg.tangent.x, firstSeg.tangent.z) || 1;
      const exLen = Math.hypot(lastSeg.tangent.x, lastSeg.tangent.z) || 1;

      course.rails.push({
        type: 'steel',
        shape: 'heart_rail',
        label: '♥ HEART RAIL',
        pointsMult: 1.65,
        latCapture: 1.75,
        x: x0,
        z: z0,
        minX: minX - 2.6,
        maxX: maxX + 2.6,
        endZ: minZ,
        maxZ,
        clearMinX: minX - 8,
        clearMaxX: maxX + 8,
        clearMinZ: minZ - 16,
        clearMaxZ: maxZ + 12,
        entryPt: pts[0],
        entryDirX: firstSeg.tangent.x / enLen,
        entryDirZ: firstSeg.tangent.z / enLen,
        entryRunwayLen: 14,
        exitPt: pts[pts.length - 1],
        exitDirX: lastSeg.tangent.x / exLen,
        exitDirZ: lastSeg.tangent.z / exLen,
        exitRunwayLen: 26,
        length,
        rotY,
        cosY,
        sinY,
        points: pts,
        segData,
        curve,
        mesh: group,
      });
    };

    registerRailBranch(makeLobePoints(-1));
    registerRailBranch(makeLobePoints(1));

    // Gentle snow glow pad marking the heart cleft entry so it's super easy to line up & grind!
    const entryY = T.getHeight(x0, z0);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.16, 4.2), A.neonPinkMat);
    pad.position.set(x0, entryY + 0.08, z0 + 1.4);
    pad.rotation.y = rotY;
    group.add(pad);

    course.scene.add(group);
    liveGroups.push(group);
    course.decorations.push({ z: z0 - length, mesh: group });
  };

  // Helper: place an animated cat into the scene
  const placeCat = (x, y, z, rotY, coat, scale = 1.15, phase = 0) => {
    const c = buildCatMesh(A, coat, scale);
    c.group.position.set(x, y, z);
    c.group.rotation.y = rotY;
    course.scene.add(c.group);
    liveGroups.push(c.group);
    course.decorations.push({ z, mesh: c.group });
    animatedCats.push({ ...c, phase });
  };

  // =========================================================================
  // 1. CONTINUOUS BOULEVARD STREETSCAPE: Townhomes, Blossoms, Lamps, Roses, Fairy Lights
  // =========================================================================
  for (let d = 28; d <= totalLen - 75; d += 36) {
    const z = zStart - d;
    const cx = boulevardX(z);
    const rot = boulevardRot(z);
    const cosY = Math.cos(rot);
    const sinY = Math.sin(rot);

    // Overhead fairy string lights every ~72m
    if (d % 72 < 36) {
      addFairyLightSpan(z, 17.5);
    }

    // Vintage glowing heart-lamps & lush rose planters lining both edges of the boulevard!
    for (const s of [-1, 1]) {
      // Keep tree homage alcove (d ~ 450..532, right), skating trail 1 (d ~ 540..716, right),
      // gazebo (d ~ 750..805, left), & skating trail 2 (d ~ 815..995, left) open and clear!
      const inAlcove = s > 0 && d >= 450 && d <= 532;
      const inSkating1 = s > 0 && d >= 540 && d <= 716;
      const inGazebo = s < 0 && d >= 750 && d <= 805;
      const inSkating2 = s < 0 && d >= 815 && d <= 995;
      const skip = inAlcove || inSkating1 || inGazebo || inSkating2;

      const lx = cx + s * 14.5 * cosY;
      const lz = z - s * 14.5 * sinY;
      if (!skip) {
        addHeartLamp(lx, lz, rot);
        addRosePlanter(
          cx + s * 12.6 * cosY,
          z - s * 12.6 * sinY - 5.5,
          rot + s * 0.08,
          d * 1.7 + s * 19,
          false
        );
      }

      // Snow-roofed brick/brownstone townhomes & alpine chalets flanking the avenue!
      if (!skip && d % 72 < 36) {
        const bx = cx + s * 24.5 * cosY;
        const bz = z - s * 24.5 * sinY;
        const faceRot = rot - s * (Math.PI * 0.5);
        let signMat = null;
        if (s < 0 && Math.abs(d - 100) < 22) signMat = A.catCafeMat;
        if (s > 0 && Math.abs(d - 316) < 22) signMat = A.flowerShopMat;
        addTownhome(bx, bz, faceRot, d * 3.1 + s * 11, signMat);
      }

      // Frosted blush-pink cherry blossom trees + snowy alpine evergreens framing the avenue!
      if (!skip) {
        const tx = cx + s * (17.5 + rand(d + s * 5) * 4.5) * cosY;
        const tz = z - s * (17.5 + rand(d + s * 5) * 4.5) * sinY - 12;
        const isBlossom = rand(d * 2.3 + s) > 0.42;
        addScenicTree(tx, tz, 0.98 + rand(d + s * 13) * 0.62, isBlossom, d + s);

        // Second closer companion tree between townhomes for rich alternating pink & pine canopy
        const tx2 = cx + s * (19.5 + rand(d * 1.9 + s * 7) * 5.0) * cosY;
        const tz2 = z - s * (19.5 + rand(d * 1.9 + s * 7) * 5.0) * sinY - 26;
        addScenicTree(tx2, tz2, 0.9 + rand(d * 2.7 + s) * 0.7, !isBlossom, d * 3 + s);
      }

      // Deep enchanted hillside forest belt behind the townhomes & skating trails (pink blossoms + tall snowy pines!)
      const minDeepOff = inSkating1 || inSkating2 ? 27.0 : 29.0;
      for (let layer = 0; layer < 2; layer++) {
        const dOff = d + layer * 16 + rand(d * 3.1 + layer * 17 + s) * 8;
        const zF = zStart - dOff;
        if (zF < zEnd + 18) continue;
        const cF = boulevardX(zF);
        const offX = minDeepOff + layer * 13 + rand(d * 4.3 + layer * 11 + s) * 14;
        const txF = cF + s * offX;
        const isBlossomF = rand(d * 5.7 + layer * 19 + s) > 0.52;
        const scF = 1.0 + rand(d * 6.9 + layer * 23 + s) * 0.85;
        addScenicTree(txF, zF, scF, isBlossomF, dOff + layer * 97 + s);
      }
    }

    // Floating warm sky lanterns rising softly along both flanks!
    for (const s of [-1, 1]) {
      const lanX = cx + s * (13 + rand(d * 5 + s) * 14);
      const lanZ = z - rand(d * 7 + s) * 20;
      const baseY = T.getHeight(lanX, lanZ) + 7.5 + rand(d * 9 + s) * 14;
      const lan = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.34, 0.85, 6),
        s > 0 ? A.fairyGoldMat : A.fairyPinkMat
      );
      lan.position.set(lanX, baseY, lanZ);
      course.scene.add(lan);
      liveGroups.push(lan);
      course.decorations.push({ z: lanZ, mesh: lan });
      floatingLanterns.push({
        mesh: lan,
        baseX: lanX,
        baseY,
        phase: rand(d * 11 + s) * Math.PI * 2,
        speed: 0.45 + rand(d * 13 + s) * 0.35,
      });
    }
  }

  // =========================================================================
  // 2. COZY CATS ALONG THE BOULEVARD + FIRST OPTIONAL TERRACED STAIRCASE
  // =========================================================================
  {
    // Bench + orange cat right outside Meow Cafe (d ~ 105) + extra welcoming cats!
    const zCat1 = zStart - 106;
    const xCat1 = boulevardX(zCat1) - 11.4;
    const rCat1 = boulevardRot(zCat1) + Math.PI * 0.42;
    const seatY = addBench(xCat1, zCat1, rCat1);
    placeCat(xCat1, seatY, zCat1, rCat1, 'orange', 1.25, 0.4);
    placeCat(xCat1 + 1.8, T.getHeight(xCat1 + 1.8, zCat1 + 2.4), zCat1 + 2.4, 0.7, 'white', 1.12, 1.1);
    placeCat(xCat1 + 1.2, T.getHeight(xCat1 + 1.2, zCat1 - 2.6), zCat1 - 2.6, 0.5, 'grey', 1.05, 2.7);

    // Extra greeting cats near the start of the boulevard (d ~ 52)
    const zGreet = zStart - 52;
    const xGreet = boulevardX(zGreet);
    placeCat(xGreet - 9.8, T.getHeight(xGreet - 9.8, zGreet), zGreet, 0.65, 'tux', 1.2, 0.8);
    placeCat(xGreet + 9.8, T.getHeight(xGreet + 9.8, zGreet - 2), zGreet - 2, -0.65, 'orange', 1.2, 2.1);

    // Tuxedo cat + white buddy sitting next to rose planters across the street (d ~ 162)
    const zCat2 = zStart - 162;
    const xCat2 = boulevardX(zCat2) + 11.2;
    placeCat(xCat2, T.getHeight(xCat2, zCat2), zCat2, -0.85, 'tux', 1.25, 1.9);
    placeCat(xCat2 - 2.0, T.getHeight(xCat2 - 2.0, zCat2 - 3.2), zCat2 - 3.2, -0.55, 'orange', 1.1, 3.4);
  }

  // =========================================================================
  // 3. HERO "JORDYN ♥" GLOWING NEON SIGN OVERPASS (d = 228m) + HEART ARCH JUMP!
  // =========================================================================
  {
    const zHero = zStart - 228;
    const xHero = boulevardX(zHero);
    const yHero = T.getHeight(xHero, zHero);
    const rotHero = boulevardRot(zHero);
    const cosY = Math.cos(rotHero);
    const sinY = Math.sin(rotHero);

    const heroGroup = new THREE.Group();
    heroGroup.position.set(xHero, yHero, zHero);
    heroGroup.rotation.y = rotHero;

    // Twin ornate wrought-iron alpine archway pillars (12.5m wide clear span!)
    const halfSpan = 12.2;
    for (const s of [-1, 1]) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.95, 13.8, 0.95), A.ironMat);
      pillar.position.set(s * halfSpan, 6.4, 0);
      pillar.castShadow = true;
      heroGroup.add(pillar);

      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.28, 12.2, 1.05), A.neonPinkMat);
      strip.position.set(s * (halfSpan - 0.38), 6.4, 0);
      heroGroup.add(strip);

      // Decorative glowing hearts perched on top of each pillar!
      const topHeart = new THREE.Mesh(A.miniHeartGeo, A.neonGoldMat);
      topHeart.scale.setScalar(1.9);
      topHeart.position.set(s * halfSpan, 14.3, 0);
      heroGroup.add(topHeart);
    }

    // Overhead bridge truss
    const beam = new THREE.Mesh(new THREE.BoxGeometry(halfSpan * 2 + 1.2, 0.75, 0.9), A.ironMat);
    beam.position.set(0, 8.6, 0);
    heroGroup.add(beam);

    // Giant Glowing "JORDYN ♥" Neon Marquee Panel!
    const marquee = new THREE.Mesh(new THREE.BoxGeometry(17.8, 6.2, 0.55), A.heroSignMat);
    marquee.position.set(0, 12.0, 0);
    heroGroup.add(marquee);

    // Glowing pink neon top & bottom trim bars
    for (const ty of [8.75, 15.25]) {
      const tube = new THREE.Mesh(new THREE.BoxGeometry(18.2, 0.24, 0.72), A.neonPinkMat);
      tube.position.set(0, ty, 0);
      heroGroup.add(tube);
    }

    course.scene.add(heroGroup);
    liveGroups.push(heroGroup);
    course.decorations.push({ z: zHero, mesh: heroGroup });

    // Rose planter beds flanking both pillars + twin cats beneath the hero sign!
    addRosePlanter(xHero - halfSpan * cosY + 2.4 * cosY, zHero + halfSpan * sinY - 2.4 * sinY + 2.5, rotHero, 301);
    addRosePlanter(xHero + halfSpan * cosY - 2.4 * cosY, zHero - halfSpan * sinY + 2.4 * sinY + 2.5, rotHero, 302);
    placeCat(xHero - 9.4, T.getHeight(xHero - 9.4, zHero + 4.2), zHero + 4.2, 0.5, 'white', 1.22, 0.6);
    placeCat(xHero + 9.4, T.getHeight(xHero + 9.4, zHero + 4.2), zHero + 4.2, -0.5, 'orange', 1.22, 1.8);

    // Gentle wide scenic kicker + Giant Glowing Neon Heart Archway right after! (d = 270)
    const zKick = zStart - 266;
    const xKick = boulevardX(zKick);
    const rKick = boulevardRot(zKick);
    course._addRamp({
      type: 'kicker',
      x: xKick,
      z: zKick,
      length: 18,
      halfWidth: 8.5,
      peakHeight: 2.8,
      elevOffset: -0.25,
      rotY: rKick,
      lipLift: 0,
    });
    const zHeart1 = zKick - 28;
    const xHeart1 = boulevardX(zHeart1);
    addHeartRing(xHeart1, T.getHeight(xHeart1, zHeart1) + 5.8, zHeart1, boulevardRot(zHeart1));

    // Rose shop garden extra rose beds & trio of kitties (d = 324)
    const zRose = zStart - 324;
    const xRose = boulevardX(zRose) + 11.4;
    addRosePlanter(xRose, zRose, boulevardRot(zRose), 324);
    addRosePlanter(xRose, zRose - 4.2, boulevardRot(zRose), 325);
    placeCat(xRose - 1.2, T.getHeight(xRose - 1.2, zRose + 2.2), zRose + 2.2, -0.9, 'grey', 1.25, 3.1);
    placeCat(xRose - 1.6, T.getHeight(xRose - 1.6, zRose - 6.4), zRose - 6.4, -0.7, 'tux', 1.15, 4.2);
    placeCat(boulevardX(zRose) - 10.6, T.getHeight(boulevardX(zRose) - 10.6, zRose - 1.5), zRose - 1.5, 0.75, 'white', 1.18, 2.3);
  }

  // =========================================================================
  // 4. PLAYFUL SNOWBOARDER & TREE HOMAGE ALCOVE (d = 496m, right side spotlight!)
  //    + "WATCH FOR TREES!" sign at d = 454m (92m clear space after pink heart rail ends at 362m!)
  // =========================================================================
  {
    // Signature glowing Heart-Shaped Grind Rail down the boulevard center (d = 332..362m)
    addHeartShapedRail(332, 30, 7.2);

    const zSign = zStart - 454;
    const xSign = boulevardX(zSign) + 9.4;
    const ySign = T.getHeight(xSign, zSign);
    const signGroup = new THREE.Group();
    signGroup.position.set(xSign, ySign, zSign);
    signGroup.rotation.y = -0.28;

    const signPost = new THREE.Mesh(A.cylGeo, A.woodMat);
    signPost.scale.set(0.21, 3.2, 0.21);
    signPost.position.set(0, 1.55, 0);
    signPost.castShadow = true;
    signGroup.add(signPost);

    const signBoard = new THREE.Mesh(A.boxGeo, A.treeSignMat);
    signBoard.scale.set(3.64, 1.82, 0.18);
    signBoard.position.set(0, 3.05, 0.06);
    signBoard.castShadow = true;
    signGroup.add(signBoard);

    course.scene.add(signGroup);
    liveGroups.push(signGroup);
    course.decorations.push({ z: zSign, mesh: signGroup });
    // Little orange cat sitting right at the base of the warning sign!
    placeCat(xSign - 1.35, T.getHeight(xSign - 1.35, zSign + 0.9), zSign + 0.9, -0.55, 'orange', 1.18, 0.95);

    const zTree = zStart - 496;
    const cx = boulevardX(zTree);
    const xTree = cx + 9.2;
    const yTree = T.getHeight(xTree, zTree);
    // Angle slightly toward the incoming rider so the whole gag reads effortlessly!
    const alcove = buildTreeHomageAlcove(A, xTree, yTree, zTree, -0.45);
    course.scene.add(alcove.group);
    liveGroups.push(alcove.group);
    course.decorations.push({ z: zTree, mesh: alcove.group });
    dizzyStarsPivot = alcove.starsPivot;
    animatedCats.push({ ...alcove.cat, phase: 4.5 });
    // Second concerned cat sitting off to the left side of the tree, looking inward at the snowboarder!
    placeCat(xTree - 3.6, T.getHeight(xTree - 3.6, zTree - 0.6), zTree - 0.6, 1.35, 'grey', 1.15, 2.8);

    // Warm spotlight lamp illuminating the scene clearly in twilight (clean unobstructed front view!)
    addHeartLamp(xTree + 3.8, zTree + 3.2, -0.4);

    // Across on the left: frosted pink blossom cluster
    addScenicTree(cx - 12.5, zTree - 4, 1.35, true, 418);
  }

  // =========================================================================
  // 4B. REUSABLE TWILIGHT ICE SKATING TRAIL HELPER
  //     Used for Trail #1 (right side, d = 506..666m) AND Trail #2 (left side, d = 785..945m)!
  // =========================================================================
  const addSkatingTrail = (skateDStart, skateDEnd, trailSide = 1, seedPhase = 0) => {
    const skateLen = skateDEnd - skateDStart;
    const iceHalfW = 4.2;
    const skateOffsetX = (d) => trailSide * (13.8 + Math.sin((d - skateDStart) * 0.045) * 1.4);
    const skateCenterX = (d) => boulevardX(zStart - d) + skateOffsetX(d);

    // Smooth glistening frozen ice ribbon mesh hugging the mountain slope
    const segs = 40;
    const positions = [];
    const indices = [];
    for (let i = 0; i <= segs; i++) {
      const d = skateDStart + (i / segs) * skateLen;
      const z = zStart - d;
      const ix = skateCenterX(d);
      const yL = T.getHeight(ix - iceHalfW, z) + 0.18;
      const yR = T.getHeight(ix + iceHalfW, z) + 0.18;
      positions.push(ix - iceHalfW, yL, z, ix + iceHalfW, yR, z);
      if (i > 0) {
        const a = (i - 1) * 2;
        indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    }
    const iceGeo = new THREE.BufferGeometry();
    iceGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    iceGeo.setIndex(indices);
    iceGeo.computeVertexNormals();
    const iceMesh = new THREE.Mesh(iceGeo, A.iceTrailMat);
    iceMesh.receiveShadow = true;
    course.scene.add(iceMesh);
    liveGroups.push(iceMesh);
    course.decorations.push({ z: zStart - skateDEnd, mesh: iceMesh });

    // Low timber rink-side curbs, fairy-light posts & cozy lace-up benches along the skating trail!
    for (let d = skateDStart + 4; d <= skateDEnd - 4; d += 10) {
      const z = zStart - d;
      const ix = skateCenterX(d);
      const rot = boulevardRot(z);
      for (const side of [-1, 1]) {
        const bx = ix + side * (iceHalfW + 0.25);
        const by = T.getHeight(bx, z);
        bc.addBox(bx, by + 0.36, z, 0.34, 0.56, 10.2, rot, A.woodMat, { recv: true });
        bc.addBox(bx, by + 0.66, z, 0.42, 0.1, 10.2, rot, A.snowMat);
      }
      if ((d - skateDStart) % 30 < 10) {
        const ox = ix + trailSide * (iceHalfW + 1.1);
        addHeartLamp(ox, z, rot);
        // Overhead fairy lights spanning just the ice skating trail!
        const yPost = T.getHeight(ix, z) + 4.8;
        const innerX = ix - trailSide * (iceHalfW + 0.5);
        bc.addGeo(A.cylGeo, innerX, T.getHeight(innerX, z) + 2.5, z, 0.14, 5.0, 0.14, rot, A.ironMat);
        for (let b = 0; b < 7; b++) {
          const bt = b / 6;
          const lx = ix + (bt - 0.5) * (iceHalfW * 2 + 1.4);
          const sag = Math.sin(bt * Math.PI) * 0.7;
          bc.addGeo(A.sphereGeo, lx, yPost - sag, z, 0.24, 0.24, 0.24, 0, b % 2 === 0 ? A.fairyGoldMat : A.fairyPinkMat);
        }
      }
      if ((d - skateDStart) % 50 === 24) {
        addBench(ix + trailSide * (iceHalfW + 2.2), z, rot - trailSide * (Math.PI * 0.5));
        addScenicTree(ix + trailSide * (iceHalfW + 5.6), z - 3, 1.15, true, d + 77 + seedPhase * 10);
      }
    }

    // Glowing "⛸️ SKATING TRAIL" entrance sign angled clearly toward the snowboarder!
    const zSkSign = zStart - (skateDStart + 4);
    const xSkSign = skateCenterX(skateDStart + 4);
    const ySkSign = T.getHeight(xSkSign, zSkSign);
    const skSignGroup = new THREE.Group();
    skSignGroup.position.set(xSkSign, ySkSign, zSkSign);
    skSignGroup.rotation.y = -trailSide * 0.22;
    for (const s of [-2.4, 2.4]) {
      const post = new THREE.Mesh(A.cylGeo, A.ironMat);
      post.scale.set(0.18, 4.8, 0.18);
      post.position.set(s, 2.3, 0);
      skSignGroup.add(post);
    }
    const skBoard = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.1, 0.24), A.skateSignMat);
    skBoard.position.set(0, 4.3, 0);
    skSignGroup.add(skBoard);
    course.scene.add(skSignGroup);
    liveGroups.push(skSignGroup);
    course.decorations.push({ z: zSkSign, mesh: skSignGroup });

    // Two cute cats perched on the snow edge watching the skaters glide by!
    const zSkCat1 = zStart - (skateDStart + 36);
    const xSkCat1 = skateCenterX(skateDStart + 36) - trailSide * (iceHalfW + 1.2);
    placeCat(xSkCat1, T.getHeight(xSkCat1, zSkCat1), zSkCat1, trailSide * 1.2, trailSide > 0 ? 'tux' : 'orange', 1.18, 1.3 + seedPhase);
    const zSkCat2 = zStart - (skateDStart + 114);
    const xSkCat2 = skateCenterX(skateDStart + 114) - trailSide * (iceHalfW + 1.2);
    placeCat(xSkCat2, T.getHeight(xSkCat2, zSkCat2), zSkCat2, trailSide * 1.35, trailSide > 0 ? 'white' : 'grey', 1.16, 3.6 + seedPhase);

    // 4 Animated Couples Skating Hand-in-Hand along the Frozen Trail!
    const coupleConfigs = [
      { dBase: skateDStart + 26, range: 18, speed: 0.34, phase: 0.2 + seedPhase, cA: 0xff6ea8, cB: 0x2d4b7a, sA: 0xfff0d4, sB: 0xff9ec7, heart: true },
      { dBase: skateDStart + 66, range: 20, speed: 0.30, phase: 2.1 + seedPhase, cA: 0x9e3455, cB: 0xd8c3a5, sA: 0xffd166, sB: 0x7ee8ff, heart: true },
      { dBase: skateDStart + 106, range: 19, speed: 0.36, phase: 4.0 + seedPhase, cA: 0xa78bfa, cB: 0x2a6652, sA: 0xffc2e0, sB: 0xffe4a8, heart: true },
      { dBase: skateDStart + 140, range: 15, speed: 0.32, phase: 5.4 + seedPhase, cA: 0xf09d51, cB: 0x47597e, sA: 0xffffff, sB: 0xff7eb6, heart: true },
    ];
    for (const cfg of coupleConfigs) {
      const couple = buildSkatingCoupleMesh(A, cfg.cA, cfg.cB, cfg.sA, cfg.sB, cfg.heart);
      course.scene.add(couple.group);
      liveGroups.push(couple.group);
      course.decorations.push({ z: zStart - cfg.dBase, mesh: couple.group });
      skatingCouples.push({
        ...couple,
        ...cfg,
        evalPos: (dVal, latOffset) => {
          const zVal = zStart - dVal;
          const xVal = skateCenterX(dVal) + latOffset;
          const yVal = T.getHeight(xVal, zVal) + 0.22;
          return { x: xVal, y: yVal, z: zVal };
        },
      });
    }
  };

  // Trail #1 on right side (d = 546..706m)
  addSkatingTrail(546, 706, 1, 0);

  // =========================================================================
  // 5. FAIRY-LIT MOUNTAIN OVERLOOK GAZEBO & CAT PARK PLAZA (d = 775m)
  // =========================================================================
  {
    const zGaz = zStart - 775;
    const cx = boulevardX(zGaz);
    const gx = cx - 12.8;
    const gy = T.getHeight(gx, zGaz);
    const rot = boulevardRot(zGaz);

    // Octagonal stone deck + 8 wrought-iron columns + snowy conical roof + warm inner glow
    bc.addGeo(A.cylGeo, gx, gy + 0.35, zGaz, 7.6, 0.8, 7.6, rot, A.graniteCapMat, { recv: true });
    bc.addGeo(A.cylGeo, gx, gy + 0.78, zGaz, 7.8, 0.14, 7.8, rot, A.snowMat);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const px = gx + Math.cos(a) * 3.3;
      const pz = zGaz + Math.sin(a) * 3.3;
      bc.addGeo(A.cylGeo, px, gy + 2.5, pz, 0.22, 3.6, 0.22, 0, A.ironMat);
      bc.addGeo(A.sphereGeo, px, gy + 4.25, pz, 0.32, 0.32, 0.32, 0, i % 2 === 0 ? A.fairyGoldMat : A.fairyPinkMat);
    }
    bc.addGeo(A.gazeboRoofGeo, gx, gy + 5.45, zGaz, 1.0, 1.0, 1.0, rot, A.snowMat, { cast: true });
    bc.addGeo(A.lampGlobeGeo, gx, gy + 4.1, zGaz, 1.4, 1.4, 1.4, 0, A.lampGlowMat);

    // Rose beds tucked cleanly behind/beside the gazebo so all 5 cats are completely unobstructed!
    addRosePlanter(gx - 5.8, zGaz + 3.0, rot + 0.3, 555);
    addRosePlanter(gx - 5.8, zGaz - 3.0, rot - 0.3, 556);
    placeCat(gx + 1.8, gy + 0.85, zGaz + 1.2, 0.8, 'orange', 1.2, 0.9);
    placeCat(gx + 0.4, gy + 0.85, zGaz - 1.4, 1.1, 'tux', 1.15, 2.2);
    placeCat(gx + 2.8, gy + 0.85, zGaz - 0.2, 0.6, 'white', 1.1, 3.7);
    placeCat(gx + 4.2, T.getHeight(gx + 4.2, zGaz + 0.4), zGaz + 0.4, 0.85, 'grey', 1.16, 1.4);
    placeCat(cx + 10.6, T.getHeight(cx + 10.6, zGaz - 2.0), zGaz - 2.0, -0.8, 'orange', 1.18, 4.4);

    // Trail #2 on left side further down (d = 825..985m)!
    addSkatingTrail(825, 985, -1, 1.7);

    // Second giant glowing heart archway over a gentle glide (d = 1055)
    const zKick2 = zStart - 1055;
    const xKick2 = boulevardX(zKick2);
    course._addRamp({
      type: 'kicker',
      x: xKick2,
      z: zKick2,
      length: 18,
      halfWidth: 8.5,
      peakHeight: 2.7,
      elevOffset: -0.25,
      rotY: boulevardRot(zKick2),
      lipLift: 0,
    });
    const zHeart2 = zKick2 - 28;
    const xHeart2 = boulevardX(zHeart2);
    addHeartRing(xHeart2, T.getHeight(xHeart2, zHeart2) + 5.6, zHeart2, boulevardRot(zHeart2));

    // Couple of cats watching the finish approach (d = 1130)
    const zCatStair = zStart - 1130;
    const xCatStair = boulevardX(zCatStair);
    placeCat(xCatStair + 9.6, T.getHeight(xCatStair + 9.6, zCatStair), zCatStair, -0.65, 'tux', 1.2, 1.5);
    placeCat(xCatStair - 9.8, T.getHeight(xCatStair - 9.8, zCatStair - 4), zCatStair - 4, 0.65, 'white', 1.18, 3.9);
  }

  // =========================================================================
  // 6. ROMANTIC SKYLINE FINISH PLAZA ("♥ JORDYN ♥") & CELEBRATION FIREWORKS!
  // =========================================================================
  const fireworks = [];
  let fireworksActive = false;
  let fwTimer = 0;

  const xFin = boulevardX(finishZ);
  const yFin = T.getHeight(xFin, finishZ);
  const rotFin = boulevardRot(finishZ);

  {
    const finGroup = new THREE.Group();
    finGroup.position.set(xFin, yFin, finishZ);
    finGroup.rotation.y = rotFin;

    const halfSpan = 13.5;
    for (const s of [-1, 1]) {
      // Ornate twin skyline towers
      const tower = new THREE.Mesh(new THREE.BoxGeometry(3.4, 14.5, 3.4), A.buildingMats[1]);
      tower.position.set(s * (halfSpan + 1.5), 6.8, 0);
      tower.castShadow = true;
      finGroup.add(tower);

      const cap = new THREE.Mesh(A.roofPrismGeo, A.snowMat);
      cap.scale.set(3.8, 3.2, 3.8);
      cap.position.set(s * (halfSpan + 1.5), 15.6, 0);
      finGroup.add(cap);

      const neonStrip = new THREE.Mesh(new THREE.BoxGeometry(0.32, 13.2, 3.55), A.neonPinkMat);
      neonStrip.position.set(s * (halfSpan - 0.1), 6.8, 0);
      finGroup.add(neonStrip);
    }

    // Giant Skyline Finale Marquee ("♥ JORDYN ♥ / MY FAVORITE ADVENTURE")
    const finSign = new THREE.Mesh(new THREE.BoxGeometry(22.5, 7.6, 0.65), A.finaleSignMat);
    finSign.position.set(0, 12.6, 0);
    finGroup.add(finSign);

    for (const ty of [8.6, 16.6]) {
      const trim = new THREE.Mesh(new THREE.BoxGeometry(23.0, 0.28, 0.8), A.neonGoldMat);
      trim.position.set(0, ty, 0);
      finGroup.add(trim);
    }

    // Giant floating glowing heart crest centered above the marquee!
    const topHeart = new THREE.Mesh(A.heartArchGeo, A.neonPinkMat);
    topHeart.scale.setScalar(0.55);
    topHeart.position.set(0, 20.0, 0);
    finGroup.add(topHeart);

    course.scene.add(finGroup);
    liveGroups.push(finGroup);
    course.decorations.push({ z: finishZ, mesh: finGroup });

    // Rose-lined finish corridor set back wider & clear of the welcoming cats!
    for (let k = 0; k < 3; k++) {
      const rz = finishZ + 34 - k * 10;
      for (const s of [-1, 1]) {
        addRosePlanter(xFin + s * 12.8, rz, rotFin, 800 + k * 7 + s);
      }
    }
    // Big joyful cat greeting party lining the finish plaza & towers!
    // Front pair of oversized welcoming hero cats flanking the arch entry
    placeCat(xFin - 8.6, T.getHeight(xFin - 8.6, finishZ + 6), finishZ + 6, 0.55, 'orange', 2.0, 0.2);
    placeCat(xFin + 8.6, T.getHeight(xFin + 8.6, finishZ + 6), finishZ + 6, -0.55, 'white', 2.0, 1.8);
    // Mid-plaza greeting row
    placeCat(xFin - 10.2, T.getHeight(xFin - 10.2, finishZ + 12), finishZ + 12, 0.72, 'tux', 1.45, 0.9);
    placeCat(xFin + 10.2, T.getHeight(xFin + 10.2, finishZ + 12), finishZ + 12, -0.72, 'grey', 1.45, 2.4);
    placeCat(xFin - 9.4, T.getHeight(xFin - 9.4, finishZ + 18), finishZ + 18, 0.65, 'white', 1.35, 3.3);
    placeCat(xFin + 9.4, T.getHeight(xFin + 9.4, finishZ + 18), finishZ + 18, -0.65, 'orange', 1.35, 4.5);
    // Right-under-the-arch & finish-side buddies
    placeCat(xFin - 6.8, T.getHeight(xFin - 6.8, finishZ - 3), finishZ - 3, 0.42, 'tux', 1.55, 3.0);
    placeCat(xFin + 6.8, T.getHeight(xFin + 6.8, finishZ - 3), finishZ - 3, -0.42, 'grey', 1.55, 4.1);
    placeCat(xFin - 3.6, T.getHeight(xFin - 3.6, finishZ - 8), finishZ - 8, 0.22, 'orange', 1.3, 1.3);
    placeCat(xFin + 3.6, T.getHeight(xFin + 3.6, finishZ - 8), finishZ - 8, -0.22, 'white', 1.3, 2.7);
  }

  // Flush all GPU-instanced architecture bands into the scene!
  bc.flush(course);

  // Pastel fireworks helper (bursts overhead upon reaching the finish plaza!)
  const fwColors = [0xff62ad, 0xffd166, 0x7ef2ff, 0xd8a8ff, 0xff9ec7];
  const spawnFirework = () => {
    const cx = xFin + (Math.random() - 0.5) * 34;
    const cy = yFin + 18 + Math.random() * 14;
    const cz = finishZ - 14 - Math.random() * 24;
    const col = fwColors[Math.floor(Math.random() * fwColors.length)];
    const count = 26;
    const positions = new Float32Array(count * 3);
    const vels = [];
    for (let i = 0; i < count; i++) {
      positions[i * 3] = cx;
      positions[i * 3 + 1] = cy;
      positions[i * 3 + 2] = cz;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const spd = 8 + Math.random() * 12;
      vels.push(
        Math.sin(phi) * Math.cos(theta) * spd,
        Math.cos(phi) * spd + 2.5,
        Math.sin(phi) * Math.sin(theta) * spd
      );
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: col,
      size: 1.1,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const pts = new THREE.Points(geo, mat);
    course.scene.add(pts);
    fireworks.push({ pts, geo, mat, vels, age: 0, life: 1.45 });
  };

  return {
    finishZ,
    triggerCelebration() {
      fireworksActive = true;
      for (let i = 0; i < 4; i++) spawnFirework();
    },
    update(dt, time) {
      // Gentle cartoon dizzy-star orbit above the snowboarder at the tree homage!
      if (dizzyStarsPivot) {
        dizzyStarsPivot.rotation.y = time * 2.6;
        dizzyStarsPivot.position.y = 1.56 + Math.sin(time * 3.2) * 0.06;
      }

      // Cute subtle cat head tilt & tail wag!
      for (let i = 0; i < animatedCats.length; i++) {
        const c = animatedCats[i];
        c.tailPivot.rotation.z = Math.sin(time * 2.8 + c.phase) * 0.34;
        c.headGroup.rotation.z = Math.sin(time * 1.3 + c.phase) * 0.12;
      }

      // Smooth figure-skating couples gliding hand-in-hand along the frozen trail!
      for (let i = 0; i < skatingCouples.length; i++) {
        const sc = skatingCouples[i];
        const arg = time * sc.speed + sc.phase;
        const dNow = sc.dBase + Math.sin(arg) * sc.range;
        const velSign = Math.cos(arg) >= 0 ? 1 : -1; // +1 gliding downhill (-Z), -1 gliding uphill (+Z)
        const swayX = Math.sin(time * 1.45 + sc.phase) * 1.65;
        const p = sc.evalPos(dNow, swayX);
        sc.group.position.set(p.x, p.y, p.z);
        // Face direction of glide with subtle graceful lean into the carve!
        const lean = Math.cos(time * 1.45 + sc.phase) * 0.14;
        sc.group.rotation.y = velSign > 0 ? Math.PI + lean * 1.4 : lean * 1.4;
        sc.group.rotation.z = -lean * 0.7;
        // Gentle ice-skating stride on both partners' legs
        const stride = Math.sin(time * 3.8 + sc.phase) * 0.32;
        sc.legsL[0].rotation.x = stride;
        sc.legsL[1].rotation.x = -stride;
        sc.legsR[0].rotation.x = -stride;
        sc.legsR[1].rotation.x = stride;
        if (sc.floatHeart) {
          sc.floatHeart.position.y = 2.48 + Math.sin(time * 2.6 + sc.phase) * 0.12;
          sc.floatHeart.rotation.y = time * 1.1 + sc.phase;
        }
      }

      // Floating sky lanterns drifting gently upward & looping softly!
      for (let i = 0; i < floatingLanterns.length; i++) {
        const l = floatingLanterns[i];
        const rise = ((time * l.speed + l.phase * 4) % 18);
        l.mesh.position.y = l.baseY + rise;
        l.mesh.position.x = l.baseX + Math.sin(time * 0.7 + l.phase) * 1.1;
      }

      // Soft warm neon pulse
      const pulse = 1.0 + Math.sin(time * 2.6) * 0.08;
      for (let i = 0; i < pulsingNeonMats.length; i++) {
        const m = pulsingNeonMats[i];
        if (!m.userData._baseEmissive) m.userData._baseEmissive = m.emissiveIntensity;
        m.emissiveIntensity = m.userData._baseEmissive * pulse;
      }

      // Celebratory pastel fireworks at finish plaza!
      if (fireworksActive) {
        fwTimer -= dt;
        if (fwTimer <= 0) {
          spawnFirework();
          fwTimer = 0.55 + Math.random() * 0.45;
        }
      }
      for (let i = fireworks.length - 1; i >= 0; i--) {
        const fw = fireworks[i];
        fw.age += dt;
        if (fw.age >= fw.life) {
          course.scene.remove(fw.pts);
          fw.geo.dispose();
          fw.mat.dispose();
          fireworks.splice(i, 1);
          continue;
        }
        const posAttr = fw.geo.attributes.position;
        const arr = posAttr.array;
        for (let k = 0; k < fw.vels.length / 3; k++) {
          fw.vels[k * 3 + 1] -= 9.5 * dt;
          arr[k * 3] += fw.vels[k * 3] * dt;
          arr[k * 3 + 1] += fw.vels[k * 3 + 1] * dt;
          arr[k * 3 + 2] += fw.vels[k * 3 + 2] * dt;
        }
        posAttr.needsUpdate = true;
        fw.mat.opacity = Math.max(0, 1 - fw.age / fw.life);
      }
    },
    dispose() {
      for (const fw of fireworks) {
        course.scene.remove(fw.pts);
        fw.geo.dispose();
        fw.mat.dispose();
      }
      fireworks.length = 0;
    },
  };
}
