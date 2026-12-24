import * as THREE from 'three';
import { WORLD, SURF_PHYSICS, RIDER_PROFILES } from '../config.js';

/**
 * Authentic Source-Engine (CS:GO / CS2) Surf Physics fused with Alpine Freeride Carving & Tricks.
 *
 * Implements the exact gamemovement.cpp surf loop on steep glacial ramps (normal.y < 0.70) & mid-air:
 *   1. StartGravity (half-step symplectic gravity)
 *   2. AirMove -> AirAccelerate (pure A/D lateral wishdir, 30 u/s cap, uncapped wishspeed accel)
 *   3. TryPlayerMove -> analytical ramp collision + ClipVelocity (overbounce = 1.0, zero ground friction)
 *   4. FinishGravity + final ramp plane clip
 *
 * W/S are excluded from surf/air wishdir and reserved for:
 *   - Frontflip / Backflip while airborne
 *   - Aerodynamic Tuck / Carve Brake while on flat snow
 */
export class SurfPhysics {
  constructor(terrain, course) {
    this.terrain = terrain;
    this.course = course;

    this.profile = RIDER_PROFILES.snowboard;

    // Spatial state
    this.pos = new THREE.Vector3();
    this.vel = new THREE.Vector3();
    this.surfaceNormal = new THREE.Vector3(0, 1, 0);

    // Heading & visual pose
    this.yaw = 0;               // 0 = facing downhill (-Z), + = left, - = right
    this.carveLean = 0;
    this.tuckAmount = 0;
    this.crouchBounce = 0;

    // Movement state: 'GROUND' | 'SURFING' | 'GRINDING' | 'AIRBORNE'
    this.state = 'GROUND';
    this.prevState = 'GROUND';
    this.surfFaceSide = 0;      // +1 right-facing slope (hold A), -1 left-facing slope (hold D)
    this.surfRampRotY = 0;      // Active surf ramp heading for smooth mobile ramp-tangent assist
    this.surfTime = 0;
    this.airTime = 0;
    this.coyoteTimer = 0;
    this.jumpBuffer = 0;
    this.lastRampId = null;
    this.activeRail = null;
    this.railType = null;       // 'steel' | 'log'
    this.railShape = null;      // 'straight' | 'box' | 'rainbow' | 'dfd' | 'battleship' | 'c_rail' | 's_rail' | 'double_barrel'
    this.railLabel = '';
    this.railPointsMult = 1.0;
    this.railProgress = 0;      // 0..1 exact progress along rail/log for end-pop timing!
    this.railYaw = 0;           // World heading of active rail
    this.prevOnKicker = false;
    this.kickerCooldown = 0;
    this.grindSide = 1;         // +1 or -1 boardslide direction
    this.grindTime = 0;
    this.grindPoints = 0;
    this.railCooldown = 0;
    this.onStartDeck = true;

    // CS-Surf telemetry
    this.strafeSync = 0;        // 0..1 live sync meter
    this.speed = 0;
    this.horizSpeed = 0;
    this.speedGainRate = 0;     // u/s gained per second (live telemetry)

    // Trick & combo state
    this.trickSpinAccum = 0;
    this.trickFlipAngle = 0;
    this.trickFlipsDone = 0;
    this.trickFlipDir = 0;
    this.isGrabbing = false;
    this.activeGrabName = '';
    this.grabDuration = 0;
    this.pendingTrickPoints = 0;
    this.pendingTrickLabels = [];
    this.surfChainCount = 0;
    this.trailStreak = 0;
    this.comboMultiplier = 1.0;
    this.comboDecayTimer = 0;

    // Run stats & crash state
    this.score = 0;
    this.distance = 0;
    this.lastEndlessZone = 1;
    this.difficulty = 0;
    this.topSpeedKmh = 0;
    this.bestCombo = 0;
    this.crashed = false;
    this.crashReason = '';
    this.respawnInvuln = 0;

    // Multiplayer item / boost / slipstream / shield / star hooks (0/false in untouched Solo mode)
    this.boostTimer = 0;
    this.boostStrength = 0;
    this.starTimer = 0;
    this.rocketTimer = 0;
    this.rocketSpeed = 64;
    this.spinoutTimer = 0;
    this.shielded = false;
    this.disableAirFlips = false;

    this.onEvent = null;

    this.reset('snowboard');
  }

  setProfile(riderId) {
    this.profile = RIDER_PROFILES[riderId] || RIDER_PROFILES.snowboard;
  }

  reset(riderId) {
    if (riderId) this.setProfile(riderId);

    // Spawn cleanly ON TOP of the elevated CS-Surf start drop-in deck!
    const spawn = this.course.getSpawnPoint();
    this.pos.copy(spawn);
    this.vel.set(0, -1.6, -17.5); // Controlled glide off the start platform straight onto Ramp 1
    this.surfaceNormal.set(0, 1, 0);

    this.yaw = 0;
    this.carveLean = 0;
    this.tuckAmount = 0;
    this.crouchBounce = 0;

    this.state = 'GROUND';
    this.prevState = 'GROUND';
    this.surfFaceSide = 0;
    this.surfRampRotY = 0;
    this.surfTime = 0;
    this.airTime = 0;
    this.coyoteTimer = 0;
    this.jumpBuffer = 0;
    this.lastRampId = null;
    this.activeRail = null;
    this.railType = null;
    this.railShape = null;
    this.railLabel = '';
    this.railPointsMult = 1.0;
    this.railProgress = 0;
    this.grindTime = 0;
    this.grindPoints = 0;
    this.railCooldown = 0;
    this.prevOnKicker = false;
    this.kickerCooldown = 0;
    this.onStartDeck = Boolean(this.course.startPlatform);
    this.strafeSync = 0;
    this.speedGainRate = 0;

    this._resetAirTricks();
    this.surfChainCount = 0;
    this.trailStreak = 0;
    this.comboMultiplier = 1.0;
    this.comboDecayTimer = 0;

    this.score = 0;
    this.distance = 0;
    this.lastEndlessZone = 1;
    this.difficulty = 0;
    this.topSpeedKmh = 0;
    this.bestCombo = 0;
    this.crashed = false;
    this.crashReason = '';
    this.respawnInvuln = 0;
    this.boostTimer = 0;
    this.boostStrength = 0;
    this.starTimer = 0;
    this.rocketTimer = 0;
    this.rocketSpeed = 64;
    this.spinoutTimer = 0;
    this.shielded = false;
    this.disableAirFlips = false;
    this.scenicMode = false;
  }

  respawnAt(spawnVec) {
    this.crashed = false;
    this.crashReason = '';
    this.pos.copy(spawnVec);
    this.vel.set(0, -1.0, -20.0);
    this.surfaceNormal.set(0, 1, 0);
    this.yaw = 0;
    this.activeRail = null;
    this.railType = null;
    this.railShape = null;
    this.railLabel = '';
    this.railPointsMult = 1.0;
    this.railProgress = 0;
    this.railCooldown = 0;
    this.grindTime = 0;
    this.grindPoints = 0;
    this.trickFlipAngle = 0;
    this.trickFlipsDone = 0;
    this.trickFlipDir = 0;
    this.trickSpinAccum = 0;
    this.isGrabbing = false;
    this.activeGrabName = '';
    this.grabDuration = 0;
    this.pendingTrickPoints = 0;
    this.pendingTrickLabels = [];
    this.state = 'AIRBORNE';
    this.prevState = 'AIRBORNE';
    this.airTime = 0;
    this.surfTime = 0;
    this.respawnInvuln = 2.2;
    this.boostTimer = 0;
    this.boostStrength = 0;
    this.starTimer = 0;
    this.rocketTimer = 0;
    this.rocketSpeed = 64;
    this.spinoutTimer = 0;
    this.coyoteTimer = 0.2;
    this.prevOnKicker = false;
    this.kickerCooldown = 0.15;
    this.onStartDeck = false;
    this.speed = this.vel.length();
    this.horizSpeed = Math.hypot(this.vel.x, this.vel.z);
  }

