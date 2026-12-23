// Extra downhill chunk archetypes (themes 5..10). Called from SurfCourse._buildDownhillChunk.

const COLORS = ['gold', 'cyan', 'magenta', 'mint'];

// Dual-frequency valley sway (sweeping S-weave) seeded per chunk.
function makeSway(ctx, amp1, amp2, wl1, wl2, salt = 0) {
  const ph1 = ctx.rand(901 + salt) * Math.PI * 2;
  const ph2 = ctx.rand(947 + salt) * Math.PI * 2;
  return (d) => amp1 * Math.sin(d / wl1 + ph1) + amp2 * Math.sin(d / wl2 + ph2);
}

function makeTrail(course, ch, ctx, {
  step, gateHalf, swingBase, swingVar, offset = 0, gates = true, flip = false,
  sway = null, offsetFn = null,
}) {
  const { zStart } = ch;
  const { rand, playLen, safeStart } = ctx;
  let side = flip ? -ctx.curSide : ctx.curSide;
  const trail = [];
  for (let d = safeStart; d <= playLen - 22; d += step) {
    const gz = zStart - d;
    const vx = course.terrain.getValleyCenterX(gz);
    const sw = sway ? sway(d) : 0;
    const off = offsetFn ? offsetFn(d) : offset;
    const gx = vx + off + sw + side * (swingBase + rand(d + offset) * swingVar);
    trail.push({ x: gx, z: gz, halfWidth: gateHalf });
    if (gates) course._addSlalomGate(gx, gz, side > 0, gateHalf);
    side *= -1;
  }
  return trail;
}

function rotAt(course, z) {
  return -course.terrain.getValleySlopeX(z - 12) * 0.72;
}

// Footprint registry: features occupy z in [endZ, startZ] (z decreases downhill).
function makePlaced() {
  const list = [];
  return {
    list,
    free(startZ, endZ, x, halfW, gap = 0, xClear = 0) {
      for (const p of list) {
        const zOverlap = startZ + gap > p.endZ && endZ - gap < p.startZ;
        if (!zOverlap) continue;
        if (Math.abs(x - p.x) < halfW + p.halfW + xClear) return false;
      }
      return true;
    },
    add(startZ, endZ, x, halfW) { list.push({ startZ, endZ, x, halfW }); },
  };
}

function kickerRing(course, x, z, o = {}) {
  const { length = 20, halfWidth = 7, peakHeight = 5.6, rot = 0, rings = 1, ringY = 9.6 } = o;
  course._addRamp({
    type: 'kicker', x, z, length, halfWidth, peakHeight, elevOffset: -0.3, rotY: rot, lipLift: 0,
  });
  const rz = z - length - 6;
  for (let i = 0; i < rings; i++) {
    const rzi = rz - i * 7;
    course._addRing(x, course.terrain.getHeight(x, rzi) + ringY + i * 3.4, rzi);
  }
}

function kickerExtent(length, rings) {
  return length + 6 + Math.max(0, rings - 1) * 7 + 4;
}

// Place a kicker (+rings) if clear; returns true on success.
function tryKicker(course, placed, x, z, o, gap = 95) {
  const length = o.length || 20;
  const rings = o.rings || 1;
  const hw = o.halfWidth || 7;
  const endZ = z - kickerExtent(length, rings);
  if (!placed.free(z, endZ, x, hw, gap)) return false;
  kickerRing(course, x, z, o);
  placed.add(z, endZ, x, hw);
  return true;
}

function tryRail(course, placed, o, halfW, gap = 95) {
  const endZ = o.z - o.length;
  if (!placed.free(o.z, endZ, o.x, halfW, gap)) return false;
  course._addRail(o);
  placed.add(o.z, endZ, o.x, halfW);
  return true;
}

