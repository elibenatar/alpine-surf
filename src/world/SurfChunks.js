// Extra suspended surf chasm architectures (surfThemeIdx 4..8).
// Called from the SurfCourse filling loop; each call builds ONE setpiece and advances zCur.
// All rings are strictly gap-only bridge rings (never placed on or beside a surf ramp).

export function buildExtraSurfChunk(course, ch, ctx) {
  const idx = ch.surfThemeIdx;
  if (idx < 4 || idx > 8) return null;
  const { diff } = ch;
  const { rand, nomY, rampHalfW, rampPeakH, gapScale, sideSpread, zStopFilling, queueGapRing } = ctx;
  let { zCur, side } = ctx;
  const T = course.terrain;
  const cx = (z) => T.getValleyCenterX(z);
  const chordRot = (z0, length) => {
    const x0 = cx(z0);
    const x1 = cx(z0 - length);
    return Math.atan2(-(x1 - x0), Math.max(1, length));
  };
  const remaining = zCur - zStopFilling;
  const gapRing = (x, z, up = 5.4) => {
    if (typeof queueGapRing === 'function') queueGapRing(x, z, up);
    else course._addRing(x, nomY(z) + up, z);
  };
  const gap = Math.min(38, Math.max(25, gapScale));

  const ramp = (type, x, z, length, hw, ph, elev, rotY, lip) =>
    course._addRamp({
      type, x, z, length,
      halfWidth: hw,
      peakHeight: ph,
      elevOffset: elev,
      floating: true,
      rotY,
      lipLift: lip,
    });

  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  if (idx === 4) {
    // SKY BRIDGE: weaving spine wedges anchored to valley chord, gap-only bridge ring.
    const lenWant = Math.round(44 + rand(40) * 18 - diff * 4);
    const len = Math.max(32, Math.min(clamp(lenWant, 44, 62), Math.max(32, remaining)));
    const drift = (5.5 + rand(41) * 5.0) * side;
    const elev = -5.6 - rand(42) * 0.9;
    const hw = Math.max(7.0, rampHalfW - 2.0);
    const rot = chordRot(zCur, len) - side * (0.02 + rand(43) * 0.025);
    const x0 = cx(zCur) + drift;
    ramp('wedge', x0, zCur, len, hw, hw * 1.15, elev, rot, 0.65);
    const xEnd = x0 - Math.sin(rot) * len;
    const zEnd = zCur - Math.cos(rot) * len;
    const zg = zEnd - gap * 0.5;
    const nextX = cx(zEnd - gap) - drift * 0.85;
    gapRing((xEnd + nextX) * 0.5, zg, 5.4);
    zCur = zEnd - gap;
    side *= -1;
  } else if (idx === 5) {
    // CRYSTAL CANYON: breathing twin walls cleanly aligned to valley chord, gap-only bridge ring.
    const len = Math.min(Math.round(72 - diff * 8), Math.max(44, remaining));
    const breathe = Math.sin(rand(51) * 6.283 + len * 0.1);
    const hw = Math.max(8.2, rampHalfW - 1.0);
    const off = Math.max(hw + 2.6, sideSpread * 0.65 + 2.8) + (breathe * 0.5 + 0.5) * 3.4;
    const rot = chordRot(zCur, len);
    const baseX = cx(zCur);
    ramp('left_ramp', baseX + off, zCur, len, hw, rampPeakH, -6.1, rot, 0.6);
    ramp('right_ramp', baseX - off, zCur, len, hw, rampPeakH, -6.1, rot, 0.6);
    const zEnd = zCur - Math.cos(rot) * len;
    const zg = zEnd - gap * 0.5;
    gapRing(cx(zg), zg, 5.4);
    zCur = zEnd - gap;
    side *= -1;
  } else if (idx === 6) {
    // STORM ABYSS: high outer wall vs low safe wedge, >= 18m separation, gap-only bridge ring.
    const len = Math.min(Math.round(66 - diff * 8), Math.max(44, remaining));
    const rot = chordRot(zCur, len);
    const wallHw = Math.max(7.6, rampHalfW - 1.6);
    const safeHw = Math.min(14, rampHalfW + 1.0);
    const baseX = cx(zCur);
    const wallX = baseX + side * (sideSpread + 2.5);
    let safeX = baseX - side * 8.5;
    const minSep = Math.max(18, wallHw + safeHw + 2);
    if (Math.abs(wallX - safeX) < minSep) safeX = wallX - side * minSep;
    ramp(side > 0 ? 'left_ramp' : 'right_ramp', wallX, zCur, len,
      wallHw, rampPeakH + 1.4, -4.9, rot - side * 0.02, 0.65);
    const safeLen = Math.max(40, len - 8);
    ramp('wedge', safeX, zCur - 4, safeLen, safeHw, Math.min(16, safeHw * 1.1), -6.5, rot, 0.6);
    const zEnd = zCur - Math.cos(rot) * len;
    const zg = zEnd - gap * 0.5;
    gapRing(cx(zg), zg, 5.5);
    zCur = zEnd - gap;
    side *= -1;
  } else if (idx === 7) {
    // GOLDEN SPIRAL: 3-5 tangent-chained arc segments, gap-only bridge ring after spiral exit.
    const segLen = 40;
    const want = 3 + Math.floor(rand(71) * 2.999);
    const fit = Math.max(1, Math.floor((remaining - gap) / (segLen - 2)));
    const segs = Math.min(want, fit);
    const step = (0.07 + rand(72) * 0.05) + diff * 0.025;
    let ax = cx(zCur) + side * 9;
    let az = zCur;
    let rot = chordRot(az, segLen);
    for (let s = 0; s < segs; s++) {
      ramp(side > 0 ? 'left_ramp' : 'right_ramp', ax, az, segLen, rampHalfW, rampPeakH, -6.0,
        rot, s === segs - 1 ? 0.65 : 0.0);
      ax -= Math.sin(rot) * (segLen - 2);
      az -= Math.cos(rot) * (segLen - 2);
      const desired = chordRot(az, segLen) + clamp((cx(az) - ax) * 0.012, -0.32, 0.32) - side * step * (s + 1) * 0.5;
      rot += clamp(desired - rot, -0.18, 0.18);
    }
    const zr = az - gap * 0.5;
    const exitMidX = (ax - Math.sin(rot) * gap * 0.45 + cx(zr)) * 0.5;
    gapRing(exitMidX, zr, 5.4);
    zCur = Math.min(az - gap, zCur - 20);
    side *= -1;
  } else {
    // ZERO-G RINGS: smooth angled transfer wedges with wider chasm gap & 1-2 aligned gap-only bridge rings.
    const len = Math.min(Math.round(48 - diff * 4), Math.max(38, remaining));
    const wideGap = Math.min(44, gap + 8);
    const rot = chordRot(zCur, len) - side * (0.025 + rand(81) * 0.03);
    const x0 = cx(zCur) + side * (5.0 + rand(82) * 2.5);
    ramp('wedge', x0, zCur, len, rampHalfW, rampPeakH, -6.0, rot, 0.7);
    const xEnd = x0 - Math.sin(rot) * len;
    const zEnd = zCur - Math.cos(rot) * len;
    const nextX = cx(zEnd - wideGap) - side * 5.0;
    const rings = wideGap >= 36 ? 2 : 1;
    for (let i = 1; i <= rings; i++) {
      const t = i / (rings + 1);
      const zr = zEnd - wideGap * t;
      const xr = xEnd + (nextX - xEnd) * t;
      gapRing(xr, zr, 5.4 + Math.sin(t * Math.PI) * 0.6);
    }
    zCur = zEnd - wideGap;
    side *= -1;
  }
  return { zCur, side };
}