  _resetAirTricks() {
    this.trickSpinAccum = 0;
    this.trickFlipAngle = 0;
    this.trickFlipsDone = 0;
    this.trickFlipDir = 0;
    this.isGrabbing = false;
    this.activeGrabName = '';
    this.grabDuration = 0;
    this.pendingTrickPoints = 0;
    this.pendingTrickLabels = [];
  }

  _emit(type, payload = {}) {
    if (this.onEvent) this.onEvent(type, payload);
  }

  applyTurboBoost(duration = 2.0, strength = 16) {
    this.boostTimer = Math.max(this.boostTimer, duration);
    this.boostStrength = Math.max(this.boostStrength, strength);
    const impulse = strength * 0.45;
    const hLen = Math.hypot(this.vel.x, this.vel.z);
    if (hLen > 0.5) {
      this.vel.x += (this.vel.x / hLen) * impulse;
      this.vel.z += (this.vel.z / hLen) * impulse;
    } else {
      this.vel.x += -Math.sin(this.yaw) * impulse;
      this.vel.z += -Math.cos(this.yaw) * impulse;
    }
  }

  applyStarPower(duration = 7.0, strength = 22) {
    this.starTimer = Math.max(this.starTimer, duration);
    this.boostTimer = Math.max(this.boostTimer, duration);
    this.boostStrength = Math.max(this.boostStrength, strength);
    const impulse = strength * 0.35;
    const hLen = Math.hypot(this.vel.x, this.vel.z);
    if (hLen > 0.5) {
      this.vel.x += (this.vel.x / hLen) * impulse;
      this.vel.z += (this.vel.z / hLen) * impulse;
    } else {
      this.vel.x += -Math.sin(this.yaw) * impulse;
      this.vel.z += -Math.cos(this.yaw) * impulse;
    }
    this._emit('star_power', { duration, strength });
  }

  applyRocketFlight(duration = 4.6, speed = 64) {
    this.rocketTimer = Math.max(this.rocketTimer, duration);
    this.rocketSpeed = Math.max(52, speed || 64);
    this.boostTimer = Math.max(this.boostTimer, duration);
    this.boostStrength = Math.max(this.boostStrength, 20);
    this.onRail = false;
    this.railRef = null;
    this.onStartDeck = false;
    this.trickFlipAngle = 0;
    this.spinoutTimer = 0;
    this.state = 'AIRBORNE';
    this._emit('rocket_flight', { duration, speed: this.rocketSpeed });
  }

  isRocketActive() {
    return this.rocketTimer > 0;
  }

  isStarActive() {
    return this.starTimer > 0;
  }

  isBoosting() {
    return this.boostTimer > 0 || this.rocketTimer > 0;
  }

  applySpinout(duration = 0.95) {
    if (this.starTimer > 0 || this.rocketTimer > 0) return;
    this.spinoutTimer = duration;
    this.vel.x *= 0.58;
    this.vel.z *= 0.58;
    if (this.state === 'GROUND') {
      this.vel.y = Math.max(this.vel.y, 0) + 2.8;
    }
    this._emit('spinout', { duration });
  }

  applyDraftBoost(dt, strength = 1.0) {
    if (this.crashed || dt <= 0) return;
    const draftCap = SURF_PHYSICS.MAX_VELOCITY + 6;
    const hSpd = Math.hypot(this.vel.x, this.vel.z);
    if (hSpd >= draftCap) return;
    const dirX = -Math.sin(this.yaw);
    const dirZ = -Math.cos(this.yaw);
    const accel = 12.5 * strength * dt;
    this.vel.x += dirX * accel;
    this.vel.z += dirZ * accel;
    const newH = Math.hypot(this.vel.x, this.vel.z);
    if (newH > draftCap) {
      const scale = draftCap / newH;
      this.vel.x *= scale;
      this.vel.z *= scale;
    }
  }

  setShielded(flag) {
    this.shielded = Boolean(flag);
  }

