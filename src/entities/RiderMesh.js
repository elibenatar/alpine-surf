import * as THREE from 'three';

/**
 * Stylized articulated 3D Rider (switchable between Snowboarder and Freeride Skier)
 * with dynamic surf-wall alignment, carving lean, speed tuck, grab poses, flips, and crash tumble.
 */
export class RiderMesh {
  constructor(scene) {
    this.scene = scene;
    this.root = new THREE.Group();
    this.tiltGroup = new THREE.Group();     // Aligns to terrain / surf ramp normal
    this.spinGroup = new THREE.Group();     // Yaw heading & aerial spins
    this.flipGroup = new THREE.Group();     // Flips & carving lean
    this.flourishGroup = new THREE.Group(); // Purely cosmetic ring-boost tricks (zero physics/crash impact!)

    this.root.add(this.tiltGroup);
    this.tiltGroup.add(this.spinGroup);
    this.spinGroup.add(this.flipGroup);
    this.flipGroup.add(this.flourishGroup);

    this.scene.add(this.root);

    this.riderType = 'snowboard';
    this.parts = {};
    this._currentUp = new THREE.Vector3(0, 1, 0);
    this._targetQuat = new THREE.Quaternion();
    this._worldUp = new THREE.Vector3(0, 1, 0);
    this._crashTumble = new THREE.Vector3();

    // Purely cosmetic ring-trick animation state
    this.ringTrick = null; // { id, name, elapsed, duration, dir }
    this._trickBag = [];
    this._grindYaw = 0;
    this._grindTime = 0;

    this.setRiderType('snowboard');
  }

  triggerRingTrick() {
    if (this._trickBag.length === 0) {
      this._trickBag = [
        { id: 'cork360', name: 'CORK 360', duration: 0.48 },
        { id: 'barrelRoll', name: 'BARREL ROLL', duration: 0.46 },
        { id: 'tailWhip', name: 'TAIL WHIP', duration: 0.48 },
        { id: 'superman', name: 'SUPERMAN', duration: 0.50 },
        { id: 'heli720', name: 'HELI 720', duration: 0.52 },
        { id: 'mistyFlip', name: 'MISTY FLIP', duration: 0.52 },
      ];
      for (let i = this._trickBag.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [this._trickBag[i], this._trickBag[j]] = [this._trickBag[j], this._trickBag[i]];
      }
    }
    const pick = this._trickBag.pop();
    this.ringTrick = {
      ...pick,
      elapsed: 0,
      dir: Math.random() > 0.5 ? 1 : -1,
    };
    return pick.name;
  }

  clearRingTrick() {
    this.ringTrick = null;
    this.flourishGroup.rotation.set(0, 0, 0);
    this.flourishGroup.position.set(0, 0, 0);
  }

  setRiderType(type) {
    this.riderType = type;
    this._grindYaw = 0;
    this._grindTime = 0;
    this.clearRingTrick();
    while (this.flourishGroup.children.length > 0) {
      const child = this.flourishGroup.children[0];
      this.flourishGroup.remove(child);
    }

    if (type === 'skier') {
      this._buildSkier();
    } else {
      this._buildSnowboarder();
    }
  }

