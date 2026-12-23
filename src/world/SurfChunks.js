// Extra suspended surf chasm architectures (surfThemeIdx 4..8).
// Called from the SurfCourse filling loop; each call builds ONE setpiece and advances zCur.

export function buildExtraSurfChunk(course, ch, ctx) {
  const idx = ch.surfThemeIdx;
  if (idx < 4 || idx > 8) return null;
  const { diff } = ch;
  const { rand, nomY, rampHalfW, rampPeakH, gapScale, sideSpread, zStopFilling } = ctx;
  let { zCur, side } = ctx;
  const T = course.terrain;
  const cx = (z) => T.getValleyCenterX(z);
  const slopeRot = (z) => -T.getValleySlopeX(z) * 0.72;
  const remaining = zCur - zStopFilling;
  const ring = (x, z, up) => course._addRing(x, nomY(z) + up, z);
  const gap = Math.min(35, Math.max(21, gapScale));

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
    // SKY BRIDGE: weaving spine wedges, S-drift, varied length, vertical wave.
    const lenWant = Math.round(42 + rand(40) * 20 - diff * 4);
    const len = Math.max(30, Math.min(clamp(lenWant, 42, 62), Math.max(30, remaining)));
    const zMid = zCur - len * 0.5;
    const drift = (6 + rand(41) * 6) * side;
    const elev = -5.2 - rand(42) * 1.4;
    const hw = Math.max(6.4, rampHalfW - 2.4);
    const rot = slopeRot(zMid) - side * (0.06 + rand(43) * 0.06);
    ramp('wedge', cx(zMid) + drift, zCur, len, hw, hw * 1.15, elev, rot, 1.3);
    const zr = zCur - len * 0.5;
    ring(cx(zr) + drift, zr, 7.4);
    const zg = zCur - len - gap * 0.5;
    ring(cx(zg) + drift * 0.3, zg, 7.2);
    zCur -= len + gap;
    side *= -1;
  } else if (idx === 5) {
    // CRYSTAL CANYON: breathing twin walls, angled entry kicks, weaving rings.
    const len = Math.min(Math.round(72 - diff * 8), Math.max(44, remaining));
    const zMid = zCur - len * 0.5;
    const breathe = Math.sin(rand(51) * 6.283 + len * 0.1);
    const hw = Math.max(8, rampHalfW - 1.2);
    const off = Math.max(hw + 2.8, sideSpread * 0.65 + 3.0) + (breathe * 0.5 + 0.5) * 3.8;
    const rot = slopeRot(zMid);
    const kick = side * (0.05 + rand(52) * 0.05);
    ramp('left_ramp', cx(zMid) + off, zCur, len, hw, rampPeakH, -6.0, rot + kick, 1.2);
    ramp('right_ramp', cx(zMid) - off, zCur, len, hw, rampPeakH, -6.0, rot + kick, 1.2);
    for (const f of [0.25, 0.55, 0.85]) {
      const zr = zCur - len * f;
      ring(cx(zr) + Math.sin(f * 6 + rand(53) * 6.283) * 2.0, zr, 8.0);
    }
    zCur -= len + gap;
    side *= -1;
  } else if (idx === 6) {
    // STORM ABYSS: high outer wall vs low safe wedge, >= 18m separation.
    const len = Math.min(Math.round(66 - diff * 8), Math.max(44, remaining));
    const zMid = zCur - len * 0.5;
    const rot = slopeRot(zMid);
    const wallHw = Math.max(7.2, rampHalfW - 2.0);
    const safeHw = Math.min(14, rampHalfW + 1.0);
    const wallX = cx(zMid) + side * (sideSpread + 3);
    let safeX = cx(zMid) - side * 8.5;
    const minSep = Math.max(18, wallHw + safeHw + 2);
    if (Math.abs(wallX - safeX) < minSep) safeX = wallX - side * minSep;
    ramp(side > 0 ? 'left_ramp' : 'right_ramp', wallX, zCur, len,
      wallHw, rampPeakH + 1.5, -4.6, rot + side * 0.03, 1.4);
    for (const f of [0.35, 0.7]) {
      const zr = zCur - len * f;
      ring(wallX - side * 2, zr, 10.0);
      ring(wallX + side * 1, zr - 3, 10.4);
    }
    const safeLen = Math.max(40, len - 8);
    ramp('wedge', safeX, zCur - 4, safeLen, safeHw, Math.min(16, safeHw * 1.1), -6.6, rot, 1.1);
    zCur -= len + gap;
    side *= -1;
  } else if (idx === 7) {
    // GOLDEN SPIRAL: 3-5 tangent-chained arc segments, trimmed to fit before zStopFilling.
    const segLen = 40;
    const want = 3 + Math.floor(rand(71) * 2.999);
    const fit = Math.max(1, Math.floor((remaining - gap) / (segLen - 2)));
    const segs = Math.min(want, fit);
    const step = (0.08 + rand(72) * 0.06) + diff * 0.03;
    let ax = cx(zCur) + side * 9;
    let az = zCur;
    let rot = slopeRot(az);
    for (let s = 0; s < segs; s++) {
      ramp(side > 0 ? 'left_ramp' : 'right_ramp', ax, az, segLen, rampHalfW, rampPeakH, -5.8,
        rot, s === segs - 1 ? 1.3 : 0.4);
      if (s === 1 || s === segs - 1) {
        ring(ax - Math.sin(rot) * segLen * 0.5 - side * Math.cos(rot) * 4.5,
          az - Math.cos(rot) * segLen * 0.5 + side * Math.sin(rot) * 4.5, 7.2);
      }
      ax -= Math.sin(rot) * (segLen - 2);
      az -= Math.cos(rot) * (segLen - 2);
      const desired = slopeRot(az) + clamp((cx(az) - ax) * 0.012, -0.35, 0.35) - side * step * (s + 1) * 0.5;
      rot += clamp(desired - rot, -0.2, 0.2);
    }
    const zr = az - gap * 0.5;
    ring(ax - Math.sin(rot) * gap * 0.5, zr, 7.4);
    zCur = Math.min(az - gap, zCur - 20);
    side *= -1;
  } else {
    // ZERO-G RINGS: curving transfer arc, 2-3 aligned parabolic ring tunnel.
    const len = Math.min(Math.round(46 - diff * 4), Math.max(38, remaining));
    const zMid = zCur - len * 0.5;
    const rot = slopeRot(zMid) + side * (0.1 + rand(81) * 0.1);
    const x0 = cx(zMid) + side * (5 + rand(82) * 3);
    ramp('wedge', x0, zCur, len, rampHalfW, rampPeakH, -5.8, rot, 1.4);
    const rings = diff > 0.5 ? 3 : 2;
    const zEnd = zCur - len;
    const xEnd = x0 - Math.sin(rot) * len * 0.5;
    for (let i = 1; i <= rings; i++) {
      const t = i / (rings + 1);
      const zr = zEnd - gap * t;
      const xr = xEnd - Math.sin(rot) * gap * t;
      ring(xr, zr, 7.4 + Math.sin(t * Math.PI) * 1.2 - i * 0.2);
    }
    zCur -= len + gap;
    side *= -1;
  }
  return { zCur, side };
}