  /**
   * Fixed-timestep physics update (120 Hz)
   */
  step(dt, input) {
    if (this.crashed) {
      this.vel.y -= WORLD.GRAVITY * dt;
      this.pos.addScaledVector(this.vel, dt);
      const gy = this.terrain.getHeight(this.pos.x, this.pos.z) + 0.65;
      if (this.pos.y < gy) {
        this.pos.y = gy;
        this.vel.y = Math.max(0, -this.vel.y * 0.25);
        this.vel.x *= Math.max(0, 1 - 4.0 * dt);
        this.vel.z *= Math.max(0, 1 - 4.0 * dt);
      }
      this.speed = this.vel.length();
      return;
    }

    this.prevState = this.state;
    const prevSpeed = this.vel.length();
    this.difficulty = this.course.getDifficultyAtZ(this.pos.z);

    if (input.jumpPressed) {
      this.jumpBuffer = SURF_PHYSICS.JUMP_BUFFER_TIME;
    } else if (this.jumpBuffer > 0) {
      this.jumpBuffer = Math.max(0, this.jumpBuffer - dt);
    }
    if (this.railCooldown > 0) {
      this.railCooldown = Math.max(0, this.railCooldown - dt);
    }
    if (this.kickerCooldown > 0) {
      this.kickerCooldown = Math.max(0, this.kickerCooldown - dt);
    }
    if (this.respawnInvuln > 0) {
      this.respawnInvuln = Math.max(0, this.respawnInvuln - dt);
    }

    const activeBoostStrength = this.boostTimer > 0 ? this.boostStrength : 0;
    if (this.boostTimer > 0) {
      const boostAccel = activeBoostStrength * 1.15 * dt;
      const hSpdBoost = Math.hypot(this.vel.x, this.vel.z);
      if (hSpdBoost > 0.5) {
        this.vel.x += (this.vel.x / hSpdBoost) * boostAccel;
        this.vel.z += (this.vel.z / hSpdBoost) * boostAccel;
      } else {
        this.vel.x += -Math.sin(this.yaw) * boostAccel;
        this.vel.z += -Math.cos(this.yaw) * boostAccel;
      }
      this.boostTimer = Math.max(0, this.boostTimer - dt);
      if (this.boostTimer <= 0) {
        this.boostStrength = 0;
      }
    }

    const starActive = this.starTimer > 0;
    if (starActive) {
      this.starTimer = Math.max(0, this.starTimer - dt);
    }

    // Jet Rocket flight override: high-speed low-altitude flight above trees, boulders & chasms!
    if (this.rocketTimer > 0) {
      this.rocketTimer = Math.max(0, this.rocketTimer - dt);
      const strafeInput =
        input.touchActive && Math.abs(input.touchX) > 0.08
          ? input.touchX
          : (input.right ? 1 : 0) - (input.left ? 1 : 0);

      const aheadZ = this.pos.z - 16;
      const centerX =
        typeof this.terrain?.getValleyCenterX === 'function'
          ? this.terrain.getValleyCenterX(aheadZ)
          : 0;
      const desiredX = centerX + strafeInput * 14.0;
      const steerVx = Math.max(-26, Math.min(26, (desiredX - this.pos.x) * 3.4));

      const slopeGrade = (this.terrain?.map && this.terrain.map.slopeGrade) || WORLD.SLOPE_GRADE;
      const isSurf = this.course?.getChunkAtZ?.(this.pos.z)?.kind === 'surf';
      const groundY = isSurf
        ? this.pos.z * slopeGrade
        : this.terrain.getHeight(this.pos.x, this.pos.z);
      const slopeY = this.pos.z * slopeGrade;
      const easeOut = Math.min(1, this.rocketTimer / 0.65);
      const hoverH = 2.8 + easeOut * 5.2;
      const targetY = Math.max(groundY, slopeY) + hoverH;
      const targetVy = Math.max(-22, Math.min(24, (targetY - this.pos.y) * 5.2));

      const cruiseSpd = this.rocketSpeed * (0.78 + 0.22 * easeOut);
      this.vel.x += (steerVx - this.vel.x) * Math.min(1, dt * 8);
      this.vel.y += (targetVy - this.vel.y) * Math.min(1, dt * 8);
      this.vel.z += (-cruiseSpd - this.vel.z) * Math.min(1, dt * 8);

      this.pos.addScaledVector(this.vel, dt);

      const targetYaw = Math.atan2(-this.vel.x, -this.vel.z);
      const yawDiff = Math.atan2(Math.sin(targetYaw - this.yaw), Math.cos(targetYaw - this.yaw));
      this.yaw += yawDiff * Math.min(1, dt * 10);
      this.carveLean += (strafeInput * 0.65 - this.carveLean) * Math.min(1, dt * 9);
      this.tuckAmount += (1.0 - this.tuckAmount) * Math.min(1, dt * 10);
      this.trickFlipAngle *= Math.max(0, 1 - dt * 10);
      this.state = 'AIRBORNE';
      this.prevState = 'AIRBORNE';
      this.airTime = 0.2;
      this.distance = Math.max(this.distance, -this.pos.z);
      this.speed = this.vel.length();
      this.speedKmh = this.speed * 3.6;
      if (this.speedKmh > this.topSpeedKmh) this.topSpeedKmh = this.speedKmh;

      if (this.rocketTimer <= 0) {
        this.respawnInvuln = Math.max(this.respawnInvuln, 1.35);
      }
      return;
    }

    const spinningOut = this.spinoutTimer > 0;
    if (spinningOut) {
      this.spinoutTimer = Math.max(0, this.spinoutTimer - dt);
    }

    // 1. Update View Yaw: 1:1 Mouse Look + Classic CS-Surf Turnbinds (Q/+left, E/+right, Arrows)
    const prevYaw = this.yaw;
    let yawDelta = 0;

    if (input.mouseDeltaX !== 0) {
      yawDelta -= input.mouseDeltaX * SURF_PHYSICS.MOUSE_SENSITIVITY;
    }

    // Turnbinds (+left via Q/ArrowLeft, +right via E/ArrowRight) at constant smooth cl_yawspeed
    const turnBind = (input.turnLeft ? 1 : 0) - (input.turnRight ? 1 : 0);
    if (turnBind !== 0) {
      yawDelta += turnBind * SURF_PHYSICS.TURN_BIND_YAWSPEED * dt;
    }

    // Lateral strafe input: A = -1 (left), D = +1 (right), or smooth analog mobile touch (-1..+1)
    let strafeInput = (input.right ? 1 : 0) - (input.left ? 1 : 0);
    if (input.touchActive && Math.abs(input.touchX) > 0.08) {
      strafeInput = input.touchX;
    }

    // Subtle steering assist when player isn't using mouse/right-thumb look/turnbinds
    const manualTurning = input.pointerLocked || input.mouseDrag || input.touchLookActive || turnBind !== 0;
    if (!manualTurning && this.state !== 'GRINDING') {
      if (this.state === 'SURFING' && input.isMobile) {
        // Smart 1-Thumb Mobile Surf Flow Assist:
        // 1) Smoothly curve camera heading along active ramp angle so spirals & angled walls flow cleanly
        const rampDiff = Math.atan2(
          Math.sin(this.surfRampRotY - this.yaw),
          Math.cos(this.surfRampRotY - this.yaw)
        );
        yawDelta += rampDiff * Math.min(1, dt * 4.8);
        // 2) Pushing thumb AWAY from the ramp wall smoothly aims exit heading off the lip toward the next wall
        if (this.surfFaceSide !== 0 && strafeInput * this.surfFaceSide > 0.14) {
          yawDelta -= strafeInput * 1.15 * dt;
        }
      } else if (Math.abs(strafeInput) > 0.05 && this.state !== 'SURFING') {
        const rate = this.state === 'AIRBORNE' ? (input.touchActive ? 1.85 : 1.05) : 1.25;
        yawDelta -= strafeInput * rate * dt;
      }
    }

    if (spinningOut) {
      yawDelta *= 0.45;
      strafeInput *= 0.35;
    }

    this.yaw += yawDelta;

    // On flat snow or surf ramps, keep yaw cleanly wrapped toward downhill hemisphere;
    // in mid-air allow full unrestricted 360/720/1080 trick spins!
    if (this.state !== 'AIRBORNE') {
      this.yaw = Math.atan2(Math.sin(this.yaw), Math.cos(this.yaw));
      this.yaw = Math.max(-1.42, Math.min(1.42, this.yaw));
    }

    const actualYawRate = (this.yaw - prevYaw) / dt;

    // Horizontal forward & right basis vectors from view yaw
    const fwdX = -Math.sin(this.yaw);
    const fwdZ = -Math.cos(this.yaw);
    const rightX = Math.cos(this.yaw);
    const rightZ = -Math.sin(this.yaw);

    // 2. Detect Surface Contact (Rail/Log, Start Deck, Steep CS-Surf Ramps, Kickers, Snow Terrain)
    const railHit =
      this.railCooldown <= 0
        ? this.course.queryRailContact(this.pos, this.activeRail)
        : null;
    const deckHit = railHit ? null : this.course.queryStartPlatform(this.pos, 0.94);
    const rampHit = railHit || deckHit ? null : this.course.queryRampContact(this.pos, 0.94);
    const groundY = this.terrain.getHeight(this.pos.x, this.pos.z);
    const groundNormal = this.terrain.getNormal(this.pos.x, this.pos.z);

    let onRail = false;
    let onSurfRamp = false;
    let onKicker = false;
    let onStandableGround = false;
    this.onStartDeck = false;

    const maxRailVy = this.state === 'GRINDING' ? 14.0 : 5.5;
    if (railHit && this.vel.y <= maxRailVy) {
      onRail = true;
      this.activeRail = railHit.rail;
      this.railType = railHit.type;
      this.railShape = railHit.shape || 'straight';
      this.railLabel = railHit.label || (railHit.type === 'log' ? 'TIMBER LOG' : 'RAIL GRIND');
      this.railPointsMult = railHit.pointsMult || 1.0;
      this.railProgress = railHit.progress ?? 0;
      this.railYaw = railHit.rotY;
      const pull = Math.min(1, dt * 24);
      this.pos.x += (railHit.centerX - this.pos.x) * pull;
      this.pos.z += (railHit.centerZ - this.pos.z) * pull;
      // Smoothly lift onto the rail bar on initial entry instead of hard teleporting in 1 frame
      const targetY = railHit.railTopY + 0.88;
      if (this.state === 'GRINDING') {
        this.pos.y = targetY;
      } else {
        this.pos.y += (targetY - this.pos.y) * Math.min(1, dt * 32);
      }
      this.surfaceNormal.copy(railHit.normal);
    } else if (deckHit && this.vel.y <= 6.0) {
      onStandableGround = true;
      this.onStartDeck = true;
      this.pos.y = deckHit.surfY + 0.88;
      this.surfaceNormal.copy(deckHit.normal);
    } else if (rampHit) {
      const vn = this.vel.dot(rampHit.normal);
      if (rampHit.isKicker && this.kickerCooldown <= 0) {
        // Stay smoothly glued to curved kicker transitions from entry all the way to the exact lip (zero bounce!)
        if (vn < 8.5 || this.prevOnKicker) {
          onKicker = true;
          onStandableGround = true;
          this.surfaceNormal.copy(rampHit.normal);
          this.pos.y = rampHit.surfY + 0.86;
          this._clipVelocity(rampHit.normal, 1.0);
        }
      } else if (!rampHit.isKicker && vn < 6.5) {
        if (rampHit.normal.y >= SURF_PHYSICS.STANDABLE_NORMAL_Y) {
          onStandableGround = true;
          this.surfaceNormal.copy(rampHit.normal);
          this.pos.y = Math.max(this.pos.y, rampHit.surfY + 0.86);
        } else {
          // Authentic Source Rule: normal.y < 0.70 -> UNSTANDABLE SURF RAMP!
          onSurfRamp = true;
          this.surfaceNormal.copy(rampHit.normal);
          this.surfFaceSide = rampHit.faceSide;
          if (rampHit.ramp && Number.isFinite(rampHit.ramp.rotY)) {
            this.surfRampRotY = rampHit.ramp.rotY;
          }
          if (rampHit.penetration > 0) {
            // Smooth bounded pushout prevents 1-frame outward "bounce" teleports on angled ramp entry
            const push = Math.min(rampHit.penetration, 0.38);
            this.pos.addScaledVector(rampHit.normal, push);
          }
        }
      }
    }

    if (!onRail && !onSurfRamp && !onStandableGround) {
      // Grounded snow contour-hugging: if we were already carving on snow (not jumping / not off a kicker),
      // stay planted across gentle snow rollers instead of accidentally launching sky-high!
      const wasCarvingSnow = this.prevState === 'GROUND' && !this.onStartDeck && this.vel.y < 3.2;
      const stickThreshold = wasCarvingSnow ? SURF_PHYSICS.GROUND_STICK_DIST : 0.96;
      if (this.pos.y <= groundY + stickThreshold && this.vel.y <= 6.5) {
        onStandableGround = true;
        this.pos.y = groundY + 0.88;
        this.surfaceNormal.copy(groundNormal);
        // Project velocity smoothly downward onto the snow contour
        const vn = this.vel.dot(groundNormal);
        if (wasCarvingSnow && vn > 0) {
          this.vel.addScaledVector(groundNormal, -vn * 0.85);
        }
      }
    }

    // 3. State Transitions & Landing Evaluation
    if (onRail) {
      if (this.state === 'AIRBORNE') {
        this._handleLanding(false, null);
      }
      if (this.state !== 'GRINDING') {
        this.grindTime = 0;
        this.grindPoints = 0;
        this.crouchBounce = Math.max(this.crouchBounce, 0.45);
        // Choose natural frontside/backside boardslide direction based on approach side
        const dxApproach = this.pos.x - railHit.centerX;
        this.grindSide = dxApproach < 0 ? -1 : 1;
        this.comboMultiplier = Math.min(8.0, this.comboMultiplier + 0.25);
        this.comboDecayTimer = 4.5;
        // Crisp speed lock-in along rail tangent
        const railSpd = Math.max(26, this.vel.length() + 3.0);
        this.vel.copy(railHit.tangent).multiplyScalar(railSpd);
        this._emit('rail_start', { type: railHit.type });
      }
      this.surfaceNormal.copy(railHit.normal);
      this.state = 'GRINDING';
      this.coyoteTimer = SURF_PHYSICS.JUMP_COYOTE_TIME;
      this.airTime = 0;
      this.surfTime = 0;
      this.surfFaceSide = 0;
      this.grindTime += dt;
    } else if (onSurfRamp) {
      if (this.state === 'GRINDING') this._finishGrind(false);
      if (this.state === 'AIRBORNE') {
        this._handleLanding(true, rampHit);
      }
      this.state = 'SURFING';
      this.coyoteTimer = SURF_PHYSICS.JUMP_COYOTE_TIME;
      this.airTime = 0;
      this.surfTime += dt;
    } else if (onStandableGround) {
      if (this.state === 'GRINDING') this._finishGrind(false);
      if (this.state === 'AIRBORNE') {
        this._handleLanding(false, rampHit);
      }
      this.state = 'GROUND';
      this.coyoteTimer = SURF_PHYSICS.JUMP_COYOTE_TIME;
      this.airTime = 0;
      this.surfTime = 0;
      this.surfFaceSide = 0;
    } else {
      if (this.state === 'GRINDING') {
        this._finishGrind(true);
      }
      // Single clean upward launch right when leaving a kicker lip (never mid-ramp!)
      if (this.prevOnKicker && this.kickerCooldown <= 0) {
        const horiz = Math.hypot(this.vel.x, this.vel.z);
        this.vel.y = Math.min(Math.max(this.vel.y + 1.8, horiz * 0.27), 14.5);
        this.kickerCooldown = 0.18;
      }
      // Controlled gentle release when riding off the end of a surf ramp (no double-pop ballooning)
      if (this.state === 'SURFING' && this.surfTime > 0.16) {
        const horiz = Math.hypot(this.vel.x, this.vel.z);
        if (this.vel.y > -3.0 && this.vel.y < 5.5 && horiz > 20) {
          this.vel.y = Math.min(this.vel.y + SURF_PHYSICS.SURF_LIP_LAUNCH_BOOST, 6.2);
          this._emit('surf_launch', { speed: horiz });
        }
      }
      this.state = 'AIRBORNE';
      this.airTime += dt;
      this.surfTime = 0;
      this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);
    }

