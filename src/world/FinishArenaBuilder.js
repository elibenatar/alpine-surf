import * as THREE from 'three';

/**
 * Multiplayer Finish Line Chunk builder for ALPINE SURF.
 * Pure procedural Three.js + CanvasTextures (zero external assets).
 *
 * Corridor spans zFinish + 95 (approach chute) -> zFinish (hero finish) -> zFinish - 125 (run-out plaza).
 * Central racing lane is guaranteed 100% clear within +/-24m of terrain.getValleyCenterX(z).
 */
export const FINISH_THEMES = [
  { idx: 0, id: 'stadium', name: 'ALPINE STADIUM', icon: '🏟️', desc: 'Tiered Olympic bowl, Jumbotron & cheering crowd' },
  { idx: 1, id: 'grandstands', name: 'GRANDSTANDS ARENA', icon: '🎪', desc: 'Festival grandstands, striped awnings & pennants' },
  { idx: 2, id: 'resort', name: 'SKI RESORT VILLAGE', icon: '🏨', desc: 'Glowing alpine chalets, gondola tower & string lights' },
  { idx: 3, id: 'worldcup', name: 'WORLD CUP ARENA', icon: '🌙', desc: 'Steel gantries, floodlight towers & light beams' },
];

// Deterministic PRNG (mulberry32)
function makeRng(seed) {
  let a = (Math.floor(seed) || 1337) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function safeCenterX(terrain, z) {
  if (terrain && typeof terrain.getValleyCenterX === 'function') {
    const v = terrain.getValleyCenterX(z);
    if (Number.isFinite(v)) return v;
  }
  return 0;
}

function safeHeight(terrain, x, z) {
  if (terrain && typeof terrain.getHeight === 'function') {
    const v = terrain.getHeight(x, z);
    if (Number.isFinite(v)) return v;
  }
  return z * 0.215;
}

function samplePt(terrain, z, dx) {
  const cx = safeCenterX(terrain, z);
  const x = cx + dx;
  return { x, y: safeHeight(terrain, x, z), z, cx };
}

function minFootprintY(terrain, cx, z, dx, halfW, halfD) {
  let minY = safeHeight(terrain, cx + dx, z);
  const sx = [-halfW, halfW];
  const sz = [-halfD, halfD];
  for (let i = 0; i < 2; i++) {
    for (let j = 0; j < 2; j++) {
      const gz = z + sz[j];
      const gcx = safeCenterX(terrain, gz);
      const hy = safeHeight(terrain, gcx + dx + sx[i], gz);
      if (hy < minY) minY = hy;
    }
  }
  return minY;
}

function maxSpanY(terrain, z, spanDx) {
  const cx = safeCenterX(terrain, z);
  const yc = safeHeight(terrain, cx, z);
  const yl = safeHeight(terrain, cx - spanDx, z);
  const yr = safeHeight(terrain, cx + spanDx, z);
  const ym1 = safeHeight(terrain, cx - spanDx * 0.5, z);
  const ym2 = safeHeight(terrain, cx + spanDx * 0.5, z);
  return Math.max(yc, yl, yr, ym1, ym2);
}

// ---------------------------------------------------------------------------
// Resource tracker so dispose() releases every geometry, material & texture
// ---------------------------------------------------------------------------
function createTracker() {
  const geos = new Set();
  const mats = new Set();
  const texs = new Set();
  return {
    geo(g) {
      geos.add(g);
      return g;
    },
    mat(m) {
      mats.add(m);
      return m;
    },
    tex(t) {
      texs.add(t);
      return t;
    },
    dispose() {
      for (const t of texs) t.dispose?.();
      for (const m of mats) m.dispose?.();
      for (const g of geos) g.dispose?.();
      texs.clear();
      mats.clear();
      geos.clear();
    },
  };
}

function makeCanvasTexture(tracker, w, h, drawFn, opts = {}) {
  const {
    repeatX = 1,
    repeatY = 1,
    clampX = false,
    clampY = false,
    srgb = true,
    fallback = [220, 232, 245, 255],
  } = opts;

  let tex;
  if (typeof document !== 'undefined' && typeof document.createElement === 'function') {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (ctx) drawFn(ctx, w, h);
    tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 4;
  } else {
    // Headless Node fallback so smoke tests run without DOM mocking
    const data = new Uint8Array(4 * 4 * 4);
    for (let i = 0; i < 16; i++) {
      data[i * 4 + 0] = fallback[0];
      data[i * 4 + 1] = fallback[1];
      data[i * 4 + 2] = fallback[2];
      data[i * 4 + 3] = fallback[3];
    }
    tex = new THREE.DataTexture(data, 4, 4, THREE.RGBAFormat);
  }

  tex.wrapS = clampX ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  tex.wrapT = clampY ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  if (!clampX || !clampY) tex.repeat.set(repeatX, repeatY);
  if (srgb && 'SRGBColorSpace' in THREE) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tracker.tex(tex);
}

// ---------------------------------------------------------------------------
// Procedural CanvasTexture library
// ---------------------------------------------------------------------------
function makeCheckeredCarpetTex(tracker, borderA = '#38e8ff', borderB = '#ffcf40', darkMode = false) {
  return makeCanvasTexture(
    tracker,
    512,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = darkMode ? '#0d1829' : '#111827';
      ctx.fillRect(0, 0, w, h);

      // Top & bottom glowing border bands
      ctx.fillStyle = borderA;
      ctx.fillRect(0, 0, w, 24);
      ctx.fillRect(0, h - 24, w, 24);
      ctx.fillStyle = borderB;
      ctx.fillRect(0, 24, w, 10);
      ctx.fillRect(0, h - 34, w, 10);

      // Crisp 4-row racing checker strip
      const cols = 16;
      const rows = 4;
      const y0 = 34;
      const innerH = h - 68;
      const cw = w / cols;
      const rh = innerH / rows;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          ctx.fillStyle = (r + c) % 2 === 0 ? '#f8fafc' : darkMode ? '#0a1220' : '#0f172a';
          ctx.fillRect(c * cw, y0 + r * rh, cw + 0.5, rh + 0.5);
        }
      }
      // Subtle center sheen
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, 'rgba(255,255,255,0.14)');
      g.addColorStop(0.5, 'rgba(255,255,255,0)');
      g.addColorStop(1, 'rgba(255,255,255,0.12)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    },
    { clampX: true, clampY: true, fallback: [240, 244, 250, 255] }
  );
}

function makeFinishBannerTex(tracker, bgHex, accentHex, textHex, label = 'FINISH', sub = '') {
  return makeCanvasTexture(
    tracker,
    1024,
    256,
    (ctx, w, h) => {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, bgHex);
      grad.addColorStop(1, '#09111f');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Checkered end blocks
      const sq = 32;
      for (let side = 0; side < 2; side++) {
        const bx = side === 0 ? 0 : w - sq * 4;
        for (let r = 0; r < h / sq; r++) {
          for (let c = 0; c < 4; c++) {
            ctx.fillStyle = (r + c) % 2 === 0 ? '#ffffff' : '#0b1220';
            ctx.fillRect(bx + c * sq, r * sq, sq, sq);
          }
        }
      }

      // Accent top & bottom frame bars
      ctx.fillStyle = accentHex;
      ctx.fillRect(sq * 4, 0, w - sq * 8, 16);
      ctx.fillRect(sq * 4, h - 16, w - sq * 8, 16);

      // Subtle diagonal chevron motifs
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      for (let x = sq * 4 + 20; x < w - sq * 4; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, h - 16);
        ctx.lineTo(x + 26, h - 16);
        ctx.lineTo(x + 54, 16);
        ctx.lineTo(x + 28, 16);
        ctx.closePath();
        ctx.fill();
      }

      // Hero text
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.font = sub ? '900 112px "Impact", "Arial Black", sans-serif' : '900 144px "Impact", "Arial Black", sans-serif';
      const ty = sub ? h * 0.44 : h * 0.52;
      ctx.fillText(label, w / 2 + 4, ty + 5);
      ctx.fillStyle = textHex;
      ctx.fillText(label, w / 2, ty);

      if (sub) {
        ctx.fillStyle = accentHex;
        ctx.font = '800 38px "Segoe UI", "Arial", sans-serif';
        ctx.fillText(sub, w / 2, h * 0.8);
      }
    },
    { clampX: true, clampY: true, fallback: [30, 60, 120, 255] }
  );
}

function makeJumbotronTex(tracker) {
  return makeCanvasTexture(
    tracker,
    1024,
    384,
    (ctx, w, h) => {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#071426');
      bg.addColorStop(0.55, '#0c2340');
      bg.addColorStop(1, '#071324');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Border frame
      ctx.strokeStyle = '#38e8ff';
      ctx.lineWidth = 10;
      ctx.strokeRect(10, 10, w - 20, h - 20);
      ctx.strokeStyle = '#ffcf40';
      ctx.lineWidth = 4;
      ctx.strokeRect(24, 24, w - 48, h - 48);

      // Top live strip
      ctx.fillStyle = '#ffcf40';
      ctx.fillRect(42, 42, w - 84, 46);
      ctx.fillStyle = '#091526';
      ctx.font = '900 30px "Arial Black", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('★  CHAMPIONSHIP FINALE  ·  LIVE  ★', w / 2, 66);

      // Main title
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 104px "Impact", "Arial Black", sans-serif';
      ctx.shadowColor = '#38e8ff';
      ctx.shadowBlur = 22;
      ctx.fillText('ALPINE SURF', w / 2, 184);
      ctx.shadowBlur = 0;

      // Sub bar with podium graphic stripes
      ctx.fillStyle = '#38e8ff';
      ctx.font = '800 44px "Arial Black", sans-serif';
      ctx.fillText('FINALE  ·  FINISH LINE', w / 2, 266);

      // Fake LED ticker bars
      const bars = ['#ffcf40', '#38e8ff', '#ffffff', '#38e8ff', '#ffcf40'];
      const bw = 152;
      const gap = 22;
      const startX = (w - (bars.length * bw + (bars.length - 1) * gap)) / 2;
      for (let i = 0; i < bars.length; i++) {
        ctx.fillStyle = bars[i];
        ctx.fillRect(startX + i * (bw + gap), 312, bw, 18);
      }

      // Subtle LED scanlines
      ctx.fillStyle = 'rgba(0,0,0,0.16)';
      for (let y = 0; y < h; y += 6) {
        ctx.fillRect(0, y, w, 2);
      }
    },
    { clampX: true, clampY: true, fallback: [20, 60, 120, 255] }
  );
}

