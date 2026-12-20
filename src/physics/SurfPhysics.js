import * as THREE from 'three';
import { WORLD, SURF_PHYSICS, RIDER_PROFILES } from '../config.js';

export class SurfPhysics {
  constructor(terrain, course) {
    this.terrain = terrain;
    this.course = course;

    this.profile = RIDER_PROFILES.snowboard;

    // Spatial state
    this.pos = new THREE.Vector3();
    this.vel = new THREE.Vector3();
    this.surfaceNormal = new THREE.Vector3(0, 1, 0);

    // Heading & visual orientation
    this.yaw = 0;               // 0 = facing downhill (-Z), + = left, - = right
    this.carveLean = 0;         // Visual banking lean (-1..1)
    this.tuckAmount = 0;        // 0..1 downhill tuck
    this.crouchBounce = 0;      // Landing compression spring

    // Movement state: 'GROUND' | 'SURFING' | 'AIRBORNE'
    this.state = 'GROUND';
    this.prevState = 'GROUND';
    this.surfFaceSide = 0;      // +1 right face (hold A), -1 left face (hold D)
    this.surfTime = 0;
    this.airTime = 0;
    this.coyoteTimer = 0;
    this.jumpBuffer = 0;
    this.lastRampId = null;

    // CS-Surf & Air-Strafe telemetry
    this.strafeSync = 0;        // 0..1 indicator of optimal strafe sync
    this.speed = 0;             // Total 3D speed (m/s)
    this.horizSpeed = 0;

    // Trick state
    this.trickSpinAccum = 0;    // Radians spun while airborne
    this.trickFlipAngle = 0;    // Current flip pitch angle (radians)
    this.trickFlipsDone = 0;
    this.trickFlipDir = 0;      // +1 frontflip, -1 backflip
    this.isGrabbing = false;
    this.activeGrabName = '';
    this.grabDuration = 0;
    this.pendingTrickPoints = 0;
    this.pendingTrickLabels = [];
    this.surfChainCount = 0;
    this.comboMultiplier = 1.0;
    this.comboDecayTimer = 0;

    // Run stats & crash state
    this.score = 0;
    this.distance = 0;
    this.topSpeedKmh = 0;
    this.bestCombo = 0;
    this.crashed = false;
    this.crashReason = '';

    // Event callback: (eventType, payload)
    this.onEvent = null;

    this.reset('snowboard');
  }

  setProfile(riderId) {
    this.profile = RIDER_PROFILES[riderId] || RIDER_PROFILES.snowboard;
  }