function sideLogSpurs(course, ch, ctx, trail, count, fracs, placed, gap = 130) {
  const { zStart } = ch;
  const { rand, playLen, trailCorridors } = ctx;
  for (let s = 0; s < count; s++) {
    let dEntry = Math.round(Math.max(90, Math.min(playLen - 200, playLen * fracs[s % fracs.length])));
    const side = (s + (rand(71) > 0.5 ? 1 : 0)) % 2 === 0 ? 1 : -1;
    const length = [18, 24, 30][Math.floor(rand(dEntry + 9) * 3)];
    const x = course._sampleTrailX(trail, zStart - dEntry) + side * 30;
    // Slide downhill until clear of other features.
    let ok = false;
    for (let t = 0; t < 8; t++) {
      const z = zStart - dEntry;
      if (placed.free(z + 40, z - length - 70, x, 12, gap * 0.4)) { ok = true; break; }
      dEntry += 45;
      if (dEntry > playLen - 160) break;
    }
    if (!ok) continue;
    const z = zStart - dEntry;
    placed.add(z + 40, z - length - 70, x, 12);
    course._addForestSideRailPath(trail, z, side, {
      type: 'log',
      shape: rand(dEntry + 5) > 0.5 ? 'c_rail' : 'straight',
      curveDir: rand(dEntry + 19) > 0.5 ? 1 : -1,
      length,
      height: 1.05,
    }, trailCorridors);
  }
}

function scatter(course, ch, ctx, mode) {
  course._scatterTerrainStage(ch.zStart - (ch.index === 0 ? 30 : 14), ctx.zPlayEnd, ctx.trailCorridors, {
    mode, stageIdx: ch.stageIdx, diff: ch.diff,
  });
}

