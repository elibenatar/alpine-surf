// Extra downhill chunk archetypes (themes 3..10). Called from SurfCourse._buildDownhillChunk.
import { buildCityscapeParkChunk } from './CityParkBuilder.js';
import { buildSkatingPromenadeChunk } from './SkatingPromenadeBuilder.js';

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
    case 3: { // HALFPIPE CANYON — Sculpted superpipe, inward twin walls, lip rings, spine transfers & coping rails
      // Wall-to-wall flow trail gently nudging riders up into the left/right lower transitions
      const pipeTrail = makeTrail(course, ch, ctx, {
        step: 86,
        gateHalf: 7.4,
        swingBase: 9.2,
        swingVar: 3.4,
        sway: null,
      });
      course._addTrailRibbon(pipeTrail);
      trailCorridors.push(pipeTrail);

      // Visual superpipe coping lines & elevated deck flags framing the entire canyon rim
      if (typeof course._addHalfpipeRimMarkers === 'function') {
        course._addHalfpipeRimMarkers(zStart, ctx.zPlayEnd);
      }

      // Exact chord yaw so long 55-80m superpipe walls, spines & rails stay 100% parallel to the meandering U-pipe!
      const pipeRot = (z, len) => {
        const vx0 = T.getValleyCenterX(z);
        const vx1 = T.getValleyCenterX(z - len);
        return Math.atan2(-(vx1 - vx0), len);
      };

      // Helper: spawns an INWARD-facing banked superpipe ice wall flush with the sculpted snow trough!
      // side = -1 (LEFT wall) -> 'right_ramp' (sloped face points +X inward!)
      // side = +1 (RIGHT wall) -> 'left_ramp' (sloped face points -X inward!)
      const addPipeWall = (z, side, {
        length = 64,
        wallOffset = 22.0,
        halfWidth = 10.0,
        peakHeight = 10.8,
        lipLift = 1.15,
        ringFracs = [0.68],
      } = {}) => {
        const vx = T.getValleyCenterX(z);
        const x = vx + side * wallOffset;
        const rot = pipeRot(z, length);
        const toeX = vx + side * (wallOffset - halfWidth);
        const toeY = T.getHeight(toeX, z);
        const wallY = T.getHeight(x, z);
        // Anchor the inner ramp toe cleanly at the snow floor while keeping the full ice wall proud of the snow bank
        const elevOffset = (toeY - wallY) + 0.05;
        const endZ = z - length;

        if (!placed.free(z, endZ, x, halfWidth, 18)) return false;
        const ramp = course._addRamp({
          type: side < 0 ? 'right_ramp' : 'left_ramp',
          x,
          z,
          length,
          halfWidth,
          peakHeight,
          elevOffset,
          rotY: rot,
          lipLift,
        });
        if (!ramp) return false;
        placed.add(z, endZ, x, halfWidth);

        // Float aerial rings cleanly above the upper coping lip with zero clipping!
        for (let r = 0; r < ringFracs.length; r++) {
          const u = length * ringFracs[r];
          const lx = -side * 1.2;
          const rx = ramp.x + lx * ramp.cosY - u * ramp.sinY;
          const rz = ramp.z - lx * ramp.sinY - u * ramp.cosY;
          const lipY = course._evalRampSurfaceY(ramp, 0, u);
          course._addRing(rx, lipY + 4.2, rz);
        }
        return true;
      };

      const railShapes = ['rainbow', 'battleship', 'double_barrel', 'box', 'c_rail'];
      let secIdx = 0;
      let leadSide = rand(55) > 0.5 ? 1 : -1;
      let d = 62;

      while (d <= playLen - 115) {
        const z = zStart - d;
        const vx = T.getValleyCenterX(z);
        const pattern = secIdx % 3;

        if (pattern === 0) {
          // SETPIECE A: Twin Superpipe Corridor (paired inward walls + dual lip rings + optional center spine!)
          const len = 62 + Math.floor(rand(d + 7) * 12);
          const peak = 10.6 + rand(d + 11) * 1.4;
          addPipeWall(z, -1, { length: len, peakHeight: peak, lipLift: 1.15, ringFracs: [0.42, 0.84] });
          addPipeWall(z - 8, 1, { length: len, peakHeight: peak, lipLift: 1.15, ringFracs: [0.56, 0.90] });

          // Every other twin corridor adds a sleek centerline spine wedge for wall-to-spine transfers!
          if ((secIdx % 6) === 0 && placed.free(z - 18, z - 56, vx, 5.5, 16)) {
            const spineZ = z - 20;
            const spineX = T.getValleyCenterX(spineZ);
            course._addRamp({
              type: 'wedge',
              x: spineX,
              z: spineZ,
              length: 34,
              halfWidth: 5.2,
              peakHeight: 4.1,
              elevOffset: -0.3,
              rotY: pipeRot(spineZ, 34),
              lipLift: 0.75,
            });
            placed.add(spineZ, spineZ - 34, spineX, 5.2);
          }
          d += len + 48;
        } else if (pattern === 1) {
          // SETPIECE B: Staggered S-Wall Flow + Centerline Hip Transfer Kicker
          const len1 = 54 + Math.floor(rand(d + 13) * 10);
          addPipeWall(z, leadSide, {
            length: len1,
            peakHeight: 11.2,
            lipLift: 1.2,
            ringFracs: [0.55, 0.88],
          });

          // Centerline hip kicker angled gently toward the opposing wall
          const kickZ = z - Math.round(len1 * 0.62);
          const kickVx = T.getValleyCenterX(kickZ);
          tryKicker(course, placed, kickVx, kickZ, {
            length: 22,
            halfWidth: 6.8,
            peakHeight: 6.2,
            rot: pipeRot(kickZ, 22) - leadSide * 0.08,
            rings: 2,
            ringY: 10.4,
          }, 26);

          // Catch wall on the opposite side downstream!
          const wall2Z = z - len1 - 14;
          if (d + len1 + 78 <= playLen - 55) {
            const len2 = 52 + Math.floor(rand(d + 23) * 10);
            addPipeWall(wall2Z, -leadSide, {
              length: len2,
              peakHeight: 11.2,
              lipLift: 1.2,
              ringFracs: [0.55, 0.88],
            });
            d += len1 + len2 + 56;
          } else {
            d += len1 + 54;
          }
          leadSide *= -1;
        } else {
          // SETPIECE C: Banked Wall + Coping / Spine Steel Rail Choice
          const wallLen = 56 + Math.floor(rand(d + 31) * 10);
          addPipeWall(z, leadSide, {
            length: wallLen,
            peakHeight: 10.8,
            lipLift: 1.1,
            ringFracs: [0.64],
          });

          // Mount a clean steel coping/deck rail along the opposite transition shoulder or centerline spine
          const railOnDeck = (secIdx % 2) === 0;
          const railSide = -leadSide;
          const railZ = z - 12;
          const railVx = T.getValleyCenterX(railZ);
          const railX = railOnDeck ? railVx + railSide * 16.5 : railVx;
          const railLen = 30 + Math.floor(rand(d + 37) * 8);
          tryRail(course, placed, {
            type: 'steel',
            shape: railShapes[(secIdx + stageIdx) % railShapes.length],
            colorVariant: COLORS[(secIdx + stageIdx) % 4],
            curveDir: railSide,
            x: railX,
            z: railZ,
            length: railLen,
            height: railOnDeck ? 1.35 : 1.2,
            rotY: pipeRot(railZ, railLen),
          }, 4.0, 24);

          leadSide *= -1;
          d += wallLen + 48;
        }
        secIdx++;
      }

      scatter(course, ch, ctx, 'halfpipe_rim');
      return true;
    }
    case 4: { // GLACIER MOGULS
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
    case 5: { // MEGA AIRLINE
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
    case 6: { // BIRCH RUN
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
    case 7: { // NIGHT SLALOM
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
    case 8: { // TIMBER LABYRINTH — Tightly packed old-growth forest with 5 narrow interweaving maze paths!
      const laneCount = 5;
      const sampleStep = 26;
      const laneBases = [-38, -19, 0, 19, 38];
      const lanes = Array.from({ length: laneCount }, () => []);
      const phBase = rand(811) * Math.PI * 2;

      // Compact entry mouth (only 34m) so you dive straight into dense towering pines immediately!
      const entryFunnel = [
        { x: T.getValleyCenterX(zStart + 6), z: zStart + 6, halfWidth: 5.5 },
        { x: T.getValleyCenterX(zStart - 16), z: zStart - 16, halfWidth: 5.0 },
        { x: T.getValleyCenterX(zStart - 34), z: zStart - 34, halfWidth: 4.2 },
      ];
      trailCorridors.push(entryFunnel);

      // Helper: evaluates each lane's X at distance d along the chunk, guaranteeing continuous pathing past playLen!
      const evalLaneX = (l, d) => {
        const gz = zStart - d;
        const vx = T.getValleyCenterX(gz);
        const fan = Math.min(1, Math.max(0, (d - 14) / 48));
        // Over the final 80m, smoothly funnel the maze lanes into a guaranteed clear exit corridor past zPlayEnd!
        const exitTaper = Math.min(1, Math.max(0, (playLen - 6 - d) / 80));
        const env = Math.min(fan, exitTaper);
        const base = laneBases[l];
        const wl1 = 84 + l * 17;
        const wl2 = 45 + ((l * 11) % 27);
        const ph = phBase + l * 1.55;
        // Controlled sinuous weave keeps thick 8-14m solid tree walls between lanes (zero wide open clearings!)
        const weave =
          Math.sin(d / wl1 + ph) * 7.6 +
          Math.cos(d / wl2 - ph * 0.7) * 3.1;
        return course._canyonClampX(vx + (base + weave) * env, gz);
      };

      // Build all 5 braided maze paths continuously from entry ALL THE WAY past zPlayEnd (+16m)!
      const dStops = [];
      for (let d = 14; d < playLen; d += sampleStep) dStops.push(d);
      dStops.push(playLen, playLen + 16);

      for (let si = 0; si < dStops.length; si++) {
        const d = dStops[si];
        const gz = zStart - d;
        for (let l = 0; l < laneCount; l++) {
          lanes[l].push({ x: evalLaneX(l, d), z: gz, halfWidth: 3.4 });
        }
      }

      // Narrow groomed snow ribbons (2.0m halfW) matching the tight dense-forest alleys!
      for (let l = 0; l < laneCount; l++) {
        course._addTrailRibbon(lanes[l], 2.0);
        trailCorridors.push(lanes[l]);
      }

      // Guaranteed continuous central exit corridor through the final 95m -> +20m past zPlayEnd (NEVER blocked!)
      const exitSpine = [];
      for (let d = Math.max(40, playLen - 96); d <= playLen + 20; d += 16) {
        const gz = zStart - d;
        exitSpine.push({ x: evalLaneX(2, d), z: gz, halfWidth: 3.8 });
      }
      trailCorridors.push(exitSpine);

      // Crisp narrow diagonal maze cross-link cut-throughs connecting adjacent alleys every ~100m!
      for (let d = 88; d <= playLen - 95; d += 98 + Math.floor(rand(d + 41) * 26)) {
        const lA = Math.floor(rand(d + 53) * (laneCount - 1));
        const lB = lA + 1;
        const zA = zStart - d;
        const zB = zA - 42;
        const xA = course._sampleTrailX(lanes[lA], zA);
        const xB = course._sampleTrailX(lanes[lB], zB);
        const link = [
          { x: xA, z: zA, halfWidth: 3.2 },
          { x: (xA + xB) * 0.5, z: (zA + zB) * 0.5, halfWidth: 3.2 },
          { x: xB, z: zB, halfWidth: 3.2 },
        ];
        course._addTrailRibbon(link, 1.8);
        trailCorridors.push(link);
      }

      // Selective slalom gates along the center & inner alleys (compact width matching the tight tree walls)
      const gateStep = Math.round(62 - diff * 6);
      let gIdx = 0;
      for (let d = 66; d <= playLen - 34; d += gateStep) {
        const gz = zStart - d;
        const lanePick = [2, 1, 3, 2, 0, 4][gIdx % 6];
        const gx = course._sampleTrailX(lanes[lanePick], gz);
        course._addSlalomGate(gx, gz, gIdx % 2 === 0, Math.max(3.6, 4.4 - diff * 0.6));
        gIdx++;
      }

      // Hidden forest alley rewards: fallen timber grind logs & tight glade pillow kickers!
      let featIdx = 0;
      for (let d = 128; d <= playLen - 110; d += 155 + Math.floor(rand(d + 67) * 30)) {
        const fz = zStart - d;
        const laneIdx = (featIdx * 2 + Math.floor(rand(d + 73) * 3)) % laneCount;
        const fx = course._sampleTrailX(lanes[laneIdx], fz);
        const vx0 = T.getValleyCenterX(fz);
        const vx1 = T.getValleyCenterX(fz - 24);
        const rot = Math.atan2(-(vx1 - vx0), 24);

        if (featIdx % 2 === 0) {
          const logLen = 20 + Math.floor(rand(d + 79) * 8);
          if (tryRail(course, placed, {
            type: 'log',
            shape: rand(d + 83) > 0.45 ? 'c_rail' : 'straight',
            curveDir: rand(d + 89) > 0.5 ? 1 : -1,
            x: fx,
            z: fz,
            length: logLen,
            height: 1.0,
            rotY: rot,
          }, 3.6, 45)) {
            trailCorridors.push([
              { x: fx, z: fz + 12, halfWidth: 4.2 },
              { x: fx, z: fz - logLen - 18, halfWidth: 4.2 },
            ]);
          }
        } else {
          if (tryKicker(course, placed, fx, fz, {
            length: 16,
            halfWidth: 4.6,
            peakHeight: 4.8,
            rot,
            rings: 1,
            ringY: 9.2,
          }, 55)) {
            trailCorridors.push([
              { x: fx, z: fz + 10, halfWidth: 4.8 },
              { x: fx, z: fz - 42, halfWidth: 5.2 },
            ]);
          }
        }
        featIdx++;
      }

      scatter(course, ch, ctx, 'labyrinth_forest');
      return true;
    }
    case 9: { // CITYSCAPE PARK — Hillside residential park with terraced concrete staircases & grindable handrails!
      return buildCityscapeParkChunk(course, ch, ctx);
    }
    case 10: { // SKATING PROMENADE — Frozen urban canal skateway with side rinks, footbridges & animated skaters!
      return buildSkatingPromenadeChunk(course, ch, ctx);
    }
    default:
      return false;
  }
}