function makeSponsorBoardTex(tracker, bgA, bgB, textColor, label) {
  return makeCanvasTexture(
    tracker,
    512,
    128,
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0, bgA);
      g.addColorStop(1, bgB);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = 'rgba(255,255,255,0.14)';
      for (let i = -h; i < w + h; i += 64) {
        ctx.beginPath();
        ctx.moveTo(i, h);
        ctx.lineTo(i + 24, h);
        ctx.lineTo(i + 68, 0);
        ctx.lineTo(i + 44, 0);
        ctx.closePath();
        ctx.fill();
      }
      ctx.strokeStyle = 'rgba(255,255,255,0.75)';
      ctx.lineWidth = 6;
      ctx.strokeRect(4, 4, w - 8, h - 8);

      ctx.fillStyle = textColor;
      ctx.font = '900 54px "Impact", "Arial Black", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, w / 2, h / 2 + 2);
    },
    { clampX: true, clampY: true, fallback: [240, 180, 40, 255] }
  );
}

function makeStripedAwningTex(tracker) {
  return makeCanvasTexture(
    tracker,
    512,
    256,
    (ctx, w, h) => {
      const stripes = ['#dc2626', '#fffbeb', '#eab308', '#fffbeb'];
      const count = 12;
      const sw = w / count;
      for (let i = 0; i < count; i++) {
        ctx.fillStyle = stripes[i % stripes.length];
        ctx.fillRect(i * sw, 0, sw + 0.5, h);
      }
      // Subtle scalloped dark valance shadow near bottom
      const g = ctx.createLinearGradient(0, h - 42, 0, h);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(1, 'rgba(120,20,10,0.45)');
      ctx.fillStyle = g;
      ctx.fillRect(0, h - 42, w, 42);
    },
    { repeatX: 2, repeatY: 1, fallback: [220, 45, 45, 255] }
  );
}

function makeChaletWallTex(tracker) {
  return makeCanvasTexture(
    tracker,
    512,
    256,
    (ctx, w, h) => {
      // Warm alpine timber plank background
      const logCount = 12;
      const lh = h / logCount;
      for (let i = 0; i < logCount; i++) {
        const shade = 92 + (i % 3) * 9 - (i % 2) * 5;
        ctx.fillStyle = `rgb(${shade + 24}, ${shade - 16}, ${Math.max(24, shade - 50)})`;
        ctx.fillRect(0, i * lh, w, lh - 2);
        ctx.fillStyle = 'rgba(32,16,8,0.48)';
        ctx.fillRect(0, (i + 1) * lh - 2, w, 2);
      }

      // 3 glowing golden alpine mullioned windows
      const winCount = 3;
      const winW = 104;
      const winH = 92;
      const gap = (w - winCount * winW) / (winCount + 1);
      const wy = 78;
      for (let i = 0; i < winCount; i++) {
        const wx = gap + i * (winW + gap);
        // Exterior frame
        ctx.fillStyle = '#3b2416';
        ctx.fillRect(wx - 7, wy - 7, winW + 14, winH + 14);
        // Warm glow interior gradient
        const wg = ctx.createRadialGradient(
          wx + winW * 0.5,
          wy + winH * 0.45,
          8,
          wx + winW * 0.5,
          wy + winH * 0.5,
          winW * 0.72
        );
        wg.addColorStop(0, '#fff7c2');
        wg.addColorStop(0.55, '#fbbf24');
        wg.addColorStop(1, '#d97706');
        ctx.fillStyle = wg;
        ctx.fillRect(wx, wy, winW, winH);
        // Window mullions
        ctx.fillStyle = '#3b2416';
        ctx.fillRect(wx + winW * 0.5 - 3, wy, 6, winH);
        ctx.fillRect(wx, wy + winH * 0.5 - 3, winW, 6);
        // Snow sill cap
        ctx.fillStyle = '#f1f5f9';
        ctx.fillRect(wx - 10, wy + winH + 3, winW + 20, 9);
      }
    },
    { clampX: true, clampY: true, fallback: [130, 82, 48, 255] }
  );
}

function makeResortSignTex(tracker) {
  return makeCanvasTexture(
    tracker,
    1024,
    256,
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#4c2c17');
      g.addColorStop(1, '#2b170b');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // Subtle wood grain lines
      ctx.fillStyle = 'rgba(255,220,170,0.06)';
      for (let y = 8; y < h; y += 16) ctx.fillRect(0, y, w, 3);

      // Warm gold carved border
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 10;
      ctx.strokeRect(14, 14, w - 28, h - 28);

      // Decorative alpine pine silhouettes on both sides
      ctx.fillStyle = '#fbbf24';
      for (const px of [96, w - 96]) {
        ctx.beginPath();
        ctx.moveTo(px, 52);
        ctx.lineTo(px + 32, 118);
        ctx.lineTo(px - 32, 118);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(px, 92);
        ctx.lineTo(px + 42, 168);
        ctx.lineTo(px - 42, 168);
        ctx.closePath();
        ctx.fill();
        ctx.fillRect(px - 8, 168, 16, 28);
      }

      // Glowing text
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = '#f59e0b';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#fef3c7';
      ctx.font = '900 84px "Georgia", "Times New Roman", serif';
      ctx.fillText('ALPINE RESORT', w / 2, h * 0.44);
      ctx.shadowBlur = 0;

      ctx.fillStyle = '#fde68a';
      ctx.font = '700 32px "Segoe UI", sans-serif';
      ctx.fillText('·  VILLAGE FINISH PLAZA  ·', w / 2, h * 0.77);
    },
    { clampX: true, clampY: true, fallback: [92, 56, 30, 255] }
  );
}

function makeLightBeamTex(tracker) {
  return makeCanvasTexture(
    tracker,
    128,
    256,
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0.0, 'rgba(180,240,255,0.68)');
      g.addColorStop(0.25, 'rgba(90,210,255,0.34)');
      g.addColorStop(0.65, 'rgba(140,220,255,0.10)');
      g.addColorStop(1.0, 'rgba(140,220,255,0.0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    },
    { clampX: true, clampY: true, fallback: [120, 220, 255, 160] }
  );
}

function makeGlowSpriteTex(tracker, innerColor = 'rgba(255,255,255,1)', outerColor = 'rgba(120,225,255,0)') {
  return makeCanvasTexture(
    tracker,
    64,
    64,
    (ctx, w, h) => {
      const g = ctx.createRadialGradient(w / 2, h / 2, 1, w / 2, h / 2, w / 2);
      g.addColorStop(0, innerColor);
      g.addColorStop(0.28, 'rgba(255,250,235,0.75)');
      g.addColorStop(1, outerColor);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    },
    { clampX: true, clampY: true, fallback: [255, 255, 255, 255] }
  );
}

