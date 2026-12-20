import * as THREE from 'three';

/**
 * Stylized articulated 3D Rider (switchable between Snowboarder and Freeride Skier)
 * with dynamic surf-wall alignment, carving lean, speed tuck, grab poses, flips, and crash tumble.
 */
export class RiderMesh {
  constructor(scene) {
    this.scene = scene;
    this.root = new THREE.Group();
    this.tiltGroup = new THREE.Group(); // Aligns to terrain / surf ramp normal
    this.spinGroup = new THREE.Group(); // Yaw heading & aerial spins
    this.flipGroup = new THREE.Group(); // Flips & carving lean

    this.root.add(this.tiltGroup);
    this.tiltGroup.add(this.spinGroup);
    this.spinGroup.add(this.flipGroup);

    this.scene.add(this.root);

    this.riderType = 'snowboard';
    this.parts = {};
    this._currentUp = new THREE.Vector3(0, 1, 0);
    this._targetQuat = new THREE.Quaternion();
    this._worldUp = new THREE.Vector3(0, 1, 0);
    this._crashTumble = new THREE.Vector3();

    this.setRiderType('snowboard');
  }

  setRiderType(type) {
    this.riderType = type;
    while (this.flipGroup.children.length > 0) {
      const child = this.flipGroup.children[0];
      this.flipGroup.remove(child);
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
    this.flipGroup.add(model);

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
    this.flipGroup.add(model);

    this.parts = { model, skiL, skiR, body, torsoGroup, armL, armR, headGroup };
  }

  /**
   * Synchronizes visual pose & animation with SurfPhysics state
   */
  update(physics, dt) {
    this.root.position.copy(physics.pos);

    // 1. Align tiltGroup smoothly with terrain / surf ramp normal (or world up when airborne)
    const desiredUp =
      physics.state === 'AIRBORNE' ? this._worldUp : physics.surfaceNormal;
    const alignLerp = physics.state === 'SURFING' ? 14 : 9;
    this._currentUp.lerp(desiredUp, Math.min(1, dt * alignLerp)).normalize();
    this._targetQuat.setFromUnitVectors(this._worldUp, this._currentUp);
    this.tiltGroup.quaternion.copy(this._targetQuat);

    // 2. Yaw heading & aerial spins
    this.spinGroup.rotation.y = physics.yaw;

    // 3. Crash ragdoll tumble vs athletic riding pose
    if (physics.crashed) {
      this._crashTumble.x += dt * 7.5;
      this._crashTumble.z += dt * 5.2;
      this.flipGroup.rotation.set(this._crashTumble.x, 0, this._crashTumble.z);
      return;
    } else {
      this._crashTumble.set(0, 0, 0);
    }

    // Aerial flip pitch + carving roll lean
    const flipPitch = physics.state === 'AIRBORNE' ? -physics.trickFlipAngle : 0;
    const rollLean = -physics.carveLean * 0.42;
    this.flipGroup.rotation.set(flipPitch, 0, rollLean);

    // 4. Articulated limbs: crouch compression, speed tuck, surf balance, & aerial grabs!
    const { body, torsoGroup, armL, armR, skiL, skiR, boardGroup } = this.parts;

    const crouch = physics.crouchBounce * 0.22 + (physics.isGrabbing ? 0.26 : 0);
    body.position.y = -crouch;

    // Aerodynamic forward tuck (especially dramatic on skier!)
    const tuckPitch = -physics.tuckAmount * (this.riderType === 'skier' ? 0.68 : 0.35);
    torsoGroup.rotation.x = tuckPitch - (physics.isGrabbing ? 0.45 : 0);

    if (this.riderType === 'snowboard') {
      if (physics.isGrabbing) {
        // Reach down to grab board edge!
        armL.rotation.set(-0.7, 0, 0.35);
        armR.rotation.set(-0.9, 0, -0.45);
        boardGroup.rotation.z = 0.28;
      } else if (physics.state === 'SURFING') {
        // Low stylish surf stance with arms outstretched for balance
        armL.rotation.set(0.15, 0, 1.05);
        armR.rotation.set(-0.15, 0, -1.05);
        boardGroup.rotation.z = 0;
      } else {
        const balance = physics.carveLean * 0.45;
        armL.rotation.set(0, 0, 0.55 - balance);
        armR.rotation.set(0, 0, -0.55 - balance);
        boardGroup.rotation.z = 0;
      }
    } else {
      // Skier poses
      if (physics.isGrabbing) {
        // Crossed twin-tips or Spread Eagle grab!
        const isSpread = physics.activeGrabName === 'SPREAD EAGLE';
        if (isSpread) {
          armL.rotation.set(0, 0, 1.45);
          armR.rotation.set(0, 0, -1.45);
          skiL.rotation.set(0, 0.28, -0.35);
          skiR.rotation.set(0, -0.28, 0.35);
        } else {
          armL.rotation.set(-0.85, 0, 0.2);
          armR.rotation.set(-0.85, 0, -0.2);
          skiL.rotation.set(0.25, -0.38, 0.15);
          skiR.rotation.set(-0.15, 0.38, -0.15);
        }
      } else {
        const tuck = Math.max(0, physics.tuckAmount);
        armL.rotation.set(-0.4 - tuck * 0.5, 0, 0.35 - tuck * 0.25);
        armR.rotation.set(-0.4 - tuck * 0.5, 0, -0.35 + tuck * 0.25);
        // Subtle edge banking on independent skis
        const edge = -physics.carveLean * 0.25;
        skiL.rotation.set(0, 0, edge);
        skiR.rotation.set(0, 0, edge);
      }
    }
  }
}
