import * as THREE from 'three';

/**
 * Lightweight high-FPS particle & snow-track system:
 * - Powder carving spray (white/ice-blue particles)
 * - Luminous cyan surf-ramp ice sparks & streaks
 * - Burst particles for clean landings, ring boosts, and crashes
 * - Ambient drifting alpine snowflakes
 * - Carved ski/snowboard ribbon tracks on snow
 */
export class ParticleSystem {
  constructor(scene) {
    this.scene = scene;

    // Pool of dynamic spray/spark particles
    this.maxParticles = 420;
    this.particles = [];
    this.cursor = 0;

    const positions = new Float32Array(this.maxParticles * 3);
    const colors = new Float32Array(this.maxParticles * 3);
    const sizes = new Float32Array(this.maxParticles);

    for (let i = 0; i < this.maxParticles; i++) {
      this.particles.push({
        active: false,
        x: 0, y: -9999, z: 0,
        vx: 0, vy: 0, vz: 0,
        life: 0, maxLife: 1,
        r: 1, g: 1, b: 1,
        size: 1,
      });
      positions[i * 3 + 1] = -9999;
    }

    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    this.spriteTex = this._createSoftCircleTexture();

    this.mat = new THREE.PointsMaterial({
      size: 1.05,
      map: this.spriteTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      alphaTest: 0.02,
      blending: THREE.NormalBlending,
    });

    this.points = new THREE.Points(this.geo, this.mat);
    this.points.frustumCulled = false;
    this.scene.add(this.points);

    // Ambient snowfall surrounding camera
    this._initSnowfall();

    // Persistent fading carve ribbon trail behind rider
    this._initTrail();
    this.surfSparkColor = 0x38e8ff;
  }

  setMapTheme(mapConfig) {
    if (!mapConfig) return;
    this.surfSparkColor = mapConfig.rampColors.edge;
    if (this.snowMat) {
      this.snowMat.color.setHex(mapConfig.snowColor ?? 0xffffff);
    }
  }

  _initSnowfall() {
    this.snowCount = 450;
    const pos = new Float32Array(this.snowCount * 3);
    for (let i = 0; i < this.snowCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 110;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 60;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 110;
    }
    this.snowGeo = new THREE.BufferGeometry();
    this.snowGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.snowMat = new THREE.PointsMaterial({
      color: 0xffffff,
      map: this.spriteTex,
      size: 0.55,
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
      alphaTest: 0.02,
    });
    this.snowPoints = new THREE.Points(this.snowGeo, this.snowMat);
    this.snowPoints.frustumCulled = false;
    this.scene.add(this.snowPoints);
  }