    // 4. Execute Exact Movement Physics
    if (this.state === 'GRINDING' && railHit) {
      // Silky frictionless rail/log grind along exact rail tangent!
      const curSpd = Math.min(SURF_PHYSICS.MAX_SNOW_SPEED + 10 + this.difficulty * 8 + activeBoostStrength * 0.7, Math.max(26, this.vel.length() + 6.5 * dt));
      this.vel.copy(railHit.tangent).multiplyScalar(curSpd);
      this.pos.addScaledVector(this.vel, dt);
      // Softly align camera heading toward the rail direction so sideways slide reads cleanly
      if (!manualTurning) {
        this.yaw += (this.railYaw - this.yaw) * Math.min(1, dt * 8.0);
      }
      this.grindPoints += 340 * this.profile.trickMultiplier * this.railPointsMult * dt;
      this.comboDecayTimer = 4.5;
      this.strafeSync = Math.min(1, this.strafeSync + dt * 4.0);
      // Store A/D balance input in carveLean (used by RiderMesh for upper-body counter-balance sway!)
      this.carveLean += (strafeInput * 0.75 - this.carveLean) * Math.min(1, dt * 10);
      this.tuckAmount += ((input.tuck ? 0.85 : 0) - this.tuckAmount) * Math.min(1, dt * 10);
    } else if (this.state === 'GROUND') {
      this._stepGround(dt, input, strafeInput, fwdX, fwdZ, rightX, rightZ, onKicker);
      this.pos.addScaledVector(this.vel, dt);
    } else {
      // BOTH 'SURFING' AND 'AIRBORNE' USE THE EXACT SOURCE ENGINE AIRMOVE LOOP!
      // 4a. StartGravity (half step)
      this.vel.y -= 0.5 * WORLD.GRAVITY * dt;

      // 4b. Source AirMove -> AirAccelerate (pure A/D lateral strafe; W/S never ruin surf!)
      this._sourceAirAccelerate(dt, strafeInput, actualYawRate, rightX, rightZ, onSurfRamp);

      // 4c. On surf ramp: clip velocity along ramp plane before integrating so motion is 100% tangent
      if (onSurfRamp) {
        this._clipVelocity(this.surfaceNormal, SURF_PHYSICS.SURF_OVERBOUNCE);
      }

      // 4d. TryPlayerMove: integrate position and resolve ramp contact cleanly
      this.pos.addScaledVector(this.vel, dt);

      const postRamp = this.course.queryRampContact(this.pos, 0.94);
      if (postRamp && !postRamp.isKicker && postRamp.normal.y < SURF_PHYSICS.STANDABLE_NORMAL_Y) {
        if (postRamp.penetration > 0) {
          const push = Math.min(postRamp.penetration, 0.38);
          this.pos.addScaledVector(postRamp.normal, push);
        }
        this._clipVelocity(postRamp.normal, SURF_PHYSICS.SURF_OVERBOUNCE);
        this.surfaceNormal.copy(postRamp.normal);
        this.surfFaceSide = postRamp.faceSide;
        if (postRamp.ramp && Number.isFinite(postRamp.ramp.rotY)) {
          this.surfRampRotY = postRamp.ramp.rotY;
        }
      }

      // 4e. FinishGravity (second half step) + re-clip if surfing
      this.vel.y -= 0.5 * WORLD.GRAVITY * dt;
      if (onSurfRamp || (postRamp && !postRamp.isKicker)) {
        const clipN = postRamp && !postRamp.isKicker ? postRamp.normal : this.surfaceNormal;
        this._clipVelocity(clipN, SURF_PHYSICS.SURF_OVERBOUNCE);

        // Keep combo hot & lean rider parallel to the ice face
        if (this.strafeSync > 0.35) {
          this.comboDecayTimer = Math.max(this.comboDecayTimer, 3.5);
        }
        const targetLean = -this.surfFaceSide * 0.85;
        this.carveLean += (targetLean - this.carveLean) * Math.min(1, dt * 11);
        const surfTuck = Boolean(input.tuck);
        if (surfTuck) {
          const sLen = this.vel.length();
          if (sLen > 1.0) {
            const sBoost = 9.0 * this.profile.tuckBonus * dt;
            this.vel.x += (this.vel.x / sLen) * sBoost;
            this.vel.y += (this.vel.y / sLen) * sBoost * 0.4;
            this.vel.z += (this.vel.z / sLen) * sBoost;
          }
        }
        this.tuckAmount += ((surfTuck ? 1.0 : 0.25) - this.tuckAmount) * Math.min(1, dt * 9);
      } else {
        // Pure airborne tricks (W/S flips, Shift/RMB grabs, spins)
        this._stepAirTricks(dt, input, strafeInput, actualYawRate);
      }

      // Progressive high-speed aerodynamic drag (scales linearly with distance difficulty so late zones feel faster!)
      const boostCapBonus = activeBoostStrength * 0.7;
      const dynDragThreshold = SURF_PHYSICS.AIR_DRAG_THRESHOLD - 3.0 + this.difficulty * 9.0 + boostCapBonus;
      const dynMaxVel = SURF_PHYSICS.MAX_VELOCITY - 4.0 + this.difficulty * 14.0 + boostCapBonus;
      const spd = this.vel.length();
      if (spd > dynDragThreshold) {
        const excess = spd - dynDragThreshold;
        const dragFactor = onSurfRamp
          ? SURF_PHYSICS.SURF_RAMP_DRAG * dt
          : SURF_PHYSICS.AIR_HIGH_SPEED_DRAG * excess * dt;
        this.vel.multiplyScalar(Math.max(0.5, 1 - dragFactor));
      }

      // Clamp to max velocity & prevent excessive upward ballooning
      const postSpd = this.vel.length();
      if (postSpd > dynMaxVel) {
        this.vel.multiplyScalar(dynMaxVel / postSpd);
      }
      if (this.vel.y > 18.5) {
        this.vel.y = 18.5;
      }
    }