// ---------------------------------------------------------------------------
// Shared geometry helpers (grounded, zero floating!)
// ---------------------------------------------------------------------------
function buildTerrainRibbon(tracker, terrain, zStart, zEnd, halfW, segX, segZ, yOffset, mat) {
  // zStart > zEnd (uphill -> downhill)
  const geo = tracker.geo(new THREE.BufferGeometry());
  const verts = new Float32Array((segX + 1) * (segZ + 1) * 3);
  const uvs = new Float32Array((segX + 1) * (segZ + 1) * 2);
  const indices = [];

  let vi = 0;
  let ti = 0;
  for (let iz = 0; iz <= segZ; iz++) {
    const vz = iz / segZ;
    const z = zStart + (zEnd - zStart) * vz;
    const cx = safeCenterX(terrain, z);
    for (let ix = 0; ix <= segX; ix++) {
      const ux = ix / segX;
      const x = cx + (ux - 0.5) * 2 * halfW;
      const y = safeHeight(terrain, x, z) + yOffset;
      verts[vi++] = x;
      verts[vi++] = y;
      verts[vi++] = z;
      uvs[ti++] = ux;
      uvs[ti++] = 1 - vz;
    }
  }
  for (let iz = 0; iz < segZ; iz++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iz * (segX + 1) + ix;
      const b = a + 1;
      const c = a + (segX + 1);
      const d = c + 1;
      // Upward-facing winding: (+X) x (-Z) = (+Y)
      indices.push(a, b, c, b, d, c);
    }
  }
  geo.setAttribute('position', new THREE.BufferAttribute(verts, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  return mesh;
}

function addGroundedBox(parent, tracker, w, h, d, x, baseY, z, mat, sinkDepth = 4.5, yaw = 0) {
  const totalH = h + sinkDepth;
  const geo = tracker.geo(new THREE.BoxGeometry(w, totalH, d));
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, baseY + (h - sinkDepth) * 0.5, z);
  mesh.rotation.y = yaw;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function buildEdgeFencing(group, tracker, terrain, zStart, zEnd, baseDx, stepZ, matPost, matPanel, postHeight = 1.65) {
  const fenceGrp = new THREE.Group();
  const postGeo = tracker.geo(new THREE.BoxGeometry(0.28, postHeight + 4.4, 0.28));
  const panelGeo = tracker.geo(new THREE.BoxGeometry(0.22, 1.15, 1.0));
  const countSteps = Math.max(2, Math.floor((zStart - zEnd) / stepZ));

  for (const side of [-1, 1]) {
    let prev = null;
    for (let i = 0; i <= countSteps; i++) {
      const t = i / countSteps;
      const z = zStart + (zEnd - zStart) * t;
      const dx = side * (baseDx + Math.sin(t * Math.PI) * 0.35);
      const pt = samplePt(terrain, z, dx);

      const post = new THREE.Mesh(postGeo, matPost);
      post.position.set(pt.x, pt.y + (postHeight - 4.4) * 0.5, pt.z);
      fenceGrp.add(post);

      if (prev) {
        const midX = (prev.x + pt.x) * 0.5;
        const midY = (prev.y + pt.y) * 0.5;
        const midZ = (prev.z + pt.z) * 0.5;
        const dxSeg = pt.x - prev.x;
        const dzSeg = pt.z - prev.z;
        const dySeg = pt.y - prev.y;
        const segLen = Math.hypot(dxSeg, dzSeg);

        const panel = new THREE.Mesh(panelGeo, matPanel);
        panel.scale.set(1, 1, Math.max(0.5, segLen - 0.1));
        panel.position.set(midX, midY + 0.78, midZ);
        panel.rotation.y = Math.atan2(dxSeg, dzSeg);
        panel.rotation.x = -Math.atan2(dySeg, Math.max(0.01, segLen));
        fenceGrp.add(panel);
      }
      prev = pt;
    }
  }
  group.add(fenceGrp);
  return fenceGrp;
}

function buildFloodlightMast(group, tracker, terrain, z, dx, height, matSteel, matHead, matGlow, lookX, lookZ) {
  const pt = samplePt(terrain, z, dx);
  const mast = new THREE.Group();
  const sink = 5.0;

  // Tapered lattice tower shaft
  const shaftGeo = tracker.geo(new THREE.CylinderGeometry(0.38, 0.86, height + sink, 6));
  const shaft = new THREE.Mesh(shaftGeo, matSteel);
  shaft.position.set(pt.x, pt.y + (height - sink) * 0.5, pt.z);
  shaft.castShadow = true;
  mast.add(shaft);

  // Base collar pad
  const padGeo = tracker.geo(new THREE.BoxGeometry(2.6, 4.6, 2.6));
  const pad = new THREE.Mesh(padGeo, matSteel);
  pad.position.set(pt.x, pt.y - 1.4, pt.z);
  mast.add(pad);

  // Light head rig tilted down toward the finish plaza
  const head = new THREE.Group();
  head.position.set(pt.x, pt.y + height, pt.z);
  head.lookAt(lookX, pt.y + 1.0, lookZ);

  const backing = new THREE.Mesh(tracker.geo(new THREE.BoxGeometry(6.8, 3.0, 0.85)), matHead);
  head.add(backing);

  const face = new THREE.Mesh(tracker.geo(new THREE.PlaneGeometry(6.1, 2.35)), matGlow);
  face.position.z = 0.46;
  head.add(face);

  // Support yoke bar
  const bar = new THREE.Mesh(tracker.geo(new THREE.BoxGeometry(7.2, 0.35, 0.35)), matSteel);
  bar.position.y = -1.65;
  head.add(bar);

  mast.add(head);
  group.add(mast);
  return { x: pt.x, y: pt.y + height, z: pt.z, head };
}

function buildFestoonGarland(group, tracker, terrain, z, spanDx, attachH, sag, itemCount, matCord, itemMatBuilder, itemGeo) {
  const left = samplePt(terrain, z, -spanDx);
  const right = samplePt(terrain, z, spanDx);
  const topY = maxSpanY(terrain, z, spanDx) + attachH;

  const p0 = new THREE.Vector3(left.x, topY, left.z);
  const p2 = new THREE.Vector3(right.x, topY, right.z);
  const mid = new THREE.Vector3((left.x + right.x) * 0.5, topY - sag, z);
  const curve = new THREE.QuadraticBezierCurve3(p0, mid, p2);
  const cordGeo = tracker.geo(new THREE.TubeGeometry(curve, 18, 0.08, 4, false));
  const cord = new THREE.Mesh(cordGeo, matCord);
  group.add(cord);

  const items = [];
  for (let i = 1; i <= itemCount; i++) {
    const t = i / (itemCount + 1);
    const p = curve.getPoint(t);
    const mat = itemMatBuilder(i);
    const m = new THREE.Mesh(itemGeo, mat);
    m.position.set(p.x, p.y - 0.38, p.z);
    group.add(m);
    items.push(m);
  }
  return { items, topY, p0, p2 };
}

function buildInstancedSpectators(group, tracker, spots, seed) {
  if (!spots.length) return { update() {} };
  const rng = makeRng(seed + 911);
  const jacketPalette = [
    0xef4444, 0x3b82f6, 0xf59e0b, 0x10b981,
    0xa855f7, 0xec4899, 0x06b6d4, 0xfacc15,
    0xf8fafc, 0xf97316,
  ];
  const beaniePalette = [0xffffff, 0x1e293b, 0xfacc15, 0xef4444, 0x38bdf8, 0xfb7185, 0x34d399];

  const bodyGeo = tracker.geo(new THREE.BoxGeometry(0.68, 1.05, 0.44));
  const headGeo = tracker.geo(new THREE.SphereGeometry(0.28, 7, 5));
  const bodyMat = tracker.mat(
    new THREE.MeshStandardMaterial({ roughness: 0.7, metalness: 0.06, flatShading: true })
  );
  const headMat = tracker.mat(
    new THREE.MeshStandardMaterial({ roughness: 0.75, metalness: 0.04, flatShading: true })
  );

  const n = spots.length;
  const bodies = new THREE.InstancedMesh(bodyGeo, bodyMat, n);
  const heads = new THREE.InstancedMesh(headGeo, headMat, n);
  bodies.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  heads.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  bodies.frustumCulled = false;
  heads.frustumCulled = false;

  const baseX = new Float32Array(n);
  const baseY = new Float32Array(n);
  const baseZ = new Float32Array(n);
  const yaw = new Float32Array(n);
  const phase = new Float32Array(n);
  const freq = new Float32Array(n);
  const amp = new Float32Array(n);
  const sH = new Float32Array(n);

  const dummy = new THREE.Object3D();
  const color = new THREE.Color();

  for (let i = 0; i < n; i++) {
    const s = spots[i];
    baseX[i] = s.x;
    baseY[i] = s.y;
    baseZ[i] = s.z;
    yaw[i] = s.yaw;
    phase[i] = rng() * Math.PI * 2;
    freq[i] = 3.2 + rng() * 3.8;
    amp[i] = 0.08 + rng() * 0.24;
    sH[i] = 0.88 + rng() * 0.28;

    color.setHex(jacketPalette[Math.floor(rng() * jacketPalette.length)]);
    bodies.setColorAt(i, color);
    color.setHex(beaniePalette[Math.floor(rng() * beaniePalette.length)]);
    heads.setColorAt(i, color);

    dummy.position.set(s.x, s.y + 0.52 * sH[i], s.z);
    dummy.rotation.set(0, s.yaw, 0);
    dummy.scale.set(1, sH[i], 1);
    dummy.updateMatrix();
    bodies.setMatrixAt(i, dummy.matrix);

    dummy.position.set(s.x, s.y + 1.28 * sH[i], s.z);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    heads.setMatrixAt(i, dummy.matrix);
  }
  if (bodies.instanceColor) bodies.instanceColor.needsUpdate = true;
  if (heads.instanceColor) heads.instanceColor.needsUpdate = true;

  group.add(bodies);
  group.add(heads);

  // Zero-allocation update loop
  return {
    update(elapsed) {
      for (let i = 0; i < n; i++) {
        const w = Math.sin(elapsed * freq[i] + phase[i]);
        const bob = Math.max(0, w) * amp[i];
        const lean = Math.sin(elapsed * (freq[i] * 0.5) + phase[i]) * 0.08;
        const hScale = sH[i];

        dummy.position.set(baseX[i], baseY[i] + 0.52 * hScale + bob, baseZ[i]);
        dummy.rotation.set(0, yaw[i], lean);
        dummy.scale.set(1, hScale, 1);
        dummy.updateMatrix();
        bodies.setMatrixAt(i, dummy.matrix);

        dummy.position.set(baseX[i] + lean * 0.25, baseY[i] + 1.28 * hScale + bob * 1.15, baseZ[i]);
        dummy.rotation.set(0, yaw[i], 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        heads.setMatrixAt(i, dummy.matrix);
      }
      bodies.instanceMatrix.needsUpdate = true;
      heads.instanceMatrix.needsUpdate = true;
    },
  };
}

function buildStylizedPine(tracker, height, seed) {
  const rng = makeRng(seed);
  const tree = new THREE.Group();
  const sink = 4.2;

  const trunkMat = tracker.mat(new THREE.MeshStandardMaterial({ color: 0x5c3d28, roughness: 0.9, flatShading: true }));
  const pineMat = tracker.mat(new THREE.MeshStandardMaterial({ color: 0x1d5b42, roughness: 0.85, flatShading: true }));
  const snowMat = tracker.mat(new THREE.MeshStandardMaterial({ color: 0xf1f7ff, roughness: 0.65, flatShading: true }));

  const trunk = new THREE.Mesh(
    tracker.geo(new THREE.CylinderGeometry(0.32, 0.58, height * 0.4 + sink, 6)),
    trunkMat
  );
  trunk.position.y = (height * 0.4 - sink) * 0.5;
  tree.add(trunk);

  const tiers = 3;
  for (let i = 0; i < tiers; i++) {
    const t = i / (tiers - 1);
    const r = (3.1 - t * 1.35) * (0.9 + rng() * 0.2);
    const h = height * (0.42 - t * 0.08);
    const cy = height * (0.34 + t * 0.26);
    const cone = new THREE.Mesh(tracker.geo(new THREE.ConeGeometry(r, h, 7)), pineMat);
    cone.position.y = cy;
    cone.rotation.y = rng() * Math.PI * 2;
    cone.castShadow = true;
    tree.add(cone);

    const cap = new THREE.Mesh(tracker.geo(new THREE.ConeGeometry(r * 0.68, h * 0.44, 7)), snowMat);
    cap.position.y = cy + h * 0.3;
    cap.rotation.y = cone.rotation.y;
    tree.add(cap);
  }
  return tree;
}

// ---------------------------------------------------------------------------
// Theme 0: ALPINE STADIUM
// ---------------------------------------------------------------------------
function buildAlpineStadium({ group, tracker, terrain, zFinish, seed, isEnhanced }) {
  const rng = makeRng(seed + 101);
  const animators = [];
  const crowdSpots = [];

  const concreteMat = tracker.mat(new THREE.MeshStandardMaterial({ color: 0xdbe5f0, roughness: 0.78, metalness: 0.06, flatShading: true }));
  const tierDarkMat = tracker.mat(new THREE.MeshStandardMaterial({ color: 0x3b4f69, roughness: 0.74, metalness: 0.14, flatShading: true }));
  const steelMat = tracker.mat(new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.42, metalness: 0.68 }));
  const goldMat = tracker.mat(new THREE.MeshStandardMaterial({ color: 0xffcf40, emissive: 0xd97706, emissiveIntensity: 0.45, roughness: 0.3, metalness: 0.6 }));
  const cyanGlowMat = tracker.mat(new THREE.MeshBasicMaterial({ color: 0x5beaff }));
  const whiteGlowMat = tracker.mat(new THREE.MeshBasicMaterial({ color: 0xffffff }));
  const sponsorTex = makeSponsorBoardTex(tracker, '#0f2f57', '#1e4b82', '#ffcf40', 'ALPINE SURF  ·  FINALE');
  const sponsorMat = tracker.mat(new THREE.MeshStandardMaterial({ map: sponsorTex, roughness: 0.45, metalness: 0.12 }));

  // Ground checkered finish carpet + celebration plaza strip
  const carpetTex = makeCheckeredCarpetTex(tracker, '#38e8ff', '#ffcf40', false);
  const carpetMat = tracker.mat(
    new THREE.MeshStandardMaterial({ map: carpetTex, roughness: 0.55, metalness: 0.08, polygonOffset: true, polygonOffsetFactor: -1 })
  );
  group.add(buildTerrainRibbon(tracker, terrain, zFinish + 4.5, zFinish - 4.5, 24.0, 22, 4, 0.18, carpetMat));

  // Subtle approach lane stripes on outer edges (still ground flush)
  const edgeStripeMat = tracker.mat(new THREE.MeshBasicMaterial({ color: 0x38e8ff, transparent: true, opacity: 0.65, side: THREE.DoubleSide }));
  for (const side of [-1, 1]) {
    const zS = zFinish + 290;
    const zE = zFinish - 95;
    const geo = tracker.geo(new THREE.BufferGeometry());
    const segs = 28;
    const verts = new Float32Array((segs + 1) * 2 * 3);
    const idx = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const z = zS + (zE - zS) * t;
      const cx = safeCenterX(terrain, z);
      const x1 = cx + side * 22.8;
      const x2 = cx + side * 23.6;
      verts[i * 6 + 0] = x1;
      verts[i * 6 + 1] = safeHeight(terrain, x1, z) + 0.16;
      verts[i * 6 + 2] = z;
      verts[i * 6 + 3] = x2;
      verts[i * 6 + 4] = safeHeight(terrain, x2, z) + 0.16;
      verts[i * 6 + 5] = z;
      if (i < segs) {
        const a = i * 2;
        idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      }
    }
    geo.setAttribute('position', new THREE.BufferAttribute(verts, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    group.add(new THREE.Mesh(geo, edgeStripeMat));
  }

  // Sponsor A-frame fencing lining both edges (strictly >= 24.8m!)
  buildEdgeFencing(group, tracker, terrain, zFinish + 294, zFinish - 104, 24.8, 10, steelMat, sponsorMat, 1.75);

  // Giant angled tiered stadium seating bowl on both sides (+/-27.5m..+/-46m)
  const bayZs = [zFinish + 252, zFinish + 202, zFinish + 148, zFinish + 110, zFinish + 72, zFinish + 40, zFinish + 12, zFinish - 16, zFinish - 44, zFinish - 72];
  const tierCount = 5;
  const tierDepth = 3.2;
  const tierStepH = 2.05;
  const bayLen = 25.5;

  for (const side of [-1, 1]) {
    for (let bi = 0; bi < bayZs.length; bi++) {
      const bz = bayZs[bi];
      const cx = safeCenterX(terrain, bz);
      const innerDx = side * 27.8;
      const baseLowY = minFootprintY(terrain, cx, bz, side * 36, 9.5, bayLen * 0.5);
      const nextZ = bz - 10;
      const nextCx = safeCenterX(terrain, nextZ);
      // Forward tangent is -Z, so denominator must be positive (bz - nextZ)
      const slopeYaw = Math.atan2(cx - nextCx, bz - nextZ);
      const slopePitch = Math.atan2(
        safeHeight(terrain, nextCx + innerDx, nextZ) - safeHeight(terrain, cx + innerDx, bz),
        10
      );

      const bayGrp = new THREE.Group();
      bayGrp.position.set(cx, 0, bz);
      bayGrp.rotation.y = slopeYaw;

      for (let ti = 0; ti < tierCount; ti++) {
        const dxCenter = side * (28.5 + ti * tierDepth);
        const slabH = 1.6 + ti * tierStepH;
        const mat = ti % 2 === 0 ? concreteMat : tierDarkMat;
        addGroundedBox(bayGrp, tracker, tierDepth + 0.35, slabH, bayLen, dxCenter, baseLowY, 0, mat, 5.5);

        // Glowing cyan/gold fascia along front and top tiers
        if (ti === 0 || ti === tierCount - 1) {
          const stripMat = ti === 0 ? cyanGlowMat : goldMat;
          const strip = new THREE.Mesh(tracker.geo(new THREE.BoxGeometry(0.28, 0.42, bayLen)), stripMat);
          strip.position.set(dxCenter - side * (tierDepth * 0.52), baseLowY + slabH - 0.15, 0);
          bayGrp.add(strip);
        }

        // Populate spectators (~180 total across side tiers + rear gallery)
        const perRow = 3;
        for (let pi = 0; pi < perRow; pi++) {
          if (crowdSpots.length >= 360) break;
          const lz = ((pi + 0.5) / perRow - 0.5) * (bayLen - 4.0) + (rng() - 0.5) * 2.5;
          const wx = cx + dxCenter + (rng() - 0.5) * 0.9;
          const wz = bz + lz;
          crowdSpots.push({
            x: wx,
            y: baseLowY + slabH + 0.02 + slopePitch * 0,
            z: wz,
            yaw: side > 0 ? -Math.PI * 0.5 : Math.PI * 0.5,
          });
        }
      }

      // Outer rear retaining wall + roof canopy overhang
      const wallDx = side * (28.5 + tierCount * tierDepth - 0.4);
      addGroundedBox(bayGrp, tracker, 1.4, 3.8 + tierCount * tierStepH, bayLen + 0.6, wallDx, baseLowY, 0, concreteMat, 6.0);
      const canopy = new THREE.Mesh(tracker.geo(new THREE.BoxGeometry(11.5, 0.65, bayLen + 1.2)), concreteMat);
      canopy.position.set(side * (28.5 + tierCount * tierDepth - 5.2), baseLowY + 6.2 + tierCount * tierStepH, 0);
      canopy.rotation.z = side * 0.14;
      bayGrp.add(canopy);

      group.add(bayGrp);
    }
  }

  // Curved rear amphitheater gallery closing off celebration vista past zFinish - 125
  const rearSegs = 7;
  const rearRadius = 45;
  const rearCenterZ = zFinish - 104;
  const rearCx = safeCenterX(terrain, rearCenterZ - rearRadius * 0.7);
  for (let i = 0; i < rearSegs; i++) {
    const a = Math.PI * 0.16 + (i / (rearSegs - 1)) * Math.PI * 0.68; // arc behind finish
    const rx = rearCx + Math.cos(a) * rearRadius;
    const rz = rearCenterZ - Math.sin(a) * (rearRadius * 0.72);
    const ry = safeHeight(terrain, rx, rz);
    const yaw = Math.atan2(rearCx - rx, zFinish - rz);
    const segW = 14.5;

    const rGrp = new THREE.Group();
    rGrp.position.set(rx, ry, rz);
    rGrp.rotation.y = yaw;
    addGroundedBox(rGrp, tracker, segW, 3.4, 4.2, 0, 0, 0, concreteMat, 5.5);
    addGroundedBox(rGrp, tracker, segW, 6.2, 4.2, 0, 0, -4.0, tierDarkMat, 5.5);
    addGroundedBox(rGrp, tracker, segW, 9.2, 4.2, 0, 0, -8.0, concreteMat, 5.5);
    const rim = new THREE.Mesh(tracker.geo(new THREE.BoxGeometry(segW, 0.55, 0.45)), goldMat);
    rim.position.set(0, 9.4, -5.8);
    rGrp.add(rim);
    group.add(rGrp);

    for (let k = 0; k < 5; k++) {
      const lx = (k - 2) * 2.2;
      const tier = k % 2;
      const lz = tier === 0 ? 0.5 : -3.5;
      const sinY = Math.sin(yaw);
      const cosY = Math.cos(yaw);
      crowdSpots.push({
        x: rx + lx * cosY + lz * sinY,
        y: ry + (tier === 0 ? 3.42 : 6.22),
        z: rz - lx * sinY + lz * cosY,
        yaw,
      });
    }
  }

  // Massive hero Jumbotron Scoreboard Arch framing the finish line
  const archSpanDx = 26.8;
  const archRefY = maxSpanY(terrain, zFinish, archSpanDx);
  const archTopY = archRefY + 17.5;
  for (const side of [-1, 1]) {
    const p = samplePt(terrain, zFinish, side * archSpanDx);
    const colH = archTopY - p.y + 8.5;
    addGroundedBox(group, tracker, 3.4, colH, 3.4, p.x, p.y, p.z, concreteMat, 5.5);
    addGroundedBox(group, tracker, 3.7, colH - 1.5, 0.55, p.x, p.y, p.z + 1.65, goldMat, 5.0);
  }
  const archCx = safeCenterX(terrain, zFinish);
  // Steel cross-truss bridge
  const bridge = new THREE.Mesh(tracker.geo(new THREE.BoxGeometry(archSpanDx * 2 + 5.0, 2.8, 3.4)), steelMat);
  bridge.position.set(archCx, archTopY + 1.2, zFinish);
  group.add(bridge);

  // Double-sided checkered FINISH fascia below bridge
  const finishBannerTex = makeFinishBannerTex(tracker, '#0b2242', '#ffcf40', '#ffffff', 'FINISH');
  const finishBannerMat = tracker.mat(new THREE.MeshBasicMaterial({ map: finishBannerTex }));
  const bannerFront = new THREE.Mesh(tracker.geo(new THREE.PlaneGeometry(42, 4.4)), finishBannerMat);
  bannerFront.position.set(archCx, archTopY + 1.2, zFinish + 1.76);
  group.add(bannerFront);
  const bannerBack = bannerFront.clone();
  bannerBack.rotation.y = Math.PI;
  bannerBack.position.z = zFinish - 1.76;
  group.add(bannerBack);

  // Giant Jumbotron screen perched above arch bridge
  const jumboTex = makeJumbotronTex(tracker);
  const jumboFrame = new THREE.Mesh(tracker.geo(new THREE.BoxGeometry(27.5, 10.6, 2.4)), steelMat);
  jumboFrame.position.set(archCx, archTopY + 8.4, zFinish);
  group.add(jumboFrame);

  const jumboScreenMat = tracker.mat(new THREE.MeshBasicMaterial({ map: jumboTex }));
  const jumboFront = new THREE.Mesh(tracker.geo(new THREE.PlaneGeometry(25.8, 9.4)), jumboScreenMat);
  jumboFront.position.set(archCx, archTopY + 8.4, zFinish + 1.25);
  group.add(jumboFront);
  const jumboBack = jumboFront.clone();
  jumboBack.rotation.y = Math.PI;
  jumboBack.position.z = zFinish - 1.25;
  group.add(jumboBack);

  // Side accent wing boards
  for (const side of [-1, 1]) {
    const wing = new THREE.Mesh(tracker.geo(new THREE.BoxGeometry(10.5, 4.8, 1.4)), goldMat);
    wing.position.set(archCx + side * 19.8, archTopY + 7.2, zFinish);
    group.add(wing);
    const wingFace = new THREE.Mesh(tracker.geo(new THREE.PlaneGeometry(9.6, 4.0)), sponsorMat);
    wingFace.position.set(archCx + side * 19.8, archTopY + 7.2, zFinish + 0.74);
    group.add(wingFace);
  }

  // 6 tall floodlight masts with glowing panels
  const mastZs = [zFinish + 52, zFinish - 10, zFinish - 68];
  for (const mz of mastZs) {
    for (const side of [-1, 1]) {
      const mCx = safeCenterX(terrain, mz);
      buildFloodlightMast(group, tracker, terrain, mz, side * 34.5, 29, steelMat, steelMat, whiteGlowMat, mCx, zFinish - 12);
    }
  }

  // Golden finish flare beacons at +/-25.4m
  const beaconMat = tracker.mat(
    new THREE.MeshBasicMaterial({
      color: 0xffd15c,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  );
  const beacons = [];
  for (const side of [-1, 1]) {
    const bp = samplePt(terrain, zFinish, side * 26.2);
    addGroundedBox(group, tracker, 1.6, 2.8, 1.6, bp.x, bp.y, bp.z, steelMat, 4.5);
    const orb = new THREE.Mesh(tracker.geo(new THREE.SphereGeometry(0.95, 10, 8)), goldMat);
    orb.position.set(bp.x, bp.y + 3.4, bp.z);
    group.add(orb);
    const cone = new THREE.Mesh(tracker.geo(new THREE.ConeGeometry(2.8, 9.5, 12, 1, true)), beaconMat);
    cone.position.set(bp.x, bp.y + 7.8, bp.z);
    cone.rotation.x = Math.PI;
    group.add(cone);
    beacons.push({ orb, cone, baseY: bp.y });
  }
  if (!isEnhanced) {
    beaconMat.opacity = 0.42;
  }

  const crowd = buildInstancedSpectators(group, tracker, crowdSpots, seed);
  animators.push((dt, elapsed) => {
    crowd.update(elapsed);
    for (let i = 0; i < beacons.length; i++) {
      const p = 0.92 + Math.sin(elapsed * 5.2 + i * 2.1) * 0.16;
      beacons[i].orb.scale.setScalar(p);
      beacons[i].cone.scale.set(p, 0.9 + Math.sin(elapsed * 3.8 + i) * 0.12, p);
    }
  });

  return (dt, elapsed) => {
    for (const fn of animators) fn(dt, elapsed);
  };
}

// ---------------------------------------------------------------------------
// Theme 1: GRANDSTANDS ARENA
// ---------------------------------------------------------------------------
function buildGrandstandsArena({ group, tracker, terrain, zFinish, seed, isEnhanced }) {
  const rng = makeRng(seed + 202);
  const crowdSpots = [];

  const whiteMat = tracker.mat(new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.72, metalness: 0.05, flatShading: true }));
  const redMat = tracker.mat(new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.58, metalness: 0.08, flatShading: true }));
  const goldMat = tracker.mat(new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xb45309, emissiveIntensity: 0.3, roughness: 0.38, metalness: 0.42 }));
  const darkIronMat = tracker.mat(new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55, metalness: 0.65 }));
  const awningTex = makeStripedAwningTex(tracker);
  const awningMat = tracker.mat(new THREE.MeshStandardMaterial({ map: awningTex, roughness: 0.65, side: THREE.DoubleSide }));
  const sponsorTex = makeSponsorBoardTex(tracker, '#b91c1c', '#dc2626', '#fef08a', 'FESTIVAL CUP  ★  GO!');
  const sponsorMat = tracker.mat(new THREE.MeshStandardMaterial({ map: sponsorTex, roughness: 0.48 }));

  // Checkered finish strip + red/gold celebration runner
  const carpetTex = makeCheckeredCarpetTex(tracker, '#dc2626', '#facc15', false);
  const carpetMat = tracker.mat(
    new THREE.MeshStandardMaterial({ map: carpetTex, roughness: 0.58, polygonOffset: true, polygonOffsetFactor: -1 })
  );
  group.add(buildTerrainRibbon(tracker, terrain, zFinish + 4.8, zFinish - 4.8, 24.0, 22, 4, 0.18, carpetMat));

  const runnerMat = tracker.mat(
    new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.78, transparent: true, opacity: 0.72, polygonOffset: true, polygonOffsetFactor: -1 })
  );
  group.add(buildTerrainRibbon(tracker, terrain, zFinish - 6, zFinish - 92, 6.2, 8, 18, 0.14, runnerMat));

  // Crisp festival fencing (>= 25.0m clear lane)
  buildEdgeFencing(group, tracker, terrain, zFinish + 294, zFinish - 105, 25.0, 10, whiteMat, sponsorMat, 1.6);

  // Angled multi-row festival grandstands with red/white/gold striped awnings
  const bayZs = [zFinish + 252, zFinish + 200, zFinish + 150, zFinish + 114, zFinish + 80, zFinish + 46, zFinish + 12, zFinish - 22, zFinish - 56];
  const bayLen = 27.5;
  const rows = 4;

  for (const side of [-1, 1]) {
    for (let bi = 0; bi < bayZs.length; bi++) {
      const bz = bayZs[bi];
      const cx = safeCenterX(terrain, bz);
      const nextZ = bz - 10;
      const nextCx = safeCenterX(terrain, nextZ);
      const slopeYaw = Math.atan2(cx - nextCx, bz - nextZ);
      const lowY = minFootprintY(terrain, cx, bz, side * 35.5, 8.5, bayLen * 0.5);
      const stand = new THREE.Group();
      stand.position.set(cx, 0, bz);
      stand.rotation.y = slopeYaw;

      for (let ri = 0; ri < rows; ri++) {
        const dx = side * (29.5 + ri * 3.3);
        const h = 1.7 + ri * 1.9;
        addGroundedBox(stand, tracker, 3.4, h, bayLen, dx, lowY, 0, ri % 2 === 0 ? whiteMat : redMat, 5.5);

        // Pack ~160 cheering spectators under the striped awnings
        const countRow = 5;
        for (let k = 0; k < countRow; k++) {
          if (crowdSpots.length >= 400) break;
          const lz = ((k + 0.5) / countRow - 0.5) * (bayLen - 3.6) + (rng() - 0.5) * 1.6;
          const sinY = Math.sin(slopeYaw);
          const cosY = Math.cos(slopeYaw);
          const lx = dx + (rng() - 0.5) * 0.7;
          crowdSpots.push({
            x: cx + lx * cosY + lz * sinY,
            y: lowY + h + 0.02,
            z: bz - lx * sinY + lz * cosY,
            yaw: (side > 0 ? -Math.PI * 0.5 : Math.PI * 0.5) + slopeYaw,
          });
        }
      }

      // Canopy support posts (rear & front high outside the clear lane)
      const topPostY = lowY + 12.6;
      for (const endZ of [-bayLen * 0.44, 0, bayLen * 0.44]) {
        addGroundedBox(stand, tracker, 0.55, 13.0, 0.55, side * 40.8, lowY, endZ, whiteMat, 5.5);
        addGroundedBox(stand, tracker, 0.48, 10.6, 0.48, side * 28.6, lowY, endZ, whiteMat, 5.5);
      }

      // Sloped striped festival awning roof cantilevered over spectators
      const awning = new THREE.Mesh(tracker.geo(new THREE.BoxGeometry(14.8, 0.42, bayLen + 1.4)), awningMat);
      awning.position.set(side * 34.8, topPostY - 0.8, 0);
      awning.rotation.z = side * 0.22;
      awning.castShadow = true;
      stand.add(awning);

      // Decorative gold ridge trim
      const trim = new THREE.Mesh(tracker.geo(new THREE.BoxGeometry(0.45, 0.55, bayLen + 1.6)), goldMat);
      trim.position.set(side * 27.8, topPostY - 2.35, 0);
      stand.add(trim);

      group.add(stand);
    }
  }

  // Inflatable-style sponsor approach arches leading into main finish gate
  const approachArchSpecs = [
    { z: zFinish + 258, color: 0xf59e0b, label: '300M TO FINISH' },
    { z: zFinish + 192, color: 0x0ea5e9, label: '200M TO FINISH' },
    { z: zFinish + 124, color: 0x8b5cf6, label: 'FINISH AHEAD' },
    { z: zFinish + 64, color: 0xdc2626, label: 'APPROACH' },
    { z: zFinish + 28, color: 0x0284c7, label: 'FINAL SPRINT' },
  ];
  for (const spec of approachArchSpecs) {
    const span = 27.0;
    const acx = safeCenterX(terrain, spec.z);
    const refY = maxSpanY(terrain, spec.z, span);
    const archMat = tracker.mat(new THREE.MeshStandardMaterial({ color: spec.color, roughness: 0.42, metalness: 0.05 }));

    const tubeGeo = tracker.geo(new THREE.TorusGeometry(span, 2.05, 10, 28, Math.PI));
    const arch = new THREE.Mesh(tubeGeo, archMat);
    arch.scale.set(1, 0.58, 1);
    const archSpringY = refY + 8.5;
    arch.position.set(acx, archSpringY, spec.z);
    group.add(arch);

    // Grounded vertical inflatable leg extensions sinking -5m into slope
    for (const side of [-1, 1]) {
      const lp = samplePt(terrain, spec.z, side * span);
      const legH = archSpringY + 0.5 - lp.y + 5.0;
      const leg = new THREE.Mesh(tracker.geo(new THREE.CylinderGeometry(2.05, 2.2, legH, 10)), archMat);
      leg.position.set(lp.x, lp.y + (legH - 10.0) * 0.5, lp.z);
      group.add(leg);
    }
  }

  // Main grand checkered festival FINISH gate at zFinish
  const mainSpan = 26.2;
  const mainCx = safeCenterX(terrain, zFinish);
  const mainRefY = maxSpanY(terrain, zFinish, mainSpan);
  const mainTopY = mainRefY + 16.8;
  for (const side of [-1, 1]) {
    const p = samplePt(terrain, zFinish, side * mainSpan);
    addGroundedBox(group, tracker, 3.0, mainTopY - p.y + 5.5, 3.0, p.x, p.y, p.z, redMat, 5.5);
    addGroundedBox(group, tracker, 3.4, 1.4, 3.4, p.x, mainTopY + 3.2, p.z, goldMat, 0);
  }
  const fTex = makeFinishBannerTex(tracker, '#991b1b', '#facc15', '#ffffff', 'FINISH', 'GRANDSTANDS ARENA');
  const fMat = tracker.mat(new THREE.MeshBasicMaterial({ map: fTex }));
  const beam = new THREE.Mesh(tracker.geo(new THREE.BoxGeometry(mainSpan * 2 + 4.4, 5.8, 2.6)), whiteMat);
  beam.position.set(mainCx, mainTopY + 1.4, zFinish);
  group.add(beam);
  const bFront = new THREE.Mesh(tracker.geo(new THREE.PlaneGeometry(46, 5.2)), fMat);
  bFront.position.set(mainCx, mainTopY + 1.4, zFinish + 1.36);
  group.add(bFront);
  const bBack = bFront.clone();
  bBack.rotation.y = Math.PI;
  bBack.position.z = zFinish - 1.36;
  group.add(bBack);

  // Colorful pennant flagline strings draped high across the chute (>= 16.5m)
  const pennantColors = [0xef4444, 0xfacc15, 0x3b82f6, 0x10b981, 0xf97316, 0xffffff];
  const pennantMats = pennantColors.map((c) =>
    tracker.mat(new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }))
  );
  const pennantGeo = tracker.geo(new THREE.ConeGeometry(0.65, 1.55, 3));
  pennantGeo.rotateX(Math.PI);
  const cordMat = tracker.mat(new THREE.MeshBasicMaterial({ color: 0x1e293b }));
  const pennants = [];
  for (const pz of [zFinish + 72, zFinish + 40, zFinish - 20, zFinish - 52, zFinish - 84]) {
    // Tall side flagpoles anchoring the flagline
    for (const side of [-1, 1]) {
      const fp = samplePt(terrain, pz, side * 27.2);
      const poleH = maxSpanY(terrain, pz, 27.2) + 19.5 - fp.y;
      addGroundedBox(group, tracker, 0.55, poleH, 0.55, fp.x, fp.y, fp.z, whiteMat, 5.0);
    }
    const line = buildFestoonGarland(
      group,
      tracker,
      terrain,
      pz,
      27.2,
      19.0,
      2.2,
      16,
      cordMat,
      (idx) => pennantMats[idx % pennantMats.length],
      pennantGeo
    );
    pennants.push(...line.items);
  }

  // Flickering side flare braziers along the finish chute
  const flameOuterMat = tracker.mat(
    new THREE.MeshBasicMaterial({
      color: 0xff9f1a,
      transparent: true,
      opacity: isEnhanced ? 0.85 : 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const flameCoreMat = tracker.mat(new THREE.MeshBasicMaterial({ color: 0xfff3a1 }));
  const flames = [];
  for (const bz of [zFinish + 18, zFinish + 2, zFinish - 18]) {
    for (const side of [-1, 1]) {
      const bp = samplePt(terrain, bz, side * 25.4);
      addGroundedBox(group, tracker, 0.75, 2.3, 0.75, bp.x, bp.y, bp.z, darkIronMat, 4.5);
      const bowl = new THREE.Mesh(tracker.geo(new THREE.CylinderGeometry(0.95, 0.55, 0.65, 8)), darkIronMat);
      bowl.position.set(bp.x, bp.y + 2.55, bp.z);
      group.add(bowl);

      const core = new THREE.Mesh(tracker.geo(new THREE.ConeGeometry(0.45, 1.45, 7)), flameCoreMat);
      core.position.set(bp.x, bp.y + 3.45, bp.z);
      group.add(core);
      const outer = new THREE.Mesh(tracker.geo(new THREE.ConeGeometry(0.75, 2.35, 8)), flameOuterMat);
      outer.position.set(bp.x, bp.y + 3.85, bp.z);
      group.add(outer);
      flames.push({ core, outer, phase: rng() * Math.PI * 2 });
    }
  }

  const crowd = buildInstancedSpectators(group, tracker, crowdSpots, seed);
  return (dt, elapsed) => {
    crowd.update(elapsed);
    for (let i = 0; i < pennants.length; i++) {
      pennants[i].rotation.x = Math.PI + Math.sin(elapsed * 3.4 + i * 0.7) * 0.16;
      pennants[i].rotation.z = Math.cos(elapsed * 2.5 + i * 0.9) * 0.12;
    }
    for (let i = 0; i < flames.length; i++) {
      const f = flames[i];
      const s = 0.88 + Math.sin(elapsed * 11.5 + f.phase) * 0.18 + Math.cos(elapsed * 7.2 + f.phase) * 0.08;
      f.core.scale.set(1, s, 1);
      f.outer.scale.set(0.92 + (s - 0.88) * 0.4, s * 1.06, 0.92 + (s - 0.88) * 0.4);
    }
  };
}

// ---------------------------------------------------------------------------
// Theme 2: SKI RESORT VILLAGE
// ---------------------------------------------------------------------------
function buildSkiResortVillage({ group, tracker, terrain, zFinish, seed, isEnhanced }) {
  const rng = makeRng(seed + 303);
  const crowdSpots = [];

  const stoneMat = tracker.mat(new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.92, flatShading: true }));
  const timberDarkMat = tracker.mat(new THREE.MeshStandardMaterial({ color: 0x5c3822, roughness: 0.88, flatShading: true }));
  const timberWarmMat = tracker.mat(new THREE.MeshStandardMaterial({ color: 0x8a5430, roughness: 0.82, flatShading: true }));
  const chaletTex = makeChaletWallTex(tracker);
  const chaletWallMat = tracker.mat(
    new THREE.MeshStandardMaterial({
      map: chaletTex,
      emissive: 0xd97706,
      emissiveMap: chaletTex,
      emissiveIntensity: isEnhanced ? 0.55 : 0.35,
      roughness: 0.78,
    })
  );
  const roofMat = tracker.mat(new THREE.MeshStandardMaterial({ color: 0x452b1d, roughness: 0.85, flatShading: true }));
  const snowRoofMat = tracker.mat(new THREE.MeshStandardMaterial({ color: 0xf4f9ff, roughness: 0.62, flatShading: true }));
  const steelMat = tracker.mat(new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.45, metalness: 0.65 }));
  const gondolaRedMat = tracker.mat(new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35, metalness: 0.35 }));
  const warmGlowMat = tracker.mat(new THREE.MeshBasicMaterial({ color: 0xffe49e }));
  const warmGlassMat = tracker.mat(new THREE.MeshBasicMaterial({ color: 0xffd166 }));

  // Checkered finish strip bordered in warm alpine gold
  const carpetTex = makeCheckeredCarpetTex(tracker, '#d97706', '#fef3c7', false);
  const carpetMat = tracker.mat(
    new THREE.MeshStandardMaterial({ map: carpetTex, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -1 })
  );
  group.add(buildTerrainRibbon(tracker, terrain, zFinish + 4.5, zFinish - 4.5, 24.0, 22, 4, 0.18, carpetMat));

  // Crisp rustic timber post-and-rail fencing (+/-25.0m)
  buildEdgeFencing(group, tracker, terrain, zFinish + 294, zFinish - 102, 25.0, 10, timberDarkMat, timberWarmMat, 1.45);

  // 18 cozy pitched-roof wooden ski chalets lining both flanks (+/-30m..+/-46m)
  const chaletSpecs = [
    { z: zFinish + 258, dx: -36.5, w: 11.5, d: 11.0, h: 7.4 },
    { z: zFinish + 210, dx: -36.5, w: 12.0, d: 11.0, h: 7.6 },
    { z: zFinish + 162, dx: -36.5, w: 11.5, d: 11.0, h: 7.4 },
    { z: zFinish + 124, dx: -36.5, w: 12.0, d: 11.0, h: 7.6 },
    { z: zFinish + 88, dx: -36.5, w: 11.5, d: 11.0, h: 7.2 },
    { z: zFinish + 52, dx: -36.5, w: 12.0, d: 11.5, h: 7.4 },
    { z: zFinish + 12, dx: -36.5, w: 14.0, d: 13.0, h: 9.2 },
    { z: zFinish - 30, dx: -37.0, w: 12.5, d: 12.0, h: 8.0 },
    { z: zFinish - 72, dx: -35.0, w: 11.5, d: 10.5, h: 7.0 },
    { z: zFinish + 258, dx: 36.5, w: 11.5, d: 11.0, h: 7.4 },
    { z: zFinish + 210, dx: 36.5, w: 12.0, d: 11.0, h: 7.6 },
    { z: zFinish + 162, dx: 36.5, w: 11.5, d: 11.0, h: 7.4 },
    { z: zFinish + 124, dx: 36.5, w: 12.0, d: 11.0, h: 7.6 },
    { z: zFinish + 90, dx: 36.5, w: 11.5, d: 11.0, h: 7.4 },
    { z: zFinish + 54, dx: 36.5, w: 12.0, d: 11.0, h: 7.6 },
    { z: zFinish + 8, dx: 39.5, w: 13.5, d: 12.5, h: 8.8 },
    { z: zFinish - 34, dx: 41.5, w: 12.0, d: 11.0, h: 7.8 },
    { z: zFinish - 74, dx: 36.0, w: 12.5, d: 11.5, h: 8.2 },
  ];

  for (let i = 0; i < chaletSpecs.length; i++) {
    const cs = chaletSpecs[i];
    const side = cs.dx >= 0 ? 1 : -1;
    const cx = safeCenterX(terrain, cs.z);
    const lowY = minFootprintY(terrain, cx, cs.z, cs.dx, cs.w * 0.52, cs.d * 0.52);
    const chalet = new THREE.Group();
    chalet.position.set(cx + cs.dx, lowY, cs.z);
    chalet.rotation.y = (side > 0 ? -Math.PI * 0.5 : Math.PI * 0.5) + (rng() - 0.5) * 0.2;

    // Deep stone plinth foundation (-5.5m into slope)
    addGroundedBox(chalet, tracker, cs.w + 0.8, 2.6, cs.d + 0.8, 0, 0, 0, stoneMat, 5.5);

    // Timber wall block with glowing mullioned windows on front/sides
    const body = new THREE.Mesh(tracker.geo(new THREE.BoxGeometry(cs.w, cs.h, cs.d)), chaletWallMat);
    body.position.set(0, 2.6 + cs.h * 0.5, 0);
    body.castShadow = true;
    body.receiveShadow = true;
    chalet.add(body);

    // Overhanging pitched A-frame roof + snow cap
    const roofW = cs.w * 0.72 + 1.4;
    const roofLen = cs.d + 2.8;
    const roofH = 5.4;
    const ridgeY = 2.6 + cs.h + roofH * 0.42;
    for (const rs of [-1, 1]) {
      const slope = new THREE.Mesh(tracker.geo(new THREE.BoxGeometry(roofW, 0.55, roofLen)), roofMat);
      slope.position.set(rs * (cs.w * 0.29), ridgeY - 0.65, 0);
      slope.rotation.z = -rs * 0.62;
      slope.castShadow = true;
      chalet.add(slope);

      const snowSlab = new THREE.Mesh(tracker.geo(new THREE.BoxGeometry(roofW + 0.25, 0.58, roofLen + 0.2)), snowRoofMat);
      snowSlab.position.set(rs * (cs.w * 0.29), ridgeY - 0.12, 0);
      snowSlab.rotation.z = -rs * 0.62;
      chalet.add(snowSlab);
    }

    // Warm stone chimney
    const chim = new THREE.Mesh(tracker.geo(new THREE.BoxGeometry(1.5, 4.4, 1.5)), stoneMat);
    chim.position.set(cs.w * 0.22, 2.6 + cs.h + 2.6, cs.d * 0.2);
    chalet.add(chim);

    // Front glowing porch deck & villagers cheering outside
    const porch = new THREE.Mesh(tracker.geo(new THREE.BoxGeometry(cs.w * 0.9, 0.45, 2.6)), timberDarkMat);
    porch.position.set(0, 2.6, cs.d * 0.5 + 1.2);
    chalet.add(porch);

    for (let k = 0; k < 10; k++) {
      if (crowdSpots.length >= 240) break;
      const lx = (rng() - 0.5) * (cs.w * 0.8);
      const lz = cs.d * 0.5 + 1.1 + rng() * 1.1;
      const sinY = Math.sin(chalet.rotation.y);
      const cosY = Math.cos(chalet.rotation.y);
      crowdSpots.push({
        x: chalet.position.x + lx * cosY + lz * sinY,
        y: lowY + 2.84,
        z: chalet.position.z - lx * sinY + lz * cosY,
        yaw: chalet.rotation.y,
      });
    }

    group.add(chalet);
  }

  // Tall gondola / chairlift tower & haul cables off the right flank (+30.5m) with swaying cabins
  const towerZ = zFinish + 22;
  const termZ = zFinish - 36;
  const towerPt = samplePt(terrain, towerZ, 30.8);
  const termPt = samplePt(terrain, termZ, 30.8);
  const towerTopY = towerPt.y + 21.5;
  const termTopY = termPt.y + 15.5;

  // Lift support tower
  const pylon = new THREE.Mesh(tracker.geo(new THREE.CylinderGeometry(0.55, 1.05, 21.5 + 5.5, 8)), steelMat);
  pylon.position.set(towerPt.x, towerPt.y + (21.5 - 5.5) * 0.5, towerPt.z);
  group.add(pylon);
  const crossArm = new THREE.Mesh(tracker.geo(new THREE.BoxGeometry(7.2, 0.8, 0.9)), steelMat);
  crossArm.position.set(towerPt.x, towerTopY, towerPt.z);
  group.add(crossArm);

  // Lift terminal canopy
  addGroundedBox(group, tracker, 7.6, 5.8, 8.8, termPt.x, termPt.y, termPt.z, stoneMat, 5.5);
  addGroundedBox(group, tracker, 8.4, 2.2, 9.6, termPt.x, termPt.y + 13.0, termPt.z, timberWarmMat, 0);
  const termRoof = new THREE.Mesh(tracker.geo(new THREE.BoxGeometry(9.0, 0.8, 10.4)), snowRoofMat);
  termRoof.position.set(termPt.x, termPt.y + 14.5, termPt.z);
  group.add(termRoof);
  for (const s of [-3.4, 3.4]) {
    addGroundedBox(group, tracker, 0.65, 13.0, 0.65, termPt.x + s, termPt.y, termPt.z + 3.4, steelMat, 4.5);
    addGroundedBox(group, tracker, 0.65, 13.0, 0.65, termPt.x + s, termPt.y, termPt.z - 3.4, steelMat, 4.5);
  }

  // Haul cables & 3 swaying gondola cabins
  const cableCurves = [];
  for (const offset of [-2.8, 2.8]) {
    const cStart = new THREE.Vector3(towerPt.x + offset, towerTopY + 12.0, towerZ + 52);
    const cMid = new THREE.Vector3(towerPt.x + offset, towerTopY + 0.2, towerZ);
    const cEnd = new THREE.Vector3(termPt.x + offset, termTopY - 1.2, termZ);
    const curve = new THREE.CatmullRomCurve3([cStart, cMid, cEnd]);
    group.add(new THREE.Mesh(tracker.geo(new THREE.TubeGeometry(curve, 24, 0.09, 4, false)), steelMat));
    cableCurves.push(curve);
  }
  const cabins = [];
  const cabinPlacements = [
    { curve: cableCurves[0], t: 0.26 },
    { curve: cableCurves[0], t: 0.66 },
    { curve: cableCurves[1], t: 0.44 },
  ];
  for (const cp of cabinPlacements) {
    const p = cp.curve.getPoint(cp.t);
    const pivot = new THREE.Group();
    pivot.position.copy(p);
    const arm = new THREE.Mesh(tracker.geo(new THREE.CylinderGeometry(0.08, 0.08, 2.4, 5)), steelMat);
    arm.position.y = -1.2;
    pivot.add(arm);
    const cab = new THREE.Mesh(tracker.geo(new THREE.BoxGeometry(2.3, 2.2, 2.6)), gondolaRedMat);
    cab.position.y = -3.3;
    pivot.add(cab);
    const cabWin = new THREE.Mesh(tracker.geo(new THREE.BoxGeometry(2.4, 1.0, 2.1)), warmGlassMat);
    cabWin.position.y = -3.1;
    pivot.add(cabWin);
    group.add(pivot);
    cabins.push(pivot);
  }

  // Glowing ALPINE RESORT timber archway at zFinish
  const archSpan = 26.0;
  const archCx = safeCenterX(terrain, zFinish);
  const archTopY = maxSpanY(terrain, zFinish, archSpan) + 16.2;
  for (const side of [-1, 1]) {
    const p = samplePt(terrain, zFinish, side * archSpan);
    addGroundedBox(group, tracker, 2.2, archTopY - p.y + 5.5, 2.2, p.x, p.y, p.z, timberDarkMat, 5.5);
    addGroundedBox(group, tracker, 3.0, 2.8, 3.0, p.x, p.y, p.z, stoneMat, 5.5);
  }
  const signTex = makeResortSignTex(tracker);
  const signMat = tracker.mat(new THREE.MeshBasicMaterial({ map: signTex }));
  const signFrame = new THREE.Mesh(tracker.geo(new THREE.BoxGeometry(archSpan * 2 + 4.4, 5.2, 1.8)), timberDarkMat);
  signFrame.position.set(archCx, archTopY + 1.2, zFinish);
  group.add(signFrame);
  const sFront = new THREE.Mesh(tracker.geo(new THREE.PlaneGeometry(34, 4.6)), signMat);
  sFront.position.set(archCx, archTopY + 1.2, zFinish + 0.96);
  group.add(sFront);
  const sBack = sFront.clone();
  sBack.rotation.y = Math.PI;
  sBack.position.z = zFinish - 0.96;
  group.add(sBack);
  // Snow-capped timber gable topper
  const gableCap = new THREE.Mesh(tracker.geo(new THREE.BoxGeometry(archSpan * 2 + 5.6, 0.95, 3.2)), snowRoofMat);
  gableCap.position.set(archCx, archTopY + 4.2, zFinish);
  group.add(gableCap);

  // Overhead warm festoon string-light garlands (>= 15.5m clearance)
  const bulbGeo = tracker.geo(new THREE.SphereGeometry(0.34, 6, 5));
  const bulbMats = [warmGlowMat, tracker.mat(new THREE.MeshBasicMaterial({ color: 0xffc86b }))];
  const bulbs = [];
  for (const gz of [zFinish + 66, zFinish + 36, zFinish - 18, zFinish - 46, zFinish - 74]) {
    for (const side of [-1, 1]) {
      const lp = samplePt(terrain, gz, side * 26.8);
      const poleH = maxSpanY(terrain, gz, 26.8) + 17.5 - lp.y;
      addGroundedBox(group, tracker, 0.55, poleH, 0.55, lp.x, lp.y, lp.z, timberDarkMat, 5.0);
    }
    const line = buildFestoonGarland(
      group,
      tracker,
      terrain,
      gz,
      26.8,
      17.2,
      1.8,
      14,
      timberDarkMat,
      (idx) => bulbMats[idx % bulbMats.length],
      bulbGeo
    );
    bulbs.push(...line.items);
  }

  // Warm wooden lantern posts lining both outer edges (>= 25.5m)
  for (const lz of [zFinish + 72, zFinish + 44, zFinish + 18, zFinish - 16, zFinish - 44, zFinish - 72]) {
    for (const side of [-1, 1]) {
      const lp = samplePt(terrain, lz, side * 25.5);
      addGroundedBox(group, tracker, 0.42, 4.2, 0.42, lp.x, lp.y, lp.z, timberDarkMat, 4.5);
      const arm = new THREE.Mesh(tracker.geo(new THREE.BoxGeometry(1.1, 0.25, 0.25)), timberDarkMat);
      arm.position.set(lp.x - side * 0.45, lp.y + 4.1, lp.z);
      group.add(arm);
      const lantern = new THREE.Mesh(tracker.geo(new THREE.BoxGeometry(0.65, 0.85, 0.65)), warmGlowMat);
      lantern.position.set(lp.x - side * 0.82, lp.y + 3.55, lp.z);
      group.add(lantern);
    }
  }

  // Scattered snow-dusted alpine pines (strictly >= 30.2m laterally across full corridor)
  for (let i = 0; i < 20; i++) {
    const behind = i >= 14;
    const pz = behind ? zFinish - 104 - rng() * 18 : zFinish + 84 - rng() * 170;
    const side = rng() > 0.5 ? 1 : -1;
    const pdx = side * (30.2 + rng() * 20.0);
    const pp = samplePt(terrain, pz, pdx);
    const pine = buildStylizedPine(tracker, 9.5 + rng() * 7.5, seed + i * 37);
    pine.position.set(pp.x, pp.y, pp.z);
    group.add(pine);
  }

  const crowd = buildInstancedSpectators(group, tracker, crowdSpots, seed);
  return (dt, elapsed) => {
    crowd.update(elapsed);
    for (let i = 0; i < cabins.length; i++) {
      cabins[i].rotation.z = Math.sin(elapsed * 0.85 + i * 1.9) * 0.08;
      cabins[i].rotation.x = Math.cos(elapsed * 0.62 + i * 1.3) * 0.05;
    }
    for (let i = 0; i < bulbs.length; i++) {
      const s = 0.88 + Math.sin(elapsed * 2.8 + i * 0.65) * 0.16;
      bulbs[i].scale.setScalar(s);
    }
  };
}

