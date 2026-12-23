// Extra downhill chunk archetypes (themes 5..10). Called from SurfCourse._buildDownhillChunk.

const COLORS = ['gold', 'cyan', 'magenta', 'mint'];

function makeTrail(course, ch, ctx, { step, gateHalf, swingBase, swingVar, offset = 0, gates = true, flip = false }) {
  const { zStart } = ch;
  const { rand, playLen, safeStart } = ctx;
  let side = flip ? -ctx.curSide : ctx.curSide;
  const trail = [];
  for (let d = safeStart; d <= playLen - 22; d += step) {
    const gz = zStart - d;
    const vx = course.terrain.getValleyCenterX(gz);
    const gx = vx + offset + side * (swingBase + rand(d + offset) * swingVar);
    trail.push({ x: gx, z: gz, halfWidth: gateHalf });
    if (gates) course._addSlalomGate(gx, gz, side > 0, gateHalf);
    side *= -1;
  }
  return trail;
}

function rotAt(course, z) {
  return -course.terrain.getValleySlopeX(z - 12) * 0.72;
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

function sideLogSpurs(course, ch, ctx, trail, count, fracs) {
  const { zStart, } = ch;
  const { rand, playLen, trailCorridors } = ctx;
  for (let s = 0; s < count; s++) {
    const dEntry = Math.round(Math.max(90, Math.min(playLen - 200, playLen * fracs[s % fracs.length])));
    const side = (s + (rand(71) > 0.5 ? 1 : 0)) % 2 === 0 ? 1 : -1;
    course._addForestSideRailPath(trail, zStart - dEntry, side, {
      type: 'log',
      shape: rand(dEntry + 5) > 0.5 ? 'c_rail' : 'straight',
      curveDir: rand(dEntry + 19) > 0.5 ? 1 : -1,
      length: [18, 24, 30][Math.floor(rand(dEntry + 9) * 3)],
      height: 1.05,
    }, trailCorridors);
  }
}

function scatter(course, ch, ctx, mode) {
  course._scatterTerrainStage(ch.zStart - (ch.index === 0 ? 30 : 14), ctx.zPlayEnd, ctx.trailCorridors, {
    mode, stageIdx: ch.stageIdx, diff: ch.diff,
  });
}

export function buildExtraDownhillChunk(course, ch, ctx) {
  const { zStart, stageIdx, diff, downhillThemeIdx } = ch;
  const { rand, playLen, trailCorridors } = ctx;
  const T = course.terrain;

  switch (downhillThemeIdx) {
    case 5: { // HALFPIPE CANYON
      const trail = makeTrail(course, ch, ctx, { step: 90, gateHalf: 8.5, swingBase: 3, swingVar: 6 });
      course._addTrailRibbon(trail);
      trailCorridors.push(trail);
      let i = 0;
      for (let d = 90; d <= playLen - 90; d += 125) {
        const z = zStart - d;
        const vx = T.getValleyCenterX(z);
        const k = i % 4;
        if (k === 0 || k === 2) {
          const side = k === 0 ? -1 : 1;
          course._addRamp({
            type: side < 0 ? 'left_ramp' : 'right_ramp',
            x: vx + side * 30, z, length: 46, halfWidth: 9, peakHeight: 8,
            elevOffset: -0.3, rotY: rotAt(course, z), lipLift: 0,
          });
        } else if (k === 1) {
          const cx = course._sampleTrailX(trail, z);
          kickerRing(course, cx, z, { length: 24, halfWidth: 8, peakHeight: 6.6, rot: rotAt(course, z), rings: 1, ringY: 10.5 });
        } else {
          const side = Math.floor(d / 125) % 2 ? 1 : -1;
          course._addRail({
            type: 'steel', shape: (i >> 2) % 2 ? 'rainbow' : 'box', colorVariant: COLORS[(i + stageIdx) % 4],
            curveDir: side, x: vx + side * 36, z, length: 30, height: 1.2, rotY: rotAt(course, z),
          });
        }
        i++;
      }
      scatter(course, ch, ctx, 'powder_bowl');
      return true;
    }
    case 6: { // RAIL YARD
      const trail = makeTrail(course, ch, ctx, { step: 85, gateHalf: 8, swingBase: 3, swingVar: 5 });
      course._addTrailRibbon(trail);
      trailCorridors.push(trail);
      const shapes = ['s_rail', 'dfd', 'battleship', 'double_barrel', 'rainbow', 'c_rail', 'box', 'straight'];
      const lens = { s_rail: 36, dfd: 34, battleship: 32, double_barrel: 30, rainbow: 28, c_rail: 30, box: 22, straight: 34 };
      let si = 0;
      let slot = 0;
      for (let d = 85; d <= playLen - 90; d += 120 + Math.floor(rand(d) * 11)) {
        const z = zStart - d;
        const cx = course._sampleTrailX(trail, z);
        const rot = rotAt(course, z);
        if (slot % 3 === 2) {
          kickerRing(course, cx, z, { length: 20, halfWidth: 7, peakHeight: 5.6, rot });
        } else {
          const shape = shapes[si % 8];
          const col = COLORS[(si + stageIdx) % 4];
          if (shape === 'c_rail' && si % 2 === 0) {
            // twin-lane wishbone C-rails
            course._addRail({ type: 'steel', shape, colorVariant: col, curveDir: 1, x: cx - 7, z, length: 30, height: 1.25, rotY: rot });
            course._addRail({ type: 'steel', shape, colorVariant: COLORS[(si + 1) % 4], curveDir: -1, x: cx + 7, z, length: 30, height: 1.25, rotY: rot });
          } else if (shape === 'double_barrel') {
            course._addRail({ type: 'steel', shape, colorVariant: col, curveDir: 1, x: cx - 8, z, length: lens[shape], height: 1.3, rotY: rot });
            course._addRail({ type: 'steel', shape: 'box', colorVariant: COLORS[(si + 2) % 4], curveDir: 1, x: cx + 8, z: z - 24, length: 22, height: 1.1, rotY: rot });
          } else {
            course._addRail({
              type: 'steel', shape, colorVariant: col, curveDir: rand(d + 23) > 0.5 ? 1 : -1,
              x: cx, z, length: lens[shape], height: 1.25, rotY: rot,
            });
          }
          si++;
        }
        slot++;
      }
      scatter(course, ch, ctx, 'powder_bowl');
      return true;
    }
    case 7: { // GLACIER MOGULS
      const trail = makeTrail(course, ch, ctx, { step: 52, gateHalf: Math.max(6.4, 8.4 - diff * 1.6), swingBase: 8, swingVar: 9 });
      course._addTrailRibbon(trail);
      trailCorridors.push(trail);
      for (let d = 170; d <= playLen - 120; d += 220) {
        const z = zStart - d;
        const cx = course._sampleTrailX(trail, z);
        kickerRing(course, cx, z, { length: 20, halfWidth: 7, peakHeight: 5.4, rot: rotAt(course, z), rings: 2, ringY: 9.4 });
      }
      sideLogSpurs(course, ch, ctx, trail, playLen > 800 ? 2 : 1, [0.3, 0.7]);
      scatter(course, ch, ctx, 'boulder_field');
      return true;
    }
    case 8: { // MEGA AIRLINE
      const trail = makeTrail(course, ch, ctx, { step: 100, gateHalf: 9, swingBase: 2, swingVar: 6 });
      course._addTrailRibbon(trail);
      trailCorridors.push(trail);
      let i = 0;
      for (let d = 130; d <= playLen - 150; d += 160 + (i % 3) * 12) {
        const z = zStart - d;
        const cx = course._sampleTrailX(trail, z);
        const t = Math.min(1, i / 4);
        kickerRing(course, cx, z, {
          length: Math.round(22 + t * 4), halfWidth: 7.5 + t * 1.5, peakHeight: +(6.4 + t * 1.0).toFixed(1),
          rot: rotAt(course, z), rings: 2, ringY: 12,
        });
        i++;
      }
      scatter(course, ch, ctx, 'powder_bowl');
      return true;
    }
    case 9: { // BIRCH RUN
      const leftTrail = makeTrail(course, ch, ctx, { step: 46, gateHalf: 6.2, swingBase: 3, swingVar: 5, offset: -26 });
      const rightTrail = makeTrail(course, ch, ctx, { step: 70, gateHalf: 8.2, swingBase: 3, swingVar: 6, offset: 26, flip: true });
      course._addTrailRibbon(leftTrail);
      course._addTrailRibbon(rightTrail);
      trailCorridors.push(leftTrail, rightTrail);
      for (let d = 190; d <= playLen - 120; d += 240) {
        const z = zStart - d;
        const lx = course._sampleTrailX(leftTrail, z);
        kickerRing(course, lx, z, { length: 19, halfWidth: 6, peakHeight: 5.2, rot: rotAt(course, z) });
      }
      sideLogSpurs(course, ch, ctx, rightTrail, playLen > 800 ? 2 : 1, [0.35, 0.72]);
      scatter(course, ch, ctx, 'dense_timber');
      return true;
    }
    case 10: { // NIGHT SLALOM
      const trail = makeTrail(course, ch, ctx, {
        step: Math.round(36 - diff * 6), gateHalf: Math.max(4.6, 6.4 - diff * 1.6), swingBase: 6, swingVar: 6,
      });
      course._addTrailRibbon(trail);
      trailCorridors.push(trail);
      [0.33, 0.7].forEach((f) => {
        const z = zStart - Math.round(playLen * f);
        const cx = course._sampleTrailX(trail, z);
        kickerRing(course, cx, z, { length: 20, halfWidth: 6.4, peakHeight: 5.4, rot: rotAt(course, z) });
      });
      let n = 0;
      for (let d = 230; d <= playLen - 150; d += 260) {
        const z = zStart - d;
        const side = n % 2 ? 1 : -1;
        course._addRail({
          type: 'steel', shape: n % 2 ? 'rainbow' : 'straight', colorVariant: n % 2 ? 'mint' : 'cyan',
          curveDir: side, x: T.getValleyCenterX(z) + side * 40, z, length: 28, height: 1.2, rotY: rotAt(course, z),
        });
        n++;
      }
      scatter(course, ch, ctx, 'chute_slalom');
      return true;
    }
    default:
      return false;
  }
}