    // 5. Handle Jump / Ollie (available on snow, start deck, kicker, or surf ramp!)
    if (this.jumpBuffer > 0 && this.coyoteTimer > 0) {
      this._executeJump(onKicker);
    }

    // 6. Canyon Wall Banking & Snow Floor Clamp
    const valleyX = this.terrain.getValleyCenterX(this.pos.z);
    const maxOffset = WORLD.CANYON_HALF_WIDTH + 18;
    const dxValley = this.pos.x - valleyX;
    if (Math.abs(dxValley) > maxOffset) {
      this.pos.x = valleyX + Math.sign(dxValley) * maxOffset;
      this.vel.x = -Math.sign(dxValley) * Math.max(6, Math.abs(this.vel.x) * 0.55);
    }

    // Clamp above snow floor (unless on start deck)
    const postGroundY = this.terrain.getHeight(this.pos.x, this.pos.z);
    if (!this.onStartDeck && this.pos.y < postGroundY + 0.86) {
      this.pos.y = postGroundY + 0.86;
      if (this.vel.y < 0) {
        const n = this.terrain.getNormal(this.pos.x, this.pos.z);
        this._clipVelocity(n, 1.0);
      }
    }

    // 7. Check Aerial Boost Rings, Stage Transition Portals & Tree/Rock Obstacles
    const stageCrossed = this.course.checkStageTransition(this.pos.z);
    if (stageCrossed) {
      const isClearingSurf = stageCrossed.zone === 'downhill';
      const baseBonus = isClearingSurf ? 1200 : 500;
      const bonus = Math.round(baseBonus * (1 + this.difficulty * 0.85));
      this.score += bonus;
      this.comboMultiplier = Math.min(8.0, this.comboMultiplier + (isClearingSurf ? 0.5 : 0.25));
      this.comboDecayTimer = 5.5;
      this._emit('stage_transition', { ...stageCrossed, bonus });
    } else if (this.course.map.mode !== 'staged') {
      const zoneLvl = Math.floor(this.distance / 700) + 1;
      if (zoneLvl > this.lastEndlessZone) {
        this.lastEndlessZone = zoneLvl;
        const bonus = Math.round(400 * zoneLvl);
        this.score += bonus;
        this._emit('zone_level_up', { level: zoneLvl, bonus });
      }
    }

    const hitRing = this.course.checkRings(this.pos);
    if (hitRing) {
      const inSurfChunk = this.course.getChunkAtZ?.(this.pos.z)?.kind === 'surf';
      const hSpd = Math.hypot(this.vel.x, this.vel.z);
      const hBoost = inSurfChunk ? 5.2 : 6.0;
      if (hSpd > 1.0) {
        this.vel.x += (this.vel.x / hSpd) * hBoost;
        this.vel.z += (this.vel.z / hSpd) * hBoost;
      } else {
        this.vel.x += -Math.sin(this.yaw) * hBoost;
        this.vel.z += -Math.cos(this.yaw) * hBoost;
      }
      if (inSurfChunk) {
        // Gap-bridge glide assist: cushions falling arcs so you cleanly reach the next ramp
        // without skyrocketing above its face or bouncing on contact!
        if (this.state !== 'SURFING') {
          if (this.vel.y < 2.2) {
            this.vel.y = Math.min(2.6, Math.max(this.vel.y + 3.2, 1.4));
          } else {
            this.vel.y = Math.min(this.vel.y + 0.45, 5.6);
          }
        }
      } else {
        this.vel.y = Math.min(Math.max(this.vel.y + 1.4, 3.4), 10.5);
      }
      this.comboMultiplier = Math.min(8.0, this.comboMultiplier + 0.5);
      this.comboDecayTimer = 5.0;
      const pts = Math.round(400 * this.comboMultiplier);
      this.score += pts;
      this._emit('ring', { points: pts, pos: hitRing });
    }

    // Interactive Flagged Ski-Trail Gates!
    const trailGate = this.course.checkSlalomGates(this.pos);
    if (trailGate) {
      if (trailGate.hit) {
        this.trailStreak++;
        this.comboMultiplier = Math.min(8.0, this.comboMultiplier + 0.15);
        this.comboDecayTimer = 4.5;
        const basePts = 140 + Math.min(this.trailStreak, 8) * 45;
        const pts = Math.round(basePts * this.comboMultiplier);
        this.score += pts;
        const curSpd = this.vel.length();
        if (curSpd > 4 && curSpd < SURF_PHYSICS.MAX_SNOW_SPEED + 6) {
          const dir = this.vel.clone().normalize();
          this.vel.addScaledVector(dir, 2.2);
        }
        this._emit('trail_gate', { streak: this.trailStreak, points: pts });
      } else {
        this.trailStreak = 0;
      }
    }

    const abyss = this.course.getAbyssKillInfo(this.pos);
    if (abyss && this.pos.y < abyss.killY) {
      this._triggerCrash(abyss.reason);
      return;
    }

    if (this.respawnInvuln <= 0 && !starActive) {
      const hitObs = this.course.checkObstacleCollision(this.pos, 0.62);
      if (hitObs) {
        if (this.scenicMode) {
          // Scenic mode: gentle bump deflection instead of wiping out so the level stays chill & explorable!
          this.respawnInvuln = 0.85;
          const dx = this.pos.x - (hitObs.x ?? this.pos.x);
          const dz = this.pos.z - (hitObs.z ?? this.pos.z);
          const dLen = Math.hypot(dx, dz) || 1;
          this.vel.x += (dx / dLen) * 5.2;
          this.vel.z = Math.min(this.vel.z, -5.0);
          this.vel.y = Math.max(this.vel.y, 2.2);
          this._emit('scenic_bump', { obstacleType: hitObs.type });
        } else if (this.shielded) {
          this.shielded = false;
          this.respawnInvuln = 1.6;
          const dx = this.pos.x - (hitObs.x ?? this.pos.x);
          const dz = this.pos.z - (hitObs.z ?? this.pos.z);
          const dLen = Math.hypot(dx, dz);
          if (dLen > 0.05) {
            this.vel.x += (dx / dLen) * 6.5;
            this.vel.z += (dz / dLen) * 2.5;
          } else {
            this.vel.x = -this.vel.x * 0.4;
          }
          this.vel.y = Math.max(this.vel.y, 4.2);
          this._emit('shield_break', { obstacleType: hitObs.type });
        } else {
          const reason =
            hitObs.type === 'tree'
              ? 'CLIPPED A PINE TREE'
              : hitObs.type === 'crystal'
              ? 'SHATTERED A CRYSTAL SPIRE'
              : 'SMASHED A BOULDER';
          this._triggerCrash(reason);
          return;
        }
      }
    }