// ---------------------------------------------------------------------------
// Theme 3: WORLD CUP ARENA
// ---------------------------------------------------------------------------
function buildWorldCupArena({ group, tracker, terrain, zFinish, seed, isEnhanced }) {
  const rng = makeRng(seed + 404);
  const crowdSpots = [];

  const darkSteelMat = tracker.mat(new THREE.MeshStandardMaterial({ color: 0x162032, roughness: 0.36, metalness: 0.78 }));
  const slateMat = tracker.mat(new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65, metalness: 0.25, flatShading: true }));
  const cyanMat = tracker.mat(new THREE.MeshBasicMaterial({ color: 0x38e8ff }));
  const goldMat = tracker.mat(new THREE.MeshBasicMaterial({ color: 0xffd15c }));
  const lampGlowMat = tracker.mat(new THREE.MeshBasicMaterial({ color: 0xe6f9ff }));
  const sponsorTex = makeSponsorBoardTex(tracker, '#071426', '#0c2b4a', '#38e8ff', 'WORLD CUP  ·  PRO TOUR');
  const sponsorMat = tracker.mat(new THREE.MeshStandardMaterial({ map: sponsorTex, roughness: 0.38, metalness: 0.28 }));

  // Sleek dark-bordered checkered finish carpet + cyan approach chevrons
  const carpetTex = makeCheckeredCarpetTex(tracker, '#38e8ff', '#ffd15c', true);
  const carpetMat = tracker.mat(
    new THREE.MeshStandardMaterial({ map: carpetTex, roughness: 0.42, metalness: 0.22, polygonOffset: true, polygonOffsetFactor: -1 })
  );
  group.add(buildTerrainRibbon(tracker, terrain, zFinish + 4.8, zFinish - 4.8, 24.0, 22, 4, 0.18, carpetMat));

  // Glowing blue/gold perimeter barriers (+/-24.8m)
  buildEdgeFencing(group, tracker, terrain, zFinish + 294, zFinish - 105, 24.8, 10, darkSteelMat, sponsorMat, 1.65);

  // Dark pro bleachers packed with ~180 spectators + glowing cyan/gold trim
  const bayZs = [zFinish + 252, zFinish + 200, zFinish + 148, zFinish + 110, zFinish + 74, zFinish + 42, zFinish + 10, zFinish - 22, zFinish - 54, zFinish - 84];
  const bayLen = 26.5;
  const rows = 4;
  for (const side of [-1, 1]) {
    for (let bi = 0; bi < bayZs.length; bi++) {
      const bz = bayZs[bi];
      const cx = safeCenterX(terrain, bz);
      const nextZ = bz - 10;
      const nextCx = safeCenterX(terrain, nextZ);
      const slopeYaw = Math.atan2(cx - nextCx, bz - nextZ);
      const lowY = minFootprintY(terrain, cx, bz, side * 35.0, 8.8, bayLen * 0.5);
      const bay = new THREE.Group();
      bay.position.set(cx, 0, bz);
      bay.rotation.y = slopeYaw;

      for (let ri = 0; ri < rows; ri++) {
        const dx = side * (28.8 + ri * 3.4);
        const h = 1.9 + ri * 2.1;
        addGroundedBox(bay, tracker, 3.5, h, bayLen, dx, lowY, 0, ri % 2 === 0 ? slateMat : darkSteelMat, 5.5);

        const edgeStrip = new THREE.Mesh(
          tracker.geo(new THREE.BoxGeometry(0.24, 0.28, bayLen)),
          ri === rows - 1 ? goldMat : cyanMat
        );
        edgeStrip.position.set(dx - side * 1.78, lowY + h - 0.14, 0);
        bay.add(edgeStrip);

        for (let k = 0; k < 5; k++) {
          if (crowdSpots.length >= 420) break;
          const lz = ((k + 0.5) / 5 - 0.5) * (bayLen - 3.0) + (rng() - 0.5) * 1.6;
          const sinY = Math.sin(slopeYaw);
          const cosY = Math.cos(slopeYaw);
          const lx = dx + (rng() - 0.5) * 0.7;
          crowdSpots.push({
            x: cx + lx * cosY + lz * sinY,
            y: lowY + h + 0.02,
            z: bz - lx * sinY + lz * cosY,
            yaw: (side > 0 ? -Math.PI * 0.5 : Math.PI * 0.5) + slopeYaw,
          });
        }
      }
      group.add(bay);
    }
  }

  // Hero dark steel truss gantry arch at zFinish with glowing cyan/gold WORLD CUP boards
  const buildGantry = (gz, label, sub, clearanceH) => {
    const span = 26.2;
    const gcx = safeCenterX(terrain, gz);
    const topY = maxSpanY(terrain, gz, span) + clearanceH;
    for (const side of [-1, 1]) {
      const p = samplePt(terrain, gz, side * span);
      const colH = topY - p.y + 6.0;
      addGroundedBox(group, tracker, 1.9, colH, 1.9, p.x, p.y, p.z, darkSteelMat, 5.5);
      // Glowing vertical cyan edge accent
      const strip = new THREE.Mesh(tracker.geo(new THREE.BoxGeometry(0.32, colH - 2, 0.32)), cyanMat);
      strip.position.set(p.x - side * 1.05, p.y + (colH - 5.5) * 0.5, p.z + 0.9);
      group.add(strip);
    }
    const truss = new THREE.Mesh(tracker.geo(new THREE.BoxGeometry(span * 2 + 4.4, 2.2, 2.4)), darkSteelMat);
    truss.position.set(gcx, topY + 1.0, gz);
    group.add(truss);

    // Top & bottom glowing laser rail bars
    const topBar = new THREE.Mesh(tracker.geo(new THREE.BoxGeometry(span * 2 + 3.0, 0.32, 2.65)), goldMat);
    topBar.position.set(gcx, topY + 2.25, gz);
    group.add(topBar);
    const botBar = new THREE.Mesh(tracker.geo(new THREE.BoxGeometry(span * 2 + 3.0, 0.32, 2.65)), cyanMat);
    botBar.position.set(gcx, topY - 0.25, gz);
    group.add(botBar);

    const bTex = makeFinishBannerTex(tracker, '#071426', '#38e8ff', '#ffd15c', label, sub);
    const bMat = tracker.mat(new THREE.MeshBasicMaterial({ map: bTex }));
    const boardF = new THREE.Mesh(tracker.geo(new THREE.PlaneGeometry(42, 4.6)), bMat);
    boardF.position.set(gcx, topY + 2.5, gz + 1.32);
    group.add(boardF);
    const boardB = boardF.clone();
    boardB.rotation.y = Math.PI;
    boardB.position.z = gz - 1.32;
    group.add(boardB);
  };

  buildGantry(zFinish + 48, 'FINAL SPLIT', 'WORLD CUP CHUTE', 16.5);
  buildGantry(zFinish, 'WORLD CUP', 'FINISH · FINALE', 17.2);

  // 6 towering stadium floodlight rigs
  const mastPts = [];
  for (const mz of [zFinish + 56, zFinish - 8, zFinish - 68]) {
    for (const side of [-1, 1]) {
      const mcx = safeCenterX(terrain, mz);
      const mp = buildFloodlightMast(group, tracker, terrain, mz, side * 35.5, 32, darkSteelMat, darkSteelMat, lampGlowMat, mcx, zFinish - 16);
      mastPts.push({ ...mp, side });
    }
  }

  // 4 sweeping translucent volumetric sky light-beam cones (AdditiveBlending, depthWrite: false)
  const beams = [];
  const beamTex = makeLightBeamTex(tracker);
  const beamMat = tracker.mat(
    new THREE.MeshBasicMaterial({
      map: beamTex,
      color: 0x62f2ff,
      transparent: true,
      opacity: isEnhanced ? 0.24 : 0.09,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  );
  const beamGeo = tracker.geo(new THREE.ConeGeometry(12.5, 86, 16, 1, true));
  beamGeo.translate(0, -43, 0); // pivot at cone apex (spotlight head)

  const beamAnchors = [mastPts[0], mastPts[1], mastPts[4], mastPts[5]];
  for (let i = 0; i < beamAnchors.length; i++) {
    const a = beamAnchors[i];
    if (!a) continue;
    const pivot = new THREE.Group();
    pivot.position.set(a.x, a.y + 0.5, a.z);
    // Point upward into the sky immediately on frame 0
    pivot.rotation.z = Math.PI + a.side * (0.38 + Math.sin(i * 1.6) * 0.28);
    pivot.rotation.x = Math.cos(i * 2.1) * 0.26;
    const cone = new THREE.Mesh(beamGeo, beamMat);
    pivot.add(cone);
    pivot.visible = isEnhanced; // softened/skipped in classic mode
    group.add(pivot);
    beams.push({ pivot, side: a.side, idx: i });
  }

  // Subtle pulsing camera-flash sparkles scattered across the dark bleachers
  const flashCount = 48;
  const flashPos = new Float32Array(flashCount * 3);
  const flashSeed = new Float32Array(flashCount);
  const flashCol = new Float32Array(flashCount * 3);
  for (let i = 0; i < flashCount; i++) {
    const sp = crowdSpots[Math.floor(rng() * crowdSpots.length)] || { x: 0, y: 0, z: zFinish };
    flashPos[i * 3 + 0] = sp.x;
    flashPos[i * 3 + 1] = sp.y + 1.65;
    flashPos[i * 3 + 2] = sp.z;
    flashSeed[i] = rng() * 100.0;
    flashCol[i * 3 + 0] = 1;
    flashCol[i * 3 + 1] = 1;
    flashCol[i * 3 + 2] = 1;
  }
  const flashGeo = tracker.geo(new THREE.BufferGeometry());
  flashGeo.setAttribute('position', new THREE.BufferAttribute(flashPos, 3));
  const flashColAttr = new THREE.BufferAttribute(flashCol, 3);
  flashGeo.setAttribute('color', flashColAttr);
  const flashSprite = makeGlowSpriteTex(tracker);
  const flashMat = tracker.mat(
    new THREE.PointsMaterial({
      size: 3.4,
      map: flashSprite,
      vertexColors: true,
      transparent: true,
      opacity: isEnhanced ? 0.92 : 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    })
  );
  const flashes = new THREE.Points(flashGeo, flashMat);
  flashes.frustumCulled = false;
  group.add(flashes);

  const crowd = buildInstancedSpectators(group, tracker, crowdSpots, seed);
  return (dt, elapsed) => {
    crowd.update(elapsed);
    for (let i = 0; i < beams.length; i++) {
      const b = beams[i];
      // Aim upward into the sky sweeping slowly across the arena
      b.pivot.rotation.z = Math.PI + b.side * (0.38 + Math.sin(elapsed * 0.42 + b.idx * 1.6) * 0.28);
      b.pivot.rotation.x = Math.cos(elapsed * 0.31 + b.idx * 2.1) * 0.26;
    }
    for (let i = 0; i < flashCount; i++) {
      const t = (elapsed * 3.8 + flashSeed[i]) % 7.5;
      const pulse = t < 0.35 ? Math.sin((t / 0.35) * Math.PI) : 0.0;
      const v = pulse * pulse;
      flashCol[i * 3 + 0] = v;
      flashCol[i * 3 + 1] = v * 0.97;
      flashCol[i * 3 + 2] = v * 0.88;
    }
    flashColAttr.needsUpdate = true;
  };
}

// ---------------------------------------------------------------------------
// Public entry point
// ---------------------------------------------------------------------------
export function buildFinishArena({ terrain, zFinish, seed = 1337, themeIdx = null, graphicsMode = 'enhanced' } = {}) {
  const numIdx = Number(themeIdx);
  const resolvedIdx =
    themeIdx !== null && themeIdx !== undefined && Number.isInteger(numIdx) && numIdx >= 0 && numIdx < FINISH_THEMES.length
      ? numIdx
      : Math.abs(Math.floor(Number(seed) || 0)) % FINISH_THEMES.length;

  const theme = FINISH_THEMES[resolvedIdx];
  const isEnhanced = graphicsMode !== 'classic';
  const group = new THREE.Group();
  group.name = `finish-arena-${theme.id}`;

  const tracker = createTracker();
  const ctx = { group, tracker, terrain, zFinish: Number(zFinish) || 0, seed: Number(seed) || 1337, isEnhanced };

  let updateFn = () => {};
  if (theme.idx === 0) updateFn = buildAlpineStadium(ctx);
  else if (theme.idx === 1) updateFn = buildGrandstandsArena(ctx);
  else if (theme.idx === 2) updateFn = buildSkiResortVillage(ctx);
  else updateFn = buildWorldCupArena(ctx);

  let disposed = false;
  return {
    group,
    theme,
    update(dt, elapsed = 0) {
      if (disposed) return;
      updateFn(dt || 0, elapsed || 0);
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      group.clear();
      tracker.dispose();
    },
  };
}
