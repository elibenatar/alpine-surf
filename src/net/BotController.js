const MAX_BOTS = 5;
const START_Z = -2;
const BOX_PICKUP_DIST_SQ = 4.5 * 4.5;
const BOX_SEEK_MIN_DZ = 8;
const BOX_SEEK_MAX_DZ = 62;
const BOX_SEEK_MAX_DX = 16;
const SURF_HEIGHT_OFFSET = 2.6;
const SNOW_HEIGHT_OFFSET = 0.9;
const MAX_CORRIDOR_DX = 46;
const DEFAULT_SLOPE_GRADE = 0.215;

const BOT_PROFILES = [
  { name: 'POWDER BOT', rider: 'snowboard', color: '#ff6b4a', skill: 1.03 },
  { name: 'APEX',       rider: 'skier',     color: '#a855f7', skill: 0.99 },
  { name: 'FROST',      rider: 'snowboard', color: '#22d3ee', skill: 0.95 },
  { name: 'CARVER',     rider: 'skier',     color: '#facc15', skill: 0.92 },
  { name: 'GLACIER',    rider: 'snowboard', color: '#34d399', skill: 0.88 },
];

const FALLBACK_COLORS = [
  '#fb7185',
  '#38bdf8',
  '#f97316',
  '#4ade80',
  '#e879f9',
  '#fbbf24',
  '#2dd4bf',
  '#c084fc',
  '#ff5277',
  '#60a5fa',
];