    if (spinningOut) {
      this.carveLean = Math.sin(this.spinoutTimer * 28) * 0.95;
    }

    // 8. Telemetry, Distance, Scoring & Combo Decay
    this.speed = this.vel.length();
    this.horizSpeed = Math.hypot(this.vel.x, this.vel.z);
    const instGain = ((this.speed - prevSpeed) / dt) * WORLD.UPS_SCALE;
    this.speedGainRate += (instGain - this.speedGainRate) * Math.min(1, dt * 8);

    const kmh = this.speed * 3.6;
    if (kmh > this.topSpeedKmh) this.topSpeedKmh = kmh;

    const newDist = Math.max(this.distance, -this.pos.z);
    const deltaDist = newDist - this.distance;
    this.distance = newDist;

    if (deltaDist > 0) {
      const surfBonus = this.state === 'SURFING' ? 2.6 : 1.0;
      this.score += deltaDist * 1.6 * this.comboMultiplier * surfBonus;
    }

    if (this.comboDecayTimer > 0) {
      this.comboDecayTimer -= dt;
      if (this.comboDecayTimer <= 0 && this.state === 'GROUND') {
        this.comboMultiplier = Math.max(1.0, this.comboMultiplier - 0.35 * dt);
      }
    }

    this.prevOnKicker = onKicker;
    this.crouchBounce = Math.max(0, this.crouchBounce - dt * 3.8);
  }

  /**
   * Authentic CS-Surf Air Acceleration:
   * - On a steep surf ramp (isSurfing): exact Source SDK AirAccelerate + ClipVelocity
   *   so strafing INTO the wall catches downward slide and locks cleanly onto the ice.
   * - In mid-air (!isSurfing): energy-conserving CS air-strafing so switching A <-> D
   *   mid-air (zig-zagging) smoothly carves S-curves and GAINS speed on synced strafes
   *   without ever slamming on air-brakes!
   */
  _sourceAirAccelerate(dt, strafeInput, actualYawRate, rightX, rightZ, isSurfing) {
    let synced = false;

    if (Math.abs(strafeInput) > 0.06) {
      const strafeSign = Math.sign(strafeInput);
      const strafeMag = Math.min(1, Math.abs(strafeInput));

      if (isSurfing) {
        // Exact Source SDK gamemovement.cpp AirAccelerate on surf ramp faces
        // On touch, holding >= 20% left/right snaps cleanly into full ramp-lock adhesion!
        const surfStrength = strafeMag > 0.2 ? 1.0 : strafeMag / 0.2;
        const wishX = rightX * strafeSign;
        const wishZ = rightZ * strafeSign;

        const wishSpeed = SURF_PHYSICS.AIR_WISH_SPEED * surfStrength;
        const wishSpdCapped = Math.min(wishSpeed, SURF_PHYSICS.AIR_SPEED_CAP);

        const currentSpeed = this.vel.x * wishX + this.vel.z * wishZ;
        const addSpeed = wishSpdCapped - currentSpeed;

        // Pressing INTO the surf ramp face: Left (-1) on right face (+1), Right (+1) on left face (-1)
        if (strafeSign === -this.surfFaceSide && surfStrength > 0.45) {
          synced = true;
          this.strafeSync = Math.min(1, this.strafeSync + dt * 5.5);

          // Low-end surf recovery curve: makes boarding a ramp at lower speed forgiving & slingshots you back into the groove!
          const curSpd = this.vel.length();
          if (curSpd < SURF_PHYSICS.GROOVE_SPEED) {
            const deficit = 1 - curSpd / SURF_PHYSICS.GROOVE_SPEED; // 0..1
            const curveBoost = (0.35 + 0.65 * deficit) * deficit * SURF_PHYSICS.LOW_END_SURF_BOOST;
            let tx = this.vel.x;
            let ty = this.vel.y;
            let tz = this.vel.z;
            if (curSpd < 6) {
              tx = 0; ty = -0.25; tz = -1;
            }
            const tLen = Math.hypot(tx, ty, tz) || 1;
            this.vel.x += (tx / tLen) * curveBoost * dt;
            this.vel.y += (ty / tLen) * curveBoost * dt;
            this.vel.z += (tz / tLen) * curveBoost * dt;
          }
        }

        if (addSpeed > 0) {
          const svAccel = SURF_PHYSICS.SV_AIRACCELERATE * this.profile.airAccelScale;
          let accelSpeed = svAccel * wishSpeed * dt;
          if (accelSpeed > addSpeed) accelSpeed = addSpeed;

          this.vel.x += accelSpeed * wishX;
          this.vel.z += accelSpeed * wishZ;
        }
      } else {
        // Energy-conserving CS-Surf Mid-Air Strafing & Zig-Zagging!
        const hSpd = Math.hypot(this.vel.x, this.vel.z);

        if (hSpd < 8.0) {
          const wishX = rightX * strafeInput;
          const wishZ = rightZ * strafeInput;
          this.vel.x += wishX * 22.0 * dt;
          this.vel.z += wishZ * 22.0 * dt;
        } else {
          const matchingTurn =
            (strafeSign < 0 && actualYawRate > 0.06) ||
            (strafeSign > 0 && actualYawRate < -0.06);

          const absYawRate = Math.abs(actualYawRate);

          const turnAssist = matchingTurn ? Math.min(absYawRate, 2.2) * 0.55 : 0;
          const curveRate = (0.95 + turnAssist) * this.profile.airAccelScale * strafeMag;
          const dAngle = -strafeSign * curveRate * dt;

          const cosA = Math.cos(dAngle);
          const sinA = Math.sin(dAngle);
          const newVx = this.vel.x * cosA + this.vel.z * sinA;
          const newVz = -this.vel.x * sinA + this.vel.z * cosA;
          this.vel.x = newVx;
          this.vel.z = newVz;

          if (matchingTurn) {
            synced = true;
            this.strafeSync = Math.min(1, this.strafeSync + dt * 5.2);

            const syncQuality = Math.min(1.0, absYawRate / 0.85) * (absYawRate > 4.5 ? 0.5 : 1.0);
            const lowEndDeficit = Math.max(0, 1 - hSpd / SURF_PHYSICS.GROOVE_SPEED);
            const lowEndMult = 1 + lowEndDeficit * SURF_PHYSICS.LOW_END_AIR_BONUS;
            const speedGain = 6.4 * lowEndMult * syncQuality * strafeMag * this.profile.airAccelScale * dt;
            const invH = 1 / hSpd;
            this.vel.x += this.vel.x * invH * speedGain;
            this.vel.z += this.vel.z * invH * speedGain;
          }
        }
      }
    }

    if (!synced) {
      this.strafeSync = Math.max(0, this.strafeSync - dt * 3.0);
    }
  }

  /**
   * Aerial Freeride Tricks (W/S flips, Shift/RMB grabs, spins)
   */
  _stepAirTricks(dt, input, strafeInput, actualYawRate) {
    if (this.airTime > 0.08) {
      this.trickSpinAccum += Math.abs(actualYawRate) * dt;

      // W = Frontflip, S = Backflip (disabled in competitive multiplayer race mode)
      const flipInput = this.disableAirFlips ? 0 : (input.forward ? 1 : 0) - (input.back ? 1 : 0);
      if (flipInput !== 0) {
        this.trickFlipDir = flipInput;
        this.trickFlipAngle += flipInput * this.profile.flipRate * dt;
      } else {
        const wrapped = Math.atan2(Math.sin(this.trickFlipAngle), Math.cos(this.trickFlipAngle));
        if (Math.abs(wrapped) < 1.05) {
          this.trickFlipAngle -= wrapped * Math.min(1, dt * 9.5);
        }
      }

      const fullFlips = Math.floor((Math.abs(this.trickFlipAngle) + 0.55) / (Math.PI * 2));
      if (fullFlips > this.trickFlipsDone) {
        this.trickFlipsDone = fullFlips;
        const flipLabel = this.trickFlipDir > 0 ? 'FRONTFLIP' : 'BACKFLIP';
        this.pendingTrickLabels.push(fullFlips > 1 ? `${fullFlips}x ${flipLabel}` : flipLabel);
        this.pendingTrickPoints += Math.round(450 * this.profile.trickMultiplier);
        this._emit('trick_pop', { label: flipLabel });
      }

      if (input.grab) {
        if (!this.isGrabbing) {
          this.isGrabbing = true;
          const grabs = this.profile.grabs;
          const idx = Math.floor(Math.abs(this.pos.z * 0.13 + this.airTime * 7)) % grabs.length;
          this.activeGrabName = grabs[idx];
          if (!this.pendingTrickLabels.includes(this.activeGrabName)) {
            this.pendingTrickLabels.push(this.activeGrabName);
          }
          this._emit('trick_pop', { label: this.activeGrabName });
        }
        this.grabDuration += dt;
        this.pendingTrickPoints += 260 * this.profile.trickMultiplier * dt;
      } else {
        this.isGrabbing = false;
      }
    }

    const targetLean = strafeInput * 0.55;
    this.carveLean += (targetLean - this.carveLean) * Math.min(1, dt * 7);
    this.tuckAmount += (0 - this.tuckAmount) * Math.min(1, dt * 6);
  }

  /**
   * Alpine Powder Carving on standable snow, start platform, & kickers
   */
  _stepGround(dt, input, strafeInput, fwdX, fwdZ, rightX, rightZ, onKicker) {
    const n = this.surfaceNormal;

    this.vel.y -= WORLD.GRAVITY * dt;
    this._clipVelocity(n, 1.0);

    const grip = SURF_PHYSICS.SNOW_CARVE_GRIP * this.profile.carveGrip;
    const steerAccel = SURF_PHYSICS.SNOW_STEER_ACCEL * this.profile.carveGrip;

    if (strafeInput !== 0) {
      this.vel.x += rightX * strafeInput * steerAccel * dt;
      this.vel.z += rightZ * strafeInput * steerAccel * dt;
    }

    const hSpd = Math.hypot(this.vel.x, this.vel.z);
    if (hSpd > 2.0) {
      const targetVx = fwdX * hSpd;
      const targetVz = fwdZ * hSpd;
      const alignRate = Math.min(1, grip * 0.28 * dt);
      this.vel.x += (targetVx - this.vel.x) * alignRate;
      this.vel.z += (targetVz - this.vel.z) * alignRate;
    }

    // Low-end snow acceleration curve: scales smoothly with linear difficulty so Stage 1 feels approachable
    // and deeper stages ramp into blistering high-speed downhill runs!
    const isShiftTuck = Boolean(input.tuck);
    const isTucking = Boolean(input.forward || isShiftTuck);
    const dynGroove = this.scenicMode
      ? 11.24
      : SURF_PHYSICS.GROOVE_SPEED - 2.0 + this.difficulty * 7.0;
    const dynMaxSnow = this.scenicMode
      ? 16.7 + (isShiftTuck ? 8.3 : 0)
      : SURF_PHYSICS.MAX_SNOW_SPEED -
        3.0 +
        this.difficulty * 10.0 +
        (this.boostTimer > 0 ? this.boostStrength * 0.7 : 0) +
        (isShiftTuck ? 8.5 : 0);
    const curSnowSpd = this.vel.length();
    if (!this.onStartDeck && !input.back && curSnowSpd < dynGroove) {
      const deficit = 1 - curSnowSpd / dynGroove;
      const recScale = this.scenicMode ? 0.36 : 1.0;
      const recoveryAccel = SURF_PHYSICS.LOW_END_SNOW_BOOST * recScale * Math.pow(deficit, 0.85);
      this.vel.x += fwdX * recoveryAccel * dt;
      this.vel.z += fwdZ * recoveryAccel * dt;
    }

    // Start deck smooth drop-in acceleration
    if (this.onStartDeck) {
      this.vel.z -= 7.0 * dt;
      if (this.vel.z < -23) this.vel.z = -23;
    } else if (isTucking) {
      const boost =
        SURF_PHYSICS.TUCK_BOOST *
        this.profile.tuckBonus *
        (this.scenicMode ? 0.50 : 1.0) *
        (isShiftTuck ? 1.15 : 1.0);
      this.vel.x += fwdX * boost * dt;
      this.vel.z += fwdZ * boost * dt;
    } else if (input.back && !onKicker) {
      const brakeDrag = this.scenicMode ? 7.2 : SURF_PHYSICS.BRAKE_DRAG;
      const brake = Math.max(0, 1 - brakeDrag * dt);
      this.vel.x *= brake;
      this.vel.z *= brake;
    }

    const minCruiseZ = this.scenicMode ? (input.back ? -2.2 : -6.83) : -16;
    if (this.vel.z > minCruiseZ) {
      this.vel.z -= (this.scenicMode ? 6.5 : 20) * dt;
    }

    if (onKicker) {
      // Smooth carry speed up the kicker transition — follow exact curved normal without bouncing!
      this.vel.x += fwdX * 6.5 * dt;
      this.vel.z += fwdZ * 6.5 * dt;
    }

    this._clipVelocity(n, 1.0);

    const spd = this.vel.length();
    if (spd > 18) {
      const dragScale = Math.min(1, (spd - 18) / 18);
      const tuckAeroMul = isShiftTuck ? 0.58 : 1.0;
      const drag = SURF_PHYSICS.SNOW_BASE_DRAG * spd * dragScale * tuckAeroMul * dt;
      this.vel.multiplyScalar(Math.max(0, 1 - drag));
    }
    if (spd > dynMaxSnow && !onKicker) {
      const capRate = this.scenicMode ? 4.2 : 1.15;
      this.vel.multiplyScalar(Math.max(0.5, 1 - capRate * dt));
    }

    this.strafeSync = Math.max(0, this.strafeSync - dt * 4.0);
    const targetLean = strafeInput * 0.78;
    this.carveLean += (targetLean - this.carveLean) * Math.min(1, dt * 11);
    const targetTuck = isTucking ? 1.0 : input.back ? -0.35 : 0.0;
    this.tuckAmount += (targetTuck - this.tuckAmount) * Math.min(1, dt * 10);
  }

  _finishGrind(addExitPop) {
    const wasArch = this.railShape === 'rainbow' || this.railShape === 'battleship';
    if (this.grindPoints > 35) {
      const pts = Math.round(this.grindPoints * this.comboMultiplier);
      this.score += pts;
      if (pts > this.bestCombo) this.bestCombo = pts;
      const label = this.railLabel || (this.railType === 'log' ? 'LOG SLIDE' : 'RAIL GRIND');
      this._emit('rail_end', { points: pts, label, type: this.railType });
    }
    if (addExitPop && this.grindTime > 0.12) {
      this.vel.y = wasArch
        ? Math.max(this.vel.y + 4.0, 5.8)
        : Math.max(this.vel.y + 3.2, 4.5);
    }
    // Always apply brief dismount cooldown so exiting at the end never re-snaps back onto the rail!
    this.railCooldown = Math.max(this.railCooldown, 0.24);
    this.activeRail = null;
    this.railType = null;
    this.railShape = null;
    this.railLabel = '';
    this.railPointsMult = 1.0;
    this.railProgress = 0;
    this.grindTime = 0;
    this.grindPoints = 0;
  }

  _executeJump(onKicker) {
    this.jumpBuffer = 0;
    this.coyoteTimer = 0;

    const basePop = this.profile.jumpImpulse;
    if (this.state === 'GRINDING') {
      const prog = this.railProgress;
      const mult = this.railPointsMult || 1.0;
      this._finishGrind(false);
      this.railCooldown = 0.3;
      if (prog >= 0.70) {
        // PERFECT END-OF-RAIL POP: huge vertical air, forward boost, combo bump & flourish trick!
        this.vel.y = Math.min(Math.max(this.vel.y + basePop * 1.15, basePop * 1.32), 17.8);
        const hLen = Math.hypot(this.vel.x, this.vel.z);
        if (hLen > 1) {
          this.vel.x += (this.vel.x / hLen) * 4.2;
          this.vel.z += (this.vel.z / hLen) * 4.2;
        }
        this.comboMultiplier = Math.min(8.0, this.comboMultiplier + 0.5);
        this.comboDecayTimer = 5.5;
        const bonus = Math.round(600 * this.comboMultiplier * mult);
        this.score += bonus;
        if (bonus > this.bestCombo) this.bestCombo = bonus;
        this._emit('rail_pop_bonus', { tier: 'perfect', points: bonus });
      } else if (prog >= 0.45) {
        // GOOD TIMED POP: extra lift & clean style bonus!
        this.vel.y = Math.min(Math.max(this.vel.y + basePop * 0.96, basePop * 1.12), 15.8);
        const bonus = Math.round(250 * this.comboMultiplier * mult);
        this.score += bonus;
        this._emit('rail_pop_bonus', { tier: 'good', points: bonus });
      } else {
        this.vel.y = Math.min(Math.max(this.vel.y + basePop * 0.85, basePop * 0.95), 14.5);
      }
    } else if (this.state === 'SURFING') {
      this.vel.y = Math.min(Math.max(this.vel.y + basePop * 0.72, basePop * 0.8), 14.8);
      this.vel.x += this.surfaceNormal.x * 3.5;
      this.vel.z += this.surfaceNormal.z * 1.6;
    } else if (onKicker) {
      this.kickerCooldown = 0.24;
      this.prevOnKicker = false;
      this.vel.y = Math.min(Math.max(this.vel.y + basePop * 0.62, basePop * 1.02), 16.0);
    } else {
      this.vel.y = Math.min(Math.max(this.vel.y + basePop * 0.72, basePop), 14.0);
    }

    this.state = 'AIRBORNE';
    this.crouchBounce = 0.7;
    this._emit('jump', { speed: this.vel.length() });
  }

  _handleLanding(isSurfRamp, rampHit) {
    const airDuration = this.airTime;
    this.crouchBounce = Math.min(1.0, 0.35 + airDuration * 0.45);

    const wrappedFlip = Math.abs(Math.atan2(Math.sin(this.trickFlipAngle), Math.cos(this.trickFlipAngle)));
    if (airDuration > 0.35 && wrappedFlip > 1.22 && this.starTimer <= 0 && !this.scenicMode) {
      this._triggerCrash('LANDED UPSIDE DOWN');
      return;
    }

    const spinDeg = (this.trickSpinAccum * 180) / Math.PI;
    const roundedSpin = Math.floor((spinDeg + 40) / 180) * 180;
    if (roundedSpin >= 180 && airDuration > 0.32) {
      this.pendingTrickLabels.unshift(`${roundedSpin}° SPIN`);
      this.pendingTrickPoints += Math.round(roundedSpin * 1.35 * this.profile.trickMultiplier);
    }

    if (isSurfRamp && airDuration > 0.24) {
      // Smooth Source surf board: convert falling speed cleanly into down-ramp tangent speed
      // without upward reflection spikes or binary stall cliffs on angled entries!
      const impactIntoWall = Math.abs(this.vel.dot(this.surfaceNormal));
      const preSpd = this.vel.length();
      const preVy = this.vel.y;
      this._clipVelocity(this.surfaceNormal, SURF_PHYSICS.SURF_OVERBOUNCE);

      // Dampen accidental upward pop on angled landing so momentum flows down the ice face, not off the crest
      if (preVy < 0.5 && this.vel.y > 1.6) {
        this.vel.y = 1.6 + (this.vel.y - 1.6) * 0.25;
        this._clipVelocity(this.surfaceNormal, SURF_PHYSICS.SURF_OVERBOUNCE);
      }

      const postSpd = this.vel.length();
      const impactFrac = preSpd > 0.5 ? impactIntoWall / preSpd : 0;

      // Smooth energy preservation taper (clean <=0.45 keeps 98.5% + 1.2m/s; angled entries taper smoothly to 84%)
      if (postSpd > 1 && impactFrac < 0.88) {
        const cleanT = Math.max(0, Math.min(1, (impactFrac - 0.42) / 0.46));
        const keepRatio = 0.985 - cleanT * 0.145;
        const flowBonus = (1 - cleanT) * 1.2;
        const preserved = Math.min(SURF_PHYSICS.MAX_VELOCITY, preSpd * keepRatio + flowBonus);
        if (preserved > postSpd) {
          this.vel.multiplyScalar(preserved / postSpd);
        }

        const isNewRamp = rampHit && rampHit.ramp !== this.lastRampId;
        if (isNewRamp) {
          this.lastRampId = rampHit.ramp;
          this.surfChainCount++;
          this.comboMultiplier = Math.min(8.0, this.comboMultiplier + 0.35);
          this.comboDecayTimer = 5.0;
          const catchPts = Math.round(250 * this.comboMultiplier);
          this.pendingTrickPoints += catchPts;
          this.pendingTrickLabels.push(
            this.surfChainCount > 1 ? `SURF CHAIN x${this.surfChainCount}` : 'CLEAN SURF BOARD'
          );
          this._emit('surf_catch', { chain: this.surfChainCount, points: catchPts });
        }
      }
    } else if (!isSurfRamp) {
      this._clipVelocity(this.surfaceNormal, 1.0);
      this.surfChainCount = 0;
      this.lastRampId = null;
    }

    if (this.pendingTrickPoints > 25) {
      const totalBanked = Math.round(this.pendingTrickPoints * this.comboMultiplier);
      this.score += totalBanked;
      if (totalBanked > this.bestCombo) this.bestCombo = totalBanked;
      this.comboMultiplier = Math.min(8.0, this.comboMultiplier + 0.25);
      this.comboDecayTimer = 5.5;
      this._emit('trick_banked', {
        points: totalBanked,
        labels: [...this.pendingTrickLabels],
        multiplier: this.comboMultiplier,
      });
    } else if (airDuration > 0.45) {
      this._emit('land_soft', { airDuration });
    }

    // Only realign yaw after full multi-spin air tricks so surf aim isn't jerked on ramp boarding!
    if (Math.abs(this.trickSpinAccum) > 1.8) {
      const velYaw = Math.atan2(-this.vel.x, -this.vel.z);
      this.yaw = Math.max(-1.2, Math.min(1.2, velYaw));
    }

    this._resetAirTricks();
  }

  _triggerCrash(reason) {
    if (this.crashed) return;
    this.crashed = true;
    this.crashReason = reason;
    this.pendingTrickPoints = 0;
    this.pendingTrickLabels = [];
    this.vel.y = Math.max(this.vel.y, 7.5);
    this.vel.x *= 0.45;
    this.vel.z *= 0.45;
    this._emit('crash', { reason });
  }

  /**
   * Exact Source SDK CGameMovement::ClipVelocity (gamemovement.cpp)
   */
  _clipVelocity(normal, overbounce = 1.0) {
    const backoff = this.vel.dot(normal) * overbounce;
    if (backoff < 0) {
      this.vel.x -= normal.x * backoff;
      this.vel.y -= normal.y * backoff;
      this.vel.z -= normal.z * backoff;
    }
    // Floating-point safety pass (exact Source SDK adjust check)
    const adjust = this.vel.dot(normal);
    if (adjust < 0) {
      this.vel.x -= normal.x * adjust;
      this.vel.y -= normal.y * adjust;
      this.vel.z -= normal.z * adjust;
    }
  }

  getLiveTrickSummary() {
    if (this.state !== 'AIRBORNE' || this.airTime < 0.2) return null;
    const labels = [...this.pendingTrickLabels];
    let pts = this.pendingTrickPoints;

    const spinDeg = (this.trickSpinAccum * 180) / Math.PI;
    const roundedSpin = Math.floor((spinDeg + 40) / 180) * 180;
    if (roundedSpin >= 180) {
      labels.unshift(`${roundedSpin}° SPIN`);
      pts += Math.round(roundedSpin * 1.35 * this.profile.trickMultiplier);
    }

    if (pts < 20 && labels.length === 0) return null;
    return {
      points: Math.round(pts * this.comboMultiplier),
      labels,
    };
  }
}