  reset(riderId) {
    if (riderId) this.setProfile(riderId);

    const startX = this.terrain.getValleyCenterX(0);
    const startY = this.terrain.getHeight(startX, 0) + 0.9;

    this.pos.set(startX, startY, 0);
    this.vel.set(0, -2.5, -22.0); // Crisp initial drop-in speed!
    this.surfaceNormal.set(0, 1, 0);

    this.yaw = 0;
    this.carveLean = 0;
    this.tuckAmount = 0;
    this.crouchBounce = 0;

    this.state = 'GROUND';
    this.prevState = 'GROUND';
    this.surfFaceSide = 0;
    this.surfTime = 0;
    this.airTime = 0;
    this.coyoteTimer = 0;
    this.jumpBuffer = 0;
    this.lastRampId = null;
    this.strafeSync = 0;

    this._resetAirTricks();
    this.surfChainCount = 0;
    this.comboMultiplier = 1.0;
    this.comboDecayTimer = 0;

    this.score = 0;
    this.distance = 0;
    this.topSpeedKmh = 0;
    this.bestCombo = 0;
    this.crashed = false;
    this.crashReason = '';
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

  /**
   * Fixed-timestep physics update (dt ~ 1/120s or 1/60s)
   * input: { left, right, forward, back, jump, jumpPressed, grab, mouseDeltaX, turnLeft, turnRight, pointerLocked }
   */
  step(dt, input) {
    if (this.crashed) {
      // Gently tumble/slide to a halt after crash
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

    // Jump buffer & coyote timers
    if (input.jumpPressed) {
      this.jumpBuffer = SURF_PHYSICS.JUMP_BUFFER_TIME;
    } else if (this.jumpBuffer > 0) {
      this.jumpBuffer = Math.max(0, this.jumpBuffer - dt);
    }

    // 1. Update View / Heading Yaw (CS-Surf Mouse Look + Keyboard Assist)
    const prevYaw = this.yaw;
    let yawDelta = 0;

    if (input.mouseDeltaX !== 0) {
      yawDelta -= input.mouseDeltaX * SURF_PHYSICS.MOUSE_SENSITIVITY;
    }

    // Dedicated camera turn keys (ArrowLeft / ArrowRight)
    const kbTurn = (input.turnLeft ? 1 : 0) - (input.turnRight ? 1 : 0);
    if (kbTurn !== 0) {
      yawDelta += kbTurn * SURF_PHYSICS.AIR_TURN_RATE_KB * dt;
    }

    // Keyboard-friendly seamless steering when Pointer Lock is NOT active:
    // A/D gently turns yaw so players can curve smoothly & air-strafe without a mouse!
    const strafeInput = (input.right ? 1 : 0) - (input.left ? 1 : 0); // -1 = A (left), +1 = D (right)
    if (!input.pointerLocked && strafeInput !== 0) {
      const autoTurnRate =
        this.state === 'AIRBORNE'
          ? 1.55
          : this.state === 'SURFING'
          ? 0.42
          : 1.15;
      yawDelta -= strafeInput * autoTurnRate * dt;
    }

    this.yaw += yawDelta;
    // Clamp yaw relative to downhill (-Z) when grounded/surfing so player can't spin backwards unintentionally,
    // while allowing FULL 360/720/1080 spinning in mid-air!
    if (this.state !== 'AIRBORNE') {
      // Wrap yaw smoothly back to [-PI, PI]
      this.yaw = Math.atan2(Math.sin(this.yaw), Math.cos(this.yaw));
      this.yaw = Math.max(-1.28, Math.min(1.28, this.yaw));
    }

    const actualYawRate = (this.yaw - prevYaw) / dt;

    // Compute horizontal forward & right basis vectors from yaw (yaw=0 -> forward = (0,0,-1), right = (1,0,0))
    const fwdX = -Math.sin(this.yaw);
    const fwdZ = -Math.cos(this.yaw);
    const rightX = Math.cos(this.yaw);
    const rightZ = -Math.sin(this.yaw);

    // 2. Query surface contact (CS-Surf Ramps take priority over underlying snow)
    const rampHit = this.course.queryRampContact(this.pos, 0.92);
    const groundY = this.terrain.getHeight(this.pos.x, this.pos.z);
    const groundNormal = this.terrain.getNormal(this.pos.x, this.pos.z);

    let onSurfRamp = false;
    let onKicker = false;
    let onGround = false;

    if (rampHit) {
      // Check if player is moving away strongly from ramp (just jumped off)
      const vn = this.vel.dot(rampHit.normal);
      if (vn < 6.5) {
        if (rampHit.isKicker) {
          onKicker = true;
          this.surfaceNormal.copy(rampHit.normal);
          this.pos.y = Math.max(this.pos.y, rampHit.surfY + 0.85);
        } else {
          onSurfRamp = true;
          this.surfaceNormal.copy(rampHit.normal);
          this.surfFaceSide = rampHit.faceSide;
          // Push gently out along surface normal so rider stays flush on ice face
          if (rampHit.penetration > 0) {
            this.pos.addScaledVector(rampHit.normal, rampHit.penetration);
          }
        }
      }
    }

    if (!onSurfRamp && !onKicker) {
      if (this.pos.y <= groundY + 0.96 && this.vel.y <= 8.0) {
        onGround = true;
        this.pos.y = groundY + 0.88;
        this.surfaceNormal.copy(groundNormal);
      }
    }

    // 3. State Transitions & Landing Handling
    if (onSurfRamp) {
      if (this.state === 'AIRBORNE') {
        this._handleLanding(true, rampHit);
      }
      this.state = 'SURFING';
      this.coyoteTimer = SURF_PHYSICS.JUMP_COYOTE_TIME;
      this.airTime = 0;
      this.surfTime += dt;
    } else if (onGround || onKicker) {
      if (this.state === 'AIRBORNE') {
        this._handleLanding(false, rampHit);
      }
      this.state = 'GROUND';
      this.coyoteTimer = SURF_PHYSICS.JUMP_COYOTE_TIME;
      this.airTime = 0;
      this.surfTime = 0;
      this.surfFaceSide = 0;
    } else {
      // Just left a surf ramp lip? Give classic CS-Surf clean upward flick boost!
      if (this.state === 'SURFING' && this.surfTime > 0.14) {
        const horiz = Math.hypot(this.vel.x, this.vel.z);
        if (this.vel.y > -2.0 && horiz > 24) {
          this.vel.y += SURF_PHYSICS.SURF_LIP_LAUNCH_BOOST;
          this._emit('surf_launch', { speed: horiz });
        }
      }
      this.state = 'AIRBORNE';
      this.airTime += dt;
      this.surfTime = 0;
      this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);
    }

    // 4. Execute State-Specific Physics
    if (this.state === 'SURFING') {
      this._stepSurfing(dt, input, strafeInput, fwdX, fwdZ, rightX, rightZ, rampHit);
    } else if (this.state === 'GROUND') {
      this._stepGround(dt, input, strafeInput, fwdX, fwdZ, rightX, rightZ, onKicker);
    } else {
      this._stepAirborne(dt, input, strafeInput, actualYawRate, fwdX, fwdZ, rightX, rightZ);
    }

    // 5. Handle Jump / Ollie (works on snow, kicker lip, or surfing ramp with coyote time!)
    if (this.jumpBuffer > 0 && this.coyoteTimer > 0) {
      this._executeJump(onKicker);
    }

    // 6. Integrate Position
    this.pos.addScaledVector(this.vel, dt);

    // Keep rider safely inside the alpine canyon walls with smooth banking deflection
    const valleyX = this.terrain.getValleyCenterX(this.pos.z);
    const maxOffset = WORLD.CANYON_HALF_WIDTH + 18;
    const dxValley = this.pos.x - valleyX;
    if (Math.abs(dxValley) > maxOffset) {
      this.pos.x = valleyX + Math.sign(dxValley) * maxOffset;
      this.vel.x = -Math.sign(dxValley) * Math.max(6, Math.abs(this.vel.x) * 0.55);
    }

    // Post-integration ground clamp so fast descents never dip below snow
    const postGroundY = this.terrain.getHeight(this.pos.x, this.pos.z);
    if (this.pos.y < postGroundY + 0.85) {
      this.pos.y = postGroundY + 0.85;
      if (this.vel.y < 0) {
        const n = this.terrain.getNormal(this.pos.x, this.pos.z);
        this._clipVelocity(n, 1.0);
      }
    }

    // 7. Check Aerial Boost Rings & Tree/Rock Obstacles
    const hitRing = this.course.checkRings(this.pos);
    if (hitRing) {
      const boost = 9.5;
      const dir = this.vel.clone().normalize();
      this.vel.addScaledVector(dir, boost);
      this.vel.y = Math.max(this.vel.y + 3.2, 6.5);
      this.comboMultiplier = Math.min(8.0, this.comboMultiplier + 0.5);
      this.comboDecayTimer = 5.0;
      const pts = Math.round(400 * this.comboMultiplier);
      this.score += pts;
      this._emit('ring', { points: pts, pos: hitRing });
    }

    const hitObs = this.course.checkObstacleCollision(this.pos, 0.62);
    if (hitObs) {
      this._triggerCrash(hitObs.type === 'tree' ? 'CLIPPED A PINE TREE' : 'SMASHED A BOULDER');
      return;
    }

    // 8. Telemetry, Distance, Passive Flow Scoring & Combo Decay
    this.speed = this.vel.length();
    this.horizSpeed = Math.hypot(this.vel.x, this.vel.z);
    const kmh = this.speed * 3.6;
    if (kmh > this.topSpeedKmh) this.topSpeedKmh = kmh;

    const newDist = Math.max(this.distance, -this.pos.z);
    const deltaDist = newDist - this.distance;
    this.distance = newDist;

    if (deltaDist > 0) {
      const surfBonus = this.state === 'SURFING' ? 2.4 : 1.0;
      this.score += deltaDist * 1.6 * this.comboMultiplier * surfBonus;
    }

    if (this.comboDecayTimer > 0) {
      this.comboDecayTimer -= dt;
      if (this.comboDecayTimer <= 0 && this.state === 'GROUND') {
        this.comboMultiplier = Math.max(1.0, this.comboMultiplier - 0.35 * dt);
      }
    }

    // Decay crouch spring
    this.crouchBounce = Math.max(0, this.crouchBounce - dt * 3.8);
  }

  /**
   * Authentic CS-Surf Ramp Physics:
   * - Clips velocity onto the angled ice plane (zero bounce, converts fall energy to forward speed!)
   * - Strafing INTO the ramp face (A on right face, D on left face) sticks cleanly & accelerates!
   * - Low ice friction lets you build blazing Source-style velocity.
   */
  _stepSurfing(dt, input, strafeInput, fwdX, fwdZ, rightX, rightZ, rampHit) {
    const n = this.surfaceNormal;

    // 1. Apply reduced gravity and clip onto surf ramp plane
    this.vel.y -= WORLD.GRAVITY * SURF_PHYSICS.SURF_GRAVITY_SCALE * dt;
    this._clipVelocity(n, 1.0);

    // 2. Check if player is strafing INTO the ramp (classic CS Surf!)
    // faceSide = +1 (ramp slopes down-right, normal.x > 0) -> ideal strafe is LEFT (A: strafeInput = -1)
    // faceSide = -1 (ramp slopes down-left, normal.x < 0)  -> ideal strafe is RIGHT (D: strafeInput = +1)
    const idealStrafe = -this.surfFaceSide;
    const isHuggingRamp = strafeInput === idealStrafe;

    // Compute world wish-direction from strafe & optional subtle forward aim
    let wishX = rightX * strafeInput;
    let wishZ = rightZ * strafeInput;
    if (input.forward) {
      wishX += fwdX * 0.45;
      wishZ += fwdZ * 0.45;
    }

    const wishLen = Math.hypot(wishX, wishZ);
    if (wishLen > 0.001) {
      wishX /= wishLen;
      wishZ /= wishLen;
    }

    // Project wish vector onto the ramp plane!
    // Pushing horizontally INTO an angled ramp projects UPWARD along the ramp face, holding height effortlessly!
    const wishVec = new THREE.Vector3(wishX, 0, wishZ);
    const dotN = wishVec.dot(n);
    wishVec.addScaledVector(n, -dotN);

    const adhesion = this.profile.surfAdhesion;

    if (isHuggingRamp) {
      // Smooth Source-style ramp lock!
      this.strafeSync = Math.min(1, this.strafeSync + dt * 5.0);

      // Counteract downward slide along ramp face + convert strafe edge into smooth forward flow
      const accel = SURF_PHYSICS.SURF_STRAFE_ACCEL * adhesion;
      this.vel.addScaledVector(wishVec, accel * dt);

      // Forward downhill glide along the ramp's tangent direction (aiming smoothly along the ramp builds huge speed!)
      const rampFwd = new THREE.Vector3(-Math.sin(rampHit.ramp.rotY), 0, -Math.cos(rampHit.ramp.rotY));
      rampFwd.addScaledVector(n, -rampFwd.dot(n)).normalize();
      this.vel.addScaledVector(rampFwd, SURF_PHYSICS.SURF_DOWNHILL_BOOST * adhesion * dt);

      // Gentle upward-edge steering based on where player aims relative to ramp
      const aimOffset = Math.sin(this.yaw - rampHit.ramp.rotY);
      this.vel.y += aimOffset * this.surfFaceSide * 14.5 * dt;

      // Award continuous surf flow points & keep combo hot
      this.comboDecayTimer = 3.5;
    } else {
      // Not hugging into ramp (drifting down or carving off)
      this.strafeSync = Math.max(0, this.strafeSync - dt * 3.5);
      if (wishLen > 0.001) {
        this.vel.addScaledVector(wishVec, 24.0 * dt);
      }
    }

    // 3. Re-clip velocity onto surf plane so motion stays razor-smooth along the ice face
    this._clipVelocity(n, 1.0);

    // 4. Minimal glacial ice friction + speed cap
    const spd = this.vel.length();
    if (spd > SURF_PHYSICS.MAX_SURF_SPEED) {
      this.vel.multiplyScalar(SURF_PHYSICS.MAX_SURF_SPEED / spd);
    } else {
      this.vel.multiplyScalar(1 - SURF_PHYSICS.SURF_FRICTION * dt);
    }

    // Ensure minimum forward flow downhill
    if (this.vel.z > -10) {
      this.vel.z -= 16 * dt;
    }

    // Visual carving lean aligns with surf wall
    const targetLean = -this.surfFaceSide * 0.85;
    this.carveLean += (targetLean - this.carveLean) * Math.min(1, dt * 10);
    this.tuckAmount += ((input.forward ? 0.6 : 0.25) - this.tuckAmount) * Math.min(1, dt * 8);
  }

  /**
   * Alpine Powder Carving Physics on snow & big-air kickers
   */
  _stepGround(dt, input, strafeInput, fwdX, fwdZ, rightX, rightZ, onKicker) {
    const n = this.surfaceNormal;

    // Gravity projected onto snow slope (steep mountain accelerates you naturally!)
    this.vel.y -= WORLD.GRAVITY * dt;
    this._clipVelocity(n, 1.0);

    // Heading-aligned carving edge forces
    const grip = SURF_PHYSICS.SNOW_CARVE_GRIP * this.profile.carveGrip;
    const steerAccel = SURF_PHYSICS.SNOW_STEER_ACCEL * this.profile.carveGrip;

    // Lateral edge carving
    if (strafeInput !== 0) {
      this.vel.x += rightX * strafeInput * steerAccel * dt;
      this.vel.z += rightZ * strafeInput * steerAccel * dt;
    }

    // Align horizontal velocity softly toward rider heading (carve bite!)
    const hSpd = Math.hypot(this.vel.x, this.vel.z);
    if (hSpd > 2.0) {
      const targetVx = fwdX * hSpd;
      const targetVz = fwdZ * hSpd;
      const alignRate = Math.min(1, grip * 0.28 * dt);
      this.vel.x += (targetVx - this.vel.x) * alignRate;
      this.vel.z += (targetVz - this.vel.z) * alignRate;
    }

    // Tuck (W) for extra downhill acceleration; Brake (S) to carve-check speed
    if (input.forward) {
      const boost = SURF_PHYSICS.TUCK_BOOST * this.profile.tuckBonus;
      this.vel.x += fwdX * boost * dt;
      this.vel.z += fwdZ * boost * dt;
    } else if (input.back && !onKicker) {
      const brake = Math.max(0, 1 - SURF_PHYSICS.BRAKE_DRAG * dt);
      this.vel.x *= brake;
      this.vel.z *= brake;
    }

    // Keep rider moving smoothly downhill on snow
    if (this.vel.z > -14) {
      this.vel.z -= 18 * dt;
    }

    // Kicker lip boost: hitting a snow kicker at speed launches you cleanly!
    if (onKicker) {
      this.vel.z -= 12 * dt;
      this.vel.y = Math.max(this.vel.y, hSpd * 0.34);
    }

    // Clip to snow surface & apply aerodynamic drag
    this._clipVelocity(n, 1.0);
    const spd = this.vel.length();
    if (spd > 1) {
      const drag = SURF_PHYSICS.SNOW_BASE_DRAG * spd * dt;
      const scale = Math.max(0, 1 - drag);
      this.vel.multiplyScalar(scale);
    }
    if (spd > SURF_PHYSICS.MAX_SNOW_SPEED && !onKicker) {
      // Smoothly bleed excess speed back toward max snow speed (preserving surf carry-over!)
      this.vel.multiplyScalar(1 - 0.55 * dt);
    }

    this.strafeSync = Math.max(0, this.strafeSync - dt * 4.0);
    const targetLean = strafeInput * 0.78;
    this.carveLean += (targetLean - this.carveLean) * Math.min(1, dt * 11);
    const targetTuck = input.forward ? 1.0 : input.back ? -0.35 : 0.0;
    this.tuckAmount += (targetTuck - this.tuckAmount) * Math.min(1, dt * 9);
  }

  /**
   * True Source-Engine Air-Strafe (`sv_airaccelerate`) + Aerial Freeride Tricks!
   */
  _stepAirborne(dt, input, strafeInput, actualYawRate, fwdX, fwdZ, rightX, rightZ) {
    // Gravity
    this.vel.y -= WORLD.GRAVITY * dt;

    // 1. Source-Engine PM_AirAccelerate!
    // Smoothly holding A while turning left (yawRate > 0) or D while turning right (yawRate < 0)
    // curves your trajectory AND genuinely adds forward/tangential speed!
    let wishX = rightX * strafeInput;
    let wishZ = rightZ * strafeInput;

    // Subtle forward/back air trim only if not flipping
    const wishLen = Math.hypot(wishX, wishZ);
    let airSynced = false;

    if (wishLen > 0.01) {
      wishX /= wishLen;
      wishZ /= wishLen;

      const rawWishSpeed = 28.0;
      const cappedWishSpeed = SURF_PHYSICS.AIR_WISH_CAP;
      const currentSpeed = this.vel.x * wishX + this.vel.z * wishZ;
      const addSpeed = cappedWishSpeed - currentSpeed;

      if (addSpeed > 0) {
        let accelSpeed =
          SURF_PHYSICS.AIR_ACCELERATE *
          this.profile.airAccelBonus *
          rawWishSpeed *
          dt;
        if (accelSpeed > addSpeed) accelSpeed = addSpeed;

        this.vel.x += accelSpeed * wishX;
        this.vel.z += accelSpeed * wishZ;

        // Check if yaw turning direction matches strafe direction (true CS air-strafe sync!)
        // A (strafeInput = -1) + turning left (actualYawRate > 0.12) OR D (+1) + turning right (< -0.12)
        if ((strafeInput < 0 && actualYawRate > 0.12) || (strafeInput > 0 && actualYawRate < -0.12)) {
          airSynced = true;
          this.strafeSync = Math.min(1, this.strafeSync + dt * 4.5);
          // Slight speed-preservation magic when synced cleanly
          const spd = Math.hypot(this.vel.x, this.vel.z);
          if (spd < SURF_PHYSICS.MAX_SURF_SPEED) {
            this.vel.x += (this.vel.x / (spd || 1)) * 2.8 * dt;
            this.vel.z += (this.vel.z / (spd || 1)) * 2.8 * dt;
          }
        }
      }
    }

    if (!airSynced) {
      this.strafeSync = Math.max(0, this.strafeSync - dt * 2.8);
    }

    // 2. Freeride Aerial Tricks (only once genuinely airborne > 0.18s)
    if (this.airTime > 0.18) {
      // Accumulate spin rotation
      this.trickSpinAccum += Math.abs(actualYawRate) * dt;

      // Frontflip (W) / Backflip (S)
      const flipInput = (input.forward ? 1 : 0) - (input.back ? 1 : 0);
      if (flipInput !== 0) {
        this.trickFlipDir = flipInput;
        this.trickFlipAngle += flipInput * this.profile.flipRate * dt;
      } else {
        // Gentle auto-level assist if close to upright so players can stick stylish landings!
        const wrapped = Math.atan2(Math.sin(this.trickFlipAngle), Math.cos(this.trickFlipAngle));
        if (Math.abs(wrapped) < 0.75) {
          this.trickFlipAngle -= wrapped * Math.min(1, dt * 6.5);
        }
      }

      // Count completed full 360 flips
      const fullFlips = Math.floor((Math.abs(this.trickFlipAngle) + 0.55) / (Math.PI * 2));
      if (fullFlips > this.trickFlipsDone) {
        this.trickFlipsDone = fullFlips;
        const flipLabel = this.trickFlipDir > 0 ? 'FRONTFLIP' : 'BACKFLIP';
        this.pendingTrickLabels.push(fullFlips > 1 ? `${fullFlips}x ${flipLabel}` : flipLabel);
        this.pendingTrickPoints += Math.round(450 * this.profile.trickMultiplier);
        this._emit('trick_pop', { label: flipLabel });
      }

      // Grabs (Shift / RMB / F)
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

    // Visual banking in air
    const targetLean = strafeInput * 0.55;
    this.carveLean += (targetLean - this.carveLean) * Math.min(1, dt * 7);
    this.tuckAmount += (0 - this.tuckAmount) * Math.min(1, dt * 6);
  }

  _executeJump(onKicker) {
    this.jumpBuffer = 0;
    this.coyoteTimer = 0;

    const basePop = this.profile.jumpImpulse;
    if (this.state === 'SURFING') {
      // Popping off a surf ramp launches smoothly up & slightly away from wall
      this.vel.y = Math.max(this.vel.y + basePop * 0.85, basePop * 0.9);
      this.vel.x += this.surfaceNormal.x * 4.5;
      this.vel.z += this.surfaceNormal.z * 2.0;
    } else if (onKicker) {
      this.vel.y = Math.max(this.vel.y + basePop * 0.8, basePop * 1.15);
    } else {
      this.vel.y = Math.max(this.vel.y + basePop * 0.75, basePop);
    }

    this.state = 'AIRBORNE';
    this.crouchBounce = 0.7;
    this._emit('jump', { speed: this.vel.length() });
  }

  /**
   * Evaluates landing quality (snow or CS-surf ramp catch), banks trick combos, or triggers wipeout.
   */
  _handleLanding(isSurfRamp, rampHit) {
    const airDuration = this.airTime;
    this.crouchBounce = Math.min(1.0, 0.35 + airDuration * 0.45);

    // Check flip alignment for wipeout (only if player actually initiated a flip)
    const wrappedFlip = Math.abs(Math.atan2(Math.sin(this.trickFlipAngle), Math.cos(this.trickFlipAngle)));
    if (airDuration > 0.35 && wrappedFlip > 1.22) {
      this._triggerCrash('LANDED UPSIDE DOWN');
      return;
    }

    // Calculate total spin tricks (180 / 360 / 540 / 720 / 900 / 1080)
    const spinDeg = (this.trickSpinAccum * 180) / Math.PI;
    const roundedSpin = Math.floor((spinDeg + 40) / 180) * 180;
    if (roundedSpin >= 180 && airDuration > 0.32) {
      this.pendingTrickLabels.unshift(`${roundedSpin}° SPIN`);
      this.pendingTrickPoints += Math.round(roundedSpin * 1.35 * this.profile.trickMultiplier);
    }

    // Clean CS-Surf Catch! Converting falling velocity onto a new surf ramp boosts flow & multiplier!
    if (isSurfRamp && airDuration > 0.28) {
      const impactIntoWall = Math.abs(this.vel.dot(this.surfaceNormal));
      const totalSpd = this.vel.length();

      // Convert vertical energy cleanly onto the surf ramp plane!
      const preSpd = this.vel.length();
      this._clipVelocity(this.surfaceNormal, 1.0);
      const postSpd = this.vel.length();
      // Preserve up to 96% of total incoming speed on a smooth surf catch!
      if (postSpd > 1 && impactIntoWall < totalSpd * 0.72) {
        const preserved = Math.min(SURF_PHYSICS.MAX_SURF_SPEED, preSpd * 0.97 + 2.5);
        this.vel.multiplyScalar(preserved / postSpd);

        const isNewRamp = rampHit && rampHit.ramp !== this.lastRampId;
        if (isNewRamp) {
          this.lastRampId = rampHit.ramp;
          this.surfChainCount++;
          this.comboMultiplier = Math.min(8.0, this.comboMultiplier + 0.35);
          this.comboDecayTimer = 5.0;
          const catchPts = Math.round(250 * this.comboMultiplier);
          this.pendingTrickPoints += catchPts;
          this.pendingTrickLabels.push(
            this.surfChainCount > 1 ? `SURF CHAIN x${this.surfChainCount}` : 'CLEAN SURF CATCH'
          );
          this._emit('surf_catch', { chain: this.surfChainCount, points: catchPts });
        }
      }
    } else if (!isSurfRamp) {
      // Clip smoothly onto snow slope
      this._clipVelocity(this.surfaceNormal, 1.0);
      this.surfChainCount = 0;
      this.lastRampId = null;
    }

    // Bank any accumulated air tricks!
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

    // Reset yaw back toward velocity heading smoothly after multi-spin tricks
    const velYaw = Math.atan2(-this.vel.x, -this.vel.z);
    this.yaw = Math.max(-1.1, Math.min(1.1, velYaw));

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
   * Classic Quake / Source engine PM_ClipVelocity:
   * Removes velocity component moving into the surface normal without sticky friction.
   */
  _clipVelocity(normal, overbounce = 1.0) {
    const backoff = this.vel.dot(normal);
    if (backoff < 0) {
      this.vel.x -= normal.x * backoff * overbounce;
      this.vel.y -= normal.y * backoff * overbounce;
      this.vel.z -= normal.z * backoff * overbounce;
    }
  }

  /**
   * Current live trick info for HUD while airborne
   */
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