function shuffled(arr, rand, salt) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand(salt + i * 13.7) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function buildExtraDownhillChunk(course, ch, ctx) {
  const { zStart, stageIdx, diff, downhillThemeIdx } = ch;
  const { rand, playLen, trailCorridors } = ctx;
  const T = course.terrain;
  const placed = makePlaced();

  switch (downhillThemeIdx) {
    case 5: { // HALFPIPE CANYON
      const sway = makeSway(ctx, 16, 7, 150, 62, 5);
      const trail = makeTrail(course, ch, ctx, { step: 90, gateHalf: 8.5, swingBase: 5, swingVar: 6, sway });
      course._addTrailRibbon(trail);
      trailCorridors.push(trail);
      let i = 0;
      let shelfSide = rand(55) > 0.5 ? 1 : -1;
      for (let d = 90; d <= playLen - 90; d += 125 + Math.floor(rand(d + 3) * 20)) {
        const z = zStart - d;
        const vx = T.getValleyCenterX(z);
        const k = i % 4;
        if (k === 0 || k === 2) {
          // alternating banked surf shelves
          shelfSide *= -1;
          const len = 40 + Math.floor(rand(d + 7) * 14);
          const x = vx + shelfSide * 30;
          const endZ = z - len;
          if (placed.free(z, endZ, x, 9, 95)) {
            course._addRamp({
              type: shelfSide < 0 ? 'left_ramp' : 'right_ramp',
              x, z, length: len, halfWidth: 9, peakHeight: 7 + rand(d + 11) * 2.5,
              elevOffset: -0.3, rotY: rotAt(course, z), lipLift: 0,
            });
            placed.add(z, endZ, x, 9);
          }
        } else if (k === 1) {
          const cx = course._sampleTrailX(trail, z);
          const sz = rand(d + 17);
          tryKicker(course, placed, cx, z, {
            length: Math.round(20 + sz * 8), halfWidth: 7 + sz * 2, peakHeight: +(5.8 + sz * 2.2).toFixed(1),
            rot: rotAt(course, z), rings: 1, ringY: 10.5,
          });
        } else {
          const side = -shelfSide;
          tryRail(course, placed, {
            type: 'steel', shape: (i >> 2) % 2 ? 'rainbow' : 'box', colorVariant: COLORS[(i + stageIdx) % 4],
            curveDir: side, x: vx + side * 22, z, length: 30, height: 1.2 + (rand(d + 5) > 0.6 ? 0.5 : 0), rotY: rotAt(course, z),
          }, 4);
        }
        i++;
      }
      scatter(course, ch, ctx, 'powder_bowl');
      return true;
    }
    case 6: { // RAIL YARD
      const sway = makeSway(ctx, 14, 6, 140, 58, 6);
      const trail = makeTrail(course, ch, ctx, { step: 85, gateHalf: 8, swingBase: 4, swingVar: 5, sway });
      course._addTrailRibbon(trail);
      trailCorridors.push(trail);
      const shapes = shuffled(['s_rail', 'dfd', 'battleship', 'double_barrel', 'rainbow', 'c_rail', 'box', 'straight'], rand, 600);
      const lens = { s_rail: 36, dfd: 34, battleship: 32, double_barrel: 30, rainbow: 28, c_rail: 30, box: 22, straight: 34 };
      let si = 0;
      let slot = 0;
      for (let d = 85; d <= playLen - 90; d += 120 + Math.floor(rand(d) * 11)) {
        const z = zStart - d;
        const cx = course._sampleTrailX(trail, z);
        const rot = rotAt(course, z);
        if (slot % 3 === 2) {
          tryKicker(course, placed, cx, z, { length: 20, halfWidth: 7, peakHeight: 5.6, rot });
        } else {
          const shape = shapes[si % 8];
          const col = COLORS[(si + stageIdx) % 4];
          if (shape === 'c_rail' && si % 2 === 0) {
            // twin-lane wishbone C-rails (14m apart, each halfW ~3)
            if (placed.free(z, z - 30, cx, 11, 95)) {
              course._addRail({ type: 'steel', shape, colorVariant: col, curveDir: 1, x: cx - 7, z, length: 30, height: 1.25, rotY: rot });
              course._addRail({ type: 'steel', shape, colorVariant: COLORS[(si + 1) % 4], curveDir: -1, x: cx + 7, z, length: 30, height: 1.25, rotY: rot });
              placed.add(z, z - 30, cx, 11);
            }
          } else if (shape === 'double_barrel') {
            // barrel at cx-11, funbox box at cx+11 staggered 28m downhill: >=22m lateral
            const endZ = z - 28 - 22;
            if (placed.free(z, endZ, cx, 17, 95)) {
              course._addRail({ type: 'steel', shape, colorVariant: col, curveDir: 1, x: cx - 11, z, length: lens[shape], height: 1.3, rotY: rot });
              course._addRail({ type: 'steel', shape: 'box', colorVariant: COLORS[(si + 2) % 4], curveDir: 1, x: cx + 11, z: z - 28, length: 22, height: 1.1, rotY: rot });
              placed.add(z, endZ, cx, 17);
            }
          } else {
            tryRail(course, placed, {
              type: 'steel', shape, colorVariant: col, curveDir: rand(d + 23) > 0.5 ? 1 : -1,
              x: cx, z, length: lens[shape], height: 1.25, rotY: rot,
            }, 5);
          }
          si++;
        }
        slot++;
      }
      scatter(course, ch, ctx, 'powder_bowl');
      return true;
    }
    case 7: { // GLACIER MOGULS
      const sway = makeSway(ctx, 14, 8, 120, 48, 7);
      const baseHalf = Math.max(6.4, 8.4 - diff * 1.6);
      const trail = makeTrail(course, ch, ctx, { step: 52, gateHalf: baseHalf, swingBase: 7, swingVar: 9, sway });
      // variable-width corridor
      trail.forEach((p, n) => { p.halfWidth = baseHalf + Math.sin(n * 0.7 + ctx.rand(31) * 6) * 1.2; });
      course._addTrailRibbon(trail);
      trailCorridors.push(trail);
      for (let d = 170; d <= playLen - 120; d += 220 + Math.floor(rand(d) * 30)) {
        const z = zStart - d;
        // offset mini-kickers off the gate line
        const off = (Math.floor(d / 220) % 2 ? 1 : -1) * (5 + rand(d + 2) * 3);
        const cx = course._sampleTrailX(trail, z) + off;
        tryKicker(course, placed, cx, z, { length: 18, halfWidth: 6, peakHeight: 5.0 + rand(d + 4), rot: rotAt(course, z), rings: 2, ringY: 9.4 }, 130);
      }
      sideLogSpurs(course, ch, ctx, trail, playLen > 800 ? 2 : 1, [0.3, 0.7], placed, 130);
      scatter(course, ch, ctx, 'boulder_field');
      return true;
    }
    case 8: { // MEGA AIRLINE
      const sway = makeSway(ctx, 20, 6, 170, 70, 8);
      const trail = makeTrail(course, ch, ctx, { step: 100, gateHalf: 9, swingBase: 4, swingVar: 6, sway });
      course._addTrailRibbon(trail);
      trailCorridors.push(trail);
      let i = 0;
      for (let d = 130; d <= playLen - 150; d += 170 + (i % 3) * 14) {
        const z = zStart - d;
        const cx = course._sampleTrailX(trail, z);
        const t = Math.min(1, i / 4);
        tryKicker(course, placed, cx, z, {
          length: Math.round(22 + t * 4), halfWidth: 7.5 + t * 1.5, peakHeight: +(6.4 + t * 1.0).toFixed(1),
          rot: rotAt(course, z), rings: 2 + (t > 0.7 ? 1 : 0), ringY: 12,
        }, 100);
        i++;
      }
      scatter(course, ch, ctx, 'powder_bowl');
      return true;
    }
    case 9: { // BIRCH RUN
      const ph = rand(913) * Math.PI * 2;
      const sw = makeSway(ctx, 10, 5, 140, 60, 9);
      const splitAt = (d) => Math.sin(Math.max(0, Math.min(1, d / playLen)) * Math.PI);
      // forks diverge to +/-(8..30) then reconverge; island between
      const leftOff = (d) => -(8 + 24 * splitAt(d)) + sw(d) * 0.6 + Math.sin(d / 95 + ph) * 4;
      const rightOff = (d) => (8 + 24 * splitAt(d)) + sw(d) * 0.6 + Math.sin(d / 80 + ph + 1.7) * 4;
      const leftTrail = makeTrail(course, ch, ctx, { step: 46, gateHalf: 6.2, swingBase: 2.5, swingVar: 4, offsetFn: leftOff });
      const rightTrail = makeTrail(course, ch, ctx, { step: 70, gateHalf: 8.2, swingBase: 2.5, swingVar: 5, offsetFn: rightOff, flip: true, offset: 1 });
      course._addTrailRibbon(leftTrail);
      course._addTrailRibbon(rightTrail);
      trailCorridors.push(leftTrail, rightTrail);
      let n = 0;
      for (let d = 190; d <= playLen - 120; d += 240) {
        const z = zStart - d;
        const trailUse = n % 2 ? rightTrail : leftTrail;
        const lx = course._sampleTrailX(trailUse, z);
        tryKicker(course, placed, lx, z, { length: 19, halfWidth: 6, peakHeight: 5.2, rot: rotAt(course, z) }, 130);
        n++;
      }
      sideLogSpurs(course, ch, ctx, rightTrail, playLen > 800 ? 2 : 1, [0.35, 0.72], placed, 130);
      scatter(course, ch, ctx, 'dense_timber');
      return true;
    }
    case 10: { // NIGHT SLALOM
      const sway = makeSway(ctx, 12, 8, 110, 38, 10);
      const baseStep = Math.round(36 - diff * 6);
      const trail = makeTrail(course, ch, ctx, {
        step: baseStep, gateHalf: Math.max(4.6, 6.4 - diff * 1.6), swingBase: 6, swingVar: 6, sway,
      });
      // rhythm: hairpin chicane every few gates (wider alternation), rollers between
      trail.forEach((p, n) => {
        if (n % 7 === 5) p.x += (n % 2 ? 6 : -6);
      });
      course._addTrailRibbon(trail);
      trailCorridors.push(trail);
      [0.33, 0.7].forEach((f) => {
        const z = zStart - Math.round(playLen * f);
        const cx = course._sampleTrailX(trail, z);
        tryKicker(course, placed, cx, z, { length: 20, halfWidth: 6.4, peakHeight: 5.4, rot: rotAt(course, z) }, 100);
      });
      let n = 0;
      for (let d = 230; d <= playLen - 150; d += 260) {
        const z = zStart - d;
        const side = n % 2 ? 1 : -1;
        const railX = course._canyonClampX(course._sampleTrailX(trail, z) + side * 14, z);
        if (tryRail(course, placed, {
          type: 'steel', shape: n % 2 ? 'rainbow' : 'straight', colorVariant: n % 2 ? 'mint' : 'cyan',
          curveDir: side, x: railX, z, length: 28, height: 1.2, rotY: rotAt(course, z),
        }, 4, 60)) {
          // Carve a clean mini-pocket around the side rail so chute trees never block entry/exit
          trailCorridors.push([
            { x: railX, z: z + 16, halfWidth: 5.5 },
            { x: railX, z: z - 44, halfWidth: 5.5 },
          ]);
        }
        n++;
      }
      scatter(course, ch, ctx, 'chute_slalom');
      return true;
    }
    default:
      return false;
  }
}