function createSeededRng(seed) {
  let state = (Number.isFinite(seed) ? Math.floor(seed) : 4242) >>> 0;
  if (state === 0) state = 0x6d2b79f5;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function normalizeHex(color) {
  return String(color ?? '').trim().toLowerCase();
}

function pickUniqueColor(preferred, usedSet) {
  const prefNorm = normalizeHex(preferred);
  if (prefNorm && !usedSet.has(prefNorm)) {
    usedSet.add(prefNorm);
    return preferred;
  }
  for (let i = 0; i < FALLBACK_COLORS.length; i++) {
    const candidate = FALLBACK_COLORS[i];
    const norm = normalizeHex(candidate);
    if (!usedSet.has(norm)) {
      usedSet.add(norm);
      return candidate;
    }
  }
  return preferred;
}

function cloneLobbyPlayer(bot) {
  return {
    id: bot.id,
    name: bot.name,
    rider: bot.rider,
    color: bot.color,
    isHost: false,
    isBot: true,
    finished: Boolean(bot.finished),
    finishTimeMs: bot.finishTimeMs ?? null,
    progress: bot.progress,
    distance: bot.distance,
  };
}

function writeSnapshot(bot, out) {
  out.x = bot.x;
  out.y = bot.y;
  out.z = bot.z;
  out.vx = bot.vx;
  out.vy = bot.vy;
  out.vz = bot.vz;
  out.yaw = bot.yaw;
  out.railYaw = 0;
  out.state = bot.state;
  out.carveLean = bot.carveLean;
  out.tuckAmount = bot.tuckAmount;
  out.flipAngle = bot.flipAngle;
  out.isGrabbing = bot.isGrabbing;
  out.rider = bot.rider;
  out.color = bot.color;
  out.name = bot.name;
  out.crashed = false;
  out.progress = bot.progress;
  out.distance = bot.distance;
  out.finished = bot.finished;
  out.finishTimeMs = bot.finishTimeMs;
  out.shielded = bot.shieldTimer > 0;
  out.starActive = bot.starTimer > 0;
  out.rocketActive = bot.rocketTimer > 0;
  out.boosting = bot.boostTimer > 0 || bot.starTimer > 0 || bot.rocketTimer > 0;
  out.spinout = bot.spinoutTimer > 0;
  out.isBot = true;
}

/**
 * Host-authoritative AI Bot Controller for Alpine Surf multiplayer races.
 * Drives 1-5 bots smoothly through downhill snow trails and suspended CS-surf chasms,
 * collects '?' item boxes, uses Mario Kart items, and emits snapshots matching the
 * MultiplayerManager contract.
 */
export class BotController {
  constructor(terrain, course) {
    this.terrain = terrain;
    this.course = course;

    this.bots = [];
    this._rng = createSeededRng(1337);
    this._elapsed = 0;
    this._finishZ = null;
    this._snapshotPool = [];
    this._botMap = new Map();
  }

  reset() {
    this.bots.length = 0;
    this._snapshotPool.length = 0;
    this._botMap.clear();
    this._elapsed = 0;
    this._finishZ = null;
  }

  spawnBots(count, seed, finishZ, existingColors = []) {
    this.reset();

    const clampedCount = Math.max(
      0,
      Math.min(MAX_BOTS, Math.floor(Number.isFinite(count) ? count : 0))
    );
    if (clampedCount === 0) return [];

    this._rng = createSeededRng((Number.isFinite(seed) ? seed : 1337) ^ 0x9e3779b9);
    this._finishZ = Number.isFinite(finishZ) ? finishZ : null;

    const usedColors = new Set();
    if (Array.isArray(existingColors)) {
      for (let i = 0; i < existingColors.length; i++) {
        const c = normalizeHex(existingColors[i]);
        if (c) usedColors.add(c);
      }
    }

    const startCenterX =
      this.terrain && typeof this.terrain.getValleyCenterX === 'function'
        ? this.terrain.getValleyCenterX(START_Z)
        : 0;

    const spacing = 3.2;
    const players = [];

    for (let i = 0; i < clampedCount; i++) {
      const profile = BOT_PROFILES[i % BOT_PROFILES.length];
      const color = pickUniqueColor(profile.color, usedColors);
      const laneOffset = (i - (clampedCount - 1) * 0.5) * spacing;
      const startX = startCenterX + laneOffset;
      const startY = this._getSnowHeight(startX, START_Z) + SNOW_HEIGHT_OFFSET;

      // Stagger slight per-bot personality so the pack feels alive
      const skillJitter = (this._rng() - 0.5) * 0.04;
      const baseCruise = (37.5 + this._rng() * 2.5) * (profile.skill + skillJitter);

      const bot = {
        id: `bot-${i + 1}`,
        name: profile.name,
        rider: profile.rider,
        color,
        isHost: false,
        isBot: true,

        x: startX,
        y: startY,
        z: START_Z,
        vx: 0,
        vy: 0,
        vz: 0,
        yaw: 0,
        railYaw: 0,
        speed: 0,
        state: 'RIDING',
        carveLean: 0,
        tuckAmount: 0,
        flipAngle: 0,
        isGrabbing: false,

        progress: 0,
        distance: 0,
        finished: false,
        finishTimeMs: null,
        rank: i + 1,

        // AI steering & motion state
        skill: profile.skill + skillJitter,
        baseCruise,
        lanePref: (i - (clampedCount - 1) * 0.5) * 4.4 + (this._rng() - 0.5) * 3.0,
        weavePhase: this._rng() * Math.PI * 2,
        weaveFreq: 0.48 + this._rng() * 0.24,
        weaveAmp: 5.5 + this._rng() * 4.5,
        surfPhase: this._rng() * Math.PI * 2,
        surfBlend: 0,
        jumpTimer: 0,
        jumpDuration: 0,
        jumpHeight: 0,
        jumpCooldown: 2.5 + this._rng() * 5.0,
        willFlip: false,
        spinoutYawOffset: 0,
        coastSpeed: 0,

        // Item & status timers
        heldItem: null,
        itemCharges: 0,
        itemUseDelay: 0,
        boostTimer: 0,
        shieldTimer: 0,
        starTimer: 0,
        rocketTimer: 0,
        spinoutTimer: 0,
        boxCooldown: 0,
        lastHitBy: null,
      };

      const snapshot = {
        x: bot.x,
        y: bot.y,
        z: bot.z,
        vx: 0,
        vy: 0,
        vz: 0,
        yaw: 0,
        railYaw: 0,
        state: 'RIDING',
        carveLean: 0,
        tuckAmount: 0,
        flipAngle: 0,
        isGrabbing: false,
        rider: bot.rider,
        color: bot.color,
        name: bot.name,
        crashed: false,
        progress: 0,
        distance: 0,
        finished: false,
        finishTimeMs: null,
        shielded: false,
        starActive: false,
        boosting: false,
        spinout: false,
        isBot: true,
      };

      this.bots.push(bot);
      this._botMap.set(bot.id, bot);
      this._snapshotPool.push({ id: bot.id, snapshot });
      players.push(cloneLobbyPlayer(bot));
    }

    return players;
  }

  getPlayers() {
    const out = new Array(this.bots.length);
    for (let i = 0; i < this.bots.length; i++) {
      out[i] = cloneLobbyPlayer(this.bots[i]);
    }
    return out;
  }

  getBotSnapshots() {
    for (let i = 0; i < this.bots.length; i++) {
      writeSnapshot(this.bots[i], this._snapshotPool[i].snapshot);
    }
    return this._snapshotPool;
  }

  applyHitToBot(botId, kind, senderName) {
    const bot = this._botMap.get(botId);
    if (!bot) return null;

    if (bot.starTimer > 0 || bot.rocketTimer > 0) {
      return 'star_deflected';
    }
    if (bot.shieldTimer > 0) {
      bot.shieldTimer = 0;
      return 'shield_blocked';
    }

    const dur = kind === 'blue_avalanche' ? 1.35 : 0.95;
    if (dur > bot.spinoutTimer) {
      bot.spinoutTimer = dur;
    }
    bot.speed = Math.max(11.0, bot.speed * 0.48);
    bot.jumpTimer = 0;
    bot.isGrabbing = false;
    bot.lastHitBy = senderName || null;
    return 'hit';
  }

  update(dt, raceNowMs, raceStartAtMs, finishZ, humanRacers, itemSystem, callbacks) {
    const botCount = this.bots.length;
    if (botCount === 0) return;

    const safeDt = Math.min(0.1, Math.max(0.0001, dt || 0.016));
    const effectiveFinishZ = Number.isFinite(finishZ) ? finishZ : this._finishZ;
    if (Number.isFinite(effectiveFinishZ)) {
      this._finishZ = effectiveFinishZ;
    }

    // Hold bots cleanly at the starting gate until the countdown finishes
    if (!Number.isFinite(raceNowMs) || !Number.isFinite(raceStartAtMs) || raceNowMs < raceStartAtMs) {
      return;
    }

    this._elapsed += safeDt;

    const humans = Array.isArray(humanRacers) ? humanRacers : null;
    const humanCount = humans ? humans.length : 0;
    const totalRacers = botCount + humanCount;
    const grade = this._getSlopeGrade();
    const hasCourseChunks = Boolean(this.course && typeof this.course.getChunkAtZ === 'function');
    const cbs = callbacks || null;

    // Aggregate human pack positions (zero allocations)
    let sumHumanZ = 0;
    let leaderHumanZ = Infinity;
    let validHumans = 0;
    if (humans) {
      for (let h = 0; h < humanCount; h++) {
        const hr = humans[h];
        if (!hr || !Number.isFinite(hr.z)) continue;
        sumHumanZ += hr.z;
        if (hr.z < leaderHumanZ) leaderHumanZ = hr.z;
        validHumans++;
      }
    }
    const avgHumanZ = validHumans > 0 ? sumHumanZ / validHumans : 0;

    // Compute each bot's live race rank (1 = farthest downhill / smallest z)
    for (let i = 0; i < botCount; i++) {
      const bi = this.bots[i];
      let place = 1;
      for (let j = 0; j < botCount; j++) {
        if (i !== j && this.bots[j].z < bi.z) place++;
      }
      if (humans) {
        for (let h = 0; h < humanCount; h++) {
          const hr = humans[h];
          if (hr && Number.isFinite(hr.z) && hr.z < bi.z) place++;
        }
      }
      bi.rank = place;
    }

    const totalSpan = Number.isFinite(effectiveFinishZ) && effectiveFinishZ < START_Z
      ? START_Z - effectiveFinishZ
      : 1;

    for (let i = 0; i < botCount; i++) {
      const bot = this.bots[i];

      // Tick status timers
      if (bot.boostTimer > 0) bot.boostTimer = Math.max(0, bot.boostTimer - safeDt);
      if (bot.shieldTimer > 0) bot.shieldTimer = Math.max(0, bot.shieldTimer - safeDt);
      if (bot.starTimer > 0) bot.starTimer = Math.max(0, bot.starTimer - safeDt);
      if (bot.rocketTimer > 0) bot.rocketTimer = Math.max(0, bot.rocketTimer - safeDt);
      if (bot.spinoutTimer > 0) bot.spinoutTimer = Math.max(0, bot.spinoutTimer - safeDt);
      if (bot.boxCooldown > 0) bot.boxCooldown = Math.max(0, bot.boxCooldown - safeDt);

      const chunk = hasCourseChunks ? this.course.getChunkAtZ(bot.z) : null;
      const isSurf = Boolean(chunk && chunk.kind === 'surf');

      // Blend smoothly between snow & suspended surf corridor height
      const targetBlend = isSurf ? 1 : 0;
      bot.surfBlend += (targetBlend - bot.surfBlend) * Math.min(1, safeDt * 10);

      // Compute competitive target cruise speed with gentle rubber-banding
      let targetSpeed = bot.baseCruise * (isSurf ? 1.18 : 1.0);

      if (!bot.finished && validHumans > 0) {
        // Positive gap = bot is ahead downhill of reference human
        const avgGap = avgHumanZ - bot.z;
        const leaderGap = leaderHumanZ - bot.z;
        const refGap = leaderGap * 0.55 + avgGap * 0.45;
        // Slow gently when far ahead, catch up smoothly when trailing
        const rubber = Math.max(-9.0, Math.min(11.5, -refGap * 0.065));
        targetSpeed += rubber;
      }

      if (bot.rocketTimer > 0) {
        targetSpeed += 22.0;
      } else if (bot.starTimer > 0) {
        targetSpeed += 14.5;
      } else if (bot.boostTimer > 0) {
        targetSpeed += 16.0;
      }

      if (bot.spinoutTimer > 0) {
        targetSpeed = 13.5;
      }

      if (bot.finished) {
        if (bot.coastSpeed <= 0) bot.coastSpeed = Math.max(18, bot.speed);
        bot.coastSpeed = Math.max(8, bot.coastSpeed - safeDt * 14);
        targetSpeed = bot.coastSpeed;
      }

      // Smooth acceleration / braking
      const accelRate = bot.boostTimer > 0 || bot.starTimer > 0 ? 5.2 : bot.spinoutTimer > 0 ? 6.0 : 2.2;
      bot.speed += (targetSpeed - bot.speed) * Math.min(1, safeDt * accelRate);
      if (bot.speed < 0) bot.speed = 0;

      // Lateral steering target: valley center + carving weave + lane pref + box seeking
      const lookAheadZ = bot.z - (isSurf ? 20 : 14);
      const valleyX =
        this.terrain && typeof this.terrain.getValleyCenterX === 'function'
          ? this.terrain.getValleyCenterX(lookAheadZ)
          : 0;
      const nowValleyX =
        this.terrain && typeof this.terrain.getValleyCenterX === 'function'
          ? this.terrain.getValleyCenterX(bot.z)
          : 0;

      const weaveAmp = isSurf ? bot.weaveAmp * 1.25 : bot.weaveAmp;
      const weave = Math.sin(this._elapsed * bot.weaveFreq + bot.weavePhase) * weaveAmp;
      let targetX = valleyX + bot.lanePref * (isSurf ? 0.55 : 1.0) + weave;

      // Steer gently toward an upcoming active '?' box when bot has no item
      if (!bot.heldItem && !bot.finished && bot.spinoutTimer <= 0 && itemSystem && Array.isArray(itemSystem.boxes)) {
        const boxTargetX = this._findSeekBoxX(bot, itemSystem.boxes);
        if (boxTargetX !== null) {
          targetX = boxTargetX;
        }
      }

      // Keep inside safe playable corridor
      const maxOffset = isSurf ? 26 : MAX_CORRIDOR_DX;
      const relTarget = targetX - valleyX;
      if (relTarget > maxOffset) targetX = valleyX + maxOffset;
      else if (relTarget < -maxOffset) targetX = valleyX - maxOffset;

      const dxToTarget = targetX - bot.x;
      const steerGain = isSurf ? 2.6 : 2.3;
      let desiredVx = dxToTarget * steerGain;
      const maxLatSpeed = isSurf ? bot.speed * 0.48 : bot.speed * 0.42;
      if (desiredVx > maxLatSpeed) desiredVx = maxLatSpeed;
      else if (desiredVx < -maxLatSpeed) desiredVx = -maxLatSpeed;

      if (bot.spinoutTimer > 0) {
        desiredVx *= 0.25;
      }

      const prevX = bot.x;
      const prevY = bot.y;
      const prevZ = bot.z;

      const vxBlend = Math.min(1, safeDt * 5.2);
      bot.vx += (desiredVx - bot.vx) * vxBlend;

      // Resolve forward downhill velocity (-Z) from total horizontal speed
      const latSq = bot.vx * bot.vx;
      const spdSq = bot.speed * bot.speed;
      const forwardSpeed = spdSq > latSq ? Math.sqrt(spdSq - latSq) : bot.speed * 0.72;
      bot.vz = -forwardSpeed;

      bot.x += bot.vx * safeDt;
      bot.z += bot.vz * safeDt;

      // Hard safety guardrail against ever clipping outside canyon walls
      const dxFromCenter = bot.x - nowValleyX;
      const guard = MAX_CORRIDOR_DX + 6;
      if (dxFromCenter > guard) {
        bot.x = nowValleyX + guard;
        if (bot.vx > 0) bot.vx = -bot.vx * 0.25;
      } else if (dxFromCenter < -guard) {
        bot.x = nowValleyX - guard;
        if (bot.vx < 0) bot.vx = -bot.vx * 0.25;
      }

      // Vertical positioning: snow ground (+ occasional graceful jumps) vs suspended surf glide
      const snowY = this._getSnowHeight(bot.x, bot.z) + SNOW_HEIGHT_OFFSET;
      bot.surfPhase += safeDt * (2.2 + bot.speed * 0.03);
      const surfBob = Math.sin(bot.surfPhase) * 0.52;
      const surfY = bot.z * grade + SURF_HEIGHT_OFFSET + surfBob;

      let baseY = snowY + (surfY - snowY) * bot.surfBlend;

      if (!isSurf && !bot.finished && bot.spinoutTimer <= 0) {
        if (bot.jumpTimer > 0) {
          bot.jumpTimer -= safeDt;
          const t = 1 - Math.max(0, bot.jumpTimer / bot.jumpDuration);
          const arc = 4 * t * (1 - t); // Smooth parabola 0 -> 1 -> 0
          baseY += arc * bot.jumpHeight;
          bot.state = 'AIR';
          if (bot.willFlip) {
            bot.flipAngle = t * Math.PI * 2;
            bot.isGrabbing = t > 0.2 && t < 0.78;
          } else {
            bot.flipAngle = 0;
            bot.isGrabbing = t > 0.25 && t < 0.75;
          }
          if (bot.jumpTimer <= 0) {
            bot.jumpTimer = 0;
            bot.flipAngle = 0;
            bot.isGrabbing = false;
            bot.jumpCooldown = 4.2 + this._rng() * 6.5;
          }
        } else {
          bot.jumpCooldown -= safeDt;
          bot.flipAngle = 0;
          bot.isGrabbing = false;
          bot.state = 'RIDING';
          if (bot.jumpCooldown <= 0 && bot.speed > 26 && bot.surfBlend < 0.25) {
            bot.jumpDuration = 0.85 + this._rng() * 0.45;
            bot.jumpTimer = bot.jumpDuration;
            bot.jumpHeight = 3.2 + this._rng() * 2.8;
            bot.willFlip = this._rng() < 0.55;
          }
        }
      } else {
        bot.jumpTimer = 0;
        bot.flipAngle = 0;
        bot.isGrabbing = false;
        bot.state = isSurf ? 'SURFING' : 'RIDING';
      }

      if (bot.rocketTimer > 0) {
        const easeOut = Math.min(1, bot.rocketTimer / 0.65);
        baseY += 2.0 + easeOut * 5.2;
        bot.state = 'AIR';
      }
      bot.y = baseY;

      // Update derived vertical velocity & rider orientation
      bot.vx = (bot.x - prevX) / safeDt;
      bot.vy = (bot.y - prevY) / safeDt;
      bot.vz = (bot.z - prevZ) / safeDt;

      const headingYaw = Math.atan2(-bot.vx, -bot.vz);
      if (bot.spinoutTimer > 0) {
        bot.spinoutYawOffset += safeDt * 13.5;
        bot.yaw = headingYaw + bot.spinoutYawOffset;
      } else {
        bot.spinoutYawOffset = 0;
        bot.yaw = headingYaw;
      }

      // Banking carve lean & racing tuck animation
      const rawLean = isSurf
        ? Math.sin(this._elapsed * bot.weaveFreq + bot.weavePhase) * 0.65 + (-bot.vx / 28) * 0.5
        : -bot.vx / 24;
      const targetLean = Math.max(-1, Math.min(1, rawLean));
      bot.carveLean += (targetLean - bot.carveLean) * Math.min(1, safeDt * 8);

      const targetTuck =
        bot.state === 'RIDING' && bot.spinoutTimer <= 0 && bot.speed > 28
          ? Math.min(1, (bot.speed - 26) / 18 + (bot.boostTimer > 0 ? 0.35 : 0))
          : 0;
      bot.tuckAmount += (targetTuck - bot.tuckAmount) * Math.min(1, safeDt * 6);

      // Race distance & progress
      const dist = Math.max(0, START_Z - bot.z);
      bot.distance = dist;
      if (!bot.finished) {
        bot.progress = Number.isFinite(effectiveFinishZ) && effectiveFinishZ < START_Z
          ? Math.max(0, Math.min(1, dist / totalSpan))
          : 0;
      }

      // Item box pickup detection
      if (!bot.finished && bot.boxCooldown <= 0 && itemSystem && Array.isArray(itemSystem.boxes)) {
        this._checkBoxPickup(bot, itemSystem, totalRacers, cbs);
      }

      // Delayed natural item usage
      if (bot.heldItem && !bot.finished && bot.spinoutTimer <= 0) {
        bot.itemUseDelay -= safeDt;
        if (bot.itemUseDelay <= 0) {
          this._useHeldItem(bot, humans, cbs);
        }
      }

      // Finish line detection
      if (!bot.finished && Number.isFinite(effectiveFinishZ) && bot.z <= effectiveFinishZ) {
        bot.finished = true;
        bot.progress = 1;
        bot.finishTimeMs = Math.max(0, Math.round(raceNowMs - raceStartAtMs));
        bot.heldItem = null;
        bot.itemCharges = 0;
        if (cbs && typeof cbs.onBotFinished === 'function') {
          cbs.onBotFinished(bot.id, bot.finishTimeMs);
        }
      }
    }
  }

  _getSlopeGrade() {
    return (
      (this.terrain && this.terrain.map && this.terrain.map.slopeGrade) ||
      DEFAULT_SLOPE_GRADE
    );
  }

  _getSnowHeight(x, z) {
    if (this.terrain && typeof this.terrain.getHeight === 'function') {
      return this.terrain.getHeight(x, z);
    }
    return z * this._getSlopeGrade();
  }

  _findSeekBoxX(bot, boxes) {
    let bestScore = Infinity;
    let bestX = null;

    for (let i = 0; i < boxes.length; i++) {
      const box = boxes[i];
      if (!box || !box.active) continue;
      const dz = bot.z - box.z; // positive = box is ahead downhill
      if (dz < BOX_SEEK_MIN_DZ || dz > BOX_SEEK_MAX_DZ) continue;
      const absDx = Math.abs(box.x - bot.x);
      if (absDx > BOX_SEEK_MAX_DX) continue;
      const score = dz + absDx * 2.2;
      if (score < bestScore) {
        bestScore = score;
        bestX = box.x;
      }
    }

    return bestX;
  }

  _checkBoxPickup(bot, itemSystem, totalRacers, cbs) {
    const boxes = itemSystem.boxes;
    for (let i = 0; i < boxes.length; i++) {
      const box = boxes[i];
      if (!box || !box.active) continue;

      const dx = bot.x - box.x;
      const dy = bot.y - box.y;
      const dz = bot.z - box.z;
      if (dx * dx + dy * dy + dz * dz < BOX_PICKUP_DIST_SQ) {
        const boxIdx = box.idx !== undefined ? box.idx : i;
        if (typeof itemSystem.markBoxPicked === 'function') {
          itemSystem.markBoxPicked(boxIdx);
        } else {
          box.active = false;
          box.respawnTimer = 6.0;
          if (box.mesh) box.mesh.visible = false;
        }
        bot.boxCooldown = 0.4;

        if (cbs && typeof cbs.onBotBoxPickup === 'function') {
          cbs.onBotBoxPickup(bot.id, boxIdx);
        }

        if (!bot.heldItem) {
          const itemId = this._rollItemForRank(bot.rank, totalRacers);
          bot.heldItem = itemId;
          bot.itemCharges = itemId === 'triple_turbo' ? 3 : 1;
          bot.itemUseDelay = 1.2 + this._rng() * 1.8;
        }
        return;
      }
    }
  }

  _rollItemForRank(rank, totalRacers) {
    const total = Math.max(1, totalRacers || 1);
    const place = Math.max(1, Math.min(total, rank || 1));
    const frac = place / total;
    const r = this._rng();

    if (place === 1) {
      // Leader: defensive & trap heavy
      if (r < 0.34) return 'shield';
      if (r < 0.68) return 'slush';
      if (r < 0.86) return 'turbo';
      return 'green_snowball';
    }

    if (frac >= 0.72) {
      // Trailing comeback pool
      if (r < 0.22) return 'rocket_flight';
      if (r < 0.42) return 'aurora_star';
      if (r < 0.62) return 'triple_turbo';
      if (r < 0.80) return 'blue_avalanche';
      if (r < 0.92) return 'red_snowball';
      return 'turbo';
    }

    // Middle pack balanced pool
    if (r < 0.20) return 'turbo';
    if (r < 0.38) return 'green_snowball';
    if (r < 0.56) return 'red_snowball';
    if (r < 0.72) return 'shield';
    if (r < 0.86) return 'slush';
    if (r < 0.94) return 'triple_turbo';
    return 'blue_avalanche';
  }

  _pickTarget(bot, itemId, humans) {
    const botCount = this.bots.length;
    const humanCount = humans ? humans.length : 0;

    if (itemId === 'blue_avalanche') {
      // Overall leader (smallest z) excluding self
      let leader = null;
      let minZ = Infinity;
      for (let i = 0; i < botCount; i++) {
        const b = this.bots[i];
        if (b.id === bot.id || b.finished) continue;
        if (b.z < minZ) {
          minZ = b.z;
          leader = b;
        }
      }
      if (humans) {
        for (let h = 0; h < humanCount; h++) {
          const hr = humans[h];
          if (!hr || !Number.isFinite(hr.z)) continue;
          if (hr.z < minZ) {
            minZ = hr.z;
            leader = hr;
          }
        }
      }
      return leader;
    }

    if (itemId === 'red_snowball' || itemId === 'green_snowball') {
      // Closest rival ahead downhill (fallback to nearest rival overall)
      let bestAhead = null;
      let bestAheadDz = Infinity;
      let bestAny = null;
      let bestAnyDistSq = Infinity;

      for (let i = 0; i < botCount; i++) {
        const b = this.bots[i];
        if (b.id === bot.id || b.finished) continue;
        const dz = bot.z - b.z;
        const dx = b.x - bot.x;
        const dSq = dx * dx + dz * dz;
        if (dz > 2 && dz < bestAheadDz && (itemId === 'red_snowball' || Math.abs(dx) < 28)) {
          bestAheadDz = dz;
          bestAhead = b;
        }
        if (dSq < bestAnyDistSq) {
          bestAnyDistSq = dSq;
          bestAny = b;
        }
      }

      if (humans) {
        for (let h = 0; h < humanCount; h++) {
          const hr = humans[h];
          if (!hr || !Number.isFinite(hr.z)) continue;
          const dz = bot.z - hr.z;
          const dx = (Number.isFinite(hr.x) ? hr.x : 0) - bot.x;
          const dSq = dx * dx + dz * dz;
          if (dz > 2 && dz < bestAheadDz && (itemId === 'red_snowball' || Math.abs(dx) < 28)) {
            bestAheadDz = dz;
            bestAhead = hr;
          }
          if (dSq < bestAnyDistSq) {
            bestAnyDistSq = dSq;
            bestAny = hr;
          }
        }
      }

      return bestAhead || (itemId === 'red_snowball' ? bestAny : null);
    }

    return null;
  }

  _useHeldItem(bot, humans, cbs) {
    const itemId = bot.heldItem;
    if (!itemId) return;

    const targetRacer = this._pickTarget(bot, itemId, humans);

    switch (itemId) {
      case 'turbo':
        bot.boostTimer = Math.max(bot.boostTimer, 2.2);
        bot.heldItem = null;
        bot.itemCharges = 0;
        break;

      case 'triple_turbo':
        bot.boostTimer = Math.max(bot.boostTimer, 1.6);
        bot.itemCharges = Math.max(0, bot.itemCharges - 1);
        if (bot.itemCharges <= 0) {
          bot.heldItem = null;
        } else {
          bot.itemUseDelay = 1.1 + this._rng() * 0.9;
        }
        break;

      case 'shield':
        bot.shieldTimer = 8.0;
        bot.heldItem = null;
        bot.itemCharges = 0;
        break;

      case 'aurora_star':
        bot.starTimer = 6.5;
        bot.spinoutTimer = 0;
        bot.heldItem = null;
        bot.itemCharges = 0;
        break;

      case 'rocket_flight':
        bot.rocketTimer = 4.6;
        bot.spinoutTimer = 0;
        bot.heldItem = null;
        bot.itemCharges = 0;
        break;

      case 'slush':
      case 'green_snowball':
      case 'red_snowball':
      case 'blue_avalanche':
        bot.heldItem = null;
        bot.itemCharges = 0;
        break;

      default:
        bot.heldItem = null;
        bot.itemCharges = 0;
        return;
    }

    if (cbs && typeof cbs.onBotUseItem === 'function') {
      cbs.onBotUseItem(bot, itemId, targetRacer);
    }
  }
}