  _createSoftCircleTexture() {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.45, 'rgba(240,250,255,0.75)');
    g.addColorStop(1, 'rgba(220,245,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }

  _initTrail() {
    this.trailMax = 90;
    this.trailPts = [];
    const positions = new Float32Array(this.trailMax * 3);
    this.trailGeo = new THREE.BufferGeometry();
    this.trailGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.trailMat = new THREE.LineBasicMaterial({
      color: 0x6ceeff,
      transparent: true,
      opacity: 0.55,
    });
    this.trailLine = new THREE.Line(this.trailGeo, this.trailMat);
    this.trailLine.frustumCulled = false;
    this.scene.add(this.trailLine);
    this._trailTimer = 0;
  }

  reset() {
    for (let i = 0; i < this.maxParticles; i++) {
      this.particles[i].active = false;
      this.geo.attributes.position.array[i * 3 + 1] = -9999;
    }
    this.geo.attributes.position.needsUpdate = true;
    this.trailPts = [];
    this.trailGeo.setDrawRange(0, 0);
  }

  spawn(x, y, z, vx, vy, vz, life, colorHex) {
    const p = this.particles[this.cursor];
    this.cursor = (this.cursor + 1) % this.maxParticles;

    p.active = true;
    p.x = x; p.y = y; p.z = z;
    p.vx = vx; p.vy = vy; p.vz = vz;
    p.life = life;
    p.maxLife = life;
    p.r = ((colorHex >> 16) & 255) / 255;
    p.g = ((colorHex >> 8) & 255) / 255;
    p.b = (colorHex & 255) / 255;
  }

  burst(pos, count, colorHex, speed = 10) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const up = 0.25 + Math.random() * 0.9;
      const spd = (0.35 + Math.random() * 0.85) * speed;
      this.spawn(
        pos.x + (Math.random() - 0.5) * 0.8,
        pos.y + (Math.random() - 0.5) * 0.5,
        pos.z + (Math.random() - 0.5) * 0.8,
        Math.cos(a) * spd,
        up * spd,
        Math.sin(a) * spd,
        0.45 + Math.random() * 0.55,
        colorHex
      );
    }
  }

  update(physics, dt) {
    const pos = physics.pos;
    const speed = physics.speed;

    // 1. Emit continuous powder spray (GROUND) or luminous cyan ice sparks (SURFING)
    if (!physics.crashed && speed > 10) {
      if (physics.state === 'SURFING') {
        const count = physics.strafeSync > 0.35 ? 4 : 2;
        for (let i = 0; i < count; i++) {
          const col = i % 2 === 0 ? this.surfSparkColor : 0xd6faff;
          this.spawn(
            pos.x + (Math.random() - 0.5) * 0.5,
            pos.y - 0.65,
            pos.z + 0.3,
            physics.vel.x * 0.2 + physics.surfaceNormal.x * (3 + Math.random() * 4) + (Math.random() - 0.5) * 3,
            physics.surfaceNormal.y * (2 + Math.random() * 3.5),
            physics.vel.z * 0.2 + 3 + Math.random() * 4,
            0.35 + Math.random() * 0.3,
            col
          );
        }
      } else if (physics.state === 'GROUND') {
        const carveIntensity = Math.abs(physics.carveLean);
        const count = carveIntensity > 0.35 ? 3 : 1;
        for (let i = 0; i < count; i++) {
          const spraySide = -Math.sign(physics.carveLean || (Math.random() - 0.5));
          this.spawn(
            pos.x + (Math.random() - 0.5) * 0.7,
            pos.y - 0.72,
            pos.z + 0.4,
            physics.vel.x * 0.15 + spraySide * (2.5 + carveIntensity * 5.5) + (Math.random() - 0.5) * 2,
            1.8 + Math.random() * 3.0,
            physics.vel.z * 0.15 + 2.5 + Math.random() * 3,
            0.35 + Math.random() * 0.35,
            0xeef8ff
          );
        }
      }
    }

    // 2. Step dynamic spray/spark particles
    const posArr = this.geo.attributes.position.array;
    const colArr = this.geo.attributes.color.array;

    for (let i = 0; i < this.maxParticles; i++) {
      const p = this.particles[i];
      if (!p.active) continue;

      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        posArr[i * 3 + 1] = -9999;
        continue;
      }

      p.vy -= 14.0 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;

      const fade = p.life / p.maxLife;
      posArr[i * 3] = p.x;
      posArr[i * 3 + 1] = p.y;
      posArr[i * 3 + 2] = p.z;
      colArr[i * 3] = p.r * fade;
      colArr[i * 3 + 1] = p.g * fade;
      colArr[i * 3 + 2] = p.b * fade;
    }

    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.color.needsUpdate = true;

    // 3. Keep ambient snowfall wrapped smoothly around rider
    const sArr = this.snowGeo.attributes.position.array;
    for (let i = 0; i < this.snowCount; i++) {
      let sx = sArr[i * 3];
      let sy = sArr[i * 3 + 1];
      let sz = sArr[i * 3 + 2];

      sy -= (4.2 + (i % 5) * 0.6) * dt;
      sx += Math.sin(sy * 0.25 + i) * 1.4 * dt;

      // Wrap into box centered on player
      if (sx - pos.x > 55) sx -= 110;
      else if (sx - pos.x < -55) sx += 110;

      if (sy - pos.y > 30) sy -= 60;
      else if (sy - pos.y < -30) sy += 60;

      if (sz - pos.z > 55) sz -= 110;
      else if (sz - pos.z < -55) sz += 110;

      sArr[i * 3] = sx;
      sArr[i * 3 + 1] = sy;
      sArr[i * 3 + 2] = sz;
    }
    this.snowGeo.attributes.position.needsUpdate = true;

    // 4. Update glowing flow ribbon trail (bright cyan while surfing/air-strafing!)
    this._trailTimer += dt;
    if (this._trailTimer >= 0.024 && !physics.crashed) {
      this._trailTimer = 0;
      this.trailPts.push(new THREE.Vector3(pos.x, pos.y - 0.72, pos.z));
      if (this.trailPts.length > this.trailMax) {
        this.trailPts.shift();
      }
      const tArr = this.trailGeo.attributes.position.array;
      for (let i = 0; i < this.trailPts.length; i++) {
        tArr[i * 3] = this.trailPts[i].x;
        tArr[i * 3 + 1] = this.trailPts[i].y;
        tArr[i * 3 + 2] = this.trailPts[i].z;
      }
      this.trailGeo.attributes.position.needsUpdate = true;
      this.trailGeo.setDrawRange(0, this.trailPts.length);

      // Tint trail to active map surf color when surfing, mint when air-strafing, soft white on snow
      if (physics.state === 'SURFING') {
        this.trailMat.color.setHex(this.surfSparkColor);
        this.trailMat.opacity = 0.85;
      } else if (physics.state === 'AIRBORNE' && physics.strafeSync > 0.3) {
        this.trailMat.color.setHex(0x4dffb8);
        this.trailMat.opacity = 0.72;
      } else {
        this.trailMat.color.setHex(0xd6eeff);
        this.trailMat.opacity = 0.38;
      }
    }
  }
}