  _buildSnowboarder() {
    const model = new THREE.Group();

    const matBoard = new THREE.MeshStandardMaterial({
      color: 0x101c2d,
      roughness: 0.25,
      metalness: 0.3,
    });
    const matBoardEdge = new THREE.MeshStandardMaterial({
      color: 0x38e8ff,
      emissive: 0x1ec8ff,
      emissiveIntensity: 0.7,
      roughness: 0.2,
    });
    const matJacket = new THREE.MeshStandardMaterial({
      color: 0xff495c,
      roughness: 0.55,
      flatShading: true,
    });
    const matPants = new THREE.MeshStandardMaterial({
      color: 0x1e2c3d,
      roughness: 0.75,
    });
    const matHelmet = new THREE.MeshStandardMaterial({
      color: 0xf4f8fc,
      roughness: 0.3,
    });
    const matGoggles = new THREE.MeshStandardMaterial({
      color: 0x38e8ff,
      emissive: 0x19a6d8,
      emissiveIntensity: 0.45,
      roughness: 0.1,
      metalness: 0.6,
    });
    const matGlove = new THREE.MeshStandardMaterial({ color: 0x141d29, roughness: 0.7 });

    // Twin-tip snowboard
    const boardGroup = new THREE.Group();
    const deck = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.08, 1.95), matBoard);
    deck.position.y = 0.06;
    deck.castShadow = true;
    boardGroup.add(deck);

    const railL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.09, 1.92), matBoardEdge);
    railL.position.set(-0.23, 0.06, 0);
    boardGroup.add(railL);

    const railR = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.09, 1.92), matBoardEdge);
    railR.position.set(0.23, 0.06, 0);
    boardGroup.add(railR);

    // Upturned nose & tail tips
    const nose = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.07, 0.34), matBoardEdge);
    nose.position.set(0, 0.12, -1.08);
    nose.rotation.x = 0.34;
    boardGroup.add(nose);

    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.07, 0.34), matBoardEdge);
    tail.position.set(0, 0.12, 1.08);
    tail.rotation.x = -0.34;
    boardGroup.add(tail);

    model.add(boardGroup);

    // Body container (rotates ~62 deg sideways for authentic snowboarder stance!)
    const body = new THREE.Group();
    body.rotation.y = 1.08;
    model.add(body);

    // Legs (bent athletic stance)
    const legGeo = new THREE.BoxGeometry(0.22, 0.62, 0.22);
    const legL = new THREE.Mesh(legGeo, matPants);
    legL.position.set(-0.22, 0.4, 0);
    legL.rotation.z = 0.12;
    legL.castShadow = true;
    body.add(legL);

    const legR = new THREE.Mesh(legGeo, matPants);
    legR.position.set(0.22, 0.4, 0);
    legR.rotation.z = -0.12;
    legR.castShadow = true;
    body.add(legR);

    // Torso
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, 0.72, 0);
    body.add(torsoGroup);

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.62, 0.32), matJacket);
    torso.position.y = 0.32;
    torso.castShadow = true;
    torsoGroup.add(torso);

    // Backpack
    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.44, 0.18), matPants);
    pack.position.set(0, 0.34, 0.22);
    torsoGroup.add(pack);

    // Head (turns slightly downhill to look where riding!)
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.78, 0);
    headGroup.rotation.y = -0.82;
    torsoGroup.add(headGroup);

    const helmet = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 1), matHelmet);
    helmet.castShadow = true;
    headGroup.add(helmet);

    const goggles = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.14), matGoggles);
    goggles.position.set(0, 0.02, -0.18);
    headGroup.add(goggles);

    // Arms
    const armGeo = new THREE.BoxGeometry(0.16, 0.54, 0.16);
    const armL = new THREE.Group();
    armL.position.set(-0.34, 0.52, 0);
    const armLMesh = new THREE.Mesh(armGeo, matJacket);
    armLMesh.position.y = -0.22;
    armLMesh.castShadow = true;
    const gloveL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.16), matGlove);
    gloveL.position.y = -0.5;
    armL.add(armLMesh, gloveL);
    torsoGroup.add(armL);

    const armR = new THREE.Group();
    armR.position.set(0.34, 0.52, 0);
    const armRMesh = new THREE.Mesh(armGeo, matJacket);
    armRMesh.position.y = -0.22;
    armRMesh.castShadow = true;
    const gloveR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.16), matGlove);
    gloveR.position.y = -0.5;
    armR.add(armRMesh, gloveR);
    torsoGroup.add(armR);

    // Offset so y=0 is bottom of board
    model.position.y = -0.88;
    this.flourishGroup.add(model);

    this.parts = { model, boardGroup, body, torsoGroup, armL, armR, headGroup };
  }

  _buildSkier() {
    const model = new THREE.Group();

    const matSki = new THREE.MeshStandardMaterial({
      color: 0x0e243d,
      roughness: 0.25,
      metalness: 0.35,
    });
    const matSkiTip = new THREE.MeshStandardMaterial({
      color: 0xffbe3b,
      emissive: 0xff9d00,
      emissiveIntensity: 0.5,
      roughness: 0.25,
    });
    const matJacket = new THREE.MeshStandardMaterial({
      color: 0x1aa3ff,
      roughness: 0.45,
      flatShading: true,
    });
    const matPants = new THREE.MeshStandardMaterial({
      color: 0x162230,
      roughness: 0.72,
    });
    const matHelmet = new THREE.MeshStandardMaterial({
      color: 0x141d2b,
      roughness: 0.3,
    });
    const matGoggles = new THREE.MeshStandardMaterial({
      color: 0xffa726,
      emissive: 0xff6f00,
      emissiveIntensity: 0.55,
      roughness: 0.12,
      metalness: 0.5,
    });
    const matPole = new THREE.MeshStandardMaterial({ color: 0xdbe7f5, metalness: 0.6, roughness: 0.3 });

    // Twin-tip Freeride Skis
    const makeSki = (xPos) => {
      const g = new THREE.Group();
      g.position.set(xPos, 0.05, 0);
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.06, 2.05), matSki);
      blade.castShadow = true;
      g.add(blade);
      const tipF = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.05, 0.3), matSkiTip);
      tipF.position.set(0, 0.06, -1.12);
      tipF.rotation.x = 0.38;
      g.add(tipF);
      const tipB = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.05, 0.24), matSkiTip);
      tipB.position.set(0, 0.05, 1.08);
      tipB.rotation.x = -0.32;
      g.add(tipB);
      return g;
    };

    const skiL = makeSki(-0.22);
    const skiR = makeSki(0.22);
    model.add(skiL, skiR);

    // Forward-facing skier body
    const body = new THREE.Group();
    model.add(body);

    const legGeo = new THREE.BoxGeometry(0.2, 0.64, 0.22);
    const legL = new THREE.Mesh(legGeo, matPants);
    legL.position.set(-0.2, 0.4, 0.04);
    legL.rotation.x = -0.18;
    legL.castShadow = true;
    body.add(legL);

    const legR = new THREE.Mesh(legGeo, matPants);
    legR.position.set(0.2, 0.4, 0.04);
    legR.rotation.x = -0.18;
    legR.castShadow = true;
    body.add(legR);

    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, 0.72, 0);
    body.add(torsoGroup);

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.6, 0.32), matJacket);
    torso.position.y = 0.32;
    torso.castShadow = true;
    torsoGroup.add(torso);

    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.1, 0.34), matSkiTip);
    stripe.position.y = 0.42;
    torsoGroup.add(stripe);

    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.76, -0.04);
    torsoGroup.add(headGroup);

    const helmet = new THREE.Mesh(new THREE.DodecahedronGeometry(0.23, 1), matHelmet);
    helmet.castShadow = true;
    headGroup.add(helmet);

    const goggles = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.14), matGoggles);
    goggles.position.set(0, 0.02, -0.18);
    headGroup.add(goggles);

    // Arms + Ski Poles
    const makeArm = (side) => {
      const arm = new THREE.Group();
      arm.position.set(side * 0.33, 0.52, 0);
      const sleeve = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.52, 0.15), matJacket);
      sleeve.position.y = -0.22;
      sleeve.castShadow = true;
      arm.add(sleeve);

      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.014, 1.35, 5), matPole);
      pole.position.set(0, -0.45, 0.48);
      pole.rotation.x = 1.25;
      arm.add(pole);
      return arm;
    };

    const armL = makeArm(-1);
    const armR = makeArm(1);
    torsoGroup.add(armL, armR);

    model.position.y = -0.88;
    this.flourishGroup.add(model);

    this.parts = { model, skiL, skiR, body, torsoGroup, armL, armR, headGroup };
  }

  /**
   * Synchronizes visual pose & animation with SurfPhysics state
   */
  update(physics, dt) {
    this.root.position.copy(physics.pos);

    // 1. Align tiltGroup smoothly with terrain / surf ramp / rail slope normal (or world up when airborne)
    const desiredUp =
      physics.state === 'AIRBORNE' ? this._worldUp : physics.surfaceNormal;
    const alignLerp = physics.state === 'GRINDING' ? 22 : physics.state === 'SURFING' ? 14 : 9;
    this._currentUp.lerp(desiredUp, Math.min(1, dt * alignLerp)).normalize();
    this._targetQuat.setFromUnitVectors(this._worldUp, this._currentUp);
    this.tiltGroup.quaternion.copy(this._targetQuat);

    // 2. Yaw heading, aerial spins, & authentic rail-aligned Boardslide / Ski-Slide angle!
    const isGrinding = physics.state === 'GRINDING';
    if (isGrinding) {
      this._grindTime += dt;
      this._wasGrinding = true;
      this._lastRailYaw = physics.railYaw;
      this._railExitOffset = 0;
    } else {
      if (this._wasGrinding) {
        const diff = (this._lastRailYaw || 0) - physics.yaw;
        this._railExitOffset = Math.atan2(Math.sin(diff), Math.cos(diff));
        this._wasGrinding = false;
      }
      if (this._railExitOffset) {
        this._railExitOffset *= Math.exp(-12 * dt);
        if (Math.abs(this._railExitOffset) < 0.002) this._railExitOffset = 0;
      }
      this._grindTime = 0;
    }

    const grindSide = physics.grindSide || 1;
    // Snowboarder already has body rotated +1.08 rad; rotating by -1.36 rad puts the board
    // perpendicular across the rail in a clean frontside boardslide with chest facing downhill!
    // Skier faces forward (0 rad), so ±1.42 rad puts both skis cleanly perpendicular across the rail.
    const targetGrindOffset = isGrinding
      ? this.riderType === 'skier'
        ? grindSide * 1.42
        : -1.36
      : 0;
    this._grindYaw += (targetGrindOffset - this._grindYaw) * Math.min(1, dt * (isGrinding ? 18 : 14));

    // Lock base yaw to the rail's exact world direction while grinding, then blend out cleanly on dismount!
    const baseYaw = isGrinding ? physics.railYaw : physics.yaw;
    this.spinGroup.rotation.y = baseYaw + (this._railExitOffset || 0) + this._grindYaw;

    // 3. Crash ragdoll tumble vs athletic riding pose
    if (physics.crashed) {
      this._grindYaw = 0;
      this._wasGrinding = false;
      this._railExitOffset = 0;
      this.clearRingTrick();
      this._crashTumble.x += dt * 7.5;
      this._crashTumble.z += dt * 5.2;
      this.flipGroup.rotation.set(this._crashTumble.x, 0, this._crashTumble.z);
      return;
    } else {
      this._crashTumble.set(0, 0, 0);
    }

    // Aerial flip pitch + carving roll lean (keep rollLean ZERO while grinding so board/skis stay flat on rail!)
    const flipPitch = physics.state === 'AIRBORNE' ? -physics.trickFlipAngle : 0;
    const rollLean = isGrinding ? 0 : -physics.carveLean * 0.42;
    this.flipGroup.rotation.set(flipPitch, 0, rollLean);

    // 4. Articulated limbs: crouch compression, speed tuck, surf balance, dedicated RAIL GRIND pose, & aerial grabs!
    const { body, torsoGroup, armL, armR, skiL, skiR, boardGroup, headGroup } = this.parts;

    const isGrabbing = Boolean(physics.isGrabbing && physics.state === 'AIRBORNE');
    const grindCrouch = isGrinding ? 0.18 + Math.sin(this._grindTime * 11) * 0.025 : 0;
    const tuckCrouch = Math.max(0, physics.tuckAmount || 0) * 0.24;
    const crouch = physics.crouchBounce * 0.22 + (isGrabbing ? 0.26 : 0) + grindCrouch + tuckCrouch;
    body.position.y = -crouch;

    // Dynamic balance wobble + player A/D counter-balance sway on upper torso during rail grinds
    const balanceSway = isGrinding
      ? Math.sin(this._grindTime * 9.5) * 0.13 - physics.carveLean * 0.26
      : 0;
    const tuckPitch = -physics.tuckAmount * (this.riderType === 'skier' ? 0.68 : 0.35);

    if (isGrinding && this.riderType === 'skier') {
      // Skier stands sideways ±1.42 rad, so torso X tilts across the rail and Z leans along travel
      torsoGroup.rotation.x = -0.14 + balanceSway * 0.85;
      torsoGroup.rotation.z = grindSide * 0.08 + Math.sin(this._grindTime * 7.5) * 0.07;
    } else {
      torsoGroup.rotation.x = tuckPitch - (isGrabbing ? 0.45 : 0) - (isGrinding ? 0.16 : 0);
      torsoGroup.rotation.z = balanceSway;
    }

    // Look smoothly downhill toward the end of the rail while body slides sideways!
    if (headGroup) {
      if (isGrinding) {
        const targetHead =
          this.riderType === 'snowboard'
            ? -(1.08 + this._grindYaw)
            : -this._grindYaw;
        headGroup.rotation.y = Math.max(-1.45, Math.min(1.45, targetHead));
      } else {
        headGroup.rotation.y = this.riderType === 'snowboard' ? -0.82 : 0;
      }
    }

    if (this.riderType === 'snowboard') {
      boardGroup.rotation.set(0, 0, 0);
      if (isGrinding) {
        // Athletic boardslide balance stance: knees bent, arms wide OUTWARD & counter-bobbing!
        // Note: armL hangs from -X shoulder so negative Z raises OUT left; armR positive Z raises OUT right.
        armL.rotation.set(0.18 + balanceSway * 0.5, 0, -1.32 + balanceSway * 1.1);
        armR.rotation.set(-0.18 - balanceSway * 0.5, 0, 1.32 + balanceSway * 1.1);
      } else if (isGrabbing) {
        // Reach down to grab board edge!
        armL.rotation.set(0.7, 0, -0.35);
        armR.rotation.set(0.9, 0, 0.45);
        boardGroup.rotation.z = 0.28;
      } else if (physics.state === 'SURFING') {
        // Low stylish surf stance with arms outstretched for balance
        armL.rotation.set(0.15, 0, -1.05);
        armR.rotation.set(-0.15, 0, 1.05);
      } else {
        const balance = physics.carveLean * 0.45;
        armL.rotation.set(0, 0, -0.55 - balance);
        armR.rotation.set(0, 0, 0.55 - balance);
      }
    } else {
      // Skier poses
      if (isGrinding) {
        // Stylish urban ski-rail slide: skis parallel flat on the rail, wide balanced arms + poles!
        skiL.rotation.set(0, 0, 0);
        skiR.rotation.set(0, 0, 0);
        armL.rotation.set(0.14 + balanceSway * 0.55, 0, -1.28 + balanceSway * 1.1);
        armR.rotation.set(-0.14 - balanceSway * 0.55, 0, 1.28 + balanceSway * 1.1);
      } else if (isGrabbing) {
        // Crossed twin-tips or Spread Eagle grab!
        const isSpread = physics.activeGrabName === 'SPREAD EAGLE';
        if (isSpread) {
          armL.rotation.set(0, 0, -1.45);
          armR.rotation.set(0, 0, 1.45);
          skiL.rotation.set(0, 0.28, -0.35);
          skiR.rotation.set(0, -0.28, 0.35);
        } else {
          armL.rotation.set(0.85, 0, -0.2);
          armR.rotation.set(0.85, 0, 0.2);
          skiL.rotation.set(0.25, -0.38, 0.15);
          skiR.rotation.set(-0.15, 0.38, -0.15);
        }
      } else {
        const tuck = Math.max(0, physics.tuckAmount);
        armL.rotation.set(0.4 + tuck * 0.5, 0, -0.35 + tuck * 0.25);
        armR.rotation.set(0.4 + tuck * 0.5, 0, 0.35 - tuck * 0.25);
        // Subtle edge banking on independent skis
        const edge = -physics.carveLean * 0.25;
        skiL.rotation.set(0, 0, edge);
        skiR.rotation.set(0, 0, edge);
      }
    }

    // 5. Purely cosmetic Ring-Boost Trick flourish (always completes cleanly back to upright!)
    this._applyRingTrickFlourish(dt);
  }

  _applyRingTrickFlourish(dt) {
    if (!this.ringTrick) {
      this.flourishGroup.rotation.set(0, 0, 0);
      this.flourishGroup.position.set(0, 0, 0);
      return;
    }

    this.ringTrick.elapsed += dt;
    const rawT = this.ringTrick.elapsed / this.ringTrick.duration;
    if (rawT >= 1) {
      this.clearRingTrick();
      return;
    }

    // Smooth ease-in-out progress (0 -> 1) and bell envelope (0 -> 1 -> 0)
    const ease = rawT < 0.5 ? 2 * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 2) / 2;
    const bell = Math.sin(rawT * Math.PI);
    const dir = this.ringTrick.dir;
    const id = this.ringTrick.id;

    const { body, torsoGroup, armL, armR, skiL, skiR, boardGroup } = this.parts;

    // Subtle visual pop lift during flourish
    this.flourishGroup.position.set(0, bell * 0.45, 0);
    this.flourishGroup.rotation.set(0, 0, 0);

    if (id === 'cork360') {
      // Stylish tilted 360 cork spin
      this.flourishGroup.rotation.set(bell * 0.48, dir * ease * Math.PI * 2, dir * bell * 0.55);
      armL.rotation.set(0.9 * bell, 0, -0.85 * bell);
      armR.rotation.set(0.9 * bell, 0, 0.85 * bell);
      body.position.y -= bell * 0.16;
    } else if (id === 'barrelRoll') {
      // Snappy 360 lateral barrel roll
      this.flourishGroup.rotation.set(0, 0, dir * ease * Math.PI * 2);
      body.position.y -= bell * 0.22;
      armL.rotation.set(0.6, 0, -0.2);
      armR.rotation.set(0.6, 0, 0.2);
    } else if (id === 'tailWhip') {
      // Board or skis whip a crisp 360 underneath while rider stays balanced upright
      this.flourishGroup.rotation.set(0, 0, dir * bell * 0.16);
      armL.rotation.set(0, 0, -1.35 * bell);
      armR.rotation.set(0, 0, 1.35 * bell);
      body.position.y += bell * 0.12;
      if (this.riderType === 'snowboard' && boardGroup) {
        boardGroup.rotation.y = dir * ease * Math.PI * 2;
        boardGroup.rotation.z = bell * 0.22;
      } else if (skiL && skiR) {
        skiL.rotation.y = dir * ease * Math.PI * 2;
        skiR.rotation.y = -dir * ease * Math.PI * 2;
      }
    } else if (id === 'superman') {
      // Explosive mid-air Superman body extension!
      this.flourishGroup.rotation.set(-bell * 0.92, 0, 0);
      torsoGroup.rotation.x -= bell * 0.55;
      armL.rotation.set(-2.65 * bell, 0, 0.18 * bell);
      armR.rotation.set(-2.65 * bell, 0, -0.18 * bell);
      if (this.riderType === 'snowboard' && boardGroup) {
        boardGroup.rotation.x = bell * 0.55;
      } else if (skiL && skiR) {
        skiL.rotation.x = bell * 0.65;
        skiR.rotation.x = bell * 0.65;
      }
    } else if (id === 'heli720') {
      // Ultra-fast upright 720 helicopter double spin
      this.flourishGroup.rotation.set(0, dir * ease * Math.PI * 4, 0);
      armL.rotation.set(-0.3, 0, 1.4 * bell);
      armR.rotation.set(-0.3, 0, -1.4 * bell);
      if (skiL && skiR) {
        skiL.rotation.z = -0.35 * bell;
        skiR.rotation.z = 0.35 * bell;
      }
    } else if (id === 'mistyFlip') {
      // Fast cosmetic diagonal corked flip (always finishes cleanly upright at rawT = 1)
      this.flourishGroup.rotation.set(
        -ease * Math.PI * 2,
        dir * ease * Math.PI * 2,
        dir * bell * 0.42
      );
      body.position.y -= bell * 0.25;
      armL.rotation.set(-1.1 * bell, 0, 0.4);
      armR.rotation.set(-1.1 * bell, 0, -0.4);
    }
  }
}
