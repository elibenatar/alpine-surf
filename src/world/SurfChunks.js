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

  if (idx === 4) {
    // SKY BRIDGE: narrow centered spine wedges, alternating lateral drift, rings on the ridge line.
    const len = Math.min(Math.round(60 - diff * 8), Math.max(40, remaining));
    const zMid = zCur - len * 0.5;
    const drift = (4 + rand(41) * 3) * side;
    const hw = Math.max(6.4, rampHalfW - 2.4);
    ramp('wedge', cx(zMid) + drift, zCur, len, hw, hw * 1.15, -5.6, slopeRot(zMid), 1.3);
    const zr = zCur - len * 0.5;
    ring(cx(zr) + drift, zr, 7.4);
    const zg = zCur - len - gap * 0.5;
    ring(cx(zg) - drift * 0.5, zg, 7.2);
    zCur -= len + gap;
    side *= -1;
  } else if (idx === 5) {
    // CRYSTAL CANYON: twin facing walls flanking the center, rings down the middle.
    const len = Math.min(Math.round(72 - diff * 8), Math.max(44, remaining));
    const zMid = zCur - len * 0.5;
    const off = Math.max(9.5, sideSpread * 0.55);
    const rot = slopeRot(zMid);
    const hw = Math.max(8, rampHalfW - 1.2);
    ramp('left_ramp', cx(zMid) + off, zCur, len, hw, rampPeakH, -6.0, rot, 1.2);
    ramp('right_ramp', cx(zMid) - off, zCur, len, hw, rampPeakH, -6.0, rot, 1.2);
    for (const f of [0.25, 0.55, 0.85]) {
      const zr = zCur - len * f;
      ring(cx(zr), zr, 8.0);
    }
    zCur -= len + gap;
    side *= -1;
  } else if (idx === 6) {
    // STORM ABYSS: risky narrow high outer wall vs wide forgiving low wedge.
    const len = Math.min(Math.round(66 - diff * 8), Math.max(44, remaining));
    const zMid = zCur - len * 0.5;
    const rot = slopeRot(zMid);
    ramp(side > 0 ? 'left_ramp' : 'right_ramp', cx(zMid) + side * (sideSpread + 3), zCur, len,
      Math.max(7.2, rampHalfW - 2.0), rampPeakH + 1.5, -4.6, rot + side * 0.03, 1.4);
    for (const f of [0.35, 0.7]) {
      const zr = zCur - len * f;
      ring(cx(zr) + side * (sideSpread + 1), zr, 10.0);
      ring(cx(zr) + side * (sideSpread + 4), zr - 3, 10.4);
    }
    const safeLen = Math.max(40, len - 8);
    ramp('wedge', cx(zMid) - side * 8.5, zCur - 4, safeLen,
      Math.min(14, rampHalfW + 1.0), Math.min(16, (rampHalfW + 1.0) * 1.1), -6.6, rot, 1.1);
    zCur -= len + gap;
    side *= -1;
  } else if (idx === 7) {
    // GOLDEN SPIRAL: chained S-curve — 4 segments sweeping one way, then 4 the other.
    const segLen = 40;
    const step = 0.11 + diff * 0.04;
    const need = segLen * 8;
    const dir0 = remaining >= need ? 2 : 1;
    for (let sweep = 0; sweep < dir0; sweep++) {
      let ax = cx(zCur) + side * 9;
      let az = zCur;
      let rot = slopeRot(az);
      const segs = dir0 === 2 ? 4 : Math.min(4, Math.max(2, Math.floor(remaining / segLen)));
      for (let s = 0; s < segs; s++) {
        ramp(side > 0 ? 'left_ramp' : 'right_ramp', ax, az, segLen, rampHalfW, rampPeakH, -5.8,
          rot, s === segs - 1 ? 1.3 : 0.4);
        if (s === 1 || s === segs - 1) ring(ax - side * 4, az - segLen * 0.5, 7.2);
        ax -= Math.sin(rot) * (segLen - 2);
        az -= Math.cos(rot) * (segLen - 2);
        rot -= side * step;
        // pull gently back toward valley center so we never leave the canyon
        ax += (cx(az) - ax) * 0.12;
      }
      const zr = az - gap * 0.5;
      ring(cx(zr), zr, 7.4);
      zCur = az - gap;
      side *= -1;
    }
  } else {
    // ZERO-G RINGS: step-down transfer ladder with 2-3 ring aerial boost tunnels.
    const len = Math.min(Math.round(46 - diff * 4), Math.max(38, remaining));
    const zMid = zCur - len * 0.5;
    const rot = slopeRot(zMid) + side * 0.08;
    ramp('wedge', cx(zMid) + side * 6.5, zCur, len, rampHalfW, rampPeakH, -5.8, rot, 1.4);
    const rings = diff > 0.5 ? 3 : 2;
    for (let i = 1; i <= rings; i++) {
      const zr = zCur - len - (gap * i) / (rings + 1);
      ring(cx(zr) - side * (2.5 * (i / rings)), zr, 7.4 - i * 0.4);
    }
    zCur -= len + gap;
    side *= -1;
  }

  return { zCur, side };
}
